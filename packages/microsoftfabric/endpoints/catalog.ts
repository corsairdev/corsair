// One entry per operation in microsoftfabric-manifest.json, generated from Fabric's published
// API description (https://github.com/microsoft/fabric-rest-api-specs/tree/f9be01fed991e2cb7d96f003dbd0ca09efaf870a). Risk levels follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { microsoftfabricSchemaEntry } from './openapi-schema';
import { createMicrosoftFabricOperation as op } from './operations';

export const microsoftfabricEndpointsNested = {
	adminConnections: {
		addRoleAssignment: op('adminConnections.addRoleAssignment'),
		delete: op('adminConnections.delete'),
		deleteRoleAssignment: op('adminConnections.deleteRoleAssignment'),
		get: op('adminConnections.get'),
		getRoleAssignment: op('adminConnections.getRoleAssignment'),
		list: op('adminConnections.list'),
		listRoleAssignments: op('adminConnections.listRoleAssignments'),
		updateRoleAssignment: op('adminConnections.updateRoleAssignment'),
	},
	adminDomains: {
		assignWorkspacesByCapacities: op(
			'adminDomains.assignWorkspacesByCapacities',
		),
		assignWorkspacesByIds: op('adminDomains.assignWorkspacesByIds'),
		assignWorkspacesByPrincipals: op(
			'adminDomains.assignWorkspacesByPrincipals',
		),
		create: op('adminDomains.create'),
		delete: op('adminDomains.delete'),
		get: op('adminDomains.get'),
		list: op('adminDomains.list'),
		listRoleAssignments: op('adminDomains.listRoleAssignments'),
		listWorkspaces: op('adminDomains.listWorkspaces'),
		roleAssignmentsBulkAssign: op('adminDomains.roleAssignmentsBulkAssign'),
		roleAssignmentsBulkUnassign: op('adminDomains.roleAssignmentsBulkUnassign'),
		syncRoleAssignmentsToSubdomains: op(
			'adminDomains.syncRoleAssignmentsToSubdomains',
		),
		unassignAllWorkspaces: op('adminDomains.unassignAllWorkspaces'),
		unassignWorkspacesByIds: op('adminDomains.unassignWorkspacesByIds'),
		update: op('adminDomains.update'),
	},
	adminExternalDataShares: {
		list: op('adminExternalDataShares.list'),
		revoke: op('adminExternalDataShares.revoke'),
	},
	adminItems: {
		get: op('adminItems.get'),
		list: op('adminItems.list'),
		listAccessDetails: op('adminItems.listAccessDetails'),
	},
	adminLabels: {
		bulkRemove: op('adminLabels.bulkRemove'),
		bulkSet: op('adminLabels.bulkSet'),
	},
	adminPolicySets: {
		activate: op('adminPolicySets.activate'),
		deactivate: op('adminPolicySets.deactivate'),
		getActive: op('adminPolicySets.getActive'),
	},
	adminSharingLinks: {
		bulkRemove: op('adminSharingLinks.bulkRemove'),
		removeAll: op('adminSharingLinks.removeAll'),
	},
	adminTags: {
		bulkCreate: op('adminTags.bulkCreate'),
		delete: op('adminTags.delete'),
		list: op('adminTags.list'),
		update: op('adminTags.update'),
	},
	adminTenantSettings: {
		deleteCapacityOverride: op('adminTenantSettings.deleteCapacityOverride'),
		list: op('adminTenantSettings.list'),
		listCapacitiesOverrides: op('adminTenantSettings.listCapacitiesOverrides'),
		listCapacityOverridesByCapacityId: op(
			'adminTenantSettings.listCapacityOverridesByCapacityId',
		),
		listDomainsOverrides: op('adminTenantSettings.listDomainsOverrides'),
		listWorkspacesOverrides: op('adminTenantSettings.listWorkspacesOverrides'),
		update: op('adminTenantSettings.update'),
		updateCapacityOverride: op('adminTenantSettings.updateCapacityOverride'),
	},
	adminUsers: {
		listAccessEntities: op('adminUsers.listAccessEntities'),
	},
	adminWorkloads: {
		createAssignment: op('adminWorkloads.createAssignment'),
		deleteAssignment: op('adminWorkloads.deleteAssignment'),
		list: op('adminWorkloads.list'),
		listAssignments: op('adminWorkloads.listAssignments'),
	},
	adminWorkspaces: {
		get: op('adminWorkspaces.get'),
		grantAdminTemporaryAccess: op('adminWorkspaces.grantAdminTemporaryAccess'),
		list: op('adminWorkspaces.list'),
		listAccessDetails: op('adminWorkspaces.listAccessDetails'),
		listGitConnections: op('adminWorkspaces.listGitConnections'),
		listNetworkingCommunicationPolicies: op(
			'adminWorkspaces.listNetworkingCommunicationPolicies',
		),
		removeAdminTemporaryAccess: op(
			'adminWorkspaces.removeAdminTemporaryAccess',
		),
		restore: op('adminWorkspaces.restore'),
	},
	anomalyDetectors: {
		create: op('anomalyDetectors.create'),
		delete: op('anomalyDetectors.delete'),
		get: op('anomalyDetectors.get'),
		getDefinition: op('anomalyDetectors.getDefinition'),
		list: op('anomalyDetectors.list'),
		update: op('anomalyDetectors.update'),
		updateDefinition: op('anomalyDetectors.updateDefinition'),
	},
	apacheAirflowJobs: {
		create: op('apacheAirflowJobs.create'),
		createAirflowPoolTemplate: op(
			'apacheAirflowJobs.createAirflowPoolTemplate',
		),
		createOrUpdateFile: op('apacheAirflowJobs.createOrUpdateFile'),
		delete: op('apacheAirflowJobs.delete'),
		deleteAirflowPoolTemplate: op(
			'apacheAirflowJobs.deleteAirflowPoolTemplate',
		),
		deleteFile: op('apacheAirflowJobs.deleteFile'),
		deployRequirements: op('apacheAirflowJobs.deployRequirements'),
		get: op('apacheAirflowJobs.get'),
		getAirflowPoolTemplate: op('apacheAirflowJobs.getAirflowPoolTemplate'),
		getAirflowWorkspaceSettings: op(
			'apacheAirflowJobs.getAirflowWorkspaceSettings',
		),
		getCompute: op('apacheAirflowJobs.getCompute'),
		getDefinition: op('apacheAirflowJobs.getDefinition'),
		getEnvironment: op('apacheAirflowJobs.getEnvironment'),
		getFile: op('apacheAirflowJobs.getFile'),
		getSettings: op('apacheAirflowJobs.getSettings'),
		list: op('apacheAirflowJobs.list'),
		listAirflowPoolTemplates: op('apacheAirflowJobs.listAirflowPoolTemplates'),
		listFiles: op('apacheAirflowJobs.listFiles'),
		listLibraries: op('apacheAirflowJobs.listLibraries'),
		startEnvironment: op('apacheAirflowJobs.startEnvironment'),
		stopEnvironment: op('apacheAirflowJobs.stopEnvironment'),
		update: op('apacheAirflowJobs.update'),
		updateAirflowWorkspaceSettings: op(
			'apacheAirflowJobs.updateAirflowWorkspaceSettings',
		),
		updateCompute: op('apacheAirflowJobs.updateCompute'),
		updateDefinition: op('apacheAirflowJobs.updateDefinition'),
		updateSettings: op('apacheAirflowJobs.updateSettings'),
	},
	appBackends: {
		create: op('appBackends.create'),
		delete: op('appBackends.delete'),
		get: op('appBackends.get'),
		list: op('appBackends.list'),
		update: op('appBackends.update'),
	},
	azureDatabricksStorages: {
		create: op('azureDatabricksStorages.create'),
		delete: op('azureDatabricksStorages.delete'),
		get: op('azureDatabricksStorages.get'),
		getDefinition: op('azureDatabricksStorages.getDefinition'),
		list: op('azureDatabricksStorages.list'),
		update: op('azureDatabricksStorages.update'),
		updateDefinition: op('azureDatabricksStorages.updateDefinition'),
	},
	capacities: {
		get: op('capacities.get'),
		getOverageConfiguration: op('capacities.getOverageConfiguration'),
		list: op('capacities.list'),
		updateOverageConfiguration: op('capacities.updateOverageConfiguration'),
	},
	catalog: {
		search: op('catalog.search'),
	},
	connections: {
		addRoleAssignment: op('connections.addRoleAssignment'),
		create: op('connections.create'),
		delete: op('connections.delete'),
		deleteRoleAssignment: op('connections.deleteRoleAssignment'),
		get: op('connections.get'),
		getRoleAssignment: op('connections.getRoleAssignment'),
		list: op('connections.list'),
		listRoleAssignments: op('connections.listRoleAssignments'),
		listSupportedTypes: op('connections.listSupportedTypes'),
		test: op('connections.test'),
		update: op('connections.update'),
		updateRoleAssignment: op('connections.updateRoleAssignment'),
	},
	copyJobs: {
		create: op('copyJobs.create'),
		delete: op('copyJobs.delete'),
		deleteExecuteSchedule: op('copyJobs.deleteExecuteSchedule'),
		get: op('copyJobs.get'),
		getDefinition: op('copyJobs.getDefinition'),
		getExecuteJobInstance: op('copyJobs.getExecuteJobInstance'),
		getExecuteSchedule: op('copyJobs.getExecuteSchedule'),
		list: op('copyJobs.list'),
		listExecuteJobInstances: op('copyJobs.listExecuteJobInstances'),
		listExecuteSchedules: op('copyJobs.listExecuteSchedules'),
		reset: op('copyJobs.reset'),
		runOnDemandExecute: op('copyJobs.runOnDemandExecute'),
		scheduleExecute: op('copyJobs.scheduleExecute'),
		update: op('copyJobs.update'),
		updateDefinition: op('copyJobs.updateDefinition'),
		updateExecuteSchedule: op('copyJobs.updateExecuteSchedule'),
	},
	cosmosDbDatabases: {
		create: op('cosmosDbDatabases.create'),
		delete: op('cosmosDbDatabases.delete'),
		get: op('cosmosDbDatabases.get'),
		getDefinition: op('cosmosDbDatabases.getDefinition'),
		list: op('cosmosDbDatabases.list'),
		update: op('cosmosDbDatabases.update'),
		updateDefinition: op('cosmosDbDatabases.updateDefinition'),
	},
	customStreamConnectors: {
		create: op('customStreamConnectors.create'),
		delete: op('customStreamConnectors.delete'),
		get: op('customStreamConnectors.get'),
		getDefinition: op('customStreamConnectors.getDefinition'),
		list: op('customStreamConnectors.list'),
		update: op('customStreamConnectors.update'),
		updateDefinition: op('customStreamConnectors.updateDefinition'),
	},
	dashboards: {
		list: op('dashboards.list'),
	},
	dataAccessRoles: {
		createOrUpdate: op('dataAccessRoles.createOrUpdate'),
		createOrUpdateSingle: op('dataAccessRoles.createOrUpdateSingle'),
		delete: op('dataAccessRoles.delete'),
		get: op('dataAccessRoles.get'),
		list: op('dataAccessRoles.list'),
		listPrincipalAccess: op('dataAccessRoles.listPrincipalAccess'),
	},
	dataAgents: {
		create: op('dataAgents.create'),
		createStagingDatasource: op('dataAgents.createStagingDatasource'),
		createStagingDatasourceFewshot: op(
			'dataAgents.createStagingDatasourceFewshot',
		),
		delete: op('dataAgents.delete'),
		deleteAllStagingDatasourceFewshots: op(
			'dataAgents.deleteAllStagingDatasourceFewshots',
		),
		deleteStagingDatasource: op('dataAgents.deleteStagingDatasource'),
		deleteStagingDatasourceElement: op(
			'dataAgents.deleteStagingDatasourceElement',
		),
		deleteStagingDatasourceFewshot: op(
			'dataAgents.deleteStagingDatasourceFewshot',
		),
		deleteStagingDatasourceTopic: op('dataAgents.deleteStagingDatasourceTopic'),
		downloadFeedbackAttachments: op('dataAgents.downloadFeedbackAttachments'),
		downloadPublishedDatasourceTopic: op(
			'dataAgents.downloadPublishedDatasourceTopic',
		),
		downloadStagingDatasourceTopic: op(
			'dataAgents.downloadStagingDatasourceTopic',
		),
		formatStagingDatasourceTopic: op('dataAgents.formatStagingDatasourceTopic'),
		get: op('dataAgents.get'),
		getDefinition: op('dataAgents.getDefinition'),
		getFeedback: op('dataAgents.getFeedback'),
		getPublishedDatasource: op('dataAgents.getPublishedDatasource'),
		getPublishedDatasourceFewshot: op(
			'dataAgents.getPublishedDatasourceFewshot',
		),
		getPublishedSettings: op('dataAgents.getPublishedSettings'),
		getStagingDatasource: op('dataAgents.getStagingDatasource'),
		getStagingDatasourceFewshot: op('dataAgents.getStagingDatasourceFewshot'),
		getStagingSettings: op('dataAgents.getStagingSettings'),
		list: op('dataAgents.list'),
		listPublishedDatasourceElements: op(
			'dataAgents.listPublishedDatasourceElements',
		),
		listPublishedDatasourceFewshots: op(
			'dataAgents.listPublishedDatasourceFewshots',
		),
		listPublishedDatasourceTopics: op(
			'dataAgents.listPublishedDatasourceTopics',
		),
		listPublishedDatasources: op('dataAgents.listPublishedDatasources'),
		listStagingDatasourceElements: op(
			'dataAgents.listStagingDatasourceElements',
		),
		listStagingDatasourceFewshots: op(
			'dataAgents.listStagingDatasourceFewshots',
		),
		listStagingDatasourceTopics: op('dataAgents.listStagingDatasourceTopics'),
		listStagingDatasources: op('dataAgents.listStagingDatasources'),
		publish: op('dataAgents.publish'),
		resetStaging: op('dataAgents.resetStaging'),
		searchFeedback: op('dataAgents.searchFeedback'),
		update: op('dataAgents.update'),
		updateDefinition: op('dataAgents.updateDefinition'),
		updateStagingDatasource: op('dataAgents.updateStagingDatasource'),
		updateStagingDatasourceElement: op(
			'dataAgents.updateStagingDatasourceElement',
		),
		updateStagingDatasourceFewshot: op(
			'dataAgents.updateStagingDatasourceFewshot',
		),
		updateStagingSettings: op('dataAgents.updateStagingSettings'),
		uploadStagingDatasourceTopic: op('dataAgents.uploadStagingDatasourceTopic'),
	},
	dataBuildToolJobs: {
		create: op('dataBuildToolJobs.create'),
		delete: op('dataBuildToolJobs.delete'),
		get: op('dataBuildToolJobs.get'),
		getDefinition: op('dataBuildToolJobs.getDefinition'),
		list: op('dataBuildToolJobs.list'),
		runOnDemandExecute: op('dataBuildToolJobs.runOnDemandExecute'),
		schedule: op('dataBuildToolJobs.schedule'),
		update: op('dataBuildToolJobs.update'),
		updateDefinition: op('dataBuildToolJobs.updateDefinition'),
	},
	dataPipelines: {
		create: op('dataPipelines.create'),
		delete: op('dataPipelines.delete'),
		deleteExecuteSchedule: op('dataPipelines.deleteExecuteSchedule'),
		get: op('dataPipelines.get'),
		getDefinition: op('dataPipelines.getDefinition'),
		getExecuteJobInstance: op('dataPipelines.getExecuteJobInstance'),
		getExecuteSchedule: op('dataPipelines.getExecuteSchedule'),
		list: op('dataPipelines.list'),
		listExecuteJobInstances: op('dataPipelines.listExecuteJobInstances'),
		listExecuteSchedules: op('dataPipelines.listExecuteSchedules'),
		runOnDemandExecute: op('dataPipelines.runOnDemandExecute'),
		scheduleExecute: op('dataPipelines.scheduleExecute'),
		update: op('dataPipelines.update'),
		updateDefinition: op('dataPipelines.updateDefinition'),
		updateExecuteSchedule: op('dataPipelines.updateExecuteSchedule'),
	},
	dataflows: {
		create: op('dataflows.create'),
		delete: op('dataflows.delete'),
		discoverParameters: op('dataflows.discoverParameters'),
		executeQuery: op('dataflows.executeQuery'),
		get: op('dataflows.get'),
		getDefinition: op('dataflows.getDefinition'),
		list: op('dataflows.list'),
		listUpgradeReadiness: op('dataflows.listUpgradeReadiness'),
		runOnDemandApplyChanges: op('dataflows.runOnDemandApplyChanges'),
		runOnDemandExecute: op('dataflows.runOnDemandExecute'),
		scheduleApplyChanges: op('dataflows.scheduleApplyChanges'),
		scheduleExecute: op('dataflows.scheduleExecute'),
		update: op('dataflows.update'),
		updateDefinition: op('dataflows.updateDefinition'),
		upgrade: op('dataflows.upgrade'),
	},
	datamarts: {
		list: op('datamarts.list'),
	},
	deploymentPipelines: {
		addRoleAssignment: op('deploymentPipelines.addRoleAssignment'),
		assignWorkspaceToStage: op('deploymentPipelines.assignWorkspaceToStage'),
		create: op('deploymentPipelines.create'),
		delete: op('deploymentPipelines.delete'),
		deleteRoleAssignment: op('deploymentPipelines.deleteRoleAssignment'),
		deployStageContent: op('deploymentPipelines.deployStageContent'),
		get: op('deploymentPipelines.get'),
		getOperation: op('deploymentPipelines.getOperation'),
		getStage: op('deploymentPipelines.getStage'),
		list: op('deploymentPipelines.list'),
		listOperations: op('deploymentPipelines.listOperations'),
		listRoleAssignments: op('deploymentPipelines.listRoleAssignments'),
		listStageItems: op('deploymentPipelines.listStageItems'),
		listStages: op('deploymentPipelines.listStages'),
		unassignWorkspaceFromStage: op(
			'deploymentPipelines.unassignWorkspaceFromStage',
		),
		update: op('deploymentPipelines.update'),
		updateStage: op('deploymentPipelines.updateStage'),
	},
	deploymentPlans: {
		create: op('deploymentPlans.create'),
		delete: op('deploymentPlans.delete'),
		get: op('deploymentPlans.get'),
		getDefinition: op('deploymentPlans.getDefinition'),
		list: op('deploymentPlans.list'),
		update: op('deploymentPlans.update'),
		updateDefinition: op('deploymentPlans.updateDefinition'),
	},
	digitalTwinBuilderFlows: {
		create: op('digitalTwinBuilderFlows.create'),
		delete: op('digitalTwinBuilderFlows.delete'),
		get: op('digitalTwinBuilderFlows.get'),
		getDefinition: op('digitalTwinBuilderFlows.getDefinition'),
		list: op('digitalTwinBuilderFlows.list'),
		update: op('digitalTwinBuilderFlows.update'),
		updateDefinition: op('digitalTwinBuilderFlows.updateDefinition'),
	},
	digitalTwinBuilders: {
		create: op('digitalTwinBuilders.create'),
		delete: op('digitalTwinBuilders.delete'),
		get: op('digitalTwinBuilders.get'),
		getDefinition: op('digitalTwinBuilders.getDefinition'),
		list: op('digitalTwinBuilders.list'),
		update: op('digitalTwinBuilders.update'),
		updateDefinition: op('digitalTwinBuilders.updateDefinition'),
	},
	domains: {
		get: op('domains.get'),
		list: op('domains.list'),
	},
	environments: {
		cancelPublish: op('environments.cancelPublish'),
		create: op('environments.create'),
		createCustomLivePoolSchedule: op(
			'environments.createCustomLivePoolSchedule',
		),
		delete: op('environments.delete'),
		deleteCustomLivePoolSchedule: op(
			'environments.deleteCustomLivePoolSchedule',
		),
		deleteStagingCustomLibrary: op('environments.deleteStagingCustomLibrary'),
		exportPublishedExternalLibraries: op(
			'environments.exportPublishedExternalLibraries',
		),
		exportStagingExternalLibraries: op(
			'environments.exportStagingExternalLibraries',
		),
		get: op('environments.get'),
		getCustomLivePoolSchedule: op('environments.getCustomLivePoolSchedule'),
		getDefinition: op('environments.getDefinition'),
		getPoolActivation: op('environments.getPoolActivation'),
		getPublishedSparkCompute: op('environments.getPublishedSparkCompute'),
		getStagingPublishLog: op('environments.getStagingPublishLog'),
		getStagingSparkCompute: op('environments.getStagingSparkCompute'),
		importStagingExternalLibraries: op(
			'environments.importStagingExternalLibraries',
		),
		list: op('environments.list'),
		listCustomLivePoolSchedules: op('environments.listCustomLivePoolSchedules'),
		listPoolActivations: op('environments.listPoolActivations'),
		listPublishedLibraries: op('environments.listPublishedLibraries'),
		listStagingLibraries: op('environments.listStagingLibraries'),
		publish: op('environments.publish'),
		removeStagingExternalLibrary: op(
			'environments.removeStagingExternalLibrary',
		),
		runOnDemandCustomLivePool: op('environments.runOnDemandCustomLivePool'),
		update: op('environments.update'),
		updateCustomLivePoolSchedule: op(
			'environments.updateCustomLivePoolSchedule',
		),
		updateDefinition: op('environments.updateDefinition'),
		updateStagingSparkCompute: op('environments.updateStagingSparkCompute'),
		uploadStagingCustomLibrary: op('environments.uploadStagingCustomLibrary'),
	},
	eventSchemaSets: {
		create: op('eventSchemaSets.create'),
		delete: op('eventSchemaSets.delete'),
		get: op('eventSchemaSets.get'),
		getDefinition: op('eventSchemaSets.getDefinition'),
		list: op('eventSchemaSets.list'),
		update: op('eventSchemaSets.update'),
		updateDefinition: op('eventSchemaSets.updateDefinition'),
	},
	eventhouses: {
		create: op('eventhouses.create'),
		delete: op('eventhouses.delete'),
		get: op('eventhouses.get'),
		getDefinition: op('eventhouses.getDefinition'),
		list: op('eventhouses.list'),
		update: op('eventhouses.update'),
		updateDefinition: op('eventhouses.updateDefinition'),
	},
	eventstreams: {
		create: op('eventstreams.create'),
		delete: op('eventstreams.delete'),
		get: op('eventstreams.get'),
		getDefinition: op('eventstreams.getDefinition'),
		getTopology: op('eventstreams.getTopology'),
		getTopologyDestination: op('eventstreams.getTopologyDestination'),
		getTopologyDestinationConnection: op(
			'eventstreams.getTopologyDestinationConnection',
		),
		getTopologySource: op('eventstreams.getTopologySource'),
		getTopologySourceConnection: op('eventstreams.getTopologySourceConnection'),
		list: op('eventstreams.list'),
		pauseTopology: op('eventstreams.pauseTopology'),
		pauseTopologyDestination: op('eventstreams.pauseTopologyDestination'),
		pauseTopologySource: op('eventstreams.pauseTopologySource'),
		resumeTopology: op('eventstreams.resumeTopology'),
		resumeTopologyDestination: op('eventstreams.resumeTopologyDestination'),
		resumeTopologySource: op('eventstreams.resumeTopologySource'),
		update: op('eventstreams.update'),
		updateDefinition: op('eventstreams.updateDefinition'),
	},
	externalDataShareInvitations: {
		accept: op('externalDataShareInvitations.accept'),
		get: op('externalDataShareInvitations.get'),
	},
	externalDataShares: {
		create: op('externalDataShares.create'),
		delete: op('externalDataShares.delete'),
		get: op('externalDataShares.get'),
		list: op('externalDataShares.list'),
		revoke: op('externalDataShares.revoke'),
	},
	folders: {
		create: op('folders.create'),
		delete: op('folders.delete'),
		get: op('folders.get'),
		list: op('folders.list'),
		move: op('folders.move'),
		update: op('folders.update'),
	},
	gateways: {
		addRoleAssignment: op('gateways.addRoleAssignment'),
		checkMemberStatus: op('gateways.checkMemberStatus'),
		checkStatus: op('gateways.checkStatus'),
		create: op('gateways.create'),
		delete: op('gateways.delete'),
		deleteMember: op('gateways.deleteMember'),
		deleteRoleAssignment: op('gateways.deleteRoleAssignment'),
		get: op('gateways.get'),
		getRoleAssignment: op('gateways.getRoleAssignment'),
		list: op('gateways.list'),
		listMembers: op('gateways.listMembers'),
		listRoleAssignments: op('gateways.listRoleAssignments'),
		restart: op('gateways.restart'),
		shutdown: op('gateways.shutdown'),
		update: op('gateways.update'),
		updateMember: op('gateways.updateMember'),
		updateRoleAssignment: op('gateways.updateRoleAssignment'),
	},
	git: {
		commit: op('git.commit'),
		connect: op('git.connect'),
		createWorkspaceRelation: op('git.createWorkspaceRelation'),
		deleteWorkspaceRelation: op('git.deleteWorkspaceRelation'),
		disconnect: op('git.disconnect'),
		getConnection: op('git.getConnection'),
		getConnectionSettings: op('git.getConnectionSettings'),
		getMyCredentials: op('git.getMyCredentials'),
		getStatus: op('git.getStatus'),
		initializeConnection: op('git.initializeConnection'),
		listWorkspaceRelations: op('git.listWorkspaceRelations'),
		updateConnectionSettings: op('git.updateConnectionSettings'),
		updateFromRemote: op('git.updateFromRemote'),
		updateMyCredentials: op('git.updateMyCredentials'),
	},
	graphModels: {
		create: op('graphModels.create'),
		delete: op('graphModels.delete'),
		executeQuery: op('graphModels.executeQuery'),
		get: op('graphModels.get'),
		getDefinition: op('graphModels.getDefinition'),
		getQueryableGraphType: op('graphModels.getQueryableGraphType'),
		list: op('graphModels.list'),
		runOnDemandRefreshGraph: op('graphModels.runOnDemandRefreshGraph'),
		update: op('graphModels.update'),
		updateDefinition: op('graphModels.updateDefinition'),
	},
	graphQLApis: {
		create: op('graphQLApis.create'),
		delete: op('graphQLApis.delete'),
		get: op('graphQLApis.get'),
		getDefinition: op('graphQLApis.getDefinition'),
		list: op('graphQLApis.list'),
		update: op('graphQLApis.update'),
		updateDefinition: op('graphQLApis.updateDefinition'),
	},
	graphQuerySets: {
		create: op('graphQuerySets.create'),
		delete: op('graphQuerySets.delete'),
		get: op('graphQuerySets.get'),
		getDefinition: op('graphQuerySets.getDefinition'),
		list: op('graphQuerySets.list'),
		update: op('graphQuerySets.update'),
		updateDefinition: op('graphQuerySets.updateDefinition'),
	},
	items: {
		assignIdentity: op('items.assignIdentity'),
		bulkExportDefinitions: op('items.bulkExportDefinitions'),
		bulkImportDefinitions: op('items.bulkImportDefinitions'),
		bulkMove: op('items.bulkMove'),
		create: op('items.create'),
		delete: op('items.delete'),
		get: op('items.get'),
		getDefinition: op('items.getDefinition'),
		getDownstreamRelations: op('items.getDownstreamRelations'),
		getUpstreamRelations: op('items.getUpstreamRelations'),
		list: op('items.list'),
		listConnections: op('items.listConnections'),
		move: op('items.move'),
		update: op('items.update'),
		updateDefinition: op('items.updateDefinition'),
		updateLogicalId: op('items.updateLogicalId'),
	},
	jobs: {
		cancelInstance: op('jobs.cancelInstance'),
		createSchedule: op('jobs.createSchedule'),
		deleteSchedule: op('jobs.deleteSchedule'),
		getInstance: op('jobs.getInstance'),
		getSchedule: op('jobs.getSchedule'),
		listInstances: op('jobs.listInstances'),
		listSchedules: op('jobs.listSchedules'),
		run: op('jobs.run'),
		updateSchedule: op('jobs.updateSchedule'),
	},
	kqlDashboards: {
		create: op('kqlDashboards.create'),
		delete: op('kqlDashboards.delete'),
		get: op('kqlDashboards.get'),
		getDefinition: op('kqlDashboards.getDefinition'),
		list: op('kqlDashboards.list'),
		update: op('kqlDashboards.update'),
		updateDefinition: op('kqlDashboards.updateDefinition'),
	},
	kqlDatabases: {
		create: op('kqlDatabases.create'),
		createShortcut: op('kqlDatabases.createShortcut'),
		delete: op('kqlDatabases.delete'),
		deleteShortcut: op('kqlDatabases.deleteShortcut'),
		get: op('kqlDatabases.get'),
		getDefinition: op('kqlDatabases.getDefinition'),
		getShortcut: op('kqlDatabases.getShortcut'),
		list: op('kqlDatabases.list'),
		listShortcuts: op('kqlDatabases.listShortcuts'),
		update: op('kqlDatabases.update'),
		updateDefinition: op('kqlDatabases.updateDefinition'),
	},
	kqlQuerysets: {
		create: op('kqlQuerysets.create'),
		delete: op('kqlQuerysets.delete'),
		get: op('kqlQuerysets.get'),
		getDefinition: op('kqlQuerysets.getDefinition'),
		list: op('kqlQuerysets.list'),
		update: op('kqlQuerysets.update'),
		updateDefinition: op('kqlQuerysets.updateDefinition'),
	},
	lakehouses: {
		create: op('lakehouses.create'),
		createMlvExecutionDefinition: op('lakehouses.createMlvExecutionDefinition'),
		createRefreshMaterializedLakeViewsSchedule: op(
			'lakehouses.createRefreshMaterializedLakeViewsSchedule',
		),
		delete: op('lakehouses.delete'),
		deleteMlvExecutionDefinition: op('lakehouses.deleteMlvExecutionDefinition'),
		deleteRefreshMaterializedLakeViewsSchedule: op(
			'lakehouses.deleteRefreshMaterializedLakeViewsSchedule',
		),
		get: op('lakehouses.get'),
		getDefinition: op('lakehouses.getDefinition'),
		getLivySession: op('lakehouses.getLivySession'),
		getMlvExecutionDefinition: op('lakehouses.getMlvExecutionDefinition'),
		list: op('lakehouses.list'),
		listLivySessions: op('lakehouses.listLivySessions'),
		listMlvExecutionDefinitions: op('lakehouses.listMlvExecutionDefinitions'),
		listSemanticViews: op('lakehouses.listSemanticViews'),
		listTables: op('lakehouses.listTables'),
		loadSchemaTable: op('lakehouses.loadSchemaTable'),
		loadTable: op('lakehouses.loadTable'),
		publishSemanticViews: op('lakehouses.publishSemanticViews'),
		runOnDemandRefreshMaterializedLakeViews: op(
			'lakehouses.runOnDemandRefreshMaterializedLakeViews',
		),
		runOnDemandTableMaintenance: op('lakehouses.runOnDemandTableMaintenance'),
		update: op('lakehouses.update'),
		updateDefinition: op('lakehouses.updateDefinition'),
		updateMlvExecutionDefinition: op('lakehouses.updateMlvExecutionDefinition'),
		updateRefreshMaterializedLakeViewsSchedule: op(
			'lakehouses.updateRefreshMaterializedLakeViewsSchedule',
		),
	},
	managedPrivateEndpoints: {
		create: op('managedPrivateEndpoints.create'),
		delete: op('managedPrivateEndpoints.delete'),
		get: op('managedPrivateEndpoints.get'),
		list: op('managedPrivateEndpoints.list'),
	},
	maps: {
		create: op('maps.create'),
		delete: op('maps.delete'),
		get: op('maps.get'),
		getDefinition: op('maps.getDefinition'),
		list: op('maps.list'),
		update: op('maps.update'),
		updateDefinition: op('maps.updateDefinition'),
	},
	microsoftIq: {
		amIInScope: op('microsoftIq.amIInScope'),
		retrieve: op('microsoftIq.retrieve'),
	},
	mirroredAzureDatabricksCatalogs: {
		create: op('mirroredAzureDatabricksCatalogs.create'),
		delete: op('mirroredAzureDatabricksCatalogs.delete'),
		discoverCatalogs: op('mirroredAzureDatabricksCatalogs.discoverCatalogs'),
		discoverSchemas: op('mirroredAzureDatabricksCatalogs.discoverSchemas'),
		discoverTables: op('mirroredAzureDatabricksCatalogs.discoverTables'),
		get: op('mirroredAzureDatabricksCatalogs.get'),
		getDefinition: op('mirroredAzureDatabricksCatalogs.getDefinition'),
		list: op('mirroredAzureDatabricksCatalogs.list'),
		refreshCatalogMetadata: op(
			'mirroredAzureDatabricksCatalogs.refreshCatalogMetadata',
		),
		update: op('mirroredAzureDatabricksCatalogs.update'),
		updateDefinition: op('mirroredAzureDatabricksCatalogs.updateDefinition'),
	},
	mirroredCatalogs: {
		create: op('mirroredCatalogs.create'),
		delete: op('mirroredCatalogs.delete'),
		get: op('mirroredCatalogs.get'),
		getDefinition: op('mirroredCatalogs.getDefinition'),
		getMirroringStatus: op('mirroredCatalogs.getMirroringStatus'),
		list: op('mirroredCatalogs.list'),
		listScopes: op('mirroredCatalogs.listScopes'),
		listTables: op('mirroredCatalogs.listTables'),
		listTablesMirroringStatus: op('mirroredCatalogs.listTablesMirroringStatus'),
		refreshCatalogMetadata: op('mirroredCatalogs.refreshCatalogMetadata'),
		update: op('mirroredCatalogs.update'),
		updateDefinition: op('mirroredCatalogs.updateDefinition'),
	},
	mirroredDatabases: {
		create: op('mirroredDatabases.create'),
		delete: op('mirroredDatabases.delete'),
		get: op('mirroredDatabases.get'),
		getDefinition: op('mirroredDatabases.getDefinition'),
		getMirroringStatus: op('mirroredDatabases.getMirroringStatus'),
		getTablesMirroringStatus: op('mirroredDatabases.getTablesMirroringStatus'),
		list: op('mirroredDatabases.list'),
		startMirroring: op('mirroredDatabases.startMirroring'),
		stopMirroring: op('mirroredDatabases.stopMirroring'),
		update: op('mirroredDatabases.update'),
		updateDefinition: op('mirroredDatabases.updateDefinition'),
	},
	mirroredWarehouses: {
		list: op('mirroredWarehouses.list'),
	},
	mlExperiments: {
		create: op('mlExperiments.create'),
		delete: op('mlExperiments.delete'),
		get: op('mlExperiments.get'),
		list: op('mlExperiments.list'),
		update: op('mlExperiments.update'),
	},
	mlModels: {
		activateEndpointVersion: op('mlModels.activateEndpointVersion'),
		create: op('mlModels.create'),
		deactivateAllEndpointVersions: op('mlModels.deactivateAllEndpointVersions'),
		deactivateEndpointVersion: op('mlModels.deactivateEndpointVersion'),
		delete: op('mlModels.delete'),
		get: op('mlModels.get'),
		getEndpoint: op('mlModels.getEndpoint'),
		getEndpointVersion: op('mlModels.getEndpointVersion'),
		list: op('mlModels.list'),
		listEndpointVersions: op('mlModels.listEndpointVersions'),
		scoreEndpoint: op('mlModels.scoreEndpoint'),
		scoreEndpointVersion: op('mlModels.scoreEndpointVersion'),
		update: op('mlModels.update'),
		updateEndpoint: op('mlModels.updateEndpoint'),
		updateEndpointVersion: op('mlModels.updateEndpointVersion'),
	},
	monitoring: {
		create: op('monitoring.create'),
		delete: op('monitoring.delete'),
		disableDataCollection: op('monitoring.disableDataCollection'),
		enableDataCollection: op('monitoring.enableDataCollection'),
		get: op('monitoring.get'),
		getDefinition: op('monitoring.getDefinition'),
		listItems: op('monitoring.listItems'),
		update: op('monitoring.update'),
		updateDefinition: op('monitoring.updateDefinition'),
	},
	mountedDataFactories: {
		create: op('mountedDataFactories.create'),
		delete: op('mountedDataFactories.delete'),
		get: op('mountedDataFactories.get'),
		getDefinition: op('mountedDataFactories.getDefinition'),
		list: op('mountedDataFactories.list'),
		update: op('mountedDataFactories.update'),
		updateDefinition: op('mountedDataFactories.updateDefinition'),
	},
	notebooks: {
		create: op('notebooks.create'),
		delete: op('notebooks.delete'),
		get: op('notebooks.get'),
		getDefinition: op('notebooks.getDefinition'),
		getJobInstance: op('notebooks.getJobInstance'),
		getLivySession: op('notebooks.getLivySession'),
		list: op('notebooks.list'),
		listLivySessions: op('notebooks.listLivySessions'),
		runOnDemand: op('notebooks.runOnDemand'),
		update: op('notebooks.update'),
		updateDefinition: op('notebooks.updateDefinition'),
	},
	oneLakeLifecyclePolicy: {
		export: op('oneLakeLifecyclePolicy.export'),
		import: op('oneLakeLifecyclePolicy.import'),
	},
	oneLakeSettings: {
		get: op('oneLakeSettings.get'),
		modifyAccessTimeTracking: op('oneLakeSettings.modifyAccessTimeTracking'),
		modifyDefaultTier: op('oneLakeSettings.modifyDefaultTier'),
		modifyDiagnostics: op('oneLakeSettings.modifyDiagnostics'),
		modifyFileSoftDelete: op('oneLakeSettings.modifyFileSoftDelete'),
		modifyImmutabilityPolicy: op('oneLakeSettings.modifyImmutabilityPolicy'),
	},
	ontologies: {
		create: op('ontologies.create'),
		createVersion: op('ontologies.createVersion'),
		delete: op('ontologies.delete'),
		deleteVersion: op('ontologies.deleteVersion'),
		get: op('ontologies.get'),
		getDefinition: op('ontologies.getDefinition'),
		getVersion: op('ontologies.getVersion'),
		list: op('ontologies.list'),
		listVersions: op('ontologies.listVersions'),
		restoreVersion: op('ontologies.restoreVersion'),
		update: op('ontologies.update'),
		updateDefinition: op('ontologies.updateDefinition'),
		updateVersion: op('ontologies.updateVersion'),
	},
	operations: {
		getResult: op('operations.getResult'),
		getState: op('operations.getState'),
	},
	operationsAgents: {
		create: op('operationsAgents.create'),
		delete: op('operationsAgents.delete'),
		get: op('operationsAgents.get'),
		getDefinition: op('operationsAgents.getDefinition'),
		list: op('operationsAgents.list'),
		update: op('operationsAgents.update'),
		updateDefinition: op('operationsAgents.updateDefinition'),
	},
	orgAppAudiences: {
		create: op('orgAppAudiences.create'),
		delete: op('orgAppAudiences.delete'),
		get: op('orgAppAudiences.get'),
		getDefinition: op('orgAppAudiences.getDefinition'),
		list: op('orgAppAudiences.list'),
		update: op('orgAppAudiences.update'),
		updateDefinition: op('orgAppAudiences.updateDefinition'),
	},
	orgApps: {
		create: op('orgApps.create'),
		delete: op('orgApps.delete'),
		get: op('orgApps.get'),
		getDefinition: op('orgApps.getDefinition'),
		list: op('orgApps.list'),
		update: op('orgApps.update'),
		updateDefinition: op('orgApps.updateDefinition'),
	},
	paginatedReports: {
		create: op('paginatedReports.create'),
		delete: op('paginatedReports.delete'),
		get: op('paginatedReports.get'),
		getDefinition: op('paginatedReports.getDefinition'),
		list: op('paginatedReports.list'),
		update: op('paginatedReports.update'),
		updateDefinition: op('paginatedReports.updateDefinition'),
	},
	plans: {
		create: op('plans.create'),
		delete: op('plans.delete'),
		get: op('plans.get'),
		getDefinition: op('plans.getDefinition'),
		list: op('plans.list'),
		update: op('plans.update'),
		updateDefinition: op('plans.updateDefinition'),
	},
	playbooks: {
		addSectionRoleAssignment: op('playbooks.addSectionRoleAssignment'),
		create: op('playbooks.create'),
		createOrUpdateContext: op('playbooks.createOrUpdateContext'),
		createOrUpdateGroup: op('playbooks.createOrUpdateGroup'),
		createOrUpdateSection: op('playbooks.createOrUpdateSection'),
		delete: op('playbooks.delete'),
		deleteContext: op('playbooks.deleteContext'),
		deleteGroup: op('playbooks.deleteGroup'),
		deleteSection: op('playbooks.deleteSection'),
		deleteSectionRoleAssignment: op('playbooks.deleteSectionRoleAssignment'),
		get: op('playbooks.get'),
		getContext: op('playbooks.getContext'),
		getContextContent: op('playbooks.getContextContent'),
		getDefinition: op('playbooks.getDefinition'),
		getGroup: op('playbooks.getGroup'),
		getSection: op('playbooks.getSection'),
		getUserPreference: op('playbooks.getUserPreference'),
		list: op('playbooks.list'),
		listGroups: op('playbooks.listGroups'),
		listSectionRoleAssignments: op('playbooks.listSectionRoleAssignments'),
		update: op('playbooks.update'),
		updateContext: op('playbooks.updateContext'),
		updateDefinition: op('playbooks.updateDefinition'),
		updateSectionRoleAssignment: op('playbooks.updateSectionRoleAssignment'),
		updateUserPreference: op('playbooks.updateUserPreference'),
	},
	policySets: {
		activate: op('policySets.activate'),
		create: op('policySets.create'),
		createPolicyRule: op('policySets.createPolicyRule'),
		deactivate: op('policySets.deactivate'),
		delete: op('policySets.delete'),
		deletePolicyRule: op('policySets.deletePolicyRule'),
		get: op('policySets.get'),
		getActiveForCapacity: op('policySets.getActiveForCapacity'),
		getDefinition: op('policySets.getDefinition'),
		getPolicyRule: op('policySets.getPolicyRule'),
		list: op('policySets.list'),
		listPolicyRules: op('policySets.listPolicyRules'),
		replacePolicyRulesByPolicy: op('policySets.replacePolicyRulesByPolicy'),
		update: op('policySets.update'),
		updateDefinition: op('policySets.updateDefinition'),
		updatePolicyRule: op('policySets.updatePolicyRule'),
	},
	postgreSqlDatabases: {
		create: op('postgreSqlDatabases.create'),
		delete: op('postgreSqlDatabases.delete'),
		get: op('postgreSqlDatabases.get'),
		getDefinition: op('postgreSqlDatabases.getDefinition'),
		list: op('postgreSqlDatabases.list'),
		update: op('postgreSqlDatabases.update'),
		updateDefinition: op('postgreSqlDatabases.updateDefinition'),
	},
	realTimeIntelligence: {
		nlToKql: op('realTimeIntelligence.nlToKql'),
	},
	recoverableItems: {
		delete: op('recoverableItems.delete'),
		list: op('recoverableItems.list'),
		recover: op('recoverableItems.recover'),
	},
	reflexes: {
		create: op('reflexes.create'),
		delete: op('reflexes.delete'),
		get: op('reflexes.get'),
		getDefinition: op('reflexes.getDefinition'),
		list: op('reflexes.list'),
		queryActivations: op('reflexes.queryActivations'),
		update: op('reflexes.update'),
		updateDefinition: op('reflexes.updateDefinition'),
	},
	reports: {
		create: op('reports.create'),
		delete: op('reports.delete'),
		get: op('reports.get'),
		getDefinition: op('reports.getDefinition'),
		list: op('reports.list'),
		update: op('reports.update'),
		updateDefinition: op('reports.updateDefinition'),
	},
	semanticModels: {
		bindConnection: op('semanticModels.bindConnection'),
		create: op('semanticModels.create'),
		delete: op('semanticModels.delete'),
		get: op('semanticModels.get'),
		getDefinition: op('semanticModels.getDefinition'),
		list: op('semanticModels.list'),
		update: op('semanticModels.update'),
		updateDefinition: op('semanticModels.updateDefinition'),
	},
	shareSubscriptions: {
		create: op('shareSubscriptions.create'),
		delete: op('shareSubscriptions.delete'),
		get: op('shareSubscriptions.get'),
		list: op('shareSubscriptions.list'),
		listAssets: op('shareSubscriptions.listAssets'),
		listSharePolicies: op('shareSubscriptions.listSharePolicies'),
		synchronize: op('shareSubscriptions.synchronize'),
		update: op('shareSubscriptions.update'),
	},
	shares: {
		bulkAddAssets: op('shares.bulkAddAssets'),
		bulkAddPolicies: op('shares.bulkAddPolicies'),
		bulkAddRecipients: op('shares.bulkAddRecipients'),
		bulkRemoveAssets: op('shares.bulkRemoveAssets'),
		bulkRemovePolicies: op('shares.bulkRemovePolicies'),
		bulkRemoveRecipients: op('shares.bulkRemoveRecipients'),
		create: op('shares.create'),
		delete: op('shares.delete'),
		get: op('shares.get'),
		getDefinition: op('shares.getDefinition'),
		initialize: op('shares.initialize'),
		list: op('shares.list'),
		listAssets: op('shares.listAssets'),
		listPolicies: op('shares.listPolicies'),
		listRecipients: op('shares.listRecipients'),
		preview: op('shares.preview'),
		update: op('shares.update'),
		updateDefinition: op('shares.updateDefinition'),
		updatePolicies: op('shares.updatePolicies'),
	},
	shortcuts: {
		create: op('shortcuts.create'),
		createMany: op('shortcuts.createMany'),
		delete: op('shortcuts.delete'),
		get: op('shortcuts.get'),
		list: op('shortcuts.list'),
		resetCache: op('shortcuts.resetCache'),
	},
	snowflakeDatabases: {
		create: op('snowflakeDatabases.create'),
		delete: op('snowflakeDatabases.delete'),
		get: op('snowflakeDatabases.get'),
		getDefinition: op('snowflakeDatabases.getDefinition'),
		list: op('snowflakeDatabases.list'),
		update: op('snowflakeDatabases.update'),
		updateDefinition: op('snowflakeDatabases.updateDefinition'),
	},
	spark: {
		createCapacityCustomPool: op('spark.createCapacityCustomPool'),
		createWorkspaceCustomPool: op('spark.createWorkspaceCustomPool'),
		deleteCapacityCustomPool: op('spark.deleteCapacityCustomPool'),
		deleteWorkspaceCustomPool: op('spark.deleteWorkspaceCustomPool'),
		getCapacityCustomPool: op('spark.getCapacityCustomPool'),
		getCapacitySettings: op('spark.getCapacitySettings'),
		getWorkspaceCustomPool: op('spark.getWorkspaceCustomPool'),
		getWorkspaceSettings: op('spark.getWorkspaceSettings'),
		listCapacityCustomPools: op('spark.listCapacityCustomPools'),
		listLivySessions: op('spark.listLivySessions'),
		listWorkspaceCustomPools: op('spark.listWorkspaceCustomPools'),
		updateCapacityCustomPool: op('spark.updateCapacityCustomPool'),
		updateCapacitySettings: op('spark.updateCapacitySettings'),
		updateWorkspaceCustomPool: op('spark.updateWorkspaceCustomPool'),
		updateWorkspaceSettings: op('spark.updateWorkspaceSettings'),
	},
	sparkJobDefinitions: {
		create: op('sparkJobDefinitions.create'),
		delete: op('sparkJobDefinitions.delete'),
		get: op('sparkJobDefinitions.get'),
		getDefinition: op('sparkJobDefinitions.getDefinition'),
		getLivySession: op('sparkJobDefinitions.getLivySession'),
		list: op('sparkJobDefinitions.list'),
		listLivySessions: op('sparkJobDefinitions.listLivySessions'),
		runOnDemand: op('sparkJobDefinitions.runOnDemand'),
		update: op('sparkJobDefinitions.update'),
		updateDefinition: op('sparkJobDefinitions.updateDefinition'),
	},
	sqlDatabases: {
		create: op('sqlDatabases.create'),
		delete: op('sqlDatabases.delete'),
		get: op('sqlDatabases.get'),
		getComputeSettings: op('sqlDatabases.getComputeSettings'),
		getDefinition: op('sqlDatabases.getDefinition'),
		getSqlAuditSettings: op('sqlDatabases.getSqlAuditSettings'),
		list: op('sqlDatabases.list'),
		listRestorableDeletedDatabases: op(
			'sqlDatabases.listRestorableDeletedDatabases',
		),
		resizeCompute: op('sqlDatabases.resizeCompute'),
		revalidateCmk: op('sqlDatabases.revalidateCmk'),
		startMirroring: op('sqlDatabases.startMirroring'),
		stopMirroring: op('sqlDatabases.stopMirroring'),
		update: op('sqlDatabases.update'),
		updateDefinition: op('sqlDatabases.updateDefinition'),
		updateSqlAuditSettings: op('sqlDatabases.updateSqlAuditSettings'),
	},
	sqlEndpoints: {
		getConnectionString: op('sqlEndpoints.getConnectionString'),
		getMetadataSyncMigrationStatus: op(
			'sqlEndpoints.getMetadataSyncMigrationStatus',
		),
		getSqlAuditSettings: op('sqlEndpoints.getSqlAuditSettings'),
		list: op('sqlEndpoints.list'),
		preflightMetadataSyncUpgrade: op(
			'sqlEndpoints.preflightMetadataSyncUpgrade',
		),
		refreshMetadata: op('sqlEndpoints.refreshMetadata'),
		setAuditActionsAndGroups: op('sqlEndpoints.setAuditActionsAndGroups'),
		updateSqlAuditSettings: op('sqlEndpoints.updateSqlAuditSettings'),
		upgradeMetadataSync: op('sqlEndpoints.upgradeMetadataSync'),
	},
	surgeProtection: {
		createActorAutoDetectionRule: op(
			'surgeProtection.createActorAutoDetectionRule',
		),
		createBlockedActor: op('surgeProtection.createBlockedActor'),
		createMissionCriticalActor: op(
			'surgeProtection.createMissionCriticalActor',
		),
		deleteActorAutoDetectionRule: op(
			'surgeProtection.deleteActorAutoDetectionRule',
		),
		deleteBlockedActor: op('surgeProtection.deleteBlockedActor'),
		deleteMissionCriticalActor: op(
			'surgeProtection.deleteMissionCriticalActor',
		),
		get: op('surgeProtection.get'),
		getActorAutoDetectionRule: op('surgeProtection.getActorAutoDetectionRule'),
		getBlockedActor: op('surgeProtection.getBlockedActor'),
		getMissionCriticalActor: op('surgeProtection.getMissionCriticalActor'),
		listActorAutoDetectionRules: op(
			'surgeProtection.listActorAutoDetectionRules',
		),
		listBlockedActors: op('surgeProtection.listBlockedActors'),
		listMissionCriticalActors: op('surgeProtection.listMissionCriticalActors'),
		update: op('surgeProtection.update'),
		updateActorAutoDetectionRule: op(
			'surgeProtection.updateActorAutoDetectionRule',
		),
		updateBlockedActor: op('surgeProtection.updateBlockedActor'),
	},
	tags: {
		apply: op('tags.apply'),
		list: op('tags.list'),
		unapply: op('tags.unapply'),
	},
	userDataFunctions: {
		create: op('userDataFunctions.create'),
		delete: op('userDataFunctions.delete'),
		get: op('userDataFunctions.get'),
		getDefinition: op('userDataFunctions.getDefinition'),
		list: op('userDataFunctions.list'),
		update: op('userDataFunctions.update'),
		updateDefinition: op('userDataFunctions.updateDefinition'),
	},
	variableLibraries: {
		create: op('variableLibraries.create'),
		delete: op('variableLibraries.delete'),
		get: op('variableLibraries.get'),
		getDefinition: op('variableLibraries.getDefinition'),
		list: op('variableLibraries.list'),
		update: op('variableLibraries.update'),
		updateDefinition: op('variableLibraries.updateDefinition'),
	},
	warehouseSnapshots: {
		create: op('warehouseSnapshots.create'),
		delete: op('warehouseSnapshots.delete'),
		get: op('warehouseSnapshots.get'),
		list: op('warehouseSnapshots.list'),
		update: op('warehouseSnapshots.update'),
	},
	warehouses: {
		create: op('warehouses.create'),
		createRestorePoint: op('warehouses.createRestorePoint'),
		delete: op('warehouses.delete'),
		deleteRestorePoint: op('warehouses.deleteRestorePoint'),
		get: op('warehouses.get'),
		getConnectionString: op('warehouses.getConnectionString'),
		getDefinition: op('warehouses.getDefinition'),
		getRestorePoint: op('warehouses.getRestorePoint'),
		getSqlAuditSettings: op('warehouses.getSqlAuditSettings'),
		getSqlPoolsConfiguration: op('warehouses.getSqlPoolsConfiguration'),
		list: op('warehouses.list'),
		listRestorePoints: op('warehouses.listRestorePoints'),
		restoreToRestorePoint: op('warehouses.restoreToRestorePoint'),
		setAuditActionsAndGroups: op('warehouses.setAuditActionsAndGroups'),
		update: op('warehouses.update'),
		updateDefinition: op('warehouses.updateDefinition'),
		updateRestorePoint: op('warehouses.updateRestorePoint'),
		updateSqlAuditSettings: op('warehouses.updateSqlAuditSettings'),
		updateSqlPoolsConfiguration: op('warehouses.updateSqlPoolsConfiguration'),
	},
	workspaces: {
		addRoleAssignment: op('workspaces.addRoleAssignment'),
		applyTags: op('workspaces.applyTags'),
		assignCapacity: op('workspaces.assignCapacity'),
		assignDomain: op('workspaces.assignDomain'),
		assignEncryption: op('workspaces.assignEncryption'),
		create: op('workspaces.create'),
		delete: op('workspaces.delete'),
		deleteRoleAssignment: op('workspaces.deleteRoleAssignment'),
		deprovisionIdentity: op('workspaces.deprovisionIdentity'),
		get: op('workspaces.get'),
		getEncryption: op('workspaces.getEncryption'),
		getFirewallRules: op('workspaces.getFirewallRules'),
		getGitOutboundPolicy: op('workspaces.getGitOutboundPolicy'),
		getInboundAzureResourceRules: op('workspaces.getInboundAzureResourceRules'),
		getInboundExternalDataSharesPolicy: op(
			'workspaces.getInboundExternalDataSharesPolicy',
		),
		getNetworkCommunicationPolicy: op(
			'workspaces.getNetworkCommunicationPolicy',
		),
		getOutboundCloudConnectionRules: op(
			'workspaces.getOutboundCloudConnectionRules',
		),
		getOutboundGatewayRules: op('workspaces.getOutboundGatewayRules'),
		getRoleAssignment: op('workspaces.getRoleAssignment'),
		list: op('workspaces.list'),
		listRoleAssignments: op('workspaces.listRoleAssignments'),
		provisionIdentity: op('workspaces.provisionIdentity'),
		resetEncryption: op('workspaces.resetEncryption'),
		setFirewallRules: op('workspaces.setFirewallRules'),
		setGitOutboundPolicy: op('workspaces.setGitOutboundPolicy'),
		setInboundAzureResourceRules: op('workspaces.setInboundAzureResourceRules'),
		setInboundExternalDataSharesPolicy: op(
			'workspaces.setInboundExternalDataSharesPolicy',
		),
		setNetworkCommunicationPolicy: op(
			'workspaces.setNetworkCommunicationPolicy',
		),
		setOutboundCloudConnectionRules: op(
			'workspaces.setOutboundCloudConnectionRules',
		),
		setOutboundGatewayRules: op('workspaces.setOutboundGatewayRules'),
		unapplyTags: op('workspaces.unapplyTags'),
		unassignCapacity: op('workspaces.unassignCapacity'),
		unassignDomain: op('workspaces.unassignDomain'),
		update: op('workspaces.update'),
		updateRoleAssignment: op('workspaces.updateRoleAssignment'),
	},
} as const;

export const microsoftfabricEndpointMeta = {
	'adminConnections.addRoleAssignment': {
		riskLevel: 'destructive',
		description: 'Adds a connection role assignment (preview).',
	},
	'adminConnections.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified connection (preview).',
	},
	'adminConnections.deleteRoleAssignment': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified role assignment for the connection (preview).',
	},
	'adminConnections.get': {
		riskLevel: 'read',
		description: 'Returns the specified connection (preview).',
	},
	'adminConnections.getRoleAssignment': {
		riskLevel: 'read',
		description:
			"Returns the principal's role assignment for the connection (preview).",
	},
	'adminConnections.list': {
		riskLevel: 'read',
		description: 'Returns a list of connections in the tenant (preview).',
	},
	'adminConnections.listRoleAssignments': {
		riskLevel: 'read',
		description: 'Returns a list of connection role assignments (preview).',
	},
	'adminConnections.updateRoleAssignment': {
		riskLevel: 'destructive',
		description:
			"Updates the principal's role assignment for the connection (preview).",
	},
	'adminDomains.assignWorkspacesByCapacities': {
		riskLevel: 'destructive',
		description:
			'Assign all workspaces that reside on the specified capacities to the specified domain. Preexisting domain assignments will be overridden unless bulk reassignment is blocked by domain management tenant settings.',
	},
	'adminDomains.assignWorkspacesByIds': {
		riskLevel: 'destructive',
		description:
			'Assign workspaces to the specified domain by workspace ID. Preexisting domain assignments will be overridden unless bulk reassignment is blocked by domain management tenant settings.',
	},
	'adminDomains.assignWorkspacesByPrincipals': {
		riskLevel: 'destructive',
		description:
			'Assign workspaces to the specified domain, when one of the specified principals has admin permission in the workspace. Preexisting domain assignments will be overridden unless bulk reassignment is blocked by domain management tenant settings.',
	},
	'adminDomains.create': {
		riskLevel: 'write',
		description: 'Creates a new domain.',
	},
	'adminDomains.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified domain.',
	},
	'adminDomains.get': {
		riskLevel: 'read',
		description: 'Returns the specified domain info.',
	},
	'adminDomains.list': {
		riskLevel: 'read',
		description: 'Returns info for all domains.',
	},
	'adminDomains.listRoleAssignments': {
		riskLevel: 'read',
		description: 'Returns a list of domain role assignments.',
	},
	'adminDomains.listWorkspaces': {
		riskLevel: 'read',
		description:
			'Returns a list of the workspaces assigned to the specified domain.',
	},
	'adminDomains.roleAssignmentsBulkAssign': {
		riskLevel: 'destructive',
		description: 'Assign the specified admins or contributors to the domain.',
	},
	'adminDomains.roleAssignmentsBulkUnassign': {
		riskLevel: 'destructive',
		description:
			'Unassign the specified admins or contributors from the domain.',
	},
	'adminDomains.syncRoleAssignmentsToSubdomains': {
		riskLevel: 'destructive',
		description:
			'Sync the role assignments from the specified domain to its subdomains.',
	},
	'adminDomains.unassignAllWorkspaces': {
		riskLevel: 'destructive',
		description: 'Unassign all workspaces from the specified domain.',
	},
	'adminDomains.unassignWorkspacesByIds': {
		riskLevel: 'destructive',
		description:
			'Unassign workspaces from the specified domain by workspace ID.',
	},
	'adminDomains.update': {
		riskLevel: 'write',
		description: 'Updates the specified domain info.',
	},
	'adminExternalDataShares.list': {
		riskLevel: 'read',
		description: 'Lists the external data shares in the tenant.',
	},
	'adminExternalDataShares.revoke': {
		riskLevel: 'destructive',
		description:
			'Revokes the specified external data share. This action cannot be undone.',
	},
	'adminItems.get': {
		riskLevel: 'read',
		description: 'Returns the specified Fabric or PowerBI item (preview).',
	},
	'adminItems.list': {
		riskLevel: 'read',
		description:
			'Returns a list of active Fabric and PowerBI items (preview). A maximum of 10,000 records can be returned per request. With the continuation token provided in the response, you can get the next 10,000 records. Page order: 1. Fabric items 2. Datamarts 3. Reports 4. Dashboards 5. SemanticModels 6. Apps 7. Dataflows.',
	},
	'adminItems.listAccessDetails': {
		riskLevel: 'read',
		description:
			'Returns a list of users (including groups and service principals) and lists their workspace roles (preview).',
	},
	'adminLabels.bulkRemove': {
		riskLevel: 'destructive',
		description:
			"Remove sensitivity labels from Fabric items (such as lakehouses and reports) by item ID. The sensitivity labels of the autogenerated items linked to the items in the call, are removed and their IDs aren't returned. Items with linked autogenerated items that are supported are: Lakehouse, Warehouse, Datamart, SQLDatabase, MirroredDatabase (user sign-in only). For a usage example, see Set or remove sensitivity labels.",
	},
	'adminLabels.bulkSet': {
		riskLevel: 'destructive',
		description:
			"Set sensitivity labels on Fabric items, such as lakehouses and reports, by item ID. The sensitivity labels are applied to the autogenerated items related to the requested items, and their IDs aren't returned. Items with linked autogenerated items that are supported are: Lakehouse, Warehouse, Datamart, SQLDatabase and MirroredDatabase (user sign-in only). To set a sensitivity label using this API the admin user or the delegated user, if provided, must have the label included in their label policy. For a usage example see: Set or remove sensitivity labels.",
	},
	'adminPolicySets.activate': {
		riskLevel: 'destructive',
		description: 'Activates the policy set on the tenant scope (preview).',
	},
	'adminPolicySets.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivates the policy set from the tenant scope (preview).',
	},
	'adminPolicySets.getActive': {
		riskLevel: 'read',
		description: 'Returns the active policy set on the tenant scope (preview).',
	},
	'adminSharingLinks.bulkRemove': {
		riskLevel: 'destructive',
		description:
			'Deletes all organization sharing links for the specified Fabric items. This action cannot be undone (preview). Use LinksSharedToWholeOrganization PowerBI Admin REST API to get Power BI Reports shared via organizational sharing links.',
	},
	'adminSharingLinks.removeAll': {
		riskLevel: 'destructive',
		description:
			'Deletes all organization sharing links for all Fabric items in the tenant. This action cannot be undone (preview). Use LinksSharedToWholeOrganization PowerBI Admin REST API to get Power BI Reports shared via organizational sharing links.',
	},
	'adminTags.bulkCreate': {
		riskLevel: 'write',
		description: 'Create new tags.',
	},
	'adminTags.delete': {
		riskLevel: 'destructive',
		description: 'Delete the specified tag.',
	},
	'adminTags.list': {
		riskLevel: 'read',
		description: "Returns a list of all the tenant's tags.",
	},
	'adminTags.update': {
		riskLevel: 'write',
		description: 'Updates the specified tag.',
	},
	'adminTenantSettings.deleteCapacityOverride': {
		riskLevel: 'destructive',
		description: 'Remove given tenant setting override for given capacity Id.',
	},
	'adminTenantSettings.list': {
		riskLevel: 'read',
		description: 'Returns a list of the tenant settings.',
	},
	'adminTenantSettings.listCapacitiesOverrides': {
		riskLevel: 'read',
		description:
			'Returns list of tenant setting overrides that override at the capacities. A maximum of 10,000 records can be returned per request. With the continuation token provided in the response, you can get the next 10,000 records.',
	},
	'adminTenantSettings.listCapacityOverridesByCapacityId': {
		riskLevel: 'read',
		description:
			'Returns list of tenant setting overrides that override for given capacity Id.',
	},
	'adminTenantSettings.listDomainsOverrides': {
		riskLevel: 'read',
		description:
			'Returns list of domain delegation setting overrides. A maximum of 10,000 records can be returned per request. With the continuation token provided in the response, you can get the next 10,000 records.',
	},
	'adminTenantSettings.listWorkspacesOverrides': {
		riskLevel: 'read',
		description:
			'Returns list of workspace delegation setting overrides. A maximum of 10,000 records can be returned per request. With the continuation token provided in the response, you can get the next 10,000 records.',
	},
	'adminTenantSettings.update': {
		riskLevel: 'destructive',
		description: 'Update a given tenant setting.',
	},
	'adminTenantSettings.updateCapacityOverride': {
		riskLevel: 'destructive',
		description: 'Update given tenant setting override for given capacity Id.',
	},
	'adminUsers.listAccessEntities': {
		riskLevel: 'read',
		description:
			'Returns a list of permission details for Fabric and PowerBI items the specified user can access (preview). A maximum of 10,000 records can be returned per request. With the continuous token provided in the response, you can get the next 10,000 records. Page order: 1. Fabric items 2. Datamarts 3. Reports 4. Dashboards 5. SemanticModels 6. Apps 7. Dataflows.',
	},
	'adminWorkloads.createAssignment': {
		riskLevel: 'destructive',
		description: 'Create workload assignment.',
	},
	'adminWorkloads.deleteAssignment': {
		riskLevel: 'destructive',
		description: 'Delete workload assignment.',
	},
	'adminWorkloads.list': {
		riskLevel: 'read',
		description:
			'Returns all workloads, optionally filtered by assignment status. If AssignmentStatus is not specified or set to AssignmentStatus.Any, the result will include assigned workloads and unassigned workloads. Note: Only published workloads are visible.',
	},
	'adminWorkloads.listAssignments': {
		riskLevel: 'read',
		description:
			'List all workload assignments. The result contains a list of assignments which can be filtered by the workload ID and assignment type. Note: Only published workloads are visible.',
	},
	'adminWorkspaces.get': {
		riskLevel: 'read',
		description: 'Returns the specified workspace (preview).',
	},
	'adminWorkspaces.grantAdminTemporaryAccess': {
		riskLevel: 'destructive',
		description:
			"Grants admin temporary (24h) access to a user's 'My Workspace'.",
	},
	'adminWorkspaces.list': {
		riskLevel: 'read',
		description:
			'Returns a list of workspaces. A maximum of 10,000 records can be returned per request. With the continuation token provided in the response, you can get the next 10,000 records.',
	},
	'adminWorkspaces.listAccessDetails': {
		riskLevel: 'read',
		description:
			'Returns a list of users (including groups and ServicePrincipals) that have access to the specified workspace (preview).',
	},
	'adminWorkspaces.listGitConnections': {
		riskLevel: 'read',
		description:
			'Returns a list of Git connections (preview). A maximum of 1,000 records can be returned per request. With the continuous token provided in the response, you can get the next 1,000 records.',
	},
	'adminWorkspaces.listNetworkingCommunicationPolicies': {
		riskLevel: 'read',
		description:
			'Returns network communication policy settings for all workspaces in the tenant. Returns paginated network communication policy details for all workspaces. The response includes inbound access protection settings (public access rules and IP firewall rules), outbound access protection settings (public access rules, connection rules, gateway rules, Git policy, and managed private endpoints), and workspace metadata. With the continuation token provided in the response, you can get the next set of records.',
	},
	'adminWorkspaces.removeAdminTemporaryAccess': {
		riskLevel: 'destructive',
		description: "Removes admin temporary access from a user's 'My Workspace'.",
	},
	'adminWorkspaces.restore': {
		riskLevel: 'destructive',
		description: 'Restores a deleted workspace (preview).',
	},
	'anomalyDetectors.create': {
		riskLevel: 'write',
		description:
			'Creates a AnomalyDetector in the specified workspace (preview, user sign-in only). To create an AnomalyDetector with a definition, refer to the AnomalyDetector article.',
	},
	'anomalyDetectors.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified AnomalyDetector (preview, user sign-in only).',
	},
	'anomalyDetectors.get': {
		riskLevel: 'read',
		description:
			'Returns properties of the specified AnomalyDetector (preview, user sign-in only).',
	},
	'anomalyDetectors.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified AnomalyDetector definition (preview, user sign-in only). When you get an AnomalyDetector's definition, the sensitivity label is not part of the definition.",
	},
	'anomalyDetectors.list': {
		riskLevel: 'read',
		description:
			'Returns a list of AnomalyDetectors from the specified workspace (preview, user sign-in only).',
	},
	'anomalyDetectors.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified AnomalyDetector (preview, user sign-in only).',
	},
	'anomalyDetectors.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified AnomalyDetector (preview, user sign-in only). Updating the AnomalyDetector's definition does not affect its sensitivity label.",
	},
	'apacheAirflowJobs.create': {
		riskLevel: 'write',
		description: 'Creates an Apache Airflow job in the specified workspace.',
	},
	'apacheAirflowJobs.createAirflowPoolTemplate': {
		riskLevel: 'write',
		description: 'Create an Apache Airflow pool template (preview).',
	},
	'apacheAirflowJobs.createOrUpdateFile': {
		riskLevel: 'destructive',
		description: 'Creates or updates an Apache Airflow job file (preview).',
	},
	'apacheAirflowJobs.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Apache Airflow job.',
	},
	'apacheAirflowJobs.deleteAirflowPoolTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete an Apache Airflow pool template (preview). Deleting the default pool template will reset the workspace back to the starter pool.',
	},
	'apacheAirflowJobs.deleteFile': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Apache Airflow job file (preview).',
	},
	'apacheAirflowJobs.deployRequirements': {
		riskLevel: 'destructive',
		description:
			'Deploys requirements for an Apache Airflow job environment (preview).',
	},
	'apacheAirflowJobs.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified Apache Airflow job.',
	},
	'apacheAirflowJobs.getAirflowPoolTemplate': {
		riskLevel: 'read',
		description: 'Get an Apache Airflow pool template (preview).',
	},
	'apacheAirflowJobs.getAirflowWorkspaceSettings': {
		riskLevel: 'read',
		description: 'Get Apache Airflow workspace settings (preview).',
	},
	'apacheAirflowJobs.getCompute': {
		riskLevel: 'read',
		description:
			'Returns the compute configuration for the specified Apache Airflow job environment (preview).',
	},
	'apacheAirflowJobs.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified Apache Airflow job public definition. When you get an Apache Airflow job's public definition, the sensitivity label is not a part of the definition.",
	},
	'apacheAirflowJobs.getEnvironment': {
		riskLevel: 'read',
		description:
			'Gets the Apache Airflow environment for the specified Apache Airflow job (preview).',
	},
	'apacheAirflowJobs.getFile': {
		riskLevel: 'read',
		description: 'Returns the specified Apache Airflow job file (preview).',
	},
	'apacheAirflowJobs.getSettings': {
		riskLevel: 'read',
		description:
			'Returns the environment settings for the specified Apache Airflow job (preview).',
	},
	'apacheAirflowJobs.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Apache Airflow jobs from the specified workspace.',
	},
	'apacheAirflowJobs.listAirflowPoolTemplates': {
		riskLevel: 'read',
		description: 'List Apache Airflow pool templates (preview).',
	},
	'apacheAirflowJobs.listFiles': {
		riskLevel: 'read',
		description:
			'Returns a list of Apache Airflow job files from the specified Apache Airflow job (preview).',
	},
	'apacheAirflowJobs.listLibraries': {
		riskLevel: 'read',
		description:
			'Returns a list of installed libraries for the specified Apache Airflow job environment (preview).',
	},
	'apacheAirflowJobs.startEnvironment': {
		riskLevel: 'destructive',
		description: 'Starts an Apache Airflow job environment (preview).',
	},
	'apacheAirflowJobs.stopEnvironment': {
		riskLevel: 'destructive',
		description: 'Stops an Apache Airflow job environment (preview).',
	},
	'apacheAirflowJobs.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified Apache Airflow job.',
	},
	'apacheAirflowJobs.updateAirflowWorkspaceSettings': {
		riskLevel: 'write',
		description: 'Update Apache Airflow workspace settings (preview).',
	},
	'apacheAirflowJobs.updateCompute': {
		riskLevel: 'write',
		description:
			'Updates the compute configuration for an Apache Airflow job environment (preview).',
	},
	'apacheAirflowJobs.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified Apache Airflow job. Updating an Apache Airflow job's definition does not affect its sensitivity label.",
	},
	'apacheAirflowJobs.updateSettings': {
		riskLevel: 'write',
		description:
			'Updates the settings for an Apache Airflow job environment (preview).',
	},
	'appBackends.create': {
		riskLevel: 'write',
		description:
			'Create an AppBackend in the specified workspace. Creates an AppBackend in the specified workspace.',
	},
	'appBackends.delete': {
		riskLevel: 'destructive',
		description: 'Delete the specified AppBackend.',
	},
	'appBackends.get': {
		riskLevel: 'read',
		description:
			'Get the specified AppBackend. Returns properties of the specified AppBackend.',
	},
	'appBackends.list': {
		riskLevel: 'read',
		description:
			'List AppBackends in the specified workspace. Lists AppBackends in the specified workspace.',
	},
	'appBackends.update': {
		riskLevel: 'write',
		description:
			'Update the specified AppBackend. Updates the properties of the specified AppBackend.',
	},
	'azureDatabricksStorages.create': {
		riskLevel: 'write',
		description:
			'Creates an AzureDatabricksStorage in the specified workspace (preview). To create an AzureDatabricksStorage with a public definition, refer to the AzureDatabricksStorage definition article.',
	},
	'azureDatabricksStorages.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified AzureDatabricksStorage (preview).',
	},
	'azureDatabricksStorages.get': {
		riskLevel: 'read',
		description:
			'Returns the properties of the specified AzureDatabricksStorage (preview).',
	},
	'azureDatabricksStorages.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified AzureDatabricksStorage public definition (preview). When you get an AzureDatabricksStorage's public definition, the sensitivity label is not a part of the definition.",
	},
	'azureDatabricksStorages.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Azure Databricks storage items from the specified workspace (preview).',
	},
	'azureDatabricksStorages.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified AzureDatabricksStorage (preview).',
	},
	'azureDatabricksStorages.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified AzureDatabricksStorage (preview). Updating the AzureDatabricksStorage's definition does not affect its sensitivity label.",
	},
	'capacities.get': {
		riskLevel: 'read',
		description: 'Returns specified capacity information.',
	},
	'capacities.getOverageConfiguration': {
		riskLevel: 'read',
		description:
			'Gets the overage configuration for the specified capacity (preview).',
	},
	'capacities.list': {
		riskLevel: 'read',
		description:
			'Returns a list of capacities the principal can access (either administrator or a contributor).',
	},
	'capacities.updateOverageConfiguration': {
		riskLevel: 'destructive',
		description:
			'Updates the overage configuration for the specified capacity (preview).',
	},
	'catalog.search': {
		riskLevel: 'read',
		description:
			'The Catalog Search API enables programmatic discovery of OneLake catalog entries across workspaces. It supports cross-workspace search over catalog metadata and returns results filtered to entries the calling principal is authorized to access. Search results include stable identifiers that are intended to be used with complementary Fabric APIs to retrieve additional details or perform supported actions (preview). A CatalogEntry is a discoverable metadata representation of a Microsoft Fabric entity. Catalog entries are intended for metadata discovery only and do not grant access to underlying data or item content.',
	},
	'connections.addRoleAssignment': {
		riskLevel: 'destructive',
		description:
			'Adds a connection role assignment. To get the principal user ID required for request body, see Find the user ID.',
	},
	'connections.create': {
		riskLevel: 'destructive',
		description:
			'Creates a connection. To encrypt credentials, see Configure credentials programmatically.',
	},
	'connections.delete': {
		riskLevel: 'destructive',
		description: 'Delete connection by ID.',
	},
	'connections.deleteRoleAssignment': {
		riskLevel: 'destructive',
		description:
			'Delete the specified role assignment for the connection. To get the principal user ID required for request body, see Find the user ID.',
	},
	'connections.get': {
		riskLevel: 'read',
		description: 'Get connection by ID.',
	},
	'connections.getRoleAssignment': {
		riskLevel: 'read',
		description:
			"Returns the principal's role assignment for the connection. To get the principal user ID required for request body, see Find the user ID.",
	},
	'connections.list': {
		riskLevel: 'read',
		description:
			'Returns a list of on-premises, virtual network and cloud connections the user has permission for.',
	},
	'connections.listRoleAssignments': {
		riskLevel: 'read',
		description: 'Returns a list of connection role assignments.',
	},
	'connections.listSupportedTypes': {
		riskLevel: 'read',
		description: 'Lists supported connection types.',
	},
	'connections.test': {
		riskLevel: 'read',
		description:
			'Tests the connection. Provides the status of the specified connection. [!NOTE].',
	},
	'connections.update': {
		riskLevel: 'destructive',
		description:
			'Updates connection by ID. To encrypt credentials, see Configure credentials programmatically.',
	},
	'connections.updateRoleAssignment': {
		riskLevel: 'destructive',
		description:
			"Updates the principal's role assignment for the connection. To get the principal user ID required for request body, see Find the user ID.",
	},
	'copyJobs.create': {
		riskLevel: 'write',
		description:
			'Creates a CopyJob in the specified workspace. To create a CopyJob with a public definition, refer to CopyJob.',
	},
	'copyJobs.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified CopyJob.',
	},
	'copyJobs.deleteExecuteSchedule': {
		riskLevel: 'destructive',
		description: 'Deletes the specified CopyJob execute schedule.',
	},
	'copyJobs.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified CopyJob.',
	},
	'copyJobs.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified CopyJob public definition. When you get a CopyJob's public definition, the sensitivity label is not a part of the definition.",
	},
	'copyJobs.getExecuteJobInstance': {
		riskLevel: 'read',
		description: 'Gets the specified CopyJob execute job instance.',
	},
	'copyJobs.getExecuteSchedule': {
		riskLevel: 'read',
		description: 'Gets the specified CopyJob execute schedule.',
	},
	'copyJobs.list': {
		riskLevel: 'read',
		description: 'Returns a list of CopyJobs from the specified workspace.',
	},
	'copyJobs.listExecuteJobInstances': {
		riskLevel: 'read',
		description: 'List execute job instances for the specified CopyJob.',
	},
	'copyJobs.listExecuteSchedules': {
		riskLevel: 'read',
		description: 'Lists execute schedules for the specified CopyJob.',
	},
	'copyJobs.reset': {
		riskLevel: 'destructive',
		description:
			'Resets the specified CopyJob. If `resetAllCopyJobEntities` is true, all entities are reset. Otherwise, only the specified entities are reset.',
	},
	'copyJobs.runOnDemandExecute': {
		riskLevel: 'destructive',
		description: 'Run an on-demand execute job instance.',
	},
	'copyJobs.scheduleExecute': {
		riskLevel: 'destructive',
		description: 'Creates an execute schedule for the specified CopyJob.',
	},
	'copyJobs.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified CopyJob.',
	},
	'copyJobs.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified CopyJob. Updating the CopyJob's definition, does not affect its sensitivity label.",
	},
	'copyJobs.updateExecuteSchedule': {
		riskLevel: 'destructive',
		description: 'Updates the specified CopyJob execute schedule.',
	},
	'cosmosDbDatabases.create': {
		riskLevel: 'write',
		description: 'Creates a Cosmos DB database in the specified workspace.',
	},
	'cosmosDbDatabases.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Cosmos DB database.',
	},
	'cosmosDbDatabases.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified Cosmos DB database.',
	},
	'cosmosDbDatabases.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified Cosmos DB database public definition. When you get a Cosmos DB database's public definition, the sensitivity label is not a part of the definition.",
	},
	'cosmosDbDatabases.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Cosmos DB databases from the specified workspace.',
	},
	'cosmosDbDatabases.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified Cosmos DB database.',
	},
	'cosmosDbDatabases.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified Cosmos DB database. Updating the Cosmos DB database's definition, does not affect its sensitivity label.",
	},
	'customStreamConnectors.create': {
		riskLevel: 'write',
		description:
			'Creates a Custom Stream Connector in the specified workspace (preview). You can optionally include a `definition` to create the Custom Stream Connector with its content. If no definition is provided, the Custom Stream Connector is created without one, and its content can be supplied later through the update definition API.',
	},
	'customStreamConnectors.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Custom Stream Connector (preview).',
	},
	'customStreamConnectors.get': {
		riskLevel: 'read',
		description: 'Gets the specified Custom Stream Connector (preview).',
	},
	'customStreamConnectors.getDefinition': {
		riskLevel: 'read',
		description:
			'Returns the specified Custom Stream Connector public definition (preview).',
	},
	'customStreamConnectors.list': {
		riskLevel: 'read',
		description:
			'Lists Custom Stream Connectors in the specified workspace (preview).',
	},
	'customStreamConnectors.update': {
		riskLevel: 'write',
		description: 'Updates the specified Custom Stream Connector (preview).',
	},
	'customStreamConnectors.updateDefinition': {
		riskLevel: 'destructive',
		description:
			'Overrides the definition for the specified Custom Stream Connector (preview).',
	},
	'dashboards.list': {
		riskLevel: 'read',
		description:
			'Returns a list of dashboards from the specified workspace (user sign-in only).',
	},
	'dataAccessRoles.createOrUpdate': {
		riskLevel: 'destructive',
		description: 'Creates or updates data access roles in OneLake.',
	},
	'dataAccessRoles.createOrUpdateSingle': {
		riskLevel: 'destructive',
		description: 'Creates or updates (upserts) a single data access role.',
	},
	'dataAccessRoles.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a single data access role.',
	},
	'dataAccessRoles.get': {
		riskLevel: 'read',
		description: 'Returns data access role details for the given role name.',
	},
	'dataAccessRoles.list': {
		riskLevel: 'read',
		description: 'Returns a list of OneLake roles.',
	},
	'dataAccessRoles.listPrincipalAccess': {
		riskLevel: 'read',
		description:
			'Gets the principal access records for a principal on an item (preview). Returns the consolidated effective access of the specified principal on a given item: the permitted and denied paths, the level of access, and the column-level (CLS) and row-level (RLS) security constraints, computed at query time across all applicable roles.',
	},
	'dataAgents.create': {
		riskLevel: 'write',
		description:
			'Creates a DataAgent in the specified workspace. To create DataAgent with a public definition, refer to DataAgent article.',
	},
	'dataAgents.createStagingDatasource': {
		riskLevel: 'write',
		description:
			'Creates a datasource in the staging environment of the specified DataAgent (preview). This operation creates a datasource for an existing Fabric item.',
	},
	'dataAgents.createStagingDatasourceFewshot': {
		riskLevel: 'write',
		description:
			'Creates a new fewshot for a staging datasource of the specified DataAgent (preview).',
	},
	'dataAgents.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified DataAgent.',
	},
	'dataAgents.deleteAllStagingDatasourceFewshots': {
		riskLevel: 'destructive',
		description:
			'Deletes all fewshots for a staging datasource of the specified DataAgent (preview).',
	},
	'dataAgents.deleteStagingDatasource': {
		riskLevel: 'destructive',
		description:
			"Deletes a datasource from the staging environment of the specified DataAgent (preview). Deletes the datasource from the DataAgent. The underlying Fabric item isn't deleted.",
	},
	'dataAgents.deleteStagingDatasourceElement': {
		riskLevel: 'destructive',
		description:
			'Deletes a schema element that is no longer present in the live schema from a staging datasource (preview). Use this API to remove a stale element from the saved datasource schema after it has been removed from the live datasource schema. This API does not automatically remove elements when the live schema changes, so callers can review the change and decide whether to delete the saved element themselves. An element can be deleted only when it is no longer present in the live datasource schema. If the element still exists in the live datasource schema, the request fails.',
	},
	'dataAgents.deleteStagingDatasourceFewshot': {
		riskLevel: 'destructive',
		description: 'Deletes a specific staging fewshot (preview).',
	},
	'dataAgents.deleteStagingDatasourceTopic': {
		riskLevel: 'destructive',
		description:
			'Deletes a staging topic file (preview). Removes a topic file from the staging area.',
	},
	'dataAgents.downloadFeedbackAttachments': {
		riskLevel: 'read',
		description:
			"Downloads the attachments for the specified feedback record as a ZIP file (preview, user sign-in only). The ZIP file contains the files attached to the feedback, such as a screenshot. These files can contain personal information. Downloaded attachments don't preserve Microsoft sensitivity labels or protections. To acknowledge this, set `allowDownloadWithoutSensitivityLabel` to `true` on every request. After the earlier checks described below pass, leaving it out or setting it to `false` returns `400 SensitivityLabelAcknowledgementRequired` and no attachment content. The API only returns attachments for feedback that the person who submitted it agreed to share with the creators of the Fabric data agent. Before returning any files, the API checks that the feedback record belongs to the Fabric data agent in the request. If that association can't be verified, the API returns `404 EntityNotFound`. The server chooses the file name; callers can't provide one. When the original attachments have expired, a successful download can contain only a localized `README.txt` file explaining their unavailability. Missing or unavailable feedback or attachment bundles can instead return `404 EntityNotFound`. Use the `language` parameter to choose the language of the retention notice. Query parameters must follow these rules: - `beta` must appear exactly once, set to `true`. Otherwise, the API returns a generic `404 Not Found` error. - `language` and `allowDownloadWithoutSensitivityLabel` can each appear only once, and their values can't be empty or whitespace-only. - `allowDownloadWithoutSensitivityLabel` must be a boolean value. Letter case and spaces around the value don't matter, but numbers such as `1` and `0` aren't accepted. Only `true` allows a download. Repeated, empty, or whitespace-only `language` or `allowDownloadWithoutSensitivityLabel` values, and non-boolean acknowledgement values, return `400 InvalidInput`. The API ignores query parameters that it doesn't recognize. The API checks each request in the following order. If more than one check fails, it returns the error for the first one: 1. Authentication, permissions, feature availability, and the `beta` parameter. 2. Repeated, empty, or whitespace-only query-parameter checks. 3. The `allowDownloadWithoutSensitivityLabel` value. 4. The format of the feedback ID and the `language` value. 5. Finding the feedback record, verifying ownership and consent, and retrieving its attachments. For example, assuming authentication, permissions, feature availability, `beta`, and the repeated/blank query-parameter checks pass, an invalid feedback ID without acknowledgement returns `SensitivityLabelAcknowledgementRequired`. Setting the acknowledgement to `true` makes the same request return `InvalidInput` instead.",
	},
	'dataAgents.downloadPublishedDatasourceTopic': {
		riskLevel: 'read',
		description:
			'Downloads a published topic file by file name (preview). Returns the raw markdown content of the topic file.',
	},
	'dataAgents.downloadStagingDatasourceTopic': {
		riskLevel: 'read',
		description:
			'Downloads a staging topic file by file name (preview). Returns the raw markdown content of the topic file.',
	},
	'dataAgents.formatStagingDatasourceTopic': {
		riskLevel: 'read',
		description:
			'Formats a staging topic file content (preview). Returns a formatted version of the specified topic file content. The formatted content includes proper YAML frontmatter (name, description) and structured markdown. If no frontmatter exists, name and description are auto-generated from the content. The original file is not modified — the caller must upload the returned content using the PUT endpoint to apply the formatting.',
	},
	'dataAgents.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified DataAgent.',
	},
	'dataAgents.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified DataAgent public definition. When you get a DataAgent's public definition, the sensitivity label is not a part of the definition.",
	},
	'dataAgents.getFeedback': {
		riskLevel: 'read',
		description:
			"Gets the specified feedback record (preview, user sign-in only). Returns one feedback record for the specified Fabric data agent, including available AI context and chat history. The record can contain personal information, including comments, prompts, responses, and details about the person who submitted it. Use the `id` value from the Search Feedback (beta) results to identify the record. The API only returns feedback that the person who submitted it agreed to share with the creators of the Fabric data agent. Before returning the record, the API checks that it belongs to the Fabric data agent in the request. Missing or unavailable feedback, or feedback whose association with the data agent can't be verified, returns `404 EntityNotFound`. The API supports the `beta` query parameter. It must appear exactly once, set to `true`. Otherwise, the API returns a generic `404 Not Found` error. The API ignores query parameters that it doesn't recognize.",
	},
	'dataAgents.getPublishedDatasource': {
		riskLevel: 'read',
		description:
			'Returns metadata for a specific published datasource of the specified DataAgent (preview).',
	},
	'dataAgents.getPublishedDatasourceFewshot': {
		riskLevel: 'read',
		description: 'Returns a specific published fewshot by ID (preview).',
	},
	'dataAgents.getPublishedSettings': {
		riskLevel: 'read',
		description:
			'Returns the published settings for the specified DataAgent (preview).',
	},
	'dataAgents.getStagingDatasource': {
		riskLevel: 'read',
		description:
			'Returns metadata for a specific staging datasource of the specified DataAgent (preview).',
	},
	'dataAgents.getStagingDatasourceFewshot': {
		riskLevel: 'read',
		description: 'Returns a specific staging fewshot by ID (preview).',
	},
	'dataAgents.getStagingSettings': {
		riskLevel: 'read',
		description:
			'Returns the staging (draft) settings for the specified DataAgent (preview).',
	},
	'dataAgents.list': {
		riskLevel: 'read',
		description: 'Returns a list of DataAgents from the specified workspace.',
	},
	'dataAgents.listPublishedDatasourceElements': {
		riskLevel: 'read',
		description:
			'Returns schema elements at a level of the schema tree for a published datasource (preview). Elements represent the schema tree of a datasource (schemas, tables, columns). Navigate level-by-level using the `rootId` parameter.',
	},
	'dataAgents.listPublishedDatasourceFewshots': {
		riskLevel: 'read',
		description:
			'Returns a list of published fewshots for a datasource of the specified DataAgent (preview).',
	},
	'dataAgents.listPublishedDatasourceTopics': {
		riskLevel: 'read',
		description:
			'Returns a list of published topics for a datasource of the specified DataAgent (preview). Returns a paginated list of topic file names for the specified datasource. To retrieve the content of a specific topic, use the download endpoint with the `fileName`.',
	},
	'dataAgents.listPublishedDatasources': {
		riskLevel: 'read',
		description:
			'Returns a list of published datasources for the specified DataAgent (preview).',
	},
	'dataAgents.listStagingDatasourceElements': {
		riskLevel: 'read',
		description:
			'Returns schema elements at a level of the schema tree for a staging datasource (preview). Elements represent the schema tree of a datasource (schemas, tables, columns). Navigate level-by-level using the `rootId` parameter.',
	},
	'dataAgents.listStagingDatasourceFewshots': {
		riskLevel: 'read',
		description:
			'Returns a list of staging fewshots for a datasource of the specified DataAgent (preview).',
	},
	'dataAgents.listStagingDatasourceTopics': {
		riskLevel: 'read',
		description:
			'Returns a list of staging topics for a datasource of the specified DataAgent (preview). Returns a paginated list of topic file names for the specified datasource. To retrieve the content of a specific topic, use the download endpoint with the `fileName`.',
	},
	'dataAgents.listStagingDatasources': {
		riskLevel: 'read',
		description:
			'Returns a list of staging datasources for the specified DataAgent (preview).',
	},
	'dataAgents.publish': {
		riskLevel: 'destructive',
		description:
			'Publishes the staging configuration of the specified DataAgent (preview). Promotes the current staging state to the published environment, making it live.',
	},
	'dataAgents.resetStaging': {
		riskLevel: 'destructive',
		description:
			'Reverts the staging environment of the specified DataAgent to the published state (preview). Discards all unpublished changes in the staging environment.',
	},
	'dataAgents.searchFeedback': {
		riskLevel: 'read',
		description:
			"Searches feedback for the specified Fabric data agent (preview, user sign-in only). Returns a filtered, sorted, and paginated list of Microsoft One Customer Voice (OCV) feedback for the specified Fabric data agent. Feedback can contain personal information, including comments, prompts, responses, and details about the person who submitted it. The API only returns feedback that the person who submitted it agreed to share with the creators of the Fabric data agent. Results are filtered first, then sorted and divided into pages. For the first page, you can provide a request body to filter and sort the feedback, and use `pageSize` to choose the page size. To get the next page, send a POST request to the returned `continuationUri` without a request body or `pageSize`. The API reuses the original query and page size. The API supports the `beta`, `pageSize`, and `continuationToken` query parameters. The `beta` parameter must appear exactly once, set to `true`. Otherwise, the API returns a generic `404 Not Found` error. Repeated, empty, or whitespace-only `pageSize` or `continuationToken` values return `400 InvalidInput`. The API ignores query parameters that it doesn't recognize.",
	},
	'dataAgents.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified DataAgent.',
	},
	'dataAgents.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified DataAgent. Updating the DataAgent's definition, does not affect its sensitivity label.",
	},
	'dataAgents.updateStagingDatasource': {
		riskLevel: 'write',
		description:
			'Updates metadata for a specific staging datasource of the specified DataAgent (preview). Only provided fields are updated.',
	},
	'dataAgents.updateStagingDatasourceElement': {
		riskLevel: 'write',
		description:
			'Updates a specific schema element for a staging datasource (preview). Select/deselect an element or set a custom description. Only provided fields are updated.',
	},
	'dataAgents.updateStagingDatasourceFewshot': {
		riskLevel: 'write',
		description:
			'Updates a specific staging fewshot (preview). Only provided fields are updated.',
	},
	'dataAgents.updateStagingSettings': {
		riskLevel: 'write',
		description:
			'Updates the staging settings for the specified DataAgent (preview). Only provided fields are updated.',
	},
	'dataAgents.uploadStagingDatasourceTopic': {
		riskLevel: 'write',
		description:
			'Uploads a staging topic file (preview). Creates or replaces a topic file in the staging area. The file content must be markdown format. If a file with the same name already exists, it is replaced.',
	},
	'dataBuildToolJobs.create': {
		riskLevel: 'write',
		description:
			'Creates a DataBuildToolJob in the specified workspace (preview). To create a DataBuildToolJob with a definition, refer to DataBuildToolJob article.',
	},
	'dataBuildToolJobs.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified DataBuildToolJob (preview).',
	},
	'dataBuildToolJobs.get': {
		riskLevel: 'read',
		description:
			'Returns properties of the specified DataBuildToolJob (preview).',
	},
	'dataBuildToolJobs.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified DataBuildToolJob public definition (preview). When you get a DataBuildToolJob's definition, the sensitivity label is not a part of the definition.",
	},
	'dataBuildToolJobs.list': {
		riskLevel: 'read',
		description:
			'Returns a list of DataBuildToolJobs from the specified workspace (preview).',
	},
	'dataBuildToolJobs.runOnDemandExecute': {
		riskLevel: 'destructive',
		description:
			'Run on-demand DataBuildToolJob execute job instance (preview).',
	},
	'dataBuildToolJobs.schedule': {
		riskLevel: 'destructive',
		description:
			'Create a new execute schedule for a DataBuildToolJob (preview).',
	},
	'dataBuildToolJobs.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified DataBuildToolJob (preview).',
	},
	'dataBuildToolJobs.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified DataBuildToolJob (preview). Updating the DataBuildToolJob's definition, does not affect its sensitivity label.",
	},
	'dataPipelines.create': {
		riskLevel: 'write',
		description: 'Creates a data pipeline in the specified workspace.',
	},
	'dataPipelines.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified data pipeline.',
	},
	'dataPipelines.deleteExecuteSchedule': {
		riskLevel: 'destructive',
		description: 'Deletes the specified execute schedule for a data pipeline.',
	},
	'dataPipelines.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified data pipeline.',
	},
	'dataPipelines.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified data pipeline public definition. When you get a DataPipeline's public definition, the sensitivity label is not a part of the definition.",
	},
	'dataPipelines.getExecuteJobInstance': {
		riskLevel: 'read',
		description:
			'Returns the specified execute job instance for a data pipeline.',
	},
	'dataPipelines.getExecuteSchedule': {
		riskLevel: 'read',
		description: 'Returns the specified execute schedule for a data pipeline.',
	},
	'dataPipelines.list': {
		riskLevel: 'read',
		description:
			'Returns a list of data pipelines from the specified workspace.',
	},
	'dataPipelines.listExecuteJobInstances': {
		riskLevel: 'read',
		description:
			'Returns a list of execute job instances for the specified data pipeline.',
	},
	'dataPipelines.listExecuteSchedules': {
		riskLevel: 'read',
		description:
			'Returns a list of execute schedules for the specified data pipeline.',
	},
	'dataPipelines.runOnDemandExecute': {
		riskLevel: 'destructive',
		description: 'Runs an on-demand execute job instance.',
	},
	'dataPipelines.scheduleExecute': {
		riskLevel: 'destructive',
		description: 'Create a new execute schedule for a data pipeline.',
	},
	'dataPipelines.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified data pipeline.',
	},
	'dataPipelines.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified data pipeline. Updating the DataPipeline's definition, does not affect its sensitivity label.",
	},
	'dataPipelines.updateExecuteSchedule': {
		riskLevel: 'destructive',
		description: 'Updates the specified execute schedule for a data pipeline.',
	},
	'dataflows.create': {
		riskLevel: 'write',
		description:
			'Creates a Dataflow in the specified workspace. To create Dataflow with a public definition, refer to Dataflow article.',
	},
	'dataflows.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Dataflow.',
	},
	'dataflows.discoverParameters': {
		riskLevel: 'read',
		description: 'Retrieves all parameters defined in the specified Dataflow.',
	},
	'dataflows.executeQuery': {
		riskLevel: 'read',
		description:
			'Executes a query against a dataflow and returns the result. Executes a specified query against a dataflow and streams the result back to the caller. Supports using custom mashup documents for advanced scenarios.',
	},
	'dataflows.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified Dataflow.',
	},
	'dataflows.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified Dataflow public definition. When you get a Dataflow's public definition, the sensitivity label is not a part of the definition.",
	},
	'dataflows.list': {
		riskLevel: 'read',
		description: 'Returns a list of Dataflows from the specified workspace.',
	},
	'dataflows.listUpgradeReadiness': {
		riskLevel: 'read',
		description:
			'Lists Gen1 dataflow upgrade readiness results in the specified workspace. Evaluates all Gen1 dataflows in the specified workspace and returns a deterministic readiness verdict with the reasons behind it. Gen2 dataflows are excluded.',
	},
	'dataflows.runOnDemandApplyChanges': {
		riskLevel: 'destructive',
		description:
			'Run on-demand apply changes job instance (preview, user sign-in only).',
	},
	'dataflows.runOnDemandExecute': {
		riskLevel: 'destructive',
		description:
			'Run on-demand execute job instance (preview, user sign-in only).',
	},
	'dataflows.scheduleApplyChanges': {
		riskLevel: 'destructive',
		description:
			'Create a new apply changes schedule for a dataflow. A dataflow can create maximum 20 schedulers (preview, user sign-in only).',
	},
	'dataflows.scheduleExecute': {
		riskLevel: 'destructive',
		description:
			'Create a new execute schedule for a dataflow. A dataflow can create maximum 20 schedulers (preview, user sign-in only).',
	},
	'dataflows.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified Dataflow.',
	},
	'dataflows.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified Dataflow. Updating the Dataflow's definition, does not affect its sensitivity label.",
	},
	'dataflows.upgrade': {
		riskLevel: 'destructive',
		description:
			'Upgrades Gen1 dataflows in the specified workspace. Upgrades a caller-supplied batch of Gen1 dataflows to Dataflow Gen2 in place. Each successful upgrade preserves the dataflow identifier and workspace. The batch supports partial success. The operation returns the batch result synchronously when processing completes immediately, or returns an accepted response for asynchronous processing and makes the result available through the long-running operation.',
	},
	'datamarts.list': {
		riskLevel: 'read',
		description:
			'Returns a list of datamarts from the specified workspace (user sign-in only).',
	},
	'deploymentPipelines.addRoleAssignment': {
		riskLevel: 'destructive',
		description: 'Adds a deployment pipeline role assignment.',
	},
	'deploymentPipelines.assignWorkspaceToStage': {
		riskLevel: 'write',
		description:
			"Assigns the specified workspace to the specified deployment pipeline stage. This operation will fail if there's an active deployment operation.",
	},
	'deploymentPipelines.create': {
		riskLevel: 'write',
		description: 'Creates a new deployment pipeline.',
	},
	'deploymentPipelines.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified deployment pipeline.',
	},
	'deploymentPipelines.deleteRoleAssignment': {
		riskLevel: 'destructive',
		description: 'Deletes the specified deployment pipeline role assignment.',
	},
	'deploymentPipelines.deployStageContent': {
		riskLevel: 'destructive',
		description:
			'Deploys items from the specified stage of the specified deployment pipeline (preview). To use deployment plan support, callers must specify `true` as the value for the query parameter `beta`. To learn about items that are supported in deployment pipelines, see: Supported items.',
	},
	'deploymentPipelines.get': {
		riskLevel: 'read',
		description: 'Returns the specified deployment pipeline metadata.',
	},
	'deploymentPipelines.getOperation': {
		riskLevel: 'read',
		description:
			'Returns the details of the specified deploy operation performed on the specified deployment pipeline, including the deployment execution plan.',
	},
	'deploymentPipelines.getStage': {
		riskLevel: 'read',
		description: 'Returns the specified deployment pipeline stage metadata.',
	},
	'deploymentPipelines.list': {
		riskLevel: 'read',
		description: 'Returns a list of deployment pipelines the user can access.',
	},
	'deploymentPipelines.listOperations': {
		riskLevel: 'read',
		description:
			'Returns a list of the up-to-20 most recent deploy operations performed on the specified deployment pipeline.',
	},
	'deploymentPipelines.listRoleAssignments': {
		riskLevel: 'read',
		description: 'Returns a list of deployment pipeline role assignments.',
	},
	'deploymentPipelines.listStageItems': {
		riskLevel: 'read',
		description:
			'Returns the supported items from the workspace assigned to the specified stage of the specified deployment pipeline. To learn about items that are supported in deployment pipelines, see: Supported items.',
	},
	'deploymentPipelines.listStages': {
		riskLevel: 'read',
		description: 'Returns the specified deployment pipeline stages.',
	},
	'deploymentPipelines.unassignWorkspaceFromStage': {
		riskLevel: 'write',
		description:
			"Unassigns the workspace from the specified stage in the specified deployment pipeline. This operation will fail if there's an active deployment operation.",
	},
	'deploymentPipelines.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified deployment pipeline.',
	},
	'deploymentPipelines.updateStage': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified deployment pipeline stage.',
	},
	'deploymentPlans.create': {
		riskLevel: 'write',
		description:
			'Creates a deployment plan in the specified workspace (preview). To create a deployment plan with a definition, refer to deployment plan article.',
	},
	'deploymentPlans.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified deployment plan (preview).',
	},
	'deploymentPlans.get': {
		riskLevel: 'read',
		description: 'Gets the specified deployment plan (preview).',
	},
	'deploymentPlans.getDefinition': {
		riskLevel: 'read',
		description:
			"Gets the deployment plan definition (preview). When you get a deployment plan's definition, the sensitivity label is not a part of the definition.",
	},
	'deploymentPlans.list': {
		riskLevel: 'read',
		description: 'Lists deployment plans in the specified workspace (preview).',
	},
	'deploymentPlans.update': {
		riskLevel: 'write',
		description: 'Updates the specified deployment plan (preview).',
	},
	'deploymentPlans.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Updates the deployment plan definition (preview). Updating the deployment plan's definition does not affect its sensitivity label.",
	},
	'digitalTwinBuilderFlows.create': {
		riskLevel: 'write',
		description:
			'Creates a Digital Twin Builder Flow in the specified workspace (preview). To create Digital Twin Builder Flow with a public definition, refer to the API reference article.',
	},
	'digitalTwinBuilderFlows.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Digital Twin Builder Flow (preview).',
	},
	'digitalTwinBuilderFlows.get': {
		riskLevel: 'read',
		description:
			'Returns properties of the specified Digital Twin Builder Flow (preview).',
	},
	'digitalTwinBuilderFlows.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified Digital Twin Builder Flow public definition (preview). When you get a Digital Twin Builder Flow's public definition, the sensitivity label is not a part of the definition.",
	},
	'digitalTwinBuilderFlows.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Digital Twin Builder Flows from the specified workspace (preview).',
	},
	'digitalTwinBuilderFlows.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified Digital Twin Builder Flow (preview).',
	},
	'digitalTwinBuilderFlows.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified Digital Twin Builder Flow (preview). Updating the Digital Twin Builder Flow's definition, does not affect its sensitivity label.",
	},
	'digitalTwinBuilders.create': {
		riskLevel: 'write',
		description:
			'Creates a DigitalTwinBuilder in the specified workspace (preview, user sign-in only). To create digitaltwinbuilder with definition, refer to DigitalTwinBuilder definition.',
	},
	'digitalTwinBuilders.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified DigitalTwinBuilder (preview, user sign-in only).',
	},
	'digitalTwinBuilders.get': {
		riskLevel: 'read',
		description:
			'Returns properties of the specified DigitalTwinBuilder (preview, user sign-in only).',
	},
	'digitalTwinBuilders.getDefinition': {
		riskLevel: 'read',
		description:
			'Returns the specified DigitalTwinBuilder public definition (preview, user sign-in only). When you get a digitaltwinbuilder public definition, the sensitivity label is not a part of the definition.',
	},
	'digitalTwinBuilders.list': {
		riskLevel: 'read',
		description:
			'Returns a list of DigitalTwinBuilders from the specified workspace (preview, user sign-in only).',
	},
	'digitalTwinBuilders.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified DigitalTwinBuilder (preview, user sign-in only).',
	},
	'digitalTwinBuilders.updateDefinition': {
		riskLevel: 'destructive',
		description:
			'Updates the definition of a specified DigitalTwinBuilder. The update overrides the current definition (preview, user sign-in only). Updating the digitaltwinbuilder definition, does not affect its sensitivity label.',
	},
	'domains.get': {
		riskLevel: 'read',
		description: 'Returns specified domain information.',
	},
	'domains.list': {
		riskLevel: 'read',
		description: "Returns a list of all the tenant's domains.",
	},
	'environments.cancelPublish': {
		riskLevel: 'destructive',
		description: 'Trigger an environment publish cancellation.',
	},
	'environments.create': {
		riskLevel: 'write',
		description: 'Creates an environment in the specified workspace.',
	},
	'environments.createCustomLivePoolSchedule': {
		riskLevel: 'destructive',
		description:
			"Creates a custom live pool schedule for the specified environment. Creates a recurring schedule that warms the environment's custom Spark live pool.",
	},
	'environments.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified environment.',
	},
	'environments.deleteCustomLivePoolSchedule': {
		riskLevel: 'destructive',
		description: 'Deletes the specified custom live pool schedule.',
	},
	'environments.deleteStagingCustomLibrary': {
		riskLevel: 'destructive',
		description:
			'Delete a custom library from environment. It supports deleting one file at a time. The supported file formats are .jar, .py, .whl, and .tar.gz.',
	},
	'environments.exportPublishedExternalLibraries': {
		riskLevel: 'read',
		description:
			'Export a set of external libraries published in the environment in `YML` format.',
	},
	'environments.exportStagingExternalLibraries': {
		riskLevel: 'read',
		description:
			'Export a set of external libraries saved in the environment in YML format.',
	},
	'environments.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified environment.',
	},
	'environments.getCustomLivePoolSchedule': {
		riskLevel: 'read',
		description: 'Gets the specified custom live pool schedule.',
	},
	'environments.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified environment public definition. When you get a environment's public definition, the sensitivity label is not a part of the definition.",
	},
	'environments.getPoolActivation': {
		riskLevel: 'read',
		description:
			'Gets properties of the specified pool activation. Returns detailed properties of a single pool activation, including Spark configuration and resource breakdown diagnostics.',
	},
	'environments.getPublishedSparkCompute': {
		riskLevel: 'read',
		description:
			'Get environment spark compute. When calling this API - callers must set the query parameter `beta` to the value `false`.',
	},
	'environments.getStagingPublishLog': {
		riskLevel: 'read',
		description:
			'Get environment publish log. Downloads the driver stdout log as UTF-8 plain text for the latest environment publish run — whether it succeeded or failed. The log is only available when the latest publish operation executed a Spark job and that job has completed.',
	},
	'environments.getStagingSparkCompute': {
		riskLevel: 'read',
		description:
			'Get environment staging spark compute. When calling this API - callers must set the query parameter `beta` to the value `false`.',
	},
	'environments.importStagingExternalLibraries': {
		riskLevel: 'write',
		description:
			'Upload spark external libraries as an `environment.yml` file into environment. It overrides the list of existing external libraries in environment. This API allows file upload at a time.',
	},
	'environments.list': {
		riskLevel: 'read',
		description: 'Returns a list of environments from the specified workspace.',
	},
	'environments.listCustomLivePoolSchedules': {
		riskLevel: 'read',
		description:
			'Lists custom live pool schedules for the specified environment.',
	},
	'environments.listPoolActivations': {
		riskLevel: 'read',
		description:
			'Lists pool activations for the specified environment. Returns pool activation history for a custom live pool associated with the specified environment.',
	},
	'environments.listPublishedLibraries': {
		riskLevel: 'read',
		description:
			'Get environment published libraries. When calling this API - callers must set the query parameter `beta` to the value `false` (`preview` query parameter has been replaced by `beta`. For backward compatibility, `preview` is still supported and behaves the same as `beta`) This API supports pagination.',
	},
	'environments.listStagingLibraries': {
		riskLevel: 'read',
		description:
			'Get a list of libraries staged into environment. When calling this API - callers must set the query parameter `beta` to the value `false` This API supports pagination.',
	},
	'environments.publish': {
		riskLevel: 'destructive',
		description:
			'Trigger an environment publish operation. When calling this API - callers must set the query parameter `beta` to the value `false` This API supports long running operations (LRO).',
	},
	'environments.removeStagingExternalLibrary': {
		riskLevel: 'write',
		description:
			'Delete a spark external library from an environment. This API allows one library deletion at a time.',
	},
	'environments.runOnDemandCustomLivePool': {
		riskLevel: 'destructive',
		description:
			"Runs an on-demand custom live pool job instance. Provisions and warms the environment's custom Spark live pool from its currently published Spark settings and libraries.",
	},
	'environments.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified environment.',
	},
	'environments.updateCustomLivePoolSchedule': {
		riskLevel: 'destructive',
		description:
			'Updates the specified custom live pool schedule. Updates whether the schedule is enabled or changes its recurrence. Repeating the same request produces the same resulting state.',
	},
	'environments.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified environment. Updating the environment's definition, does not affect its sensitivity label.",
	},
	'environments.updateStagingSparkCompute': {
		riskLevel: 'write',
		description:
			'Update environment staging spark compute. If you want to delete a spark property, set its value as null. When calling this API - callers must set the query parameter `beta` to the value `false`.',
	},
	'environments.uploadStagingCustomLibrary': {
		riskLevel: 'write',
		description:
			'Upload spark library into environment. This API allows one file upload at a time. The supported file formats are .jar, .py, .whl, and .tar.gz.',
	},
	'eventSchemaSets.create': {
		riskLevel: 'write',
		description:
			'Creates an EventSchemaSet in the specified workspace (preview, user sign-in only). To create an EventSchemaSet with a public definition, refer to EventSchemaSet article.',
	},
	'eventSchemaSets.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified EventSchemaSet (preview, user sign-in only).',
	},
	'eventSchemaSets.get': {
		riskLevel: 'read',
		description:
			'Returns properties of the specified EventSchemaSet (preview, user sign-in only).',
	},
	'eventSchemaSets.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified EventSchemaSet definition (preview, user sign-in only). When you get a EventSchemaSet's public definition, the sensitivity label is not a part of the definition.",
	},
	'eventSchemaSets.list': {
		riskLevel: 'read',
		description:
			'Returns a list of EventSchemaSets from the specified workspace (preview, user sign-in only).',
	},
	'eventSchemaSets.update': {
		riskLevel: 'write',
		description:
			'Updates properties of the specified EventSchemaSet (preview, user sign-in only).',
	},
	'eventSchemaSets.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified EventSchemaSet (preview, user sign-in only). Updating the EventSchemaSet's definition, does not affect its sensitivity label.",
	},
	'eventhouses.create': {
		riskLevel: 'write',
		description: 'Creates an eventhouse in the specified workspace.',
	},
	'eventhouses.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified eventhouse.',
	},
	'eventhouses.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified eventhouse.',
	},
	'eventhouses.getDefinition': {
		riskLevel: 'read',
		description: 'Returns the specified eventhouse public definition.',
	},
	'eventhouses.list': {
		riskLevel: 'read',
		description: 'Returns a list of eventhouses from the specified workspace.',
	},
	'eventhouses.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified eventhouse.',
	},
	'eventhouses.updateDefinition': {
		riskLevel: 'destructive',
		description: 'Overrides the definition for the specified eventhouse.',
	},
	'eventstreams.create': {
		riskLevel: 'write',
		description:
			'Creates an eventstream in the specified workspace. To create eventstream with definition, refer to Eventstream definition.',
	},
	'eventstreams.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified eventstream.',
	},
	'eventstreams.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified eventstream.',
	},
	'eventstreams.getDefinition': {
		riskLevel: 'read',
		description:
			'Returns the specified eventstream public definition. When you get an eventstream public definition, the sensitivity label is not a part of the definition.',
	},
	'eventstreams.getTopology': {
		riskLevel: 'read',
		description: 'Returns the topology of the specified eventstream.',
	},
	'eventstreams.getTopologyDestination': {
		riskLevel: 'read',
		description: 'Returns the specified destination of the eventstream.',
	},
	'eventstreams.getTopologyDestinationConnection': {
		riskLevel: 'read',
		description:
			'Returns the connection information of a specified destination of the eventstream.',
	},
	'eventstreams.getTopologySource': {
		riskLevel: 'read',
		description: 'Returns the specified source of the eventstream.',
	},
	'eventstreams.getTopologySourceConnection': {
		riskLevel: 'read',
		description:
			'Returns the connection information of specified source of the eventstream.',
	},
	'eventstreams.list': {
		riskLevel: 'read',
		description: 'Returns a list of eventstreams from the specified workspace.',
	},
	'eventstreams.pauseTopology': {
		riskLevel: 'destructive',
		description:
			'Pause running all supported sources and destinations of the eventstream.',
	},
	'eventstreams.pauseTopologyDestination': {
		riskLevel: 'destructive',
		description: 'Pause running the specified destination in the eventstream.',
	},
	'eventstreams.pauseTopologySource': {
		riskLevel: 'destructive',
		description: 'Pause running the specified source in the eventstream.',
	},
	'eventstreams.resumeTopology': {
		riskLevel: 'destructive',
		description:
			'Resume running all supported sources and destinations of the eventstream.',
	},
	'eventstreams.resumeTopologyDestination': {
		riskLevel: 'destructive',
		description: 'Resume running the specified destination in the eventstream.',
	},
	'eventstreams.resumeTopologySource': {
		riskLevel: 'destructive',
		description: 'Resume running the specified source in the eventstream.',
	},
	'eventstreams.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified eventstream.',
	},
	'eventstreams.updateDefinition': {
		riskLevel: 'destructive',
		description:
			'Updates the definition of a specified eventstream. The update overrides the current definition. Updating the eventstream definition, does not affect its sensitivity label.',
	},
	'externalDataShareInvitations.accept': {
		riskLevel: 'destructive',
		description:
			'Accepts an external data share invitation into a specified data item.',
	},
	'externalDataShareInvitations.get': {
		riskLevel: 'read',
		description: 'Returns information about an external data share invitation.',
	},
	'externalDataShares.create': {
		riskLevel: 'destructive',
		description:
			'Creates an external data share for a given path or list of paths in the specified item.',
	},
	'externalDataShares.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified external data share.',
	},
	'externalDataShares.get': {
		riskLevel: 'read',
		description: 'Returns the details of the specified external data share.',
	},
	'externalDataShares.list': {
		riskLevel: 'read',
		description:
			'Returns a list of the external data shares that exist for the specified item.',
	},
	'externalDataShares.revoke': {
		riskLevel: 'destructive',
		description:
			'Revokes the specified external data share. This action cannot be undone.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Creates a folder in the specified workspace (preview).',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified folder (preview).',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Returns the properties of the specified folder (preview).',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'Returns a list of folders from the specified workspace (preview).',
	},
	'folders.move': {
		riskLevel: 'write',
		description:
			'Moves the specified folder within the same workspace (preview).',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified folder (preview).',
	},
	'gateways.addRoleAssignment': {
		riskLevel: 'destructive',
		description:
			'Adds a gateway role assignment. To get the principal user ID required for request body, see Find the user ID.',
	},
	'gateways.checkMemberStatus': {
		riskLevel: 'read',
		description: 'Checks the status of the specified gateway member.',
	},
	'gateways.checkStatus': {
		riskLevel: 'read',
		description: 'Checks the status of the specified gateway.',
	},
	'gateways.create': {
		riskLevel: 'write',
		description: 'Creates a gateway.',
	},
	'gateways.delete': {
		riskLevel: 'destructive',
		description: 'Delete gateway by ID.',
	},
	'gateways.deleteMember': {
		riskLevel: 'destructive',
		description: 'Delete gateway member of an OnPremisesGateway by ID.',
	},
	'gateways.deleteRoleAssignment': {
		riskLevel: 'destructive',
		description:
			'Delete the specified role assignment for the gateway. To get the principal user ID required for request body, see Find the user ID.',
	},
	'gateways.get': {
		riskLevel: 'read',
		description: 'Get gateway by ID.',
	},
	'gateways.getRoleAssignment': {
		riskLevel: 'read',
		description:
			"Returns the principal's role assignment for the gateway. To get the principal user ID required for request body, see Find the user ID.",
	},
	'gateways.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all gateways the user has permission for, including on-premises, on-premises (personal mode), and virtual network gateways.',
	},
	'gateways.listMembers': {
		riskLevel: 'read',
		description: 'Lists gateway members of an OnPremisesGateway by ID.',
	},
	'gateways.listRoleAssignments': {
		riskLevel: 'read',
		description: 'Returns a list of gateway role assignments.',
	},
	'gateways.restart': {
		riskLevel: 'destructive',
		description: 'Restarts the specified gateway.',
	},
	'gateways.shutdown': {
		riskLevel: 'destructive',
		description: 'Shuts down the specified gateway.',
	},
	'gateways.update': {
		riskLevel: 'write',
		description: 'Updates gateway by ID.',
	},
	'gateways.updateMember': {
		riskLevel: 'write',
		description: 'Updates gateway member of an OnPremisesGateway by ID.',
	},
	'gateways.updateRoleAssignment': {
		riskLevel: 'destructive',
		description:
			"Updates the principal's role assignment for the gateway. To get the principal user ID required for request body, see Find the user ID.",
	},
	'git.commit': {
		riskLevel: 'destructive',
		description:
			"Commits the changes made in the workspace to the connected remote branch. To use this API, the caller's Git credentials must be configured using Update My Git Credentials API. You can use the Get My Git Credentials API to check the Git credentials configuration. You can choose to commit all changes, specific items, or specific files within items using the FileLevelSelective mode. To sync the workspace for the first time, use this API after the Connect and Initialize Connection APIs.",
	},
	'git.connect': {
		riskLevel: 'destructive',
		description:
			'Connect a specific workspace to a git repository and branch. This operation does not sync between the workspace and the connected branch. To complete the sync, use the Initialize Connection operation and follow with either the Commit To Git or the Update From Git operation. To get started with GitHub, see: Get started with Git integration. To get the connection ID, see Automate Git integration.',
	},
	'git.createWorkspaceRelation': {
		riskLevel: 'write',
		description:
			'Creates a workspace relation between the specified workspace and a related workspace (preview). Creates a branching relation between a branch workspace and its base workspace.',
	},
	'git.deleteWorkspaceRelation': {
		riskLevel: 'destructive',
		description:
			'Deletes a workspace relation (preview). Deletes an existing workspace relation between two workspaces, identified by the relation ID. The provided workspace ID can be either a base workspace or a branch workspace.',
	},
	'git.disconnect': {
		riskLevel: 'destructive',
		description:
			'Disconnect a specific workspace from the Git repository and branch it is connected to.',
	},
	'git.getConnection': {
		riskLevel: 'read',
		description: 'Returns git connection details for the specified workspace.',
	},
	'git.getConnectionSettings': {
		riskLevel: 'read',
		description:
			'Gets the connection settings for a Git-connected workspace (preview). Returns the connection settings for a Git-connected workspace.',
	},
	'git.getMyCredentials': {
		riskLevel: 'read',
		description:
			"Returns the user's Git credentials configuration details. Indicates how the user's credentials are obtained for accessing the relevant Git provider, automatically or through configured connection. If the user's credentials aren't configured, go to Update My Git Credentials API.",
	},
	'git.getStatus': {
		riskLevel: 'read',
		description:
			"Returns the `Git status` of items in the workspace, that can be committed to Git. The status indicates changes to items since the last workspace and remote branch sync. If the remote and workspace items were both modified, the API flags a conflict. The API should not be called while Update From Git operation is executing. To use this API, the caller's Git credentials must be configured using Update My Git Credentials API. You can use the Get My Git Credentials API to check the Git credentials configuration.",
	},
	'git.initializeConnection': {
		riskLevel: 'destructive',
		description:
			"Initialize a connection for a workspace that's connected to Git. To use this API, the caller's Git credentials must be configured using Update My Git Credentials API. You can use the Get My Git Credentials API to check the Git credentials configuration. This API should be called after a successful call to the Connect API. To complete a full sync of the workspace, use the [Required Action](initialize-connection#requiredaction) operation to call the relevant sync operation, either Commit To Git or Update From Git.",
	},
	'git.listWorkspaceRelations': {
		riskLevel: 'read',
		description:
			'Returns a list of workspace relations for the specified workspace (preview).',
	},
	'git.updateConnectionSettings': {
		riskLevel: 'write',
		description:
			'Updates the connection settings for a Git-connected workspace (preview). Only properties included in the request body are updated; omitted properties remain unchanged.',
	},
	'git.updateFromRemote': {
		riskLevel: 'destructive',
		description:
			"Updates the workspace with commits pushed to the connected branch (preview). To use deployment plan support, callers must specify `true` as the value for the query parameter `beta`. To use this API, the caller's Git credentials must be configured using Update My Git Credentials API. You can use the Get My Git Credentials API to check the Git credentials configuration. The update only affects items in the workspace that were changed in those commits. If called after the Connect and Initialize Connection APIs, it will perform a full update of the entire workspace.",
	},
	'git.updateMyCredentials': {
		riskLevel: 'destructive',
		description:
			"Updates the user's Git credentials configuration details. Each user in the workspace has their own configured Git credentials. You can use Get My Git Credentials API to get the Git credentials configuration. To get the connection ID, see Automate Git integration.",
	},
	'graphModels.create': {
		riskLevel: 'write',
		description:
			'Creates a GraphModel in the specified workspace (preview). To create GraphModel with a public definition, refer to GraphModel article.',
	},
	'graphModels.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified GraphModel (preview).',
	},
	'graphModels.executeQuery': {
		riskLevel: 'read',
		description:
			'Executes a query on the specified graph model (preview). For backward compatibility, `preview` is still supported and behaves the same as `beta`).',
	},
	'graphModels.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified GraphModel (preview).',
	},
	'graphModels.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified GraphModel public definition (preview). When you get a GraphModel's public definition, the sensitivity label is not a part of the definition.",
	},
	'graphModels.getQueryableGraphType': {
		riskLevel: 'read',
		description:
			'Get the current queryable graph type (preview). For backward compatibility, `preview` is still supported and behaves the same as `beta`).',
	},
	'graphModels.list': {
		riskLevel: 'read',
		description:
			'Returns a list of GraphModels from the specified workspace (preview).',
	},
	'graphModels.runOnDemandRefreshGraph': {
		riskLevel: 'destructive',
		description: 'Run on-demand RefreshGraph job model (preview).',
	},
	'graphModels.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified GraphModel (preview).',
	},
	'graphModels.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified GraphModel (preview). Updating the GraphModel's definition, does not affect its sensitivity label.",
	},
	'graphQLApis.create': {
		riskLevel: 'write',
		description:
			'Creates a API for GraphQL item in the specified workspace. To create GraphQLApi item with a public definition, refer to GraphQLApi definition.',
	},
	'graphQLApis.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified API for GraphQL.',
	},
	'graphQLApis.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified API for GraphQL.',
	},
	'graphQLApis.getDefinition': {
		riskLevel: 'read',
		description:
			'Returns the specified GraphQLApi public definition. When you get a GraphQLApi public definition, the sensitivity label is not a part of the definition.',
	},
	'graphQLApis.list': {
		riskLevel: 'read',
		description:
			'Returns a list of API for GraphQL items from the specified workspace.',
	},
	'graphQLApis.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified API for GraphQL.',
	},
	'graphQLApis.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified API for GraphQL. Updating the GraphQLApi's definition, does not affect its sensitivity label.",
	},
	'graphQuerySets.create': {
		riskLevel: 'write',
		description:
			'Creates a GraphQuerySet in the specified workspace. To create GraphQuerySet with a public definition, refer to GraphQuerySet article.',
	},
	'graphQuerySets.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified GraphQuerySet.',
	},
	'graphQuerySets.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified GraphQuerySet.',
	},
	'graphQuerySets.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified graph queryset public definition. When you get a GraphQuerySet's public definition, the sensitivity label is not a part of the definition.",
	},
	'graphQuerySets.list': {
		riskLevel: 'read',
		description:
			'Returns a list of graph querysets from the specified workspace.',
	},
	'graphQuerySets.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified GraphQuerySet.',
	},
	'graphQuerySets.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified graph queryset. Updating the GraphQuerySet's definition, does not affect its sensitivity label.",
	},
	'items.assignIdentity': {
		riskLevel: 'destructive',
		description:
			'Associates the default identity with an item (preview). This API is supported for a number of item types, find the supported item types and information about their definition structure in Item management overview.',
	},
	'items.bulkExportDefinitions': {
		riskLevel: 'read',
		description:
			'Bulk export item definitions from the workspace. Exports item definitions from multiple items in a workspace in a single operation. You can export all supported item definitions or selectively export specific items from the specified workspace. To see the supported item types, see Item definition overview.',
	},
	'items.bulkImportDefinitions': {
		riskLevel: 'destructive',
		description:
			'Bulk import item definitions into the workspace (preview). To use deployment plan support, callers must specify `true` as the value for the query parameter `beta`. Imports item definitions for multiple items into a workspace in a single operation. Each item definition in the request will be processed, creating new items or updating existing ones as determined by the system based on whether the item already exists. To see the supported item types, see Item definition overview.',
	},
	'items.bulkMove': {
		riskLevel: 'write',
		description:
			"Moves multiple items to a folder. Child items are moved with their parent items. You can't move a child item without its parent item.",
	},
	'items.create': {
		riskLevel: 'write',
		description:
			'Creates an item in the specified workspace. This API is supported for a number of item types, find the supported item types in Item management overview. You can use Get item definition API to get an item definition.',
	},
	'items.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified item. This API is supported for a number of item types, find the supported item types and information about their definition structure in Item management overview. The default behavior is to soft delete the item for supported item types.',
	},
	'items.get': {
		riskLevel: 'read',
		description:
			'Returns properties of the specified item. This API is supported for a number of item types, find the supported item types in Item management overview. For retrieving additional type specific properties, refer to the get API reference page of the specific item type.',
	},
	'items.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified item definition. This API is supported for a number of item types, find the supported item types and information about their definition structure in Item definition overview. When you get an item's definition, the sensitivity label is not a part of the definition.",
	},
	'items.getDownstreamRelations': {
		riskLevel: 'read',
		description:
			'Gets downstream relations for an item (preview). Returns all items that are downstream of the specified item, including the relation edges and referenced workspaces.',
	},
	'items.getUpstreamRelations': {
		riskLevel: 'read',
		description:
			'Gets upstream relations for an item (preview). Returns all items that are upstream of the specified item, including the relation edges and referenced workspaces.',
	},
	'items.list': {
		riskLevel: 'read',
		description: 'Returns a list of items from the specified workspace.',
	},
	'items.listConnections': {
		riskLevel: 'read',
		description:
			'Returns the list of connections that the specified item is connected to.',
	},
	'items.move': {
		riskLevel: 'write',
		description:
			"Moves the specified item to a folder. Moves the specified item to a folder within the same workspace. Child items are moved with their parent item. You can't move a child item without its parent item.",
	},
	'items.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified item. This API is supported for a number of item types, find the supported item types and information about their definition structure in Item management overview.',
	},
	'items.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified item. This API is supported for a number of item types, find the supported item types and information about their definition structure in Item definition overview. Updating the item's definition, does not affect its sensitivity label.",
	},
	'items.updateLogicalId': {
		riskLevel: 'write',
		description:
			'Updates the logical ID for the specified item. Corresponding item instances share the same logical ID. Use this operation to resolve logical ID conflicts. Before changing the logical ID, review any automations that rely on its current value and update them as needed. Otherwise, those automations might fail to locate the item or fail because of a duplicate display name. For more information, see Resolve logical ID conflicts in Microsoft Fabric.',
	},
	'jobs.cancelInstance': {
		riskLevel: 'destructive',
		description: "Cancel an item's job instance.",
	},
	'jobs.createSchedule': {
		riskLevel: 'destructive',
		description:
			'Create a new schedule for an item. An item can create maximum 20 schedulers.',
	},
	'jobs.deleteSchedule': {
		riskLevel: 'destructive',
		description: 'Delete an existing schedule for an item.',
	},
	'jobs.getInstance': {
		riskLevel: 'read',
		description: "Get one item's job instance.",
	},
	'jobs.getSchedule': {
		riskLevel: 'read',
		description: 'Get an existing schedule for an item.',
	},
	'jobs.listInstances': {
		riskLevel: 'read',
		description: 'Returns a list of job instances for the specified item.',
	},
	'jobs.listSchedules': {
		riskLevel: 'read',
		description: 'Get scheduling settings for one specific item.',
	},
	'jobs.run': {
		riskLevel: 'destructive',
		description: 'Run on-demand item job instance.',
	},
	'jobs.updateSchedule': {
		riskLevel: 'destructive',
		description: 'Update an existing schedule for an item.',
	},
	'kqlDashboards.create': {
		riskLevel: 'write',
		description:
			'Creates a KQL dashboard in the specified workspace. To create a KQL dashboard with definition, refer to the KQL dashboard definition article.',
	},
	'kqlDashboards.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified KQL dashboard.',
	},
	'kqlDashboards.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified KQL dashboard.',
	},
	'kqlDashboards.getDefinition': {
		riskLevel: 'read',
		description: 'Returns the specified KQL dashboard public definition.',
	},
	'kqlDashboards.list': {
		riskLevel: 'read',
		description:
			'Returns a list of KQL dashboards from the specified workspace.',
	},
	'kqlDashboards.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified KQL dashboard.',
	},
	'kqlDashboards.updateDefinition': {
		riskLevel: 'destructive',
		description: 'Overrides the definition for the specified KQL dashboard.',
	},
	'kqlDatabases.create': {
		riskLevel: 'write',
		description: 'Creates a KQL database in the specified workspace.',
	},
	'kqlDatabases.createShortcut': {
		riskLevel: 'write',
		description:
			'Creates a new table shortcut under a database. ## Permissions The caller must have read,write permissions for the KQL database.',
	},
	'kqlDatabases.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified KQL database.',
	},
	'kqlDatabases.deleteShortcut': {
		riskLevel: 'destructive',
		description: 'Deletes a table shortcut under a database.',
	},
	'kqlDatabases.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified KQL database.',
	},
	'kqlDatabases.getDefinition': {
		riskLevel: 'read',
		description: 'Returns the specified KQL database public definition.',
	},
	'kqlDatabases.getShortcut': {
		riskLevel: 'read',
		description: 'Returns the properties of a table shortcut under a database.',
	},
	'kqlDatabases.list': {
		riskLevel: 'read',
		description:
			'Returns a list of KQL databases from the specified workspace.',
	},
	'kqlDatabases.listShortcuts': {
		riskLevel: 'read',
		description: 'Returns a list of all table shortcuts under a database.',
	},
	'kqlDatabases.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified KQL database.',
	},
	'kqlDatabases.updateDefinition': {
		riskLevel: 'destructive',
		description: 'Overrides the definition for the specified KQL database.',
	},
	'kqlQuerysets.create': {
		riskLevel: 'write',
		description:
			'Creates a KQL queryset in the specified workspace. To create a KQL queryset with definition, refer to the KQL queryset definition article.',
	},
	'kqlQuerysets.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified KQL queryset.',
	},
	'kqlQuerysets.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified KQL queryset.',
	},
	'kqlQuerysets.getDefinition': {
		riskLevel: 'read',
		description:
			'Returns the specified KQL queryset public definition. ## Permissions The caller must have read and write permissions for the KQL queryset.',
	},
	'kqlQuerysets.list': {
		riskLevel: 'read',
		description:
			'Returns a list of KQL querysets from the specified workspace.',
	},
	'kqlQuerysets.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified KQL queryset.',
	},
	'kqlQuerysets.updateDefinition': {
		riskLevel: 'destructive',
		description: 'Overrides the definition for the specified KQL queryset.',
	},
	'lakehouses.create': {
		riskLevel: 'write',
		description:
			'Creates a lakehouse in the specified workspace. To create lakehouse with a public definition, refer to Lakehouse definition article.',
	},
	'lakehouses.createMlvExecutionDefinition': {
		riskLevel: 'write',
		description: 'Creates a materialized lake views execution definition.',
	},
	'lakehouses.createRefreshMaterializedLakeViewsSchedule': {
		riskLevel: 'destructive',
		description:
			'Create a new Refresh MaterializedLakeViews schedule for a lakehouse.',
	},
	'lakehouses.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified lakehouse.',
	},
	'lakehouses.deleteMlvExecutionDefinition': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified materialized lake views execution definition.',
	},
	'lakehouses.deleteRefreshMaterializedLakeViewsSchedule': {
		riskLevel: 'destructive',
		description:
			'Delete an existing Refresh MaterializedLakeViews schedule for a lakehouse.',
	},
	'lakehouses.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified lakehouse.',
	},
	'lakehouses.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified lakehouse public definition. When you get a lakehouse's public definition, the sensitivity label is not a part of the definition.",
	},
	'lakehouses.getLivySession': {
		riskLevel: 'read',
		description: 'Returns properties of the specified livy session.',
	},
	'lakehouses.getMlvExecutionDefinition': {
		riskLevel: 'read',
		description:
			'Returns the specified materialized lake views execution definition.',
	},
	'lakehouses.list': {
		riskLevel: 'read',
		description: 'Returns a list of lakehouses from the specified workspace.',
	},
	'lakehouses.listLivySessions': {
		riskLevel: 'read',
		description:
			'Returns a list of livy sessions from the specified item identifier.',
	},
	'lakehouses.listMlvExecutionDefinitions': {
		riskLevel: 'read',
		description:
			'Returns a list of materialized lake views execution definitions for a lakehouse.',
	},
	'lakehouses.listSemanticViews': {
		riskLevel: 'read',
		description:
			'Lists the semantic views in the specified lakehouse (preview). Returns a paginated list of semantic views authored inside the specified lakehouse. Each entry includes the semantic view name used by the publish operation.',
	},
	'lakehouses.listTables': {
		riskLevel: 'read',
		description: 'Returns a list of lakehouse Tables (preview).',
	},
	'lakehouses.loadSchemaTable': {
		riskLevel: 'destructive',
		description:
			'Starts a load table operation for a table within a schema enabled lakehouse and returns the operation status URL in the response location header (preview).',
	},
	'lakehouses.loadTable': {
		riskLevel: 'destructive',
		description:
			'Starts a load table operation and returns the operation status URL in the response location header (preview).',
	},
	'lakehouses.publishSemanticViews': {
		riskLevel: 'destructive',
		description:
			'Publishes the specified semantic view in the specified lakehouse (preview). Compiles the named semantic view authored inside the specified lakehouse into a governed, read-only Direct Lake semantic model. The authored semantic view remains the source of truth, and republishing the same view updates the same derived semantic model without creating duplicates.',
	},
	'lakehouses.runOnDemandRefreshMaterializedLakeViews': {
		riskLevel: 'destructive',
		description: 'Run on-demand Refresh MaterializedLakeViews job instance.',
	},
	'lakehouses.runOnDemandTableMaintenance': {
		riskLevel: 'destructive',
		description: 'Run on-demand table maintenance job instance (preview).',
	},
	'lakehouses.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified lakehouse.',
	},
	'lakehouses.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified lakehouse. Updating the lakehouse's definition does not affect its sensitivity label.",
	},
	'lakehouses.updateMlvExecutionDefinition': {
		riskLevel: 'write',
		description:
			'Updates the specified materialized lake views execution definition. Only the fields provided in the request body are updated; omitted fields retain their existing values.',
	},
	'lakehouses.updateRefreshMaterializedLakeViewsSchedule': {
		riskLevel: 'destructive',
		description:
			'Update an existing Refresh MaterializedLakeViews schedule for a lakehouse.',
	},
	'managedPrivateEndpoints.create': {
		riskLevel: 'write',
		description:
			'Creates a managed private endpoint in the specified workspace.',
	},
	'managedPrivateEndpoints.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified managed private endpoint.',
	},
	'managedPrivateEndpoints.get': {
		riskLevel: 'read',
		description: 'Gets the specified managed private endpoint.',
	},
	'managedPrivateEndpoints.list': {
		riskLevel: 'read',
		description:
			'Returns a list of managed private endpoints associated with the specified workspace.',
	},
	'maps.create': {
		riskLevel: 'write',
		description:
			'Creates a Map in the specified workspace. To create Map with a public definition, refer to Map article.',
	},
	'maps.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Map.',
	},
	'maps.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified Map.',
	},
	'maps.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified Map public definition. When you get a Map's public definition, the sensitivity label is not a part of the definition.",
	},
	'maps.list': {
		riskLevel: 'read',
		description: 'Returns a list of Maps from the specified workspace.',
	},
	'maps.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified Map.',
	},
	'maps.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified Map. Updating the Map's definition, does not affect its sensitivity label.",
	},
	'microsoftIq.amIInScope': {
		riskLevel: 'read',
		description:
			"Checks whether Microsoft IQ holds organizational context that the caller is entitled to see (preview). Returns whether Microsoft IQ holds at least one piece of organizational context that the caller is entitled to see. Callers can use this answer to skip a Retrieve call that would return no context. Here, \"in scope\" refers to Microsoft IQ context the caller can see, not to the OAuth scopes on the caller's token. The check names no Playbook and takes no input other than the caller's identity. It covers context from every Playbook in the tenant, counting only context in sections where the caller holds an effective Microsoft IQ section role (User or Curator). `inScope` is `true` when at least one such piece of context exists, and `false` when none exists. A caller with no section role anywhere, or a tenant with no Playbooks, gets `false`, not an error. A `true` answer doesn't guarantee that a particular query will match anything. The amount of context is not exposed. The check is fail-closed: if the answer can't be determined, the API returns an error, never `false`.",
	},
	'microsoftIq.retrieve': {
		riskLevel: 'read',
		description:
			"Retrieves organizational context relevant to a natural-language query (preview). Submits a natural-language query and returns the organization's Microsoft IQ context most relevant to it, ranked by relevance, for grounding applications and agents. Retrieval names no Playbook; it searches across all of the caller's Microsoft IQ context and returns only the items the caller is entitled to. Each result is included only when the caller holds an effective Microsoft IQ section role on the section from which it was drawn. The operation is synchronous and read-only. When no relevant, permitted context is found, the response is `200 OK` with an empty `results` array.",
	},
	'mirroredAzureDatabricksCatalogs.create': {
		riskLevel: 'write',
		description:
			'Creates a mirroredAzureDatabricksCatalog in the specified workspace (preview).',
	},
	'mirroredAzureDatabricksCatalogs.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified mirroredAzureDatabricksCatalog (preview).',
	},
	'mirroredAzureDatabricksCatalogs.discoverCatalogs': {
		riskLevel: 'read',
		description: 'Returns a list of catalogs from Unity Catalog (preview).',
	},
	'mirroredAzureDatabricksCatalogs.discoverSchemas': {
		riskLevel: 'read',
		description:
			'Returns a list of schemas in the given catalog from Unity Catalog (preview).',
	},
	'mirroredAzureDatabricksCatalogs.discoverTables': {
		riskLevel: 'read',
		description:
			'Returns a list of tables in the given schema from Unity Catalog (preview).',
	},
	'mirroredAzureDatabricksCatalogs.get': {
		riskLevel: 'read',
		description:
			'Returns properties of the specified mirroredAzureDatabricksCatalog (preview).',
	},
	'mirroredAzureDatabricksCatalogs.getDefinition': {
		riskLevel: 'read',
		description:
			'Returns the specified mirroredAzureDatabricksCatalog public definition (preview).',
	},
	'mirroredAzureDatabricksCatalogs.list': {
		riskLevel: 'read',
		description:
			'Returns a list of mirroredAzureDatabricksCatalogs from the specified workspace (preview).',
	},
	'mirroredAzureDatabricksCatalogs.refreshCatalogMetadata': {
		riskLevel: 'write',
		description:
			'Refresh Databricks catalog metadata in mirroredAzureDatabricksCatalogs Item (preview).',
	},
	'mirroredAzureDatabricksCatalogs.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified mirroredAzureDatabricksCatalog (preview).',
	},
	'mirroredAzureDatabricksCatalogs.updateDefinition': {
		riskLevel: 'destructive',
		description:
			'Overrides the definition for the specified mirroredAzureDatabricksCatalog (preview).',
	},
	'mirroredCatalogs.create': {
		riskLevel: 'write',
		description:
			'Creates a MirroredCatalog in the specified workspace. To create a MirroredCatalog with a public definition, refer to the MirroredCatalog article.',
	},
	'mirroredCatalogs.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified MirroredCatalog.',
	},
	'mirroredCatalogs.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified MirroredCatalog.',
	},
	'mirroredCatalogs.getDefinition': {
		riskLevel: 'read',
		description:
			'Returns the specified MirroredCatalog public definition. Gets the public definition of the specified MirroredCatalog. The sensitivity label is not a part of the definition.',
	},
	'mirroredCatalogs.getMirroringStatus': {
		riskLevel: 'read',
		description:
			'Gets the overall mirroring status of the MirroredCatalog. Returns the overall mirroring status of the MirroredCatalog.',
	},
	'mirroredCatalogs.list': {
		riskLevel: 'read',
		description:
			'Returns a list of MirroredCatalogs from the specified workspace. Lists MirroredCatalogs in the specified workspace.',
	},
	'mirroredCatalogs.listScopes': {
		riskLevel: 'read',
		description:
			'Returns a hierarchical list of namespaces from the source catalog. This API is used to browse and select the `scope` when creating or updating a MirroredCatalog.',
	},
	'mirroredCatalogs.listTables': {
		riskLevel: 'read',
		description:
			'Returns a list of tables within a specified namespace scope from the source catalog. This API is used to browse tables when configuring partial mirroring with table-level selection.',
	},
	'mirroredCatalogs.listTablesMirroringStatus': {
		riskLevel: 'read',
		description:
			'Lists the per-table mirroring statuses for the MirroredCatalog. Returns the per-table mirroring status for the MirroredCatalog. This API shows the mirroring status of each table in the source catalog.',
	},
	'mirroredCatalogs.refreshCatalogMetadata': {
		riskLevel: 'write',
		description:
			'Triggers a refresh of catalog metadata from the source. Refreshes the catalog metadata from the source Iceberg REST Catalog, synchronizing namespace and table changes.',
	},
	'mirroredCatalogs.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified MirroredCatalog.',
	},
	'mirroredCatalogs.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified MirroredCatalog. Overrides the public definition of the specified MirroredCatalog. Updating the MirroredCatalog's definition does not affect its sensitivity label.",
	},
	'mirroredDatabases.create': {
		riskLevel: 'write',
		description:
			'Creates a mirrored database in the specified workspace. This API does not support creating a mirrored database without a definition. To create Mirrored database with definition, refer to Mirrored database definition article.',
	},
	'mirroredDatabases.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified mirrored database.',
	},
	'mirroredDatabases.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified mirrored database.',
	},
	'mirroredDatabases.getDefinition': {
		riskLevel: 'read',
		description: 'Returns the specified mirrored database public definition.',
	},
	'mirroredDatabases.getMirroringStatus': {
		riskLevel: 'read',
		description: 'Get the status of the mirrored database.',
	},
	'mirroredDatabases.getTablesMirroringStatus': {
		riskLevel: 'read',
		description: 'Get the mirroring status of the tables.',
	},
	'mirroredDatabases.list': {
		riskLevel: 'read',
		description:
			'Returns a list of mirrored databases from the specified workspace.',
	},
	'mirroredDatabases.startMirroring': {
		riskLevel: 'destructive',
		description: 'Starts the mirroring.',
	},
	'mirroredDatabases.stopMirroring': {
		riskLevel: 'destructive',
		description: 'Stops the mirroring.',
	},
	'mirroredDatabases.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified mirrored database.',
	},
	'mirroredDatabases.updateDefinition': {
		riskLevel: 'destructive',
		description:
			'Overrides the definition for the specified mirrored database.',
	},
	'mirroredWarehouses.list': {
		riskLevel: 'read',
		description:
			'Returns a list of mirrored warehouses from the specified workspace (user sign-in only).',
	},
	'mlExperiments.create': {
		riskLevel: 'write',
		description:
			'Creates a machine learning experiment in the specified workspace (user sign-in only). This API does not support create an machine learning experiment with definition.',
	},
	'mlExperiments.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified machine learning experiment (user sign-in only).',
	},
	'mlExperiments.get': {
		riskLevel: 'read',
		description:
			'Returns properties of the specified machine learning experiment (user sign-in only).',
	},
	'mlExperiments.list': {
		riskLevel: 'read',
		description:
			'Returns a list of machine learning experiments from the specified workspace (user sign-in only).',
	},
	'mlExperiments.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified machine learning experiment (user sign-in only).',
	},
	'mlModels.activateEndpointVersion': {
		riskLevel: 'destructive',
		description:
			'Activates the specified model version endpoint. ## Permissions The caller must have write permission on the MLModel.',
	},
	'mlModels.create': {
		riskLevel: 'write',
		description:
			'Creates a machine learning model in the specified workspace (user sign-in only). This API does not support create an machine learning model with definition.',
	},
	'mlModels.deactivateAllEndpointVersions': {
		riskLevel: 'destructive',
		description:
			"Deactivates the specified machine learning model and its version's endpoints. ## Permissions The caller must have write permission on the MLModel.",
	},
	'mlModels.deactivateEndpointVersion': {
		riskLevel: 'destructive',
		description:
			'Deactivates the specified model version version. ## Permissions The caller must have write permission on the MLModel.',
	},
	'mlModels.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified machine learning model (user sign-in only).',
	},
	'mlModels.get': {
		riskLevel: 'read',
		description:
			'Returns properties of the specified machine learning model (user sign-in only).',
	},
	'mlModels.getEndpoint': {
		riskLevel: 'read',
		description:
			"Returns properties of the specified machine learning model's endpoint.",
	},
	'mlModels.getEndpointVersion': {
		riskLevel: 'read',
		description:
			"Returns information about the specified MLModel endpoint version. For machine learning model versions where endpoints have never been enabled, or have been disabled after enabling, the status would be 'deactivated'.",
	},
	'mlModels.list': {
		riskLevel: 'read',
		description:
			'Returns a list of machine learning models from the specified workspace (user sign-in only).',
	},
	'mlModels.listEndpointVersions': {
		riskLevel: 'read',
		description:
			'Returns a list of all machine learning model endpoint versions.',
	},
	'mlModels.scoreEndpoint': {
		riskLevel: 'destructive',
		description:
			'Scores input data using the default version of the endpoint and returns results. ## Permissions The caller must have write permission on the MLModel.',
	},
	'mlModels.scoreEndpointVersion': {
		riskLevel: 'destructive',
		description:
			'Scores input data for the specific version of the endpoint and returns results. ## Permissions The caller must have write permission on the MLModel.',
	},
	'mlModels.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified machine learning model (user sign-in only).',
	},
	'mlModels.updateEndpoint': {
		riskLevel: 'write',
		description: 'Updates the default version of the specified model.',
	},
	'mlModels.updateEndpointVersion': {
		riskLevel: 'write',
		description:
			'Update machine learning model endpoint version configuration.',
	},
	'monitoring.create': {
		riskLevel: 'write',
		description:
			'Creates a Monitoring in the specified workspace (preview). To create a Monitoring with a definition, refer to Monitoring article.',
	},
	'monitoring.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Monitoring (preview).',
	},
	'monitoring.disableDataCollection': {
		riskLevel: 'write',
		description:
			"Disables data collection for the specified Monitoring (preview). Turns off data collection for the specified Monitoring item and transitions the read-only data collection state to `Disabled`. This operation takes no request body. The item's data collection settings definition is left unchanged; disabling only stops collection. Disabling an item that already has data collection disabled succeeds without making changes.",
	},
	'monitoring.enableDataCollection': {
		riskLevel: 'write',
		description:
			"Enables data collection for the specified Monitoring (preview). Turns on data collection for the specified Monitoring item using the data collection settings already configured in the item's definition, and transitions the read-only data collection state to `Enabled`. This operation takes no request body. Enabling an item that already has data collection enabled succeeds without making changes. To change what is collected or where it's routed, update the item's definition.",
	},
	'monitoring.get': {
		riskLevel: 'read',
		description: 'Gets the specified Monitoring (preview).',
	},
	'monitoring.getDefinition': {
		riskLevel: 'read',
		description:
			"Gets the Monitoring definition (preview). When you get a Monitoring's definition, the sensitivity label is not a part of the definition.",
	},
	'monitoring.listItems': {
		riskLevel: 'read',
		description: 'Lists Monitoring items in the specified workspace (preview).',
	},
	'monitoring.update': {
		riskLevel: 'write',
		description: 'Updates the specified Monitoring (preview).',
	},
	'monitoring.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Updates the Monitoring definition (preview). Updating the Monitoring's definition does not affect its sensitivity label. The optional `dataCollectionSettings` array must contain exactly one complete source/destination mapping when present. Once configured, the Eventhouse mode and Linked parent Monitoring reference cannot be changed or removed. The optional `operationsAgent` object requires `dataCollectionSettings` and an explicit `enabled` value. The Operations Agent may be enabled later, but once enabled cannot be disabled or removed.",
	},
	'mountedDataFactories.create': {
		riskLevel: 'write',
		description:
			'Creates a mounted data factory in the specified workspace. To create MountedDataFactory with a public definition, refer to MountedDataFactory article.',
	},
	'mountedDataFactories.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified mounted data factory.',
	},
	'mountedDataFactories.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified mounted data factory.',
	},
	'mountedDataFactories.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified mounted data factory public definition. When you get a MountedDataFactory's public definition, the sensitivity label is not a part of the definition.",
	},
	'mountedDataFactories.list': {
		riskLevel: 'read',
		description:
			'Returns a list of mounted data factorys from the specified workspace.',
	},
	'mountedDataFactories.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified mounted data factory.',
	},
	'mountedDataFactories.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified mounted data factory. Updating the MountedDataFactory's definition, does not affect its sensitivity label.",
	},
	'notebooks.create': {
		riskLevel: 'write',
		description:
			'Creates a notebook in the specified workspace. To create notebook with definition, refer to Notebook definition article.',
	},
	'notebooks.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified notebook.',
	},
	'notebooks.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified notebook.',
	},
	'notebooks.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified notebook public definition. When you get a notebook's public definition, the sensitivity label is not a part of the definition.",
	},
	'notebooks.getJobInstance': {
		riskLevel: 'read',
		description: "Get one notebook's job instance (preview).",
	},
	'notebooks.getLivySession': {
		riskLevel: 'read',
		description: 'Returns properties of the specified livy session.',
	},
	'notebooks.list': {
		riskLevel: 'read',
		description: 'Returns a list of notebooks from the specified workspace.',
	},
	'notebooks.listLivySessions': {
		riskLevel: 'read',
		description:
			'Returns a list of livy sessions from the specified item identifier.',
	},
	'notebooks.runOnDemand': {
		riskLevel: 'destructive',
		description:
			'Run on-demand notebook job instance. When calling this API - callers must set the query parameter `beta` to the value `false`.',
	},
	'notebooks.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified notebook.',
	},
	'notebooks.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified notebook. Updating the notebook's definition, does not affect its sensitivity label.",
	},
	'oneLakeLifecyclePolicy.export': {
		riskLevel: 'read',
		description:
			'Exports the OneLake lifecycle management policy for a workspace. Returns the lifecycle management policy for a workspace. A lifecycle policy is made up of rules, which are made up of filters, actions, and conditions. A prefixMatch of \"/diagnosticLogs\" applies the rule to all diagnostic events routed to that workspace. OneLake supports the same lifecycle policy structure as Azure Storage lifecycle management, with the following exceptions: - OneLake does not support the TierToArchive action. - OneLake does not support the Delete action. - OneLake does not support the blobIndexMatch filter. For more information, see OneLake lifecycle management.',
	},
	'oneLakeLifecyclePolicy.import': {
		riskLevel: 'destructive',
		description:
			'Imports a OneLake lifecycle management policy for a workspace. Creates or replaces the OneLake lifecycle management policy for a workspace. The policy must be sent in full as a complete replacement. To delete an existing policy, send a request with an empty rules array. In OneLake, lifecycle rules are scoped to the workspace. The prefixMatch filter starts at the item level, so prefixMatch values must begin with a valid item name or item ID (for example, \"MyLakehouse.Lakehouse/Files/data\"). Setting the prefixMatch to \"/diagnosticLogs\" applies the rule to all diagnostic events routed to that workspace. OneLake supports the same lifecycle policy structure as Azure Storage lifecycle management, with the following exceptions: - OneLake does not support the TierToArchive action. - OneLake does not support the Delete action. - OneLake does not support the blobIndexMatch filter. For more information, see OneLake lifecycle management.',
	},
	'oneLakeSettings.get': {
		riskLevel: 'read',
		description: 'Get workspace OneLake settings.',
	},
	'oneLakeSettings.modifyAccessTimeTracking': {
		riskLevel: 'destructive',
		description:
			"Enables or disables OneLake access time tracking for a workspace. Enables or disables Azure Storage `LastAccessTime` tracking for OneLake files in the workspace. When enabled, file reads and writes update the file's last access timestamp; metadata-only operations, such as checking properties, metadata, or tags, do not. Changes take effect immediately.",
	},
	'oneLakeSettings.modifyDefaultTier': {
		riskLevel: 'destructive',
		description:
			'Modifies the default OneLake storage tier for a workspace. All files without an explicitly set tier will be moved to the new default tier. You will be billed for any transactions resulting from movement between tiers.',
	},
	'oneLakeSettings.modifyDiagnostics': {
		riskLevel: 'destructive',
		description: 'Enables or disables workspace OneLake diagnostic settings.',
	},
	'oneLakeSettings.modifyFileSoftDelete': {
		riskLevel: 'destructive',
		description:
			"Modifies the file soft-delete settings for a workspace. Modifies the file soft-delete retention settings for OneLake files in the workspace. When enabled, deleted files are retained for the specified period before permanent deletion. When disabled, files deleted after disabling bypass retention and are permanently removed immediately. Files already in a soft-deleted state retain their existing expiry. Repeating the same complete settings requests the same target configuration, but is not a no-op. Keeping the status Enabled while changing the retention period changes the policy. This operation completes synchronously when the requested policy has been applied to the workspace's main storage account. Audit-storage synchronization is an internal OneLake concern, outside this operation's completion contract. A failed response does not guarantee that the policy is unchanged; retrying the same complete settings requests the same target configuration.",
	},
	'oneLakeSettings.modifyImmutabilityPolicy': {
		riskLevel: 'destructive',
		description:
			'Create or update OneLake immutability settings. Set immutability policy for data stored in OneLake. Currently, this feature supports configuring a retention period specifically for diagnostic logs within a workspace, ensuring they remain unaltered once written.',
	},
	'ontologies.create': {
		riskLevel: 'write',
		description:
			'Creates an Ontology in the specified workspace (preview). To create an ontology with a definition, refer to Ontology definition. If `definition` is omitted, the created ontology uses generation 2. If `definition` is provided, the generation is resolved from the definition parts. The resolved generation is returned in the read-only `properties.generation` property.',
	},
	'ontologies.createVersion': {
		riskLevel: 'write',
		description:
			"Creates a version of the specified ontology (preview). Captures the ontology's current definition as a new version. Each request creates a distinct version, even when the request has the same name and content as an existing version.",
	},
	'ontologies.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Ontology (preview).',
	},
	'ontologies.deleteVersion': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified ontology version (preview). Permanently deletes the version.',
	},
	'ontologies.get': {
		riskLevel: 'read',
		description:
			'Gets the specified Ontology (preview). The response includes the resolved ontology generation in the read-only `properties.generation` property.',
	},
	'ontologies.getDefinition': {
		riskLevel: 'read',
		description:
			'Returns the specified Ontology public definition (preview). When you get an ontology public definition, the sensitivity label is not a part of the definition.',
	},
	'ontologies.getVersion': {
		riskLevel: 'read',
		description:
			"Gets the specified ontology version (preview). Returns the version's metadata. Snapshot content is not returned.",
	},
	'ontologies.list': {
		riskLevel: 'read',
		description:
			'Lists Ontologies in the specified workspace (preview). Each returned ontology includes its resolved generation in the read-only `properties.generation` property.',
	},
	'ontologies.listVersions': {
		riskLevel: 'read',
		description:
			'Lists versions of the specified ontology (preview). Returns the ontology versions in descending order by creation time. Snapshot content is not returned.',
	},
	'ontologies.restoreVersion': {
		riskLevel: 'destructive',
		description:
			"Restores the specified ontology version (preview). Overwrites the ontology's current definition with the snapshot stored in the selected version. If required import options are missing, the error response identifies them and the caller can submit the restore request again with those options.",
	},
	'ontologies.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified Ontology (preview).',
	},
	'ontologies.updateDefinition': {
		riskLevel: 'destructive',
		description:
			'Updates the definition of a specified Ontology. The update overrides the current definition (preview). Updating the ontology definition, does not affect its sensitivity label.',
	},
	'ontologies.updateVersion': {
		riskLevel: 'write',
		description:
			"Updates the specified ontology version (preview). Updates the version's display name, description, or both. Snapshot content is not changed.",
	},
	'operations.getResult': {
		riskLevel: 'read',
		description:
			'Returns the result of the long running operation. You get the operationId from x-ms-operation-id header return by the API that initiated the operation.',
	},
	'operations.getState': {
		riskLevel: 'read',
		description:
			"Returns the current state of the long running operation. You get the operationId from x-ms-operation-id header return by the API that initiated the operation. Once the operation status is 'Succeeded' use the Get Operation Result API to retrieve the result.",
	},
	'operationsAgents.create': {
		riskLevel: 'write',
		description:
			'Creates an OperationsAgent in the specified workspace (preview, user sign-in only). To create an OperationsAgent with a definition, refer to OperationsAgent article.',
	},
	'operationsAgents.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified OperationsAgent (preview, user sign-in only).',
	},
	'operationsAgents.get': {
		riskLevel: 'read',
		description:
			'Returns properties of the specified OperationsAgent (preview, user sign-in only).',
	},
	'operationsAgents.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified OperationsAgent public definition (preview, user sign-in only). When you get a OperationsAgent's public definition, the sensitivity label is not a part of the definition.",
	},
	'operationsAgents.list': {
		riskLevel: 'read',
		description:
			'Returns a list of OperationsAgents from the specified workspace (preview, user sign-in only).',
	},
	'operationsAgents.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified OperationsAgent (preview, user sign-in only).',
	},
	'operationsAgents.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified OperationsAgent (preview, user sign-in only). Updating the OperationsAgent's definition, does not affect its sensitivity label.",
	},
	'orgAppAudiences.create': {
		riskLevel: 'write',
		description:
			'Creates an OrgAppAudience in the specified workspace. To create an OrgAppAudience with a public definition, refer to OrgAppAudience article.',
	},
	'orgAppAudiences.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified OrgAppAudience.',
	},
	'orgAppAudiences.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified OrgAppAudience.',
	},
	'orgAppAudiences.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified OrgAppAudience public definition. When you get an OrgAppAudience's public definition, the sensitivity label is not a part of the definition.",
	},
	'orgAppAudiences.list': {
		riskLevel: 'read',
		description:
			'Returns a list of OrgAppAudiences from the specified workspace.',
	},
	'orgAppAudiences.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified OrgAppAudience.',
	},
	'orgAppAudiences.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified OrgAppAudience. Updating the OrgAppAudience's definition, does not affect its sensitivity label.",
	},
	'orgApps.create': {
		riskLevel: 'write',
		description:
			'Creates an OrgApp in the specified workspace. To create an OrgApp with a public definition, refer to OrgApp article.',
	},
	'orgApps.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified OrgApp.',
	},
	'orgApps.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified OrgApp.',
	},
	'orgApps.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified OrgApp public definition. When you get an OrgApp's public definition, the sensitivity label is not a part of the definition.",
	},
	'orgApps.list': {
		riskLevel: 'read',
		description: 'Returns a list of OrgApps from the specified workspace.',
	},
	'orgApps.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified OrgApp.',
	},
	'orgApps.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified OrgApp. Updating the OrgApp's definition does not affect its sensitivity label.",
	},
	'paginatedReports.create': {
		riskLevel: 'write',
		description:
			'Creates a paginated report in the specified workspace. To create a paginated report with a definition, refer to the Paginated Report definition article.',
	},
	'paginatedReports.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified paginated report.',
	},
	'paginatedReports.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified paginated report.',
	},
	'paginatedReports.getDefinition': {
		riskLevel: 'read',
		description: 'Returns the specified paginated report public definition.',
	},
	'paginatedReports.list': {
		riskLevel: 'read',
		description:
			'Returns a list of paginated reports from the specified workspace.',
	},
	'paginatedReports.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified paginated report.',
	},
	'paginatedReports.updateDefinition': {
		riskLevel: 'destructive',
		description: 'Overrides the definition for the specified paginated report.',
	},
	'plans.create': {
		riskLevel: 'write',
		description:
			'Creates a plan in the specified workspace. Creates a new plan in the specified workspace.',
	},
	'plans.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified plan.',
	},
	'plans.get': {
		riskLevel: 'read',
		description:
			'Returns the properties of the specified plan. Gets the properties of the specified plan.',
	},
	'plans.getDefinition': {
		riskLevel: 'read',
		description:
			'Returns the definition of the specified plan. Gets the definition of the specified plan.',
	},
	'plans.list': {
		riskLevel: 'read',
		description: 'Returns a list of plans from the specified workspace.',
	},
	'plans.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified plan.',
	},
	'plans.updateDefinition': {
		riskLevel: 'destructive',
		description: 'Updates the definition of the specified plan.',
	},
	'playbooks.addSectionRoleAssignment': {
		riskLevel: 'destructive',
		description:
			'Adds a direct section role assignment (preview). Adds one direct role assignment for a user, security group, service principal, or managed identity.',
	},
	'playbooks.create': {
		riskLevel: 'write',
		description:
			'Creates a Playbook in the specified workspace (preview). Creates an empty Playbook when no definition is supplied. When a definition is supplied, the complete desired section hierarchy is created.',
	},
	'playbooks.createOrUpdateContext': {
		riskLevel: 'destructive',
		description:
			'Creates or replaces a context (preview). Creates the context, or replaces an existing context entirely. The section and group must already exist. Uploaded Markdown and plain text are stored as ZIP packages, and every read returns the stored package.',
	},
	'playbooks.createOrUpdateGroup': {
		riskLevel: 'destructive',
		description:
			'Creates, updates, or renames a group (preview). Creates or replaces a group when `x-ms-rename-source` is omitted. Renames a group when the header is supplied.',
	},
	'playbooks.createOrUpdateSection': {
		riskLevel: 'destructive',
		description:
			'Creates, updates, or renames a section (preview). Creates or replaces a section when `x-ms-rename-source` is omitted. Renames a section within its current parent when the header is supplied.',
	},
	'playbooks.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Playbook (preview).',
	},
	'playbooks.deleteContext': {
		riskLevel: 'destructive',
		description:
			'Deletes a context (preview). Deletes the context. The section and group remain unchanged.',
	},
	'playbooks.deleteGroup': {
		riskLevel: 'destructive',
		description:
			'Deletes a group (preview). Deletes the group. By default, the group must be empty. When `recursive` is `true`, the group and every context it holds are deleted.',
	},
	'playbooks.deleteSection': {
		riskLevel: 'destructive',
		description:
			'Deletes a section (preview). Deletes the section. By default, the section must contain no child section or stored context. When `recursive` is `true`, the section and everything beneath it are deleted.',
	},
	'playbooks.deleteSectionRoleAssignment': {
		riskLevel: 'destructive',
		description:
			'Deletes a direct section role assignment (preview). Removes the direct role assignment for the specified principal.',
	},
	'playbooks.get': {
		riskLevel: 'read',
		description: 'Gets the specified Playbook (preview).',
	},
	'playbooks.getContext': {
		riskLevel: 'read',
		description:
			'Gets a context (preview). Returns the context. `include=content` adds the stored ZIP package for an uploaded-content context. Reference and summary-only contexts omit content.',
	},
	'playbooks.getContextContent': {
		riskLevel: 'read',
		description:
			'Downloads context content (preview). Downloads the stored ZIP package for an uploaded-content context. A reference or summary-only context has no downloadable content.',
	},
	'playbooks.getDefinition': {
		riskLevel: 'read',
		description:
			'Gets the specified Playbook public definition (preview). Returns the complete current section hierarchy in the `PlaybookV1.json` definition part.',
	},
	'playbooks.getGroup': {
		riskLevel: 'read',
		description:
			'Gets a group (preview). Gets the group description and the contexts it holds. Pagination is not currently active, so the continuation properties are omitted.',
	},
	'playbooks.getSection': {
		riskLevel: 'read',
		description:
			'Gets a section (preview). Gets the section description and its immediate children. The context root is always the first child.',
	},
	'playbooks.getUserPreference': {
		riskLevel: 'read',
		description:
			"Gets the user preference (preview). Returns the calling identity's resolved preference for the Playbook after applying defaults and certification policy.",
	},
	'playbooks.list': {
		riskLevel: 'read',
		description: 'Lists Playbooks in the specified workspace (preview).',
	},
	'playbooks.listGroups': {
		riskLevel: 'read',
		description:
			"Lists groups in a section (preview). Lists every group in the section's group order. Pagination is not currently active, so the continuation properties are omitted.",
	},
	'playbooks.listSectionRoleAssignments': {
		riskLevel: 'read',
		description:
			'Lists direct section role assignments (preview). Lists role assignments made directly on the section. Inherited access is not returned. Pagination is not currently active, so the continuation properties are omitted.',
	},
	'playbooks.update': {
		riskLevel: 'write',
		description:
			'Updates the specified Playbook (preview). Updates standard mutable item metadata. Omitted fields remain unchanged.',
	},
	'playbooks.updateContext': {
		riskLevel: 'write',
		description:
			"Updates a context's summary (preview). Replaces the context's summary. Its uploaded content or external reference is unchanged.",
	},
	'playbooks.updateDefinition': {
		riskLevel: 'destructive',
		description:
			'Updates the specified Playbook public definition (preview). Reconciles the Playbook to the complete desired section hierarchy in the supplied definition. Sections omitted from the definition and the content under them are removed.',
	},
	'playbooks.updateSectionRoleAssignment': {
		riskLevel: 'destructive',
		description:
			'Updates a direct section role assignment (preview). Changes the role held by a principal that already has a direct assignment on the section.',
	},
	'playbooks.updateUserPreference': {
		riskLevel: 'write',
		description:
			"Updates the user preference (preview). Sets the calling identity's own preference and returns the resolved state after applying the change. Applying the same value repeatedly is idempotent. A certification policy can lock the preference.",
	},
	'policySets.activate': {
		riskLevel: 'destructive',
		description: 'Activates the policy set on the specified scope (preview).',
	},
	'policySets.create': {
		riskLevel: 'write',
		description:
			'Creates a policy set in the specified workspace (preview). To create policySet with definition, refer to Policy Set definition article.',
	},
	'policySets.createPolicyRule': {
		riskLevel: 'destructive',
		description: 'Creates a policy rule in the specified policy set (preview).',
	},
	'policySets.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivates the policy set from the specified scope (preview).',
	},
	'policySets.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified policy set (preview).',
	},
	'policySets.deletePolicyRule': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified policy rule from the specified policy set (preview).',
	},
	'policySets.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified policy set (preview).',
	},
	'policySets.getActiveForCapacity': {
		riskLevel: 'read',
		description:
			'Returns the active policy set on the specified capacity (preview).',
	},
	'policySets.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified policy set public definition (preview). When you get a PolicySet's public definition, the sensitivity label is not a part of the definition.",
	},
	'policySets.getPolicyRule': {
		riskLevel: 'read',
		description:
			'Returns a single policy rule from the specified policy set (preview).',
	},
	'policySets.list': {
		riskLevel: 'read',
		description:
			'Returns a list of policy sets from the specified workspace (preview).',
	},
	'policySets.listPolicyRules': {
		riskLevel: 'read',
		description:
			'Returns a list of policy rules from the specified policy set (preview).',
	},
	'policySets.replacePolicyRulesByPolicy': {
		riskLevel: 'destructive',
		description:
			'Replaces the policy rules for the specified policy in the specified policy set (preview).',
	},
	'policySets.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified policy set (preview).',
	},
	'policySets.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified policy set (preview). Updating the PolicySet's definition, does not affect its sensitivity label.",
	},
	'policySets.updatePolicyRule': {
		riskLevel: 'destructive',
		description:
			'Updates the properties of the specified policy rule (preview).',
	},
	'postgreSqlDatabases.create': {
		riskLevel: 'write',
		description:
			'Creates a PostgreSQL database in the specified workspace (preview). To create a PostgreSQL database with a definition, refer to the PostgreSQL database definition article.',
	},
	'postgreSqlDatabases.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified PostgreSQL database (preview). Deletes the specified PostgreSQL database immediately and permanently. The `hardDelete` parameter does not change this behavior for this item type.',
	},
	'postgreSqlDatabases.get': {
		riskLevel: 'read',
		description: 'Gets the specified PostgreSQL database (preview).',
	},
	'postgreSqlDatabases.getDefinition': {
		riskLevel: 'read',
		description:
			'Gets the PostgreSQL database definition (preview). Gets the authored PostgreSQL schema in the `pgschema` definition format. The exported definition does not include table data, credentials, connection details, the item display name, the item description, or the sensitivity label.',
	},
	'postgreSqlDatabases.list': {
		riskLevel: 'read',
		description:
			'Lists PostgreSQL databases in the specified workspace (preview).',
	},
	'postgreSqlDatabases.update': {
		riskLevel: 'write',
		description:
			'Updates the specified PostgreSQL database (preview). Updates the display name, description, or both for the specified PostgreSQL database.',
	},
	'postgreSqlDatabases.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Updates the PostgreSQL database definition (preview). Overrides the authored PostgreSQL schema with the submitted `pgschema` definition. Any schema change requires `options.allowTableRebuild` to be `true`; an identical schema succeeds as a no-op without consent. Applying a definition does not change the item's sensitivity label.",
	},
	'realTimeIntelligence.nlToKql': {
		riskLevel: 'read',
		description:
			'Returns a KQL query generated from natural language (preview).',
	},
	'recoverableItems.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a recoverable item.',
	},
	'recoverableItems.list': {
		riskLevel: 'read',
		description: 'Lists recoverable items in a workspace.',
	},
	'recoverableItems.recover': {
		riskLevel: 'destructive',
		description:
			'Recovers a soft-deleted item in the specified workspace. Recovers a soft-deleted Fabric item to the Active provision state in the specified workspace. If the item has child items, all of them are recovered as well.',
	},
	'reflexes.create': {
		riskLevel: 'write',
		description:
			'Creates a Reflex in the specified workspace. To create reflex item with definition, refer to Reflex definition article.',
	},
	'reflexes.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Reflex.',
	},
	'reflexes.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified Reflex.',
	},
	'reflexes.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified Reflex public definition. When you get a Reflex's public definition, the sensitivity label is not a part of the definition.",
	},
	'reflexes.list': {
		riskLevel: 'read',
		description: 'Returns a list of Reflexes from the specified workspace.',
	},
	'reflexes.queryActivations': {
		riskLevel: 'read',
		description:
			'Executes a KQL query against the activation records of the specified Reflex. Executes a KQL query against the activation records of the specified Reflex and returns the results in tabular format. Supports standard KQL data queries (e.g., table queries, `union`, filtering, aggregation) and limited management commands (`.show tables`, `.show table {tableName} cslschema`). Wildcard `union` (e.g. `union `) is not supported.',
	},
	'reflexes.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified Reflex.',
	},
	'reflexes.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified Reflex. Updating the Reflex's definition, does not affect its sensitivity label.",
	},
	'reports.create': {
		riskLevel: 'write',
		description:
			"Creates a report in the specified workspace. The API supports two creation modes: (1) provide a `definition` for full control over the report structure, or (2) provide a `creationPayload` with a `semanticModelReference` to create an empty report connected to an existing semantic model. Either `definition` or `creationPayload` is required. You can't use both at the same time.",
	},
	'reports.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified report.',
	},
	'reports.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified report.',
	},
	'reports.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified report public definition. When you get a report's public definition, the sensitivity label is not a part of the definition.",
	},
	'reports.list': {
		riskLevel: 'read',
		description: 'Returns a list of reports from the specified workspace.',
	},
	'reports.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified report.',
	},
	'reports.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified report. Updating the report's definition, does not affect its sensitivity label.",
	},
	'semanticModels.bindConnection': {
		riskLevel: 'write',
		description:
			'Binds a semantic model data source reference to a data connection. This API can also be used to unbind data source references.',
	},
	'semanticModels.create': {
		riskLevel: 'write',
		description:
			"Creates a semantic model in the specified workspace. The API supports three creation modes: (1) provide a `definition` for full control over the model structure, (2) provide a `creationPayload` with OneLake table URLs to create a DirectLake model, or (3) omit both to create an empty semantic model. Use `definition` or `creationPayload`. You can't use both at the same time.",
	},
	'semanticModels.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified semantic model.',
	},
	'semanticModels.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified semantic model.',
	},
	'semanticModels.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified semantic model public definition. When you get a semantic model's public definition, the sensitivity label is not a part of the definition.",
	},
	'semanticModels.list': {
		riskLevel: 'read',
		description:
			'Returns a list of semantic models from the specified workspace.',
	},
	'semanticModels.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified semantic model.',
	},
	'semanticModels.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified semantic model. Updating the semantic model's definition, does not affect its sensitivity label.",
	},
	'shareSubscriptions.create': {
		riskLevel: 'write',
		description:
			'Creates a Share Subscription in the specified workspace (preview).',
	},
	'shareSubscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Share Subscription (preview).',
	},
	'shareSubscriptions.get': {
		riskLevel: 'read',
		description: 'Gets the specified Share Subscription (preview).',
	},
	'shareSubscriptions.list': {
		riskLevel: 'read',
		description:
			'Lists Share Subscriptions in the specified workspace (preview).',
	},
	'shareSubscriptions.listAssets': {
		riskLevel: 'read',
		description:
			"Lists the provisioned assets of the specified Share Subscription (preview). Returns the consumer-side Fabric items provisioned in the caller's workspace for the specified Share Subscription. When the Share Subscription has not been synchronized, the collection is empty.",
	},
	'shareSubscriptions.listSharePolicies': {
		riskLevel: 'read',
		description:
			"Lists the provisioned policies of the specified Share Subscription (preview). Returns the read-only governance policies that constrain the caller's use of the shared data for the specified Share Subscription. When the Share Subscription has not been synchronized, the collection is empty.",
	},
	'shareSubscriptions.synchronize': {
		riskLevel: 'destructive',
		description:
			"Synchronizes the specified Share Subscription (preview). Provisions the producer's shared content for the specified Share Subscription into the caller's workspace as usable Fabric items, and synchronizes the subscription to the producer's current published version. Repeating the operation is safe and synchronizes added or removed content and refreshed governance rules. On success, the Share Subscription becomes active.",
	},
	'shareSubscriptions.update': {
		riskLevel: 'write',
		description: 'Updates the specified Share Subscription (preview).',
	},
	'shares.bulkAddAssets': {
		riskLevel: 'destructive',
		description:
			"Adds assets to the specified share (preview). Adds one or more Fabric items from the share's workspace to the specified share.",
	},
	'shares.bulkAddPolicies': {
		riskLevel: 'destructive',
		description:
			'Adds policies to the specified share (preview). Adds one or more policies to the specified share. The service assigns an identifier to each policy.',
	},
	'shares.bulkAddRecipients': {
		riskLevel: 'destructive',
		description:
			'Adds recipients to the specified share (preview). Adds one or more user or service principal recipients to the specified share.',
	},
	'shares.bulkRemoveAssets': {
		riskLevel: 'destructive',
		description:
			'Removes assets from the specified share (preview). Removes one or more assets from the specified share by item reference.',
	},
	'shares.bulkRemovePolicies': {
		riskLevel: 'destructive',
		description:
			'Removes policies from the specified share (preview). Removes one or more policies from the specified share by policy identifier.',
	},
	'shares.bulkRemoveRecipients': {
		riskLevel: 'destructive',
		description:
			'Removes recipients from the specified share (preview). Withdraws one or more recipients from the specified share by recipient identity.',
	},
	'shares.create': {
		riskLevel: 'write',
		description: 'Creates a share in the specified workspace (preview).',
	},
	'shares.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified share (preview).',
	},
	'shares.get': {
		riskLevel: 'read',
		description: 'Gets the specified share (preview).',
	},
	'shares.getDefinition': {
		riskLevel: 'read',
		description:
			"Gets the specified share public definition (preview). The public definition contains the share's configured assets, recipients, and policies. Runtime state, including the invitation URL, share status, and share version, isn't included.",
	},
	'shares.initialize': {
		riskLevel: 'destructive',
		description:
			'Initializes the specified share (preview). Initializes an existing share by atomically adding assets, recipients, and optional policies. The share becomes initialized when this operation or any content bulk-add operation first succeeds.',
	},
	'shares.list': {
		riskLevel: 'read',
		description: 'Lists shares in the specified workspace (preview).',
	},
	'shares.listAssets': {
		riskLevel: 'read',
		description:
			'Lists assets in the specified share (preview). Lists the assets currently included in the specified share.',
	},
	'shares.listPolicies': {
		riskLevel: 'read',
		description:
			'Lists policies for the specified share (preview). Lists the policies governing the specified share.',
	},
	'shares.listRecipients': {
		riskLevel: 'read',
		description:
			'Lists recipients for the specified share (preview). Lists the recipients to whom the specified share is offered, including invitation acceptance status and timestamps.',
	},
	'shares.preview': {
		riskLevel: 'read',
		description:
			'Previews the specified share (preview). Previews a share offered to the calling recipient before the recipient accepts it.',
	},
	'shares.update': {
		riskLevel: 'write',
		description: 'Updates the specified share (preview).',
	},
	'shares.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified share (preview). The supplied definition replaces the share's configured assets, recipients, and policies. When `updateMetadata` is true and the definition includes a `.platform` part, the share's item metadata is also updated.",
	},
	'shares.updatePolicies': {
		riskLevel: 'destructive',
		description:
			'Updates a policy for the specified share (preview). Updates the settings of a policy on the specified share. The request is a full explicit payload for the mutable policy fields.',
	},
	'shortcuts.create': {
		riskLevel: 'write',
		description: 'Creates a new shortcut or updates an existing shortcut.',
	},
	'shortcuts.createMany': {
		riskLevel: 'write',
		description: 'Creates bulk shortcuts.',
	},
	'shortcuts.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the shortcut but does not delete the destination storage folder.',
	},
	'shortcuts.get': {
		riskLevel: 'read',
		description: 'Returns shortcut properties.',
	},
	'shortcuts.list': {
		riskLevel: 'read',
		description:
			'Returns a list of shortcuts for the item, including all the subfolders exhaustively.',
	},
	'shortcuts.resetCache': {
		riskLevel: 'write',
		description:
			'Deletes any cached files that were stored while reading from shortcuts.',
	},
	'snowflakeDatabases.create': {
		riskLevel: 'write',
		description:
			'Creates a Snowflake Database item in the specified Fabric workspace.',
	},
	'snowflakeDatabases.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Snowflake Database item.',
	},
	'snowflakeDatabases.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified Snowflake Database item.',
	},
	'snowflakeDatabases.getDefinition': {
		riskLevel: 'read',
		description: 'Returns the specified Snowflake Database public definition.',
	},
	'snowflakeDatabases.list': {
		riskLevel: 'read',
		description:
			'Returns a list of SnowflakeDatabase items from the specified Fabric workspace.',
	},
	'snowflakeDatabases.update': {
		riskLevel: 'write',
		description: 'Update properties of the Snowflake Database item.',
	},
	'snowflakeDatabases.updateDefinition': {
		riskLevel: 'destructive',
		description:
			'Overrides the definition for the specified Snowflake Database.',
	},
	'spark.createCapacityCustomPool': {
		riskLevel: 'write',
		description: 'Create custom pool (preview).',
	},
	'spark.createWorkspaceCustomPool': {
		riskLevel: 'write',
		description: 'Create custom pool.',
	},
	'spark.deleteCapacityCustomPool': {
		riskLevel: 'destructive',
		description: 'Delete custom pool (preview).',
	},
	'spark.deleteWorkspaceCustomPool': {
		riskLevel: 'destructive',
		description: 'Delete custom pool.',
	},
	'spark.getCapacityCustomPool': {
		riskLevel: 'read',
		description: 'Get custom pool (preview).',
	},
	'spark.getCapacitySettings': {
		riskLevel: 'read',
		description: 'Get capacity spark settings (preview).',
	},
	'spark.getWorkspaceCustomPool': {
		riskLevel: 'read',
		description: 'Get custom pool.',
	},
	'spark.getWorkspaceSettings': {
		riskLevel: 'read',
		description: 'Get workspace spark settings.',
	},
	'spark.listCapacityCustomPools': {
		riskLevel: 'read',
		description: 'List custom pools (preview).',
	},
	'spark.listLivySessions': {
		riskLevel: 'read',
		description:
			'Returns a list of livy sessions from the specified workspace.',
	},
	'spark.listWorkspaceCustomPools': {
		riskLevel: 'read',
		description: 'List custom pools.',
	},
	'spark.updateCapacityCustomPool': {
		riskLevel: 'write',
		description: 'Update custom pool (preview).',
	},
	'spark.updateCapacitySettings': {
		riskLevel: 'write',
		description: 'Update capacity spark settings (preview).',
	},
	'spark.updateWorkspaceCustomPool': {
		riskLevel: 'write',
		description: 'Update custom pool.',
	},
	'spark.updateWorkspaceSettings': {
		riskLevel: 'write',
		description: 'Update workspace spark settings.',
	},
	'sparkJobDefinitions.create': {
		riskLevel: 'write',
		description:
			'Creates a spark job definition in the specified workspace. To create spark job definition with a public definition, refer to SparkJobDefinitionV1 article for `SparkJobDefinitionV1` format and SparkJobDefinitionV2 article for `SparkJobDefinitionV2` format.',
	},
	'sparkJobDefinitions.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified spark job definition.',
	},
	'sparkJobDefinitions.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified spark job definition.',
	},
	'sparkJobDefinitions.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified spark job definition public definition. When you get a spark job definition's public definition, the sensitivity label is not a part of the definition.",
	},
	'sparkJobDefinitions.getLivySession': {
		riskLevel: 'read',
		description: 'Returns properties of the specified livy session.',
	},
	'sparkJobDefinitions.list': {
		riskLevel: 'read',
		description:
			'Returns a list of spark job definitions from the specified workspace.',
	},
	'sparkJobDefinitions.listLivySessions': {
		riskLevel: 'read',
		description:
			'Returns a list of livy sessions from the specified item identifier.',
	},
	'sparkJobDefinitions.runOnDemand': {
		riskLevel: 'destructive',
		description: 'Run on-demand Spark job definition job instance.',
	},
	'sparkJobDefinitions.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified spark job definition.',
	},
	'sparkJobDefinitions.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified spark job definition. To update spark job definition with a public definition, refer to SparkJobDefinitionV1 article for `SparkJobDefinitionV1` format and SparkJobDefinitionV2 article for `SparkJobDefinitionV2` format. Updating the spark job definition's definition does not affect its sensitivity label.",
	},
	'sqlDatabases.create': {
		riskLevel: 'write',
		description:
			'Creates a SQL database in the specified workspace. To create a SQL database with a public definition, refer to SQLDatabase definition article.',
	},
	'sqlDatabases.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified SQL database.',
	},
	'sqlDatabases.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified SQL database.',
	},
	'sqlDatabases.getComputeSettings': {
		riskLevel: 'read',
		description:
			'Gets the compute settings for the specified SQL database (preview). Gets the current maximum vCore ceiling and the supported maximum vCore targets for the specified SQL database. The maximum vCore value is an upper compute limit, not a guaranteed constant allocation.',
	},
	'sqlDatabases.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified SQL database public definition. When you get a SQL database's public definition, the sensitivity label is not a part of the definition.",
	},
	'sqlDatabases.getSqlAuditSettings': {
		riskLevel: 'read',
		description: 'Gets the auditing settings on the specified SQL database.',
	},
	'sqlDatabases.list': {
		riskLevel: 'read',
		description:
			'Returns a list of SQL databases from the specified workspace.',
	},
	'sqlDatabases.listRestorableDeletedDatabases': {
		riskLevel: 'read',
		description:
			'Gets the list of restorable deleted databases in the workspace (preview).',
	},
	'sqlDatabases.resizeCompute': {
		riskLevel: 'write',
		description:
			'Resizes the compute for the specified SQL database (preview). Changes the maximum vCore ceiling for the specified SQL database to a supported target. The operation is idempotent by target and always runs asynchronously, including when the target is already fully in effect.',
	},
	'sqlDatabases.revalidateCmk': {
		riskLevel: 'write',
		description:
			'Revalidate Customer‑Managed Key (CMK) of the specified SQL database. Revalidating Customer‑Managed Key (CMK) of the specified SQL database, which checks that the currently configured Azure Key Vault (AKV) key is still accessible, valid, and authorized for encryption operations.',
	},
	'sqlDatabases.startMirroring': {
		riskLevel: 'destructive',
		description: 'Starts the mirroring of the specified SQL database.',
	},
	'sqlDatabases.stopMirroring': {
		riskLevel: 'destructive',
		description: 'Stops the mirroring of the specified SQL database.',
	},
	'sqlDatabases.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified SQL database.',
	},
	'sqlDatabases.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified SQL database. Updating the SQL database's definition, does not affect its sensitivity label.",
	},
	'sqlDatabases.updateSqlAuditSettings': {
		riskLevel: 'destructive',
		description: 'Updates the auditing settings on the specified SQL database.',
	},
	'sqlEndpoints.getConnectionString': {
		riskLevel: 'read',
		description:
			'Returns the SQL connection string of the specified warehouse.',
	},
	'sqlEndpoints.getMetadataSyncMigrationStatus': {
		riskLevel: 'read',
		description:
			'Gets the metadata sync migration status of the specified SQL analytics endpoint (preview). Returns the current synchronization architecture version, the direction of any migration in progress, and the results of the most recent completed migration attempt.',
	},
	'sqlEndpoints.getSqlAuditSettings': {
		riskLevel: 'read',
		description: 'Returns the settings associated with the SQL endpoint.',
	},
	'sqlEndpoints.list': {
		riskLevel: 'read',
		description:
			'Returns a list of SQL endpoints from the specified workspace (user sign-in only).',
	},
	'sqlEndpoints.preflightMetadataSyncUpgrade': {
		riskLevel: 'read',
		description:
			'Assesses the specified SQL analytics endpoint for a metadata sync upgrade (preview). Runs a readiness assessment without converting any table and returns blocking issues and table eligibility counts.',
	},
	'sqlEndpoints.refreshMetadata': {
		riskLevel: 'write',
		description:
			'Refreshes tables within a SQL analytics endpoint. When `tables` is provided in the request body, only the specified tables are refreshed. When omitted or empty, all tables are refreshed.',
	},
	'sqlEndpoints.setAuditActionsAndGroups': {
		riskLevel: 'destructive',
		description: 'Update the audit actions and groups for this SQL endpoint.',
	},
	'sqlEndpoints.updateSqlAuditSettings': {
		riskLevel: 'destructive',
		description: 'Update settings associated with the SQL endpoint.',
	},
	'sqlEndpoints.upgradeMetadataSync': {
		riskLevel: 'destructive',
		description:
			"Upgrades metadata sync for the specified SQL analytics endpoint (preview). Migrates the endpoint's tables from the v1 regular-table architecture to the v2 external-table architecture. Repeated invocations reattempt only tables that have not reached v2.",
	},
	'surgeProtection.createActorAutoDetectionRule': {
		riskLevel: 'destructive',
		description:
			'Creates an actor auto-detection rule on the specified capacity. If a rule with the same actors subject to the rule already exists on the capacity, the request returns a conflict response.',
	},
	'surgeProtection.createBlockedActor': {
		riskLevel: 'destructive',
		description:
			"Creates a blocked actor on a capacity. Creates a blocked actor on the specified capacity. The actor's background operations will be rejected regardless of capacity utilization. Upsert-by-actor semantics: If the specified actor is already blocked on this capacity, the existing record's `expirationPolicy` is overwritten with the values from this request and the updated record is returned with `200 OK`. If the actor is new, the record is created and returned with `201 Created`. When `expirationPolicy.policyType` is `ExpireAfterDate`, enforcement stops immediately when `expirationPolicy.expireAfterDateTime` passes. The record may remain visible via List and Get until an asynchronous background garbage-collection job removes it.",
	},
	'surgeProtection.createMissionCriticalActor': {
		riskLevel: 'destructive',
		description:
			"Creates a mission critical actor on a capacity. Creates a mission critical actor on the specified capacity. The actor's operations will be shielded from surge-protection rejection. Idempotent no-op semantics: If the specified actor is already mission critical on this capacity, the existing record is returned unchanged with `200 OK`. If the actor is new, the record is created and returned with `201 Created`.",
	},
	'surgeProtection.deleteActorAutoDetectionRule': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified actor auto-detection rule. Deletes the specified actor auto-detection rule from the capacity. If this is the only rule, auto-detection is disabled for the capacity. Deleting a rule does not clear existing blocks. Actors blocked for a specified number of hours remain blocked until the originally scheduled expiration time, and actors blocked indefinitely remain blocked until an admin manually unblocks them.',
	},
	'surgeProtection.deleteBlockedActor': {
		riskLevel: 'destructive',
		description:
			"Deletes a blocked actor from a capacity. Deletes the specified blocked actor from the capacity. The actor's background operations will no longer be blocked.",
	},
	'surgeProtection.deleteMissionCriticalActor': {
		riskLevel: 'destructive',
		description:
			'Deletes a mission critical actor from a capacity. Deletes the specified mission critical actor from the capacity. The actor will no longer be shielded from surge-protection rejection.',
	},
	'surgeProtection.get': {
		riskLevel: 'read',
		description:
			'Returns the surge protection configuration for the specified capacity. Surge protection lets a capacity administrator set utilization thresholds that proactively reject background operations to prevent the capacity from entering deep throttling states. A capacity with no configured surge protection returns `state` set to `Disabled` with the threshold properties omitted.',
	},
	'surgeProtection.getActorAutoDetectionRule': {
		riskLevel: 'read',
		description:
			'Gets the specified actor auto-detection rule. Returns the specified actor auto-detection rule on the capacity.',
	},
	'surgeProtection.getBlockedActor': {
		riskLevel: 'read',
		description:
			'Gets the specified blocked actor. Returns the specified blocked actor on the capacity.',
	},
	'surgeProtection.getMissionCriticalActor': {
		riskLevel: 'read',
		description:
			'Gets the specified mission critical actor. Returns the specified mission critical actor on the capacity.',
	},
	'surgeProtection.listActorAutoDetectionRules': {
		riskLevel: 'read',
		description:
			'Lists actor auto-detection rules on the specified capacity. Returns all actor auto-detection rules on the specified capacity.',
	},
	'surgeProtection.listBlockedActors': {
		riskLevel: 'read',
		description:
			'Lists blocked actors on a capacity. Returns a paginated list of blocked actors on the specified capacity. Blocked actors whose `expirationPolicy.expireAfterDateTime` has passed may still appear in the list until a background garbage-collection job removes them; enforcement has already stopped for those entries.',
	},
	'surgeProtection.listMissionCriticalActors': {
		riskLevel: 'read',
		description:
			'Lists mission critical actors on a capacity. Returns a paginated list of mission critical actors on the specified capacity.',
	},
	'surgeProtection.update': {
		riskLevel: 'destructive',
		description:
			'Updates the surge protection configuration for the specified capacity.',
	},
	'surgeProtection.updateActorAutoDetectionRule': {
		riskLevel: 'destructive',
		description:
			'Updates the specified actor auto-detection rule. Only the capacity unit consumption threshold percentage and block duration can be updated. The actors subject to the rule cannot be changed after creation. Omitting a property leaves it unchanged. When the block duration is provided, it replaces the entire existing block-duration configuration.',
	},
	'surgeProtection.updateBlockedActor': {
		riskLevel: 'destructive',
		description:
			'Updates a blocked actor on a capacity. Updates the expiration configuration of the specified blocked actor.',
	},
	'tags.apply': {
		riskLevel: 'write',
		description: 'Apply tags on an item.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: "Returns a list of all the tenant's tags.",
	},
	'tags.unapply': {
		riskLevel: 'write',
		description: 'Unapply tags from an item.',
	},
	'userDataFunctions.create': {
		riskLevel: 'write',
		description:
			'Creates a UserDataFunction in the specified workspace (user sign-in only). To create a UserDataFunction with a public definition, refer to the UserDataFunction article.',
	},
	'userDataFunctions.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified UserDataFunction (user sign-in only).',
	},
	'userDataFunctions.get': {
		riskLevel: 'read',
		description:
			'Returns properties of the specified UserDataFunction (user sign-in only).',
	},
	'userDataFunctions.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified UserDataFunction public definition (user sign-in only). When you get a UserDataFunction's public definition, the sensitivity label is not a part of the definition.",
	},
	'userDataFunctions.list': {
		riskLevel: 'read',
		description:
			'Returns a list of UserDataFunctions from the specified workspace (user sign-in only).',
	},
	'userDataFunctions.update': {
		riskLevel: 'write',
		description:
			'Updates the properties of the specified UserDataFunction (user sign-in only).',
	},
	'userDataFunctions.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified UserDataFunction (user sign-in only). Updating the UserDataFunction's definition, does not affect its sensitivity label.",
	},
	'variableLibraries.create': {
		riskLevel: 'write',
		description:
			'Creates a variable library in the specified workspace. To create VariableLibrary with a public definition, refer to VariableLibrary article.',
	},
	'variableLibraries.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified variable library.',
	},
	'variableLibraries.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified variable library.',
	},
	'variableLibraries.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified variable library public definition. When you get a VariableLibrary's public definition, the sensitivity label is not a part of the definition.",
	},
	'variableLibraries.list': {
		riskLevel: 'read',
		description:
			'Returns a list of variable libraries from the specified workspace.',
	},
	'variableLibraries.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified variable library.',
	},
	'variableLibraries.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified variable library. Updating the VariableLibrary's definition, does not affect its sensitivity label.",
	},
	'warehouseSnapshots.create': {
		riskLevel: 'write',
		description: 'Creates a Warehouse snapshot in the specified workspace.',
	},
	'warehouseSnapshots.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified Warehouse snapshot.',
	},
	'warehouseSnapshots.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified Warehouse snapshot.',
	},
	'warehouseSnapshots.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Warehouse snapshots from the specified workspace.',
	},
	'warehouseSnapshots.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified Warehouse snapshot.',
	},
	'warehouses.create': {
		riskLevel: 'write',
		description:
			'Creates a warehouse in the specified workspace. To create a warehouse with a public definition, see Warehouse definition.',
	},
	'warehouses.createRestorePoint': {
		riskLevel: 'write',
		description:
			'Creates a restore point for a warehouse at the current timestamp. ## Permissions The caller must have write warehouse permission.',
	},
	'warehouses.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified warehouse.',
	},
	'warehouses.deleteRestorePoint': {
		riskLevel: 'destructive',
		description: 'Deletes a restore point specified for a warehouse.',
	},
	'warehouses.get': {
		riskLevel: 'read',
		description: 'Returns properties of the specified warehouse.',
	},
	'warehouses.getConnectionString': {
		riskLevel: 'read',
		description:
			'Returns the SQL connection string of the specified warehouse.',
	},
	'warehouses.getDefinition': {
		riskLevel: 'read',
		description:
			"Returns the specified warehouse public definition. When you get a warehouse's public definition, the sensitivity label is not a part of the definition.",
	},
	'warehouses.getRestorePoint': {
		riskLevel: 'read',
		description:
			'Returns the properties of a restore point specified for a warehouse.',
	},
	'warehouses.getSqlAuditSettings': {
		riskLevel: 'read',
		description: 'Returns the settings associated with the warehouse.',
	},
	'warehouses.getSqlPoolsConfiguration': {
		riskLevel: 'read',
		description: 'Gets the SQL Pools configuration in the specified workspace.',
	},
	'warehouses.list': {
		riskLevel: 'read',
		description: 'Returns a list of warehouses from the specified workspace.',
	},
	'warehouses.listRestorePoints': {
		riskLevel: 'read',
		description: 'Returns all restore points for a warehouse.',
	},
	'warehouses.restoreToRestorePoint': {
		riskLevel: 'destructive',
		description:
			'Restores a warehouse in-place to the restore point specified. ## Permissions The caller must have restore warehouse permission.',
	},
	'warehouses.setAuditActionsAndGroups': {
		riskLevel: 'destructive',
		description: 'Update the audit actions and groups for this warehouse.',
	},
	'warehouses.update': {
		riskLevel: 'write',
		description: 'Updates the properties of the specified warehouse.',
	},
	'warehouses.updateDefinition': {
		riskLevel: 'destructive',
		description:
			"Overrides the definition for the specified warehouse. Updating the warehouse's definition does not affect its sensitivity label.",
	},
	'warehouses.updateRestorePoint': {
		riskLevel: 'write',
		description:
			'Updates an existing restore point by renaming the name or description of it.',
	},
	'warehouses.updateSqlAuditSettings': {
		riskLevel: 'destructive',
		description: 'Update settings associated with the warehouse.',
	},
	'warehouses.updateSqlPoolsConfiguration': {
		riskLevel: 'write',
		description:
			'Updates the SQL Pools configuration in the specified workspace.',
	},
	'workspaces.addRoleAssignment': {
		riskLevel: 'destructive',
		description:
			'Adds a workspace role assignment. To get the principal user object ID required for request body, see Find the user object ID.',
	},
	'workspaces.applyTags': {
		riskLevel: 'write',
		description: 'Apply tags to a workspace (preview).',
	},
	'workspaces.assignCapacity': {
		riskLevel: 'destructive',
		description: 'Assigns the specified workspace to the specified capacity.',
	},
	'workspaces.assignDomain': {
		riskLevel: 'write',
		description: 'Assigns the specified workspace to the specified domain.',
	},
	'workspaces.assignEncryption': {
		riskLevel: 'destructive',
		description:
			'Assigns a Customer-Managed Key (CMK) to a workspace. Enables CMK encryption for the workspace or rotates the encryption key for the workspace.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description: 'Creates a new workspace.',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified workspace and the items under it.',
	},
	'workspaces.deleteRoleAssignment': {
		riskLevel: 'destructive',
		description:
			"Deletes the specified workspace role assignment. The role assignment of the last admin can't be deleted.",
	},
	'workspaces.deprovisionIdentity': {
		riskLevel: 'destructive',
		description: 'Deprovision a workspace identity.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description: 'Returns specified workspace information.',
	},
	'workspaces.getEncryption': {
		riskLevel: 'read',
		description:
			'Gets the workspace Customer-Managed Key (CMK) encryption settings. Returns the CMK encryption settings and status for the specified workspace.',
	},
	'workspaces.getFirewallRules': {
		riskLevel: 'read',
		description:
			'Returns the IP firewall rules for the workspace. This API is designed to help workspace administrators view the effective IP firewall rules. This feature is currently in preview (preview).',
	},
	'workspaces.getGitOutboundPolicy': {
		riskLevel: 'read',
		description:
			'Returns Git Outbound policy for the specified workspace. In cases the workspace restricts outbound policy, a workspace admin needs to allow the use of Git integration on the specified workspace.',
	},
	'workspaces.getInboundAzureResourceRules': {
		riskLevel: 'read',
		description:
			'Returns the inbound Azure resource instance rules for a workspace. This API is designed to help workspace administrators view the effective inbound Azure resource instance rules in their workspace settings. This feature is currently in preview (preview).',
	},
	'workspaces.getInboundExternalDataSharesPolicy': {
		riskLevel: 'read',
		description:
			'Returns the inbound External Data Shares bypass policy for a workspace. This API is designed to help workspace administrators view whether External Data Shares traffic is allowed to bypass inbound networking restrictions.',
	},
	'workspaces.getNetworkCommunicationPolicy': {
		riskLevel: 'read',
		description:
			'Returns the networking communication policy for the specified workspace.',
	},
	'workspaces.getOutboundCloudConnectionRules': {
		riskLevel: 'read',
		description:
			'Returns the cloud connection rules for the workspace enabled with Outbound Access Protection (OAP). This API helps workspace administrators view the effective outbound network communication policies enforced for cloud connections. Cloud connection rules are returned and applied only if the workspace’s network communication policy has `outbound.publicAccessRules.defaultAction` set to `Deny`. If OAP is not enabled for the workspace, the API fails because outbound connections are not being restricted.',
	},
	'workspaces.getOutboundGatewayRules': {
		riskLevel: 'read',
		description:
			'Returns the gateway rules for the workspace enabled with Outbound Access Protection (OAP). This API helps workspace administrators view the effective outbound network communication policies enforced for on-premises and VNet data gateways. Gateway rules are returned and applied only if the workspace’s network communication policy has `outbound.publicAccessRules.defaultAction` set to `Deny`. If OAP is not enabled for the workspace, the API fails because outbound connections are not being restricted.',
	},
	'workspaces.getRoleAssignment': {
		riskLevel: 'read',
		description: 'Returns information of a workspace role assignment.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			'Returns a list of workspaces the principal can access. Use the roles query parameter to filter results by the principal workspace role.',
	},
	'workspaces.listRoleAssignments': {
		riskLevel: 'read',
		description: 'Returns a list of workspace role assignments.',
	},
	'workspaces.provisionIdentity': {
		riskLevel: 'destructive',
		description: 'Provision a workspace identity for a workspace.',
	},
	'workspaces.resetEncryption': {
		riskLevel: 'destructive',
		description:
			"Resets the workspace encryption by removing the Customer-Managed Key (CMK) encryption configuration. After reset, the workspace data remains encrypted using Fabric's default Microsoft-managed keys.",
	},
	'workspaces.setFirewallRules': {
		riskLevel: 'destructive',
		description:
			'Sets the IP firewall rules for the workspace. This API enables workspace administrators to set IP firewall rules that control which IP addresses are to be allowed to connect to the workspace. This feature is currently in preview (preview).',
	},
	'workspaces.setGitOutboundPolicy': {
		riskLevel: 'destructive',
		description:
			"Sets Git Outbound policy for the specified workspace, when Outbound policy is set to 'Deny'. This API uses the PUT method and overwrites all settings. When the workspace restricts outbound policy, a workspace admin needs to allow the use of Git integration on the specified workspace. When there's no outbound restriction on the workspace, changing this property will fail and will not impact the Git integration setting. Always call the Get Git Outbound Policy operation first and provide the full policy in the request body.",
	},
	'workspaces.setInboundAzureResourceRules': {
		riskLevel: 'destructive',
		description:
			'Sets the inbound Azure resource instance rules for a workspace. This API enables workspace administrators to set inbound Azure resource instance rules that control which Azure resource instances are in the allowed list for a workspace. This feature is currently in preview (preview).',
	},
	'workspaces.setInboundExternalDataSharesPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the inbound External Data Shares bypass policy for a workspace. This API enables workspace administrators to allow or deny External Data Shares traffic to bypass inbound networking restrictions. This feature is currently in preview.',
	},
	'workspaces.setNetworkCommunicationPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the networking communication policy for the specified workspace. This API uses the PUT method and overwrites all settings. If only a partial policy is provided in the request body, remaining settings are set to the default values. Always call the Get Network Communication Policy operation first and provide the full policy in the request body.',
	},
	'workspaces.setOutboundCloudConnectionRules': {
		riskLevel: 'destructive',
		description:
			'Sets the outbound access protection cloud connection rules for the workspace. This API enables workspace administrators to set a collection of outbound network communication rules that control which cloud connection types and, where applicable, their external endpoints/workspaces are allowed from the workspace.',
	},
	'workspaces.setOutboundGatewayRules': {
		riskLevel: 'destructive',
		description:
			'Sets the gateway rules for the workspace enabled with Outbound Access Protection (OAP). This API enables workspace administrators to define, replace, or override the set of outbound network communication policies that control which on-prem /Vnet Data Gateways are to be allowed from the current workspace.',
	},
	'workspaces.unapplyTags': {
		riskLevel: 'write',
		description: 'Unapply tags from a workspace (preview).',
	},
	'workspaces.unassignCapacity': {
		riskLevel: 'destructive',
		description: 'Unassigns the specified workspace from capacity.',
	},
	'workspaces.unassignDomain': {
		riskLevel: 'write',
		description: 'Unassigns the specified workspace from domain.',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description: 'Updates the specified workspace properties.',
	},
	'workspaces.updateRoleAssignment': {
		riskLevel: 'destructive',
		description:
			"Updates a workspace role assignment. The role assignment of the last admin can't be changed.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof microsoftfabricEndpointsNested
>;

/** `input` and `output` are getters: a schema is built the first time something reads it. */
export const microsoftfabricEndpointSchemas = {
	'adminConnections.addRoleAssignment': microsoftfabricSchemaEntry(
		'adminConnections.addRoleAssignment',
	),
	'adminConnections.delete': microsoftfabricSchemaEntry(
		'adminConnections.delete',
	),
	'adminConnections.deleteRoleAssignment': microsoftfabricSchemaEntry(
		'adminConnections.deleteRoleAssignment',
	),
	'adminConnections.get': microsoftfabricSchemaEntry('adminConnections.get'),
	'adminConnections.getRoleAssignment': microsoftfabricSchemaEntry(
		'adminConnections.getRoleAssignment',
	),
	'adminConnections.list': microsoftfabricSchemaEntry('adminConnections.list'),
	'adminConnections.listRoleAssignments': microsoftfabricSchemaEntry(
		'adminConnections.listRoleAssignments',
	),
	'adminConnections.updateRoleAssignment': microsoftfabricSchemaEntry(
		'adminConnections.updateRoleAssignment',
	),
	'adminDomains.assignWorkspacesByCapacities': microsoftfabricSchemaEntry(
		'adminDomains.assignWorkspacesByCapacities',
	),
	'adminDomains.assignWorkspacesByIds': microsoftfabricSchemaEntry(
		'adminDomains.assignWorkspacesByIds',
	),
	'adminDomains.assignWorkspacesByPrincipals': microsoftfabricSchemaEntry(
		'adminDomains.assignWorkspacesByPrincipals',
	),
	'adminDomains.create': microsoftfabricSchemaEntry('adminDomains.create'),
	'adminDomains.delete': microsoftfabricSchemaEntry('adminDomains.delete'),
	'adminDomains.get': microsoftfabricSchemaEntry('adminDomains.get'),
	'adminDomains.list': microsoftfabricSchemaEntry('adminDomains.list'),
	'adminDomains.listRoleAssignments': microsoftfabricSchemaEntry(
		'adminDomains.listRoleAssignments',
	),
	'adminDomains.listWorkspaces': microsoftfabricSchemaEntry(
		'adminDomains.listWorkspaces',
	),
	'adminDomains.roleAssignmentsBulkAssign': microsoftfabricSchemaEntry(
		'adminDomains.roleAssignmentsBulkAssign',
	),
	'adminDomains.roleAssignmentsBulkUnassign': microsoftfabricSchemaEntry(
		'adminDomains.roleAssignmentsBulkUnassign',
	),
	'adminDomains.syncRoleAssignmentsToSubdomains': microsoftfabricSchemaEntry(
		'adminDomains.syncRoleAssignmentsToSubdomains',
	),
	'adminDomains.unassignAllWorkspaces': microsoftfabricSchemaEntry(
		'adminDomains.unassignAllWorkspaces',
	),
	'adminDomains.unassignWorkspacesByIds': microsoftfabricSchemaEntry(
		'adminDomains.unassignWorkspacesByIds',
	),
	'adminDomains.update': microsoftfabricSchemaEntry('adminDomains.update'),
	'adminExternalDataShares.list': microsoftfabricSchemaEntry(
		'adminExternalDataShares.list',
	),
	'adminExternalDataShares.revoke': microsoftfabricSchemaEntry(
		'adminExternalDataShares.revoke',
	),
	'adminItems.get': microsoftfabricSchemaEntry('adminItems.get'),
	'adminItems.list': microsoftfabricSchemaEntry('adminItems.list'),
	'adminItems.listAccessDetails': microsoftfabricSchemaEntry(
		'adminItems.listAccessDetails',
	),
	'adminLabels.bulkRemove': microsoftfabricSchemaEntry(
		'adminLabels.bulkRemove',
	),
	'adminLabels.bulkSet': microsoftfabricSchemaEntry('adminLabels.bulkSet'),
	'adminPolicySets.activate': microsoftfabricSchemaEntry(
		'adminPolicySets.activate',
	),
	'adminPolicySets.deactivate': microsoftfabricSchemaEntry(
		'adminPolicySets.deactivate',
	),
	'adminPolicySets.getActive': microsoftfabricSchemaEntry(
		'adminPolicySets.getActive',
	),
	'adminSharingLinks.bulkRemove': microsoftfabricSchemaEntry(
		'adminSharingLinks.bulkRemove',
	),
	'adminSharingLinks.removeAll': microsoftfabricSchemaEntry(
		'adminSharingLinks.removeAll',
	),
	'adminTags.bulkCreate': microsoftfabricSchemaEntry('adminTags.bulkCreate'),
	'adminTags.delete': microsoftfabricSchemaEntry('adminTags.delete'),
	'adminTags.list': microsoftfabricSchemaEntry('adminTags.list'),
	'adminTags.update': microsoftfabricSchemaEntry('adminTags.update'),
	'adminTenantSettings.deleteCapacityOverride': microsoftfabricSchemaEntry(
		'adminTenantSettings.deleteCapacityOverride',
	),
	'adminTenantSettings.list': microsoftfabricSchemaEntry(
		'adminTenantSettings.list',
	),
	'adminTenantSettings.listCapacitiesOverrides': microsoftfabricSchemaEntry(
		'adminTenantSettings.listCapacitiesOverrides',
	),
	'adminTenantSettings.listCapacityOverridesByCapacityId':
		microsoftfabricSchemaEntry(
			'adminTenantSettings.listCapacityOverridesByCapacityId',
		),
	'adminTenantSettings.listDomainsOverrides': microsoftfabricSchemaEntry(
		'adminTenantSettings.listDomainsOverrides',
	),
	'adminTenantSettings.listWorkspacesOverrides': microsoftfabricSchemaEntry(
		'adminTenantSettings.listWorkspacesOverrides',
	),
	'adminTenantSettings.update': microsoftfabricSchemaEntry(
		'adminTenantSettings.update',
	),
	'adminTenantSettings.updateCapacityOverride': microsoftfabricSchemaEntry(
		'adminTenantSettings.updateCapacityOverride',
	),
	'adminUsers.listAccessEntities': microsoftfabricSchemaEntry(
		'adminUsers.listAccessEntities',
	),
	'adminWorkloads.createAssignment': microsoftfabricSchemaEntry(
		'adminWorkloads.createAssignment',
	),
	'adminWorkloads.deleteAssignment': microsoftfabricSchemaEntry(
		'adminWorkloads.deleteAssignment',
	),
	'adminWorkloads.list': microsoftfabricSchemaEntry('adminWorkloads.list'),
	'adminWorkloads.listAssignments': microsoftfabricSchemaEntry(
		'adminWorkloads.listAssignments',
	),
	'adminWorkspaces.get': microsoftfabricSchemaEntry('adminWorkspaces.get'),
	'adminWorkspaces.grantAdminTemporaryAccess': microsoftfabricSchemaEntry(
		'adminWorkspaces.grantAdminTemporaryAccess',
	),
	'adminWorkspaces.list': microsoftfabricSchemaEntry('adminWorkspaces.list'),
	'adminWorkspaces.listAccessDetails': microsoftfabricSchemaEntry(
		'adminWorkspaces.listAccessDetails',
	),
	'adminWorkspaces.listGitConnections': microsoftfabricSchemaEntry(
		'adminWorkspaces.listGitConnections',
	),
	'adminWorkspaces.listNetworkingCommunicationPolicies':
		microsoftfabricSchemaEntry(
			'adminWorkspaces.listNetworkingCommunicationPolicies',
		),
	'adminWorkspaces.removeAdminTemporaryAccess': microsoftfabricSchemaEntry(
		'adminWorkspaces.removeAdminTemporaryAccess',
	),
	'adminWorkspaces.restore': microsoftfabricSchemaEntry(
		'adminWorkspaces.restore',
	),
	'anomalyDetectors.create': microsoftfabricSchemaEntry(
		'anomalyDetectors.create',
	),
	'anomalyDetectors.delete': microsoftfabricSchemaEntry(
		'anomalyDetectors.delete',
	),
	'anomalyDetectors.get': microsoftfabricSchemaEntry('anomalyDetectors.get'),
	'anomalyDetectors.getDefinition': microsoftfabricSchemaEntry(
		'anomalyDetectors.getDefinition',
	),
	'anomalyDetectors.list': microsoftfabricSchemaEntry('anomalyDetectors.list'),
	'anomalyDetectors.update': microsoftfabricSchemaEntry(
		'anomalyDetectors.update',
	),
	'anomalyDetectors.updateDefinition': microsoftfabricSchemaEntry(
		'anomalyDetectors.updateDefinition',
	),
	'apacheAirflowJobs.create': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.create',
	),
	'apacheAirflowJobs.createAirflowPoolTemplate': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.createAirflowPoolTemplate',
	),
	'apacheAirflowJobs.createOrUpdateFile': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.createOrUpdateFile',
	),
	'apacheAirflowJobs.delete': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.delete',
	),
	'apacheAirflowJobs.deleteAirflowPoolTemplate': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.deleteAirflowPoolTemplate',
	),
	'apacheAirflowJobs.deleteFile': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.deleteFile',
	),
	'apacheAirflowJobs.deployRequirements': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.deployRequirements',
	),
	'apacheAirflowJobs.get': microsoftfabricSchemaEntry('apacheAirflowJobs.get'),
	'apacheAirflowJobs.getAirflowPoolTemplate': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.getAirflowPoolTemplate',
	),
	'apacheAirflowJobs.getAirflowWorkspaceSettings': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.getAirflowWorkspaceSettings',
	),
	'apacheAirflowJobs.getCompute': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.getCompute',
	),
	'apacheAirflowJobs.getDefinition': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.getDefinition',
	),
	'apacheAirflowJobs.getEnvironment': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.getEnvironment',
	),
	'apacheAirflowJobs.getFile': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.getFile',
	),
	'apacheAirflowJobs.getSettings': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.getSettings',
	),
	'apacheAirflowJobs.list': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.list',
	),
	'apacheAirflowJobs.listAirflowPoolTemplates': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.listAirflowPoolTemplates',
	),
	'apacheAirflowJobs.listFiles': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.listFiles',
	),
	'apacheAirflowJobs.listLibraries': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.listLibraries',
	),
	'apacheAirflowJobs.startEnvironment': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.startEnvironment',
	),
	'apacheAirflowJobs.stopEnvironment': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.stopEnvironment',
	),
	'apacheAirflowJobs.update': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.update',
	),
	'apacheAirflowJobs.updateAirflowWorkspaceSettings':
		microsoftfabricSchemaEntry(
			'apacheAirflowJobs.updateAirflowWorkspaceSettings',
		),
	'apacheAirflowJobs.updateCompute': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.updateCompute',
	),
	'apacheAirflowJobs.updateDefinition': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.updateDefinition',
	),
	'apacheAirflowJobs.updateSettings': microsoftfabricSchemaEntry(
		'apacheAirflowJobs.updateSettings',
	),
	'appBackends.create': microsoftfabricSchemaEntry('appBackends.create'),
	'appBackends.delete': microsoftfabricSchemaEntry('appBackends.delete'),
	'appBackends.get': microsoftfabricSchemaEntry('appBackends.get'),
	'appBackends.list': microsoftfabricSchemaEntry('appBackends.list'),
	'appBackends.update': microsoftfabricSchemaEntry('appBackends.update'),
	'azureDatabricksStorages.create': microsoftfabricSchemaEntry(
		'azureDatabricksStorages.create',
	),
	'azureDatabricksStorages.delete': microsoftfabricSchemaEntry(
		'azureDatabricksStorages.delete',
	),
	'azureDatabricksStorages.get': microsoftfabricSchemaEntry(
		'azureDatabricksStorages.get',
	),
	'azureDatabricksStorages.getDefinition': microsoftfabricSchemaEntry(
		'azureDatabricksStorages.getDefinition',
	),
	'azureDatabricksStorages.list': microsoftfabricSchemaEntry(
		'azureDatabricksStorages.list',
	),
	'azureDatabricksStorages.update': microsoftfabricSchemaEntry(
		'azureDatabricksStorages.update',
	),
	'azureDatabricksStorages.updateDefinition': microsoftfabricSchemaEntry(
		'azureDatabricksStorages.updateDefinition',
	),
	'capacities.get': microsoftfabricSchemaEntry('capacities.get'),
	'capacities.getOverageConfiguration': microsoftfabricSchemaEntry(
		'capacities.getOverageConfiguration',
	),
	'capacities.list': microsoftfabricSchemaEntry('capacities.list'),
	'capacities.updateOverageConfiguration': microsoftfabricSchemaEntry(
		'capacities.updateOverageConfiguration',
	),
	'catalog.search': microsoftfabricSchemaEntry('catalog.search'),
	'connections.addRoleAssignment': microsoftfabricSchemaEntry(
		'connections.addRoleAssignment',
	),
	'connections.create': microsoftfabricSchemaEntry('connections.create'),
	'connections.delete': microsoftfabricSchemaEntry('connections.delete'),
	'connections.deleteRoleAssignment': microsoftfabricSchemaEntry(
		'connections.deleteRoleAssignment',
	),
	'connections.get': microsoftfabricSchemaEntry('connections.get'),
	'connections.getRoleAssignment': microsoftfabricSchemaEntry(
		'connections.getRoleAssignment',
	),
	'connections.list': microsoftfabricSchemaEntry('connections.list'),
	'connections.listRoleAssignments': microsoftfabricSchemaEntry(
		'connections.listRoleAssignments',
	),
	'connections.listSupportedTypes': microsoftfabricSchemaEntry(
		'connections.listSupportedTypes',
	),
	'connections.test': microsoftfabricSchemaEntry('connections.test'),
	'connections.update': microsoftfabricSchemaEntry('connections.update'),
	'connections.updateRoleAssignment': microsoftfabricSchemaEntry(
		'connections.updateRoleAssignment',
	),
	'copyJobs.create': microsoftfabricSchemaEntry('copyJobs.create'),
	'copyJobs.delete': microsoftfabricSchemaEntry('copyJobs.delete'),
	'copyJobs.deleteExecuteSchedule': microsoftfabricSchemaEntry(
		'copyJobs.deleteExecuteSchedule',
	),
	'copyJobs.get': microsoftfabricSchemaEntry('copyJobs.get'),
	'copyJobs.getDefinition': microsoftfabricSchemaEntry(
		'copyJobs.getDefinition',
	),
	'copyJobs.getExecuteJobInstance': microsoftfabricSchemaEntry(
		'copyJobs.getExecuteJobInstance',
	),
	'copyJobs.getExecuteSchedule': microsoftfabricSchemaEntry(
		'copyJobs.getExecuteSchedule',
	),
	'copyJobs.list': microsoftfabricSchemaEntry('copyJobs.list'),
	'copyJobs.listExecuteJobInstances': microsoftfabricSchemaEntry(
		'copyJobs.listExecuteJobInstances',
	),
	'copyJobs.listExecuteSchedules': microsoftfabricSchemaEntry(
		'copyJobs.listExecuteSchedules',
	),
	'copyJobs.reset': microsoftfabricSchemaEntry('copyJobs.reset'),
	'copyJobs.runOnDemandExecute': microsoftfabricSchemaEntry(
		'copyJobs.runOnDemandExecute',
	),
	'copyJobs.scheduleExecute': microsoftfabricSchemaEntry(
		'copyJobs.scheduleExecute',
	),
	'copyJobs.update': microsoftfabricSchemaEntry('copyJobs.update'),
	'copyJobs.updateDefinition': microsoftfabricSchemaEntry(
		'copyJobs.updateDefinition',
	),
	'copyJobs.updateExecuteSchedule': microsoftfabricSchemaEntry(
		'copyJobs.updateExecuteSchedule',
	),
	'cosmosDbDatabases.create': microsoftfabricSchemaEntry(
		'cosmosDbDatabases.create',
	),
	'cosmosDbDatabases.delete': microsoftfabricSchemaEntry(
		'cosmosDbDatabases.delete',
	),
	'cosmosDbDatabases.get': microsoftfabricSchemaEntry('cosmosDbDatabases.get'),
	'cosmosDbDatabases.getDefinition': microsoftfabricSchemaEntry(
		'cosmosDbDatabases.getDefinition',
	),
	'cosmosDbDatabases.list': microsoftfabricSchemaEntry(
		'cosmosDbDatabases.list',
	),
	'cosmosDbDatabases.update': microsoftfabricSchemaEntry(
		'cosmosDbDatabases.update',
	),
	'cosmosDbDatabases.updateDefinition': microsoftfabricSchemaEntry(
		'cosmosDbDatabases.updateDefinition',
	),
	'customStreamConnectors.create': microsoftfabricSchemaEntry(
		'customStreamConnectors.create',
	),
	'customStreamConnectors.delete': microsoftfabricSchemaEntry(
		'customStreamConnectors.delete',
	),
	'customStreamConnectors.get': microsoftfabricSchemaEntry(
		'customStreamConnectors.get',
	),
	'customStreamConnectors.getDefinition': microsoftfabricSchemaEntry(
		'customStreamConnectors.getDefinition',
	),
	'customStreamConnectors.list': microsoftfabricSchemaEntry(
		'customStreamConnectors.list',
	),
	'customStreamConnectors.update': microsoftfabricSchemaEntry(
		'customStreamConnectors.update',
	),
	'customStreamConnectors.updateDefinition': microsoftfabricSchemaEntry(
		'customStreamConnectors.updateDefinition',
	),
	'dashboards.list': microsoftfabricSchemaEntry('dashboards.list'),
	'dataAccessRoles.createOrUpdate': microsoftfabricSchemaEntry(
		'dataAccessRoles.createOrUpdate',
	),
	'dataAccessRoles.createOrUpdateSingle': microsoftfabricSchemaEntry(
		'dataAccessRoles.createOrUpdateSingle',
	),
	'dataAccessRoles.delete': microsoftfabricSchemaEntry(
		'dataAccessRoles.delete',
	),
	'dataAccessRoles.get': microsoftfabricSchemaEntry('dataAccessRoles.get'),
	'dataAccessRoles.list': microsoftfabricSchemaEntry('dataAccessRoles.list'),
	'dataAccessRoles.listPrincipalAccess': microsoftfabricSchemaEntry(
		'dataAccessRoles.listPrincipalAccess',
	),
	'dataAgents.create': microsoftfabricSchemaEntry('dataAgents.create'),
	'dataAgents.createStagingDatasource': microsoftfabricSchemaEntry(
		'dataAgents.createStagingDatasource',
	),
	'dataAgents.createStagingDatasourceFewshot': microsoftfabricSchemaEntry(
		'dataAgents.createStagingDatasourceFewshot',
	),
	'dataAgents.delete': microsoftfabricSchemaEntry('dataAgents.delete'),
	'dataAgents.deleteAllStagingDatasourceFewshots': microsoftfabricSchemaEntry(
		'dataAgents.deleteAllStagingDatasourceFewshots',
	),
	'dataAgents.deleteStagingDatasource': microsoftfabricSchemaEntry(
		'dataAgents.deleteStagingDatasource',
	),
	'dataAgents.deleteStagingDatasourceElement': microsoftfabricSchemaEntry(
		'dataAgents.deleteStagingDatasourceElement',
	),
	'dataAgents.deleteStagingDatasourceFewshot': microsoftfabricSchemaEntry(
		'dataAgents.deleteStagingDatasourceFewshot',
	),
	'dataAgents.deleteStagingDatasourceTopic': microsoftfabricSchemaEntry(
		'dataAgents.deleteStagingDatasourceTopic',
	),
	'dataAgents.downloadFeedbackAttachments': microsoftfabricSchemaEntry(
		'dataAgents.downloadFeedbackAttachments',
	),
	'dataAgents.downloadPublishedDatasourceTopic': microsoftfabricSchemaEntry(
		'dataAgents.downloadPublishedDatasourceTopic',
	),
	'dataAgents.downloadStagingDatasourceTopic': microsoftfabricSchemaEntry(
		'dataAgents.downloadStagingDatasourceTopic',
	),
	'dataAgents.formatStagingDatasourceTopic': microsoftfabricSchemaEntry(
		'dataAgents.formatStagingDatasourceTopic',
	),
	'dataAgents.get': microsoftfabricSchemaEntry('dataAgents.get'),
	'dataAgents.getDefinition': microsoftfabricSchemaEntry(
		'dataAgents.getDefinition',
	),
	'dataAgents.getFeedback': microsoftfabricSchemaEntry(
		'dataAgents.getFeedback',
	),
	'dataAgents.getPublishedDatasource': microsoftfabricSchemaEntry(
		'dataAgents.getPublishedDatasource',
	),
	'dataAgents.getPublishedDatasourceFewshot': microsoftfabricSchemaEntry(
		'dataAgents.getPublishedDatasourceFewshot',
	),
	'dataAgents.getPublishedSettings': microsoftfabricSchemaEntry(
		'dataAgents.getPublishedSettings',
	),
	'dataAgents.getStagingDatasource': microsoftfabricSchemaEntry(
		'dataAgents.getStagingDatasource',
	),
	'dataAgents.getStagingDatasourceFewshot': microsoftfabricSchemaEntry(
		'dataAgents.getStagingDatasourceFewshot',
	),
	'dataAgents.getStagingSettings': microsoftfabricSchemaEntry(
		'dataAgents.getStagingSettings',
	),
	'dataAgents.list': microsoftfabricSchemaEntry('dataAgents.list'),
	'dataAgents.listPublishedDatasourceElements': microsoftfabricSchemaEntry(
		'dataAgents.listPublishedDatasourceElements',
	),
	'dataAgents.listPublishedDatasourceFewshots': microsoftfabricSchemaEntry(
		'dataAgents.listPublishedDatasourceFewshots',
	),
	'dataAgents.listPublishedDatasourceTopics': microsoftfabricSchemaEntry(
		'dataAgents.listPublishedDatasourceTopics',
	),
	'dataAgents.listPublishedDatasources': microsoftfabricSchemaEntry(
		'dataAgents.listPublishedDatasources',
	),
	'dataAgents.listStagingDatasourceElements': microsoftfabricSchemaEntry(
		'dataAgents.listStagingDatasourceElements',
	),
	'dataAgents.listStagingDatasourceFewshots': microsoftfabricSchemaEntry(
		'dataAgents.listStagingDatasourceFewshots',
	),
	'dataAgents.listStagingDatasourceTopics': microsoftfabricSchemaEntry(
		'dataAgents.listStagingDatasourceTopics',
	),
	'dataAgents.listStagingDatasources': microsoftfabricSchemaEntry(
		'dataAgents.listStagingDatasources',
	),
	'dataAgents.publish': microsoftfabricSchemaEntry('dataAgents.publish'),
	'dataAgents.resetStaging': microsoftfabricSchemaEntry(
		'dataAgents.resetStaging',
	),
	'dataAgents.searchFeedback': microsoftfabricSchemaEntry(
		'dataAgents.searchFeedback',
	),
	'dataAgents.update': microsoftfabricSchemaEntry('dataAgents.update'),
	'dataAgents.updateDefinition': microsoftfabricSchemaEntry(
		'dataAgents.updateDefinition',
	),
	'dataAgents.updateStagingDatasource': microsoftfabricSchemaEntry(
		'dataAgents.updateStagingDatasource',
	),
	'dataAgents.updateStagingDatasourceElement': microsoftfabricSchemaEntry(
		'dataAgents.updateStagingDatasourceElement',
	),
	'dataAgents.updateStagingDatasourceFewshot': microsoftfabricSchemaEntry(
		'dataAgents.updateStagingDatasourceFewshot',
	),
	'dataAgents.updateStagingSettings': microsoftfabricSchemaEntry(
		'dataAgents.updateStagingSettings',
	),
	'dataAgents.uploadStagingDatasourceTopic': microsoftfabricSchemaEntry(
		'dataAgents.uploadStagingDatasourceTopic',
	),
	'dataBuildToolJobs.create': microsoftfabricSchemaEntry(
		'dataBuildToolJobs.create',
	),
	'dataBuildToolJobs.delete': microsoftfabricSchemaEntry(
		'dataBuildToolJobs.delete',
	),
	'dataBuildToolJobs.get': microsoftfabricSchemaEntry('dataBuildToolJobs.get'),
	'dataBuildToolJobs.getDefinition': microsoftfabricSchemaEntry(
		'dataBuildToolJobs.getDefinition',
	),
	'dataBuildToolJobs.list': microsoftfabricSchemaEntry(
		'dataBuildToolJobs.list',
	),
	'dataBuildToolJobs.runOnDemandExecute': microsoftfabricSchemaEntry(
		'dataBuildToolJobs.runOnDemandExecute',
	),
	'dataBuildToolJobs.schedule': microsoftfabricSchemaEntry(
		'dataBuildToolJobs.schedule',
	),
	'dataBuildToolJobs.update': microsoftfabricSchemaEntry(
		'dataBuildToolJobs.update',
	),
	'dataBuildToolJobs.updateDefinition': microsoftfabricSchemaEntry(
		'dataBuildToolJobs.updateDefinition',
	),
	'dataPipelines.create': microsoftfabricSchemaEntry('dataPipelines.create'),
	'dataPipelines.delete': microsoftfabricSchemaEntry('dataPipelines.delete'),
	'dataPipelines.deleteExecuteSchedule': microsoftfabricSchemaEntry(
		'dataPipelines.deleteExecuteSchedule',
	),
	'dataPipelines.get': microsoftfabricSchemaEntry('dataPipelines.get'),
	'dataPipelines.getDefinition': microsoftfabricSchemaEntry(
		'dataPipelines.getDefinition',
	),
	'dataPipelines.getExecuteJobInstance': microsoftfabricSchemaEntry(
		'dataPipelines.getExecuteJobInstance',
	),
	'dataPipelines.getExecuteSchedule': microsoftfabricSchemaEntry(
		'dataPipelines.getExecuteSchedule',
	),
	'dataPipelines.list': microsoftfabricSchemaEntry('dataPipelines.list'),
	'dataPipelines.listExecuteJobInstances': microsoftfabricSchemaEntry(
		'dataPipelines.listExecuteJobInstances',
	),
	'dataPipelines.listExecuteSchedules': microsoftfabricSchemaEntry(
		'dataPipelines.listExecuteSchedules',
	),
	'dataPipelines.runOnDemandExecute': microsoftfabricSchemaEntry(
		'dataPipelines.runOnDemandExecute',
	),
	'dataPipelines.scheduleExecute': microsoftfabricSchemaEntry(
		'dataPipelines.scheduleExecute',
	),
	'dataPipelines.update': microsoftfabricSchemaEntry('dataPipelines.update'),
	'dataPipelines.updateDefinition': microsoftfabricSchemaEntry(
		'dataPipelines.updateDefinition',
	),
	'dataPipelines.updateExecuteSchedule': microsoftfabricSchemaEntry(
		'dataPipelines.updateExecuteSchedule',
	),
	'dataflows.create': microsoftfabricSchemaEntry('dataflows.create'),
	'dataflows.delete': microsoftfabricSchemaEntry('dataflows.delete'),
	'dataflows.discoverParameters': microsoftfabricSchemaEntry(
		'dataflows.discoverParameters',
	),
	'dataflows.executeQuery': microsoftfabricSchemaEntry(
		'dataflows.executeQuery',
	),
	'dataflows.get': microsoftfabricSchemaEntry('dataflows.get'),
	'dataflows.getDefinition': microsoftfabricSchemaEntry(
		'dataflows.getDefinition',
	),
	'dataflows.list': microsoftfabricSchemaEntry('dataflows.list'),
	'dataflows.listUpgradeReadiness': microsoftfabricSchemaEntry(
		'dataflows.listUpgradeReadiness',
	),
	'dataflows.runOnDemandApplyChanges': microsoftfabricSchemaEntry(
		'dataflows.runOnDemandApplyChanges',
	),
	'dataflows.runOnDemandExecute': microsoftfabricSchemaEntry(
		'dataflows.runOnDemandExecute',
	),
	'dataflows.scheduleApplyChanges': microsoftfabricSchemaEntry(
		'dataflows.scheduleApplyChanges',
	),
	'dataflows.scheduleExecute': microsoftfabricSchemaEntry(
		'dataflows.scheduleExecute',
	),
	'dataflows.update': microsoftfabricSchemaEntry('dataflows.update'),
	'dataflows.updateDefinition': microsoftfabricSchemaEntry(
		'dataflows.updateDefinition',
	),
	'dataflows.upgrade': microsoftfabricSchemaEntry('dataflows.upgrade'),
	'datamarts.list': microsoftfabricSchemaEntry('datamarts.list'),
	'deploymentPipelines.addRoleAssignment': microsoftfabricSchemaEntry(
		'deploymentPipelines.addRoleAssignment',
	),
	'deploymentPipelines.assignWorkspaceToStage': microsoftfabricSchemaEntry(
		'deploymentPipelines.assignWorkspaceToStage',
	),
	'deploymentPipelines.create': microsoftfabricSchemaEntry(
		'deploymentPipelines.create',
	),
	'deploymentPipelines.delete': microsoftfabricSchemaEntry(
		'deploymentPipelines.delete',
	),
	'deploymentPipelines.deleteRoleAssignment': microsoftfabricSchemaEntry(
		'deploymentPipelines.deleteRoleAssignment',
	),
	'deploymentPipelines.deployStageContent': microsoftfabricSchemaEntry(
		'deploymentPipelines.deployStageContent',
	),
	'deploymentPipelines.get': microsoftfabricSchemaEntry(
		'deploymentPipelines.get',
	),
	'deploymentPipelines.getOperation': microsoftfabricSchemaEntry(
		'deploymentPipelines.getOperation',
	),
	'deploymentPipelines.getStage': microsoftfabricSchemaEntry(
		'deploymentPipelines.getStage',
	),
	'deploymentPipelines.list': microsoftfabricSchemaEntry(
		'deploymentPipelines.list',
	),
	'deploymentPipelines.listOperations': microsoftfabricSchemaEntry(
		'deploymentPipelines.listOperations',
	),
	'deploymentPipelines.listRoleAssignments': microsoftfabricSchemaEntry(
		'deploymentPipelines.listRoleAssignments',
	),
	'deploymentPipelines.listStageItems': microsoftfabricSchemaEntry(
		'deploymentPipelines.listStageItems',
	),
	'deploymentPipelines.listStages': microsoftfabricSchemaEntry(
		'deploymentPipelines.listStages',
	),
	'deploymentPipelines.unassignWorkspaceFromStage': microsoftfabricSchemaEntry(
		'deploymentPipelines.unassignWorkspaceFromStage',
	),
	'deploymentPipelines.update': microsoftfabricSchemaEntry(
		'deploymentPipelines.update',
	),
	'deploymentPipelines.updateStage': microsoftfabricSchemaEntry(
		'deploymentPipelines.updateStage',
	),
	'deploymentPlans.create': microsoftfabricSchemaEntry(
		'deploymentPlans.create',
	),
	'deploymentPlans.delete': microsoftfabricSchemaEntry(
		'deploymentPlans.delete',
	),
	'deploymentPlans.get': microsoftfabricSchemaEntry('deploymentPlans.get'),
	'deploymentPlans.getDefinition': microsoftfabricSchemaEntry(
		'deploymentPlans.getDefinition',
	),
	'deploymentPlans.list': microsoftfabricSchemaEntry('deploymentPlans.list'),
	'deploymentPlans.update': microsoftfabricSchemaEntry(
		'deploymentPlans.update',
	),
	'deploymentPlans.updateDefinition': microsoftfabricSchemaEntry(
		'deploymentPlans.updateDefinition',
	),
	'digitalTwinBuilderFlows.create': microsoftfabricSchemaEntry(
		'digitalTwinBuilderFlows.create',
	),
	'digitalTwinBuilderFlows.delete': microsoftfabricSchemaEntry(
		'digitalTwinBuilderFlows.delete',
	),
	'digitalTwinBuilderFlows.get': microsoftfabricSchemaEntry(
		'digitalTwinBuilderFlows.get',
	),
	'digitalTwinBuilderFlows.getDefinition': microsoftfabricSchemaEntry(
		'digitalTwinBuilderFlows.getDefinition',
	),
	'digitalTwinBuilderFlows.list': microsoftfabricSchemaEntry(
		'digitalTwinBuilderFlows.list',
	),
	'digitalTwinBuilderFlows.update': microsoftfabricSchemaEntry(
		'digitalTwinBuilderFlows.update',
	),
	'digitalTwinBuilderFlows.updateDefinition': microsoftfabricSchemaEntry(
		'digitalTwinBuilderFlows.updateDefinition',
	),
	'digitalTwinBuilders.create': microsoftfabricSchemaEntry(
		'digitalTwinBuilders.create',
	),
	'digitalTwinBuilders.delete': microsoftfabricSchemaEntry(
		'digitalTwinBuilders.delete',
	),
	'digitalTwinBuilders.get': microsoftfabricSchemaEntry(
		'digitalTwinBuilders.get',
	),
	'digitalTwinBuilders.getDefinition': microsoftfabricSchemaEntry(
		'digitalTwinBuilders.getDefinition',
	),
	'digitalTwinBuilders.list': microsoftfabricSchemaEntry(
		'digitalTwinBuilders.list',
	),
	'digitalTwinBuilders.update': microsoftfabricSchemaEntry(
		'digitalTwinBuilders.update',
	),
	'digitalTwinBuilders.updateDefinition': microsoftfabricSchemaEntry(
		'digitalTwinBuilders.updateDefinition',
	),
	'domains.get': microsoftfabricSchemaEntry('domains.get'),
	'domains.list': microsoftfabricSchemaEntry('domains.list'),
	'environments.cancelPublish': microsoftfabricSchemaEntry(
		'environments.cancelPublish',
	),
	'environments.create': microsoftfabricSchemaEntry('environments.create'),
	'environments.createCustomLivePoolSchedule': microsoftfabricSchemaEntry(
		'environments.createCustomLivePoolSchedule',
	),
	'environments.delete': microsoftfabricSchemaEntry('environments.delete'),
	'environments.deleteCustomLivePoolSchedule': microsoftfabricSchemaEntry(
		'environments.deleteCustomLivePoolSchedule',
	),
	'environments.deleteStagingCustomLibrary': microsoftfabricSchemaEntry(
		'environments.deleteStagingCustomLibrary',
	),
	'environments.exportPublishedExternalLibraries': microsoftfabricSchemaEntry(
		'environments.exportPublishedExternalLibraries',
	),
	'environments.exportStagingExternalLibraries': microsoftfabricSchemaEntry(
		'environments.exportStagingExternalLibraries',
	),
	'environments.get': microsoftfabricSchemaEntry('environments.get'),
	'environments.getCustomLivePoolSchedule': microsoftfabricSchemaEntry(
		'environments.getCustomLivePoolSchedule',
	),
	'environments.getDefinition': microsoftfabricSchemaEntry(
		'environments.getDefinition',
	),
	'environments.getPoolActivation': microsoftfabricSchemaEntry(
		'environments.getPoolActivation',
	),
	'environments.getPublishedSparkCompute': microsoftfabricSchemaEntry(
		'environments.getPublishedSparkCompute',
	),
	'environments.getStagingPublishLog': microsoftfabricSchemaEntry(
		'environments.getStagingPublishLog',
	),
	'environments.getStagingSparkCompute': microsoftfabricSchemaEntry(
		'environments.getStagingSparkCompute',
	),
	'environments.importStagingExternalLibraries': microsoftfabricSchemaEntry(
		'environments.importStagingExternalLibraries',
	),
	'environments.list': microsoftfabricSchemaEntry('environments.list'),
	'environments.listCustomLivePoolSchedules': microsoftfabricSchemaEntry(
		'environments.listCustomLivePoolSchedules',
	),
	'environments.listPoolActivations': microsoftfabricSchemaEntry(
		'environments.listPoolActivations',
	),
	'environments.listPublishedLibraries': microsoftfabricSchemaEntry(
		'environments.listPublishedLibraries',
	),
	'environments.listStagingLibraries': microsoftfabricSchemaEntry(
		'environments.listStagingLibraries',
	),
	'environments.publish': microsoftfabricSchemaEntry('environments.publish'),
	'environments.removeStagingExternalLibrary': microsoftfabricSchemaEntry(
		'environments.removeStagingExternalLibrary',
	),
	'environments.runOnDemandCustomLivePool': microsoftfabricSchemaEntry(
		'environments.runOnDemandCustomLivePool',
	),
	'environments.update': microsoftfabricSchemaEntry('environments.update'),
	'environments.updateCustomLivePoolSchedule': microsoftfabricSchemaEntry(
		'environments.updateCustomLivePoolSchedule',
	),
	'environments.updateDefinition': microsoftfabricSchemaEntry(
		'environments.updateDefinition',
	),
	'environments.updateStagingSparkCompute': microsoftfabricSchemaEntry(
		'environments.updateStagingSparkCompute',
	),
	'environments.uploadStagingCustomLibrary': microsoftfabricSchemaEntry(
		'environments.uploadStagingCustomLibrary',
	),
	'eventSchemaSets.create': microsoftfabricSchemaEntry(
		'eventSchemaSets.create',
	),
	'eventSchemaSets.delete': microsoftfabricSchemaEntry(
		'eventSchemaSets.delete',
	),
	'eventSchemaSets.get': microsoftfabricSchemaEntry('eventSchemaSets.get'),
	'eventSchemaSets.getDefinition': microsoftfabricSchemaEntry(
		'eventSchemaSets.getDefinition',
	),
	'eventSchemaSets.list': microsoftfabricSchemaEntry('eventSchemaSets.list'),
	'eventSchemaSets.update': microsoftfabricSchemaEntry(
		'eventSchemaSets.update',
	),
	'eventSchemaSets.updateDefinition': microsoftfabricSchemaEntry(
		'eventSchemaSets.updateDefinition',
	),
	'eventhouses.create': microsoftfabricSchemaEntry('eventhouses.create'),
	'eventhouses.delete': microsoftfabricSchemaEntry('eventhouses.delete'),
	'eventhouses.get': microsoftfabricSchemaEntry('eventhouses.get'),
	'eventhouses.getDefinition': microsoftfabricSchemaEntry(
		'eventhouses.getDefinition',
	),
	'eventhouses.list': microsoftfabricSchemaEntry('eventhouses.list'),
	'eventhouses.update': microsoftfabricSchemaEntry('eventhouses.update'),
	'eventhouses.updateDefinition': microsoftfabricSchemaEntry(
		'eventhouses.updateDefinition',
	),
	'eventstreams.create': microsoftfabricSchemaEntry('eventstreams.create'),
	'eventstreams.delete': microsoftfabricSchemaEntry('eventstreams.delete'),
	'eventstreams.get': microsoftfabricSchemaEntry('eventstreams.get'),
	'eventstreams.getDefinition': microsoftfabricSchemaEntry(
		'eventstreams.getDefinition',
	),
	'eventstreams.getTopology': microsoftfabricSchemaEntry(
		'eventstreams.getTopology',
	),
	'eventstreams.getTopologyDestination': microsoftfabricSchemaEntry(
		'eventstreams.getTopologyDestination',
	),
	'eventstreams.getTopologyDestinationConnection': microsoftfabricSchemaEntry(
		'eventstreams.getTopologyDestinationConnection',
	),
	'eventstreams.getTopologySource': microsoftfabricSchemaEntry(
		'eventstreams.getTopologySource',
	),
	'eventstreams.getTopologySourceConnection': microsoftfabricSchemaEntry(
		'eventstreams.getTopologySourceConnection',
	),
	'eventstreams.list': microsoftfabricSchemaEntry('eventstreams.list'),
	'eventstreams.pauseTopology': microsoftfabricSchemaEntry(
		'eventstreams.pauseTopology',
	),
	'eventstreams.pauseTopologyDestination': microsoftfabricSchemaEntry(
		'eventstreams.pauseTopologyDestination',
	),
	'eventstreams.pauseTopologySource': microsoftfabricSchemaEntry(
		'eventstreams.pauseTopologySource',
	),
	'eventstreams.resumeTopology': microsoftfabricSchemaEntry(
		'eventstreams.resumeTopology',
	),
	'eventstreams.resumeTopologyDestination': microsoftfabricSchemaEntry(
		'eventstreams.resumeTopologyDestination',
	),
	'eventstreams.resumeTopologySource': microsoftfabricSchemaEntry(
		'eventstreams.resumeTopologySource',
	),
	'eventstreams.update': microsoftfabricSchemaEntry('eventstreams.update'),
	'eventstreams.updateDefinition': microsoftfabricSchemaEntry(
		'eventstreams.updateDefinition',
	),
	'externalDataShareInvitations.accept': microsoftfabricSchemaEntry(
		'externalDataShareInvitations.accept',
	),
	'externalDataShareInvitations.get': microsoftfabricSchemaEntry(
		'externalDataShareInvitations.get',
	),
	'externalDataShares.create': microsoftfabricSchemaEntry(
		'externalDataShares.create',
	),
	'externalDataShares.delete': microsoftfabricSchemaEntry(
		'externalDataShares.delete',
	),
	'externalDataShares.get': microsoftfabricSchemaEntry(
		'externalDataShares.get',
	),
	'externalDataShares.list': microsoftfabricSchemaEntry(
		'externalDataShares.list',
	),
	'externalDataShares.revoke': microsoftfabricSchemaEntry(
		'externalDataShares.revoke',
	),
	'folders.create': microsoftfabricSchemaEntry('folders.create'),
	'folders.delete': microsoftfabricSchemaEntry('folders.delete'),
	'folders.get': microsoftfabricSchemaEntry('folders.get'),
	'folders.list': microsoftfabricSchemaEntry('folders.list'),
	'folders.move': microsoftfabricSchemaEntry('folders.move'),
	'folders.update': microsoftfabricSchemaEntry('folders.update'),
	'gateways.addRoleAssignment': microsoftfabricSchemaEntry(
		'gateways.addRoleAssignment',
	),
	'gateways.checkMemberStatus': microsoftfabricSchemaEntry(
		'gateways.checkMemberStatus',
	),
	'gateways.checkStatus': microsoftfabricSchemaEntry('gateways.checkStatus'),
	'gateways.create': microsoftfabricSchemaEntry('gateways.create'),
	'gateways.delete': microsoftfabricSchemaEntry('gateways.delete'),
	'gateways.deleteMember': microsoftfabricSchemaEntry('gateways.deleteMember'),
	'gateways.deleteRoleAssignment': microsoftfabricSchemaEntry(
		'gateways.deleteRoleAssignment',
	),
	'gateways.get': microsoftfabricSchemaEntry('gateways.get'),
	'gateways.getRoleAssignment': microsoftfabricSchemaEntry(
		'gateways.getRoleAssignment',
	),
	'gateways.list': microsoftfabricSchemaEntry('gateways.list'),
	'gateways.listMembers': microsoftfabricSchemaEntry('gateways.listMembers'),
	'gateways.listRoleAssignments': microsoftfabricSchemaEntry(
		'gateways.listRoleAssignments',
	),
	'gateways.restart': microsoftfabricSchemaEntry('gateways.restart'),
	'gateways.shutdown': microsoftfabricSchemaEntry('gateways.shutdown'),
	'gateways.update': microsoftfabricSchemaEntry('gateways.update'),
	'gateways.updateMember': microsoftfabricSchemaEntry('gateways.updateMember'),
	'gateways.updateRoleAssignment': microsoftfabricSchemaEntry(
		'gateways.updateRoleAssignment',
	),
	'git.commit': microsoftfabricSchemaEntry('git.commit'),
	'git.connect': microsoftfabricSchemaEntry('git.connect'),
	'git.createWorkspaceRelation': microsoftfabricSchemaEntry(
		'git.createWorkspaceRelation',
	),
	'git.deleteWorkspaceRelation': microsoftfabricSchemaEntry(
		'git.deleteWorkspaceRelation',
	),
	'git.disconnect': microsoftfabricSchemaEntry('git.disconnect'),
	'git.getConnection': microsoftfabricSchemaEntry('git.getConnection'),
	'git.getConnectionSettings': microsoftfabricSchemaEntry(
		'git.getConnectionSettings',
	),
	'git.getMyCredentials': microsoftfabricSchemaEntry('git.getMyCredentials'),
	'git.getStatus': microsoftfabricSchemaEntry('git.getStatus'),
	'git.initializeConnection': microsoftfabricSchemaEntry(
		'git.initializeConnection',
	),
	'git.listWorkspaceRelations': microsoftfabricSchemaEntry(
		'git.listWorkspaceRelations',
	),
	'git.updateConnectionSettings': microsoftfabricSchemaEntry(
		'git.updateConnectionSettings',
	),
	'git.updateFromRemote': microsoftfabricSchemaEntry('git.updateFromRemote'),
	'git.updateMyCredentials': microsoftfabricSchemaEntry(
		'git.updateMyCredentials',
	),
	'graphModels.create': microsoftfabricSchemaEntry('graphModels.create'),
	'graphModels.delete': microsoftfabricSchemaEntry('graphModels.delete'),
	'graphModels.executeQuery': microsoftfabricSchemaEntry(
		'graphModels.executeQuery',
	),
	'graphModels.get': microsoftfabricSchemaEntry('graphModels.get'),
	'graphModels.getDefinition': microsoftfabricSchemaEntry(
		'graphModels.getDefinition',
	),
	'graphModels.getQueryableGraphType': microsoftfabricSchemaEntry(
		'graphModels.getQueryableGraphType',
	),
	'graphModels.list': microsoftfabricSchemaEntry('graphModels.list'),
	'graphModels.runOnDemandRefreshGraph': microsoftfabricSchemaEntry(
		'graphModels.runOnDemandRefreshGraph',
	),
	'graphModels.update': microsoftfabricSchemaEntry('graphModels.update'),
	'graphModels.updateDefinition': microsoftfabricSchemaEntry(
		'graphModels.updateDefinition',
	),
	'graphQLApis.create': microsoftfabricSchemaEntry('graphQLApis.create'),
	'graphQLApis.delete': microsoftfabricSchemaEntry('graphQLApis.delete'),
	'graphQLApis.get': microsoftfabricSchemaEntry('graphQLApis.get'),
	'graphQLApis.getDefinition': microsoftfabricSchemaEntry(
		'graphQLApis.getDefinition',
	),
	'graphQLApis.list': microsoftfabricSchemaEntry('graphQLApis.list'),
	'graphQLApis.update': microsoftfabricSchemaEntry('graphQLApis.update'),
	'graphQLApis.updateDefinition': microsoftfabricSchemaEntry(
		'graphQLApis.updateDefinition',
	),
	'graphQuerySets.create': microsoftfabricSchemaEntry('graphQuerySets.create'),
	'graphQuerySets.delete': microsoftfabricSchemaEntry('graphQuerySets.delete'),
	'graphQuerySets.get': microsoftfabricSchemaEntry('graphQuerySets.get'),
	'graphQuerySets.getDefinition': microsoftfabricSchemaEntry(
		'graphQuerySets.getDefinition',
	),
	'graphQuerySets.list': microsoftfabricSchemaEntry('graphQuerySets.list'),
	'graphQuerySets.update': microsoftfabricSchemaEntry('graphQuerySets.update'),
	'graphQuerySets.updateDefinition': microsoftfabricSchemaEntry(
		'graphQuerySets.updateDefinition',
	),
	'items.assignIdentity': microsoftfabricSchemaEntry('items.assignIdentity'),
	'items.bulkExportDefinitions': microsoftfabricSchemaEntry(
		'items.bulkExportDefinitions',
	),
	'items.bulkImportDefinitions': microsoftfabricSchemaEntry(
		'items.bulkImportDefinitions',
	),
	'items.bulkMove': microsoftfabricSchemaEntry('items.bulkMove'),
	'items.create': microsoftfabricSchemaEntry('items.create'),
	'items.delete': microsoftfabricSchemaEntry('items.delete'),
	'items.get': microsoftfabricSchemaEntry('items.get'),
	'items.getDefinition': microsoftfabricSchemaEntry('items.getDefinition'),
	'items.getDownstreamRelations': microsoftfabricSchemaEntry(
		'items.getDownstreamRelations',
	),
	'items.getUpstreamRelations': microsoftfabricSchemaEntry(
		'items.getUpstreamRelations',
	),
	'items.list': microsoftfabricSchemaEntry('items.list'),
	'items.listConnections': microsoftfabricSchemaEntry('items.listConnections'),
	'items.move': microsoftfabricSchemaEntry('items.move'),
	'items.update': microsoftfabricSchemaEntry('items.update'),
	'items.updateDefinition': microsoftfabricSchemaEntry(
		'items.updateDefinition',
	),
	'items.updateLogicalId': microsoftfabricSchemaEntry('items.updateLogicalId'),
	'jobs.cancelInstance': microsoftfabricSchemaEntry('jobs.cancelInstance'),
	'jobs.createSchedule': microsoftfabricSchemaEntry('jobs.createSchedule'),
	'jobs.deleteSchedule': microsoftfabricSchemaEntry('jobs.deleteSchedule'),
	'jobs.getInstance': microsoftfabricSchemaEntry('jobs.getInstance'),
	'jobs.getSchedule': microsoftfabricSchemaEntry('jobs.getSchedule'),
	'jobs.listInstances': microsoftfabricSchemaEntry('jobs.listInstances'),
	'jobs.listSchedules': microsoftfabricSchemaEntry('jobs.listSchedules'),
	'jobs.run': microsoftfabricSchemaEntry('jobs.run'),
	'jobs.updateSchedule': microsoftfabricSchemaEntry('jobs.updateSchedule'),
	'kqlDashboards.create': microsoftfabricSchemaEntry('kqlDashboards.create'),
	'kqlDashboards.delete': microsoftfabricSchemaEntry('kqlDashboards.delete'),
	'kqlDashboards.get': microsoftfabricSchemaEntry('kqlDashboards.get'),
	'kqlDashboards.getDefinition': microsoftfabricSchemaEntry(
		'kqlDashboards.getDefinition',
	),
	'kqlDashboards.list': microsoftfabricSchemaEntry('kqlDashboards.list'),
	'kqlDashboards.update': microsoftfabricSchemaEntry('kqlDashboards.update'),
	'kqlDashboards.updateDefinition': microsoftfabricSchemaEntry(
		'kqlDashboards.updateDefinition',
	),
	'kqlDatabases.create': microsoftfabricSchemaEntry('kqlDatabases.create'),
	'kqlDatabases.createShortcut': microsoftfabricSchemaEntry(
		'kqlDatabases.createShortcut',
	),
	'kqlDatabases.delete': microsoftfabricSchemaEntry('kqlDatabases.delete'),
	'kqlDatabases.deleteShortcut': microsoftfabricSchemaEntry(
		'kqlDatabases.deleteShortcut',
	),
	'kqlDatabases.get': microsoftfabricSchemaEntry('kqlDatabases.get'),
	'kqlDatabases.getDefinition': microsoftfabricSchemaEntry(
		'kqlDatabases.getDefinition',
	),
	'kqlDatabases.getShortcut': microsoftfabricSchemaEntry(
		'kqlDatabases.getShortcut',
	),
	'kqlDatabases.list': microsoftfabricSchemaEntry('kqlDatabases.list'),
	'kqlDatabases.listShortcuts': microsoftfabricSchemaEntry(
		'kqlDatabases.listShortcuts',
	),
	'kqlDatabases.update': microsoftfabricSchemaEntry('kqlDatabases.update'),
	'kqlDatabases.updateDefinition': microsoftfabricSchemaEntry(
		'kqlDatabases.updateDefinition',
	),
	'kqlQuerysets.create': microsoftfabricSchemaEntry('kqlQuerysets.create'),
	'kqlQuerysets.delete': microsoftfabricSchemaEntry('kqlQuerysets.delete'),
	'kqlQuerysets.get': microsoftfabricSchemaEntry('kqlQuerysets.get'),
	'kqlQuerysets.getDefinition': microsoftfabricSchemaEntry(
		'kqlQuerysets.getDefinition',
	),
	'kqlQuerysets.list': microsoftfabricSchemaEntry('kqlQuerysets.list'),
	'kqlQuerysets.update': microsoftfabricSchemaEntry('kqlQuerysets.update'),
	'kqlQuerysets.updateDefinition': microsoftfabricSchemaEntry(
		'kqlQuerysets.updateDefinition',
	),
	'lakehouses.create': microsoftfabricSchemaEntry('lakehouses.create'),
	'lakehouses.createMlvExecutionDefinition': microsoftfabricSchemaEntry(
		'lakehouses.createMlvExecutionDefinition',
	),
	'lakehouses.createRefreshMaterializedLakeViewsSchedule':
		microsoftfabricSchemaEntry(
			'lakehouses.createRefreshMaterializedLakeViewsSchedule',
		),
	'lakehouses.delete': microsoftfabricSchemaEntry('lakehouses.delete'),
	'lakehouses.deleteMlvExecutionDefinition': microsoftfabricSchemaEntry(
		'lakehouses.deleteMlvExecutionDefinition',
	),
	'lakehouses.deleteRefreshMaterializedLakeViewsSchedule':
		microsoftfabricSchemaEntry(
			'lakehouses.deleteRefreshMaterializedLakeViewsSchedule',
		),
	'lakehouses.get': microsoftfabricSchemaEntry('lakehouses.get'),
	'lakehouses.getDefinition': microsoftfabricSchemaEntry(
		'lakehouses.getDefinition',
	),
	'lakehouses.getLivySession': microsoftfabricSchemaEntry(
		'lakehouses.getLivySession',
	),
	'lakehouses.getMlvExecutionDefinition': microsoftfabricSchemaEntry(
		'lakehouses.getMlvExecutionDefinition',
	),
	'lakehouses.list': microsoftfabricSchemaEntry('lakehouses.list'),
	'lakehouses.listLivySessions': microsoftfabricSchemaEntry(
		'lakehouses.listLivySessions',
	),
	'lakehouses.listMlvExecutionDefinitions': microsoftfabricSchemaEntry(
		'lakehouses.listMlvExecutionDefinitions',
	),
	'lakehouses.listSemanticViews': microsoftfabricSchemaEntry(
		'lakehouses.listSemanticViews',
	),
	'lakehouses.listTables': microsoftfabricSchemaEntry('lakehouses.listTables'),
	'lakehouses.loadSchemaTable': microsoftfabricSchemaEntry(
		'lakehouses.loadSchemaTable',
	),
	'lakehouses.loadTable': microsoftfabricSchemaEntry('lakehouses.loadTable'),
	'lakehouses.publishSemanticViews': microsoftfabricSchemaEntry(
		'lakehouses.publishSemanticViews',
	),
	'lakehouses.runOnDemandRefreshMaterializedLakeViews':
		microsoftfabricSchemaEntry(
			'lakehouses.runOnDemandRefreshMaterializedLakeViews',
		),
	'lakehouses.runOnDemandTableMaintenance': microsoftfabricSchemaEntry(
		'lakehouses.runOnDemandTableMaintenance',
	),
	'lakehouses.update': microsoftfabricSchemaEntry('lakehouses.update'),
	'lakehouses.updateDefinition': microsoftfabricSchemaEntry(
		'lakehouses.updateDefinition',
	),
	'lakehouses.updateMlvExecutionDefinition': microsoftfabricSchemaEntry(
		'lakehouses.updateMlvExecutionDefinition',
	),
	'lakehouses.updateRefreshMaterializedLakeViewsSchedule':
		microsoftfabricSchemaEntry(
			'lakehouses.updateRefreshMaterializedLakeViewsSchedule',
		),
	'managedPrivateEndpoints.create': microsoftfabricSchemaEntry(
		'managedPrivateEndpoints.create',
	),
	'managedPrivateEndpoints.delete': microsoftfabricSchemaEntry(
		'managedPrivateEndpoints.delete',
	),
	'managedPrivateEndpoints.get': microsoftfabricSchemaEntry(
		'managedPrivateEndpoints.get',
	),
	'managedPrivateEndpoints.list': microsoftfabricSchemaEntry(
		'managedPrivateEndpoints.list',
	),
	'maps.create': microsoftfabricSchemaEntry('maps.create'),
	'maps.delete': microsoftfabricSchemaEntry('maps.delete'),
	'maps.get': microsoftfabricSchemaEntry('maps.get'),
	'maps.getDefinition': microsoftfabricSchemaEntry('maps.getDefinition'),
	'maps.list': microsoftfabricSchemaEntry('maps.list'),
	'maps.update': microsoftfabricSchemaEntry('maps.update'),
	'maps.updateDefinition': microsoftfabricSchemaEntry('maps.updateDefinition'),
	'microsoftIq.amIInScope': microsoftfabricSchemaEntry(
		'microsoftIq.amIInScope',
	),
	'microsoftIq.retrieve': microsoftfabricSchemaEntry('microsoftIq.retrieve'),
	'mirroredAzureDatabricksCatalogs.create': microsoftfabricSchemaEntry(
		'mirroredAzureDatabricksCatalogs.create',
	),
	'mirroredAzureDatabricksCatalogs.delete': microsoftfabricSchemaEntry(
		'mirroredAzureDatabricksCatalogs.delete',
	),
	'mirroredAzureDatabricksCatalogs.discoverCatalogs':
		microsoftfabricSchemaEntry(
			'mirroredAzureDatabricksCatalogs.discoverCatalogs',
		),
	'mirroredAzureDatabricksCatalogs.discoverSchemas': microsoftfabricSchemaEntry(
		'mirroredAzureDatabricksCatalogs.discoverSchemas',
	),
	'mirroredAzureDatabricksCatalogs.discoverTables': microsoftfabricSchemaEntry(
		'mirroredAzureDatabricksCatalogs.discoverTables',
	),
	'mirroredAzureDatabricksCatalogs.get': microsoftfabricSchemaEntry(
		'mirroredAzureDatabricksCatalogs.get',
	),
	'mirroredAzureDatabricksCatalogs.getDefinition': microsoftfabricSchemaEntry(
		'mirroredAzureDatabricksCatalogs.getDefinition',
	),
	'mirroredAzureDatabricksCatalogs.list': microsoftfabricSchemaEntry(
		'mirroredAzureDatabricksCatalogs.list',
	),
	'mirroredAzureDatabricksCatalogs.refreshCatalogMetadata':
		microsoftfabricSchemaEntry(
			'mirroredAzureDatabricksCatalogs.refreshCatalogMetadata',
		),
	'mirroredAzureDatabricksCatalogs.update': microsoftfabricSchemaEntry(
		'mirroredAzureDatabricksCatalogs.update',
	),
	'mirroredAzureDatabricksCatalogs.updateDefinition':
		microsoftfabricSchemaEntry(
			'mirroredAzureDatabricksCatalogs.updateDefinition',
		),
	'mirroredCatalogs.create': microsoftfabricSchemaEntry(
		'mirroredCatalogs.create',
	),
	'mirroredCatalogs.delete': microsoftfabricSchemaEntry(
		'mirroredCatalogs.delete',
	),
	'mirroredCatalogs.get': microsoftfabricSchemaEntry('mirroredCatalogs.get'),
	'mirroredCatalogs.getDefinition': microsoftfabricSchemaEntry(
		'mirroredCatalogs.getDefinition',
	),
	'mirroredCatalogs.getMirroringStatus': microsoftfabricSchemaEntry(
		'mirroredCatalogs.getMirroringStatus',
	),
	'mirroredCatalogs.list': microsoftfabricSchemaEntry('mirroredCatalogs.list'),
	'mirroredCatalogs.listScopes': microsoftfabricSchemaEntry(
		'mirroredCatalogs.listScopes',
	),
	'mirroredCatalogs.listTables': microsoftfabricSchemaEntry(
		'mirroredCatalogs.listTables',
	),
	'mirroredCatalogs.listTablesMirroringStatus': microsoftfabricSchemaEntry(
		'mirroredCatalogs.listTablesMirroringStatus',
	),
	'mirroredCatalogs.refreshCatalogMetadata': microsoftfabricSchemaEntry(
		'mirroredCatalogs.refreshCatalogMetadata',
	),
	'mirroredCatalogs.update': microsoftfabricSchemaEntry(
		'mirroredCatalogs.update',
	),
	'mirroredCatalogs.updateDefinition': microsoftfabricSchemaEntry(
		'mirroredCatalogs.updateDefinition',
	),
	'mirroredDatabases.create': microsoftfabricSchemaEntry(
		'mirroredDatabases.create',
	),
	'mirroredDatabases.delete': microsoftfabricSchemaEntry(
		'mirroredDatabases.delete',
	),
	'mirroredDatabases.get': microsoftfabricSchemaEntry('mirroredDatabases.get'),
	'mirroredDatabases.getDefinition': microsoftfabricSchemaEntry(
		'mirroredDatabases.getDefinition',
	),
	'mirroredDatabases.getMirroringStatus': microsoftfabricSchemaEntry(
		'mirroredDatabases.getMirroringStatus',
	),
	'mirroredDatabases.getTablesMirroringStatus': microsoftfabricSchemaEntry(
		'mirroredDatabases.getTablesMirroringStatus',
	),
	'mirroredDatabases.list': microsoftfabricSchemaEntry(
		'mirroredDatabases.list',
	),
	'mirroredDatabases.startMirroring': microsoftfabricSchemaEntry(
		'mirroredDatabases.startMirroring',
	),
	'mirroredDatabases.stopMirroring': microsoftfabricSchemaEntry(
		'mirroredDatabases.stopMirroring',
	),
	'mirroredDatabases.update': microsoftfabricSchemaEntry(
		'mirroredDatabases.update',
	),
	'mirroredDatabases.updateDefinition': microsoftfabricSchemaEntry(
		'mirroredDatabases.updateDefinition',
	),
	'mirroredWarehouses.list': microsoftfabricSchemaEntry(
		'mirroredWarehouses.list',
	),
	'mlExperiments.create': microsoftfabricSchemaEntry('mlExperiments.create'),
	'mlExperiments.delete': microsoftfabricSchemaEntry('mlExperiments.delete'),
	'mlExperiments.get': microsoftfabricSchemaEntry('mlExperiments.get'),
	'mlExperiments.list': microsoftfabricSchemaEntry('mlExperiments.list'),
	'mlExperiments.update': microsoftfabricSchemaEntry('mlExperiments.update'),
	'mlModels.activateEndpointVersion': microsoftfabricSchemaEntry(
		'mlModels.activateEndpointVersion',
	),
	'mlModels.create': microsoftfabricSchemaEntry('mlModels.create'),
	'mlModels.deactivateAllEndpointVersions': microsoftfabricSchemaEntry(
		'mlModels.deactivateAllEndpointVersions',
	),
	'mlModels.deactivateEndpointVersion': microsoftfabricSchemaEntry(
		'mlModels.deactivateEndpointVersion',
	),
	'mlModels.delete': microsoftfabricSchemaEntry('mlModels.delete'),
	'mlModels.get': microsoftfabricSchemaEntry('mlModels.get'),
	'mlModels.getEndpoint': microsoftfabricSchemaEntry('mlModels.getEndpoint'),
	'mlModels.getEndpointVersion': microsoftfabricSchemaEntry(
		'mlModels.getEndpointVersion',
	),
	'mlModels.list': microsoftfabricSchemaEntry('mlModels.list'),
	'mlModels.listEndpointVersions': microsoftfabricSchemaEntry(
		'mlModels.listEndpointVersions',
	),
	'mlModels.scoreEndpoint': microsoftfabricSchemaEntry(
		'mlModels.scoreEndpoint',
	),
	'mlModels.scoreEndpointVersion': microsoftfabricSchemaEntry(
		'mlModels.scoreEndpointVersion',
	),
	'mlModels.update': microsoftfabricSchemaEntry('mlModels.update'),
	'mlModels.updateEndpoint': microsoftfabricSchemaEntry(
		'mlModels.updateEndpoint',
	),
	'mlModels.updateEndpointVersion': microsoftfabricSchemaEntry(
		'mlModels.updateEndpointVersion',
	),
	'monitoring.create': microsoftfabricSchemaEntry('monitoring.create'),
	'monitoring.delete': microsoftfabricSchemaEntry('monitoring.delete'),
	'monitoring.disableDataCollection': microsoftfabricSchemaEntry(
		'monitoring.disableDataCollection',
	),
	'monitoring.enableDataCollection': microsoftfabricSchemaEntry(
		'monitoring.enableDataCollection',
	),
	'monitoring.get': microsoftfabricSchemaEntry('monitoring.get'),
	'monitoring.getDefinition': microsoftfabricSchemaEntry(
		'monitoring.getDefinition',
	),
	'monitoring.listItems': microsoftfabricSchemaEntry('monitoring.listItems'),
	'monitoring.update': microsoftfabricSchemaEntry('monitoring.update'),
	'monitoring.updateDefinition': microsoftfabricSchemaEntry(
		'monitoring.updateDefinition',
	),
	'mountedDataFactories.create': microsoftfabricSchemaEntry(
		'mountedDataFactories.create',
	),
	'mountedDataFactories.delete': microsoftfabricSchemaEntry(
		'mountedDataFactories.delete',
	),
	'mountedDataFactories.get': microsoftfabricSchemaEntry(
		'mountedDataFactories.get',
	),
	'mountedDataFactories.getDefinition': microsoftfabricSchemaEntry(
		'mountedDataFactories.getDefinition',
	),
	'mountedDataFactories.list': microsoftfabricSchemaEntry(
		'mountedDataFactories.list',
	),
	'mountedDataFactories.update': microsoftfabricSchemaEntry(
		'mountedDataFactories.update',
	),
	'mountedDataFactories.updateDefinition': microsoftfabricSchemaEntry(
		'mountedDataFactories.updateDefinition',
	),
	'notebooks.create': microsoftfabricSchemaEntry('notebooks.create'),
	'notebooks.delete': microsoftfabricSchemaEntry('notebooks.delete'),
	'notebooks.get': microsoftfabricSchemaEntry('notebooks.get'),
	'notebooks.getDefinition': microsoftfabricSchemaEntry(
		'notebooks.getDefinition',
	),
	'notebooks.getJobInstance': microsoftfabricSchemaEntry(
		'notebooks.getJobInstance',
	),
	'notebooks.getLivySession': microsoftfabricSchemaEntry(
		'notebooks.getLivySession',
	),
	'notebooks.list': microsoftfabricSchemaEntry('notebooks.list'),
	'notebooks.listLivySessions': microsoftfabricSchemaEntry(
		'notebooks.listLivySessions',
	),
	'notebooks.runOnDemand': microsoftfabricSchemaEntry('notebooks.runOnDemand'),
	'notebooks.update': microsoftfabricSchemaEntry('notebooks.update'),
	'notebooks.updateDefinition': microsoftfabricSchemaEntry(
		'notebooks.updateDefinition',
	),
	'oneLakeLifecyclePolicy.export': microsoftfabricSchemaEntry(
		'oneLakeLifecyclePolicy.export',
	),
	'oneLakeLifecyclePolicy.import': microsoftfabricSchemaEntry(
		'oneLakeLifecyclePolicy.import',
	),
	'oneLakeSettings.get': microsoftfabricSchemaEntry('oneLakeSettings.get'),
	'oneLakeSettings.modifyAccessTimeTracking': microsoftfabricSchemaEntry(
		'oneLakeSettings.modifyAccessTimeTracking',
	),
	'oneLakeSettings.modifyDefaultTier': microsoftfabricSchemaEntry(
		'oneLakeSettings.modifyDefaultTier',
	),
	'oneLakeSettings.modifyDiagnostics': microsoftfabricSchemaEntry(
		'oneLakeSettings.modifyDiagnostics',
	),
	'oneLakeSettings.modifyFileSoftDelete': microsoftfabricSchemaEntry(
		'oneLakeSettings.modifyFileSoftDelete',
	),
	'oneLakeSettings.modifyImmutabilityPolicy': microsoftfabricSchemaEntry(
		'oneLakeSettings.modifyImmutabilityPolicy',
	),
	'ontologies.create': microsoftfabricSchemaEntry('ontologies.create'),
	'ontologies.createVersion': microsoftfabricSchemaEntry(
		'ontologies.createVersion',
	),
	'ontologies.delete': microsoftfabricSchemaEntry('ontologies.delete'),
	'ontologies.deleteVersion': microsoftfabricSchemaEntry(
		'ontologies.deleteVersion',
	),
	'ontologies.get': microsoftfabricSchemaEntry('ontologies.get'),
	'ontologies.getDefinition': microsoftfabricSchemaEntry(
		'ontologies.getDefinition',
	),
	'ontologies.getVersion': microsoftfabricSchemaEntry('ontologies.getVersion'),
	'ontologies.list': microsoftfabricSchemaEntry('ontologies.list'),
	'ontologies.listVersions': microsoftfabricSchemaEntry(
		'ontologies.listVersions',
	),
	'ontologies.restoreVersion': microsoftfabricSchemaEntry(
		'ontologies.restoreVersion',
	),
	'ontologies.update': microsoftfabricSchemaEntry('ontologies.update'),
	'ontologies.updateDefinition': microsoftfabricSchemaEntry(
		'ontologies.updateDefinition',
	),
	'ontologies.updateVersion': microsoftfabricSchemaEntry(
		'ontologies.updateVersion',
	),
	'operations.getResult': microsoftfabricSchemaEntry('operations.getResult'),
	'operations.getState': microsoftfabricSchemaEntry('operations.getState'),
	'operationsAgents.create': microsoftfabricSchemaEntry(
		'operationsAgents.create',
	),
	'operationsAgents.delete': microsoftfabricSchemaEntry(
		'operationsAgents.delete',
	),
	'operationsAgents.get': microsoftfabricSchemaEntry('operationsAgents.get'),
	'operationsAgents.getDefinition': microsoftfabricSchemaEntry(
		'operationsAgents.getDefinition',
	),
	'operationsAgents.list': microsoftfabricSchemaEntry('operationsAgents.list'),
	'operationsAgents.update': microsoftfabricSchemaEntry(
		'operationsAgents.update',
	),
	'operationsAgents.updateDefinition': microsoftfabricSchemaEntry(
		'operationsAgents.updateDefinition',
	),
	'orgAppAudiences.create': microsoftfabricSchemaEntry(
		'orgAppAudiences.create',
	),
	'orgAppAudiences.delete': microsoftfabricSchemaEntry(
		'orgAppAudiences.delete',
	),
	'orgAppAudiences.get': microsoftfabricSchemaEntry('orgAppAudiences.get'),
	'orgAppAudiences.getDefinition': microsoftfabricSchemaEntry(
		'orgAppAudiences.getDefinition',
	),
	'orgAppAudiences.list': microsoftfabricSchemaEntry('orgAppAudiences.list'),
	'orgAppAudiences.update': microsoftfabricSchemaEntry(
		'orgAppAudiences.update',
	),
	'orgAppAudiences.updateDefinition': microsoftfabricSchemaEntry(
		'orgAppAudiences.updateDefinition',
	),
	'orgApps.create': microsoftfabricSchemaEntry('orgApps.create'),
	'orgApps.delete': microsoftfabricSchemaEntry('orgApps.delete'),
	'orgApps.get': microsoftfabricSchemaEntry('orgApps.get'),
	'orgApps.getDefinition': microsoftfabricSchemaEntry('orgApps.getDefinition'),
	'orgApps.list': microsoftfabricSchemaEntry('orgApps.list'),
	'orgApps.update': microsoftfabricSchemaEntry('orgApps.update'),
	'orgApps.updateDefinition': microsoftfabricSchemaEntry(
		'orgApps.updateDefinition',
	),
	'paginatedReports.create': microsoftfabricSchemaEntry(
		'paginatedReports.create',
	),
	'paginatedReports.delete': microsoftfabricSchemaEntry(
		'paginatedReports.delete',
	),
	'paginatedReports.get': microsoftfabricSchemaEntry('paginatedReports.get'),
	'paginatedReports.getDefinition': microsoftfabricSchemaEntry(
		'paginatedReports.getDefinition',
	),
	'paginatedReports.list': microsoftfabricSchemaEntry('paginatedReports.list'),
	'paginatedReports.update': microsoftfabricSchemaEntry(
		'paginatedReports.update',
	),
	'paginatedReports.updateDefinition': microsoftfabricSchemaEntry(
		'paginatedReports.updateDefinition',
	),
	'plans.create': microsoftfabricSchemaEntry('plans.create'),
	'plans.delete': microsoftfabricSchemaEntry('plans.delete'),
	'plans.get': microsoftfabricSchemaEntry('plans.get'),
	'plans.getDefinition': microsoftfabricSchemaEntry('plans.getDefinition'),
	'plans.list': microsoftfabricSchemaEntry('plans.list'),
	'plans.update': microsoftfabricSchemaEntry('plans.update'),
	'plans.updateDefinition': microsoftfabricSchemaEntry(
		'plans.updateDefinition',
	),
	'playbooks.addSectionRoleAssignment': microsoftfabricSchemaEntry(
		'playbooks.addSectionRoleAssignment',
	),
	'playbooks.create': microsoftfabricSchemaEntry('playbooks.create'),
	'playbooks.createOrUpdateContext': microsoftfabricSchemaEntry(
		'playbooks.createOrUpdateContext',
	),
	'playbooks.createOrUpdateGroup': microsoftfabricSchemaEntry(
		'playbooks.createOrUpdateGroup',
	),
	'playbooks.createOrUpdateSection': microsoftfabricSchemaEntry(
		'playbooks.createOrUpdateSection',
	),
	'playbooks.delete': microsoftfabricSchemaEntry('playbooks.delete'),
	'playbooks.deleteContext': microsoftfabricSchemaEntry(
		'playbooks.deleteContext',
	),
	'playbooks.deleteGroup': microsoftfabricSchemaEntry('playbooks.deleteGroup'),
	'playbooks.deleteSection': microsoftfabricSchemaEntry(
		'playbooks.deleteSection',
	),
	'playbooks.deleteSectionRoleAssignment': microsoftfabricSchemaEntry(
		'playbooks.deleteSectionRoleAssignment',
	),
	'playbooks.get': microsoftfabricSchemaEntry('playbooks.get'),
	'playbooks.getContext': microsoftfabricSchemaEntry('playbooks.getContext'),
	'playbooks.getContextContent': microsoftfabricSchemaEntry(
		'playbooks.getContextContent',
	),
	'playbooks.getDefinition': microsoftfabricSchemaEntry(
		'playbooks.getDefinition',
	),
	'playbooks.getGroup': microsoftfabricSchemaEntry('playbooks.getGroup'),
	'playbooks.getSection': microsoftfabricSchemaEntry('playbooks.getSection'),
	'playbooks.getUserPreference': microsoftfabricSchemaEntry(
		'playbooks.getUserPreference',
	),
	'playbooks.list': microsoftfabricSchemaEntry('playbooks.list'),
	'playbooks.listGroups': microsoftfabricSchemaEntry('playbooks.listGroups'),
	'playbooks.listSectionRoleAssignments': microsoftfabricSchemaEntry(
		'playbooks.listSectionRoleAssignments',
	),
	'playbooks.update': microsoftfabricSchemaEntry('playbooks.update'),
	'playbooks.updateContext': microsoftfabricSchemaEntry(
		'playbooks.updateContext',
	),
	'playbooks.updateDefinition': microsoftfabricSchemaEntry(
		'playbooks.updateDefinition',
	),
	'playbooks.updateSectionRoleAssignment': microsoftfabricSchemaEntry(
		'playbooks.updateSectionRoleAssignment',
	),
	'playbooks.updateUserPreference': microsoftfabricSchemaEntry(
		'playbooks.updateUserPreference',
	),
	'policySets.activate': microsoftfabricSchemaEntry('policySets.activate'),
	'policySets.create': microsoftfabricSchemaEntry('policySets.create'),
	'policySets.createPolicyRule': microsoftfabricSchemaEntry(
		'policySets.createPolicyRule',
	),
	'policySets.deactivate': microsoftfabricSchemaEntry('policySets.deactivate'),
	'policySets.delete': microsoftfabricSchemaEntry('policySets.delete'),
	'policySets.deletePolicyRule': microsoftfabricSchemaEntry(
		'policySets.deletePolicyRule',
	),
	'policySets.get': microsoftfabricSchemaEntry('policySets.get'),
	'policySets.getActiveForCapacity': microsoftfabricSchemaEntry(
		'policySets.getActiveForCapacity',
	),
	'policySets.getDefinition': microsoftfabricSchemaEntry(
		'policySets.getDefinition',
	),
	'policySets.getPolicyRule': microsoftfabricSchemaEntry(
		'policySets.getPolicyRule',
	),
	'policySets.list': microsoftfabricSchemaEntry('policySets.list'),
	'policySets.listPolicyRules': microsoftfabricSchemaEntry(
		'policySets.listPolicyRules',
	),
	'policySets.replacePolicyRulesByPolicy': microsoftfabricSchemaEntry(
		'policySets.replacePolicyRulesByPolicy',
	),
	'policySets.update': microsoftfabricSchemaEntry('policySets.update'),
	'policySets.updateDefinition': microsoftfabricSchemaEntry(
		'policySets.updateDefinition',
	),
	'policySets.updatePolicyRule': microsoftfabricSchemaEntry(
		'policySets.updatePolicyRule',
	),
	'postgreSqlDatabases.create': microsoftfabricSchemaEntry(
		'postgreSqlDatabases.create',
	),
	'postgreSqlDatabases.delete': microsoftfabricSchemaEntry(
		'postgreSqlDatabases.delete',
	),
	'postgreSqlDatabases.get': microsoftfabricSchemaEntry(
		'postgreSqlDatabases.get',
	),
	'postgreSqlDatabases.getDefinition': microsoftfabricSchemaEntry(
		'postgreSqlDatabases.getDefinition',
	),
	'postgreSqlDatabases.list': microsoftfabricSchemaEntry(
		'postgreSqlDatabases.list',
	),
	'postgreSqlDatabases.update': microsoftfabricSchemaEntry(
		'postgreSqlDatabases.update',
	),
	'postgreSqlDatabases.updateDefinition': microsoftfabricSchemaEntry(
		'postgreSqlDatabases.updateDefinition',
	),
	'realTimeIntelligence.nlToKql': microsoftfabricSchemaEntry(
		'realTimeIntelligence.nlToKql',
	),
	'recoverableItems.delete': microsoftfabricSchemaEntry(
		'recoverableItems.delete',
	),
	'recoverableItems.list': microsoftfabricSchemaEntry('recoverableItems.list'),
	'recoverableItems.recover': microsoftfabricSchemaEntry(
		'recoverableItems.recover',
	),
	'reflexes.create': microsoftfabricSchemaEntry('reflexes.create'),
	'reflexes.delete': microsoftfabricSchemaEntry('reflexes.delete'),
	'reflexes.get': microsoftfabricSchemaEntry('reflexes.get'),
	'reflexes.getDefinition': microsoftfabricSchemaEntry(
		'reflexes.getDefinition',
	),
	'reflexes.list': microsoftfabricSchemaEntry('reflexes.list'),
	'reflexes.queryActivations': microsoftfabricSchemaEntry(
		'reflexes.queryActivations',
	),
	'reflexes.update': microsoftfabricSchemaEntry('reflexes.update'),
	'reflexes.updateDefinition': microsoftfabricSchemaEntry(
		'reflexes.updateDefinition',
	),
	'reports.create': microsoftfabricSchemaEntry('reports.create'),
	'reports.delete': microsoftfabricSchemaEntry('reports.delete'),
	'reports.get': microsoftfabricSchemaEntry('reports.get'),
	'reports.getDefinition': microsoftfabricSchemaEntry('reports.getDefinition'),
	'reports.list': microsoftfabricSchemaEntry('reports.list'),
	'reports.update': microsoftfabricSchemaEntry('reports.update'),
	'reports.updateDefinition': microsoftfabricSchemaEntry(
		'reports.updateDefinition',
	),
	'semanticModels.bindConnection': microsoftfabricSchemaEntry(
		'semanticModels.bindConnection',
	),
	'semanticModels.create': microsoftfabricSchemaEntry('semanticModels.create'),
	'semanticModels.delete': microsoftfabricSchemaEntry('semanticModels.delete'),
	'semanticModels.get': microsoftfabricSchemaEntry('semanticModels.get'),
	'semanticModels.getDefinition': microsoftfabricSchemaEntry(
		'semanticModels.getDefinition',
	),
	'semanticModels.list': microsoftfabricSchemaEntry('semanticModels.list'),
	'semanticModels.update': microsoftfabricSchemaEntry('semanticModels.update'),
	'semanticModels.updateDefinition': microsoftfabricSchemaEntry(
		'semanticModels.updateDefinition',
	),
	'shareSubscriptions.create': microsoftfabricSchemaEntry(
		'shareSubscriptions.create',
	),
	'shareSubscriptions.delete': microsoftfabricSchemaEntry(
		'shareSubscriptions.delete',
	),
	'shareSubscriptions.get': microsoftfabricSchemaEntry(
		'shareSubscriptions.get',
	),
	'shareSubscriptions.list': microsoftfabricSchemaEntry(
		'shareSubscriptions.list',
	),
	'shareSubscriptions.listAssets': microsoftfabricSchemaEntry(
		'shareSubscriptions.listAssets',
	),
	'shareSubscriptions.listSharePolicies': microsoftfabricSchemaEntry(
		'shareSubscriptions.listSharePolicies',
	),
	'shareSubscriptions.synchronize': microsoftfabricSchemaEntry(
		'shareSubscriptions.synchronize',
	),
	'shareSubscriptions.update': microsoftfabricSchemaEntry(
		'shareSubscriptions.update',
	),
	'shares.bulkAddAssets': microsoftfabricSchemaEntry('shares.bulkAddAssets'),
	'shares.bulkAddPolicies': microsoftfabricSchemaEntry(
		'shares.bulkAddPolicies',
	),
	'shares.bulkAddRecipients': microsoftfabricSchemaEntry(
		'shares.bulkAddRecipients',
	),
	'shares.bulkRemoveAssets': microsoftfabricSchemaEntry(
		'shares.bulkRemoveAssets',
	),
	'shares.bulkRemovePolicies': microsoftfabricSchemaEntry(
		'shares.bulkRemovePolicies',
	),
	'shares.bulkRemoveRecipients': microsoftfabricSchemaEntry(
		'shares.bulkRemoveRecipients',
	),
	'shares.create': microsoftfabricSchemaEntry('shares.create'),
	'shares.delete': microsoftfabricSchemaEntry('shares.delete'),
	'shares.get': microsoftfabricSchemaEntry('shares.get'),
	'shares.getDefinition': microsoftfabricSchemaEntry('shares.getDefinition'),
	'shares.initialize': microsoftfabricSchemaEntry('shares.initialize'),
	'shares.list': microsoftfabricSchemaEntry('shares.list'),
	'shares.listAssets': microsoftfabricSchemaEntry('shares.listAssets'),
	'shares.listPolicies': microsoftfabricSchemaEntry('shares.listPolicies'),
	'shares.listRecipients': microsoftfabricSchemaEntry('shares.listRecipients'),
	'shares.preview': microsoftfabricSchemaEntry('shares.preview'),
	'shares.update': microsoftfabricSchemaEntry('shares.update'),
	'shares.updateDefinition': microsoftfabricSchemaEntry(
		'shares.updateDefinition',
	),
	'shares.updatePolicies': microsoftfabricSchemaEntry('shares.updatePolicies'),
	'shortcuts.create': microsoftfabricSchemaEntry('shortcuts.create'),
	'shortcuts.createMany': microsoftfabricSchemaEntry('shortcuts.createMany'),
	'shortcuts.delete': microsoftfabricSchemaEntry('shortcuts.delete'),
	'shortcuts.get': microsoftfabricSchemaEntry('shortcuts.get'),
	'shortcuts.list': microsoftfabricSchemaEntry('shortcuts.list'),
	'shortcuts.resetCache': microsoftfabricSchemaEntry('shortcuts.resetCache'),
	'snowflakeDatabases.create': microsoftfabricSchemaEntry(
		'snowflakeDatabases.create',
	),
	'snowflakeDatabases.delete': microsoftfabricSchemaEntry(
		'snowflakeDatabases.delete',
	),
	'snowflakeDatabases.get': microsoftfabricSchemaEntry(
		'snowflakeDatabases.get',
	),
	'snowflakeDatabases.getDefinition': microsoftfabricSchemaEntry(
		'snowflakeDatabases.getDefinition',
	),
	'snowflakeDatabases.list': microsoftfabricSchemaEntry(
		'snowflakeDatabases.list',
	),
	'snowflakeDatabases.update': microsoftfabricSchemaEntry(
		'snowflakeDatabases.update',
	),
	'snowflakeDatabases.updateDefinition': microsoftfabricSchemaEntry(
		'snowflakeDatabases.updateDefinition',
	),
	'spark.createCapacityCustomPool': microsoftfabricSchemaEntry(
		'spark.createCapacityCustomPool',
	),
	'spark.createWorkspaceCustomPool': microsoftfabricSchemaEntry(
		'spark.createWorkspaceCustomPool',
	),
	'spark.deleteCapacityCustomPool': microsoftfabricSchemaEntry(
		'spark.deleteCapacityCustomPool',
	),
	'spark.deleteWorkspaceCustomPool': microsoftfabricSchemaEntry(
		'spark.deleteWorkspaceCustomPool',
	),
	'spark.getCapacityCustomPool': microsoftfabricSchemaEntry(
		'spark.getCapacityCustomPool',
	),
	'spark.getCapacitySettings': microsoftfabricSchemaEntry(
		'spark.getCapacitySettings',
	),
	'spark.getWorkspaceCustomPool': microsoftfabricSchemaEntry(
		'spark.getWorkspaceCustomPool',
	),
	'spark.getWorkspaceSettings': microsoftfabricSchemaEntry(
		'spark.getWorkspaceSettings',
	),
	'spark.listCapacityCustomPools': microsoftfabricSchemaEntry(
		'spark.listCapacityCustomPools',
	),
	'spark.listLivySessions': microsoftfabricSchemaEntry(
		'spark.listLivySessions',
	),
	'spark.listWorkspaceCustomPools': microsoftfabricSchemaEntry(
		'spark.listWorkspaceCustomPools',
	),
	'spark.updateCapacityCustomPool': microsoftfabricSchemaEntry(
		'spark.updateCapacityCustomPool',
	),
	'spark.updateCapacitySettings': microsoftfabricSchemaEntry(
		'spark.updateCapacitySettings',
	),
	'spark.updateWorkspaceCustomPool': microsoftfabricSchemaEntry(
		'spark.updateWorkspaceCustomPool',
	),
	'spark.updateWorkspaceSettings': microsoftfabricSchemaEntry(
		'spark.updateWorkspaceSettings',
	),
	'sparkJobDefinitions.create': microsoftfabricSchemaEntry(
		'sparkJobDefinitions.create',
	),
	'sparkJobDefinitions.delete': microsoftfabricSchemaEntry(
		'sparkJobDefinitions.delete',
	),
	'sparkJobDefinitions.get': microsoftfabricSchemaEntry(
		'sparkJobDefinitions.get',
	),
	'sparkJobDefinitions.getDefinition': microsoftfabricSchemaEntry(
		'sparkJobDefinitions.getDefinition',
	),
	'sparkJobDefinitions.getLivySession': microsoftfabricSchemaEntry(
		'sparkJobDefinitions.getLivySession',
	),
	'sparkJobDefinitions.list': microsoftfabricSchemaEntry(
		'sparkJobDefinitions.list',
	),
	'sparkJobDefinitions.listLivySessions': microsoftfabricSchemaEntry(
		'sparkJobDefinitions.listLivySessions',
	),
	'sparkJobDefinitions.runOnDemand': microsoftfabricSchemaEntry(
		'sparkJobDefinitions.runOnDemand',
	),
	'sparkJobDefinitions.update': microsoftfabricSchemaEntry(
		'sparkJobDefinitions.update',
	),
	'sparkJobDefinitions.updateDefinition': microsoftfabricSchemaEntry(
		'sparkJobDefinitions.updateDefinition',
	),
	'sqlDatabases.create': microsoftfabricSchemaEntry('sqlDatabases.create'),
	'sqlDatabases.delete': microsoftfabricSchemaEntry('sqlDatabases.delete'),
	'sqlDatabases.get': microsoftfabricSchemaEntry('sqlDatabases.get'),
	'sqlDatabases.getComputeSettings': microsoftfabricSchemaEntry(
		'sqlDatabases.getComputeSettings',
	),
	'sqlDatabases.getDefinition': microsoftfabricSchemaEntry(
		'sqlDatabases.getDefinition',
	),
	'sqlDatabases.getSqlAuditSettings': microsoftfabricSchemaEntry(
		'sqlDatabases.getSqlAuditSettings',
	),
	'sqlDatabases.list': microsoftfabricSchemaEntry('sqlDatabases.list'),
	'sqlDatabases.listRestorableDeletedDatabases': microsoftfabricSchemaEntry(
		'sqlDatabases.listRestorableDeletedDatabases',
	),
	'sqlDatabases.resizeCompute': microsoftfabricSchemaEntry(
		'sqlDatabases.resizeCompute',
	),
	'sqlDatabases.revalidateCmk': microsoftfabricSchemaEntry(
		'sqlDatabases.revalidateCmk',
	),
	'sqlDatabases.startMirroring': microsoftfabricSchemaEntry(
		'sqlDatabases.startMirroring',
	),
	'sqlDatabases.stopMirroring': microsoftfabricSchemaEntry(
		'sqlDatabases.stopMirroring',
	),
	'sqlDatabases.update': microsoftfabricSchemaEntry('sqlDatabases.update'),
	'sqlDatabases.updateDefinition': microsoftfabricSchemaEntry(
		'sqlDatabases.updateDefinition',
	),
	'sqlDatabases.updateSqlAuditSettings': microsoftfabricSchemaEntry(
		'sqlDatabases.updateSqlAuditSettings',
	),
	'sqlEndpoints.getConnectionString': microsoftfabricSchemaEntry(
		'sqlEndpoints.getConnectionString',
	),
	'sqlEndpoints.getMetadataSyncMigrationStatus': microsoftfabricSchemaEntry(
		'sqlEndpoints.getMetadataSyncMigrationStatus',
	),
	'sqlEndpoints.getSqlAuditSettings': microsoftfabricSchemaEntry(
		'sqlEndpoints.getSqlAuditSettings',
	),
	'sqlEndpoints.list': microsoftfabricSchemaEntry('sqlEndpoints.list'),
	'sqlEndpoints.preflightMetadataSyncUpgrade': microsoftfabricSchemaEntry(
		'sqlEndpoints.preflightMetadataSyncUpgrade',
	),
	'sqlEndpoints.refreshMetadata': microsoftfabricSchemaEntry(
		'sqlEndpoints.refreshMetadata',
	),
	'sqlEndpoints.setAuditActionsAndGroups': microsoftfabricSchemaEntry(
		'sqlEndpoints.setAuditActionsAndGroups',
	),
	'sqlEndpoints.updateSqlAuditSettings': microsoftfabricSchemaEntry(
		'sqlEndpoints.updateSqlAuditSettings',
	),
	'sqlEndpoints.upgradeMetadataSync': microsoftfabricSchemaEntry(
		'sqlEndpoints.upgradeMetadataSync',
	),
	'surgeProtection.createActorAutoDetectionRule': microsoftfabricSchemaEntry(
		'surgeProtection.createActorAutoDetectionRule',
	),
	'surgeProtection.createBlockedActor': microsoftfabricSchemaEntry(
		'surgeProtection.createBlockedActor',
	),
	'surgeProtection.createMissionCriticalActor': microsoftfabricSchemaEntry(
		'surgeProtection.createMissionCriticalActor',
	),
	'surgeProtection.deleteActorAutoDetectionRule': microsoftfabricSchemaEntry(
		'surgeProtection.deleteActorAutoDetectionRule',
	),
	'surgeProtection.deleteBlockedActor': microsoftfabricSchemaEntry(
		'surgeProtection.deleteBlockedActor',
	),
	'surgeProtection.deleteMissionCriticalActor': microsoftfabricSchemaEntry(
		'surgeProtection.deleteMissionCriticalActor',
	),
	'surgeProtection.get': microsoftfabricSchemaEntry('surgeProtection.get'),
	'surgeProtection.getActorAutoDetectionRule': microsoftfabricSchemaEntry(
		'surgeProtection.getActorAutoDetectionRule',
	),
	'surgeProtection.getBlockedActor': microsoftfabricSchemaEntry(
		'surgeProtection.getBlockedActor',
	),
	'surgeProtection.getMissionCriticalActor': microsoftfabricSchemaEntry(
		'surgeProtection.getMissionCriticalActor',
	),
	'surgeProtection.listActorAutoDetectionRules': microsoftfabricSchemaEntry(
		'surgeProtection.listActorAutoDetectionRules',
	),
	'surgeProtection.listBlockedActors': microsoftfabricSchemaEntry(
		'surgeProtection.listBlockedActors',
	),
	'surgeProtection.listMissionCriticalActors': microsoftfabricSchemaEntry(
		'surgeProtection.listMissionCriticalActors',
	),
	'surgeProtection.update': microsoftfabricSchemaEntry(
		'surgeProtection.update',
	),
	'surgeProtection.updateActorAutoDetectionRule': microsoftfabricSchemaEntry(
		'surgeProtection.updateActorAutoDetectionRule',
	),
	'surgeProtection.updateBlockedActor': microsoftfabricSchemaEntry(
		'surgeProtection.updateBlockedActor',
	),
	'tags.apply': microsoftfabricSchemaEntry('tags.apply'),
	'tags.list': microsoftfabricSchemaEntry('tags.list'),
	'tags.unapply': microsoftfabricSchemaEntry('tags.unapply'),
	'userDataFunctions.create': microsoftfabricSchemaEntry(
		'userDataFunctions.create',
	),
	'userDataFunctions.delete': microsoftfabricSchemaEntry(
		'userDataFunctions.delete',
	),
	'userDataFunctions.get': microsoftfabricSchemaEntry('userDataFunctions.get'),
	'userDataFunctions.getDefinition': microsoftfabricSchemaEntry(
		'userDataFunctions.getDefinition',
	),
	'userDataFunctions.list': microsoftfabricSchemaEntry(
		'userDataFunctions.list',
	),
	'userDataFunctions.update': microsoftfabricSchemaEntry(
		'userDataFunctions.update',
	),
	'userDataFunctions.updateDefinition': microsoftfabricSchemaEntry(
		'userDataFunctions.updateDefinition',
	),
	'variableLibraries.create': microsoftfabricSchemaEntry(
		'variableLibraries.create',
	),
	'variableLibraries.delete': microsoftfabricSchemaEntry(
		'variableLibraries.delete',
	),
	'variableLibraries.get': microsoftfabricSchemaEntry('variableLibraries.get'),
	'variableLibraries.getDefinition': microsoftfabricSchemaEntry(
		'variableLibraries.getDefinition',
	),
	'variableLibraries.list': microsoftfabricSchemaEntry(
		'variableLibraries.list',
	),
	'variableLibraries.update': microsoftfabricSchemaEntry(
		'variableLibraries.update',
	),
	'variableLibraries.updateDefinition': microsoftfabricSchemaEntry(
		'variableLibraries.updateDefinition',
	),
	'warehouseSnapshots.create': microsoftfabricSchemaEntry(
		'warehouseSnapshots.create',
	),
	'warehouseSnapshots.delete': microsoftfabricSchemaEntry(
		'warehouseSnapshots.delete',
	),
	'warehouseSnapshots.get': microsoftfabricSchemaEntry(
		'warehouseSnapshots.get',
	),
	'warehouseSnapshots.list': microsoftfabricSchemaEntry(
		'warehouseSnapshots.list',
	),
	'warehouseSnapshots.update': microsoftfabricSchemaEntry(
		'warehouseSnapshots.update',
	),
	'warehouses.create': microsoftfabricSchemaEntry('warehouses.create'),
	'warehouses.createRestorePoint': microsoftfabricSchemaEntry(
		'warehouses.createRestorePoint',
	),
	'warehouses.delete': microsoftfabricSchemaEntry('warehouses.delete'),
	'warehouses.deleteRestorePoint': microsoftfabricSchemaEntry(
		'warehouses.deleteRestorePoint',
	),
	'warehouses.get': microsoftfabricSchemaEntry('warehouses.get'),
	'warehouses.getConnectionString': microsoftfabricSchemaEntry(
		'warehouses.getConnectionString',
	),
	'warehouses.getDefinition': microsoftfabricSchemaEntry(
		'warehouses.getDefinition',
	),
	'warehouses.getRestorePoint': microsoftfabricSchemaEntry(
		'warehouses.getRestorePoint',
	),
	'warehouses.getSqlAuditSettings': microsoftfabricSchemaEntry(
		'warehouses.getSqlAuditSettings',
	),
	'warehouses.getSqlPoolsConfiguration': microsoftfabricSchemaEntry(
		'warehouses.getSqlPoolsConfiguration',
	),
	'warehouses.list': microsoftfabricSchemaEntry('warehouses.list'),
	'warehouses.listRestorePoints': microsoftfabricSchemaEntry(
		'warehouses.listRestorePoints',
	),
	'warehouses.restoreToRestorePoint': microsoftfabricSchemaEntry(
		'warehouses.restoreToRestorePoint',
	),
	'warehouses.setAuditActionsAndGroups': microsoftfabricSchemaEntry(
		'warehouses.setAuditActionsAndGroups',
	),
	'warehouses.update': microsoftfabricSchemaEntry('warehouses.update'),
	'warehouses.updateDefinition': microsoftfabricSchemaEntry(
		'warehouses.updateDefinition',
	),
	'warehouses.updateRestorePoint': microsoftfabricSchemaEntry(
		'warehouses.updateRestorePoint',
	),
	'warehouses.updateSqlAuditSettings': microsoftfabricSchemaEntry(
		'warehouses.updateSqlAuditSettings',
	),
	'warehouses.updateSqlPoolsConfiguration': microsoftfabricSchemaEntry(
		'warehouses.updateSqlPoolsConfiguration',
	),
	'workspaces.addRoleAssignment': microsoftfabricSchemaEntry(
		'workspaces.addRoleAssignment',
	),
	'workspaces.applyTags': microsoftfabricSchemaEntry('workspaces.applyTags'),
	'workspaces.assignCapacity': microsoftfabricSchemaEntry(
		'workspaces.assignCapacity',
	),
	'workspaces.assignDomain': microsoftfabricSchemaEntry(
		'workspaces.assignDomain',
	),
	'workspaces.assignEncryption': microsoftfabricSchemaEntry(
		'workspaces.assignEncryption',
	),
	'workspaces.create': microsoftfabricSchemaEntry('workspaces.create'),
	'workspaces.delete': microsoftfabricSchemaEntry('workspaces.delete'),
	'workspaces.deleteRoleAssignment': microsoftfabricSchemaEntry(
		'workspaces.deleteRoleAssignment',
	),
	'workspaces.deprovisionIdentity': microsoftfabricSchemaEntry(
		'workspaces.deprovisionIdentity',
	),
	'workspaces.get': microsoftfabricSchemaEntry('workspaces.get'),
	'workspaces.getEncryption': microsoftfabricSchemaEntry(
		'workspaces.getEncryption',
	),
	'workspaces.getFirewallRules': microsoftfabricSchemaEntry(
		'workspaces.getFirewallRules',
	),
	'workspaces.getGitOutboundPolicy': microsoftfabricSchemaEntry(
		'workspaces.getGitOutboundPolicy',
	),
	'workspaces.getInboundAzureResourceRules': microsoftfabricSchemaEntry(
		'workspaces.getInboundAzureResourceRules',
	),
	'workspaces.getInboundExternalDataSharesPolicy': microsoftfabricSchemaEntry(
		'workspaces.getInboundExternalDataSharesPolicy',
	),
	'workspaces.getNetworkCommunicationPolicy': microsoftfabricSchemaEntry(
		'workspaces.getNetworkCommunicationPolicy',
	),
	'workspaces.getOutboundCloudConnectionRules': microsoftfabricSchemaEntry(
		'workspaces.getOutboundCloudConnectionRules',
	),
	'workspaces.getOutboundGatewayRules': microsoftfabricSchemaEntry(
		'workspaces.getOutboundGatewayRules',
	),
	'workspaces.getRoleAssignment': microsoftfabricSchemaEntry(
		'workspaces.getRoleAssignment',
	),
	'workspaces.list': microsoftfabricSchemaEntry('workspaces.list'),
	'workspaces.listRoleAssignments': microsoftfabricSchemaEntry(
		'workspaces.listRoleAssignments',
	),
	'workspaces.provisionIdentity': microsoftfabricSchemaEntry(
		'workspaces.provisionIdentity',
	),
	'workspaces.resetEncryption': microsoftfabricSchemaEntry(
		'workspaces.resetEncryption',
	),
	'workspaces.setFirewallRules': microsoftfabricSchemaEntry(
		'workspaces.setFirewallRules',
	),
	'workspaces.setGitOutboundPolicy': microsoftfabricSchemaEntry(
		'workspaces.setGitOutboundPolicy',
	),
	'workspaces.setInboundAzureResourceRules': microsoftfabricSchemaEntry(
		'workspaces.setInboundAzureResourceRules',
	),
	'workspaces.setInboundExternalDataSharesPolicy': microsoftfabricSchemaEntry(
		'workspaces.setInboundExternalDataSharesPolicy',
	),
	'workspaces.setNetworkCommunicationPolicy': microsoftfabricSchemaEntry(
		'workspaces.setNetworkCommunicationPolicy',
	),
	'workspaces.setOutboundCloudConnectionRules': microsoftfabricSchemaEntry(
		'workspaces.setOutboundCloudConnectionRules',
	),
	'workspaces.setOutboundGatewayRules': microsoftfabricSchemaEntry(
		'workspaces.setOutboundGatewayRules',
	),
	'workspaces.unapplyTags': microsoftfabricSchemaEntry(
		'workspaces.unapplyTags',
	),
	'workspaces.unassignCapacity': microsoftfabricSchemaEntry(
		'workspaces.unassignCapacity',
	),
	'workspaces.unassignDomain': microsoftfabricSchemaEntry(
		'workspaces.unassignDomain',
	),
	'workspaces.update': microsoftfabricSchemaEntry('workspaces.update'),
	'workspaces.updateRoleAssignment': microsoftfabricSchemaEntry(
		'workspaces.updateRoleAssignment',
	),
} as const satisfies RequiredPluginEndpointSchemas<
	typeof microsoftfabricEndpointsNested
>;
