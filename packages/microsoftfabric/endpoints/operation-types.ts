// Generated from Fabric's published API description (https://github.com/microsoft/fabric-rest-api-specs/tree/f9be01fed991e2cb7d96f003dbd0ca09efaf870a),
// fetched 2026-12-10; microsoftfabric-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type MicrosoftFabricJsonValue =
	| null
	| boolean
	| number
	| string
	| MicrosoftFabricJsonValue[]
	| { [key: string]: MicrosoftFabricJsonValue | undefined };

/** What a long-running call returns when Fabric answers 202 Accepted. */
export type MicrosoftFabricAccepted = {
	status: 'Running';
	operationId?: string;
	location?: string;
	jobInstanceId?: string;
	retryAfterSeconds?: number;
};

/**
 * What a write returns when Fabric answered 2xx with a body the route does not
 * document (none, HTML, another shape): the write landed, so it is reported
 * as done with the status and the raw answer, never as an error (Y90).
 */
export type MicrosoftFabricLanded = {
	success: true;
	status: number;
	note: string;
	body?: unknown;
};

export const MICROSOFTFABRIC_OPERATION_IDS = [
	'adminConnections.addRoleAssignment',
	'adminConnections.delete',
	'adminConnections.deleteRoleAssignment',
	'adminConnections.get',
	'adminConnections.getRoleAssignment',
	'adminConnections.list',
	'adminConnections.listRoleAssignments',
	'adminConnections.updateRoleAssignment',
	'adminDomains.assignWorkspacesByCapacities',
	'adminDomains.assignWorkspacesByIds',
	'adminDomains.assignWorkspacesByPrincipals',
	'adminDomains.create',
	'adminDomains.delete',
	'adminDomains.get',
	'adminDomains.list',
	'adminDomains.listRoleAssignments',
	'adminDomains.listWorkspaces',
	'adminDomains.roleAssignmentsBulkAssign',
	'adminDomains.roleAssignmentsBulkUnassign',
	'adminDomains.syncRoleAssignmentsToSubdomains',
	'adminDomains.unassignAllWorkspaces',
	'adminDomains.unassignWorkspacesByIds',
	'adminDomains.update',
	'adminExternalDataShares.list',
	'adminExternalDataShares.revoke',
	'adminItems.get',
	'adminItems.list',
	'adminItems.listAccessDetails',
	'adminLabels.bulkRemove',
	'adminLabels.bulkSet',
	'adminPolicySets.activate',
	'adminPolicySets.deactivate',
	'adminPolicySets.getActive',
	'adminSharingLinks.bulkRemove',
	'adminSharingLinks.removeAll',
	'adminTags.bulkCreate',
	'adminTags.delete',
	'adminTags.list',
	'adminTags.update',
	'adminTenantSettings.deleteCapacityOverride',
	'adminTenantSettings.list',
	'adminTenantSettings.listCapacitiesOverrides',
	'adminTenantSettings.listCapacityOverridesByCapacityId',
	'adminTenantSettings.listDomainsOverrides',
	'adminTenantSettings.listWorkspacesOverrides',
	'adminTenantSettings.update',
	'adminTenantSettings.updateCapacityOverride',
	'adminUsers.listAccessEntities',
	'adminWorkloads.createAssignment',
	'adminWorkloads.deleteAssignment',
	'adminWorkloads.list',
	'adminWorkloads.listAssignments',
	'adminWorkspaces.get',
	'adminWorkspaces.grantAdminTemporaryAccess',
	'adminWorkspaces.list',
	'adminWorkspaces.listAccessDetails',
	'adminWorkspaces.listGitConnections',
	'adminWorkspaces.listNetworkingCommunicationPolicies',
	'adminWorkspaces.removeAdminTemporaryAccess',
	'adminWorkspaces.restore',
	'anomalyDetectors.create',
	'anomalyDetectors.delete',
	'anomalyDetectors.get',
	'anomalyDetectors.getDefinition',
	'anomalyDetectors.list',
	'anomalyDetectors.update',
	'anomalyDetectors.updateDefinition',
	'apacheAirflowJobs.create',
	'apacheAirflowJobs.createAirflowPoolTemplate',
	'apacheAirflowJobs.createOrUpdateFile',
	'apacheAirflowJobs.delete',
	'apacheAirflowJobs.deleteAirflowPoolTemplate',
	'apacheAirflowJobs.deleteFile',
	'apacheAirflowJobs.deployRequirements',
	'apacheAirflowJobs.get',
	'apacheAirflowJobs.getAirflowPoolTemplate',
	'apacheAirflowJobs.getAirflowWorkspaceSettings',
	'apacheAirflowJobs.getCompute',
	'apacheAirflowJobs.getDefinition',
	'apacheAirflowJobs.getEnvironment',
	'apacheAirflowJobs.getFile',
	'apacheAirflowJobs.getSettings',
	'apacheAirflowJobs.list',
	'apacheAirflowJobs.listAirflowPoolTemplates',
	'apacheAirflowJobs.listFiles',
	'apacheAirflowJobs.listLibraries',
	'apacheAirflowJobs.startEnvironment',
	'apacheAirflowJobs.stopEnvironment',
	'apacheAirflowJobs.update',
	'apacheAirflowJobs.updateAirflowWorkspaceSettings',
	'apacheAirflowJobs.updateCompute',
	'apacheAirflowJobs.updateDefinition',
	'apacheAirflowJobs.updateSettings',
	'appBackends.create',
	'appBackends.delete',
	'appBackends.get',
	'appBackends.list',
	'appBackends.update',
	'azureDatabricksStorages.create',
	'azureDatabricksStorages.delete',
	'azureDatabricksStorages.get',
	'azureDatabricksStorages.getDefinition',
	'azureDatabricksStorages.list',
	'azureDatabricksStorages.update',
	'azureDatabricksStorages.updateDefinition',
	'capacities.get',
	'capacities.getOverageConfiguration',
	'capacities.list',
	'capacities.updateOverageConfiguration',
	'catalog.search',
	'connections.addRoleAssignment',
	'connections.create',
	'connections.delete',
	'connections.deleteRoleAssignment',
	'connections.get',
	'connections.getRoleAssignment',
	'connections.list',
	'connections.listRoleAssignments',
	'connections.listSupportedTypes',
	'connections.test',
	'connections.update',
	'connections.updateRoleAssignment',
	'copyJobs.create',
	'copyJobs.delete',
	'copyJobs.deleteExecuteSchedule',
	'copyJobs.get',
	'copyJobs.getDefinition',
	'copyJobs.getExecuteJobInstance',
	'copyJobs.getExecuteSchedule',
	'copyJobs.list',
	'copyJobs.listExecuteJobInstances',
	'copyJobs.listExecuteSchedules',
	'copyJobs.reset',
	'copyJobs.runOnDemandExecute',
	'copyJobs.scheduleExecute',
	'copyJobs.update',
	'copyJobs.updateDefinition',
	'copyJobs.updateExecuteSchedule',
	'cosmosDbDatabases.create',
	'cosmosDbDatabases.delete',
	'cosmosDbDatabases.get',
	'cosmosDbDatabases.getDefinition',
	'cosmosDbDatabases.list',
	'cosmosDbDatabases.update',
	'cosmosDbDatabases.updateDefinition',
	'customStreamConnectors.create',
	'customStreamConnectors.delete',
	'customStreamConnectors.get',
	'customStreamConnectors.getDefinition',
	'customStreamConnectors.list',
	'customStreamConnectors.update',
	'customStreamConnectors.updateDefinition',
	'dashboards.list',
	'dataAccessRoles.createOrUpdate',
	'dataAccessRoles.createOrUpdateSingle',
	'dataAccessRoles.delete',
	'dataAccessRoles.get',
	'dataAccessRoles.list',
	'dataAccessRoles.listPrincipalAccess',
	'dataAgents.create',
	'dataAgents.createStagingDatasource',
	'dataAgents.createStagingDatasourceFewshot',
	'dataAgents.delete',
	'dataAgents.deleteAllStagingDatasourceFewshots',
	'dataAgents.deleteStagingDatasource',
	'dataAgents.deleteStagingDatasourceElement',
	'dataAgents.deleteStagingDatasourceFewshot',
	'dataAgents.deleteStagingDatasourceTopic',
	'dataAgents.downloadFeedbackAttachments',
	'dataAgents.downloadPublishedDatasourceTopic',
	'dataAgents.downloadStagingDatasourceTopic',
	'dataAgents.formatStagingDatasourceTopic',
	'dataAgents.get',
	'dataAgents.getDefinition',
	'dataAgents.getFeedback',
	'dataAgents.getPublishedDatasource',
	'dataAgents.getPublishedDatasourceFewshot',
	'dataAgents.getPublishedSettings',
	'dataAgents.getStagingDatasource',
	'dataAgents.getStagingDatasourceFewshot',
	'dataAgents.getStagingSettings',
	'dataAgents.list',
	'dataAgents.listPublishedDatasourceElements',
	'dataAgents.listPublishedDatasourceFewshots',
	'dataAgents.listPublishedDatasourceTopics',
	'dataAgents.listPublishedDatasources',
	'dataAgents.listStagingDatasourceElements',
	'dataAgents.listStagingDatasourceFewshots',
	'dataAgents.listStagingDatasourceTopics',
	'dataAgents.listStagingDatasources',
	'dataAgents.publish',
	'dataAgents.resetStaging',
	'dataAgents.searchFeedback',
	'dataAgents.update',
	'dataAgents.updateDefinition',
	'dataAgents.updateStagingDatasource',
	'dataAgents.updateStagingDatasourceElement',
	'dataAgents.updateStagingDatasourceFewshot',
	'dataAgents.updateStagingSettings',
	'dataAgents.uploadStagingDatasourceTopic',
	'dataBuildToolJobs.create',
	'dataBuildToolJobs.delete',
	'dataBuildToolJobs.get',
	'dataBuildToolJobs.getDefinition',
	'dataBuildToolJobs.list',
	'dataBuildToolJobs.runOnDemandExecute',
	'dataBuildToolJobs.schedule',
	'dataBuildToolJobs.update',
	'dataBuildToolJobs.updateDefinition',
	'dataPipelines.create',
	'dataPipelines.delete',
	'dataPipelines.deleteExecuteSchedule',
	'dataPipelines.get',
	'dataPipelines.getDefinition',
	'dataPipelines.getExecuteJobInstance',
	'dataPipelines.getExecuteSchedule',
	'dataPipelines.list',
	'dataPipelines.listExecuteJobInstances',
	'dataPipelines.listExecuteSchedules',
	'dataPipelines.runOnDemandExecute',
	'dataPipelines.scheduleExecute',
	'dataPipelines.update',
	'dataPipelines.updateDefinition',
	'dataPipelines.updateExecuteSchedule',
	'dataflows.create',
	'dataflows.delete',
	'dataflows.discoverParameters',
	'dataflows.executeQuery',
	'dataflows.get',
	'dataflows.getDefinition',
	'dataflows.list',
	'dataflows.listUpgradeReadiness',
	'dataflows.runOnDemandApplyChanges',
	'dataflows.runOnDemandExecute',
	'dataflows.scheduleApplyChanges',
	'dataflows.scheduleExecute',
	'dataflows.update',
	'dataflows.updateDefinition',
	'dataflows.upgrade',
	'datamarts.list',
	'deploymentPipelines.addRoleAssignment',
	'deploymentPipelines.assignWorkspaceToStage',
	'deploymentPipelines.create',
	'deploymentPipelines.delete',
	'deploymentPipelines.deleteRoleAssignment',
	'deploymentPipelines.deployStageContent',
	'deploymentPipelines.get',
	'deploymentPipelines.getOperation',
	'deploymentPipelines.getStage',
	'deploymentPipelines.list',
	'deploymentPipelines.listOperations',
	'deploymentPipelines.listRoleAssignments',
	'deploymentPipelines.listStageItems',
	'deploymentPipelines.listStages',
	'deploymentPipelines.unassignWorkspaceFromStage',
	'deploymentPipelines.update',
	'deploymentPipelines.updateStage',
	'deploymentPlans.create',
	'deploymentPlans.delete',
	'deploymentPlans.get',
	'deploymentPlans.getDefinition',
	'deploymentPlans.list',
	'deploymentPlans.update',
	'deploymentPlans.updateDefinition',
	'digitalTwinBuilderFlows.create',
	'digitalTwinBuilderFlows.delete',
	'digitalTwinBuilderFlows.get',
	'digitalTwinBuilderFlows.getDefinition',
	'digitalTwinBuilderFlows.list',
	'digitalTwinBuilderFlows.update',
	'digitalTwinBuilderFlows.updateDefinition',
	'digitalTwinBuilders.create',
	'digitalTwinBuilders.delete',
	'digitalTwinBuilders.get',
	'digitalTwinBuilders.getDefinition',
	'digitalTwinBuilders.list',
	'digitalTwinBuilders.update',
	'digitalTwinBuilders.updateDefinition',
	'domains.get',
	'domains.list',
	'environments.cancelPublish',
	'environments.create',
	'environments.createCustomLivePoolSchedule',
	'environments.delete',
	'environments.deleteCustomLivePoolSchedule',
	'environments.deleteStagingCustomLibrary',
	'environments.exportPublishedExternalLibraries',
	'environments.exportStagingExternalLibraries',
	'environments.get',
	'environments.getCustomLivePoolSchedule',
	'environments.getDefinition',
	'environments.getPoolActivation',
	'environments.getPublishedSparkCompute',
	'environments.getStagingPublishLog',
	'environments.getStagingSparkCompute',
	'environments.importStagingExternalLibraries',
	'environments.list',
	'environments.listCustomLivePoolSchedules',
	'environments.listPoolActivations',
	'environments.listPublishedLibraries',
	'environments.listStagingLibraries',
	'environments.publish',
	'environments.removeStagingExternalLibrary',
	'environments.runOnDemandCustomLivePool',
	'environments.update',
	'environments.updateCustomLivePoolSchedule',
	'environments.updateDefinition',
	'environments.updateStagingSparkCompute',
	'environments.uploadStagingCustomLibrary',
	'eventSchemaSets.create',
	'eventSchemaSets.delete',
	'eventSchemaSets.get',
	'eventSchemaSets.getDefinition',
	'eventSchemaSets.list',
	'eventSchemaSets.update',
	'eventSchemaSets.updateDefinition',
	'eventhouses.create',
	'eventhouses.delete',
	'eventhouses.get',
	'eventhouses.getDefinition',
	'eventhouses.list',
	'eventhouses.update',
	'eventhouses.updateDefinition',
	'eventstreams.create',
	'eventstreams.delete',
	'eventstreams.get',
	'eventstreams.getDefinition',
	'eventstreams.getTopology',
	'eventstreams.getTopologyDestination',
	'eventstreams.getTopologyDestinationConnection',
	'eventstreams.getTopologySource',
	'eventstreams.getTopologySourceConnection',
	'eventstreams.list',
	'eventstreams.pauseTopology',
	'eventstreams.pauseTopologyDestination',
	'eventstreams.pauseTopologySource',
	'eventstreams.resumeTopology',
	'eventstreams.resumeTopologyDestination',
	'eventstreams.resumeTopologySource',
	'eventstreams.update',
	'eventstreams.updateDefinition',
	'externalDataShareInvitations.accept',
	'externalDataShareInvitations.get',
	'externalDataShares.create',
	'externalDataShares.delete',
	'externalDataShares.get',
	'externalDataShares.list',
	'externalDataShares.revoke',
	'folders.create',
	'folders.delete',
	'folders.get',
	'folders.list',
	'folders.move',
	'folders.update',
	'gateways.addRoleAssignment',
	'gateways.checkMemberStatus',
	'gateways.checkStatus',
	'gateways.create',
	'gateways.delete',
	'gateways.deleteMember',
	'gateways.deleteRoleAssignment',
	'gateways.get',
	'gateways.getRoleAssignment',
	'gateways.list',
	'gateways.listMembers',
	'gateways.listRoleAssignments',
	'gateways.restart',
	'gateways.shutdown',
	'gateways.update',
	'gateways.updateMember',
	'gateways.updateRoleAssignment',
	'git.commit',
	'git.connect',
	'git.createWorkspaceRelation',
	'git.deleteWorkspaceRelation',
	'git.disconnect',
	'git.getConnection',
	'git.getConnectionSettings',
	'git.getMyCredentials',
	'git.getStatus',
	'git.initializeConnection',
	'git.listWorkspaceRelations',
	'git.updateConnectionSettings',
	'git.updateFromRemote',
	'git.updateMyCredentials',
	'graphModels.create',
	'graphModels.delete',
	'graphModels.executeQuery',
	'graphModels.get',
	'graphModels.getDefinition',
	'graphModels.getQueryableGraphType',
	'graphModels.list',
	'graphModels.runOnDemandRefreshGraph',
	'graphModels.update',
	'graphModels.updateDefinition',
	'graphQLApis.create',
	'graphQLApis.delete',
	'graphQLApis.get',
	'graphQLApis.getDefinition',
	'graphQLApis.list',
	'graphQLApis.update',
	'graphQLApis.updateDefinition',
	'graphQuerySets.create',
	'graphQuerySets.delete',
	'graphQuerySets.get',
	'graphQuerySets.getDefinition',
	'graphQuerySets.list',
	'graphQuerySets.update',
	'graphQuerySets.updateDefinition',
	'items.assignIdentity',
	'items.bulkExportDefinitions',
	'items.bulkImportDefinitions',
	'items.bulkMove',
	'items.create',
	'items.delete',
	'items.get',
	'items.getDefinition',
	'items.getDownstreamRelations',
	'items.getUpstreamRelations',
	'items.list',
	'items.listConnections',
	'items.move',
	'items.update',
	'items.updateDefinition',
	'items.updateLogicalId',
	'jobs.cancelInstance',
	'jobs.createSchedule',
	'jobs.deleteSchedule',
	'jobs.getInstance',
	'jobs.getSchedule',
	'jobs.listInstances',
	'jobs.listSchedules',
	'jobs.run',
	'jobs.updateSchedule',
	'kqlDashboards.create',
	'kqlDashboards.delete',
	'kqlDashboards.get',
	'kqlDashboards.getDefinition',
	'kqlDashboards.list',
	'kqlDashboards.update',
	'kqlDashboards.updateDefinition',
	'kqlDatabases.create',
	'kqlDatabases.createShortcut',
	'kqlDatabases.delete',
	'kqlDatabases.deleteShortcut',
	'kqlDatabases.get',
	'kqlDatabases.getDefinition',
	'kqlDatabases.getShortcut',
	'kqlDatabases.list',
	'kqlDatabases.listShortcuts',
	'kqlDatabases.update',
	'kqlDatabases.updateDefinition',
	'kqlQuerysets.create',
	'kqlQuerysets.delete',
	'kqlQuerysets.get',
	'kqlQuerysets.getDefinition',
	'kqlQuerysets.list',
	'kqlQuerysets.update',
	'kqlQuerysets.updateDefinition',
	'lakehouses.create',
	'lakehouses.createMlvExecutionDefinition',
	'lakehouses.createRefreshMaterializedLakeViewsSchedule',
	'lakehouses.delete',
	'lakehouses.deleteMlvExecutionDefinition',
	'lakehouses.deleteRefreshMaterializedLakeViewsSchedule',
	'lakehouses.get',
	'lakehouses.getDefinition',
	'lakehouses.getLivySession',
	'lakehouses.getMlvExecutionDefinition',
	'lakehouses.list',
	'lakehouses.listLivySessions',
	'lakehouses.listMlvExecutionDefinitions',
	'lakehouses.listSemanticViews',
	'lakehouses.listTables',
	'lakehouses.loadSchemaTable',
	'lakehouses.loadTable',
	'lakehouses.publishSemanticViews',
	'lakehouses.runOnDemandRefreshMaterializedLakeViews',
	'lakehouses.runOnDemandTableMaintenance',
	'lakehouses.update',
	'lakehouses.updateDefinition',
	'lakehouses.updateMlvExecutionDefinition',
	'lakehouses.updateRefreshMaterializedLakeViewsSchedule',
	'managedPrivateEndpoints.create',
	'managedPrivateEndpoints.delete',
	'managedPrivateEndpoints.get',
	'managedPrivateEndpoints.list',
	'maps.create',
	'maps.delete',
	'maps.get',
	'maps.getDefinition',
	'maps.list',
	'maps.update',
	'maps.updateDefinition',
	'microsoftIq.amIInScope',
	'microsoftIq.retrieve',
	'mirroredAzureDatabricksCatalogs.create',
	'mirroredAzureDatabricksCatalogs.delete',
	'mirroredAzureDatabricksCatalogs.discoverCatalogs',
	'mirroredAzureDatabricksCatalogs.discoverSchemas',
	'mirroredAzureDatabricksCatalogs.discoverTables',
	'mirroredAzureDatabricksCatalogs.get',
	'mirroredAzureDatabricksCatalogs.getDefinition',
	'mirroredAzureDatabricksCatalogs.list',
	'mirroredAzureDatabricksCatalogs.refreshCatalogMetadata',
	'mirroredAzureDatabricksCatalogs.update',
	'mirroredAzureDatabricksCatalogs.updateDefinition',
	'mirroredCatalogs.create',
	'mirroredCatalogs.delete',
	'mirroredCatalogs.get',
	'mirroredCatalogs.getDefinition',
	'mirroredCatalogs.getMirroringStatus',
	'mirroredCatalogs.list',
	'mirroredCatalogs.listScopes',
	'mirroredCatalogs.listTables',
	'mirroredCatalogs.listTablesMirroringStatus',
	'mirroredCatalogs.refreshCatalogMetadata',
	'mirroredCatalogs.update',
	'mirroredCatalogs.updateDefinition',
	'mirroredDatabases.create',
	'mirroredDatabases.delete',
	'mirroredDatabases.get',
	'mirroredDatabases.getDefinition',
	'mirroredDatabases.getMirroringStatus',
	'mirroredDatabases.getTablesMirroringStatus',
	'mirroredDatabases.list',
	'mirroredDatabases.startMirroring',
	'mirroredDatabases.stopMirroring',
	'mirroredDatabases.update',
	'mirroredDatabases.updateDefinition',
	'mirroredWarehouses.list',
	'mlExperiments.create',
	'mlExperiments.delete',
	'mlExperiments.get',
	'mlExperiments.list',
	'mlExperiments.update',
	'mlModels.activateEndpointVersion',
	'mlModels.create',
	'mlModels.deactivateAllEndpointVersions',
	'mlModels.deactivateEndpointVersion',
	'mlModels.delete',
	'mlModels.get',
	'mlModels.getEndpoint',
	'mlModels.getEndpointVersion',
	'mlModels.list',
	'mlModels.listEndpointVersions',
	'mlModels.scoreEndpoint',
	'mlModels.scoreEndpointVersion',
	'mlModels.update',
	'mlModels.updateEndpoint',
	'mlModels.updateEndpointVersion',
	'monitoring.create',
	'monitoring.delete',
	'monitoring.disableDataCollection',
	'monitoring.enableDataCollection',
	'monitoring.get',
	'monitoring.getDefinition',
	'monitoring.listItems',
	'monitoring.update',
	'monitoring.updateDefinition',
	'mountedDataFactories.create',
	'mountedDataFactories.delete',
	'mountedDataFactories.get',
	'mountedDataFactories.getDefinition',
	'mountedDataFactories.list',
	'mountedDataFactories.update',
	'mountedDataFactories.updateDefinition',
	'notebooks.create',
	'notebooks.delete',
	'notebooks.get',
	'notebooks.getDefinition',
	'notebooks.getJobInstance',
	'notebooks.getLivySession',
	'notebooks.list',
	'notebooks.listLivySessions',
	'notebooks.runOnDemand',
	'notebooks.update',
	'notebooks.updateDefinition',
	'oneLakeLifecyclePolicy.export',
	'oneLakeLifecyclePolicy.import',
	'oneLakeSettings.get',
	'oneLakeSettings.modifyAccessTimeTracking',
	'oneLakeSettings.modifyDefaultTier',
	'oneLakeSettings.modifyDiagnostics',
	'oneLakeSettings.modifyFileSoftDelete',
	'oneLakeSettings.modifyImmutabilityPolicy',
	'ontologies.create',
	'ontologies.createVersion',
	'ontologies.delete',
	'ontologies.deleteVersion',
	'ontologies.get',
	'ontologies.getDefinition',
	'ontologies.getVersion',
	'ontologies.list',
	'ontologies.listVersions',
	'ontologies.restoreVersion',
	'ontologies.update',
	'ontologies.updateDefinition',
	'ontologies.updateVersion',
	'operations.getResult',
	'operations.getState',
	'operationsAgents.create',
	'operationsAgents.delete',
	'operationsAgents.get',
	'operationsAgents.getDefinition',
	'operationsAgents.list',
	'operationsAgents.update',
	'operationsAgents.updateDefinition',
	'orgAppAudiences.create',
	'orgAppAudiences.delete',
	'orgAppAudiences.get',
	'orgAppAudiences.getDefinition',
	'orgAppAudiences.list',
	'orgAppAudiences.update',
	'orgAppAudiences.updateDefinition',
	'orgApps.create',
	'orgApps.delete',
	'orgApps.get',
	'orgApps.getDefinition',
	'orgApps.list',
	'orgApps.update',
	'orgApps.updateDefinition',
	'paginatedReports.create',
	'paginatedReports.delete',
	'paginatedReports.get',
	'paginatedReports.getDefinition',
	'paginatedReports.list',
	'paginatedReports.update',
	'paginatedReports.updateDefinition',
	'plans.create',
	'plans.delete',
	'plans.get',
	'plans.getDefinition',
	'plans.list',
	'plans.update',
	'plans.updateDefinition',
	'playbooks.addSectionRoleAssignment',
	'playbooks.create',
	'playbooks.createOrUpdateContext',
	'playbooks.createOrUpdateGroup',
	'playbooks.createOrUpdateSection',
	'playbooks.delete',
	'playbooks.deleteContext',
	'playbooks.deleteGroup',
	'playbooks.deleteSection',
	'playbooks.deleteSectionRoleAssignment',
	'playbooks.get',
	'playbooks.getContext',
	'playbooks.getContextContent',
	'playbooks.getDefinition',
	'playbooks.getGroup',
	'playbooks.getSection',
	'playbooks.getUserPreference',
	'playbooks.list',
	'playbooks.listGroups',
	'playbooks.listSectionRoleAssignments',
	'playbooks.update',
	'playbooks.updateContext',
	'playbooks.updateDefinition',
	'playbooks.updateSectionRoleAssignment',
	'playbooks.updateUserPreference',
	'policySets.activate',
	'policySets.create',
	'policySets.createPolicyRule',
	'policySets.deactivate',
	'policySets.delete',
	'policySets.deletePolicyRule',
	'policySets.get',
	'policySets.getActiveForCapacity',
	'policySets.getDefinition',
	'policySets.getPolicyRule',
	'policySets.list',
	'policySets.listPolicyRules',
	'policySets.replacePolicyRulesByPolicy',
	'policySets.update',
	'policySets.updateDefinition',
	'policySets.updatePolicyRule',
	'postgreSqlDatabases.create',
	'postgreSqlDatabases.delete',
	'postgreSqlDatabases.get',
	'postgreSqlDatabases.getDefinition',
	'postgreSqlDatabases.list',
	'postgreSqlDatabases.update',
	'postgreSqlDatabases.updateDefinition',
	'realTimeIntelligence.nlToKql',
	'recoverableItems.delete',
	'recoverableItems.list',
	'recoverableItems.recover',
	'reflexes.create',
	'reflexes.delete',
	'reflexes.get',
	'reflexes.getDefinition',
	'reflexes.list',
	'reflexes.queryActivations',
	'reflexes.update',
	'reflexes.updateDefinition',
	'reports.create',
	'reports.delete',
	'reports.get',
	'reports.getDefinition',
	'reports.list',
	'reports.update',
	'reports.updateDefinition',
	'semanticModels.bindConnection',
	'semanticModels.create',
	'semanticModels.delete',
	'semanticModels.get',
	'semanticModels.getDefinition',
	'semanticModels.list',
	'semanticModels.update',
	'semanticModels.updateDefinition',
	'shareSubscriptions.create',
	'shareSubscriptions.delete',
	'shareSubscriptions.get',
	'shareSubscriptions.list',
	'shareSubscriptions.listAssets',
	'shareSubscriptions.listSharePolicies',
	'shareSubscriptions.synchronize',
	'shareSubscriptions.update',
	'shares.bulkAddAssets',
	'shares.bulkAddPolicies',
	'shares.bulkAddRecipients',
	'shares.bulkRemoveAssets',
	'shares.bulkRemovePolicies',
	'shares.bulkRemoveRecipients',
	'shares.create',
	'shares.delete',
	'shares.get',
	'shares.getDefinition',
	'shares.initialize',
	'shares.list',
	'shares.listAssets',
	'shares.listPolicies',
	'shares.listRecipients',
	'shares.preview',
	'shares.update',
	'shares.updateDefinition',
	'shares.updatePolicies',
	'shortcuts.create',
	'shortcuts.createMany',
	'shortcuts.delete',
	'shortcuts.get',
	'shortcuts.list',
	'shortcuts.resetCache',
	'snowflakeDatabases.create',
	'snowflakeDatabases.delete',
	'snowflakeDatabases.get',
	'snowflakeDatabases.getDefinition',
	'snowflakeDatabases.list',
	'snowflakeDatabases.update',
	'snowflakeDatabases.updateDefinition',
	'spark.createCapacityCustomPool',
	'spark.createWorkspaceCustomPool',
	'spark.deleteCapacityCustomPool',
	'spark.deleteWorkspaceCustomPool',
	'spark.getCapacityCustomPool',
	'spark.getCapacitySettings',
	'spark.getWorkspaceCustomPool',
	'spark.getWorkspaceSettings',
	'spark.listCapacityCustomPools',
	'spark.listLivySessions',
	'spark.listWorkspaceCustomPools',
	'spark.updateCapacityCustomPool',
	'spark.updateCapacitySettings',
	'spark.updateWorkspaceCustomPool',
	'spark.updateWorkspaceSettings',
	'sparkJobDefinitions.create',
	'sparkJobDefinitions.delete',
	'sparkJobDefinitions.get',
	'sparkJobDefinitions.getDefinition',
	'sparkJobDefinitions.getLivySession',
	'sparkJobDefinitions.list',
	'sparkJobDefinitions.listLivySessions',
	'sparkJobDefinitions.runOnDemand',
	'sparkJobDefinitions.update',
	'sparkJobDefinitions.updateDefinition',
	'sqlDatabases.create',
	'sqlDatabases.delete',
	'sqlDatabases.get',
	'sqlDatabases.getComputeSettings',
	'sqlDatabases.getDefinition',
	'sqlDatabases.getSqlAuditSettings',
	'sqlDatabases.list',
	'sqlDatabases.listRestorableDeletedDatabases',
	'sqlDatabases.resizeCompute',
	'sqlDatabases.revalidateCmk',
	'sqlDatabases.startMirroring',
	'sqlDatabases.stopMirroring',
	'sqlDatabases.update',
	'sqlDatabases.updateDefinition',
	'sqlDatabases.updateSqlAuditSettings',
	'sqlEndpoints.getConnectionString',
	'sqlEndpoints.getMetadataSyncMigrationStatus',
	'sqlEndpoints.getSqlAuditSettings',
	'sqlEndpoints.list',
	'sqlEndpoints.preflightMetadataSyncUpgrade',
	'sqlEndpoints.refreshMetadata',
	'sqlEndpoints.setAuditActionsAndGroups',
	'sqlEndpoints.updateSqlAuditSettings',
	'sqlEndpoints.upgradeMetadataSync',
	'surgeProtection.createActorAutoDetectionRule',
	'surgeProtection.createBlockedActor',
	'surgeProtection.createMissionCriticalActor',
	'surgeProtection.deleteActorAutoDetectionRule',
	'surgeProtection.deleteBlockedActor',
	'surgeProtection.deleteMissionCriticalActor',
	'surgeProtection.get',
	'surgeProtection.getActorAutoDetectionRule',
	'surgeProtection.getBlockedActor',
	'surgeProtection.getMissionCriticalActor',
	'surgeProtection.listActorAutoDetectionRules',
	'surgeProtection.listBlockedActors',
	'surgeProtection.listMissionCriticalActors',
	'surgeProtection.update',
	'surgeProtection.updateActorAutoDetectionRule',
	'surgeProtection.updateBlockedActor',
	'tags.apply',
	'tags.list',
	'tags.unapply',
	'userDataFunctions.create',
	'userDataFunctions.delete',
	'userDataFunctions.get',
	'userDataFunctions.getDefinition',
	'userDataFunctions.list',
	'userDataFunctions.update',
	'userDataFunctions.updateDefinition',
	'variableLibraries.create',
	'variableLibraries.delete',
	'variableLibraries.get',
	'variableLibraries.getDefinition',
	'variableLibraries.list',
	'variableLibraries.update',
	'variableLibraries.updateDefinition',
	'warehouseSnapshots.create',
	'warehouseSnapshots.delete',
	'warehouseSnapshots.get',
	'warehouseSnapshots.list',
	'warehouseSnapshots.update',
	'warehouses.create',
	'warehouses.createRestorePoint',
	'warehouses.delete',
	'warehouses.deleteRestorePoint',
	'warehouses.get',
	'warehouses.getConnectionString',
	'warehouses.getDefinition',
	'warehouses.getRestorePoint',
	'warehouses.getSqlAuditSettings',
	'warehouses.getSqlPoolsConfiguration',
	'warehouses.list',
	'warehouses.listRestorePoints',
	'warehouses.restoreToRestorePoint',
	'warehouses.setAuditActionsAndGroups',
	'warehouses.update',
	'warehouses.updateDefinition',
	'warehouses.updateRestorePoint',
	'warehouses.updateSqlAuditSettings',
	'warehouses.updateSqlPoolsConfiguration',
	'workspaces.addRoleAssignment',
	'workspaces.applyTags',
	'workspaces.assignCapacity',
	'workspaces.assignDomain',
	'workspaces.assignEncryption',
	'workspaces.create',
	'workspaces.delete',
	'workspaces.deleteRoleAssignment',
	'workspaces.deprovisionIdentity',
	'workspaces.get',
	'workspaces.getEncryption',
	'workspaces.getFirewallRules',
	'workspaces.getGitOutboundPolicy',
	'workspaces.getInboundAzureResourceRules',
	'workspaces.getInboundExternalDataSharesPolicy',
	'workspaces.getNetworkCommunicationPolicy',
	'workspaces.getOutboundCloudConnectionRules',
	'workspaces.getOutboundGatewayRules',
	'workspaces.getRoleAssignment',
	'workspaces.list',
	'workspaces.listRoleAssignments',
	'workspaces.provisionIdentity',
	'workspaces.resetEncryption',
	'workspaces.setFirewallRules',
	'workspaces.setGitOutboundPolicy',
	'workspaces.setInboundAzureResourceRules',
	'workspaces.setInboundExternalDataSharesPolicy',
	'workspaces.setNetworkCommunicationPolicy',
	'workspaces.setOutboundCloudConnectionRules',
	'workspaces.setOutboundGatewayRules',
	'workspaces.unapplyTags',
	'workspaces.unassignCapacity',
	'workspaces.unassignDomain',
	'workspaces.update',
	'workspaces.updateRoleAssignment',
] as const;

export type MicrosoftFabricOperationId =
	(typeof MICROSOFTFABRIC_OPERATION_IDS)[number];

/** The response for accepting an external data share invitation. */
export type MicrosoftFabricAcceptExternalDataShareInvitationResponse = {
	/** A list of shortcuts that were created by accepting an external data share invitation. */
	value?: Array<MicrosoftFabricExternalDataShareShortcutInfo> | null;
};

/** Access details for the given user. */
export type MicrosoftFabricAccessEntity = {
	/** Entity name. */
	displayName?: string | null;
	/** The object ID of the entity. */
	id?: string | null;
	/** Entity category such as item. */
	category?: MicrosoftFabricCategory | null;
	/** Entity type. */
	type?: string | null;
	/** Item permissions. */
	itemAccessDetails?: MicrosoftFabricItemAccessDetail | null;
};

/** A list of entities and permissions. */
export type MicrosoftFabricAccessEntityResponse =
	MicrosoftFabricPaginatedResponse & {
		/** A list of users with access to an entity. */
		accessEntities?: Array<MicrosoftFabricAccessEntity> | null;
	};

/** The access keys. */
export type MicrosoftFabricAccessKeys = {
	/** The primary key. */
	primaryKey?: string | null;
	/** The secondary key. */
	secondaryKey?: string | null;
	/** The primary connection string. */
	primaryConnectionString?: string | null;
	/** The secondary connection string. */
	secondaryConnectionString?: string | null;
};

/** The status of OneLake access time tracking. When enabled, Azure Storage updates the LastAccessTime property on file reads and writes. Additional status values may be added over time. Enabled: Access time tracking is enabled. Azure Storage updates LastAccessTime on file reads and writes; Disabled: Access time tracking is disabled. LastAccessTime is not updated on file access. */
export type MicrosoftFabricAccessTimeTrackingStatus = string;

/** Describes a column in the activations query result table. */
export type MicrosoftFabricActivationsColumn = {
	/** The name of the column. */
	columnName?: string | null;
	/** The KQL scalar data type of the column. */
	columnType?: MicrosoftFabricKustoScalarDataType | null;
};

/** A single result table returned by an activations query. */
export type MicrosoftFabricActivationsTable = {
	/** The name of the result table. For a standard query, the primary result table is named `PrimaryResult`. */
	tableName?: string | null;
	/** An array describing the columns of the result table. */
	columns?: Array<MicrosoftFabricActivationsColumn> | null;
	/** An array of row arrays. Each inner array contains values positionally aligned with the columns array. */
	rows?: Array<Array<MicrosoftFabricJsonValue>> | null;
};

/** Activator destination properties. */
export type MicrosoftFabricActivatorDestinationProperties = {
	/** The Activator workspace identifier. */
	workspaceId?: string | null;
	/** The Activator item identifier. */
	itemId?: string | null;
	inputSerialization?: MicrosoftFabricSerializationInfoVariants | null;
};

/** Activator destination response. */
export type MicrosoftFabricActivatorDestinationResponse =
	MicrosoftFabricDestinationResponse & {
		type?: string | null;
	} & {
		/** The properties of the Activator destination. */
		properties?: MicrosoftFabricActivatorDestinationProperties | null;
	};

/** The active policy set response. */
export type MicrosoftFabricActivePolicySetResponse = {
	/** The policy set ID. */
	id?: string | null;
	/** The policy set display name. */
	displayName?: string | null;
	/** The policy set description. */
	description?: string | null;
	/** The ID of the workspace that contains the policy set. */
	workspaceId?: string | null;
};

/** The active policy set response. */
export type MicrosoftFabricActivePolicySetWithRulesResponse = {
	/** The policy set ID. */
	id?: string | null;
	/** The policy set display name. */
	displayName?: string | null;
	/** The policy set description. */
	description?: string | null;
	/** The workspace ID. */
	workspaceId?: string | null;
	/** A list of policy rules. */
	policyRules?: Array<MicrosoftFabricPolicyRule> | null;
};

/** An actor auto-detection rule on a capacity. */
export type MicrosoftFabricActorAutoDetectionRule = {
	/** The actor auto-detection rule ID. */
	id?: string | null;
	/** The actors that are subject to the rule. */
	actorsSubjectToRule?: MicrosoftFabricActorAutoDetectionRuleActorsSubjectToRuleVariants | null;
	/** The capacity unit consumption threshold per actor as a percentage of total capacity units over a rolling 24-hour window. */
	capacityUnitsConsumptionThresholdPercentage?: number | null;
	/** The duration for which an automatically blocked actor remains blocked. */
	blockDuration?: MicrosoftFabricActorAutoDetectionRuleBlockDurationVariants | null;
};

/** The base type that identifies which actors are subject to an actor auto-detection rule. */
export type MicrosoftFabricActorAutoDetectionRuleActorsSubjectToRule = {
	/** The kind of actors that are subject to the rule. */
	type?: MicrosoftFabricActorAutoDetectionRuleActorsSubjectToRuleKind | null;
};

/** The kind of actors that are subject to an actor auto-detection rule. Additional actor auto-detection rule actors subject to rule kinds may be added over time. AllWorkspaces: All workspaces on the capacity are subject to the rule. */
export type MicrosoftFabricActorAutoDetectionRuleActorsSubjectToRuleKind =
	string;

/** The base type that identifies which actors are subject to an actor auto-detection rule. */
export type MicrosoftFabricActorAutoDetectionRuleActorsSubjectToRuleVariants =
	MicrosoftFabricActorAutoDetectionRuleAllWorkspaces;

/** An actor selection that applies an actor auto-detection rule to all workspaces on the capacity. */
export type MicrosoftFabricActorAutoDetectionRuleAllWorkspaces =
	MicrosoftFabricActorAutoDetectionRuleActorsSubjectToRule & {
		type?: string | null;
	};

/** The base type that describes how long an automatically blocked actor remains blocked. */
export type MicrosoftFabricActorAutoDetectionRuleBlockDuration = {
	/** The kind of block duration. */
	type?: MicrosoftFabricActorAutoDetectionRuleBlockDurationKind | null;
};

/** The kind of block duration for an actor auto-detection rule. Additional actor auto-detection rule block duration kinds may be added over time. Indefinite: The actor remains blocked until manually unblocked by an admin; Hours: The actor remains blocked for a specified number of hours. */
export type MicrosoftFabricActorAutoDetectionRuleBlockDurationKind = string;

/** The base type that describes how long an automatically blocked actor remains blocked. */
export type MicrosoftFabricActorAutoDetectionRuleBlockDurationVariants =
	| MicrosoftFabricActorAutoDetectionRuleIndefiniteBlockDuration
	| MicrosoftFabricActorAutoDetectionRuleHoursBlockDuration;

/** An actor auto-detection rule block duration measured in hours. */
export type MicrosoftFabricActorAutoDetectionRuleHoursBlockDuration =
	MicrosoftFabricActorAutoDetectionRuleBlockDuration & {
		type?: string | null;
	} & {
		/** The number of hours the actor remains blocked. */
		hours?: number | null;
	};

/** An actor auto-detection rule block duration that remains in effect until an admin manually unblocks the actor. */
export type MicrosoftFabricActorAutoDetectionRuleIndefiniteBlockDuration =
	MicrosoftFabricActorAutoDetectionRuleBlockDuration & {
		type?: string | null;
	};

/** An object containing the properties of the target ADLS Gen2 data source. */
export type MicrosoftFabricAdlsGen2 = {
	/** Specifies the location of the target ADLS container. The URI must be in the format https://[account-name].dfs.core.windows.net where [account-name] is the name of the target ADLS account. */
	location?: string | null;
	/** Specifies the container and subfolder within the ADLS account where the target folder is located. Must be of the format [container]/[subfolder] where [container] is the name of the container that holds the files and folders; [subfolder] is the name of the subfolder within the container (optional). For example: /mycontainer/mysubfolder */
	subpath?: string | null;
	/** A string representing the connection that is bound with the shortcut. The connectionId is a unique identifier used to establish a connection between the shortcut and the target datasource. To find this connection ID, first create a cloud connection to be used by the shortcut when connecting to the ADLS data location. Open the cloud connection's Settings view and copy the connection ID; this is ... */
	connectionId?: string | null;
};

/** Represents a tag. */
export type MicrosoftFabricAdminTagInfo = {
	/** The tag object ID. */
	id?: string | null;
	/** The name of the tag. */
	displayName?: string | null;
	scope?: MicrosoftFabricTagScopeVariants | null;
};

/** A response wrapper for a list of tags. */
export type MicrosoftFabricAdminTagsInfo = MicrosoftFabricPaginatedResponse & {
	/** An array of tags */
	value?: Array<MicrosoftFabricAdminTagInfo> | null;
};

/** An advanced condition applied to incoming business events. */
export type MicrosoftFabricAdvancedFilter = {
	/** The advanced-filter comparison operator. */
	operatorType?: MicrosoftFabricAdvancedFilterOperatorType | null;
	/** The event attribute or nested event-data path examined by the condition, such as `subject` or `data.order.total`. */
	key?: string | null;
};

/** The supported advanced-filter operator. Additional AdvancedFilterOperatorType types may be added over time. */
export type MicrosoftFabricAdvancedFilterOperatorType = string;

/** An advanced condition applied to incoming business events. */
export type MicrosoftFabricAdvancedFilterVariants =
	| MicrosoftFabricNumberInAdvancedFilter
	| MicrosoftFabricNumberNotInAdvancedFilter
	| MicrosoftFabricNumberLessThanAdvancedFilter
	| MicrosoftFabricNumberLessThanOrEqualsAdvancedFilter
	| MicrosoftFabricNumberGreaterThanAdvancedFilter
	| MicrosoftFabricNumberGreaterThanOrEqualsAdvancedFilter
	| MicrosoftFabricNumberInRangeAdvancedFilter
	| MicrosoftFabricNumberNotInRangeAdvancedFilter
	| MicrosoftFabricBoolEqualsAdvancedFilter
	| MicrosoftFabricStringInAdvancedFilter
	| MicrosoftFabricStringNotInAdvancedFilter
	| MicrosoftFabricStringBeginsWithAdvancedFilter
	| MicrosoftFabricStringNotBeginsWithAdvancedFilter
	| MicrosoftFabricStringEndsWithAdvancedFilter
	| MicrosoftFabricStringNotEndsWithAdvancedFilter
	| MicrosoftFabricStringContainsAdvancedFilter
	| MicrosoftFabricStringNotContainsAdvancedFilter
	| MicrosoftFabricIsNullOrUndefinedAdvancedFilter
	| MicrosoftFabricIsNotNullAdvancedFilter;

/** Aggregate operator. */
export type MicrosoftFabricAggregateOperator =
	MicrosoftFabricEventstreamOperator & {
		type?: string | null;
	} & {
		/** Aggregate operator properties. */
		properties?: MicrosoftFabricAggregateOperatorProperties | null;
	};

/** Aggregate operator properties. */
export type MicrosoftFabricAggregateOperatorProperties = {
	/** A list of the aggregations. */
	aggregations?: Array<MicrosoftFabricInColumnAggregation> | null;
};

/** Represents an aggregation on a column. */
export type MicrosoftFabricAggregation = {
	/** The aggregation function. Average: Average aggregation function; Count: Count aggregation function; Maximum: Maximum aggregation function; Minimum: Minimum aggregation function; PercentileContinuous: PercentileContinuous aggregation function; PercentileDiscrete: PercentileDiscrete aggregation function; StandardDeviation: StandardDeviation aggregation function; StandardDeviationPopulation: Stand... */
	aggregationFunction?: string | null;
	/** A list of the arguments for the aggregation. */
	arguments?: Array<{ [key: string]: MicrosoftFabricJsonValue }> | null;
	column?: MicrosoftFabricColumnReferenceExpression | null;
	/** The alias of the aggregation. */
	alias?: string | null;
};

/** Apache Airflow compute configuration response. */
export type MicrosoftFabricAirflowComputeResponse = {
	/** The pool template ID. */
	poolTemplateId?: string | null;
	/** The pool template name. */
	poolTemplateName?: string | null;
	/** The node size. */
	nodeSize?: MicrosoftFabricNodeSize | null;
	/** Compute scalability settings. */
	computeScalability?: MicrosoftFabricComputeScalability | null;
	/** The Apache Airflow job version. */
	apacheAirflowJobVersion?: string | null;
	/** The Apache Airflow job version details. */
	apacheAirflowJobVersionDetails?: MicrosoftFabricApacheAirflowJobVersionDetails | null;
	/** The availability zones status. */
	availabilityZones?: MicrosoftFabricAvailabilityZonesStatus | null;
	/** The shutdown policy. */
	shutdownPolicy?: MicrosoftFabricShutdownPolicy | null;
};

/** Apache Airflow environment settings response. */
export type MicrosoftFabricAirflowEnvironmentSettingsResponse = {
	/** Environment variables configured for the Airflow environment. */
	environmentVariables?: Array<MicrosoftFabricNameValuePair> | null;
	/** Airflow configuration overrides. */
	airflowConfigurationOverrides?: Array<MicrosoftFabricNameValuePair> | null;
	/** The triggerers status for the Airflow environment. When set to `Disabled`, triggerers do not run. When set to `Enabled`, triggerers resume running. Disabling triggerers does not delete any environment settings. */
	triggerers?: MicrosoftFabricTriggerersStatus | null;
};

/** Apache Airflow environment status. Additional statuses may be added over time. Initial: The environment for the Airflow is initializing; Starting: The environment for the Airflow is starting; Started: The environment for the Airflow is running; Stopping: The environment for the Airflow is stopping; Stopped: The environment for the Airflow is stopped; Upgrading: The environment for the Airflow i... */
export type MicrosoftFabricAirflowEnvironmentStatus = string;

/** Apache Airflow environment status response. */
export type MicrosoftFabricAirflowEnvironmentStatusResponse = {
	/** The Apache Airflow environment status. */
	status?: MicrosoftFabricAirflowEnvironmentStatus | null;
};

/** Apache Airflow libraries response. */
export type MicrosoftFabricAirflowLibrariesResponse =
	MicrosoftFabricPaginatedResponse & {
		/** A list of installed libraries. */
		value?: Array<MicrosoftFabricAirflowLibrary> | null;
	};

/** Apache Airflow library. */
export type MicrosoftFabricAirflowLibrary = {
	/** The library name. */
	name?: string | null;
	/** The library type. */
	libraryType?: MicrosoftFabricLibraryType | null;
	/** The library source. */
	source?: MicrosoftFabricLibrarySource | null;
	/** The library version. */
	version?: string | null;
};

/** Apache Airflow pool template. */
export type MicrosoftFabricAirflowPoolTemplate = {
	/** The pool template ID. */
	id?: string | null;
	/** The pool template name. */
	name?: string | null;
	/** The node size. */
	nodeSize?: MicrosoftFabricNodeSize | null;
	/** The shutdown policy. */
	shutdownPolicy?: MicrosoftFabricShutdownPolicy | null;
	/** Compute scalability settings. */
	computeScalability?: MicrosoftFabricComputeScalability | null;
	/** The Apache Airflow job version. */
	apacheAirflowJobVersion?: string | null;
};

export type MicrosoftFabricAirflowPoolTemplates =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Apache Airflow pool templates. */
		value?: Array<MicrosoftFabricAirflowPoolTemplate> | null;
	};

/** Apache Airflow workspace settings. */
export type MicrosoftFabricAirflowWorkspaceSettings = {
	/** The default pool template ID for the workspace. */
	defaultPoolTemplateId?: string | null;
};

/** Allow effect. */
export type MicrosoftFabricAllowEffect = MicrosoftFabricEffect & {
	type?: string | null;
};

/** The response indicating whether Microsoft IQ holds organizational context that the caller is entitled to see. */
export type MicrosoftFabricAmIInScopeResponse = {
	/** Whether Microsoft IQ holds at least one piece of organizational context that the caller is entitled to see. A value of `true` doesn't guarantee that a particular query will match anything. A value of `false` means no such context exists and is never returned because of an error. */
	inScope?: boolean | null;
};

/** Amazon Kinesis source properties. */
export type MicrosoftFabricAmazonKinesisSourceProperties = {
	/** The Amazon Kinesis data connection identifier. */
	dataConnectionId?: string | null;
	/** The Amazon Kinesis region name. Additional regions may be added over time. */
	region?: string | null;
	/** The start position in the stream. Latest: Start from the latest record; TrimHorizon: Start from the last untrimmed record; AtTimestamp: Start from a specific timestamp. */
	startPosition?: string | null;
	/** The start timestamp in ISO 8601 format (for example, '2024-01-15T10:30:00Z'). Required when `startPosition` is `AtTimestamp`. */
	startTimestamp?: string | null;
};

/** Amazon Kinesis source properties response. */
export type MicrosoftFabricAmazonKinesisSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Amazon Kinesis source. */
		properties?: MicrosoftFabricAmazonKinesisSourceProperties | null;
	};

/** Amazon MSK Kafka source properties. */
export type MicrosoftFabricAmazonMSKKafkaSourceProperties =
	MicrosoftFabricBaseKafkaSourceProperties & {
		/** The SASL mechanism. Additional SASL mechanisms may be added over time. PLAIN: The SASL mechanism is PLAIN; SCRAM-SHA-256: The SASL mechanism is SCRAM-SHA-256; SCRAM-SHA-512: The SASL mechanism is SCRAM-SHA-512. */
		saslMechanism?: string | null;
		/** The security protocol. SASL_PLAINTEXT: The security protocol is SASL_PLAINTEXT; PLAINTEXT: The security protocol is PLAINTEXT; SASL_SSL: The security protocol is SASL_SSL; SSL: The security protocol is SSL. */
		securityProtocol?: string | null;
	};

/** Amazon MSK Kafka source response. */
export type MicrosoftFabricAmazonMSKKafkaSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Amazon MSK Kafka source. */
		properties?: MicrosoftFabricAmazonMSKKafkaSourceProperties | null;
	};

/** An object containing the properties of the target Amazon S3 data source. */
export type MicrosoftFabricAmazonS3 = {
	/** HTTP URL that points to the target bucket in S3. The URL should be in the format https://[bucket-name].s3.[region-code].amazonaws.com, where "bucket-name" is the name of the S3 bucket you want to point to, and "region-code" is the code for the region where the bucket is located. For example: https://my-s3-bucket.s3.us-west-2.amazonaws.com */
	location?: string | null;
	/** Specifies a target folder or subfolder within the S3 bucket. */
	subpath?: string | null;
	/** A string representing the connection that is bound with the shortcut. The connectionId is a unique identifier used to establish a connection between the shortcut and the target datasource. To find this connection ID, first create a cloud connection to be used by the shortcut when connecting to the Amazon S3 data location. Open the cloud connection's Settings view and copy the connection ID; thi... */
	connectionId?: string | null;
};

/** A AnomalyDetector object. */
export type MicrosoftFabricAnomalyDetector = MicrosoftFabricCommonItem;

/** AnomalyDetector definition object. Refer to this article for more details on the structure of the AnomalyDetector definition. */
export type MicrosoftFabricAnomalyDetectorDefinition = {
	/** The format of the anomaly detector definition. Additional `format` types may be added over time. AnomalyDetectorV1: Custom format for the AnomalyDetector definition, specifically designed to support CI/CD scenarios in Fabric. See AnomalyDetector - AnomalyDetectorV1 specification for more details. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricAnomalyDetectorDefinitionPart> | null;
};

/** AnomalyDetector definition part object. */
export type MicrosoftFabricAnomalyDetectorDefinitionPart = {
	/** The AnomalyDetector definition part path. */
	path?: string | null;
	/** The AnomalyDetector definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** AnomalyDetector definition response. */
export type MicrosoftFabricAnomalyDetectorDefinitionResponse = {
	definition?: MicrosoftFabricAnomalyDetectorDefinition | null;
};

/** A list of Collection Names. */
export type MicrosoftFabricAnomalyDetectors =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Collection Names. */
		value?: Array<MicrosoftFabricAnomalyDetector> | null;
	};

/** Credentials for Anonymous CredentialType. */
export type MicrosoftFabricAnonymousCredentials = MicrosoftFabricCredentials & {
	credentialType?: string | null;
};

/** Predicate that matches when any of the provided values match. */
export type MicrosoftFabricAnyOfPredicate = MicrosoftFabricPredicate & {
	operator?: string | null;
} & {
	/** List of values to compare against the targeted property. */
	values?: Array<string> | null;
};

/** An Apache Airflow job object. */
export type MicrosoftFabricApacheAirflowJob = MicrosoftFabricCommonItem;

/** Apache Airflow job public definition object. */
export type MicrosoftFabricApacheAirflowJobDefinition = {
	/** The format of the Apache Airflow job definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricApacheAirflowJobDefinitionPart> | null;
};

/** Apache Airflow job public definition part object. */
export type MicrosoftFabricApacheAirflowJobDefinitionPart = {
	/** The public definition part path. */
	path?: string | null;
	/** The public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Apache Airflow job public definition response. */
export type MicrosoftFabricApacheAirflowJobDefinitionResponse = {
	definition?: MicrosoftFabricApacheAirflowJobDefinition | null;
};

/** Apache Airflow job file metadata. */
export type MicrosoftFabricApacheAirflowJobFileMetadata = {
	/** The file path relative to the Apache Airflow job root. It must begin with either 'dags/' or 'plugins/' (for example, `dags/example_dag.py`). */
	filePath?: string | null;
	/** The file size, in bytes. */
	sizeInBytes?: number | null;
};

/** A list of Apache Airflow job files. */
export type MicrosoftFabricApacheAirflowJobFiles =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Apache Airflow job files. */
		value?: Array<MicrosoftFabricApacheAirflowJobFileMetadata> | null;
	};

/** Apache Airflow job version details. */
export type MicrosoftFabricApacheAirflowJobVersionDetails = {
	/** The Apache Airflow version. */
	apacheAirflowVersion?: string | null;
	/** The Python version. */
	pythonVersion?: string | null;
};

/** A list of Apache Airflow job objects. */
export type MicrosoftFabricApacheAirflowJobs =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Apache Airflow job objects. */
		value?: Array<MicrosoftFabricApacheAirflowJob> | null;
	};

/** Apache Kafka source properties. */
export type MicrosoftFabricApacheKafkaSourceProperties =
	MicrosoftFabricBaseKafkaSourceProperties & {
		/** The SASL mechanism. Additional SASL mechanisms may be added over time. PLAIN: The SASL mechanism is PLAIN; SCRAM-SHA-256: The SASL mechanism is SCRAM-SHA-256; SCRAM-SHA-512: The SASL mechanism is SCRAM-SHA-512. */
		saslMechanism?: string | null;
		/** The security protocol. SASL_PLAINTEXT: The security protocol is SASL_PLAINTEXT; PLAINTEXT: The security protocol is PLAINTEXT; SASL_SSL: The security protocol is SASL_SSL; SSL: The security protocol is SSL. */
		securityProtocol?: string | null;
	};

/** Apache Kafka source response. */
export type MicrosoftFabricApacheKafkaSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Apache Kafka source. */
		properties?: MicrosoftFabricApacheKafkaSourceProperties | null;
	};

/** An AppBackend object. */
export type MicrosoftFabricAppBackend = MicrosoftFabricCommonItem;

/** A list of AppBackends. */
export type MicrosoftFabricAppBackends = MicrosoftFabricPaginatedResponse & {
	/** A list of AppBackends. */
	value?: Array<MicrosoftFabricAppBackend> | null;
};

/** Represents an applied tag. */
export type MicrosoftFabricAppliedTag = {
	/** The tag ID. */
	id?: string | null;
	/** The name of the tag. */
	displayName?: string | null;
};

/** A connection role. Additional connection roles may be added over time. Owner: Enables the principal to gain ownership of the connection. The principal is initially assigned the 'PendingOwner' role and to complete the transition to 'Owner', the principal must update the connection credentials using Update Connection API. */
export type MicrosoftFabricAssignableAdminConnectionRole = string;

/** A connection role that can be assigned to a principal. Additional connection roles may be added over time. User: Enables user access for the connection; UserWithReshare: Enables user with resharing access for the connection; Owner: Enables ownership access for the connection. */
export type MicrosoftFabricAssignableConnectionRole = string;

/** Audit settings state. Additional AuditSettingsState may be added over time. Enabled: Enable the SQL audit; Disabled: Disable the SQL audit. */
export type MicrosoftFabricAuditSettingsState = string;

/** Autoscale properties. */
export type MicrosoftFabricAutoScaleProperties = {
	/** The status of the auto scale. False - Disabled, true - Enabled. */
	enabled?: boolean | null;
	/** The minimum node count. */
	minNodeCount?: number | null;
	/** The maximum node count. */
	maxNodeCount?: number | null;
};

/** Enable or disable automatic synchronization for the catalog. When enabled, all metadata changes, including schemas and tables, are automatically synchronized every 15 minutes. When disabled, users must manually refresh the metadata. This setting can only be modified during an update request. Additional `autoSync` types may be added over time. Enabled: Automatic synchronization is enabled; Disab... */
export type MicrosoftFabricAutoSync = string;

/** Automatic Git credentials. */
export type MicrosoftFabricAutomaticGitCredentials =
	MicrosoftFabricGitCredentials & {
		source?: string | null;
	};

/** Automatic Git credentials. */
export type MicrosoftFabricAutomaticGitCredentialsResponse =
	MicrosoftFabricGitCredentialsConfigurationResponse & {
		source?: string | null;
	};

/** Automatic Log Properties. */
export type MicrosoftFabricAutomaticLogProperties = {
	/** The status of the automatic log. False - Disabled, true - Enabled. */
	enabled?: boolean | null;
};

/** Availability zones status. Additional `AvailabilityZonesStatus` values may be added over time. Enabled: Availability zones are enabled; Disabled: Availability zones are disabled. */
export type MicrosoftFabricAvailabilityZonesStatus = string;

/** Avro serialization information. */
export type MicrosoftFabricAvroSerializationInfo =
	MicrosoftFabricSerializationInfo & {
		type?: string | null;
	} & {
		/** Avro serialization properties. */
		properties?: MicrosoftFabricAvroSerializationProperties | null;
	};

/** Avro serialization properties. */
export type MicrosoftFabricAvroSerializationProperties = {
	[key: string]: MicrosoftFabricJsonValue;
};

/** An object containing the properties of the target Azure Blob Storage data source. */
export type MicrosoftFabricAzureBlobStorage = {
	/** Specifies the location of the target Azure Blob Storage container. The URI must be in the format `https://[account-name].blob.core.windows.net` where `[account-name]` is the name of the target Azure Blob Storage account. */
	location?: string | null;
	/** Specifies the container and subfolder within the Azure Blob Storage account where the target folder is located. Must be of the format [container]/[subfolder]. [Container] is the name of the container that holds the files and folders. [Subfolder] is the name of the subfolder within the container and is optional. For example: /mycontainer/mysubfolder */
	subpath?: string | null;
	/** A string representing the connection that is bound with the shortcut. The connectionId is a unique identifier used to establish a connection between the shortcut and the target datasource. To find this connection ID, first create a cloud connection to be used by the shortcut when connecting to the Azure Blob Storage data location. Open the cloud connection's settings view and copy the GUID that... */
	connectionId?: string | null;
};

/** Azure Blob Storage events source. */
export type MicrosoftFabricAzureBlobStorageEvents = {
	/** The unique identifier of the source. */
	id?: string | null;
	/** The Azure resource identifier of the blob storage. */
	azureResourceId?: string | null;
	/** The included event types. Additional event types may be added over time. */
	includedEventTypes?: Array<string> | null;
};

/** Azure Blob Storage events source properties. */
export type MicrosoftFabricAzureBlobStorageEventsSourceProperties = {
	/** The Azure Blob Storage events. */
	azureBlobStorageEvents?: Array<MicrosoftFabricAzureBlobStorageEvents> | null;
	/** Indicates whether to stream events. */
	streamEvents?: boolean | null;
};

/** Azure Blob Storage events source response. */
export type MicrosoftFabricAzureBlobStorageEventsSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Azure Blob Storage events source. */
		properties?: MicrosoftFabricAzureBlobStorageEventsSourceProperties | null;
	};

/** Azure Cosmos DB CDC source properties. */
export type MicrosoftFabricAzureCosmosDBCDCSourceProperties = {
	/** The Azure Cosmos DB CDC data connection identifier. */
	dataConnectionId?: string | null;
	/** The container name. */
	containerName?: string | null;
	/** The database name. */
	databaseName?: string | null;
	/** The offset policy. Earliest: The offset policy is Earliest; Latest: The offset policy is Latest. */
	offsetPolicy?: string | null;
};

/** Azure Cosmos DB CDC source response. */
export type MicrosoftFabricAzureCosmosDBCDCSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Azure Cosmos DB CDC source. */
		properties?: MicrosoftFabricAzureCosmosDBCDCSourceProperties | null;
	};

/** Azure Data Explorer source properties. */
export type MicrosoftFabricAzureDataExplorerSourceProperties = {
	/** The Azure Data Explorer data connection identifier. */
	dataConnectionId?: string | null;
	/** The database name. */
	databaseName?: string | null;
	/** The list of comma-separated table names. */
	tableNames?: string | null;
};

/** Azure Data Explorer source response. */
export type MicrosoftFabricAzureDataExplorerSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Azure Data Explorer source. */
		properties?: MicrosoftFabricAzureDataExplorerSourceProperties | null;
	};

/** An Azure Databricks storage object. */
export type MicrosoftFabricAzureDatabricksStorage = MicrosoftFabricCommonItem;

/** AzureDatabricksStorage public definition object. Refer to this article for more details on the structure of the AzureDatabricksStorage definition. */
export type MicrosoftFabricAzureDatabricksStorageDefinition = {
	/** The format of the AzureDatabricksStorage definition. Additional AzureDatabricksStorageFormat types may be added over time. AzureDatabricksStorageV1: Custom format for the AzureDatabricksStorage definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricAzureDatabricksStorageDefinitionPart> | null;
};

/** An AzureDatabricksStorage definition part object. */
export type MicrosoftFabricAzureDatabricksStorageDefinitionPart = {
	/** The AzureDatabricksStorage public definition part path. */
	path?: string | null;
	/** The AzureDatabricksStorage public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** The response containing an AzureDatabricksStorage's public definition. */
export type MicrosoftFabricAzureDatabricksStorageDefinitionResponse = {
	/** The AzureDatabricksStorage public definition. */
	definition?: MicrosoftFabricAzureDatabricksStorageDefinition | null;
};

/** A list of AzureDatabricksStorage items. */
export type MicrosoftFabricAzureDatabricksStorages =
	MicrosoftFabricPaginatedResponse & {
		/** A list of AzureDatabricksStorage items. */
		value?: Array<MicrosoftFabricAzureDatabricksStorage> | null;
	};

/** Azure DevOps provider details. */
export type MicrosoftFabricAzureDevOpsDetails =
	MicrosoftFabricGitProviderDetails & {
		gitProviderType?: string | null;
	} & {
		/** The organization name. Maximum length is 100 characters. */
		organizationName?: string | null;
		/** The project name. Maximum length is 100 characters. */
		projectName?: string | null;
	};

/** Azure Event Grid Namespace source properties. */
export type MicrosoftFabricAzureEventGridNamespaceSourceProperties = {
	/** The Azure Event Grid Namespace resource identifier. */
	namespaceResourceId?: string | null;
	/** The topic name. */
	topic?: string | null;
};

/** Azure Event Grid Namespace source response. */
export type MicrosoftFabricAzureEventGridNamespaceSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Azure Event Grid Namespace source. */
		properties?: MicrosoftFabricAzureEventGridNamespaceSourceProperties | null;
	};

/** Azure Event Hub Extended source properties. */
export type MicrosoftFabricAzureEventHubExtendedSourceProperties = {
	/** The Azure Event Hub data connection identifier. */
	dataConnectionId?: string | null;
	/** The consumer group name. */
	consumerGroupName?: string | null;
	/** The start position in the Azure Event Hub stream. Earliest: Start from the earliest event; Latest: Start from the latest event. */
	startPosition?: string | null;
};

/** Azure Event Hub Extended source response. */
export type MicrosoftFabricAzureEventHubExtendedSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Azure Event Hub Extended source. */
		properties?: MicrosoftFabricAzureEventHubExtendedSourceProperties | null;
	};

/** Azure Event Hub source properties. */
export type MicrosoftFabricAzureEventHubSourceProperties = {
	/** The Azure Event Hub data connection identifier. */
	dataConnectionId?: string | null;
	/** The consumer group name. */
	consumerGroupName?: string | null;
	inputSerialization?: MicrosoftFabricSerializationInfoVariants | null;
};

/** Azure Event Hub source response. */
export type MicrosoftFabricAzureEventHubSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Azure Event Hub source. */
		properties?: MicrosoftFabricAzureEventHubSourceProperties | null;
	};

/** Azure IoT Hub Extended source properties. */
export type MicrosoftFabricAzureIoTHubExtendedSourceProperties = {
	/** The Azure IoT Hub data connection identifier. */
	dataConnectionId?: string | null;
	/** The consumer group name. */
	consumerGroupName?: string | null;
	/** The start position in the Azure IoT Hub stream. Earliest: Start from the earliest event; Latest: Start from the latest event. */
	startPosition?: string | null;
};

/** Represents an Azure IoT Hub Extended source response. */
export type MicrosoftFabricAzureIoTHubExtendedSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Azure IoT Hub Extended source. */
		properties?: MicrosoftFabricAzureIoTHubExtendedSourceProperties | null;
	};

/** Azure IoT Hub source properties. */
export type MicrosoftFabricAzureIoTHubSourceProperties = {
	/** The Azure IoT Hub data connection identifier. */
	dataConnectionId?: string | null;
	/** The consumer group name. */
	consumerGroupName?: string | null;
	inputSerialization?: MicrosoftFabricSerializationInfoVariants | null;
};

/** Azure IoT Hub source response. */
export type MicrosoftFabricAzureIoTHubSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Azure IoT Hub source. */
		properties?: MicrosoftFabricAzureIoTHubSourceProperties | null;
	};

/** The properties of an Azure resource */
export type MicrosoftFabricAzureResource = {
	/** The subscription ID */
	subscriptionId?: string | null;
	/** The name of the resource group */
	resourceGroupName?: string | null;
};

/** Azure SQL DB CDC source response. */
export type MicrosoftFabricAzureSQLDBCDCSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Azure SQL DB CDC source. */
		properties?: MicrosoftFabricBaseSQLServerCDCSourceProperties | null;
	};

/** Azure SQL MI DB CDC source response. */
export type MicrosoftFabricAzureSQLMIDBCDCSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Azure SQL MI DB CDC source. */
		properties?: MicrosoftFabricBaseSQLServerCDCSourceProperties | null;
	};

/** Azure Service Bus source properties. */
export type MicrosoftFabricAzureServiceBusSourceProperties = {
	/** The Azure Service Bus data connection identifier. */
	dataConnectionId?: string | null;
	/** The type of the Azure Service Bus source. */
	serviceBusType?: string | null;
	/** The name of the Azure Service Bus topic or queue. */
	topicOrQueueName?: string | null;
	/** The name of the Azure Service Bus subscription. This property is required when the entity type is `Topic`. */
	subscriptionName?: string | null;
};

/** Azure Service Bus source response. */
export type MicrosoftFabricAzureServiceBusSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Azure Service Bus source. */
		properties?: MicrosoftFabricAzureServiceBusSourceProperties | null;
	};

/** Represents the base Eventstream destination. */
export type MicrosoftFabricBaseDestination = {
	/** The unique identifier of the destination. */
	id?: string | null;
	/** The unique name of the destination. */
	name?: string | null;
	/** A list of the references to the input nodes of the destination. */
	inputNodes?: Array<MicrosoftFabricNodeReference> | null;
	/** The input schemas of the destination. */
	inputSchemas?: Array<MicrosoftFabricInputSchema> | null;
};

/** The recipient of an external data share. Use 'ExternalDataShareUserRecipient' to share with a user by email, or 'ExternalDataShareSPRecipient' to share with a service principal by object ID. If 'type' is not specified, it defaults to 'User'. */
export type MicrosoftFabricBaseExternalDataShareRecipient = {
	/** The type of the external data share recipient. Additional recipient types may be added over time. */
	type?: MicrosoftFabricExternalDataShareRecipientType | null;
};

/** The recipient of an external data share. Use 'ExternalDataShareUserRecipient' to share with a user by email, or 'ExternalDataShareSPRecipient' to share with a service principal by object ID. If 'type' is not specified, it defaults to 'User'. */
export type MicrosoftFabricBaseExternalDataShareRecipientVariants =
	| MicrosoftFabricExternalDataShareSPRecipient
	| MicrosoftFabricExternalDataShareUserRecipient;

/** Item schedule. */
export type MicrosoftFabricBaseItemSchedule = {
	/** The schedule ID. */
	id?: string | null;
	/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
	enabled?: boolean | null;
	/** The created time stamp of this schedule in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	createdDateTime?: string | null;
	/** The actual data contains the time/weekdays of this schedule. */
	configuration?: MicrosoftFabricScheduleConfigVariants | null;
	/** The user identity that created this schedule or last modified it. */
	owner?: MicrosoftFabricPrincipalVariants | null;
};

/** Base Kafka source properties. */
export type MicrosoftFabricBaseKafkaSourceProperties = {
	/** The Kafka data connection identifier. */
	dataConnectionId?: string | null;
	/** The Kafka topic. */
	topic?: string | null;
	/** The consumer group name. */
	consumerGroupName?: string | null;
	/** The auto offset reset property. Default is None. None: The auto offset reset is None; Earliest: The auto offset reset is Earliest; Latest: The auto offset reset is Latest. */
	autoOffsetReset?: string | null;
	/** The TLS settings for the Kafka connection. */
	tlsSettings?: MicrosoftFabricTLSSettings | null;
};

/** Base SQL CDC source properties. */
export type MicrosoftFabricBaseSQLCDCSourceProperties = {
	/** The SQL CDC data connection identifier. */
	dataConnectionId?: string | null;
	/** The table name. */
	tableName?: string | null;
	/** Specifies how decimal values are represented by the connector (precise decimal, double, or string). Precise: The decimal handling mode is Precise; Double: The decimal handling mode is Double; String: The decimal handling mode is String. */
	decimalHandlingMode?: string | null;
	/** Specifies how the initial snapshot of data is taken (for example, initial load, initial only, or no data). Initial: The snapshot mode is Initial; InitialOnly: The snapshot mode is InitialOnly; NoData: The snapshot mode is NoData. */
	snapshotMode?: string | null;
};

/** Base SQL Server CDC source properties. Extends BaseSQLCDCSourceProperties with SQL Server-specific settings. */
export type MicrosoftFabricBaseSQLServerCDCSourceProperties =
	MicrosoftFabricBaseSQLCDCSourceProperties & {
		/** The comma-separated list of columns to exclude from capture. */
		excludedColumns?: string | null;
		/** Specifies the application intent for the database connection. ReadWrite: The database application intent is ReadWrite; ReadOnly: The database application intent is ReadOnly. */
		databaseApplicationIntent?: string | null;
		/** The snapshot select statement overrides. Each entry specifies a table and a custom SELECT statement to use for the initial snapshot. */
		snapshotSelectStatementOverrides?: Array<MicrosoftFabricSnapshotSelectStatementOverrideItem> | null;
		/** The interval in milliseconds between heartbeat messages. */
		heartbeatIntervalMs?: number | null;
		/** The query executed on the source database when a heartbeat is sent. */
		heartbeatActionQuery?: string | null;
		/** Indicates whether schema history stores data definition language statements only for captured tables. */
		storeOnlyCapturedTablesDdl?: boolean | null;
	};

/** Represents an Eventstream source. */
export type MicrosoftFabricBaseSource = {
	/** The unique identifier of the source. */
	id?: string | null;
	/** The unique name of the source. */
	name?: string | null;
	/** The input schemas of the source. */
	inputSchemas?: Array<MicrosoftFabricInputSchema> | null;
};

/** The base object of tenant setting details. */
export type MicrosoftFabricBaseTenantSetting = {
	/** The name of the tenant setting. */
	settingName?: string | null;
	/** The title of the tenant setting. */
	title?: string | null;
	/** The status of the tenant setting. False - Disabled, True - Enabled. */
	enabled?: boolean | null;
	/** Indicates if the tenant setting is enabled for a security group. False - The tenant setting is enabled for the entire organization. True - The tenant setting is enabled for security groups. */
	canSpecifySecurityGroups?: boolean | null;
	/** A list of enabled security groups. */
	enabledSecurityGroups?: Array<MicrosoftFabricTenantSettingSecurityGroup> | null;
	/** A list of excluded security groups. */
	excludedSecurityGroups?: Array<MicrosoftFabricTenantSettingSecurityGroup> | null;
	/** Tenant setting group name. */
	tenantSettingGroup?: string | null;
	/** Tenant setting properties. */
	properties?: Array<MicrosoftFabricTenantSettingProperty> | null;
};

/** Base workload assignment. */
export type MicrosoftFabricBaseWorkloadAssignment = {
	/** The unique identifier of the assignment. */
	id?: string | null;
	/** The type of assignment. Possible values: Capacity, Workspace, Tenant. */
	type?: MicrosoftFabricWorkloadAssignmentType | null;
	/** The unique identifier of the workload. */
	workloadId?: string | null;
};

/** Base workload assignment. */
export type MicrosoftFabricBaseWorkloadAssignmentVariants =
	| MicrosoftFabricWorkloadCapacityAssignment
	| MicrosoftFabricWorkloadWorkspaceAssignment
	| MicrosoftFabricWorkloadTenantAssignment;

/** Credentials for Basic CredentialType. */
export type MicrosoftFabricBasicCredentials = MicrosoftFabricCredentials & {
	credentialType?: string | null;
} & {
	/** The username. */
	username?: string | null;
	/** The password. Use password or passwordReference. You can't use both at the same time */
	password?: string | null;
	/** The reference to a password stored in Azure Key Vault. Use password or passwordReference. You can't use both at the same time. */
	passwordReference?: MicrosoftFabricKeyVaultSecretReference | null;
};

/** A blocked actor on a capacity. */
export type MicrosoftFabricBlockedActor = {
	/** The blocked actor ID. */
	id?: string | null;
	/** The actor that is blocked. */
	actorDetails?: MicrosoftFabricSurgeProtectionActorDetailsVariants | null;
	/** Defines when the block expires. */
	expirationPolicy?: MicrosoftFabricBlockedActorExpirationPolicyVariants | null;
};

/** Defines when a blocked actor expires. */
export type MicrosoftFabricBlockedActorExpirationPolicy = {
	/** The type of expiration policy. */
	policyType?: MicrosoftFabricBlockedActorExpirationPolicyType | null;
};

/** The type of expiration policy. Additional BlockedActorExpirationPolicyType values may be added over time. NeverExpire: The block does not expire automatically; ExpireAfterDate: The block expires at the date and time specified in `expireAfterDateTime`. */
export type MicrosoftFabricBlockedActorExpirationPolicyType = string;

/** Defines when a blocked actor expires. */
export type MicrosoftFabricBlockedActorExpirationPolicyVariants =
	| MicrosoftFabricNeverExpireBlockedActorExpirationPolicy
	| MicrosoftFabricExpireAfterDateBlockedActorExpirationPolicy;

/** A list of blocked actors. */
export type MicrosoftFabricBlockedActors = MicrosoftFabricPaginatedResponse & {
	/** A list of blocked actors. */
	value?: Array<MicrosoftFabricBlockedActor> | null;
};

/** An advanced filter that matches when the Boolean key value equals the specified Boolean value. */
export type MicrosoftFabricBoolEqualsAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The Boolean value required by the condition. */
		value?: boolean | null;
	};

/** A collection of CreateShortcutResponse that corresponds to the requested shortcut creation requests. */
export type MicrosoftFabricBulkCreateShortcutResponse = {
	/** A list of create shortcut response. */
	value?: Array<MicrosoftFabricCreateShortcutResponse> | null;
};

/** Modes for the bulk export item definitions operation. Additional modes may be added over time. All: Export all supported items. The caller is not required to specify the list of items; Selective: Export the specified items' definitions. */
export type MicrosoftFabricBulkExportItemDefinitionsMode = string;

/** Bulk export item definitions response by definitions' parts. */
export type MicrosoftFabricBulkExportItemDefinitionsResponse = {
	/** A list of item definition index entries. */
	itemDefinitionsIndex?: Array<MicrosoftFabricItemDefinitionIndexEntry> | null;
	/** A list of item definition parts. */
	definitionParts?: Array<MicrosoftFabricItemDefinitionPart> | null;
};

/** Bulk import item definitions response payload. */
export type MicrosoftFabricBulkImportItemDefinitionsResponse = {
	/** A list of the item's definition operation details */
	importItemDefinitionsDetails?: Array<MicrosoftFabricImportItemDefinitionsDetails> | null;
};

/** A list of the unique IDs and sharing links removal status of the Fabric items in remove sharing links request */
export type MicrosoftFabricBulkRemoveSharingLinksResponse = {
	/** A list of items remove sharing link status. */
	itemsRemoveSharingLinksStatus?: Array<MicrosoftFabricItemRemoveSharingLinksStatus> | null;
	/** Specifies the type of sharing link that is requested for deletion for each Fabric item. Additional sharing link types may be added over time. */
	sharingLinkType?: MicrosoftFabricSharingLinkType | null;
};

/** Represents the Business Events destination properties. */
export type MicrosoftFabricBusinessEventsDestinationProperties = {
	/** The workspace containing the target Event Schema Set item. */
	workspaceId?: string | null;
	/** The target Event Schema Set item identifier. */
	itemId?: string | null;
	/** The identifier of the business event type defined by the target Event Schema Set. */
	businessEventTypeId?: string | null;
	/** The serialization applied to incoming destination data. */
	inputSerialization?: MicrosoftFabricSerializationInfoVariants | null;
};

/** Represents a Business Events destination response. */
export type MicrosoftFabricBusinessEventsDestinationResponse =
	MicrosoftFabricDestinationResponse & {
		type?: string | null;
	} & {
		/** The properties of the Business Events destination. */
		properties?: MicrosoftFabricBusinessEventsDestinationProperties | null;
	};

/** The resolved configuration of a Business Events source. */
export type MicrosoftFabricBusinessEventsSourceProperties = {
	/** The resolved workspace ID of the referenced Event Schema Set, including when it equals the Eventstream workspace ID. */
	workspaceId?: string | null;
	/** The resolved item ID of the referenced Event Schema Set. */
	itemId?: string | null;
	/** The existing event-type identifiers selected from the referenced Event Schema Set. */
	businessEventTypeIds?: Array<string> | null;
	/** The additional event conditions. Every condition must match. At most 25 conditions and 25 total comparison entries are supported. Omission or an empty array means no additional conditions. */
	filters?: Array<MicrosoftFabricAdvancedFilterVariants> | null;
};

/** A Business Events source response. Source-data preview and source-level pause/resume are not supported. */
export type MicrosoftFabricBusinessEventsSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Business Events source. */
		properties?: MicrosoftFabricBusinessEventsSourceProperties | null;
	};

export type MicrosoftFabricCapacities = MicrosoftFabricPaginatedResponse & {
	/** A list of capacities. */
	value?: Array<MicrosoftFabricCapacity> | null;
};

/** A capacity object. */
export type MicrosoftFabricCapacity = {
	/** The capacity ID. */
	id?: string | null;
	/** The capacity display name. */
	displayName?: string | null;
	/** The capacity SKU. */
	sku?: string | null;
	/** The Azure region where the capacity was provisioned. */
	region?: string | null;
	/** The capacity state. */
	state?: MicrosoftFabricCapacityState | null;
	/** The fully qualified Azure Resource Manager identifier of the Microsoft.Fabric/capacities resource corresponding to this capacity. */
	azureResourceId?: string | null;
};

/** A Workspace assignment to capacity progress status. Additional capacity assignment progress values may be added over time. Completed: Last capacity assignment operation was completed successfully; Failed: Capacity assignment operation has encountered an error or failure and was unable to complete; InProgress: Capacity assignment operation is currently running and has not yet completed. */
export type MicrosoftFabricCapacityAssignmentProgress = string;

/** The overage configuration for a capacity. */
export type MicrosoftFabricCapacityOverageConfiguration = {
	/** The overage state. When the state is `Disabled`, `thresholdCapacityUnitHours` is reset to 0. */
	state?: MicrosoftFabricCapacityOverageState | null;
	/** The capacity unit hours threshold for overage. Valid range is 0 to 240000. */
	thresholdCapacityUnitHours?: number | null;
};

/** The state of overage. Additional overage states may be added over time. Disabled: Overage is disabled for the capacity; Enabled: Overage is enabled for the capacity. */
export type MicrosoftFabricCapacityOverageState = string;

/** The region of the capacity associated with this workspace. Additional capacity region values may be added over time. */
export type MicrosoftFabricCapacityRegion = string;

/** Capacity Spark settings. */
export type MicrosoftFabricCapacitySparkSettings = {
	/** Allow workspace admins to create custom Spark pools based on their compute needs. */
	workspaceCustomPoolsSupport?: MicrosoftFabricEnablement | null;
	/** Disable starter pools in the workspaces attached to the capacity. */
	workspaceStarterPoolStatus?: MicrosoftFabricEnablement | null;
	/** Allow a single job to use the maximum available VCores with burst factor. When this is off, each job will be limited to the max VCores without burst factor. */
	jobBurstSupport?: MicrosoftFabricEnablement | null;
};

/** A Capacity state. Additional capacity states may be added over time. Active: The capacity is ready to use; Inactive: The capacity can't be used. */
export type MicrosoftFabricCapacityState = string;

/** Represents the surge protection configuration for a capacity. A capacity with no configured surge protection is represented by `state` set to `Disabled` with the threshold properties omitted. */
export type MicrosoftFabricCapacitySurgeProtection = {
	/** The state of surge protection for background operations on the capacity. Additional SurgeProtectionState values may be added over time. */
	state?: MicrosoftFabricSurgeProtectionState | null;
	/** The 24-hour background utilization percentage at which background operations are rejected. Present only when `state` is `Enabled`. Valid range: 15-100. */
	rejectionThreshold?: number | null;
	/** The 24-hour background utilization percentage at which surge protection deactivates. Present only when `state` is `Enabled`. Must be greater than 5 and strictly less than `rejectionThreshold`. */
	recoveryThreshold?: number | null;
};

/** Capacity tenant setting details. */
export type MicrosoftFabricCapacityTenantSetting =
	MicrosoftFabricBaseTenantSetting & {
		/** Indicates whether the tenant setting can be delegated to a workspace admin. False - Workspace admin cannot override the tenant setting. True - Workspace admin can override the tenant setting. */
		delegateToWorkspace?: boolean | null;
		/** Tenant setting delegated from tenant, capacity or domain. */
		delegatedFrom?: MicrosoftFabricDelegatedFrom | null;
	};

/** A capacity admin can override the tenant setting. */
export type MicrosoftFabricCapacityTenantSettingOverride = {
	/** The ID of a capacity. */
	id?: string | null;
	/** A list of capacity tenant settings. */
	tenantSettings?: Array<MicrosoftFabricCapacityTenantSetting> | null;
};

/** A list of tenant settings overrides. */
export type MicrosoftFabricCapacityTenantSettingOverrides =
	MicrosoftFabricPaginatedResponse & {
		/** A list of tenant settings that were overridden by capacity admin. */
		value?: Array<MicrosoftFabricCapacityTenantSettingOverride> | null;
	};

/** A list of tenant settings overrides for given capacityId */
export type MicrosoftFabricCapacityTenantSettingsByCapacityIdResponse =
	MicrosoftFabricPaginatedResponse & {
		/** A list of tenant settings that were overridden by capacity admin for given capacityId. */
		value?: Array<MicrosoftFabricCapacityTenantSetting> | null;
	};

/** Properties for a cast operation. */
export type MicrosoftFabricCastProperties = {
	targetDataType?: MicrosoftFabricDataType | null;
	column?: MicrosoftFabricColumnReferenceExpression | null;
};

/** A catalog entry object. */
export type MicrosoftFabricCatalogEntry = {
	/** The catalog entry display name. */
	displayName?: string | null;
	/** The catalog entry type. */
	catalogEntryType?: MicrosoftFabricCatalogEntryType | null;
	/** The description of the catalog entry. */
	description?: string | null;
};

/** The catalog entry type. Additional `CatalogEntryType` types may be added over time. FabricItem: A Fabric item catalog entry type; Workspace: A workspace catalog entry type; Object: An object catalog entry type. Currently tables inside a Fabric item; may be extended to more object kinds in the future. */
export type MicrosoftFabricCatalogEntryType = string;

/** A catalog entry object. */
export type MicrosoftFabricCatalogEntryVariants =
	| MicrosoftFabricItemCatalogEntry
	| MicrosoftFabricObjectCatalogEntry
	| MicrosoftFabricWorkspaceCatalogEntry;

/** The Fabric item that owns a catalog object. */
export type MicrosoftFabricCatalogItem = {
	/** The ID of the item. */
	id?: string | null;
	/** The owning item's type. */
	type?: MicrosoftFabricItemType | null;
};

/** An object inside a Fabric item, such as the schema that contains a table. */
export type MicrosoftFabricCatalogObject = {
	/** The display name of the object. */
	displayName?: string | null;
	/** The object identifier. This is not a GUID. */
	id?: string | null;
	/** The object kind, for example `Schema`. */
	type?: string | null;
};

/** The results of the search. */
export type MicrosoftFabricCatalogQueryResponse = {
	/** The continuationToken for the next page. */
	continuationToken?: string | null;
	/** A list of catalog entries */
	value?: Array<MicrosoftFabricCatalogEntryVariants> | null;
};

/** The type of the catalog. Additional CatalogType types may be added over time. MANAGED_CATALOG: Managed Catalog. */
export type MicrosoftFabricCatalogType = string;

/** The workspace for the catalog entry. */
export type MicrosoftFabricCatalogWorkspace = {
	/** The display name of the workspace. */
	displayName?: string | null;
	/** The ID of the workspace. */
	id?: string | null;
};

/** The category of the item type. Additional category types may be added over time. Item: Fabric items such as Notebook, Synapse and KQL Database. */
export type MicrosoftFabricCategory = string;

/** Base type for certificate resources. Additional types may be added over time. */
export type MicrosoftFabricCertificateResource = {
	/** The certificate resource type. */
	type?: MicrosoftFabricCertificateResourceType | null;
};

/** The certificate resource type. Additional types may be added over time. KeyVault: The certificate is stored in Azure Key Vault. */
export type MicrosoftFabricCertificateResourceType = string;

/** Base type for certificate resources. Additional types may be added over time. */
export type MicrosoftFabricCertificateResourceVariants =
	MicrosoftFabricKeyVaultCertificateResource;

/** A change of an item. Additional changed types may be added over time. Added: A newly created item; Deleted: Item has been deleted; Modified: Item content has been modified. */
export type MicrosoftFabricChangeType = string;

/** Identifiers for a referenced Microsoft Teams channel. */
export type MicrosoftFabricChannelIdentifiers = {
	/** The Microsoft Graph team ID. */
	teamId?: string | null;
	/** The Microsoft Graph channel ID. */
	channelId?: string | null;
};

/** A Microsoft Teams channel. */
export type MicrosoftFabricChannelReference =
	MicrosoftFabricContextReference & {
		itemType?: string | null;
	} & {
		/** The identifiers for the Microsoft Teams channel. */
		identifiers?: MicrosoftFabricChannelIdentifiers | null;
	};

/** Identifiers for a referenced Microsoft Teams chat. */
export type MicrosoftFabricChatIdentifiers = {
	/** The Microsoft Graph chat ID. */
	chatId?: string | null;
};

/** Chat message for NLToKQL request. */
export type MicrosoftFabricChatMessage = {
	/** The role of the message. */
	role?: MicrosoftFabricRole | null;
	/** The content of the message . */
	content?: string | null;
};

/** A Microsoft Teams chat. */
export type MicrosoftFabricChatReference = MicrosoftFabricContextReference & {
	itemType?: string | null;
} & {
	/** The identifiers for the Microsoft Teams chat. */
	identifiers?: MicrosoftFabricChatIdentifiers | null;
};

/** Represents the client certificate settings. */
export type MicrosoftFabricClientCertificate = {
	/** The client certificate resource. */
	certificateResource?: MicrosoftFabricCertificateResourceVariants | null;
	/** The TLS certificate revocation mode. Additional modes may be added over time. Off: Revocation checking is disabled; CRL: Revocation checking uses CRL (Certificate Revocation List); OCSP: Revocation checking uses OCSP (Online Certificate Status Protocol); CRLAndOCSP: Revocation checking uses both CRL and OCSP. */
	revocationMode?: string | null;
};

/** Warehouse collation. Additional `collations` may be added over time. Latin1_General_100_BIN2_UTF8: The default - case-sensitive (CS) collation; Latin1_General_100_CI_AS_KS_WS_SC_UTF8: case-insensitive (CI) collation. */
export type MicrosoftFabricCollationType = string;

/** ColumnConstraint indicates a constraint that determines the permissions and visibility a user has on columns within a table. */
export type MicrosoftFabricColumnConstraint = {
	/** A relative file path specifying which table the column constraint applies to. This should be in the form of `/Tables/{optionalSchema}/{tableName}`. Only one value can be given here and the tableName must be a table included in the PermissionScope. */
	tablePath?: string | null;
	/** An array of case sensitive column names. Each value is a column name from the table specified in `tablePath`. Use these columns with `columnEffect` and `columnAction`. Columns that aren't listed get the default value null. Use `*` to indicate all columns in the table. */
	columnNames?: Array<string> | null;
	/** The effect given to the columnNames. The only allowed value is *Permit*. Additional columnEffect types may be added over time. Permit: The ColumnEffect type Permit. */
	columnEffect?: string | null;
	/** The array of actions applied to the columnNames. This determines which actions a user will be able to perform on columns. The allowed values are: *Read*. Additional columnAction types may be added over time. */
	columnAction?: Array<string> | null;
};

/** Represents a reference to a column. */
export type MicrosoftFabricColumnReferenceExpression = {
	/** The name of the reference node. */
	node?: string | null;
	/** The name of the column. */
	columnName?: string | null;
	/** The path segments to the column reference for nested columns. */
	columnPathSegments?: Array<string> | null;
};

/** Represents the schema of a column. */
export type MicrosoftFabricColumnSchema = {
	/** The name of the column. */
	name?: string | null;
	/** The data type of the column. */
	type?: MicrosoftFabricDataType | null;
	/** A list of the fields for the record or array data type. */
	fields?: Array<MicrosoftFabricColumnSchema> | null;
	/** The schema of the array items. */
	items?: MicrosoftFabricColumnSchema | null;
};

/** Modes for the commit operation. Additional modes may be added over time. All: Commit all uncommitted changes. The caller is not required to provide the list of items to commit; Selective: Commit a specified list of items that have uncommitted changes. Use the `items` property to specify items; FileLevelSelective: Commit specified files within specified items. Use the `itemsWithFileSelection` pr... */
export type MicrosoftFabricCommitMode = string;

/** An item object. */
export type MicrosoftFabricCommonItem = {
	/** The item ID. */
	id?: string | null;
	/** The item's logical identifier. Corresponding item instances share the same logical ID. The value is null when no logical ID has been assigned. */
	logicalId?: string | null;
	/** The item display name. */
	displayName?: string | null;
	/** The item description. */
	description?: string | null;
	/** The item type. */
	type?: MicrosoftFabricItemType | null;
	/** The workspace ID. */
	workspaceId?: string | null;
	/** The folder ID. */
	folderId?: string | null;
	/** List of applied tags. */
	tags?: Array<MicrosoftFabricItemTag> | null;
	/** The item's default identity. */
	defaultIdentity?: MicrosoftFabricPrincipalVariants | null;
	/** The item sensitivity label. */
	sensitivityLabel?: MicrosoftFabricSensitivityLabel | null;
};

/** Represents the compatibility level of the Eventstream topology. Additional compatibility levels may be added over time. 1.0: The compatibility level of the Eventstream topology is 1.0. */
export type MicrosoftFabricCompatibilityLevel = string;

/** Publish info for each components in environment. */
export type MicrosoftFabricComponentPublishInfo = {
	/** Spark libraries publish information. */
	sparkLibraries?: MicrosoftFabricSparkLibraries | null;
	/** Spark settings publish information. */
	sparkSettings?: MicrosoftFabricSparkSettings | null;
};

/** Compute scalability properties. */
export type MicrosoftFabricComputeScalability = {
	/** The minimum node count. The minimum value is always 5. */
	minNodeCount?: number | null;
	/** The maximum node count. */
	maxNodeCount?: number | null;
};

/** Represents the type of the compute. Additional `ComputeType` types may be added over time. Spark: Spark compute type; Jupyter: Jupyter compute type; DataWarehouse: Data Warehouse compute type. */
export type MicrosoftFabricComputeType = string;

/** A policy rule condition object. */
export type MicrosoftFabricCondition = {
	/** Condition type. Additional types may be added over time. Static: Static boolean condition; Dynamic: Dynamic condition that evaluates a target property against a list of values. */
	type?: string | null;
};

/** A policy rule condition object. */
export type MicrosoftFabricConditionVariants =
	| MicrosoftFabricStaticCondition
	| MicrosoftFabricDynamicCondition;

/** Configured connection Git credentials. */
export type MicrosoftFabricConfiguredConnectionGitCredentials =
	MicrosoftFabricGitCredentials & {
		source?: string | null;
	} & {
		connectionId?: MicrosoftFabricConnectionId | null;
	};

/** Configured connection Git credentials. */
export type MicrosoftFabricConfiguredConnectionGitCredentialsResponse =
	MicrosoftFabricGitCredentialsConfigurationResponse & {
		source?: string | null;
	} & {
		connectionId?: MicrosoftFabricConnectionId | null;
	};

/** Conflict resolution policy. Additional conflict resolution policies may be added over time. PreferRemote: Prefer remote Git side content; PreferWorkspace: Prefer workspace side content. */
export type MicrosoftFabricConflictResolutionPolicy = string;

/** Conflict resolution type. Additional conflict resolution types may be added over time. Workspace: Conflict resolution representing the workspace level. */
export type MicrosoftFabricConflictResolutionType = string;

/** A change of an item in both workspace and remote. Additional changed types may be added over time. None: There are no changes to the item; Conflict: There are different changes to the item in the workspace and in remote Git; SameChanges: There are identical changes to the item in the workspace and in remote Git. */
export type MicrosoftFabricConflictType = string;

/** Confluent Cloud source response. */
export type MicrosoftFabricConfluentCloudSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		properties?: MicrosoftFabricBaseKafkaSourceProperties | null;
	};

/** The base object of a connection. */
export type MicrosoftFabricConnection = {
	/** The object ID of the connection. */
	id?: string | null;
	/** The display name of the connection. */
	displayName?: string | null;
	/** The gateway object ID through which the connection is made. For cloud connections, this is the virtual gateway ID. */
	gatewayId?: string | null;
	/** The connectivity type of the connection. */
	connectivityType?: MicrosoftFabricConnectivityType | null;
	/** The connection details of the connection. */
	connectionDetails?: MicrosoftFabricListConnectionDetails | null;
	/** The privacy level of the connection. */
	privacyLevel?: MicrosoftFabricPrivacyLevel | null;
	/** The credential details of the connection. */
	credentialDetails?: MicrosoftFabricListCredentialDetails | null;
	/** The recency details about the connection. */
	connectionRecency?: MicrosoftFabricConnectionRecency | null;
	/** The calling principal's effective role on the connection. When the principal is part of multiple security groups with different roles, the highest role is returned. If the principal has no role on the connection, this property is not returned. */
	myRole?: MicrosoftFabricConnectionRole | null;
};

/** Defines the access control behavior for outbound connections. This enum is used for the field defaultAction to specify whether outbound communication should be allowed or denied by default. This type enables both global and connection-specific control over outbound access, helping enforce secure and predictable network communication policies. Additional connection access action types may be add... */
export type MicrosoftFabricConnectionAccessActionType = string;

/** The details of the connection binding. */
export type MicrosoftFabricConnectionBinding = {
	/** The object ID of the connection. */
	id?: string | null;
	/** The connectivity type of the connection. */
	connectivityType?: MicrosoftFabricConnectivityType | null;
	/** The connection details of the connection. */
	connectionDetails?: MicrosoftFabricListConnectionDetails | null;
};

export type MicrosoftFabricConnectionCreationMetadata = {
	/** The type of the connection. */
	type?: string | null;
	/** A list of creation methods for the connection. */
	creationMethods?: Array<MicrosoftFabricConnectionCreationMethod> | null;
	/** A list of credential type values that the connection supports. */
	supportedCredentialTypes?: Array<MicrosoftFabricCredentialType> | null;
	/** A list of connection encryption values that the connection supports. */
	supportedConnectionEncryptionTypes?: Array<MicrosoftFabricConnectionEncryption> | null;
	/** Whether the connection type supports skip test connection. True - The connection type supports skip test connection, False - The connection type does not support skip test connection. */
	supportsSkipTestConnection?: boolean | null;
	/** A list of credential type values that the connection supports for allowing with items that allow user-controlled code such as Notebook. */
	supportedCredentialTypesForUsageInUserControlledCode?: Array<MicrosoftFabricCredentialType> | null;
};

export type MicrosoftFabricConnectionCreationMethod = {
	/** The name of the creation method. */
	name?: string | null;
	/** A list of creation method parameters for the connection. */
	parameters?: Array<MicrosoftFabricConnectionCreationParameter> | null;
};

export type MicrosoftFabricConnectionCreationParameter = {
	/** The name of the connection creation parameter. */
	name?: string | null;
	/** The data type of the connection creation parameter. */
	dataType?: MicrosoftFabricPlatformDataType | null;
	/** Whether the connection creation parameter is required. True - The connection creation parameter is required, False - The connection creation parameter is not required. */
	required?: boolean | null;
	/** A list of allowed values for the connection creation parameter. */
	allowedValues?: Array<string> | null;
};

/** The base object of connection details. */
export type MicrosoftFabricConnectionDetails = {
	/** The type of the connection. */
	type?: string | null;
};

/** ConnectionDetailsParameter for boolean dataType. */
export type MicrosoftFabricConnectionDetailsBooleanParameter =
	MicrosoftFabricConnectionDetailsParameter & {
		dataType?: string | null;
	} & {
		/** The boolean value. */
		value?: boolean | null;
	};

/** ConnectionDetailsParameter for date dataType. */
export type MicrosoftFabricConnectionDetailsDateParameter =
	MicrosoftFabricConnectionDetailsParameter & {
		dataType?: string | null;
	} & {
		/** The date value using YYYY-MM-DD format. */
		value?: string | null;
	};

/** ConnectionDetailsParameter for dateTime dataType. */
export type MicrosoftFabricConnectionDetailsDateTimeParameter =
	MicrosoftFabricConnectionDetailsParameter & {
		dataType?: string | null;
	} & {
		/** The date time value using YYYY-MM-DDTHH:mm:ss.FFFZ format. */
		value?: string | null;
	};

/** ConnectionDetailsParameter for dateTimeZone dataType. */
export type MicrosoftFabricConnectionDetailsDateTimeZoneParameter =
	MicrosoftFabricConnectionDetailsParameter & {
		dataType?: string | null;
	} & {
		/** The date time zone value using YYYY-MM-DDTHH:mm:ss.FFF±hh:mm format. */
		value?: string | null;
	};

/** ConnectionDetailsParameter for duration dataType. */
export type MicrosoftFabricConnectionDetailsDurationParameter =
	MicrosoftFabricConnectionDetailsParameter & {
		dataType?: string | null;
	} & {
		/** The duration value using [-]P(n)DT(n)H(n)M(n)S format. For example: P3DT4H30M10S (for 3 days, 4 hours, 30 minutes, and 10 seconds). */
		value?: string | null;
	};

/** ConnectionDetailsParameter for number dataType. */
export type MicrosoftFabricConnectionDetailsNumberParameter =
	MicrosoftFabricConnectionDetailsParameter & {
		dataType?: string | null;
	} & {
		/** The number value. */
		value?: number | null;
	};

/** The base object of ConnectionDetailsParameter. */
export type MicrosoftFabricConnectionDetailsParameter = {
	/** The data type of the parameter. */
	dataType?: MicrosoftFabricPlatformDataType | null;
	/** The name of the parameter. */
	name?: string | null;
};

/** The base object of ConnectionDetailsParameter. */
export type MicrosoftFabricConnectionDetailsParameterVariants =
	| MicrosoftFabricConnectionDetailsTextParameter
	| MicrosoftFabricConnectionDetailsNumberParameter
	| MicrosoftFabricConnectionDetailsBooleanParameter
	| MicrosoftFabricConnectionDetailsDurationParameter
	| MicrosoftFabricConnectionDetailsDateParameter
	| MicrosoftFabricConnectionDetailsDateTimeParameter
	| MicrosoftFabricConnectionDetailsDateTimeZoneParameter
	| MicrosoftFabricConnectionDetailsTimeParameter;

/** ConnectionDetailsParameter for text dataType. */
export type MicrosoftFabricConnectionDetailsTextParameter =
	MicrosoftFabricConnectionDetailsParameter & {
		dataType?: string | null;
	} & {
		/** The text value. */
		value?: string | null;
	};

/** ConnectionDetailsParameter for time dataType. */
export type MicrosoftFabricConnectionDetailsTimeParameter =
	MicrosoftFabricConnectionDetailsParameter & {
		dataType?: string | null;
	} & {
		/** The time value using HH:mm:ss.FFFZ format. */
		value?: string | null;
	};

/** The connection encryption type of the connection. Additional connection encryption values may be added over time. Encrypted: The connection attempt is made using an encrypted connection; Any: The connection attempt is first made using an encrypted connection, then falls back to unencrypted connection if unsuccessful; NotEncrypted: The connection attempt is made using an unencrypted connection. */
export type MicrosoftFabricConnectionEncryption = string;

/** The object ID of the connection. */
export type MicrosoftFabricConnectionId = string;

/** Represents the recency details about the connection. */
export type MicrosoftFabricConnectionRecency = {
	/** The timestamp when the connection was created in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	createdDateTime?: string | null;
	/** The timestamp when the connection was most recently bound to any item in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	lastBoundDateTime?: string | null;
	/** The timestamp when the connection credentials were most recently used in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	lastCredentialUsedDateTime?: string | null;
	/** The timestamp when the connection was most recently bound to any item by the calling user in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	myLastBoundDateTime?: string | null;
	/** The timestamp when the connection credentials were most recently used by the calling user in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	myLastCredentialUsedDateTime?: string | null;
};

/** A connection role. Additional connection roles may be added over time. User: Enables user access for the connection; UserWithReshare: Enables user with resharing access for the connection; Owner: Enables ownership access for the connection; PendingOwner: Ownership of the connection is not yet effective; the principal must update the connection credentials (using Update Connection API) to make i... */
export type MicrosoftFabricConnectionRole = string;

/** The connection role assignment for a principal. */
export type MicrosoftFabricConnectionRoleAssignment = {
	/** The object ID of the connection role assignment. */
	id?: string | null;
	/** The principal. */
	principal?: MicrosoftFabricPrincipalVariants | null;
	/** The connection role of the principal. */
	role?: MicrosoftFabricConnectionRole | null;
};

export type MicrosoftFabricConnectionRoleAssignments =
	MicrosoftFabricPaginatedResponse & {
		/** A list of connection role assignments. */
		value?: Array<MicrosoftFabricConnectionRoleAssignment> | null;
	};

/** Represents a single endpoint-level exception rule that allows outbound communication to a specific external domain or host. This object is used within the allowedEndpoints array of a connection rule to explicitly authorize outbound access to trusted endpoints for a given connectionType. This is applicable only to connection types that support endpoint-based filtering (e.g., SQL, MySQL, Web, etc.). */
export type MicrosoftFabricConnectionRuleEndpointMetadata = {
	/** A wildcard-supported pattern that defines the allowed external endpoint. Examples include *.microsoft.com, api.contoso.com, or data.partner.org. */
	hostnamePattern?: string | null;
};

/** Represents a workspace-level exception rule that allows outbound communication to a specific workspace for a given connectionType. This object is used within the allowedWorkspaces array of a connection rule to explicitly authorize cross-workspace access. This is applicable only to connection types that support workspace-based filtering, such as Lakehouse, Warehouse, FabricSql, and PowerPlatform... */
export type MicrosoftFabricConnectionRuleWorkspaceMetadata = {
	/** The unique identifier (GUID) of the target workspace that is allowed to be connected from current workspace. */
	workspaceId?: string | null;
};

/** Private endpoint connection status. Additional connection status may be added over time. Pending: Pending approval; Approved: Endpoint approved; Rejected: Endpoint rejected; Disconnected: Endpoint disconnected. */
export type MicrosoftFabricConnectionStatus = string;

/** The error information when the connection is offline. */
export type MicrosoftFabricConnectionStatusError = {
	/** The error code that caused the connection to be offline. */
	errorCode?: string | null;
	/** The message that explains why the connection is offline. */
	message?: string | null;
};

/** The connection status response returned when testing a connection. Includes the status and any errors encountered. */
export type MicrosoftFabricConnectionStatusResponse = {
	/** The status of the connection. Additional statuses may be added over time. Online: The connection is online; Offline: The connection is offline. */
	status?: string | null;
	errors?: Array<MicrosoftFabricConnectionStatusError> | null;
};

/** The SQL connection string for the workspace containing this SQL endpoint. */
export type MicrosoftFabricConnectionStringResponse = {
	/** The SQL connection string for the workspace containing this SQL endpoint. */
	connectionString?: string | null;
};

/** The base object of a connection. */
export type MicrosoftFabricConnectionVariants =
	| MicrosoftFabricShareableCloudConnection
	| MicrosoftFabricPersonalCloudConnection
	| MicrosoftFabricOnPremisesGatewayConnection
	| MicrosoftFabricOnPremisesGatewayPersonalConnection
	| MicrosoftFabricVirtualNetworkGatewayConnection
	| MicrosoftFabricStreamingVirtualNetworkGatewayConnection;

/** The connectivity type of the connection. Additional connectivity types may be added over time. ShareableCloud: The connection connects through the cloud and can be shared with others; PersonalCloud: The connection connects through the cloud and cannot be shared with others; OnPremisesGateway: The connection connects through an on-premises data gateway; OnPremisesGatewayPersonal: The connection ... */
export type MicrosoftFabricConnectivityType = string;

/** A reference to an item surfaced by a connector plugin. */
export type MicrosoftFabricConnectorIqItemUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The name of the connector plugin that surfaced the content. */
	pluginName?: string | null;
};

/** Identifiers for content surfaced by a Connectors Runtime plugin. */
export type MicrosoftFabricConnectorItemIdentifiers = {
	/** The display name of the plugin that surfaced the content. */
	pluginName?: string | null;
};

/** Content surfaced by a Connectors Runtime plugin. */
export type MicrosoftFabricConnectorItemReference =
	MicrosoftFabricContextReference & {
		itemType?: string | null;
	} & {
		/** The identifiers for the content surfaced by a Connectors Runtime plugin. */
		identifiers?: MicrosoftFabricConnectorItemIdentifiers | null;
	};

/** A stored Playbook section context. */
export type MicrosoftFabricContext = {
	/** The stored summary. */
	summary?: string | null;
	/** The stored reference. Present only for a reference context. */
	reference?: MicrosoftFabricContextReferenceVariants | null;
	/** The stored ZIP package. Present only when content was requested for an uploaded-content context. */
	content?: MicrosoftFabricContextContent | null;
};

/** Uploaded or stored context content. */
export type MicrosoftFabricContextContent = {
	/** The media type of the content data. */
	type?: MicrosoftFabricContextContentType | null;
	/** The base64-encoded content. Request data decodes to between 1 byte and 5 MiB. Markdown and plain-text content must be valid UTF-8. */
	data?: string | null;
};

/** The media type of context content. Additional content types may be added over time. application/zip: A ZIP package; text/markdown: A Markdown document; text/plain: A plain-text document. */
export type MicrosoftFabricContextContentType = string;

/** A polymorphic reference to an external knowledge source. */
export type MicrosoftFabricContextReference = {
	/** The source family. It must match the family of the selected item type. */
	sourceType?: MicrosoftFabricContextReferenceSourceType | null;
	/** The source kind and polymorphic discriminator. */
	itemType?: MicrosoftFabricContextReferenceItemType | null;
	/** An absolute HTTPS address of the source, recorded but never visited. It can contain at most 2,048 characters and must not contain user information, a query, or a fragment. */
	locator?: string | null;
};

/** The context reference source kind and polymorphic discriminator. Additional source kinds may be added over time. */
export type MicrosoftFabricContextReferenceItemType = string;

/** The context reference source family. Additional source families may be added over time. FabricIQ: A Fabric IQ source; WorkIQ: A Work IQ source; FoundryIQ: A Foundry IQ source; ConnectorIQ: A Connector IQ source; WebIQ: A Web IQ source. */
export type MicrosoftFabricContextReferenceSourceType = string;

/** A polymorphic reference to an external knowledge source. */
export type MicrosoftFabricContextReferenceVariants =
	| MicrosoftFabricReportReference
	| MicrosoftFabricSemanticModelReference
	| MicrosoftFabricDataAgentReference
	| MicrosoftFabricOntologyReference
	| MicrosoftFabricPersonReference
	| MicrosoftFabricMailReference
	| MicrosoftFabricMeetingReference
	| MicrosoftFabricChatReference
	| MicrosoftFabricChannelReference
	| MicrosoftFabricFileReference
	| MicrosoftFabricSiteReference
	| MicrosoftFabricKnowledgeBaseReference
	| MicrosoftFabricConnectorItemReference
	| MicrosoftFabricWebIQItemReference;

/** A CopyJob object. */
export type MicrosoftFabricCopyJob = MicrosoftFabricCommonItem;

/** CopyJob public definition object. Refer to this article for more details on the structure of the CopyJob definition. */
export type MicrosoftFabricCopyJobDefinition = {
	/** The format of the copy job definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricCopyJobDefinitionPart> | null;
};

/** CopyJob definition part object. */
export type MicrosoftFabricCopyJobDefinitionPart = {
	/** The CopyJob public definition part path. */
	path?: string | null;
	/** The CopyJob public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** CopyJob public definition response. */
export type MicrosoftFabricCopyJobDefinitionResponse = {
	definition?: MicrosoftFabricCopyJobDefinition | null;
};

/** The Id of a CopyJobEntity to reset. */
export type MicrosoftFabricCopyJobEntityReset = {
	copyJobEntityId?: string | null;
};

/** A CopyJob execute job instance. */
export type MicrosoftFabricCopyJobExecuteJobInstance =
	MicrosoftFabricItemJobInstance;

/** A list of CopyJob execute job instances. */
export type MicrosoftFabricCopyJobExecuteJobInstances =
	MicrosoftFabricPaginatedResponse & {
		/** A list of CopyJob execute job instances. */
		value?: Array<MicrosoftFabricCopyJobExecuteJobInstance> | null;
	};

/** A CopyJob execute schedule. */
export type MicrosoftFabricCopyJobExecuteSchedule =
	MicrosoftFabricBaseItemSchedule;

/** A list of CopyJob execute schedules. */
export type MicrosoftFabricCopyJobExecuteSchedules =
	MicrosoftFabricPaginatedResponse & {
		/** A list of CopyJob execute schedules. */
		value?: Array<MicrosoftFabricCopyJobExecuteSchedule> | null;
	};

/** A list of CopyJobs. */
export type MicrosoftFabricCopyJobs = MicrosoftFabricPaginatedResponse & {
	/** A list of CopyJobs. */
	value?: Array<MicrosoftFabricCopyJob> | null;
};

/** A Cosmos DB database object. */
export type MicrosoftFabricCosmosDBDatabase = MicrosoftFabricCommonItem & {
	/** The CosmosDBDatabase properties. */
	properties?: MicrosoftFabricCosmosDBDatabaseProperties | null;
};

/** The Cosmos DB database public definition object. Refer to this article for more details on the structure of the Cosmos DB database definition. */
export type MicrosoftFabricCosmosDBDatabaseDefinition = {
	/** The format of the Cosmos DB database definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricCosmosDBDatabaseDefinitionPart> | null;
};

/** Cosmos DB database definition part object. */
export type MicrosoftFabricCosmosDBDatabaseDefinitionPart = {
	/** The Cosmos DB database public definition part path. */
	path?: string | null;
	/** The Cosmos DB database public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** The Cosmos DB database public definition response. */
export type MicrosoftFabricCosmosDBDatabaseDefinitionResponse = {
	definition?: MicrosoftFabricCosmosDBDatabaseDefinition | null;
};

/** The Cosmos DB database properties. */
export type MicrosoftFabricCosmosDBDatabaseProperties = {
	/** The Cosmos DB database server fully qualified domain name (FQDN). */
	serverFqdn?: string | null;
	/** The name of the Cosmos DB database, automatically set from the display name during creation. This property is read-only and cannot be changed. */
	databaseName?: string | null;
};

/** A list of Cosmos DB databases. */
export type MicrosoftFabricCosmosDBDatabases =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Cosmos DB databases. */
		value?: Array<MicrosoftFabricCosmosDBDatabase> | null;
	};

/** An object that contains the target datasource, and must specify exactly one of the supported destinations as described in the table below. */
export type MicrosoftFabricCreatableShortcutTarget = {
	/** An object containing the properties of the target OneLake data source. */
	oneLake?: MicrosoftFabricOneLake | null;
	/** An object containing the properties of the target Amazon S3 data source. */
	amazonS3?: MicrosoftFabricAmazonS3 | null;
	/** An object containing the properties of the target ADLS Gen2 data source. */
	adlsGen2?: MicrosoftFabricAdlsGen2 | null;
	/** An object containing the properties of the target Google Cloud Storage data source. */
	googleCloudStorage?: MicrosoftFabricGoogleCloudStorage | null;
	/** An object containing the properties of the target S3 compatible data source. */
	s3Compatible?: MicrosoftFabricS3Compatible | null;
	/** An object containing the properties of the target Azure Blob Storage data source. */
	azureBlobStorage?: MicrosoftFabricAzureBlobStorage | null;
};

/** The connection details input for create operations. */
export type MicrosoftFabricCreateConnectionDetails =
	MicrosoftFabricConnectionDetails & {
		/** The creation method used to create the connection. For a list of creation methods use the ListSupportedConnectionTypes API. */
		creationMethod?: string | null;
		/** The list of connection parameters. For a list of parameters for each creation method use the ListSupportedConnectionTypes API. */
		parameters?: Array<MicrosoftFabricConnectionDetailsParameterVariants> | null;
	};

/** The credential details input for creating a connection. */
export type MicrosoftFabricCreateCredentialDetails =
	MicrosoftFabricCreateCredentialDetailsRequest & {
		/** The credentials of the connection. */
		credentials?: MicrosoftFabricCredentialsVariants | null;
	};

/** Create credential details payload. */
export type MicrosoftFabricCreateCredentialDetailsRequest = {
	/** (Optional) The single sign-on type of the connection. When no value is passed, the connection doesn't use single sign-on. */
	singleSignOnType?: MicrosoftFabricSingleSignOnType | null;
	/** (Optional) The connection encryption setting that is used during the test connection. When no value is passed, the connection is not encrypted. */
	connectionEncryption?: MicrosoftFabricConnectionEncryption | null;
	/** Whether the connection should skip the test connection during creation and update. True - Skip the test connection, False - Do not skip the test connection. When no value is passed, this is set to 'False'. */
	skipTestConnection?: boolean | null;
};

/** Definitions for creating an external data share shortcut. */
export type MicrosoftFabricCreateExternalDataShareShortcutRequest = {
	/** Unique identifier of the target path, as returned by 'GetExternalDataShareInvitationDetails' operation. */
	pathId?: string | null;
	/** Name of the shortcut. */
	shortcutName?: string | null;
};

/** The credential details input for creating an on-premises gateway connection. */
export type MicrosoftFabricCreateOnPremisesCredentialDetails =
	MicrosoftFabricCreateCredentialDetailsRequest & {
		/** The credentials of the connection. */
		credentials?: MicrosoftFabricOnPremisesGatewayCredentials | null;
	};

/** Create policy rule request used when the policy is provided outside of the rule object. */
export type MicrosoftFabricCreatePolicyRuleForPolicyRequest = {
	/** The policy rule display name. */
	displayName?: string | null;
	/** The policy rule description. */
	description?: string | null;
	/** The policy rule conditions. */
	conditions?: Array<MicrosoftFabricConditionVariants> | null;
	/** The list of effects to apply when all conditions are met. */
	effects?: Array<MicrosoftFabricEffectVariants> | null;
};

/** A shortcut creation request with an object representing a reference to another storage location. */
export type MicrosoftFabricCreateShortcutRequest = {
	/** A string representing the full path where the shortcut is created, including either "Files" or "Tables". */
	path?: string | null;
	/** Name of the shortcut. */
	name?: string | null;
	/** An object that contains the target datasource, and it must specify exactly one of the supported destinations: OneLake, Amazon S3, ADLS Gen2, Google Cloud Storage, S3 compatible, Dataverse, Azure Blob storage or OneDrive SharePoint. */
	target?: MicrosoftFabricPlatformCreatableShortcutTarget | null;
};

/** An object that contains the original shortcut request, actual shortcut creation metadata, status of shortcut creation and if any associated errors. */
export type MicrosoftFabricCreateShortcutResponse = {
	/** An object that contains the original shortcut name and path */
	request?: {
		/** Name of the shortcut. */
		name?: string | null;
		/** A string representing the full path where the shortcut is created, including either "Files" or "Tables". */
		path?: string | null;
	} | null;
	/** An object containing the shortcut properties and created shortcut name. */
	result?: MicrosoftFabricShortcut | null;
	/** The error details in case the operation is in failed state */
	error?: MicrosoftFabricErrorResponse | null;
	/** The status of create shortcut. Additional status may be added over time. Succeeded: The operation has completed successfully; Failed: The operation has failed. */
	status?: string | null;
};

/** A shortcut creation request with an object representing a reference to another storage location. */
export type MicrosoftFabricCreateShortcutWithTransformRequest =
	MicrosoftFabricCreateShortcutRequest & {
		/** An object that contains the transform name and its corresponding properties to be applied to target data, and must specify exactly one of the supported transformations: CsvToDelta */
		transform?: MicrosoftFabricTransformVariants | null;
	};

/** The request payload for creating a tag. */
export type MicrosoftFabricCreateTagRequest = {
	/** The tag display name. The display name cannot contain more than 40 characters. */
	displayName?: string | null;
};

/** A response wrapper for a list of created tags. */
export type MicrosoftFabricCreateTagsResponse = {
	/** An array of tags */
	tags?: Array<MicrosoftFabricTag> | null;
};

/** The creation mode of the creation payload. Additional CreationMode types may be added over time. New: The default creation mode. The 'backupRetentionDays' and 'collation' properties are accepted in this mode; Restore: The creation mode for restoring from a source database. The 'sourceDatabaseReference' and 'restorePointInTime' properties are required. No other properties are accepted; RestoreDe... */
export type MicrosoftFabricCreationMode = string;

/** The base object of credential details. */
export type MicrosoftFabricCredentialDetails = {
	/** The single sign-on type of the connection. */
	singleSignOnType?: MicrosoftFabricSingleSignOnType | null;
	/** The connection encryption setting that is used during the test connection. */
	connectionEncryption?: MicrosoftFabricConnectionEncryption | null;
	/** Whether the connection should skip the test connection during creation and update. True - Skip the test connection, False - Do not skip the test connection. */
	skipTestConnection?: boolean | null;
};

/** The credential type of the connection. Additional credential types may be added over time. Windows: Connection uses Windows authentication to connect. Only supported for on-premises gateways; Anonymous: Connection uses anonymous authentication to connect; Basic: Connection uses basic authentication to connect; Key: Connection uses key authentication to connect; OAuth2: Connection uses OAuth 2.0... */
export type MicrosoftFabricCredentialType = string;

/** The base object of credentials. */
export type MicrosoftFabricCredentials = {
	/** The credential type of the connection. */
	credentialType?: MicrosoftFabricCredentialType | null;
};

/** The base object of credentials. */
export type MicrosoftFabricCredentialsVariants =
	| MicrosoftFabricAnonymousCredentials
	| MicrosoftFabricWindowsWithoutImpersonationCredentials
	| MicrosoftFabricWorkspaceIdentityCredentials
	| MicrosoftFabricWindowsCredentials
	| MicrosoftFabricBasicCredentials
	| MicrosoftFabricKeyCredentials
	| MicrosoftFabricServicePrincipalCredentials
	| MicrosoftFabricSharedAccessSignatureCredentials
	| MicrosoftFabricKeyPairCredentials;

/** Cribl source properties. Connection information (bootstrap server, topic name, keys) is returned through the separate source connection API. */
export type MicrosoftFabricCriblSourceProperties = {
	[key: string]: MicrosoftFabricJsonValue;
};

/** Represents a Cribl source response. */
export type MicrosoftFabricCriblSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Cribl source. */
		properties?: MicrosoftFabricCriblSourceProperties | null;
	};

export type MicrosoftFabricCronScheduleConfig =
	MicrosoftFabricScheduleConfig & {
		type?: string | null;
	} & {
		/** The time interval in minutes. A number between 1 and 5270400 (10 years). */
		interval?: number | null;
	};

/** CSV format options for CSV files. */
export type MicrosoftFabricCsv = MicrosoftFabricFileFormatOptions & {
	format?: string | null;
} & {
	/** This property indicates whether the CSV data file contains a header line or not. */
	header?: boolean | null;
	/** The delimiter of CSV file. */
	delimiter?: string | null;
};

/** CSV serialization information. */
export type MicrosoftFabricCsvSerializationInfo =
	MicrosoftFabricSerializationInfo & {
		type?: string | null;
	} & {
		/** CSV serialization properties. */
		properties?: MicrosoftFabricCsvSerializationProperties | null;
	};

/** CSV serialization properties. */
export type MicrosoftFabricCsvSerializationProperties = {
	/** The encoding type. UTF8: The encoding type is UTF8. */
	encoding?: string | null;
	/** The field delimiter. */
	fieldDelimiter?: string | null;
	/** The format type. WithHeaders: The format includes headers; WithoutHeaders: The format does not include headers. */
	format?: string | null;
};

/** CSV to Delta transform. */
export type MicrosoftFabricCsvToDeltaTransform = MicrosoftFabricTransform & {
	/** CSV to Delta transform properties. */
	properties?: MicrosoftFabricCsvToDeltaTransformProperties | null;
} & {
	type?: string | null;
};

/** Properties for the CSV to Delta transform. */
export type MicrosoftFabricCsvToDeltaTransformProperties = {
	/** Specifies the character used to separate values within a row in the CSV file and it must specify exactly one of the supported values: `,`, ` `, `\t`, `|`, `&`, `;`. Default value is `,`. */
	delimiter?: string | null;
	/** Whether first row of the CSV file should be used as the header. True - Use first row as header. False - Do not use first row as header. Default value is True. */
	useFirstRowAsHeader?: boolean | null;
	/** Whether to skip files with errors. True - Skip files with errors, False - Do not skip files with errors. Default value is True. */
	skipFilesWithErrors?: boolean | null;
};

/** The current lakehouse execution context for a materialized lake views execution definition. */
export type MicrosoftFabricCurrentLakehouseExecutionContext = {
	/** The execution context mode for the current lakehouse. */
	mode?: MicrosoftFabricExecutionContextMode | null;
};

/** Current lakehouse execution context where all materialized lake views are included. */
export type MicrosoftFabricCurrentLakehouseExecutionContextAll =
	MicrosoftFabricCurrentLakehouseExecutionContext & {
		mode?: string | null;
	};

/** Current lakehouse execution context where only selected materialized lake views are included. */
export type MicrosoftFabricCurrentLakehouseExecutionContextSelected =
	MicrosoftFabricCurrentLakehouseExecutionContext & {
		mode?: string | null;
	} & {
		/** The list of fully qualified names of materialized lake views from the current lakehouse to be refreshed. */
		selectedMlvs?: Array<string> | null;
	};

/** The current lakehouse execution context for a materialized lake views execution definition. */
export type MicrosoftFabricCurrentLakehouseExecutionContextVariants =
	| MicrosoftFabricCurrentLakehouseExecutionContextAll
	| MicrosoftFabricCurrentLakehouseExecutionContextSelected;

/** The cursor-based HTTP pagination configuration. */
export type MicrosoftFabricCursorPagination = MicrosoftFabricHttpPagination & {
	type?: string | null;
} & {
	/** The initial cursor value. */
	initialCursor?: string | null;
	/** The JSON Pointer expression to extract the cursor value from the HTTP response body. */
	cursorJsonPointer?: string | null;
};

/** A Custom Stream Connector configuration entry. */
export type MicrosoftFabricCustomConnectorConfiguration = {
	/** The configuration key. */
	key?: string | null;
	/** The configuration value. */
	value?: string | null;
};

/** Represents a custom endpoint connection. */
export type MicrosoftFabricCustomEndpointConnection =
	MicrosoftFabricEndpointConnection & {
		type?: string | null;
	} & {
		/** The fully qualified namespace of the Event Hub. */
		fullyQualifiedNamespace?: string | null;
		/** The name of the Event Hub. */
		eventHubName?: string | null;
		/** The consumer group name. */
		consumerGroupName?: string | null;
		/** The access keys. */
		accessKeys?: MicrosoftFabricAccessKeys | null;
	};

/** Custom endpoint events destination properties. */
export type MicrosoftFabricCustomEndpointDestinationProperties = {
	[key: string]: MicrosoftFabricJsonValue;
};

/** Custom endpoint events destination response. */
export type MicrosoftFabricCustomEndpointDestinationResponse =
	MicrosoftFabricDestinationResponse & {
		type?: string | null;
	} & {
		/** The properties of the custom endpoint destination. */
		properties?: MicrosoftFabricCustomEndpointDestinationProperties | null;
	};

/** Custom endpoint events source properties. */
export type MicrosoftFabricCustomEndpointSourceProperties = {
	[key: string]: MicrosoftFabricJsonValue;
};

/** Custom endpoint events source response. */
export type MicrosoftFabricCustomEndpointSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the custom endpoint events source. */
		properties?: MicrosoftFabricCustomEndpointSourceProperties | null;
	};

/** Custom library. */
export type MicrosoftFabricCustomLibrary = MicrosoftFabricLibrary & {
	libraryType?: string | null;
};

/** Live pool hydration settings on the environment's spark compute. */
export type MicrosoftFabricCustomLivePoolSettings = {
	/** Maximum number of clusters to pre-hydrate during each activation cycle. Minimum: 1. The maximum allowed value is determined by the capacity size and is exposed on the instance pool settings as `InstancePool.maxClustersToHydrateLimit`. */
	maxClustersToHydrate?: number | null;
	/** Idle-time threshold after which a hydrated cluster is released, using the ISO 8601 duration format. Minimum: PT20M. Maximum: PT24H. */
	clusterIdleTimeout?: string | null;
	/** Maximum lifetime of a live pool activation, using the ISO 8601 duration format. The live pool job runs for this duration and then terminates. Minimum: PT30M. Maximum: PT24H. */
	customLivePoolLifespan?: string | null;
};

/** Flag controlling whether live pool support is active. Additional `CustomLivePoolSupport` values may be added over time. Enabled: Live pool support is active; Disabled: Live pool support is inactive. Configuration is retained. */
export type MicrosoftFabricCustomLivePoolSupport = string;

/** Custom pool. */
export type MicrosoftFabricCustomPool = {
	/** Custom pool ID. */
	id?: string | null;
	/** Custom pool name. */
	name?: string | null;
	/** Custom pool type. */
	type?: MicrosoftFabricCustomPoolType | null;
	/** Node family. */
	nodeFamily?: MicrosoftFabricNodeFamily | null;
	/** Node size. */
	nodeSize?: MicrosoftFabricSparkNodeSize | null;
	/** Autoscale. */
	autoScale?: MicrosoftFabricAutoScaleProperties | null;
	/** Dynamic executor allocation. */
	dynamicExecutorAllocation?: MicrosoftFabricSparkDynamicExecutorAllocationProperties | null;
};

/** Custom pool memory for Spark driver or Spark executor. Additional `CustomPoolMemory` types may be added over time. 28g: 28GB memory; 56g: 56G memory; 112g: 112G memory; 224g: 224G memory; 400g: 400G memory. */
export type MicrosoftFabricCustomPoolMemory = string;

/** Custom pool type. Additional `CustomPoolType` types may be added over time. Workspace: Workspace level custom pool; Capacity: Capacity level custom pool. */
export type MicrosoftFabricCustomPoolType = string;

export type MicrosoftFabricCustomPools = MicrosoftFabricPaginatedResponse & {
	/** A list of custom pools. */
	value?: Array<MicrosoftFabricCustomPool> | null;
};

/** Custom SQL pool element. */
export type MicrosoftFabricCustomSQLPool = {
	/** Friendly name for the SQL pool. */
	name?: string | null;
	/** Indicates that this is a default SQL pool. Only one pool can be marked as default. True - Sql Pool is the default, False - Sql Pool is not the default. */
	isDefault?: boolean | null;
	/** Maximum percentage of workspace resources that this SQL pool is allowed to consume. Value is an integer in the range 1-100. The sum of maxResourcePercentage values across all SQL pools must not exceed 100 */
	maxResourcePercentage?: number | null;
	/** Optimizes the SQL pool for read-heavy workloads. True - the SQL pool will leverage enhanced caching to improve read performance. False - the SQL pool will not use enhanced caching. Default is true. */
	optimizeForReads?: boolean | null;
	/** This is an object that holds the classifier that is applied to the SQL pool. */
	classifier?: MicrosoftFabricCustomSqlPoolClassifier | null;
};

/** A classifier element. */
export type MicrosoftFabricCustomSqlPoolClassifier = {
	/** Classifier element type. */
	type?: MicrosoftFabricCustomSqlPoolClassifierType | null;
	/** List of strings. */
	value?: Array<string> | null;
};

/** Classifier element type. Additional classifier element types may be added over time. Application Name: Refers to specific application names applied to the SQL pool; Application Name Regex: Refers to a regular expression pattern used to match the application names applied to the SQL pool; Statement Type: Refers to SQL statement types applied to the SQL pool. */
export type MicrosoftFabricCustomSqlPoolClassifierType = string;

/** A Custom Stream Connector object. */
export type MicrosoftFabricCustomStreamConnector = MicrosoftFabricCommonItem;

/** Custom Stream Connector public definition object. Refer to this article for more details on the structure of the Custom Stream Connector definition. */
export type MicrosoftFabricCustomStreamConnectorDefinition = {
	/** The format of the Custom Stream Connector definition. Additional CustomStreamConnectorDefinitionFormat types may be added over time. CustomStreamConnectorDefinitionV1: The initial version of the Custom Stream Connector definition format. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricCustomStreamConnectorDefinitionPart> | null;
};

/** Custom Stream Connector definition part object. */
export type MicrosoftFabricCustomStreamConnectorDefinitionPart = {
	/** The Custom Stream Connector part path. */
	path?: string | null;
	/** The Custom Stream Connector part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Custom Stream Connector public definition response. */
export type MicrosoftFabricCustomStreamConnectorDefinitionResponse = {
	definition?: MicrosoftFabricCustomStreamConnectorDefinition | null;
};

/** The properties of a Custom Stream Connector source. */
export type MicrosoftFabricCustomStreamConnectorSourceProperties = {
	/** The data connection identifier used to resolve runtime credentials and connectivity. */
	dataConnectionId?: string | null;
	/** The workspace identifier of the referenced Custom Stream Connector item. */
	workspaceId?: string | null;
	/** The identifier of the referenced Custom Stream Connector item. */
	itemId?: string | null;
	/** The connector configurations. Values may include placeholders (for example, ${password}) that are resolved server-side at runtime. */
	configurations?: Array<MicrosoftFabricCustomConnectorConfiguration> | null;
};

/** The response for a Custom Stream Connector source. */
export type MicrosoftFabricCustomStreamConnectorSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Custom Stream Connector source. */
		properties?: MicrosoftFabricCustomStreamConnectorSourceProperties | null;
	};

/** A list of Custom Stream Connectors. */
export type MicrosoftFabricCustomStreamConnectors =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Custom Stream Connectors. */
		value?: Array<MicrosoftFabricCustomStreamConnector> | null;
	};

export type MicrosoftFabricDailyScheduleConfig =
	MicrosoftFabricScheduleConfig & {
		type?: string | null;
	} & {
		/** A list of time slots in the hh:mm format. The maximum time slots you can use is 100. */
		times?: Array<string> | null;
	};

/** A dashboard object. */
export type MicrosoftFabricDashboard = MicrosoftFabricCommonItem;

/** A list of dashboards. */
export type MicrosoftFabricDashboards = MicrosoftFabricPaginatedResponse & {
	/** A list of dashboards. */
	value?: Array<MicrosoftFabricDashboard> | null;
};

/** Full data access role object including server-assigned id. */
export type MicrosoftFabricDataAccessRole =
	MicrosoftFabricDataAccessRoleBase & {
		/** The unique id for the Data access role. */
		id?: string | null;
	};

/** Base data access role object used for single-role operations (does not include id). Represents a set of permissions and permission scopes that define allowed actions for scoped data. */
export type MicrosoftFabricDataAccessRoleBase = {
	/** The name of the Data access role. */
	name?: string | null;
	/** The kind of the Data access role. Currently, the only supported kind is `Policy`. Additional kind types may be added over time. Policy: Policy-based data access role. */
	kind?: string | null;
	/** The array of permissions that make up the Data access role. */
	decisionRules?: Array<MicrosoftFabricDecisionRule> | null;
	/** The members object which contains the members of the role as arrays of different member types. */
	members?: MicrosoftFabricMembers | null;
};

/** Data access role object returned by list operations. Includes the entity tag (ETag) used for concurrency control. */
export type MicrosoftFabricDataAccessRoleListItem =
	MicrosoftFabricDataAccessRole & {
		/** Entity tag for the role, used for concurrency control. */
		eTag?: string | null;
	};

/** A paginated list of a principal's metadata records on an item, each with the level of access and any column-level and row-level constraints. The effective access state is exposed through the response ETag for change detection and concurrency control. */
export type MicrosoftFabricDataAccessRolePrincipalAccess =
	MicrosoftFabricPaginatedResponse & {
		/** The list of effective access entries. Each entry is a polymorphic object (`Folder` or `Table` or `ExpandedTable`) keyed by the `type` discriminator. */
		value?: Array<MicrosoftFabricOneLakePrincipalAccessBaseMetadataVariants> | null;
	};

export type MicrosoftFabricDataAccessRoles =
	MicrosoftFabricPaginatedResponse & {
		/** A list of roles that are used to manage data access security and ensure that only authorized users can view certain data. A role represents a set of permissions and permission scopes that define what actions its members are allowed to perform for the data in scope. Members are users or groups who have been granted the role, and they can read the data based on the permissions assigned to the rol... */
		value?: Array<MicrosoftFabricDataAccessRoleListItem> | null;
	};

/** A DataAgent object. */
export type MicrosoftFabricDataAgent = MicrosoftFabricCommonItem & {
	/** The DataAgent properties. */
	properties?: MicrosoftFabricDataAgentProperties | null;
};

/** A DataAgent datasource. */
export type MicrosoftFabricDataAgentDatasourceResponse = {
	/** The datasource ID. */
	id?: string | null;
	/** Custom AI instructions specific to this datasource. */
	instructions?: string | null;
	/** The datasource type. */
	type?: MicrosoftFabricDatasourceType | null;
	/** The display name of the datasource. */
	displayName?: string | null;
	/** The description of the datasource. */
	description?: string | null;
};

/** A DataAgent datasource. */
export type MicrosoftFabricDataAgentDatasourceResponseVariants =
	| MicrosoftFabricFabricItemDatasource
	| MicrosoftFabricLakehouseTablesDatasource;

/** A paginated list of DataAgent datasources. */
export type MicrosoftFabricDataAgentDatasources =
	MicrosoftFabricPaginatedResponse & {
		/** A list of datasources. */
		value?: Array<MicrosoftFabricDataAgentDatasourceResponseVariants> | null;
	};

/** DataAgent public definition response. */
export type MicrosoftFabricDataAgentDefinitionResponse = {
	definition?: MicrosoftFabricDataAgentPublicDefinition | null;
};

/** A DataAgent fewshot. */
export type MicrosoftFabricDataAgentFewshot = {
	/** The fewshot ID. */
	id?: string | null;
	/** Natural language question. */
	question?: string | null;
	/** The SQL/KQL query answer. */
	query?: string | null;
	/** The validation status of the fewshot. */
	validationStatus?: MicrosoftFabricFewshotValidationStatus | null;
};

/** A paginated list of DataAgent fewshots. */
export type MicrosoftFabricDataAgentFewshots =
	MicrosoftFabricPaginatedResponse & {
		/** A list of fewshots. */
		value?: Array<MicrosoftFabricDataAgentFewshot> | null;
	};

/** The DataAgent properties. */
export type MicrosoftFabricDataAgentProperties = {
	/** The published description of the DataAgent. This description provides context when the agent appears in other experiences. It is set when the DataAgent is published and is not returned for an unpublished DataAgent. */
	publishedDescription?: string | null;
};

/** DataAgent public definition object. Refer to this article for more details on the structure of the DataAgent definition. */
export type MicrosoftFabricDataAgentPublicDefinition = {
	/** The format of the data agent definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricDataAgentPublicDefinitionPart> | null;
};

/** DataAgent definition part object. */
export type MicrosoftFabricDataAgentPublicDefinitionPart = {
	/** The DataAgent public definition part path. */
	path?: string | null;
	/** The DataAgent public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A Fabric data agent. */
export type MicrosoftFabricDataAgentReference =
	MicrosoftFabricContextReference & {
		itemType?: string | null;
	} & {
		/** The identifiers for the Fabric data agent. */
		identifiers?: MicrosoftFabricFabricItemIdentifiers | null;
	};

/** The DataAgent settings. */
export type MicrosoftFabricDataAgentSettingsResponse = {
	/** Custom AI system prompt for the DataAgent. */
	aiInstructions?: string | null;
};

/** The supported Fabric item type for a `FabricItem` datasource. Values use published Fabric item names. Additional DataAgentSupportedItemType types may be added over time. Report: Power BI report; SemanticModel: Power BI semantic model; Lakehouse: A lakehouse; KQLDatabase: A KQL database; Warehouse: A warehouse; MirroredDatabase: A mirrored database; MirroredAzureDatabricksCatalog: A mirrored Azu... */
export type MicrosoftFabricDataAgentSupportedItemType = string;

/** The metadata for a DataAgent topic file. */
export type MicrosoftFabricDataAgentTopic = {
	/** The file name of the topic. Must end with the .md extension and be unique within the datasource. */
	fileName?: string | null;
};

/** A paginated list of DataAgent topics. */
export type MicrosoftFabricDataAgentTopics =
	MicrosoftFabricPaginatedResponse & {
		/** A list of topics. */
		value?: Array<MicrosoftFabricDataAgentTopic> | null;
	};

/** A list of data agents. */
export type MicrosoftFabricDataAgents = MicrosoftFabricPaginatedResponse & {
	/** A list of data agents. */
	value?: Array<MicrosoftFabricDataAgent> | null;
};

/** A DataBuildToolJob object. */
export type MicrosoftFabricDataBuildToolJob = MicrosoftFabricCommonItem & {
	/** The DataBuildToolJob properties. */
	properties?: MicrosoftFabricDataBuildToolJobProperties | null;
};

/** The response payload for a DataBuildToolJob public definition. */
export type MicrosoftFabricDataBuildToolJobDefinitionResponse = {
	definition?: MicrosoftFabricDataBuildToolJobPublicDefinition | null;
};

/** DataBuildToolJob execute schedule. */
export type MicrosoftFabricDataBuildToolJobExecuteSchedule =
	MicrosoftFabricBaseItemSchedule;

/** The DataBuildToolJob properties. */
export type MicrosoftFabricDataBuildToolJobProperties = {
	/** OneLake path to the DataBuildToolJob root directory. */
	oneLakeRootPath?: string | null;
};

/** The DataBuildToolJob public definition object. Refer to this article for more details on the structure of the DataBuildToolJob definition. */
export type MicrosoftFabricDataBuildToolJobPublicDefinition = {
	/** The format of the DataBuildToolJob definition. Additional formats may be added over time. DataBuildToolJobV1: The format for DataBuildToolJob definitions, designed to support CI/CD scenarios in Fabric. See DataBuildToolJob - DataBuildToolJobV1 specification for more details. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricDataBuildToolJobPublicDefinitionPart> | null;
};

/** The DataBuildToolJob definition part object. */
export type MicrosoftFabricDataBuildToolJobPublicDefinitionPart = {
	/** The DataBuildToolJob public definition part path. */
	path?: string | null;
	/** The DataBuildToolJob public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of DataBuildToolJobs. */
export type MicrosoftFabricDataBuildToolJobs =
	MicrosoftFabricPaginatedResponse & {
		/** A list of DataBuildToolJobs. */
		value?: Array<MicrosoftFabricDataBuildToolJob> | null;
	};

/** A data pipeline object. */
export type MicrosoftFabricDataPipeline = MicrosoftFabricCommonItem;

/** Data pipeline public definition object. Refer to this article for more details on the structure of the Data pipeline definition. */
export type MicrosoftFabricDataPipelineDefinition = {
	/** The format of the data pipeline definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricDataPipelineDefinitionPart> | null;
};

/** Data pipeline definition part object. */
export type MicrosoftFabricDataPipelineDefinitionPart = {
	/** The data pipeline part path. */
	path?: string | null;
	/** The data pipeline part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Data pipeline public definition response. */
export type MicrosoftFabricDataPipelineDefinitionResponse = {
	definition?: MicrosoftFabricDataPipelineDefinition | null;
};

/** A data pipeline execute job instance. */
export type MicrosoftFabricDataPipelineExecuteJobInstance =
	MicrosoftFabricItemJobInstance;

/** A list of data pipeline execute job instances. */
export type MicrosoftFabricDataPipelineExecuteJobInstances =
	MicrosoftFabricPaginatedResponse & {
		/** A list of data pipeline execute job instances. */
		value?: Array<MicrosoftFabricDataPipelineExecuteJobInstance> | null;
	};

/** Data pipeline execute schedule. */
export type MicrosoftFabricDataPipelineExecuteSchedule =
	MicrosoftFabricBaseItemSchedule;

/** A list of data pipeline execute schedules. */
export type MicrosoftFabricDataPipelineExecuteSchedules =
	MicrosoftFabricPaginatedResponse & {
		/** A list of data pipeline execute schedules. */
		value?: Array<MicrosoftFabricDataPipelineExecuteSchedule> | null;
	};

/** A list of data pipelines. */
export type MicrosoftFabricDataPipelines = MicrosoftFabricPaginatedResponse & {
	/** A list of data pipelines. */
	value?: Array<MicrosoftFabricDataPipeline> | null;
};

/** A datasource schema element. */
export type MicrosoftFabricDataSourceElement = {
	/** The element identifier. Use as rootId to drill deeper into the schema tree. */
	id?: string | null;
	/** Whether this element is selected for use by the DataAgent. */
	isSelected?: boolean | null;
	/** Human-readable name of the element. */
	displayName?: string | null;
	/** The type of schema element. */
	type?: MicrosoftFabricElementType | null;
	/** Data type for columns (e.g., int, string). Present only for column elements. */
	dataType?: string | null;
	/** User-set description of the element. */
	description?: string | null;
	/** Whether this element has children to drill into. */
	hasSubElements?: boolean | null;
	/** Indicates if the element exists in the live schema. */
	state?: MicrosoftFabricElementState | null;
	/** Index state for lakehouse file directories. */
	indexState?: MicrosoftFabricIndexState | null;
	/** The last time this element was synchronized from the datasource schema, as an ISO 8601 timestamp (e.g., 2025-06-15T10:30:00Z). */
	lastSyncDateTime?: string | null;
};

/** A paginated list of datasource schema elements. */
export type MicrosoftFabricDataSourceElements =
	MicrosoftFabricPaginatedResponse & {
		/** A list of schema elements. */
		value?: Array<MicrosoftFabricDataSourceElement> | null;
	};

/** The data source format of the table. Additional DataSourceFormat types may be added over time. DELTA: Delta format. */
export type MicrosoftFabricDataSourceFormat = string;

/** Represents the start type of the data source. Additional start types may be added over time. Now: The data source starts now; WhenLastStopped: The data source starts when it was last stopped; CustomTime: The data source starts at a custom time. */
export type MicrosoftFabricDataSourceStartType = string;

/** Represents the data type. Additional data types may be added over time. BigInt: BigInt data type; Float: Float data type; Nvarchar(max): Nvarchar(max) data type; DateTime: DateTime data type; Bit: Bit data type; Record: Record data type; Array: Array data type; Any: Unknown data type. */
export type MicrosoftFabricDataType = string;

/** Data warehouse notebook compute details. */
export type MicrosoftFabricDataWarehouseNotebookComputeDetails = {
	/** The primary warehouse. */
	primaryWarehouse?: MicrosoftFabricItemReferenceById | null;
	/** The data warehouse notebook monitoring infomation. */
	monitoringInfo?: MicrosoftFabricDataWarehouseNotebookMonitoringInfo | null;
};

/** Data warehouse notebook job instance properties. */
export type MicrosoftFabricDataWarehouseNotebookJobInstanceProperties =
	MicrosoftFabricNotebookJobInstanceProperties & {
		compute?: string | null;
	} & {
		/** The details of data warehouse notebook job instance. */
		computeDetails?: MicrosoftFabricDataWarehouseNotebookComputeDetails | null;
	};

/** Data Warehouse notebook monitoring information. */
export type MicrosoftFabricDataWarehouseNotebookMonitoringInfo = {
	/** Notebook execution snapshot url. */
	executionSnapshotUrl?: string | null;
};

/** A catalog from Unity Catalog */
export type MicrosoftFabricDatabricksCatalog = {
	/** The name of the catalog. */
	name?: string | null;
	/** The type of the catalog. */
	catalogType?: MicrosoftFabricCatalogType | null;
	/** The storage location of the catalog. */
	storageLocation?: string | null;
	/** The full name of the catalog. This variable depends on name. */
	fullName?: string | null;
};

/** A list of catalogs from Unity Catalog. */
export type MicrosoftFabricDatabricksCatalogs =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Catalogs. */
		value?: Array<MicrosoftFabricDatabricksCatalog> | null;
		/** Error is set if unable to fetch catalogs */
		Error?: MicrosoftFabricErrorResponse | null;
	};

/** A schema from Unity Catalog */
export type MicrosoftFabricDatabricksSchema = {
	/** The name of the schema, relative to the parent catalog. */
	name?: string | null;
	/** The storage location of the schema. */
	storageLocation?: string | null;
	/** The full name of the schema, in the form of catalog_name.schema_name. */
	fullName?: string | null;
};

/** A list of schemas from Unity Catalog. */
export type MicrosoftFabricDatabricksSchemas =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Databricks schemas. */
		value?: Array<MicrosoftFabricDatabricksSchema> | null;
		/** Error is set if unable to fetch schemas */
		Error?: MicrosoftFabricErrorResponse | null;
	};

/** A table from Unity Catalog */
export type MicrosoftFabricDatabricksTable = {
	/** The name of the table, relative to the parent schema. */
	name?: string | null;
	/** The storage location of the table. */
	storageLocation?: string | null;
	/** The full name of the table, in the form of catalog_name.schema_name.table_name. */
	fullName?: string | null;
	/** The type of the table. */
	tableType?: MicrosoftFabricMirroredAzureDatabricksCatalogTableType | null;
	/** The data source format of the table. */
	dataSourceFormat?: MicrosoftFabricDataSourceFormat | null;
};

/** A list of tables from Unity Catalog. */
export type MicrosoftFabricDatabricksTables =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Databricks tables. */
		value?: Array<MicrosoftFabricDatabricksTable> | null;
		/** Error is set if unable to fetch tables */
		Error?: MicrosoftFabricErrorResponse | null;
	};

/** A Dataflow object. */
export type MicrosoftFabricDataflow = MicrosoftFabricCommonItem;

/** A Dataflow parameter of type Boolean. */
export type MicrosoftFabricDataflowBooleanParameter =
	MicrosoftFabricDataflowParameter & {
		type?: string | null;
	} & {
		/** The value with which the parameter will be refreshed if none is provided when executing the dataflow. */
		defaultValue?: boolean | null;
	};

/** A Dataflow parameter of type Date. String in the format `yyyy-MM-dd` (Example: `2025-09-15` for the date Sep 15, 2025). Use "Automatic" type to override this type of parameter when executing the dataflow. */
export type MicrosoftFabricDataflowDateParameter =
	MicrosoftFabricDataflowParameter & {
		type?: string | null;
	} & {
		/** The value with which the parameter will be refreshed if none is provided when executing the dataflow. */
		defaultValue?: string | null;
	};

/** A Dataflow parameter of type DateTime. String in the format `yyyy-MM-ddTHH:mm:ss.xxxZ` (Example: `2025-09-15T21:45:00.000Z`). */
export type MicrosoftFabricDataflowDateTimeParameter =
	MicrosoftFabricDataflowParameter & {
		type?: string | null;
	} & {
		/** The value with which the parameter will be refreshed if none is provided when executing the dataflow. */
		defaultValue?: string | null;
	};

/** A Dataflow parameter of type DateTimeZone. String in the format `yyyy-MM-ddTHH:mm:sszzz` (Example: `2025-09-15T21:45:00+02:00`). Use "Automatic" type to override this type of parameter when executing the dataflow. */
export type MicrosoftFabricDataflowDateTimeZoneParameter =
	MicrosoftFabricDataflowParameter & {
		type?: string | null;
	} & {
		/** The value with which the parameter will be refreshed if none is provided when executing the dataflow. */
		defaultValue?: string | null;
	};

/** Dataflow public definition object. Refer to this article for more details on the structure of the Dataflow definition. */
export type MicrosoftFabricDataflowDefinition = {
	/** The format of the data flow definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricDataflowDefinitionPart> | null;
};

/** Dataflow definition part object. */
export type MicrosoftFabricDataflowDefinitionPart = {
	/** The Dataflow public definition part path. */
	path?: string | null;
	/** The Dataflow public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Dataflow public definition response. */
export type MicrosoftFabricDataflowDefinitionResponse = {
	definition?: MicrosoftFabricDataflowDefinition | null;
};

/** A Dataflow parameter of type Duration. String in the format `\Pd\DTH\Hm\Ms\S` (Example: `P5DT14H35M30S` for 5 days, 14 hours, 35 minutes and 30 seconds). Use "Automatic" type to override this type of parameter when executing the dataflow. */
export type MicrosoftFabricDataflowDurationParameter =
	MicrosoftFabricDataflowParameter & {
		type?: string | null;
	} & {
		/** The value with which the parameter will be refreshed if none is provided when executing the dataflow. */
		defaultValue?: string | null;
	};

/** The execution data payload for Dataflow */
export type MicrosoftFabricDataflowExecutionPayload = {
	/** Options to run the execute operation. Additional executeOptions may be added over time. SkipApplyChanges: Default Value. Apply Changes operation is skipped; ApplyChangesIfNeeded: Appply Changes operation is done if needed. Can be used when the latest changes are required for Execute. */
	executeOption?: string | null;
	/** A list of parameters to override during execution. */
	parameters?: Array<MicrosoftFabricItemJobParameter> | null;
};

/** A Dataflow parameter of type Long. */
export type MicrosoftFabricDataflowIntegerParameter =
	MicrosoftFabricDataflowParameter & {
		type?: string | null;
	} & {
		/** The value with which the parameter will be refreshed if none is provided when executing the dataflow. */
		defaultValue?: number | null;
	};

/** The migration result for a Gen1 dataflow. */
export type MicrosoftFabricDataflowMigration = {
	/** The identifier of the dataflow, which is preserved by a successful in-place upgrade. */
	dataflowId?: string | null;
	/** The source Gen1 dataflow display name. */
	dataflowName?: string | null;
	/** The resulting Dataflow Gen2 display name, which may differ from the source display name. */
	targetDataflowName?: string | null;
	/** The identifier of the workspace containing the dataflow. */
	workspaceId?: string | null;
	/** The display name of the workspace containing the dataflow. */
	workspaceName?: string | null;
	/** The readiness verdict evaluated for the dataflow during the upgrade. This property does not report `UpgradeUnavailable`; a readiness result that predicts failure is reported as `NeedsAttention` because the migration status and migration error describe the actual outcome. */
	assessmentStatus?: MicrosoftFabricDataflowUpgradeReadinessStatus | null;
	/** The changes required before the dataflow can be upgraded. This property is omitted when no changes are required. */
	requiredActions?: Array<MicrosoftFabricDataflowUpgradeRequiredAction> | null;
	/** The migration outcome for the dataflow. */
	migrationStatus?: MicrosoftFabricDataflowMigrationStatus | null;
	/** The time when the dataflow migration reached a terminal state. This property is omitted when the time is not available. When present, the value is in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	migrationEndDateTime?: string | null;
	/** The failure detail for the dataflow migration. This property is present only when the migration status is `Failed`, and `isRetriable` is always included. The `requestId` contains the upgrade operation ID. The error code is one of `InsufficientPrivileges`, `DataflowNotFound`, `DataflowBusy`, `DataflowRequiresChanges`, `CapacityOrLicenseNotSupported`, or `UpgradeFailed`. */
	migrationError?:
		| (MicrosoftFabricErrorResponse & {
				/** Indicates whether the dataflow migration can be retried. */
				isRetriable?: boolean | null;
		  })
		| null;
};

/** The outcome of a Gen1 dataflow migration. Additional DataflowMigrationStatus types may be added over time. Unknown: The migration outcome was not populated and indicates a service defect if returned; Succeeded: The dataflow was upgraded successfully; Failed: The dataflow failed to upgrade. */
export type MicrosoftFabricDataflowMigrationStatus = string;

/** A Dataflow parameter of type double. */
export type MicrosoftFabricDataflowNumberParameter =
	MicrosoftFabricDataflowParameter & {
		type?: string | null;
	} & {
		/** The value with which the parameter will be refreshed if none is provided when executing the dataflow. */
		defaultValue?: number | null;
	};

/** Base type for a Dataflow parameter that contains the corresponding properties for all parameters. */
export type MicrosoftFabricDataflowParameter = {
	/** The name of the parameter. */
	name?: string | null;
	/** A description of the parameter. */
	description?: string | null;
	/** Indicates whether the parameter is required. */
	isRequired?: boolean | null;
	/** The type of the parameter. Additional type types may be added over time. String: The parameter value is of type string; Boolean: The parameter value is of type boolean; Integer: The parameter value is of type long; Number: The parameter value is of type double; DateTime: The parameter value is of type DateTime. The time is in UTC, using the YYYY-MM-DDTHH:mm:ssZ format; DateTimeZone: The paramet... */
	type?: string | null;
};

/** Base type for a Dataflow parameter that contains the corresponding properties for all parameters. */
export type MicrosoftFabricDataflowParameterVariants =
	| MicrosoftFabricDataflowStringParameter
	| MicrosoftFabricDataflowBooleanParameter
	| MicrosoftFabricDataflowIntegerParameter
	| MicrosoftFabricDataflowNumberParameter
	| MicrosoftFabricDataflowDateTimeParameter
	| MicrosoftFabricDataflowDateTimeZoneParameter
	| MicrosoftFabricDataflowDateParameter
	| MicrosoftFabricDataflowTimeParameter
	| MicrosoftFabricDataflowDurationParameter;

/** A list of Dataflow parameters. */
export type MicrosoftFabricDataflowParameters =
	MicrosoftFabricPaginatedResponse & {
		/** A list of parameters defined in the Dataflow. */
		value?: Array<MicrosoftFabricDataflowParameterVariants> | null;
	};

/** Dataflow schedule. */
export type MicrosoftFabricDataflowSchedule = MicrosoftFabricItemSchedule;

/** A Dataflow parameter of type String. */
export type MicrosoftFabricDataflowStringParameter =
	MicrosoftFabricDataflowParameter & {
		type?: string | null;
	} & {
		/** The value with which the parameter will be refreshed if none is provided when executing the dataflow . */
		defaultValue?: string | null;
	};

/** A Dataflow parameter of type Time. String in the format `HH:mm:ss` (Example: `21:45:00` for 9:45 PM). Use "Automatic" type to override this type of parameter when executing the dataflow. */
export type MicrosoftFabricDataflowTimeParameter =
	MicrosoftFabricDataflowParameter & {
		type?: string | null;
	} & {
		/** The value with which the parameter will be refreshed if none is provided when executing the dataflow. */
		defaultValue?: string | null;
	};

/** The upgrade readiness assessment for a Gen1 dataflow. */
export type MicrosoftFabricDataflowUpgradeReadiness = {
	/** The identifier of the assessed Gen1 dataflow. */
	id?: string | null;
	/** The display name of the Gen1 dataflow. */
	displayName?: string | null;
	/** The overall readiness verdict for the dataflow. The value is the highest severity among the reasons in this order: `UpgradeUnavailable`, `NeedsAttention`, and `ReadyToMigrate`. `Unknown` is not an aggregation outcome and means the readiness assessment could not be completed. */
	status?: MicrosoftFabricDataflowUpgradeReadinessStatus | null;
	/** The reasons behind the readiness verdict. This property is omitted when the status is `ReadyToMigrate` and is always present when the status is `Unknown`. */
	reasons?: Array<MicrosoftFabricDataflowUpgradeReadinessReason> | null;
};

/** A paginated list of Gen1 dataflow upgrade readiness results. */
export type MicrosoftFabricDataflowUpgradeReadinessList =
	MicrosoftFabricPaginatedResponse & {
		/** The Gen1 dataflow upgrade readiness results. */
		value?: Array<MicrosoftFabricDataflowUpgradeReadiness> | null;
	};

/** A reason contributing to a Gen1 dataflow upgrade readiness verdict. */
export type MicrosoftFabricDataflowUpgradeReadinessReason = {
	/** The readiness severity contributed by this reason. */
	status?: MicrosoftFabricDataflowUpgradeReadinessStatus | null;
	/** The stable code identifying the readiness reason. */
	code?: MicrosoftFabricDataflowUpgradeReasonCode | null;
	/** The human-readable message accompanying the reason code. */
	message?: string | null;
};

/** The Gen1 dataflow upgrade readiness status. Additional DataflowUpgradeReadinessStatus types may be added over time. Unknown: The readiness assessment could not be completed and should be reported for investigation; ReadyToMigrate: The upgrade is expected to succeed without changes before or after the upgrade; NeedsAttention: The upgrade is expected to succeed, but follow-up changes may be neede... */
export type MicrosoftFabricDataflowUpgradeReadinessStatus = string;

/** The reason for a Gen1 dataflow upgrade readiness result. Additional DataflowUpgradeReasonCode types may be added over time. MightBeAccessedByDirectQuery: The dataflow might be accessed through DirectQuery; HasByolAsStorage: The dataflow uses bring-your-own-lake storage; HasIncrementalRefresh: The dataflow uses incremental refresh; HasLinkedEntities: The dataflow has linked entities; IsReference... */
export type MicrosoftFabricDataflowUpgradeReasonCode = string;

/** A change required before a Gen1 dataflow can be upgraded. */
export type MicrosoftFabricDataflowUpgradeRequiredAction = {
	/** The readiness severity contributed by this required action. */
	status?: MicrosoftFabricDataflowUpgradeReadinessStatus | null;
	/** The stable reason code identifying the required change. */
	code?: MicrosoftFabricDataflowUpgradeReasonCode | null;
	/** The human-readable description of the required change. */
	message?: string | null;
};

/** The result of a Gen1 dataflow upgrade batch. */
export type MicrosoftFabricDataflowUpgradeResult = {
	/** The roll-up counts for the upgrade batch. */
	summary?: MicrosoftFabricDataflowUpgradeSummary | null;
	/** The migration result for each requested dataflow. */
	migrations?: Array<MicrosoftFabricDataflowMigration> | null;
};

/** The roll-up counts for a Gen1 dataflow upgrade batch. */
export type MicrosoftFabricDataflowUpgradeSummary = {
	/** The total number of dataflows in the request. */
	totalCount?: number | null;
	/** The number of dataflows that were upgraded successfully. */
	succeededCount?: number | null;
	/** The number of dataflows that failed to upgrade. */
	failedCount?: number | null;
};

/** A list of Dataflows. */
export type MicrosoftFabricDataflows = MicrosoftFabricPaginatedResponse & {
	/** A list of Dataflows. */
	value?: Array<MicrosoftFabricDataflow> | null;
};

/** A datamart object. */
export type MicrosoftFabricDatamart = MicrosoftFabricCommonItem;

/** A list of datamarts. */
export type MicrosoftFabricDatamarts = MicrosoftFabricPaginatedResponse & {
	/** A list of datamarts. */
	value?: Array<MicrosoftFabricDatamart> | null;
};

/** The datasource type. Additional DatasourceType types may be added over time. FabricItem: A datasource backed by a supported Fabric item; LakehouseTables: A datasource backed by a lakehouse in tables-only mode. */
export type MicrosoftFabricDatasourceType = string;

/** An object containing the properties of the target Dataverse data source. */
export type MicrosoftFabricDataverse = {
	/** URI that indicates the Dataverse target environment's domain name. The URI should be formatted as "https://[orgname].crm[xx].dynamics.com", where `[orgname]` represents the name of your Dataverse organization. */
	environmentDomain?: string | null;
	/** A string representing the connection that is bound with the shortcut. The connectionId is a unique identifier used to establish a connection between the shortcut and the target datasource. To find this connection ID, first create a cloud connection to be used by the shortcut when connecting to the Dataverse data location. Open the cloud connection's Settings view and copy the connection ID; thi... */
	connectionId?: string | null;
	/** Specifies the DeltaLake folder path where the target data is stored. */
	deltaLakeFolder?: string | null;
	/** Specifies the name of the target table in Dataverse */
	tableName?: string | null;
};

/** Specifies a date to trigger the job. The value must be a valid date. Otherwise, it will be skipped. */
export type MicrosoftFabricDayOfMonth = MicrosoftFabricMonthlyOccurrence & {
	occurrenceType?: string | null;
} & {
	/** Specifies a date to trigger the job, using a value between 1 and 31. For example, 2 means the second day of the month. The date must be valid. If an invalid date is provided, such as February 31st, it will automatically skip to the month that includes the 31st day. */
	dayOfMonth?: number | null;
};

/** Days of the week Monday: Monday; Tuesday: Tuesday; Wednesday: Wednesday; Thursday: Thursday; Friday: Friday; Saturday: Saturday; Sunday: Sunday. */
export type MicrosoftFabricDayOfWeek = string;

/** Specifies a rule for matching the requested action. Contains effect (Permit) and Permission which determine whether a user or entity is authorized to perform a specific action (e.g., read) on a resource. Permission is a set of scopes, defined by attributes, that must match the requested action for the rule to apply. */
export type MicrosoftFabricDecisionRule = {
	/** The effect that a role has on access to the data resource. Currently, the only supported effect type is `Permit`, which grants access to the resource. Additional effect types may be added over time. Permit: the effect type Permit. */
	effect?: string | null;
	/** The `permission` property is an array that specifies the scope and level of access for a requested action. The array must contain exactly two PermissionScope objects: `Path` and `Action`. The `scope` is defined using the `PermissionScope` object, with `attributeValueIncludedIn` specifying either the location of the resource being accessed or the type of action being granted. The `access` refers... */
	permission?: Array<MicrosoftFabricPermissionScope> | null;
	/** Any constraints such as row or column level security that are applied to tables as part of this role. If not included, no constraints apply to any tables in the role. */
	constraints?: {
		/** The array of column constraints applied to one or more tables in the data access role. */
		columns?: Array<MicrosoftFabricColumnConstraint> | null;
		/** The array of row constraints applied to one or more tables in the data access role. */
		rows?: Array<MicrosoftFabricRowConstraint> | null;
	} | null;
};

/** The default option for a network communications policy. Additional network connection defaults may be added over time. Allow: Allow all connections; Deny: Deny all connections. */
export type MicrosoftFabricDefaultAction = string;

/** The default stream properties. */
export type MicrosoftFabricDefaultStreamProperties = {
	[key: string]: MicrosoftFabricJsonValue;
};

/** Default stream response. */
export type MicrosoftFabricDefaultStreamResponse =
	MicrosoftFabricStreamResponse & {
		type?: string | null;
	} & {
		/** The properties of the default stream. */
		properties?: MicrosoftFabricDefaultStreamProperties | null;
	};

/** The Fabric component (workspace, capacity or domain) that the tenant setting was delegated from. Additional `DelegatedFrom` may be added over time. Tenant: The setting is delegated from a tenant; Capacity: The setting is delegated from a capacity; Domain: The setting is delegated from a domain. */
export type MicrosoftFabricDelegatedFrom = string;

/** A deployment execution plan. */
export type MicrosoftFabricDeploymentExecutionPlan = {
	/** The collection of execution plan steps. */
	steps?: Array<MicrosoftFabricDeploymentExecutionStep> | null;
};

/** A deployment execution step. */
export type MicrosoftFabricDeploymentExecutionStep = {
	/** The step index. */
	index?: number | null;
	/** The deployment step description. */
	description?: string | null;
	/** The status of the deployment pipeline operation. Additional statuses may be added over time. NotStarted: The deployment pipeline operation didn't start; Running: The deployment pipeline operation is running; Succeeded: The deployment pipeline operation succeeded; Failed: The deployment pipeline operation failed. */
	status?: string | null;
	/** Is an item new, different or identical to items in the target stage before deployment. */
	preDeploymentDiffState?: MicrosoftFabricItemPreDeploymentDiffState | null;
	/** The source and target items of the step. */
	sourceAndTarget?: MicrosoftFabricDeploymentSourceAndTarget | null;
	/** The error details. Only applicable if the deployment pipeline operation failed. */
	error?: MicrosoftFabricErrorResponse | null;
};

/** Deployment configuration options for the deployment. */
export type MicrosoftFabricDeploymentOptions = {
	/** Indicates whether cross region deployment is enabled. True - enabled, False - disabled. Default value is false. */
	allowCrossRegionDeployment?: boolean | null;
	/** Per-item deployment options. Each entry targets its item by source item ID and applies its options to that item. */
	itemOptionsBySourceItemId?: Array<MicrosoftFabricItemOptionsBySourceItemIdEntry> | null;
	/** A reference to a deployment plan item to orchestrate the deployment. When provided, the plan controls item deployment ordering and executes pre/post deployment actions. When absent or null, the operation behaves as today. Currently, only the `ByItemId` reference type is supported. Deployment plan support is currently in Beta. This property can be used only when the query parameter `beta` is set... */
	deploymentPlan?: MicrosoftFabricDeploymentPlanReferenceVariants | null;
};

/** A Fabric deployment pipeline. */
export type MicrosoftFabricDeploymentPipeline = {
	/** The deployment pipeline ID. */
	id?: string | null;
	/** The deployment pipeline display name. */
	displayName?: string | null;
	/** The deployment pipeline description. */
	description?: string | null;
};

/** A Fabric deployment pipeline. */
export type MicrosoftFabricDeploymentPipelineExtendedInfo =
	MicrosoftFabricDeploymentPipeline & {
		/** The collection of deployment pipeline stages. */
		stages?: Array<MicrosoftFabricDeploymentPipelineStage> | null;
	};

/** The configuration details for creating a new workspace. Required when deploying to a stage that has no assigned workspaces. */
export type MicrosoftFabricDeploymentPipelineNewWorkspaceConfiguration = {
	/** The name of the new workspace. The display name cannot contain more than 256 characters. */
	name?: string | null;
	/** The ID of the capacity that the new workspace will be assigned to. If unspecified and the API caller has permissions for the source stage workspace capacity, then that capacity will be used. Otherwise, Fabric will select a capacity that the API caller has permissions for. */
	capacityId?: string | null;
};

/** A Fabric deployment pipeline operation. */
export type MicrosoftFabricDeploymentPipelineOperation = {
	/** The operation ID. */
	id?: string | null;
	/** The operation type. Additional types may be added over time. Deploy: Deploy content between stages. */
	type?: string | null;
	/** The deployment pipeline operation status. Additional statuses may be added over time. NotStarted: Operation not started; Running: Operation running; Succeeded: Operation succeeded; Failed: Operation failed. */
	status?: string | null;
	/** The date and time that the operation was last updated. */
	lastUpdatedTime?: string | null;
	/** The date and time that the operation started. */
	executionStartTime?: string | null;
	/** The date and time that the operation ended. */
	executionEndTime?: string | null;
	/** The ID of a source deployment pipeline stage. */
	sourceStageId?: string | null;
	/** The ID of a target deployment pipeline stage. */
	targetStageId?: string | null;
	/** The principal that performed the deployment pipeline operation. */
	performedBy?: MicrosoftFabricPrincipalVariants | null;
	/** The number of deployed items in the source stage, that are new, identical or different to items in the target stage, before deployment. */
	preDeploymentDiffInformation?: MicrosoftFabricPreDeploymentDiffInformation | null;
	/** A note representing a description of the operation. */
	note?: MicrosoftFabricDeploymentPipelineOperationNote | null;
};

/** A Fabric deployment pipeline operation. */
export type MicrosoftFabricDeploymentPipelineOperationExtendedInfo =
	MicrosoftFabricDeploymentPipelineOperation & {
		/** The deployment execution plan. */
		executionPlan?: MicrosoftFabricDeploymentExecutionPlan | null;
	};

/** A note describing the deployment. */
export type MicrosoftFabricDeploymentPipelineOperationNote = {
	/** Text describing the deployment. */
	content?: string | null;
	/** Indicates whether the note content is truncated. True - the note content is truncated, False - the note content isn't truncated. Default value is false. */
	isTruncated?: boolean | null;
};

/** A collection of Fabric deployment pipeline operations. */
export type MicrosoftFabricDeploymentPipelineOperations =
	MicrosoftFabricPaginatedResponse & {
		/** The collection of deployment pipeline operations. */
		value?: Array<MicrosoftFabricDeploymentPipelineOperation> | null;
	};

/** A Deployment Pipeline role. Additional Deployment Pipeline roles may be added over time. Admin: Enables administrative access to the deployment pipeline. */
export type MicrosoftFabricDeploymentPipelineRole = string;

/** A Fabric principal role assignment for a deployment pipeline. */
export type MicrosoftFabricDeploymentPipelineRoleAssignment = {
	/** The deployment pipeline role assignment ID. */
	id?: string | null;
	/** The principal. */
	principal?: MicrosoftFabricPrincipalVariants | null;
	/** The deployment pipeline role of the principal. */
	role?: MicrosoftFabricDeploymentPipelineRole | null;
};

export type MicrosoftFabricDeploymentPipelineRoleAssignments =
	MicrosoftFabricPaginatedResponse & {
		value?: Array<MicrosoftFabricDeploymentPipelineRoleAssignment> | null;
	};

/** A Fabric deployment pipeline stage. */
export type MicrosoftFabricDeploymentPipelineStage = {
	/** The deployment pipeline stage ID. */
	id?: string | null;
	/** The stage order, starting from zero. */
	order?: number | null;
	/** The deployment pipeline stage display name. */
	displayName?: string | null;
	/** The deployment pipeline stage description. */
	description?: string | null;
	/** The assigned workspace ID. Only applicable when there's an assigned workspace. */
	workspaceId?: string | null;
	/** The assigned workspace name. Only applicable when there's an assigned workspace and the user has access to the workspace. */
	workspaceName?: string | null;
	/** Indicates whether the deployment pipeline stage is public. True - the stage is public, False - the stage isn't public. */
	isPublic?: boolean | null;
};

/** Fabric item metadata for a deployment pipeline stage. */
export type MicrosoftFabricDeploymentPipelineStageItem = {
	/** The Fabric item ID. */
	itemId?: string | null;
	/** The Fabric item type. */
	itemType?: MicrosoftFabricItemType | null;
	/** The Fabric item display name. */
	itemDisplayName?: string | null;
	/** The ID of the Fabric item from the workspace assigned to the source stage, which will update the current Fabric item upon deployment. Applicable only when the user has at least contributor access to the source stage workspace. */
	sourceItemId?: string | null;
	/** The ID of the Fabric item from the workspace of the target stage, which will be updated by the current Fabric item upon deployment. Applicable only when the user has at least contributor access to the target stage workspace. */
	targetItemId?: string | null;
	/** The last deployment date and time of the Fabric item. */
	lastDeploymentTime?: string | null;
};

/** Supported items from a workspace that's assigned to a deployment pipeline stage. */
export type MicrosoftFabricDeploymentPipelineStageItems =
	MicrosoftFabricPaginatedResponse & {
		/** The items collection. */
		value?: Array<MicrosoftFabricDeploymentPipelineStageItem> | null;
	};

/** A Fabric deployment pipeline stage. */
export type MicrosoftFabricDeploymentPipelineStageRequest = {
	/** The deployment pipeline stage display name. The display name cannot contain more than 256 characters. */
	displayName?: string | null;
	/** The deployment pipeline stage description. The description cannot contain more than 1024 characters. */
	description?: string | null;
	/** Whether the deployment pipeline stage is public. */
	isPublic?: boolean | null;
};

/** A collection of Fabric deployment pipeline stages. */
export type MicrosoftFabricDeploymentPipelineStages =
	MicrosoftFabricPaginatedResponse & {
		/** The collection of deployment pipeline stages */
		value?: Array<MicrosoftFabricDeploymentPipelineStage> | null;
	};

/** A collection of Fabric deployment pipelines. */
export type MicrosoftFabricDeploymentPipelines =
	MicrosoftFabricPaginatedResponse & {
		/** A collection of deployment pipelines. */
		value?: Array<MicrosoftFabricDeploymentPipeline> | null;
	};

/** A deployment plan object. */
export type MicrosoftFabricDeploymentPlan = MicrosoftFabricCommonItem;

/** The response payload for a deployment plan public definition. */
export type MicrosoftFabricDeploymentPlanDefinitionResponse = {
	definition?: MicrosoftFabricDeploymentPlanPublicDefinition | null;
};

/** The deployment plan public definition object. Refer to this article for more details on the structure of the deployment plan definition. */
export type MicrosoftFabricDeploymentPlanPublicDefinition = {
	/** The format of the deployment plan definition. Additional `format` types may be added over time. DeploymentPlanFormat: The format for deployment plan definitions, designed to support CI/CD scenarios in Fabric. See Deployment plan - DeploymentPlanV1 specification for more details. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricDeploymentPlanPublicDefinitionPart> | null;
};

/** The deployment plan definition part object. */
export type MicrosoftFabricDeploymentPlanPublicDefinitionPart = {
	/** The deployment plan public definition part path. */
	path?: string | null;
	/** The deployment plan public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A reference to a deployment plan item. */
export type MicrosoftFabricDeploymentPlanReference = {
	/** The deployment plan reference type. */
	referenceType?: MicrosoftFabricDeploymentPlanReferenceType | null;
};

/** A deployment plan reference by item ID. */
export type MicrosoftFabricDeploymentPlanReferenceByItemId =
	MicrosoftFabricDeploymentPlanReference & {
		referenceType?: string | null;
	} & {
		/** The item ID of the deployment plan item. */
		itemId?: string | null;
	};

/** A deployment plan reference by logical ID. */
export type MicrosoftFabricDeploymentPlanReferenceByLogicalId =
	MicrosoftFabricDeploymentPlanReference & {
		referenceType?: string | null;
	} & {
		/** The logical ID of the deployment plan item. */
		logicalId?: string | null;
	};

/** The deployment plan reference type. Additional `DeploymentPlanReferenceType` types may be added over time. ByItemId: The deployment plan is referenced by its item ID; ByLogicalId: The deployment plan is referenced by its logical ID. */
export type MicrosoftFabricDeploymentPlanReferenceType = string;

/** A reference to a deployment plan item. */
export type MicrosoftFabricDeploymentPlanReferenceVariants =
	| MicrosoftFabricDeploymentPlanReferenceByItemId
	| MicrosoftFabricDeploymentPlanReferenceByLogicalId;

/** A list of deployment plans. */
export type MicrosoftFabricDeploymentPlans =
	MicrosoftFabricPaginatedResponse & {
		/** A list of deployment plans. */
		value?: Array<MicrosoftFabricDeploymentPlan> | null;
	};

/** Source and target items. */
export type MicrosoftFabricDeploymentSourceAndTarget = {
	/** The ID of the Fabric item that's deployed from the source stage. */
	sourceItemId?: string | null;
	/** The display name of the Fabric item that's deployed from the source stage. */
	sourceItemDisplayName?: string | null;
	/** The ID of the Fabric item that will be overwritten in the target stage. Only applies when overwriting a Fabric item. */
	targetItemId?: string | null;
	/** The name of the Fabric item that will be overwritten in the target stage. Only applies when overwriting a Fabric item. */
	targetItemDisplayName?: string | null;
	/** The type of the Fabric item that will be overwritten in the target stage. Only applies when overwriting a Fabric item. */
	itemType?: MicrosoftFabricItemType | null;
};

/** The derived stream properties. */
export type MicrosoftFabricDerivedStreamProperties = {
	inputSerialization?: MicrosoftFabricSerializationInfoVariants | null;
};

/** Derived stream response. */
export type MicrosoftFabricDerivedStreamResponse =
	MicrosoftFabricStreamResponse & {
		type?: string | null;
	} & {
		/** The properties of the derived stream. */
		properties?: MicrosoftFabricDerivedStreamProperties | null;
	};

/** Represents an Eventstream destination response. */
export type MicrosoftFabricDestinationResponse =
	MicrosoftFabricBaseDestination &
		MicrosoftFabricRuntimeInformation & {
			/** The type of the destination. */
			type?: MicrosoftFabricDestinationType | null;
		};

/** Represents an Eventstream destination response. */
export type MicrosoftFabricDestinationResponseVariants =
	| MicrosoftFabricActivatorDestinationResponse
	| MicrosoftFabricBusinessEventsDestinationResponse
	| MicrosoftFabricCustomEndpointDestinationResponse
	| MicrosoftFabricEventhouseDestinationResponse
	| MicrosoftFabricLakehouseDestinationResponse
	| MicrosoftFabricNotebookDestinationResponse;

/** Represents the type of the destination. Additional destination types may be added over time. Activator: The Activator destination type; BusinessEvents: The Business Events destination type; CustomEndpoint: The CustomEndpoint destination type; Eventhouse: The Eventhouse destination type; Lakehouse: The Lakehouse destination type; Notebook: The Notebook destination type. */
export type MicrosoftFabricDestinationType = string;

/** An digitaltwinbuilder object. */
export type MicrosoftFabricDigitalTwinBuilder = MicrosoftFabricCommonItem;

/** DigitalTwinBuilder public definition object. Refer to this article for more details on the structure of the DigitalTwinBuilder definition. */
export type MicrosoftFabricDigitalTwinBuilderDefinition = {
	/** The format of the digital twin builder definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricDigitalTwinBuilderDefinitionPart> | null;
};

/** DigitalTwinBuilder definition part object. */
export type MicrosoftFabricDigitalTwinBuilderDefinitionPart = {
	/** The DigitalTwinBuilder part path. */
	path?: string | null;
	/** The DigitalTwinBuilder part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** DigitalTwinBuilder public definition response. */
export type MicrosoftFabricDigitalTwinBuilderDefinitionResponse = {
	definition?: MicrosoftFabricDigitalTwinBuilderDefinition | null;
};

/** A Digital Twin Builder Flow object. */
export type MicrosoftFabricDigitalTwinBuilderFlow =
	MicrosoftFabricCommonItem & {
		/** The Digital Twin Builder Flow properties. */
		properties?: MicrosoftFabricDigitalTwinBuilderFlowProperties | null;
	};

/** The Digital Twin Builder Flow creation payload. */
export type MicrosoftFabricDigitalTwinBuilderFlowCreationPayload = {
	/** The Digital Twin Builder Item Reference. */
	digitalTwinBuilderItemReference?: MicrosoftFabricItemReferenceById | null;
};

/** The Digital Twin Builder Flow public definition response. */
export type MicrosoftFabricDigitalTwinBuilderFlowDefinitionResponse = {
	definition?: MicrosoftFabricDigitalTwinBuilderFlowPublicDefinition | null;
};

/** The Digital Twin Builder Flow properties. */
export type MicrosoftFabricDigitalTwinBuilderFlowProperties = {
	/** The Digital Twin Builder Item Reference. */
	digitalTwinBuilderItemReference?: MicrosoftFabricItemReferenceVariants | null;
};

/** The Digital Twin Builder Flow public definition object. Refer to this article for more details on the structure of the Digital Twin Builder Flow definition. */
export type MicrosoftFabricDigitalTwinBuilderFlowPublicDefinition = {
	/** The format of the digital twin builder flow definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricDigitalTwinBuilderFlowPublicDefinitionPart> | null;
};

/** Digital Twin Builder Flow definition part object. */
export type MicrosoftFabricDigitalTwinBuilderFlowPublicDefinitionPart = {
	/** The Digital Twin Builder Flow public definition part path. */
	path?: string | null;
	/** The Digital Twin Builder Flow public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of Digital Twin Builder Flows. */
export type MicrosoftFabricDigitalTwinBuilderFlows =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Digital Twin Builder Flows. */
		value?: Array<MicrosoftFabricDigitalTwinBuilderFlow> | null;
	};

/** A list of digitaltwinbuilders. */
export type MicrosoftFabricDigitalTwinBuilders =
	MicrosoftFabricPaginatedResponse & {
		/** A list of digitaltwinbuilders. */
		value?: Array<MicrosoftFabricDigitalTwinBuilder> | null;
	};

/** This object represents disabled file soft-delete settings for a workspace. The retention period is omitted. */
export type MicrosoftFabricDisabledOneLakeFileSoftDeleteSettings =
	MicrosoftFabricOneLakeFileSoftDeleteSettings & {
		status?: string | null;
	};

export type MicrosoftFabricDomain = MicrosoftFabricDomainBase & {
	/** The domain default sensitivity label. */
	defaultLabelId?: string | null;
};

/** Represents a domain or subdomain. */
export type MicrosoftFabricDomainBase = {
	/** The domain object ID. */
	id?: string | null;
	/** The name of the domain. */
	displayName?: string | null;
	/** The description of the domain. */
	description?: string | null;
	/** The domain parent object ID. */
	parentDomainId?: string | null;
};

/** Represents the domain members by the principal's request type. Additional request types may be added over time. Admin: Domain admin; Contributor: Domain contributor. */
export type MicrosoftFabricDomainRole = string;

/** Represents a domain role assignment. */
export type MicrosoftFabricDomainRoleAssignment = {
	/** The domain role of the principal. */
	role?: MicrosoftFabricDomainRole | null;
	/** The principal. */
	principal?: MicrosoftFabricPrincipalVariants | null;
};

/** A response wrapper for a list of domain role assignments with a continuation token. */
export type MicrosoftFabricDomainRoleAssignments =
	MicrosoftFabricPaginatedResponse & {
		/** The list of the domain role assignments. */
		value?: Array<MicrosoftFabricDomainRoleAssignment> | null;
	};

/** Represents domain tag scope. */
export type MicrosoftFabricDomainTagScope = MicrosoftFabricTagScope & {
	type?: string | null;
} & {
	/** Domain object ID */
	domainId?: string | null;
};

/** Domain tenant setting details. */
export type MicrosoftFabricDomainTenantSetting =
	MicrosoftFabricBaseTenantSetting & {
		/** Indicates whether the tenant setting can be delegated to a workspace admin. False - Workspace admin cannot override the tenant setting. True - Workspace admin can override the tenant setting. */
		delegateToWorkspace?: boolean | null;
		/** Tenant setting delegated from tenant, capacity or domain. */
		delegatedFrom?: MicrosoftFabricDelegatedFrom | null;
	};

/** A domain admin can override the tenant setting. */
export type MicrosoftFabricDomainTenantSettingOverride = {
	/** The ID of a domain. */
	id?: string | null;
	/** A list of domain tenant settings. */
	tenantSettings?: Array<MicrosoftFabricDomainTenantSetting> | null;
};

/** A list of tenant settings overrides. */
export type MicrosoftFabricDomainTenantSettingOverrides =
	MicrosoftFabricPaginatedResponse & {
		/** A list of tenant settings that were overridden by a domain admin. */
		value?: Array<MicrosoftFabricDomainTenantSettingOverride> | null;
	};

/** Represents a workspace in a domain. */
export type MicrosoftFabricDomainWorkspace = {
	/** The workspace ID. */
	id?: string | null;
	/** The name of the workspace. */
	displayName?: string | null;
};

/** A response wrapper for a list of all the workspaces assigned to a domain with a continuous token. */
export type MicrosoftFabricDomainWorkspaces =
	MicrosoftFabricPaginatedResponse & {
		/** The list of all the workspaces assigned to the domain. */
		value?: Array<MicrosoftFabricDomainWorkspace> | null;
	};

/** A response wrapper for a list of domains. */
export type MicrosoftFabricDomains = MicrosoftFabricPaginatedResponse & {
	/** An array of domains */
	value?: Array<MicrosoftFabricPlatformDomain> | null;
};

/** This is a response wrapper for a list of all domains. */
export type MicrosoftFabricDomainsResponse = {
	/** The list of domains. */
	domains?: Array<MicrosoftFabricDomain> | null;
};

/** A duration. */
export type MicrosoftFabricDuration = {
	/** The number of timeUnits in the duration. */
	value?: number | null;
	/** The unit of time for the duration. Additional duration types may be added over time. Seconds: Duration in seconds; Minutes: Duration in minutes; Hours: Duration in hours; Days: Duration in days. */
	timeUnit?: string | null;
};

/** Dynamic condition that evaluates a target property using a predicate. */
export type MicrosoftFabricDynamicCondition = MicrosoftFabricCondition & {
	type?: string | null;
} & {
	/** Dot-separated target property path to evaluate. */
	targetProperty?: string | null;
	/** The predicate that defines the operator and operand(s) for evaluating the targeted property. */
	predicate?: MicrosoftFabricPredicateVariants | null;
};

/** Dynamic executor allocation proerties. */
export type MicrosoftFabricDynamicExecutorAllocationProperties = {
	/** The status of the dynamic executor allocation. False - Disabled, true - Enabled. */
	enabled?: boolean | null;
	/** The minimum executor number for dynamic allocation and the minimum for this property is 1. The maximum value has to be lower than `maxExecutors`. */
	minExecutors?: number | null;
	/** The maximum executor number for dynamic allocation and the minimum for this property is 1. The maximum value has to be lower than the instance pool `maxNodeCount`. */
	maxExecutors?: number | null;
};

/** A graph edge type. */
export type MicrosoftFabricEdgeType = {
	/** The edge type alias. */
	alias?: string | null;
	/** The edge type labels. */
	labels?: Array<string> | null;
	/** A list of edge type properties. */
	properties?: Array<MicrosoftFabricProperty> | null;
	/** The source node type. */
	sourceNodeType?: MicrosoftFabricNodeTypeReference | null;
	/** The target node type. */
	destinationNodeType?: MicrosoftFabricNodeTypeReference | null;
};

/** A policy rule effect object. */
export type MicrosoftFabricEffect = {
	/** Effect type. Additional types may be added over time. Allow: Allow effect. */
	type?: string | null;
};

/** A policy rule effect object. */
export type MicrosoftFabricEffectVariants = MicrosoftFabricAllowEffect;

/** Indicates the current availability of the element in the datasource schema. Additional ElementState types may be added over time. Available: The element is available in the datasource schema; NotAvailable: The element was previously configured but is no longer available in the datasource schema; AccessDenied: The datasource schema could not be read because access was denied; AccessDeniedOap: Th... */
export type MicrosoftFabricElementState = string;

/** The public type of a datasource schema element. Additional ElementType types may be added over time. */
export type MicrosoftFabricElementType = string;

/** This object contains the enabled file soft-delete settings and retention period for a workspace. */
export type MicrosoftFabricEnabledOneLakeFileSoftDeleteSettings =
	MicrosoftFabricOneLakeFileSoftDeleteSettings & {
		status?: string | null;
	} & {
		/** The number of days deleted files are retained before permanent deletion. Valid range is 1 to 365 days. */
		retentionPeriodInDays?: number | null;
	};

/** Feature enablement. Additional `Enablement` types may be added over time. Enabled: Feature is enabled; Disabled: Feature is disabled. */
export type MicrosoftFabricEnablement = string;

/** Workspace encryption details using a customer-managed key (CMK). */
export type MicrosoftFabricEncryption = {
	/** The encryption key identifier. */
	keyIdentifier?: string | null;
	/** The CMK encryption status of the workspace. */
	status?: MicrosoftFabricEncryptionStatus | null;
	/** The previous encryption key identifier. */
	previousKeyIdentifier?: string | null;
	/** The previous CMK encryption status of the workspace. */
	previousStatus?: MicrosoftFabricEncryptionStatus | null;
};

/** Workspace encryption details. */
export type MicrosoftFabricEncryptionDetail = {
	/** The key identifier. */
	keyIdentifier?: string | null;
	/** The workspace encryption status. */
	encryptionStatus?: MicrosoftFabricEncryptionStatus | null;
};

/** Workspace encryption status. Additional encryption status may be added over time. Disabled: Workspace encryption is not active; Active: Workspace encryption is active and the workspace is encrypted; EnableInProgress: Workspace encryption is enabling; DisableInProgress: Workspace encryption is disabling; Failed: Workspace encryption application failed. */
export type MicrosoftFabricEncryptionStatus = string;

/** The base authentication mechanism for an endpoint connection. The concrete type is indicated by the `saslMechanism` discriminator. */
export type MicrosoftFabricEndpointAuthentication = {
	/** The SASL authentication mechanism. Additional authentication mechanisms may be added over time. OAuthBearer: The OAuthBearer SASL mechanism; Plain: The Plain SASL mechanism. */
	saslMechanism?: string | null;
};

/** The base authentication mechanism for an endpoint connection. The concrete type is indicated by the `saslMechanism` discriminator. */
export type MicrosoftFabricEndpointAuthenticationVariants =
	| MicrosoftFabricOAuthBearerAuthentication
	| MicrosoftFabricPlainAuthentication;

/** Represents the connection information for an eventstream source or destination endpoint. */
export type MicrosoftFabricEndpointConnection = {
	/** The endpoint connection shape. */
	type?: MicrosoftFabricEndpointConnectionType | null;
};

/** The endpoint connection shape. Additional endpoint connection types may be added over time. CustomEndpoint: The custom endpoint connection shape; KafkaEndpoint: The Kafka endpoint connection shape. */
export type MicrosoftFabricEndpointConnectionType = string;

/** Represents the connection information for an eventstream source or destination endpoint. */
export type MicrosoftFabricEndpointConnectionVariants =
	| MicrosoftFabricCustomEndpointConnection
	| MicrosoftFabricKafkaEndpointConnection;

/** The default version assignment behavior of a given machine learning model endpoint. Additional EndpointDefaultVersionConfigurationPolicy types may be added over time. StaticallyConfigured: The default version is statically configured; NotConfigured: No default version has been configured. */
export type MicrosoftFabricEndpointDefaultVersionConfigurationPolicy = string;

/** Represents a tenant principal */
export type MicrosoftFabricEntireTenantPrincipal = MicrosoftFabricPrincipal & {
	type?: string | null;
};

/** An Environment item. */
export type MicrosoftFabricEnvironment = MicrosoftFabricCommonItem & {
	/** The environment properties. */
	properties?: MicrosoftFabricEnvironmentProperties | null;
};

/** A custom live pool schedule for an environment. */
export type MicrosoftFabricEnvironmentCustomLivePoolSchedule =
	MicrosoftFabricBaseItemSchedule;

/** A list of custom live pool schedules for an environment. */
export type MicrosoftFabricEnvironmentCustomLivePoolSchedules =
	MicrosoftFabricPaginatedResponse & {
		/** A list of custom live pool schedules for an environment. */
		value?: Array<MicrosoftFabricEnvironmentCustomLivePoolSchedule> | null;
	};

/** Environment public definition object. Refer to this article for more details on the structure of the Environment definition. */
export type MicrosoftFabricEnvironmentDefinition = {
	/** The format of the Environment definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricEnvironmentDefinitionPart> | null;
};

/** Environment definition part object. */
export type MicrosoftFabricEnvironmentDefinitionPart = {
	/** The environment part path. */
	path?: string | null;
	/** The environment part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Environment public definition response. */
export type MicrosoftFabricEnvironmentDefinitionResponse = {
	definition?: MicrosoftFabricEnvironmentDefinition | null;
};

/** A library type. Additional types may be added over time. Custom: Custom libraries; External: External libraries. */
export type MicrosoftFabricEnvironmentLibraryType = string;

/** Environment properties. */
export type MicrosoftFabricEnvironmentProperties = {
	/** Environment publish operation details. */
	publishDetails?: MicrosoftFabricPublishDetails | null;
};

export type MicrosoftFabricEnvironmentSparkCompute = {
	/** Environment pool has to be a valid custom pool. "Starter Pool" means use starter pool. */
	instancePool?: MicrosoftFabricInstancePool | null;
	/** Spark driver core. Must be one of the following values: 4, 8, 16, 32, 64. */
	driverCores?: number | null;
	/** Spark driver memory. */
	driverMemory?: MicrosoftFabricCustomPoolMemory | null;
	/** Spark executor core. Must be one of the following values: 4, 8, 16, 32, 64. */
	executorCores?: number | null;
	/** Spark executor memory. */
	executorMemory?: MicrosoftFabricCustomPoolMemory | null;
	/** Dynamic executor allocation. */
	dynamicExecutorAllocation?: MicrosoftFabricDynamicExecutorAllocationProperties | null;
	/** Spark properties. */
	sparkProperties?: Array<MicrosoftFabricSparkProperty> | null;
	/** Runtime version, find the supported fabric runtimes. For example: 1.3 */
	runtimeVersion?: string | null;
	/** Controls whether the live pool is enabled. When `Enabled`, clusters are pre-hydrated according to the hydration settings so that workloads start without cold-start latency. */
	customLivePoolSupport?: MicrosoftFabricCustomLivePoolSupport | null;
	/** Live pool hydration settings. Controls how clusters are pre-hydrated when live pool support is enabled. */
	customLivePoolSettings?: MicrosoftFabricCustomLivePoolSettings | null;
};

/** A list of environments. */
export type MicrosoftFabricEnvironments = MicrosoftFabricPaginatedResponse & {
	/** A list of environments. */
	value?: Array<MicrosoftFabricEnvironment> | null;
};

/** Represents the error information. */
export type MicrosoftFabricErrorInfo = {
	/** The error code. */
	errorCode?: string | null;
	/** The error message. */
	errorMessage?: string | null;
	/** The error details. */
	errorDetails?: Array<string> | null;
};

/** A structured parameter providing additional machine-readable context about an error. */
export type MicrosoftFabricErrorParameter = {
	/** The parameter identifier. */
	name?: string | null;
	/** The parameter value. */
	value?: string | null;
	/** A human-readable description of the parameter's meaning. */
	message?: string | null;
};

/** The error related resource details object. */
export type MicrosoftFabricErrorRelatedResource = {
	/** The resource ID that's involved in the error. */
	resourceId?: string | null;
	/** The type of the resource that's involved in the error. */
	resourceType?: string | null;
};

/** The error response. */
export type MicrosoftFabricErrorResponse =
	MicrosoftFabricErrorResponseDetails & {
		/** ID of the request associated with the error. */
		requestId?: string | null;
		/** List of additional error details. */
		moreDetails?: Array<MicrosoftFabricErrorResponseDetails> | null;
		/** When true, the request can be retried. Use the `Retry-After` response header to determine the delay, if available. */
		isRetriable?: boolean | null;
	};

/** The error response details. */
export type MicrosoftFabricErrorResponseDetails = {
	/** A specific identifier that provides information about an error condition, allowing for standardized communication between our service and its users. */
	errorCode?: string | null;
	/** A human readable representation of the error. */
	message?: string | null;
	/** The error related resource details. */
	relatedResource?: MicrosoftFabricErrorRelatedResource | null;
	/** Structured parameters providing additional machine-readable context about the error. */
	parameters?: Array<MicrosoftFabricErrorParameter> | null;
};

/** A EventSchemaSet object. */
export type MicrosoftFabricEventSchemaSet = MicrosoftFabricCommonItem & {
	/** The EventSchemaSet properties. */
	properties?: MicrosoftFabricEventSchemaSetProperties | null;
};

/** EventSchemaSet public definition response. */
export type MicrosoftFabricEventSchemaSetDefinitionResponse = {
	definition?: MicrosoftFabricEventSchemaSetPublicDefinition | null;
};

/** The EventSchemaSet properties. */
export type MicrosoftFabricEventSchemaSetProperties = {
	/** OneLake path to the EventSchemaSet root directory. */
	oneLakeRootPath?: string | null;
};

/** EventSchemaSet public definition object. Refer to this article for more details on the structure of the EventSchemaSet definition. */
export type MicrosoftFabricEventSchemaSetPublicDefinition = {
	/** The format of the event schema set definition. */
	format?: MicrosoftFabricJsonValue | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricEventSchemaSetPublicDefinitionPart> | null;
};

/** EventSchemaSet definition part object. */
export type MicrosoftFabricEventSchemaSetPublicDefinitionPart = {
	/** The EventSchemaSet public definition part path. */
	path?: string | null;
	/** The EventSchemaSet public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of eventschemasets. */
export type MicrosoftFabricEventSchemaSets =
	MicrosoftFabricPaginatedResponse & {
		/** A list of eventschemasets. */
		value?: Array<MicrosoftFabricEventSchemaSet> | null;
	};

/** An eventhouse object. */
export type MicrosoftFabricEventhouse = MicrosoftFabricCommonItem & {
	/** The eventhouse properties. */
	properties?: MicrosoftFabricEventhouseProperties | null;
};

/** Eventhouse item payload */
export type MicrosoftFabricEventhouseCreationPayload = {
	/** Use Minimum consumption for highly time-sensitive systems to keep the service always available at a selected minimum level. You pay for the minimum consumption level or actual consumption if above the minimum. Supported values include [0, 2.25, 4.25, 8.5, 13, 18, 26, 34, 50] or any number between 51 and 322. For more information, see minimum consumption. */
	minimumConsumptionUnits?: number | null;
};

/** Eventhouse public definition object. Refer to this article for more details on the structure of the Eventhouse definition. */
export type MicrosoftFabricEventhouseDefinition = {
	/** The format of the eventhouse definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricEventhouseDefinitionPart> | null;
};

/** Eventhouse definition part object. */
export type MicrosoftFabricEventhouseDefinitionPart = {
	/** The eventhouse part path. */
	path?: string | null;
	/** The eventhouse part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Eventhouse public definition response. */
export type MicrosoftFabricEventhouseDefinitionResponse = {
	definition?: MicrosoftFabricEventhouseDefinition | null;
};

/** Eventhouse destination properties. */
export type MicrosoftFabricEventhouseDestinationProperties = {
	/** The data ingestion mode. DirectIngestion: Ingests your event data directly into the Eventhouse without any processing; ProcessedIngestion: Processes your event data before ingesting it into the Eventhouse. */
	dataIngestionMode?: string | null;
	/** The Eventhouse workspace identifier. */
	workspaceId?: string | null;
	/** The Eventhouse item identifier. */
	itemId?: string | null;
};

/** Eventhouse destination properties. */
export type MicrosoftFabricEventhouseDestinationPropertiesVariants =
	| MicrosoftFabricEventhouseDirectIngestionModeDestinationProperties
	| MicrosoftFabricEventhouseProcessedIngestionModeDestinationProperties;

/** Eventhouse destination response. */
export type MicrosoftFabricEventhouseDestinationResponse =
	MicrosoftFabricDestinationResponse & {
		type?: string | null;
	} & {
		properties?: MicrosoftFabricEventhouseDestinationPropertiesVariants | null;
	};

/** Eventhouse DirectIngestion mode destination properties. */
export type MicrosoftFabricEventhouseDirectIngestionModeDestinationProperties =
	MicrosoftFabricEventhouseDestinationProperties & {
		dataIngestionMode?: string | null;
	} & {
		/** The KQL table name. */
		tableName?: string | null;
		/** The connection name. */
		connectionName?: string | null;
		/** The mapping rule name. */
		mappingRuleName?: string | null;
	};

/** Eventhouse ProcessedIngestion mode destination properties. */
export type MicrosoftFabricEventhouseProcessedIngestionModeDestinationProperties =
	MicrosoftFabricEventhouseDestinationProperties & {
		dataIngestionMode?: string | null;
	} & {
		/** The KQL database name. */
		databaseName?: string | null;
		/** The KQL table name. */
		tableName?: string | null;
		inputSerialization?: MicrosoftFabricSerializationInfoVariants | null;
	};

/** The eventhouse properties. */
export type MicrosoftFabricEventhouseProperties = {
	/** Query service URI. */
	queryServiceUri?: string | null;
	/** Ingestion service URI. */
	ingestionServiceUri?: string | null;
	/** List of all KQL database children */
	databasesItemIds?: Array<string> | null;
	/** Use Minimum consumption for highly time-sensitive systems to keep the service always available at a selected minimum level. You pay for the minimum consumption level or actual consumption if above the minimum. Supported values include [0, 2.25, 4.25, 8.5, 13, 18, 26, 34, 50] or any number between 51 and 322. For more information, see minimum consumption. */
	minimumConsumptionUnits?: number | null;
};

/** A list of eventhouses. */
export type MicrosoftFabricEventhouses = MicrosoftFabricPaginatedResponse & {
	/** A list of eventhouses. */
	value?: Array<MicrosoftFabricEventhouse> | null;
};

/** An eventstream object. */
export type MicrosoftFabricEventstream = MicrosoftFabricCommonItem;

/** Eventstream public definition object. Refer to this article for more details on the structure of the Eventstream definition. */
export type MicrosoftFabricEventstreamDefinition = {
	/** The format of the eventstream definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricEventstreamDefinitionPart> | null;
};

/** Eventstream definition part object. */
export type MicrosoftFabricEventstreamDefinitionPart = {
	/** The eventstream part path. */
	path?: string | null;
	/** The eventstream part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Eventstream public definition response. */
export type MicrosoftFabricEventstreamDefinitionResponse = {
	definition?: MicrosoftFabricEventstreamDefinition | null;
};

/** Represents an Eventstream operator. */
export type MicrosoftFabricEventstreamOperator = {
	/** The name of the operator. */
	name?: string | null;
	/** The type of the operator. Additional operator types may be added over time. Filter: The operator filters the input data; Join: The operator joins the input data; ManageFields: The operator manages the fields of the input data; Aggregate: The operator aggregates the input data; GroupBy: The operator groups the input data; Union: The operator unions the input data; Expand: The operator expands th... */
	type?: string | null;
	/** A list of the references to the input nodes of the operator. */
	inputNodes?: Array<MicrosoftFabricNodeReference> | null;
	/** The input schemas of the operator. */
	inputSchemas?: Array<MicrosoftFabricInputSchema> | null;
};

/** Represents an Eventstream operator. */
export type MicrosoftFabricEventstreamOperatorVariants =
	| MicrosoftFabricAggregateOperator
	| MicrosoftFabricExpandOperator
	| MicrosoftFabricFilterOperator
	| MicrosoftFabricGroupByOperator
	| MicrosoftFabricJoinOperator
	| MicrosoftFabricManageFieldsOperator
	| MicrosoftFabricUnionOperator
	| MicrosoftFabricSqlOperator;

/** Represents the Eventstream topology response. */
export type MicrosoftFabricEventstreamTopologyResponse = {
	/** A list of Eventstream sources. */
	sources?: Array<MicrosoftFabricSourceResponseVariants> | null;
	/** A list of Eventstream destinations. */
	destinations?: Array<MicrosoftFabricDestinationResponseVariants> | null;
	/** A list of Eventstream default and derived streams. */
	streams?: Array<MicrosoftFabricStreamResponseVariants> | null;
	/** A list of Eventstream operators. */
	operators?: Array<MicrosoftFabricEventstreamOperatorVariants> | null;
	compatibilityLevel?: MicrosoftFabricCompatibilityLevel | null;
};

/** A list of eventstreams. */
export type MicrosoftFabricEventstreams = MicrosoftFabricPaginatedResponse & {
	/** A list of eventstreams. */
	value?: Array<MicrosoftFabricEventstream> | null;
};

/** The execution context mode. Additional `ExecutionContextMode` types may be added over time. All: All items are included in the execution boundary; Selected: Only selected items are included in the execution boundary. */
export type MicrosoftFabricExecutionContextMode = string;

/** ExecutionData for spark job definition run if customer wants to override default values. */
export type MicrosoftFabricExecutionData = {
	/** Executable main file to be used. The path must be an abfs path. */
	executableFile?: string | null;
	/** Main class name to be used. This is not needed for python and r executable files. */
	mainClass?: string | null;
	/** Command line arguments. The arguments are space separated */
	commandLineArguments?: string | null;
	/** List of additional library paths needed for execution. */
	additionalLibraryUris?: Array<MicrosoftFabricLibraryuris> | null;
	/** The environment ID that will be used for the Spark job definition. Can be used to specify Spark settings. */
	environmentId?: MicrosoftFabricItemReferenceById | null;
	/** The lakehouse ID that will be used as the default lakehouse of the Spark job definition. */
	defaultLakehouseId?: MicrosoftFabricItemReferenceById | null;
};

/** Expand operator. */
export type MicrosoftFabricExpandOperator =
	MicrosoftFabricEventstreamOperator & {
		type?: string | null;
	} & {
		/** Expand operator properties. */
		properties?: MicrosoftFabricExpandOperatorProperties | null;
	};

/** Expand operator properties. */
export type MicrosoftFabricExpandOperatorProperties = {
	/** A list of the columns to expand. */
	column?: Array<MicrosoftFabricColumnReferenceExpression> | null;
	/** Missing or empty columns setting. True - Ignore the columns, False - Do not ignore the columns. */
	ignoreMissingOrEmpty?: boolean | null;
};

/** An expiration policy where the block expires at the date and time specified in `expireAfterDateTime`. */
export type MicrosoftFabricExpireAfterDateBlockedActorExpirationPolicy =
	MicrosoftFabricBlockedActorExpirationPolicy & {
		policyType?: string | null;
	} & {
		/** The date and time at which the block expires. Expressed in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
		expireAfterDateTime?: string | null;
	};

/** The item identifier. */
export type MicrosoftFabricExportItemIdentifier = {
	/** The item ID. */
	id?: string | null;
};

/** The extended lineage execution context for a materialized lake views execution definition. */
export type MicrosoftFabricExtendedLineageExecutionContextRequest = {
	/** The execution context mode for extended lineage. */
	mode?: MicrosoftFabricExecutionContextMode | null;
};

/** Extended lineage execution context where all lakehouses are included. */
export type MicrosoftFabricExtendedLineageExecutionContextRequestAll =
	MicrosoftFabricExtendedLineageExecutionContextRequest & {
		mode?: string | null;
	};

/** Extended lineage execution context where only selected lakehouses are included. */
export type MicrosoftFabricExtendedLineageExecutionContextRequestSelected =
	MicrosoftFabricExtendedLineageExecutionContextRequest & {
		mode?: string | null;
	} & {
		/** The list of lakehouses to be included in refresh. */
		selectedLakehouses?: Array<MicrosoftFabricItemReferenceById> | null;
	};

/** The extended lineage execution context for a materialized lake views execution definition. */
export type MicrosoftFabricExtendedLineageExecutionContextRequestVariants =
	| MicrosoftFabricExtendedLineageExecutionContextRequestAll
	| MicrosoftFabricExtendedLineageExecutionContextRequestSelected;

/** The extended lineage execution context for a materialized lake views execution definition (response). */
export type MicrosoftFabricExtendedLineageExecutionContextResponse = {
	/** The execution context mode for extended lineage. */
	mode?: MicrosoftFabricExecutionContextMode | null;
};

/** Extended lineage execution context where all lakehouses are included (response). */
export type MicrosoftFabricExtendedLineageExecutionContextResponseAll =
	MicrosoftFabricExtendedLineageExecutionContextResponse & {
		mode?: string | null;
	};

/** Extended lineage execution context where only selected lakehouses are included (response). */
export type MicrosoftFabricExtendedLineageExecutionContextResponseSelected =
	MicrosoftFabricExtendedLineageExecutionContextResponse & {
		mode?: string | null;
	} & {
		/** The list of lakehouses to be included in refresh. */
		selectedLakehouses?: Array<MicrosoftFabricItemReferenceVariants> | null;
	};

/** The extended lineage execution context for a materialized lake views execution definition (response). */
export type MicrosoftFabricExtendedLineageExecutionContextResponseVariants =
	| MicrosoftFabricExtendedLineageExecutionContextResponseAll
	| MicrosoftFabricExtendedLineageExecutionContextResponseSelected;

/** An external data share object. */
export type MicrosoftFabricExternalDataShare = {
	/** The external data share ID. */
	id?: string | null;
	/** The path or list of paths that are externally shared. */
	paths?: Array<string> | null;
	/** The principal that created the external data share. */
	creatorPrincipal?: MicrosoftFabricPrincipalVariants | null;
	/** The recipient who was invited to accept the external data share. */
	recipient?: MicrosoftFabricBaseExternalDataShareRecipientVariants | null;
	/** The status of the external data share. */
	status?: MicrosoftFabricExternalDataShareStatus | null;
	/** The expiration date and time (UTC) of the invitation to the external data share. */
	expirationTimeUtc?: string | null;
	/** The workspace ID. */
	workspaceId?: string | null;
	/** The item ID. */
	itemId?: string | null;
	/** The URL for accepting the invitation to the external data share. */
	invitationUrl?: string | null;
	/** The tenant ID in which the external data share was accepted. */
	acceptedByTenantId?: string | null;
};

/** Payload for the Accept External Data Share invitation request */
export type MicrosoftFabricExternalDataShareAcceptRequestPayload = {
	/** The external data share acceptance type. Additional types may be added over time. ShortcutCreation: A OneLake shortcut. */
	payloadType?: string | null;
};

/** Payload for the Accept External Data Share invitation request */
export type MicrosoftFabricExternalDataShareAcceptRequestPayloadVariants =
	MicrosoftFabricShortcutCreationPayload;

/** External data share invitation details. */
export type MicrosoftFabricExternalDataShareInvitationDetails = {
	/** Information about the external data share's provider tenant. */
	providerTenantDetails?: MicrosoftFabricExternalDataShareProviderTenantDetails | null;
	/** Information about the paths included in the external data share. */
	pathsDetails?: Array<MicrosoftFabricExternalDataSharePathDetails> | null;
};

/** Details of a path that was shared as part of external data sharing. */
export type MicrosoftFabricExternalDataSharePathDetails = {
	/** Unique identifier of the path. */
	pathId?: string | null;
	/** The type of the external data share. */
	type?: MicrosoftFabricExternalDataSharePathType | null;
	/** The name of the content that was shared. */
	name?: string | null;
};

/** The type of a path in an external data share. Additional `ExternalDataSharePathType` types may be added over time. Folder: The external data share path is of type: Folder; Table: The external data share path is of type: Table. */
export type MicrosoftFabricExternalDataSharePathType = string;

/** External data share's provider tenant details. */
export type MicrosoftFabricExternalDataShareProviderTenantDetails = {
	/** The provider tenant ID. */
	tenantId?: string | null;
	/** The provider tenant display name. */
	displayName?: string | null;
	/** The provider tenant verified domain name (in Entra ID). */
	verifiedDomainName?: string | null;
};

/** The type of the external data share recipient. Defaults to 'User' if not provided. Additional recipient types may be added over time. ServicePrincipal: The recipient is a service principal, identified by object ID and tenant ID; User: The recipient is a user, identified by user principal name (email address). */
export type MicrosoftFabricExternalDataShareRecipientType = string;

/** An external data share recipient that is a service principal, identified by principal ID and tenant ID. */
export type MicrosoftFabricExternalDataShareSPRecipient =
	MicrosoftFabricBaseExternalDataShareRecipient & {
		type?: string | null;
	} & {
		type?: string | null;
	} & {
		/** The principal ID of the service principal recipient. This is equivalent to the Entra ID object ID. */
		principalId?: string | null;
		/** The tenant ID of the service principal recipient. */
		tenantId?: string | null;
	};

/** Information about a shortcut that was created by accepting an external data share invitation. */
export type MicrosoftFabricExternalDataShareShortcutInfo = {
	/** The workspace ID. */
	workspaceId?: string | null;
	/** The item ID. */
	itemId?: string | null;
	/** The path in which the shortcut was created. */
	path?: string | null;
	/** The name of the shortcut. */
	name?: string | null;
};

/** The status of a given external data share. Additional `ExternalDataShareStatus` types may be added over time. Pending: An invitation was created and is now pending acceptance by the recipient; Active: The invitation has been accepted by the recipient and the external data share is active; Revoked: The external data share was revoked; InvitationExpired: The invitation expired and can no longer b... */
export type MicrosoftFabricExternalDataShareStatus = string;

/** An object containing the properties of the target external data share. */
export type MicrosoftFabricExternalDataShareTarget = {
	/** A string representing the connection that is bound with the shortcut. The connectionId is a unique identifier used to establish a connection between the shortcut and the target datasource. */
	connectionId?: string | null;
};

/** An external data share recipient that is a user, identified by user principal name (email address). This is the default recipient type. */
export type MicrosoftFabricExternalDataShareUserRecipient =
	MicrosoftFabricBaseExternalDataShareRecipient & {
		type?: string | null;
	} & {
		type?: string | null;
	} & {
		/** The user principal name (email address) of the recipient. */
		userPrincipalName?: string | null;
		/** The tenant ID of the user recipient. Optional. */
		tenantId?: string | null;
	};

/** A list of external data shares with a continuation token. */
export type MicrosoftFabricExternalDataShares =
	MicrosoftFabricPaginatedResponse & {
		/** A list of external data shares. */
		value?: Array<MicrosoftFabricExternalDataShare> | null;
	};

/** External library. */
export type MicrosoftFabricExternalLibrary = MicrosoftFabricLibrary & {
	libraryType?: string | null;
} & {
	/** The version of external library. */
	version?: string | null;
};

/** Fabric Anomaly Detection Events source properties. */
export type MicrosoftFabricFabricAnomalyDetectionEventsSourceProperties = {
	/** The workspace identifier. */
	workspaceId?: string | null;
	/** The item identifier. */
	itemId?: string | null;
	/** The anomaly detection configuration identifier. */
	configurationId?: string | null;
	/** The list of event types to include. Supported values: Microsoft.Fabric.AnomalyDetection.AnomalyDetected. Additional event types may be added over time. */
	includedEventTypes?: Array<string> | null;
	/** The Azure Event Grid advanced filters to apply. Each entry is an advanced filter object as defined by Azure Event Grid. For details, see https://learn.microsoft.com/azure/event-grid/event-filtering#advanced-filtering. */
	filters?: Array<{ [key: string]: MicrosoftFabricJsonValue }> | null;
};

/** Fabric Anomaly Detection Events source response. */
export type MicrosoftFabricFabricAnomalyDetectionEventsSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Fabric Anomaly Detection Events source. */
		properties?: MicrosoftFabricFabricAnomalyDetectionEventsSourceProperties | null;
	};

/** Fabric Capacity Operation Events source properties. */
export type MicrosoftFabricFabricCapacityOperationEventsSourceProperties = {
	/** The event scope. Tenant: The event scope is Tenant; Capacity: The event scope is Capacity; Workspace: The event scope is Workspace; Item: The event scope is Item; SubItem: The event scope is SubItem. */
	eventScope?: string | null;
	/** The capacity identifier. */
	capacityId?: string | null;
	/** The list of event types to include. Supported values: Microsoft.Fabric.Capacity.OperationStarted, Microsoft.Fabric.Capacity.OperationCompleted. Additional event types may be added over time. */
	includedEventTypes?: Array<string> | null;
	/** The Azure Event Grid advanced filters to apply. Each entry is an advanced filter object as defined by Azure Event Grid. For details, see https://learn.microsoft.com/azure/event-grid/event-filtering#advanced-filtering. */
	filters?: Array<{ [key: string]: MicrosoftFabricJsonValue }> | null;
};

/** Fabric Capacity Operation Events source response. */
export type MicrosoftFabricFabricCapacityOperationEventsSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Fabric Capacity Operation Events source. */
		properties?: MicrosoftFabricFabricCapacityOperationEventsSourceProperties | null;
	};

/** Fabric Capacity Overview Events source properties. */
export type MicrosoftFabricFabricCapacityOverviewEventsSourceProperties = {
	/** Tenant: The event scope is Tenant; Capacity: The event scope is Capacity; Workspace: The event scope is Workspace; Item: The event scope is Item; SubItem: The event scope is SubItem. */
	eventScope?: string | null;
	/** The capacity identifier. */
	capacityId?: string | null;
	/** The list of event types to include. Supported values: Microsoft.Fabric.Capacity.State, Microsoft.Fabric.Capacity.Summary. Additional event types may be added over time. */
	includedEventTypes?: Array<string> | null;
	/** The Azure Event Grid advanced filters to apply. Each entry is an advanced filter object as defined by Azure Event Grid. For details, see https://learn.microsoft.com/azure/event-grid/event-filtering#advanced-filtering. */
	filters?: Array<{ [key: string]: MicrosoftFabricJsonValue }> | null;
};

/** Fabric Capacity Overview Events source response. */
export type MicrosoftFabricFabricCapacityOverviewEventsSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Fabric Capacity Overview Events source. */
		properties?: MicrosoftFabricFabricCapacityOverviewEventsSourceProperties | null;
	};

/** A reference to a Fabric data agent. */
export type MicrosoftFabricFabricIqDataAgentUri =
	MicrosoftFabricReferenceUri & {
		$type?: string | null;
	} & {
		/** The workspace identifier. */
		workspaceId?: string | null;
		/** The data agent item identifier. */
		itemId?: string | null;
	};

/** A reference to a Fabric ontology. */
export type MicrosoftFabricFabricIqOntologyUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The workspace identifier. */
	workspaceId?: string | null;
	/** The ontology item identifier. */
	itemId?: string | null;
};

/** A reference to a Fabric report. */
export type MicrosoftFabricFabricIqReportUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The workspace identifier. */
	workspaceId?: string | null;
	/** The report item identifier. */
	itemId?: string | null;
};

/** A reference to a Fabric semantic model. */
export type MicrosoftFabricFabricIqSemanticModelUri =
	MicrosoftFabricReferenceUri & {
		$type?: string | null;
	} & {
		/** The workspace identifier. */
		workspaceId?: string | null;
		/** The semantic model item identifier. */
		itemId?: string | null;
	};

/** A DataAgent datasource backed by a Fabric item. */
export type MicrosoftFabricFabricItemDatasource =
	MicrosoftFabricDataAgentDatasourceResponse & {
		type?: string | null;
	} & {
		itemReference?: MicrosoftFabricItemReferenceVariants | null;
		/** The Fabric item type of the datasource. */
		fabricItemType?: MicrosoftFabricDataAgentSupportedItemType | null;
	};

/** Identifiers for a referenced Fabric item. */
export type MicrosoftFabricFabricItemIdentifiers = {
	/** The ID of the workspace that holds the item. It can differ from the Playbook workspace. */
	workspaceId?: string | null;
	/** The item ID. */
	itemId?: string | null;
};

/** Fabric item member. */
export type MicrosoftFabricFabricItemMember = {
	/** A list specifying the access permissions for Fabric user to have to be automatically included in the role members. Additional itemAccess types may be added over time. */
	itemAccess?: Array<string> | null;
	/** The path to Fabric item having the specified item access. */
	sourcePath?: string | null;
};

/** Fabric Job Events source properties. */
export type MicrosoftFabricFabricJobEventsSourceProperties = {
	/** Tenant: The event scope is Tenant; Capacity: The event scope is Capacity; Workspace: The event scope is Workspace; Item: The event scope is Item; SubItem: The event scope is SubItem. */
	eventScope?: string | null;
	/** The workspace identifier. */
	workspaceId?: string | null;
	/** The item identifier. */
	itemId?: string | null;
	/** The list of event types to include. Supported values: Microsoft.Fabric.JobEvents.ItemJobCreated, Microsoft.Fabric.JobEvents.ItemJobStatusChanged, Microsoft.Fabric.JobEvents.ItemJobSucceeded, Microsoft.Fabric.JobEvents.ItemJobFailed. Additional event types may be added over time. */
	includedEventTypes?: Array<string> | null;
	/** The advanced filters defined in https://learn.microsoft.com/en-us/azure/event-grid/event-filtering#advanced-filtering. */
	filters?: { [key: string]: MicrosoftFabricJsonValue } | null;
};

/** Fabric Job Events source response. */
export type MicrosoftFabricFabricJobEventsSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Fabric Job Events source. */
		properties?: MicrosoftFabricFabricJobEventsSourceProperties | null;
	};

/** Fabric OneLake Events source properties. */
export type MicrosoftFabricFabricOneLakeEventsSourceProperties = {
	/** The tenant identifier. */
	tenantId?: string | null;
	/** The workspace identifier. */
	workspaceId?: string | null;
	/** The item identifier. */
	itemId?: string | null;
	/** The OneLake paths. */
	oneLakePaths?: Array<string> | null;
	/** The list of event types to include. Supported values: Microsoft.Fabric.OneLake.FileCreated, Microsoft.Fabric.OneLake.FileDeleted, Microsoft.Fabric.OneLake.FileRenamed, Microsoft.Fabric.OneLake.FolderCreated, Microsoft.Fabric.OneLake.FolderDeleted, Microsoft.Fabric.OneLake.FolderRenamed. Additional event types may be added over time. */
	includedEventTypes?: Array<string> | null;
	/** The advanced filters defined in https://learn.microsoft.com/en-us/azure/event-grid/event-filtering#advanced-filtering. */
	filters?: { [key: string]: MicrosoftFabricJsonValue } | null;
};

/** Fabric OneLake Events source response. */
export type MicrosoftFabricFabricOneLakeEventsSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Fabric OneLake Events source. */
		properties?: MicrosoftFabricFabricOneLakeEventsSourceProperties | null;
	};

/** Fabric Workspace Item Events source properties. */
export type MicrosoftFabricFabricWorkspaceItemEventsSourceProperties = {
	/** Tenant: The event scope is Tenant; Capacity: The event scope is Capacity; Workspace: The event scope is Workspace; Item: The event scope is Item; SubItem: The event scope is SubItem. */
	eventScope?: string | null;
	/** The workspace identifier. */
	workspaceId?: string | null;
	/** The item identifier. */
	itemId?: string | null;
	/** The list of event types to include. Supported values: Microsoft.Fabric.ItemCreateSucceeded, Microsoft.Fabric.ItemCreateFailed, Microsoft.Fabric.ItemUpdateSucceeded, Microsoft.Fabric.ItemUpdateFailed, Microsoft.Fabric.ItemDeleteSucceeded, Microsoft.Fabric.ItemDeleteFailed. Additional event types may be added over time. */
	includedEventTypes?: Array<string> | null;
	/** The advanced filters defined in https://learn.microsoft.com/en-us/azure/event-grid/event-filtering#advanced-filtering. */
	filters?: { [key: string]: MicrosoftFabricJsonValue } | null;
};

/** Fabric Workspace Item Events source response. */
export type MicrosoftFabricFabricWorkspaceItemEventsSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Fabric Workspace Item Events source. */
		properties?: MicrosoftFabricFabricWorkspaceItemEventsSourceProperties | null;
	};

/** The full projection of a single feedback record returned by the get feedback operation. All properties are read-only. The `id` and `hasAttachments` properties are always present in successful responses; other properties can be null because the provider model permits null values. */
export type MicrosoftFabricFeedback = {
	/** The feedback record ID. This is an opaque provider identifier with a maximum length of 200 characters and is not a Fabric resource identifier. */
	id?: string | null;
	/** The free-text feedback comment. This can contain personal information. */
	comment?: string | null;
	/** The source application that submitted the feedback. */
	app?: string | null;
	/** The time the feedback was submitted as an RFC 3339 timestamp. Fractional seconds can be included. The value is in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	submittedDateTime?: string | null;
	/** The provider-defined feedback type, such as `Smile` or `Frown`. This is not a closed set of values. */
	feedbackType?: string | null;
	/** The provider-defined feedback subtype. */
	feedbackSubType?: string | null;
	/** The principal that submitted the feedback. This contains personal information. */
	submitter?: MicrosoftFabricPrincipalVariants | null;
	/** The provider-defined feedback channel. */
	channel?: string | null;
	/** The provider-defined feedback platform. */
	platform?: string | null;
	/** The provider-defined feedback product. */
	product?: string | null;
	/** The AI context associated with the feedback, including the prompt, response, and optional chat history. This can contain sensitive content. */
	aiContext?: MicrosoftFabricFeedbackAiContext | null;
	/** Indicates whether an attachment bundle is available for the feedback record. */
	hasAttachments?: boolean | null;
};

/** The AI context associated with a feedback record, including the optional chat history. This object and each of its properties are optional and can contain sensitive content. */
export type MicrosoftFabricFeedbackAiContext = {
	/** The prompt submitted to the AI. This can contain sensitive content. */
	prompt?: string | null;
	/** The response message returned by the AI. This can contain sensitive content. */
	responseMessage?: string | null;
	/** The chat history associated with the feedback. This is present only in the individual feedback resource. */
	chatHistory?: Array<MicrosoftFabricFeedbackChatHistoryItem> | null;
};

/** The AI context summary associated with a feedback record. This object and each of its properties are optional and can contain sensitive content. */
export type MicrosoftFabricFeedbackAiContextSummary = {
	/** The prompt submitted to the AI. This can contain sensitive content. */
	prompt?: string | null;
	/** The response message returned by the AI. This can contain sensitive content. */
	responseMessage?: string | null;
};

/** A single entry in a feedback chat history. Both properties are optional because the provider model permits null values. */
export type MicrosoftFabricFeedbackChatHistoryItem = {
	/** The speaker label for the chat entry, such as `User` or `Copilot`. This is not documented as a user identity. */
	user?: string | null;
	/** The chat message content. This can contain sensitive content. */
	message?: string | null;
};

/** A typed allowlist of feedback filters. Values within a single property are combined with a logical OR, and different properties are combined with a logical AND. Unknown properties and control characters in filter values return `InvalidInput`. */
export type MicrosoftFabricFeedbackFilter = {
	/** The feedback channels to include. A maximum of 100 values is accepted. Each value must contain at least one non-whitespace character, be no longer than 256 characters, and contain no control characters such as newlines or tabs. Invalid values return `InvalidInput`. Values within the array are combined with a logical OR. */
	channels?: Array<string> | null;
	/** The feedback products to include. A maximum of 100 values is accepted. Each value must contain at least one non-whitespace character, be no longer than 256 characters, and contain no control characters such as newlines or tabs. Invalid values return `InvalidInput`. Values within the array are combined with a logical OR. */
	products?: Array<string> | null;
	/** The feedback platforms to include. A maximum of 100 values is accepted. Each value must contain at least one non-whitespace character, be no longer than 256 characters, and contain no control characters such as newlines or tabs. Invalid values return `InvalidInput`. Values within the array are combined with a logical OR. */
	platforms?: Array<string> | null;
	/** The feedback types to include. A maximum of 100 values is accepted. Each value must contain at least one non-whitespace character, be no longer than 256 characters, and contain no control characters such as newlines or tabs. Invalid values return `InvalidInput`. Values within the array are combined with a logical OR. */
	feedbackTypes?: Array<string> | null;
};

/** A paginated list of feedback summaries for a DataAgent. */
export type MicrosoftFabricFeedbackPage = MicrosoftFabricPaginatedResponse & {
	/** The list of feedback summaries in the current page. */
	value?: Array<MicrosoftFabricFeedbackSummary> | null;
};

/** The property used to sort feedback. Additional FeedbackSortBy types may be added over time. SubmittedDateTime: Sorts by the time the feedback was submitted. */
export type MicrosoftFabricFeedbackSortBy = string;

/** The sort order applied to feedback results. Additional FeedbackSortOrder types may be added over time. Ascending: Sorts from oldest to newest; Descending: Sorts from newest to oldest. */
export type MicrosoftFabricFeedbackSortOrder = string;

/** A summary projection of a single feedback record. All properties are read-only. The `id` and `hasAttachments` properties are always present in successful responses; other properties can be null because the provider model permits null values. */
export type MicrosoftFabricFeedbackSummary = {
	/** The feedback record ID. This is an opaque provider identifier with a maximum length of 200 characters and is not a Fabric resource identifier. */
	id?: string | null;
	/** The free-text feedback comment. This can contain personal information. */
	comment?: string | null;
	/** The source application that submitted the feedback. */
	app?: string | null;
	/** The time the feedback was submitted as an RFC 3339 timestamp. Fractional seconds can be included. The value is in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	submittedDateTime?: string | null;
	/** The provider-defined feedback type, such as `Smile` or `Frown`. This is not a closed set of values. */
	feedbackType?: string | null;
	/** The provider-defined feedback subtype. */
	feedbackSubType?: string | null;
	/** The principal that submitted the feedback. This contains personal information. */
	submitter?: MicrosoftFabricPrincipalVariants | null;
	/** The provider-defined feedback channel. */
	channel?: string | null;
	/** The provider-defined feedback platform. */
	platform?: string | null;
	/** The provider-defined feedback product. */
	product?: string | null;
	/** The AI context associated with the feedback, including the prompt and response. This can contain sensitive content. */
	aiContext?: MicrosoftFabricFeedbackAiContextSummary | null;
	/** Indicates whether an attachment bundle is available for the feedback record. */
	hasAttachments?: boolean | null;
};

/** The validation status of a fewshot. */
export type MicrosoftFabricFewshotValidationStatus = {
	/** The validation result. */
	value?: MicrosoftFabricFewshotValidationStatusValue | null;
	/** The reason for the current validation status, when available. */
	reason?: string | null;
};

/** The validation result for a fewshot. Additional FewshotValidationStatusValue types may be added over time. Validating: Validation is currently in progress; Valid: Query has been validated successfully; Invalid: Query failed validation. */
export type MicrosoftFabricFewshotValidationStatusValue = string;

/** Abstract type of data file format options. */
export type MicrosoftFabricFileFormatOptions = {
	/** Data file format name. Additional file format types may be added over time. Csv: CSV format name; Parquet: Parquet format name. */
	format?: string | null;
};

/** Abstract type of data file format options. */
export type MicrosoftFabricFileFormatOptionsVariants =
	| MicrosoftFabricCsv
	| MicrosoftFabricParquet;

/** Identifiers for a referenced OneDrive or SharePoint file. */
export type MicrosoftFabricFileIdentifiers = {
	/** The Microsoft Graph drive item ID. */
	itemId?: string | null;
	/** The file extension, without a leading dot. It contains 1 to 10 ASCII letters or digits. */
	fileExtension?: string | null;
};

/** A OneDrive or SharePoint file. */
export type MicrosoftFabricFileReference = MicrosoftFabricContextReference & {
	itemType?: string | null;
} & {
	/** The identifiers for the OneDrive or SharePoint file. */
	identifiers?: MicrosoftFabricFileIdentifiers | null;
};

/** Represents a filter condition. */
export type MicrosoftFabricFilterCondition = {
	column?: MicrosoftFabricColumnReferenceExpression | null;
	/** The operator type. */
	operatorType?: string | null;
	value?: MicrosoftFabricLiteralExpression | null;
};

/** Filter operator. */
export type MicrosoftFabricFilterOperator =
	MicrosoftFabricEventstreamOperator & {
		type?: string | null;
	} & {
		/** Filter operator properties. */
		properties?: MicrosoftFabricFilterOperatorProperties | null;
	};

/** Filter operator properties. */
export type MicrosoftFabricFilterOperatorProperties = {
	/** A list of the filter conditions. */
	conditions?: Array<MicrosoftFabricFilterCondition> | null;
};

/** Represents a single IP firewall rule. */
export type MicrosoftFabricFirewallRule = {
	/** The display name of the firewall rule. */
	displayName?: string | null;
	/** The IP range in start-end format (for example, `0.0.0.0-255.255.255.255`) or CIDR notation. */
	value?: string | null;
};

/** Represents the IP firewall rules configured for a workspace's inbound access protection. */
export type MicrosoftFabricFirewallRules = {
	/** A list of IP firewall rules configured for the workspace. */
	rules?: Array<MicrosoftFabricFirewallRule> | null;
};

/** A folder object. */
export type MicrosoftFabricFolder = {
	/** The folder ID. */
	id?: string | null;
	/** The folder display name. */
	displayName?: string | null;
	/** The workspace ID. */
	workspaceId?: string | null;
	/** The parent folder ID. If the parent folder is a workspace, `parentFolderId` is either not specified or null. */
	parentFolderId?: string | null;
};

export type MicrosoftFabricFolders = MicrosoftFabricPaginatedResponse & {
	/** A list of folders. */
	value?: Array<MicrosoftFabricFolder> | null;
};

/** Format type of data. Additional Format types may be added over time. dataframe: Dataframe format type. */
export type MicrosoftFabricFormatType = string;

/** A reference to a Foundry IQ knowledge base. */
export type MicrosoftFabricFoundryIqKnowledgeBaseUri =
	MicrosoftFabricReferenceUri & {
		$type?: string | null;
	} & {
		/** The name of the Foundry IQ service that hosts the knowledge base. */
		foundryIQService?: string | null;
		/** The knowledge base name. */
		knowledgeBaseName?: string | null;
		/** The Foundry IQ API version used to address the knowledge base. */
		apiVersion?: string | null;
	};

/** Properties for a function call operation. */
export type MicrosoftFabricFunctionCallProperties = {
	/** The name of the function. */
	functionName?: string | null;
	/** A list of the arguments for the function. */
	arguments?: Array<{ [key: string]: MicrosoftFabricJsonValue }> | null;
};

/** The base object of gateway. */
export type MicrosoftFabricGateway = {
	/** The object ID of the gateway. */
	id?: string | null;
	/** The type of the gateway. */
	type?: MicrosoftFabricGatewayType | null;
};

/** Defines the access control behavior for outbound gateways. This enum is used for the field defaultAction to specify whether outbound communication should be allowed or denied by default. This type enables both global and gateway-specific control over outbound access, helping enforce secure and predictable network communication policies. Additional gateway access action types may be added over t... */
export type MicrosoftFabricGatewayAccessActionType = string;

/** Represents a gateway that is allowed for outbound communication. This object is used within the allowedGateways to explicitly authorize outbound access. */
export type MicrosoftFabricGatewayAccessRuleMetadata = {
	/** Gateway Id to be allowed. */
	id?: string | null;
};

/** A Gateway role. Additional gateway roles may be added over time. Admin: Enables administrative access for the gateway; ConnectionCreatorWithResharing: Enables connection creator with resharing access for the gateway; ConnectionCreator: Enables connection creator access for the gateway. */
export type MicrosoftFabricGatewayRole = string;

/** The gateway role assignment for a principal. */
export type MicrosoftFabricGatewayRoleAssignment = {
	/** The object ID of the gateway role assignment. */
	id?: string | null;
	/** The principal. */
	principal?: MicrosoftFabricPrincipalVariants | null;
	/** The gateway role of the principal. */
	role?: MicrosoftFabricGatewayRole | null;
};

export type MicrosoftFabricGatewayRoleAssignments =
	MicrosoftFabricPaginatedResponse & {
		/** A list of gateway role assignments. */
		value?: Array<MicrosoftFabricGatewayRoleAssignment> | null;
	};

/** The status of the gateway. Additional statuses may be added over time. Online: The gateway is online and available for use; Offline: The gateway is offline. Please check errorDetails property for more information. */
export type MicrosoftFabricGatewayStatus = string;

/** The gateway status response. */
export type MicrosoftFabricGatewayStatusResponse = {
	/** The status of the gateway. */
	status?: MicrosoftFabricGatewayStatus | null;
	/** The version of the gateway. */
	gatewayVersion?: string | null;
	/** The upgrade state of the gateway. */
	gatewayUpgradeState?: MicrosoftFabricGatewayUpgradeState | null;
	/** The error details when the gateway is offline or when one or many members of gateway clusters encounters an error. */
	errorDetails?: Array<MicrosoftFabricErrorResponseDetails> | null;
};

/** The type of the gateway. Additional gateway types may be added over time. OnPremises: The on-premises gateway; OnPremisesPersonal: The on-premises gateway (personal mode); VirtualNetwork: The virtual network gateway; StreamingVirtualNetwork: The streaming virtual network gateway. */
export type MicrosoftFabricGatewayType = string;

/** The gateway version upgrade state. Additional upgrade states may be added over time. UpToDate: The gateway is up to date; NewVersionAvailable: A new gateway version is available; UpgradeRequired: The gateway requires an upgrade; Unknown: The gateway upgrade state is unknown. */
export type MicrosoftFabricGatewayUpgradeState = string;

/** The base object of gateway. */
export type MicrosoftFabricGatewayVariants =
	| MicrosoftFabricOnPremisesGateway
	| MicrosoftFabricOnPremisesGatewayPersonal
	| MicrosoftFabricVirtualNetworkGateway
	| MicrosoftFabricStreamingVirtualNetworkGateway;

/** A Gen1 dataflow targeted for an in-place upgrade. */
export type MicrosoftFabricGen1DataflowUpgradeTarget = {
	/** The identifier of the Gen1 dataflow to upgrade. The dataflow must belong to the specified workspace. */
	id?: string | null;
};

/** The response payload for a section context root. */
export type MicrosoftFabricGetContextRootResponse = {
	/** The section's groups in the section's group order. */
	children?: MicrosoftFabricSectionResourceChildren | null;
};

/** OneLake settings response. */
export type MicrosoftFabricGetOneLakeSettingsResponse = {
	diagnostics?: MicrosoftFabricOneLakeDiagnosticSettings | null;
	/** Immutability settings of the workspace. */
	immutabilityPolicies?: Array<MicrosoftFabricImmutabilityPolicy> | null;
	/** Lifecycle management settings for the workspace. Only present when lifecycle management is enabled. */
	lifecycle?: MicrosoftFabricOneLakeLifecycleSettings | null;
	/** File soft-delete settings for the workspace, when available. Omitted when the public feature is disabled, capacity or backend settings are unavailable, or the soft-delete lookup fails. An omitted property does not imply that soft-delete is disabled or unconfigured. */
	fileSoftDelete?: MicrosoftFabricOneLakeFileSoftDeleteSettingsVariants | null;
};

/** The response payload for a section or group. */
export type MicrosoftFabricGetSectionResourceResponse = {
	/** The exact description of the addressed resource. An empty string indicates that no description was authored. */
	description?: string | null;
	/** The immediate children of the addressed resource. */
	children?: MicrosoftFabricSectionResourceChildren | null;
};

/** The additional workspace roles beyond admin that are allowed to change the connected Git branch. Additional values may be added over time. None: No additional roles beyond admin can change branches. This is the default; MemberAndContributor: Members and contributors can also change branches in addition to admins. */
export type MicrosoftFabricGitAdditionalBranchChangingRoles = string;

/** Contains the Git connection details. */
export type MicrosoftFabricGitConnection = {
	gitProviderDetails?: MicrosoftFabricGitProviderDetailsVariants | null;
	gitSyncDetails?: MicrosoftFabricGitSyncDetails | null;
	gitConnectionState?: MicrosoftFabricGitConnectionState | null;
	gitConnectionType?: MicrosoftFabricGitConnectionType | null;
};

/** Represents the details of a Git connection for a workspace. */
export type MicrosoftFabricGitConnectionDetails = {
	/** The workspace ID. */
	workspaceId?: string | null;
	/** The provider details. */
	gitProviderDetails?: MicrosoftFabricGitProviderDetailsVariants | null;
};

/** Contains the Git connection settings. */
export type MicrosoftFabricGitConnectionSettings = {
	/** The additional workspace roles beyond admin that are allowed to change the connected Git branch. */
	additionalRolesAuthorizedToChangeBranch?: MicrosoftFabricGitAdditionalBranchChangingRoles | null;
};

/** Git connection state. Additional connection state types may be added over time. NotConnected: Not connected state; Connected: Connected state; ConnectedAndInitialized: Connected and initialized state. */
export type MicrosoftFabricGitConnectionState = string;

/** The type of Git connection. Additional GitConnectionType types may be added over time. Full: All items in the branch are synced to the workspace; Selective: Only user-selected items are synced to the workspace. */
export type MicrosoftFabricGitConnectionType = string;

/** A response wrapper for a list of all the Git connections for a given tenant with a continuous token. */
export type MicrosoftFabricGitConnections = MicrosoftFabricPaginatedResponse & {
	/** The list of Git connections for a given tenant. */
	value?: Array<MicrosoftFabricGitConnectionDetails> | null;
};

/** The Git credentials. */
export type MicrosoftFabricGitCredentials = {
	/** The Git credentials source. */
	source?: MicrosoftFabricGitCredentialsSource | null;
};

/** The Git credentials configuration. */
export type MicrosoftFabricGitCredentialsConfigurationResponse = {
	/** The Git credentials source. */
	source?: MicrosoftFabricGitCredentialsSource | null;
};

/** The Git credentials configuration. */
export type MicrosoftFabricGitCredentialsConfigurationResponseVariants =
	| MicrosoftFabricConfiguredConnectionGitCredentialsResponse
	| MicrosoftFabricAutomaticGitCredentialsResponse
	| MicrosoftFabricNoneGitCredentialsResponse;

/** The Git credentials source. Additional Git credentials sources may be added over time. ConfiguredConnection: The Git credentials are obtained through a configured connection; Automatic: The Git credentials are automatically obtained by the system, using default credentials if available; None: The Git credentials are not configured. */
export type MicrosoftFabricGitCredentialsSource = string;

/** The Git credentials. */
export type MicrosoftFabricGitCredentialsVariants =
	| MicrosoftFabricConfiguredConnectionGitCredentials
	| MicrosoftFabricAutomaticGitCredentials;

/** Contains information about a file-level change within an item. */
export type MicrosoftFabricGitFileChange = {
	/** The file path relative to the item root. It uses forward slashes and has no leading slash. */
	path?: string | null;
	/** Change on the workspace side. */
	workspaceChange?: MicrosoftFabricChangeType | null;
	/** Change on the remote Git side. */
	remoteChange?: MicrosoftFabricChangeType | null;
	/** The conflict state for this file. */
	conflictType?: MicrosoftFabricConflictType | null;
};

/** GitHub provider details. */
export type MicrosoftFabricGitHubDetails = MicrosoftFabricGitProviderDetails & {
	gitProviderType?: string | null;
} & {
	/** The owner name. Maximum length is 100 characters. */
	ownerName?: string | null;
	/** The name of the enterprise GitHub domain if it is not github.com. Only GitHub Enterprise with data residency domains (ghe.com) are supported. Maximum length is 100 characters. */
	customDomainName?: string | null;
};

/** The Git provider details. */
export type MicrosoftFabricGitProviderDetails = {
	gitProviderType?: MicrosoftFabricGitProviderType | null;
	/** The repository name. Maximum length is 128 characters. */
	repositoryName?: string | null;
	/** The branch name. Maximum length is 250 characters. */
	branchName?: string | null;
	/** The relative path to the directory. Maximum length is 256 characters. */
	directoryName?: string | null;
};

/** The Git provider details. */
export type MicrosoftFabricGitProviderDetailsVariants =
	| MicrosoftFabricAzureDevOpsDetails
	| MicrosoftFabricGitHubDetails;

/** A Git provider type. Additional provider types may be added over time. AzureDevOps: Azure DevOps provider; GitHub: GitHub provider. */
export type MicrosoftFabricGitProviderType = string;

/** Contains the status response. */
export type MicrosoftFabricGitStatusResponse = {
	/** Full SHA hash that the workspace is synced to. */
	workspaceHead?: string | null;
	/** Remote full SHA commit hash. */
	remoteCommitHash?: string | null;
	changes?: Array<MicrosoftFabricItemChange> | null;
};

/** Contains the sync details. */
export type MicrosoftFabricGitSyncDetails = {
	/** The full Secure Hash Algorithm 1 (SHA-1) of the synced commit ID. */
	head?: string | null;
	/** The date and time of last sync state. */
	lastSyncTime?: string | null;
};

/** An object containing the properties of the target Google Cloud Storage data source. */
export type MicrosoftFabricGoogleCloudStorage = {
	/** HTTP URL that points to the target bucket in GCS. The URL should be in the format https://[bucket-name].storage.googleapis.com, where [bucket-name] is the name of the bucket you want to point to. For example: https://my-gcs-bucket.storage.googleapis.com */
	location?: string | null;
	/** Specifies a target folder or subfolder within the GCS bucket. For example: /folder */
	subpath?: string | null;
	/** A string representing the connection that is bound with the shortcut. The connectionId is a unique identifier used to establish a connection between the shortcut and the target datasource. */
	connectionId?: string | null;
};

/** Google Pub/Sub source properties. */
export type MicrosoftFabricGooglePubSubSourceProperties = {
	/** The Google Pub/Sub data connection identifier. */
	dataConnectionId?: string | null;
};

/** Google Pub/Sub source response. */
export type MicrosoftFabricGooglePubSubSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Google Pub/Sub source. */
		properties?: MicrosoftFabricGooglePubSubSourceProperties | null;
	};

/** A GraphModel object. */
export type MicrosoftFabricGraphModel = MicrosoftFabricCommonItem;

/** GraphModel public definition response. */
export type MicrosoftFabricGraphModelDefinitionResponse = {
	definition?: MicrosoftFabricGraphModelPublicDefinition | null;
};

/** GraphModel public definition object. Refer to this article for more details on the structure of the GraphModel definition. */
export type MicrosoftFabricGraphModelPublicDefinition = {
	/** The format of the graph model definition. Additional `format` types may be added over time. json: JSON format for the GraphModel public definition, specifically designed to support CI/CD scenarios in Fabric. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricGraphModelPublicDefinitionPart> | null;
};

/** GraphModel definition part object. */
export type MicrosoftFabricGraphModelPublicDefinitionPart = {
	/** The GraphModel public definition part path. */
	path?: string | null;
	/** The GraphModel public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of Public Facing Collection Names. */
export type MicrosoftFabricGraphModels = MicrosoftFabricPaginatedResponse & {
	/** A list of Public Facing Collection Names. */
	value?: Array<MicrosoftFabricGraphModel> | null;
};

/** An API for GraphQL item. */
export type MicrosoftFabricGraphQLApi = MicrosoftFabricCommonItem;

/** API for GraphQL public definition response. */
export type MicrosoftFabricGraphQLApiDefinitionResponse = {
	definition?: MicrosoftFabricGraphQLApiPublicDefinition | null;
};

/** GraphQL API public definition object. Refer to this article for more details on the structure of the GraphQL API definition. */
export type MicrosoftFabricGraphQLApiPublicDefinition = {
	/** The format of the GraphQL definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricGraphQLApiPublicDefinitionPart> | null;
};

/** API for GraphQL definition part object. */
export type MicrosoftFabricGraphQLApiPublicDefinitionPart = {
	/** The API for GraphQL definition part path. */
	path?: string | null;
	/** The API for GraphQL definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of API for GraphQL items. */
export type MicrosoftFabricGraphQLApis = MicrosoftFabricPaginatedResponse & {
	/** A list of API for GraphQL items. */
	value?: Array<MicrosoftFabricGraphQLApi> | null;
};

/** A graph queryset object. */
export type MicrosoftFabricGraphQuerySet = MicrosoftFabricCommonItem;

/** GraphQuerySet public definition response. */
export type MicrosoftFabricGraphQuerySetDefinitionResponse = {
	definition?: MicrosoftFabricGraphQuerySetPublicDefinition | null;
};

/** GraphQuerySet public definition object. Refer to this article for more details on the structure of the GraphQuerySet definition. */
export type MicrosoftFabricGraphQuerySetPublicDefinition = {
	/** The format of the graph query set definition. Currently we support json format. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricGraphQuerySetPublicDefinitionPart> | null;
};

/** GraphQuerySet definition part object. */
export type MicrosoftFabricGraphQuerySetPublicDefinitionPart = {
	/** The GraphQuerySet public definition part path. */
	path?: string | null;
	/** The GraphQuerySet public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of graph queryset objects. */
export type MicrosoftFabricGraphQuerySets = MicrosoftFabricPaginatedResponse & {
	/** A list of graph queryset objects. */
	value?: Array<MicrosoftFabricGraphQuerySet> | null;
};

/** The graph type that specifies the structure of a graph. */
export type MicrosoftFabricGraphType = {
	/** A list of graph node types. */
	nodeTypes?: Array<MicrosoftFabricNodeType> | null;
	/** A list of graph edge types. */
	edgeTypes?: Array<MicrosoftFabricEdgeType> | null;
};

/** GroupBy operator. */
export type MicrosoftFabricGroupByOperator =
	MicrosoftFabricEventstreamOperator & {
		type?: string | null;
	} & {
		/** GroupBy operator properties. */
		properties?: MicrosoftFabricGroupByOperatorProperties | null;
	};

/** GroupBy operator properties. */
export type MicrosoftFabricGroupByOperatorProperties = {
	/** A list of the aggregations. */
	aggregations?: Array<MicrosoftFabricAggregation> | null;
	/** A list of the columns to group by. */
	groupBy?: Array<MicrosoftFabricColumnReferenceExpression> | null;
	window?: MicrosoftFabricGroupByWindowVariants | null;
};

/** Represents the window for the group by operator. */
export type MicrosoftFabricGroupByWindow = {
	/** The type of the window. Tumbling: Tumbling window type; Hopping: Hopping window type; Sliding: Sliding window type; Snapshot: Snapshot window type; Session: Session window type. */
	type?: string | null;
};

/** Represents the window for the group by operator. */
export type MicrosoftFabricGroupByWindowVariants =
	| MicrosoftFabricTumblingWindow
	| MicrosoftFabricHoppingWindow
	| MicrosoftFabricSlidingWindow
	| MicrosoftFabricSnapshotWindow
	| MicrosoftFabricSessionWindow;

/** Represents a security group. */
export type MicrosoftFabricGroupPrincipal = MicrosoftFabricPrincipal & {
	type?: string | null;
} & {
	/** Group specific details. Applicable when the principal type is `Group`. */
	groupDetails?: {
		/** The type of the group. Additional group types may be added over time. Unknown: Principal group type is unknown; SecurityGroup: Principal is a security group; DistributionList: Principal is a distribution list. */
		groupType?: string | null;
	} | null;
};

/** High concurrency mode options. */
export type MicrosoftFabricHighConcurrencyModeOptions = {
	/** The status of the high concurrency mode. False - Disabled, true - Enabled. */
	enabled?: boolean | null;
	/** Setting the session tag instructs Spark to reuse existing Spark sessions which minimizes startup time. Arbitrary string values can be used for the session tag. If no session exists, a new session is created using the tag value. */
	sessionTag?: string | null;
};

/** Spark notebook high concurrency mode status. */
export type MicrosoftFabricHighConcurrencyModeStatus = {
	/** A new created session or attach to existing sessions. */
	sessionSource?: MicrosoftFabricSessionSource | null;
	/** Session tag value to execute the notebook in a shared Spark session. */
	sessionTag?: string | null;
};

/** High Concurrency Properties. */
export type MicrosoftFabricHighConcurrencyProperties = {
	/** The status of the high concurrency for notebook interactive run. False - Disabled, true - Enabled. */
	notebookInteractiveRunEnabled?: boolean | null;
	/** The status of the high concurrency for notebook pipeline run. False - Disabled, true - Enabled. */
	notebookPipelineRunEnabled?: boolean | null;
};

export type MicrosoftFabricHoppingWindow = MicrosoftFabricGroupByWindow & {
	type?: string | null;
} & {
	/** The properties for a hopping window. */
	properties?: MicrosoftFabricHoppingWindowProperties | null;
};

/** Properties for a hopping window. */
export type MicrosoftFabricHoppingWindowProperties = {
	hopSize?: MicrosoftFabricOperatorCommonDuration | null;
	duration?: MicrosoftFabricOperatorCommonDuration | null;
	offset?: MicrosoftFabricOperatorCommonDuration | null;
};

/** The base HTTP pagination configuration. The concrete pagination strategy is determined by the type field; see PagePagination and CursorPagination. */
export type MicrosoftFabricHttpPagination = {
	/** The pagination type. Additional pagination types may be added over time. Cursor: Cursor-based pagination; Page: Page-based pagination. */
	type?: string | null;
};

/** The base HTTP pagination configuration. The concrete pagination strategy is determined by the type field; see PagePagination and CursorPagination. */
export type MicrosoftFabricHttpPaginationVariants =
	| MicrosoftFabricCursorPagination
	| MicrosoftFabricPagePagination;

/** HTTP source properties. */
export type MicrosoftFabricHttpSourceProperties = {
	/** The HTTP data connection identifier. */
	dataConnectionId?: string | null;
	/** The HTTP method. Additional methods may be added over time. GET: The HTTP GET method; POST: The HTTP POST method. */
	method?: string | null;
	/** The HTTP request headers. */
	requestHeaders?: Array<MicrosoftFabricKeyStringValuePair> | null;
	/** The HTTP request parameters. */
	requestParameters?: Array<MicrosoftFabricKeyStringValuePair> | null;
	/** The HTTP request body. */
	requestBody?: string | null;
	/** The polling interval in milliseconds. */
	pollIntervalMs?: number | null;
	/** The maximum number of retries for failed requests. */
	maxRetries?: number | null;
	/** The retry backoff time in milliseconds. */
	retryBackoffMs?: number | null;
	/** The retriable HTTP status codes as a comma-separated string. */
	retriableHttpStatusCodes?: string | null;
	/** The JSON Pointer expression to extract data from the HTTP response body. */
	responseDataJsonPointer?: string | null;
	pagination?: MicrosoftFabricHttpPaginationVariants | null;
};

/** HTTP source response. */
export type MicrosoftFabricHttpSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the HTTP source. */
		properties?: MicrosoftFabricHttpSourceProperties | null;
	};

/** Specifies the type of identity for an associate identity request. Additional identity assignment types may be added over time. Caller: User or service principal who makes the associate identity request. */
export type MicrosoftFabricIdentityAssignmentType = string;

/** Immutability policy object. */
export type MicrosoftFabricImmutabilityPolicy = {
	/** Scope of the immutability policy. */
	scope?: MicrosoftFabricImmutabilityScope | null;
	/** Value of the retention days configured. */
	retentionDays?: number | null;
};

/** The scope of immutability policy. Additional Immutability Scope types may be added over time. DiagnosticLogs: Immutability policy for diagnostic logs. */
export type MicrosoftFabricImmutabilityScope = string;

/** The status of the import item definition operation. Additional import item definition statuses may be added over time. Succeeded: The import item definition operation completed successfully; Failed: The import item definition operation failed; SucceededDespiteFailures: The import item definition operation completed with partial success. */
export type MicrosoftFabricImportItemDefinitionOperationStatus = string;

/** The item's definition operation details */
export type MicrosoftFabricImportItemDefinitionsDetails = {
	/** The item object Id */
	itemId?: string | null;
	/** The item display name. The display name must follow naming rules according to item type. */
	itemDisplayName?: string | null;
	/** The item type. */
	itemType?: MicrosoftFabricItemType | null;
	/** The item logical Id. */
	itemLogicalId?: string | null;
	/** The operation type performed on the item. */
	operationType?: MicrosoftFabricItemDefinitionOperationType | null;
	/** The status of the dependency resolution. */
	operationStatus?: MicrosoftFabricImportItemDefinitionOperationStatus | null;
};

/** Represents an aggregation on a column. */
export type MicrosoftFabricInColumnAggregation = MicrosoftFabricAggregation & {
	/** A list of the columns to partition by. */
	partitionBy?: Array<MicrosoftFabricColumnReferenceExpression> | null;
	duration?: MicrosoftFabricOperatorCommonDuration | null;
};

/** This object defines the complete set of firewall rules to manage inbound access protection as part of a workspace’s networking communication policy. It ensures that only explicitly authorized IP addresses are permitted for inbound communication. When submitted via the PUT API, this object creates or fully replaces the existing IP firewall configuration for the workspace. These rules are enforce... */
export type MicrosoftFabricInboundFirewallConfiguration = {
	/** A list of rules that define IP addresses permitted for inbound access. Each rule may include a name and a single IP address, an IP address range, or a CIDR IP address. A maximum of 256 rules can be specified per workspace. */
	rules?: Array<MicrosoftFabricPlatformFirewallRule> | null;
};

/** The policy for all inbound communications to a workspace. */
export type MicrosoftFabricInboundRules = {
	/** The policy for inbound communications to a workspace from public networks. */
	publicAccessRules?: MicrosoftFabricNetworkRules | null;
};

/** Index state for lakehouse file directories. Additional IndexState types may be added over time. Indexed: Directory has been indexed for unstructured search; Indexing: Directory is currently being indexed; NotIndexed: Directory has not been indexed. */
export type MicrosoftFabricIndexState = string;

/** The strategy required for an initialization process when content exists on both the remote side and the workspace side. Additional strategies may be added over time. None: No strategy defined; PreferRemote: Prefer remote Git side content; PreferWorkspace: Prefer workspace side content. */
export type MicrosoftFabricInitializationStrategy = string;

/** Contains the initialize Git connection response data. */
export type MicrosoftFabricInitializeGitConnectionResponse = {
	requiredAction?: MicrosoftFabricRequiredAction | null;
	/** Full SHA hash that the workspace is synced to. */
	workspaceHead?: string | null;
	/** Remote full SHA commit hash. */
	remoteCommitHash?: string | null;
};

/** Represents the input schema of the source, destination, or operator. */
export type MicrosoftFabricInputSchema = {
	/** The name of the input schema. */
	name?: string | null;
	schema?: MicrosoftFabricSchema | null;
};

/** The instance pool. */
export type MicrosoftFabricInstancePool = {
	/** Instance pool name. */
	name?: string | null;
	/** Instance pool type. */
	type?: MicrosoftFabricCustomPoolType | null;
	/** Instance pool ID. */
	id?: string | null;
	/** Server-computed upper bound for the live pool `maxClustersToHydrate` setting, determined by the capacity size associated with this pool. */
	maxClustersToHydrateLimit?: number | null;
};

/** The invitation acceptance status of a share recipient. Additional InvitationAcceptanceStatus values may be added over time. Pending: The invitation is awaiting acceptance; Active: The recipient accepted the invitation. */
export type MicrosoftFabricInvitationAcceptanceStatus = string;

/** An advanced filter that matches when the target key exists and is not null in the event. */
export type MicrosoftFabricIsNotNullAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	};

/** An advanced filter that matches when the target key is null, missing, or undefined in the event. */
export type MicrosoftFabricIsNullOrUndefinedAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	};

/** Indicates whether a namespace can be used as a mirroring scope. Only `Selectable` namespaces can be used when creating or updating a MirroredCatalog. Additional values may be added over time. Selectable: This namespace can be used as a mirroring scope. It is a parent of one or more leaf namespaces that contain tables. Leaf namespaces under it become schemas in the mirrored catalog; NotSelectabl... */
export type MicrosoftFabricIsSelectable = string;

/** Item details. */
export type MicrosoftFabricItem = {
	/** The item ID. */
	id?: string | null;
	/** The item name. */
	name?: string | null;
	/** The item type. Includes values such as Synapse, Notebook, Kqldatabase and SynapseWorkbook. */
	type?: MicrosoftFabricItemType | null;
	/** Item details including item type and item usage. */
	description?: string | null;
	/** The item status. */
	state?: MicrosoftFabricItemState | null;
	/** The last updated date and time. */
	lastUpdatedDate?: string | null;
	/** The item's owner. */
	creatorPrincipal?: MicrosoftFabricPrincipalVariants | null;
	/** The workspace ID of item. */
	workspaceId?: string | null;
	/** The capacity ID of the workspace. */
	capacityId?: string | null;
	/** The folder ID of the item. */
	folderId?: string | null;
	/** List of applied tags. */
	tags?: Array<MicrosoftFabricItemTag> | null;
	/** The item's default identity. */
	defaultIdentity?: MicrosoftFabricPrincipalVariants | null;
};

/** Item permission details such as *read* and *reshare*. */
export type MicrosoftFabricItemAccessDetail = {
	/** Entity type. */
	type?: MicrosoftFabricItemType | null;
	/** Item permissions such as *read* and *reshare*. */
	permissions?: Array<MicrosoftFabricItemPermissions> | null;
	/** Workload permissions such as *readAll* and *viewOutput*. */
	additionalPermissions?: Array<string> | null;
};

/** User access details for an item. */
export type MicrosoftFabricItemAccessDetails = {
	/** Information regarding the user who has access to the entity. */
	principal?: MicrosoftFabricPrincipalVariants | null;
	/** Item permissions for the user. */
	itemAccessDetails?: MicrosoftFabricItemAccessDetail | null;
};

/** A list of users with access to a given entity. */
export type MicrosoftFabricItemAccessDetailsResponse = {
	/** A list of users with access to an entity. */
	accessDetails?: Array<MicrosoftFabricItemAccessDetails> | null;
};

/** The status of an identity assignment to an item. */
export type MicrosoftFabricItemAssignmentStatus = {
	/** The ID of the item. */
	itemId?: string | null;
	/** The status of the identity assignment. Additional status may be added over time. Succeeded: The identity is successfully assigned to the item; Failed: The identity assignment failed. */
	status?: string | null;
	/** The ID of the parent item. */
	parentItemId?: string | null;
	/** The error information if the identity assignment failed. */
	errorInfo?: MicrosoftFabricErrorResponseDetails | null;
};

/** The catalog metadata representation of a Fabric item. */
export type MicrosoftFabricItemCatalogEntry = MicrosoftFabricCatalogEntry & {
	catalogEntryType?: string | null;
} & {
	/** The unique identifier of the Fabric item. */
	id?: string | null;
	/** The Fabric item type. */
	type?: MicrosoftFabricItemType | null;
	/** The hierarchy of the catalog entry. */
	hierarchy?: MicrosoftFabricItemCatalogEntryHierarchy | null;
};

/** The immediate ancestors of the item in Fabric's data architecture. Only applicable levels are returned. */
export type MicrosoftFabricItemCatalogEntryHierarchy = {
	/** The workspace that contains the item. */
	workspace?: MicrosoftFabricCatalogWorkspace | null;
};

/** Contains the item's change information. */
export type MicrosoftFabricItemChange = {
	/** The item metadata. */
	itemMetadata?: MicrosoftFabricItemMetadata | null;
	/** Change on the remote Git side. */
	remoteChange?: MicrosoftFabricChangeType | null;
	/** Change on the workspace side. */
	workspaceChange?: MicrosoftFabricChangeType | null;
	/** When there are changes on both the workspace side and the remote Git side. */
	conflictType?: MicrosoftFabricConflictType | null;
	/** A list of file-level changes within the item. Only populated when the includeFilesDetails query parameter is set to true. */
	fileChanges?: Array<MicrosoftFabricGitFileChange> | null;
};

/** The unique ID and information protection label change status of a Fabric item */
export type MicrosoftFabricItemChangeLabelStatus = {
	/** The unique ID of a Fabric item. The ID is in UUID format. */
	id?: string | null;
	/** The Fabric item type. */
	type?: MicrosoftFabricItemType | null;
	/** The status of an information protection label change operation. Additional tenant setting property types may be added over time. Failed: Failed to set a new label. Please retry; FailedToGetUsageRights: Failed to set a new label. The Fabric item has a sensitivity label with protection settings, and Fabric was unable to verify that the user has sufficient usage rights to change the label; Insuffi... */
	status?: string | null;
};

export type MicrosoftFabricItemConnection = {
	/** The object ID of the connection. */
	id?: string | null;
	/** The display name of the connection. Maximum length is 200 characters. */
	displayName?: string | null;
	/** The gateway object ID of the connection. */
	gatewayId?: string | null;
	/** The connectivity type of the connection. */
	connectivityType?: MicrosoftFabricConnectivityType | null;
	/** The connection details of the connection. */
	connectionDetails?: MicrosoftFabricListConnectionDetails | null;
};

export type MicrosoftFabricItemConnections =
	MicrosoftFabricPaginatedResponse & {
		/** A list of item connections */
		value?: Array<MicrosoftFabricItemConnection> | null;
	};

/** An item definition object. */
export type MicrosoftFabricItemDefinition = {
	/** The format of the item definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricItemDefinitionPart> | null;
};

/** An entry in the item definitions index. */
export type MicrosoftFabricItemDefinitionIndexEntry = {
	/** The item ID. */
	id?: string | null;
	/** The item definition root path. */
	rootPath?: string | null;
};

/** An item definition operation type. Additional item definition operations may be added over time. Create: The item was created; Update: The item was updated. */
export type MicrosoftFabricItemDefinitionOperationType = string;

/** An item definition part object. */
export type MicrosoftFabricItemDefinitionPart = {
	/** The item part path. */
	path?: string | null;
	/** The item part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Item public definition response. */
export type MicrosoftFabricItemDefinitionResponse = {
	definition?: MicrosoftFabricItemDefinition | null;
};

/** A request to deploy a Fabric item (such as a report or a dashboard). */
export type MicrosoftFabricItemDeploymentRequest = {
	/** The ID of the Fabric item to be deployed. */
	sourceItemId?: string | null;
	/** The Fabric item type. */
	itemType?: MicrosoftFabricItemType | null;
};

/** Contains the item identifier. At least one of the properties must be defined. */
export type MicrosoftFabricItemIdentifier = {
	/** The object ID of the item. When the object ID isn't available because the item was deleted from the workspace, you can use the logical ID. */
	objectId?: string | null;
	/** The logical ID of the item. When the logical ID isn't available because the item is not yet added to the workspace, you can use the object ID. */
	logicalId?: string | null;
};

/** Contains the item identifier with optional file-level selection for commit operations. */
export type MicrosoftFabricItemIdentifierWithFileSelection =
	MicrosoftFabricItemIdentifier & {
		/** File paths to commit, relative to the item root. Paths use forward slashes only, no leading slash, full file paths only (no directories or wildcards), no empty or whitespace-only segments, and segments cannot end with a dot or trailing whitespace. If null or empty, all files for this item are committed. */
		selectedFiles?: Array<string> | null;
	};

/** The item information, including item ID and type. */
export type MicrosoftFabricItemInfo = {
	/** An ID in UUID format. */
	id?: string | null;
	/** The item type. */
	type?: MicrosoftFabricItemType | null;
};

/** An object representing item job instance */
export type MicrosoftFabricItemJobInstance = {
	/** Job instance Id */
	id?: string | null;
	/** Item Id */
	itemId?: string | null;
	/** Job type */
	jobType?: string | null;
	/** The item job invoke type. Additional invokeTypes may be added over time. Scheduled: Job is scheduled; Manual: Job is invoked manually. */
	invokeType?: string | null;
	/** The item job status. Additional statuses may be added over time. NotStarted: Job not started; InProgress: Job in progress; Completed: Job completed; Failed: Job failed; Cancelled: Job cancelled; Deduped: A job instance of the same job type is already running and this job instance is skipped. */
	status?: string | null;
	/** Root activity id to trace requests across services */
	rootActivityId?: string | null;
	/** Job start time in UTC */
	startTimeUtc?: string | null;
	/** Job end time in UTC */
	endTimeUtc?: string | null;
	/** Error response when job is failed */
	failureReason?: MicrosoftFabricErrorResponse | null;
};

export type MicrosoftFabricItemJobInstances =
	MicrosoftFabricPaginatedResponse & {
		/** A list of item job instances. */
		value?: Array<MicrosoftFabricItemJobInstance> | null;
	};

/** Parameter details. */
export type MicrosoftFabricItemJobParameter = {
	/** Name of the parameter. */
	parameterName?: string | null;
	/** The parameter type. Additional parameter types may be added over time. Automatic: Value must be Automatic. */
	type?: string | null;
	/** The value of the parameter to override during execution. */
	value?: MicrosoftFabricJsonValue | null;
};

/** A string that represents the parameter's type. Additional types may be added over time. VariableReference: The type of parameter is a variable reference; Integer: The type of parameter is an integer; Number: The type of parameter is a number, it accepts both integer and float values; Text: The type of parameter is a text; Boolean: The type of parameter is a boolean; DateTime: The type of parame... */
export type MicrosoftFabricItemJobParameterType = string;

/** Contains the item metadata. */
export type MicrosoftFabricItemMetadata = {
	/** The item identifier. */
	itemIdentifier?: MicrosoftFabricItemIdentifier | null;
	/** The item type. */
	itemType?: MicrosoftFabricItemType | null;
	/** The display name of the item. Prefers the workspace item's display name if it exists, otherwise displayName uses the remote item's display name. */
	displayName?: string | null;
};

/** The direction of an active metadata sync migration. Additional ItemMigrationDirection types may be added over time. MigratingToV2: A migration from the v1 regular-table architecture to the v2 external-table architecture is in progress; MigratingToV1: A migration from the v2 external-table architecture to the v1 regular-table architecture is in progress. */
export type MicrosoftFabricItemMigrationDirection = string;

/** The overall outcome of a metadata sync migration. Additional ItemMigrationStatus types may be added over time. Succeeded: The migration completed with no table failing to convert; PartiallySucceeded: At least one table reached the target architecture and at least one table failed to convert; Failed: Every table that needed conversion failed, and the endpoint remains on its prior architecture. */
export type MicrosoftFabricItemMigrationStatus = string;

/** The mirroring state of the catalog. Additional `ItemMirroringState` types may be added over time. Running: Catalog mirroring is running; Stopped: Catalog mirroring has stopped; Failed: Catalog mirroring failed. Check the `error` field for details. */
export type MicrosoftFabricItemMirroringState = string;

/** A per-item options entry that targets its item by logical ID. Each targeted item may appear at most once. */
export type MicrosoftFabricItemOptionsByLogicalIdEntry = {
	/** The logical ID of the target item. */
	logicalId?: string | null;
	/** The options for the targeted item. Property names are option names valid for the item type; values are the option values. For the options supported by a specific item type, see that item type's `Update-Definition` API documentation. */
	options?: { [key: string]: MicrosoftFabricJsonValue } | null;
};

/** A per-item options entry that targets its item by source item ID. Each targeted item may appear at most once. */
export type MicrosoftFabricItemOptionsBySourceItemIdEntry = {
	/** The source item ID of the target item. */
	sourceItemId?: string | null;
	/** The options for the targeted item. Property names are option names valid for the item type; values are the option values. For the options supported by a specific item type, see that item type's `Update-Definition` API documentation. */
	options?: { [key: string]: MicrosoftFabricJsonValue } | null;
};

/** Item permissions. Additional item permissions may be added over time. Read: User can read the metadata about an item; Write: User can perform write operations on an item; Reshare: User can share an item with other users; Explore: User can build items on other items; Execute: User can execute and cancel item jobs. */
export type MicrosoftFabricItemPermissions = string;

/** Specifies if an item is new, different or identical to items in the target stage before deployment. Additional states may be added over time. New: A new deployed item that doesn't exist in the target stage; Different: Before deployment, the item in the source stage wasn't identical to the one in the target stage; NoDifference: Before deployment, the item in the source stage was identical to the... */
export type MicrosoftFabricItemPreDeploymentDiffState = string;

/** An item reference object. */
export type MicrosoftFabricItemReference = {
	/** The item reference type. */
	referenceType?: MicrosoftFabricItemReferenceType | null;
};

/** An item reference by ID object. */
export type MicrosoftFabricItemReferenceById = MicrosoftFabricItemReference & {
	referenceType?: string | null;
} & {
	/** The ID of the item. */
	itemId?: string | null;
	/** The workspace ID of the item. */
	workspaceId?: string | null;
};

/** An item reference by variable. */
export type MicrosoftFabricItemReferenceByVariable =
	MicrosoftFabricItemReference & {
		referenceType?: string | null;
	} & {
		variableReference?: MicrosoftFabricVariableReference | null;
	};

/** The item reference type. Additional `ItemReferenceType` types may be added over time. ById: The item is referenced by its ID; ByVariable: The item is referenced by a variable. */
export type MicrosoftFabricItemReferenceType = string;

/** An item reference object. */
export type MicrosoftFabricItemReferenceVariants =
	| MicrosoftFabricItemReferenceById
	| MicrosoftFabricItemReferenceByVariable;

/** The unique ID and sharing links removal status of a Fabric item */
export type MicrosoftFabricItemRemoveSharingLinksStatus =
	MicrosoftFabricItemInfo & {
		/** The status of sharing links removal operation. Additional property types may be added over time. */
		status?: MicrosoftFabricSharingLinksRemovalStatus | null;
	};

/** Item schedule. */
export type MicrosoftFabricItemSchedule = MicrosoftFabricBaseItemSchedule & {
	/** The execution data for a scheduled job. This is fixed static data, defined by the specific item job type. */
	executionData?: { [key: string]: MicrosoftFabricJsonValue } | null;
};

/** list of schedules for this item. */
export type MicrosoftFabricItemSchedules = MicrosoftFabricPaginatedResponse & {
	/** list of schedules for this item. */
	value?: Array<MicrosoftFabricItemSchedule> | null;
};

/** The item state. Additional item states may be added over time. Active: An active item. */
export type MicrosoftFabricItemState = string;

/** Represents a tag applied on an item. */
export type MicrosoftFabricItemTag = MicrosoftFabricAppliedTag;

/** The type of the item. Additional item types may be added over time. */
export type MicrosoftFabricItemType = string;

/** An item version object. */
export type MicrosoftFabricItemVersion = {
	/** The version ID. */
	id?: string | null;
	/** The display name of the version. */
	displayName?: string | null;
	/** The description of the version. */
	description?: string | null;
	/** The time when the version was captured, in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	createdDateTime?: string | null;
	/** The identity that created the version. */
	createdBy?: MicrosoftFabricPrincipalVariants | null;
	/** The source that created the version. */
	creationSource?: MicrosoftFabricItemVersionCreationSource | null;
};

/** The source that created an item version. Additional item version creation source types may be added over time. Manual: The caller created the version as a manual action; Automatic: The caller created the version as part of an automated flow. */
export type MicrosoftFabricItemVersionCreationSource = string;

/** A list of item versions. */
export type MicrosoftFabricItemVersions = MicrosoftFabricPaginatedResponse & {
	/** A list of item versions in the current result page, ordered from newest to oldest. */
	value?: Array<MicrosoftFabricItemVersion> | null;
};

/** A list of items. */
export type MicrosoftFabricItems = MicrosoftFabricPaginatedResponse & {
	/** The list of items for a given tenant. */
	itemEntities?: Array<MicrosoftFabricItem> | null;
};

/** A list of the unique IDs and information protection label change status of the Fabric items in the label change request. */
export type MicrosoftFabricItemsChangeLabelResponse = {
	/** A list of items change label status. */
	itemsChangeLabelStatus?: Array<MicrosoftFabricItemChangeLabelStatus> | null;
};

/** The lifecycle state of a pool activation. Additional JobHistoryStatus types may be added over time. NotStarted: The activation has not yet started; InProgress: The activation is currently in progress; Succeeded: The activation completed successfully; Failed: The activation failed; Cancelled: The activation was cancelled; Unknown: The activation state is unknown. */
export type MicrosoftFabricJobHistoryStatus = string;

/** Represents a join condition. */
export type MicrosoftFabricJoinOn = {
	left?: MicrosoftFabricColumnReferenceExpression | null;
	right?: MicrosoftFabricColumnReferenceExpression | null;
};

/** Join operator. */
export type MicrosoftFabricJoinOperator = MicrosoftFabricEventstreamOperator & {
	type?: string | null;
} & {
	/** Join operator properties. */
	properties?: MicrosoftFabricJoinOperatorProperties | null;
};

/** Join operator properties. */
export type MicrosoftFabricJoinOperatorProperties = {
	/** The type of the join. Inner: Inner join; LeftOuter: Left outer join. */
	joinType?: string | null;
	/** A list of the join conditions. */
	joinOn?: Array<MicrosoftFabricJoinOn> | null;
	duration?: MicrosoftFabricOperatorCommonDuration | null;
};

/** JSON serialization information. */
export type MicrosoftFabricJsonSerializationInfo =
	MicrosoftFabricSerializationInfo & {
		type?: string | null;
	} & {
		/** JSON serialization properties. */
		properties?: MicrosoftFabricJsonSerializationProperties | null;
	};

/** JSON serialization properties. */
export type MicrosoftFabricJsonSerializationProperties = {
	/** The encoding type. UTF8: The encoding type is UTF8. */
	encoding?: string | null;
};

/** Jupyter notebook compute configuration. */
export type MicrosoftFabricJupyterNotebookComputeConfiguration = {
	/** The name of this session. */
	name?: string | null;
	/** The number of cores that this job can consume. Must be one of the following values: 2, 4, 8, 16, 32, 64. */
	numCores?: number | null;
	/** Mount points to be used in this session. */
	mountPoints?: Array<MicrosoftFabricMountPoint> | null;
	/** Default lakehouse to be used in this session. */
	defaultLakehouse?: MicrosoftFabricItemReferenceById | null;
	/** Environment to be used in this session. */
	attachedEnvironment?: MicrosoftFabricItemReferenceById | null;
};

/** Jupyter notebook compute details. */
export type MicrosoftFabricJupyterNotebookComputeDetails = {
	/** The jupyter session id. */
	activityId?: string | null;
	/** The jupyter notebook monitoring infomation. */
	monitoringInfo?: MicrosoftFabricJupyterNotebookMonitoringInfo | null;
};

/** Jupyter notebook job instance properties. */
export type MicrosoftFabricJupyterNotebookJobInstanceProperties =
	MicrosoftFabricNotebookJobInstanceProperties & {
		compute?: string | null;
	} & {
		/** The details of jupyter notebook job instance. */
		computeDetails?: MicrosoftFabricJupyterNotebookComputeDetails | null;
	};

/** Jupyter notebook monitoring information. */
export type MicrosoftFabricJupyterNotebookMonitoringInfo = {
	/** Notebook execution snapshot url. */
	executionSnapshotUrl?: string | null;
};

/** A KQL dashboard object. */
export type MicrosoftFabricKQLDashboard = MicrosoftFabricCommonItem;

/** KQL dashboard public definition object. Refer to this article for more details on the structure of the KQL dashboard definition. */
export type MicrosoftFabricKQLDashboardDefinition = {
	/** The format of the KQL dashboard definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricKQLDashboardDefinitionPart> | null;
};

/** KQL dashboard definition part object. */
export type MicrosoftFabricKQLDashboardDefinitionPart = {
	/** The KQL dashboard part path. */
	path?: string | null;
	/** The KQL dashboard part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** KQL dashboard public definition response. */
export type MicrosoftFabricKQLDashboardDefinitionResponse = {
	definition?: MicrosoftFabricKQLDashboardDefinition | null;
};

/** A list of KQL dashboards. */
export type MicrosoftFabricKQLDashboards = MicrosoftFabricPaginatedResponse & {
	/** A list of KQL dashboards. */
	value?: Array<MicrosoftFabricKQLDashboard> | null;
};

/** A KQL database object. */
export type MicrosoftFabricKQLDatabase = MicrosoftFabricCommonItem & {
	/** The KQL database properties. */
	properties?: MicrosoftFabricKQLDatabaseProperties | null;
};

/** KQL database item payload */
export type MicrosoftFabricKQLDatabaseCreationPayload = {
	/** The type of the KQL database */
	databaseType?: MicrosoftFabricKQLDatabaseType | null;
	/** Parent eventhouse item ID. */
	parentEventhouseItemId?: string | null;
};

/** KQL database item payload */
export type MicrosoftFabricKQLDatabaseCreationPayloadVariants =
	| MicrosoftFabricReadWriteDatabaseCreationPayload
	| MicrosoftFabricShortcutDatabaseCreationPayload;

/** KQL database public definition object. Refer to this article for more details on the structure of the KQL database definition. */
export type MicrosoftFabricKQLDatabaseDefinition = {
	/** The format of the KQL database definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricKQLDatabaseDefinitionPart> | null;
};

/** KQL database definition part object. */
export type MicrosoftFabricKQLDatabaseDefinitionPart = {
	/** The KQL database part path. */
	path?: string | null;
	/** The KQL database part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** KQL database public definition response. */
export type MicrosoftFabricKQLDatabaseDefinitionResponse = {
	definition?: MicrosoftFabricKQLDatabaseDefinition | null;
};

/** The KQL database properties. */
export type MicrosoftFabricKQLDatabaseProperties = {
	/** Parent eventhouse ID. */
	parentEventhouseItemId?: string | null;
	/** Query service URI. */
	queryServiceUri?: string | null;
	/** Ingestion service URI. */
	ingestionServiceUri?: string | null;
	/** The type of the database. */
	databaseType?: MicrosoftFabricKQLDatabaseType | null;
};

/** The KQL database type. Additional `KQLDatabaseType` types may be added over time. ReadWrite: Allows read and write operations on the database; Shortcut: A shortcut is an embedded reference allowing read only operations on a source database. The source can be in the same or different tenants, either in an Azure Data Explorer cluster or a Fabric Eventhouse. */
export type MicrosoftFabricKQLDatabaseType = string;

/** A list of KQL databases. */
export type MicrosoftFabricKQLDatabases = MicrosoftFabricPaginatedResponse & {
	/** A list of KQL databases. */
	value?: Array<MicrosoftFabricKQLDatabase> | null;
};

/** A KQL queryset object. */
export type MicrosoftFabricKQLQueryset = MicrosoftFabricCommonItem;

/** KQL queryset public definition object. Refer to this article for more details on the structure of the KQL queryset definition. */
export type MicrosoftFabricKQLQuerysetDefinition = {
	/** The format of the KQL queryset definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricKQLQuerysetDefinitionPart> | null;
};

/** KQL queryset definition part object. */
export type MicrosoftFabricKQLQuerysetDefinitionPart = {
	/** The KQL queryset part path. */
	path?: string | null;
	/** The KQL queryset part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** KQL queryset public definition response. */
export type MicrosoftFabricKQLQuerysetDefinitionResponse = {
	definition?: MicrosoftFabricKQLQuerysetDefinition | null;
};

/** A list of KQL querysets. */
export type MicrosoftFabricKQLQuerysets = MicrosoftFabricPaginatedResponse & {
	/** A list of KQL querysets. */
	value?: Array<MicrosoftFabricKQLQueryset> | null;
};

/** Represents a Kafka endpoint connection. */
export type MicrosoftFabricKafkaEndpointConnection =
	MicrosoftFabricEndpointConnection & {
		type?: string | null;
	} & {
		/** The Kafka bootstrap server address, including port. */
		bootstrapServer?: string | null;
		/** The Kafka topic name. */
		topicName?: string | null;
		/** The Kafka security protocol. SASL_PLAINTEXT: The security protocol is SASL_PLAINTEXT; PLAINTEXT: The security protocol is PLAINTEXT; SASL_SSL: The security protocol is SASL_SSL; SSL: The security protocol is SSL. */
		securityProtocol?: string | null;
		/** The available authentication mechanisms. */
		authentications?: Array<MicrosoftFabricEndpointAuthenticationVariants> | null;
	};

/** Credentials for Key CredentialType. */
export type MicrosoftFabricKeyCredentials = MicrosoftFabricCredentials & {
	credentialType?: string | null;
} & {
	/** The key. Use key or keyReference. You can't use both at the same time. */
	key?: string | null;
	/** The reference to a key stored in Azure Key Vault. Use key or keyReference. You can't use both at the same time. */
	keyReference?: MicrosoftFabricKeyVaultSecretReference | null;
};

/** Credentials for KeyPair CredentialType. */
export type MicrosoftFabricKeyPairCredentials = MicrosoftFabricCredentials & {
	credentialType?: string | null;
} & {
	/** The identifier for the key. */
	identifier?: string | null;
	/** The private key based on PKCS #8 standard. */
	privateKey?: string | null;
	/** The passphrase for the private key if the private key is encrypted. */
	passphrase?: string | null;
};

export type MicrosoftFabricKeyStringValuePair = {
	/** The key. */
	key?: string | null;
	/** The value. */
	value?: string | null;
};

/** A certificate stored in Azure Key Vault. */
export type MicrosoftFabricKeyVaultCertificateResource =
	MicrosoftFabricCertificateResource & {
		/** The Azure Key Vault resource ID (Azure Resource Manager (ARM) resource ID, not a UUID). */
		azureKeyVaultResourceId?: string | null;
		/** The certificate name in the Key Vault. */
		certificateName?: string | null;
	} & {
		type?: string | null;
	};

/** The reference to a secret stored in Azure Key Vault. */
export type MicrosoftFabricKeyVaultSecretReference = {
	/** The connection ID of the Key Vault connection. */
	connectionId?: string | null;
	/** The name of the secret in Key Vault. */
	secretName?: string | null;
	/** The version of the secret in Key Vault. */
	version?: string | null;
};

/** Identifiers for a referenced Foundry knowledge base. */
export type MicrosoftFabricKnowledgeBaseIdentifiers = {
	/** The name of the Foundry IQ service that hosts the knowledge base. */
	foundryIQService?: string | null;
	/** The knowledge base name. */
	knowledgeBaseName?: string | null;
	/** The API version with which the knowledge base is addressed. */
	'api-version'?: string | null;
};

/** A Foundry knowledge base backed by Azure AI Search. */
export type MicrosoftFabricKnowledgeBaseReference =
	MicrosoftFabricContextReference & {
		itemType?: string | null;
	} & {
		/** The identifiers for the Foundry knowledge base backed by Azure AI Search. */
		identifiers?: MicrosoftFabricKnowledgeBaseIdentifiers | null;
	};

/** The KQL scalar data type of a column in the activations query result table. Additional KustoScalarDataType values may be added over time. Bool: A boolean value (true or false); DateTime: A date and time value; Decimal: A 128-bit decimal number; Dynamic: A dynamic value (JSON-like structure); Guid: A globally unique identifier; Int: A 32-bit signed integer; Long: A 64-bit signed integer; Real: A... */
export type MicrosoftFabricKustoScalarDataType = string;

/** A lakehouse item. */
export type MicrosoftFabricLakehouse = MicrosoftFabricCommonItem & {
	/** The lakehouse properties. */
	properties?: MicrosoftFabricLakehouseProperties | null;
};

/** Represents the Lakehouse Change Feed source properties. */
export type MicrosoftFabricLakehouseChangeFeedSourceProperties = {
	/** The workspace containing the Lakehouse. */
	workspaceId?: string | null;
	/** The Lakehouse item identifier. */
	itemId?: string | null;
	/** The list of table names whose changes are consumed. Currently, only `["*"]` (all tables) is supported. Specific table selection will be supported in a future release. */
	tableNames?: Array<string> | null;
};

/** Represents a Lakehouse Change Feed source response. */
export type MicrosoftFabricLakehouseChangeFeedSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Lakehouse Change Feed source. */
		properties?: MicrosoftFabricLakehouseChangeFeedSourceProperties | null;
	};

/** **(Preview)** Lakehouse item payload. This property is currently required due to the schema enabled lakehouse being in preview. It might become redundant upon General Availability (GA). */
export type MicrosoftFabricLakehouseCreationPayload = {
	/** Create a schema enabled lakehouse when set to true. Only 'true' is allowed. */
	enableSchemas?: boolean | null;
};

/** Lakehouse public definition object. Refer to this article for more details on the structure of the Lakehouse definition. */
export type MicrosoftFabricLakehouseDefinition = {
	/** The format of the lakehouse definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricLakehouseDefinitionPart> | null;
};

/** Lakehouse definition part object. */
export type MicrosoftFabricLakehouseDefinitionPart = {
	/** The lakehouse part path. */
	path?: string | null;
	/** The lakehouse part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Lakehouse public definition response. */
export type MicrosoftFabricLakehouseDefinitionResponse = {
	definition?: MicrosoftFabricLakehouseDefinition | null;
};

/** Lakehouse destination properties. */
export type MicrosoftFabricLakehouseDestinationProperties = {
	/** The Lakehouse workspace identifier. */
	workspaceId?: string | null;
	/** The Lakehouse item identifier. */
	itemId?: string | null;
	/** The schema name. */
	schema?: string | null;
	/** The delta table name. */
	deltaTable?: string | null;
	/** The minimum number of rows for an output batch. Default is 100000. */
	minimumRows?: number | null;
	/** The maximum duration in seconds for an output batch. Default is 120. */
	maximumDurationInSeconds?: number | null;
	inputSerialization?: MicrosoftFabricSerializationInfoVariants | null;
};

/** Lakehouse destination response. */
export type MicrosoftFabricLakehouseDestinationResponse =
	MicrosoftFabricDestinationResponse & {
		type?: string | null;
	} & {
		/** The properties of the Lakehouse destination. */
		properties?: MicrosoftFabricLakehouseDestinationProperties | null;
	};

/** Lakehouse destination for OneLake diagnostic logs. */
export type MicrosoftFabricLakehouseOneLakeDiagnosticSettingsDestination =
	MicrosoftFabricOneLakeDiagnosticSettingsDestinationInfo & {
		type?: string | null;
	} & {
		/** Reference to the destination lakehouse. Currently, only ItemReferenceById is supported. */
		lakehouse?: MicrosoftFabricItemReferenceVariants | null;
	};

/** The lakehouse properties. */
export type MicrosoftFabricLakehouseProperties = {
	/** OneLake path to the Lakehouse tables directory. */
	oneLakeTablesPath?: string | null;
	/** OneLake path to the Lakehouse files directory. */
	oneLakeFilesPath?: string | null;
	/** An object containing the properties of the SQL endpoint. */
	sqlEndpointProperties?: MicrosoftFabricSqlEndpointProperties | null;
	/** Default schema of the lakehouse. This property is returned only for schema enabled lakehouse. */
	defaultSchema?: string | null;
};

/** Lakehouse refresh materialized lake views schedule. */
export type MicrosoftFabricLakehouseRefreshMaterializedLakeViewsSchedule =
	MicrosoftFabricBaseItemSchedule & {
		/** The execution data for the refresh materialized lake views. */
		executionData?: MicrosoftFabricRefreshMaterializedLakeViewsExecutionData | null;
	};

/** A DataAgent datasource that uses a lakehouse in tables-only mode. */
export type MicrosoftFabricLakehouseTablesDatasource =
	MicrosoftFabricDataAgentDatasourceResponse & {
		type?: string | null;
	} & {
		lakehouseReference?: MicrosoftFabricItemReferenceVariants | null;
	};

/** A list of lakehouses. */
export type MicrosoftFabricLakehouses = MicrosoftFabricPaginatedResponse & {
	/** A list of lakehouses. */
	value?: Array<MicrosoftFabricLakehouse> | null;
};

/** Environment libraries. */
export type MicrosoftFabricLibraries = MicrosoftFabricPaginatedResponse & {
	/** All custom and external libraries (.py, .whl, .jar, .tar.gz and external). */
	libraries?: Array<MicrosoftFabricLibraryVariants> | null;
};

/** Custom or external library. */
export type MicrosoftFabricLibrary = {
	libraryType?: MicrosoftFabricEnvironmentLibraryType | null;
	/** The name of library. */
	name?: string | null;
};

/** Library source. Additional `LibrarySource` values may be added over time. PyPI: Library sourced from PyPI; Internal: Library sourced internally. */
export type MicrosoftFabricLibrarySource = string;

/** Library type. Additional `LibraryType` values may be added over time. Public: A public library; Private: A private library. */
export type MicrosoftFabricLibraryType = string;

/** Custom or external library. */
export type MicrosoftFabricLibraryVariants =
	| MicrosoftFabricCustomLibrary
	| MicrosoftFabricExternalLibrary;

/** A list of actor auto-detection rules. */
export type MicrosoftFabricListActorAutoDetectionRulesResponse =
	MicrosoftFabricPaginatedResponse & {
		/** A list of actor auto-detection rules. */
		value?: Array<MicrosoftFabricActorAutoDetectionRule> | null;
	};

/** The connection details output for list operations. */
export type MicrosoftFabricListConnectionDetails =
	MicrosoftFabricConnectionDetails & {
		/** The path of the connection. */
		path?: string | null;
	};

export type MicrosoftFabricListConnectionsResponse =
	MicrosoftFabricPaginatedResponse & {
		/** A list of connections. */
		value?: Array<MicrosoftFabricConnectionVariants> | null;
	};

/** The credential details returned when fetching a connection. */
export type MicrosoftFabricListCredentialDetails =
	MicrosoftFabricCredentialDetails & {
		/** The credential type of the connection. */
		credentialType?: MicrosoftFabricCredentialType | null;
	};

export type MicrosoftFabricListGatewayMembersResponse =
	MicrosoftFabricPaginatedResponse & {
		/** A list of gateway cluster members returned. */
		value?: Array<MicrosoftFabricOnPremisesGatewayMember> | null;
	};

export type MicrosoftFabricListGatewaysResponse =
	MicrosoftFabricPaginatedResponse & {
		/** A list of gateways returned. */
		value?: Array<MicrosoftFabricGatewayVariants> | null;
	};

export type MicrosoftFabricListSupportedConnectionTypesResponse =
	MicrosoftFabricPaginatedResponse & {
		/** A list of supported connection types returned. */
		value?: Array<MicrosoftFabricConnectionCreationMetadata> | null;
	};

/** Represents a literal expression. */
export type MicrosoftFabricLiteralExpression = {
	/** The data type of the literal expression. */
	dataType?: MicrosoftFabricDataType | null;
	/** The value of the literal expression. */
	value?: string | null;
};

/** The livy session response */
export type MicrosoftFabricLivySession = {
	/** A Spark application ID is a unique identifier assigned to each Apache Spark application. It also appears in the Spark UI. */
	sparkApplicationId?: string | null;
	/** Current state of the job. */
	state?: MicrosoftFabricLivySessionState | null;
	/** ID of the Livy session or Livy batch. */
	livyId?: string | null;
	/** Origin of the job. */
	origin?: MicrosoftFabricLivySessionOrigin | null;
	/** Current attempt number. */
	attemptNumber?: number | null;
	/** Maximum number of attempts. */
	maxNumberOfAttempts?: number | null;
	/** Name of the Livy session or Livy batch. */
	livyName?: string | null;
	/** ID of the submitter. */
	submitter?: MicrosoftFabricPrincipalVariants | null;
	/** ID of the item. */
	item?: MicrosoftFabricItemReferenceById | null;
	/** The item type. */
	itemType?: MicrosoftFabricLivySessionItemType | null;
	/** Name of the item. */
	itemName?: string | null;
	/** Current state of the job. */
	jobType?: MicrosoftFabricLivySessionJobType | null;
	/** Timestamp when the job was submitted in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	submittedDateTime?: string | null;
	/** Timestamp when the job started in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	startDateTime?: string | null;
	/** Timestamp when the job ended in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	endDateTime?: string | null;
	/** Duration for which the job was queued. */
	queuedDuration?: MicrosoftFabricDuration | null;
	/** Time it took the job to run. */
	runningDuration?: MicrosoftFabricDuration | null;
	/** Total duration of the job. */
	totalDuration?: MicrosoftFabricDuration | null;
	/** ID of the job instance. */
	jobInstanceId?: string | null;
	/** ID of the item creator. When `isHighConcurrency` is set to `true` this value might be different than `itemId`. */
	creatorItem?: MicrosoftFabricItemReferenceById | null;
	/** Flag indicating high concurrency. */
	isHighConcurrency?: boolean | null;
	/** Reason for the job cancellation. */
	cancellationReason?: string | null;
	/** ID of the capacity. */
	capacityId?: string | null;
	/** Name of the operation. Possible values include: _Notebook run_, _Notebook HC run_ and _Notebook pipeline run_. */
	operationName?: string | null;
	/** ID of the consumer. */
	consumerId?: MicrosoftFabricPrincipalVariants | null;
	/** The fabric runtime version. */
	runtimeVersion?: string | null;
	/** The URI used to retrieve all Livy sessions for a given item. */
	livySessionItemResourceUri?: string | null;
	/** The amount of memory (in GB) assigned to the Spark driver process. Affects the driver's ability to handle job coordination and metadata. */
	driverMemory?: number | null;
	/** The number of CPU cores allocated to the Spark driver. Controls how much parallel processing the driver can handle. */
	driverCores?: number | null;
	/** The amount of memory (in GB) assigned to each Spark executor process. Impacts how much data can be processed in memory per executor. */
	executorMemory?: number | null;
	/** The number of CPU cores allocated to each Spark executor. Determines how many tasks each executor can run in parallel. */
	executorCores?: MicrosoftFabricJsonValue | null;
	/** The total number of executors requested for the Spark job. Controls the parallelism and scalability of the job. */
	numExecutors?: number | null;
	/** Flag indicating whether dynamic allocation is enabled for the Spark job. */
	isDynamicAllocationEnabled?: boolean | null;
	/** Sets the maximum number of executors that Spark's dynamic allocation can scale up to during job execution. */
	dynamicAllocationMaxExecutors?: number | null;
};

/** The item type. Values are: `Lakehouse`, `SparkJobDefinition`, `Notebook`. Additional `LivySessionItemType` types may be added over time. Lakehouse: Item is a lakehouse item; SparkJobDefinition: Item is a spark job definition item; Notebook: Item is a notebook item. */
export type MicrosoftFabricLivySessionItemType = string;

/** Type of the job. Values are: `Unknown`, `SparkSession`, `SparkBatch`, `JupyterSession`. Additional `LivySessionJobType` types may be added over time. Unknown: Job type is unknown; SparkSession: Job type is from a spark session; SparkBatch: Job type is from a spark batch; JupyterSession: Job type is from jupyter session. */
export type MicrosoftFabricLivySessionJobType = string;

/** Origin of the job. Values are: `SubmittedJob`, `PendingJob`. Additional `LivySessionOrigin` types may be added over time. SubmittedJob: Job is coming from submitted data source; PendingJob: Job is coming from pending data source. */
export type MicrosoftFabricLivySessionOrigin = string;

/** Current state of the job. Values are: `NotStarted`, `InProgress`, `Cancelled`, `Succeeded`, `Stopped`, `Failed`, `Unknown`. Additional `LivySessionState` types may be added over time. InProgress: Job is in running or is cancelling state; Cancelled: Job got cancelled; NotStarted: Job is queued, is starting or in library packaging state; Succeeded: Job has stopped or is in success state; Failed: ... */
export type MicrosoftFabricLivySessionState = string;

/** A paginated list of livy sessions. */
export type MicrosoftFabricLivySessions = MicrosoftFabricPaginatedResponse & {
	/** A list of livy sessions. */
	value?: Array<MicrosoftFabricLivySession> | null;
};

/** The load balancing setting of the gateway cluster. Additional load balancing settings may be added over time. Failover: Requests will be sent to the first available gateway cluster member; DistributeEvenly: Requests will be distributed evenly among all enabled gateway cluster members. */
export type MicrosoftFabricLoadBalancingSetting = string;

/** Whether and why the caller's preference is locked. Additional policy-driven lock reasons may be added over time. Unlocked: The caller can change the preference; LockedByPolicy: The preference is locked by policy. */
export type MicrosoftFabricLockState = string;

/** Logical ID response. */
export type MicrosoftFabricLogicalIdResponse = {
	/** The logical ID of the item. */
	logicalId?: string | null;
};

/** A machine learning experiment object. */
export type MicrosoftFabricMLExperiment = MicrosoftFabricCommonItem & {
	/** The machine learning experiment properties. */
	properties?: MicrosoftFabricMLExperimentProperties | null;
};

/** The machine learning experiment properties. */
export type MicrosoftFabricMLExperimentProperties = {
	/** The internal machine learning flow experiment ID. */
	mlFlowExperimentId?: string | null;
};

/** A list of machine learning experiments. */
export type MicrosoftFabricMLExperiments = MicrosoftFabricPaginatedResponse & {
	/** A list of machine learning experiments. */
	value?: Array<MicrosoftFabricMLExperiment> | null;
};

/** A machine learning model object. */
export type MicrosoftFabricMLModel = MicrosoftFabricCommonItem;

/** Machine learning model data schema. */
export type MicrosoftFabricMLModelDataSchema = {
	/** The type of the signature. */
	type?: string | null;
	/** The name of the signature. */
	name?: string | null;
	/** The boolean value to indicate if the signature is required or no. True - Required, False - Not Required. */
	required?: boolean | null;
};

/** A machine learning model endpoint object. */
export type MicrosoftFabricMLModelEndpoint = {
	defaultVersionAssignmentBehavior?: MicrosoftFabricEndpointDefaultVersionConfigurationPolicy | null;
	/** Default machine learning model endpoint version name. */
	defaultVersionName?: string | null;
	defaultVersionInfo?: MicrosoftFabricMLModelEndpointVersionInfo | null;
};

/** Machine Learning Model Endpoint version information. */
export type MicrosoftFabricMLModelEndpointVersionInfo = {
	/** The machine learning model version name */
	versionName?: string | null;
	status?: MicrosoftFabricMLModelEndpointVersionStatus | null;
	/** The input signature for this version of the machine learning model. */
	inputSignature?: Array<MicrosoftFabricMLModelDataSchema> | null;
	/** The output signature for this version of the machine learning model. */
	outputSignature?: Array<MicrosoftFabricMLModelDataSchema> | null;
	scaleRule?: MicrosoftFabricScaleRule | null;
	/** Activation Failure details. */
	failureDetails?: MicrosoftFabricErrorResponseDetails | null;
};

/** The status of a given machine learning model endpoint version. Additional ModelEndpointVersionStatus types may be added over time. Deactivated: All resources are deactivated; Activating: Machine learning model endpoint activation is under progress; Deactivating: Machine learning model endpoint deactivation is in progress; Active: Machine learning model endpoint is available to serve score reque... */
export type MicrosoftFabricMLModelEndpointVersionStatus = string;

/** All MLModel Versions Endpoints info. */
export type MicrosoftFabricMLModelEndpointVersions =
	MicrosoftFabricPaginatedResponse & {
		/** The information about all versions available as endpoint for this MLModel. */
		value?: Array<MicrosoftFabricMLModelEndpointVersionInfo> | null;
	};

/** A list of machine learning models. */
export type MicrosoftFabricMLModels = MicrosoftFabricPaginatedResponse & {
	/** A list of machine learning models. */
	value?: Array<MicrosoftFabricMLModel> | null;
};

/** Identifiers for a referenced Microsoft 365 mail message. */
export type MicrosoftFabricMailIdentifiers = {
	/** The opaque, case-sensitive Microsoft Graph message ID. */
	itemId?: string | null;
};

/** A Microsoft 365 mail message. */
export type MicrosoftFabricMailReference = MicrosoftFabricContextReference & {
	itemType?: string | null;
} & {
	/** The identifiers for the Microsoft 365 mail message. */
	identifiers?: MicrosoftFabricMailIdentifiers | null;
};

/** Represents a manage fields cast operation. */
export type MicrosoftFabricManageFieldsCastOperation =
	MicrosoftFabricManageFieldsOperation & {
		type?: string | null;
	} & {
		/** The properties for a manage fields cast operation. */
		properties?: MicrosoftFabricCastProperties | null;
	};

/** Represents a manage fields function call operation. */
export type MicrosoftFabricManageFieldsFunctionCallOperation =
	MicrosoftFabricManageFieldsOperation & {
		type?: string | null;
	} & {
		/** The properties for a manage fields function call operation. */
		properties?: MicrosoftFabricFunctionCallProperties | null;
	};

/** Represents an operation on a column. */
export type MicrosoftFabricManageFieldsOperation = {
	/** The operation type. FunctionCall: Function call operation; Cast: Cast operation; Rename: Rename operation. */
	type?: string | null;
	/** The alias of the operation. */
	alias?: string | null;
};

/** Represents an operation on a column. */
export type MicrosoftFabricManageFieldsOperationVariants =
	| MicrosoftFabricManageFieldsFunctionCallOperation
	| MicrosoftFabricManageFieldsCastOperation
	| MicrosoftFabricManageFieldsRenameOperation;

/** ManageFields operator. */
export type MicrosoftFabricManageFieldsOperator =
	MicrosoftFabricEventstreamOperator & {
		type?: string | null;
	} & {
		/** ManageFields operator properties. */
		properties?: MicrosoftFabricManageFieldsOperatorProperties | null;
	};

/** ManageFields operator properties. */
export type MicrosoftFabricManageFieldsOperatorProperties = {
	/** A list of the columns to manage. */
	columns?: Array<MicrosoftFabricManageFieldsOperationVariants> | null;
};

/** Represents a manage fields rename operation. */
export type MicrosoftFabricManageFieldsRenameOperation =
	MicrosoftFabricManageFieldsOperation & {
		type?: string | null;
	} & {
		/** The properties for a manage fields rename operation. */
		properties?: MicrosoftFabricRenameProperties | null;
	};

/** Managed private endpoint. */
export type MicrosoftFabricManagedPrivateEndpoint = {
	/** Managed private endpoint Id. */
	id?: string | null;
	/** The private endpoint name. */
	name?: string | null;
	/** Resource Id of data source for which private endpoint is created */
	targetPrivateLinkResourceId?: string | null;
	/** Sub-resource pointing to Private-link resoure. */
	targetSubresourceType?: string | null;
	/** Provisioning state of endpoint. */
	provisioningState?: MicrosoftFabricProvisioningState | null;
	/** Endpoint connection state of provisioned endpoints. */
	connectionState?: MicrosoftFabricPrivateEndpointConnectionState | null;
};

export type MicrosoftFabricManagedPrivateEndpoints =
	MicrosoftFabricPaginatedResponse & {
		/** A list of managed private endpoints. */
		value?: Array<MicrosoftFabricManagedPrivateEndpoint> | null;
	};

/** A Map object. */
export type MicrosoftFabricMap = MicrosoftFabricCommonItem;

/** Map public definition response. */
export type MicrosoftFabricMapDefinitionResponse = {
	definition?: MicrosoftFabricMapPublicDefinition | null;
};

/** Map public definition object. Refer to this article for more details on the structure of the Map definition. */
export type MicrosoftFabricMapPublicDefinition = {
	/** The format of the map definition. Additional `format` types may be added over time. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricMapPublicDefinitionPart> | null;
};

/** Map definition part object. */
export type MicrosoftFabricMapPublicDefinitionPart = {
	/** The Map public definition part path. */
	path?: string | null;
	/** The Map public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of Public Facing Collection Names. */
export type MicrosoftFabricMaps = MicrosoftFabricPaginatedResponse & {
	/** A list of Public Facing Collection Names. */
	value?: Array<MicrosoftFabricMap> | null;
};

/** A materialized lake views execution definition object. */
export type MicrosoftFabricMaterializedLakeViewExecutionDefinition = {
	/** The materialized lake views execution definition ID. */
	id?: string | null;
	/** The materialized lake views execution definition display name. */
	displayName?: string | null;
	/** A short description of the materialized lake views execution definition. */
	description?: string | null;
	/** The materialized lake views execution definition settings. */
	settings?: MicrosoftFabricMaterializedLakeViewExecutionDefinitionSettingsResponse | null;
	/** The current lakehouse execution context for the materialized lake views execution definition. */
	currentLakehouseExecutionContext?: MicrosoftFabricCurrentLakehouseExecutionContextVariants | null;
	/** The extended lineage execution context for the materialized lake views execution definition. */
	extendedLineageExecutionContext?: MicrosoftFabricExtendedLineageExecutionContextResponseVariants | null;
};

/** The materialized lake views execution definition settings. */
export type MicrosoftFabricMaterializedLakeViewExecutionDefinitionSettingsRequest =
	{
		/** The Spark environment reference to be used with the materialized lake views execution definition. */
		environment?: MicrosoftFabricItemReferenceById | null;
		/** The refresh mode setting to be used with the materialized lake views execution definition. Defaults to `Optimal` if not specified. */
		refreshMode?: MicrosoftFabricRefreshMode | null;
	};

/** The materialized lake views execution definition settings (response). */
export type MicrosoftFabricMaterializedLakeViewExecutionDefinitionSettingsResponse =
	{
		/** The Spark environment reference to be used with the materialized lake views execution definition. */
		environment?: MicrosoftFabricItemReferenceVariants | null;
		/** The refresh mode setting to be used with the materialized lake views execution definition. Defaults to `Optimal` if not specified. */
		refreshMode?: MicrosoftFabricRefreshMode | null;
	};

/** A list of materialized lake view execution definitions. */
export type MicrosoftFabricMaterializedLakeViewExecutionDefinitions =
	MicrosoftFabricPaginatedResponse & {
		/** A list of materialized lake view execution definitions. */
		value?: Array<MicrosoftFabricMaterializedLakeViewExecutionDefinition> | null;
	};

/** Identifiers for a referenced Microsoft 365 calendar event. */
export type MicrosoftFabricMeetingIdentifiers = {
	/** The organizer's email address without a display name. */
	organizerAddress?: string | null;
	/** The iCalendar UID, which survives across mailboxes and series edits. */
	iCalUId?: string | null;
	/** Whether the meeting is recurring. When supplied, the value is stored and returned exactly as supplied. */
	isSeries?: boolean | null;
};

/** A Microsoft 365 calendar event. */
export type MicrosoftFabricMeetingReference =
	MicrosoftFabricContextReference & {
		itemType?: string | null;
	} & {
		/** The identifiers for the Microsoft 365 calendar event. */
		identifiers?: MicrosoftFabricMeetingIdentifiers | null;
	};

/** The members object which contains the members of the role as arrays of different member types. */
export type MicrosoftFabricMembers = {
	/** A list of members who have a certain permission set in Microsoft Fabric. All members with that permission set are added as members of this Data Access Role. */
	fabricItemMembers?: Array<MicrosoftFabricFabricItemMember> | null;
	/** The list of Microsoft Entra ID members. */
	microsoftEntraMembers?: Array<MicrosoftFabricMicrosoftEntraMember> | null;
};

/** A summary of a completed metadata sync migration attempt. */
export type MicrosoftFabricMetadataSyncMigrationAttempt = {
	/** The synchronization architecture version from which the attempt migrated. */
	sourceSyncArchitectureVersion?: MicrosoftFabricSyncArchitectureVersion | null;
	/** The synchronization architecture version to which the attempt migrated. */
	targetSyncArchitectureVersion?: MicrosoftFabricSyncArchitectureVersion | null;
	/** The overall outcome of the migration attempt. */
	itemMigrationStatus?: MicrosoftFabricItemMigrationStatus | null;
	/** The date and time when the migration attempt completed in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	completedDateTime?: string | null;
};

/** An issue that prevents a table from migrating. */
export type MicrosoftFabricMetadataSyncMigrationBlocker = {
	/** The schema name of the affected table. */
	schema?: string | null;
	/** The name of the affected table. */
	tableName?: string | null;
	/** The corrective action the caller can take to unblock the table. */
	correctiveAction?: string | null;
};

/** The result of a metadata sync migration preflight assessment. */
export type MicrosoftFabricMetadataSyncMigrationPreflightResult = {
	/** The number of tables evaluated. */
	evaluatedTableCount?: number | null;
	/** The number of tables eligible to migrate. */
	eligibleTableCount?: number | null;
	/** The blocking issues found during the assessment. */
	blockers?: Array<MicrosoftFabricMetadataSyncMigrationBlocker> | null;
};

/** The result of a completed metadata sync migration. */
export type MicrosoftFabricMetadataSyncMigrationResult = {
	/** The synchronization architecture version of the endpoint after the migration. */
	syncArchitectureVersion?: MicrosoftFabricSyncArchitectureVersion | null;
	/** The overall outcome of the migration. */
	itemMigrationStatus?: MicrosoftFabricItemMigrationStatus | null;
	/** The migration status of every table on the endpoint. */
	tableStatuses?: Array<MicrosoftFabricMetadataSyncTableMigrationStatus> | null;
};

/** The metadata sync migration status of a SQL analytics endpoint. */
export type MicrosoftFabricMetadataSyncMigrationStatus = {
	/** The current synchronization architecture version of the endpoint. While a migration is in progress, this property remains at the source version and changes to the target version only when the migration reaches a terminal state. */
	syncArchitectureVersion?: MicrosoftFabricSyncArchitectureVersion | null;
	/** The direction in which the endpoint is currently migrating. This property is omitted when no migration is in progress. */
	itemMigrationDirection?: MicrosoftFabricItemMigrationDirection | null;
	/** The tables that failed in the most recent completed migration attempt. */
	tableFailures?: Array<MicrosoftFabricMetadataSyncTableFailure> | null;
	/** A summary of the most recent completed migration attempt. This property is omitted when no migration has been attempted. */
	lastMigrationAttempt?: MicrosoftFabricMetadataSyncMigrationAttempt | null;
};

/** A table that failed in a completed metadata sync migration attempt. */
export type MicrosoftFabricMetadataSyncTableFailure = {
	/** The schema name of the failed table. */
	schema?: string | null;
	/** The unqualified name of the failed table. */
	tableName?: string | null;
	/** The error that caused the table migration to fail. */
	error?: MicrosoftFabricErrorResponseDetails | null;
};

/** The metadata sync migration status of a table. */
export type MicrosoftFabricMetadataSyncTableMigrationStatus = {
	/** The schema name of the table. */
	schema?: string | null;
	/** The unqualified name of the table. */
	tableName?: string | null;
	/** The synchronization architecture version that the table is currently using. */
	syncArchitectureVersion?: MicrosoftFabricSyncArchitectureVersion | null;
	/** This property is omitted if the table has never synchronized successfully. The date and time when the table last synchronized successfully in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	lastSuccessfulSyncDateTime?: string | null;
	/** The error details for a stalled or failed table. This property is omitted when the table has no error. */
	error?: MicrosoftFabricErrorResponseDetails | null;
};

/** Microsoft Entra ID member assigned to the role. */
export type MicrosoftFabricMicrosoftEntraMember = {
	/** The tenant id. */
	tenantId?: string | null;
	/** The object id. */
	objectId?: string | null;
};

/** A reference to content uploaded to a Microsoft IQ Playbook. */
export type MicrosoftFabricMicrosoftIqSkillUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The Fabric API URL of the Playbook content. */
	url?: string | null;
};

/** Status of mirroring. Additional status may be added over time. Mirrored: Indicates that the entire catalog has been successfully mirrored, ensuring that all schemas and tables from the source are fully synchronized with the MirroredAzureDatabricksCatalog item; NotMirrored: Indicates that the catalog has not been mirrored yet. No schemas or tables are synchronized by default unless explicitly co... */
export type MicrosoftFabricMirrorStatus = string;

/** A MirroredAzureDatabricksCatalog item. */
export type MicrosoftFabricMirroredAzureDatabricksCatalog =
	MicrosoftFabricCommonItem & {
		/** The MirroredAzureDatabricksCatalog properties. */
		properties?: MicrosoftFabricMirroredAzureDatabricksCatalogProperties | null;
	};

/** MirroredAzureDatabricksCatalog create item payload. */
export type MicrosoftFabricMirroredAzureDatabricksCatalogCreationPayload = {
	/** Azure databricks catalog name. */
	catalogName?: string | null;
	/** The Azure databricks workspace connection id. */
	databricksWorkspaceConnectionId?: string | null;
	/** Mirroring mode. */
	mirroringMode?: MicrosoftFabricMirroringModes | null;
	/** The storage connection id. */
	storageConnectionId?: string | null;
};

/** API for mirroredAzureDatabricksCatalog public definition response. */
export type MicrosoftFabricMirroredAzureDatabricksCatalogDefinitionResponse = {
	definition?: MicrosoftFabricMirroredAzureDatabricksCatalogPublicDefinition | null;
};

/** The error information. */
export type MicrosoftFabricMirroredAzureDatabricksCatalogErrorInfo = {
	/** The error code. */
	errorCode?: string | null;
	/** The error message. */
	errorMessage?: string | null;
	/** The error details. */
	errorDetails?: string | null;
};

/** The MirroredAzureDatabricksCatalog properties. */
export type MicrosoftFabricMirroredAzureDatabricksCatalogProperties = {
	/** Azure databricks catalog name. */
	catalogName?: string | null;
	/** The Azure databricks workspace connection id. */
	databricksWorkspaceConnectionId?: string | null;
	/** OneLake path to the MirroredAzureDatabricksCatalog tables directory. */
	oneLakeTablesPath?: string | null;
	/** An object containing the properties of the SQL endpoint. */
	sqlEndpointProperties?: MicrosoftFabricMirroredAzureDatabricksCatalogSqlEndpointProperties | null;
	/** Auto sync the catalog. Additional `autoSync` types may be added over time. */
	autoSync?: MicrosoftFabricAutoSync | null;
	/** Mirroring mode. Additional mirroringMode may be added over time. */
	mirroringMode?: MicrosoftFabricMirroringModes | null;
	/** The MirroredAzureDatabricksCatalog sync status. */
	syncDetails?: MicrosoftFabricSyncDetails | null;
	/** The MirroredAzureDatabricksCatalog sync status. */
	mirrorStatus?: MicrosoftFabricMirrorStatus | null;
	/** The storage connection id. */
	storageConnectionId?: string | null;
};

/** MirroredAzureDatabricksCatalog public definition object. Refer to this article for more details on the structure of the MirroredAzureDatabricksCatalog definition. */
export type MicrosoftFabricMirroredAzureDatabricksCatalogPublicDefinition = {
	/** The format of the mirrored Azure Databricks catalog definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricMirroredAzureDatabricksCatalogPublicDefinitionPart> | null;
};

/** MirroredAzureDatabricksCatalog definition part object. */
export type MicrosoftFabricMirroredAzureDatabricksCatalogPublicDefinitionPart =
	{
		/** The MirroredAzureDatabricksCatalog part path. */
		path?: string | null;
		/** The MirroredAzureDatabricksCatalog part payload. */
		payload?: string | null;
		/** The payload type. */
		payloadType?: MicrosoftFabricPayloadType | null;
	};

/** An object containing the properties of the SQL endpoint. */
export type MicrosoftFabricMirroredAzureDatabricksCatalogSqlEndpointProperties =
	{
		/** SQL endpoint ID. */
		id?: string | null;
		/** SQL endpoint connection string. */
		connectionString?: string | null;
	};

/** The type of the table. Additional TableType types may be added over time. MANAGED: Managed Table; EXTERNAL: External Table. */
export type MicrosoftFabricMirroredAzureDatabricksCatalogTableType = string;

/** MirroredAzureDatabricksCatalog update item payload. */
export type MicrosoftFabricMirroredAzureDatabricksCatalogUpdatePayload = {
	/** Auto sync the catalog. */
	autoSync?: MicrosoftFabricAutoSync | null;
	/** Mirroring mode. */
	mirroringMode?: MicrosoftFabricMirroringModes | null;
	/** The storage connection id. */
	storageConnectionId?: string | null;
};

/** A list of MirroredAzureDatabricksCatalogs. */
export type MicrosoftFabricMirroredAzureDatabricksCatalogs =
	MicrosoftFabricPaginatedResponse & {
		/** A list of MirroredAzureDatabricksCatalogs. */
		value?: Array<MicrosoftFabricMirroredAzureDatabricksCatalog> | null;
	};

/** A mirrored catalog item. */
export type MicrosoftFabricMirroredCatalog = MicrosoftFabricCommonItem & {
	/** The mirrored catalog properties. */
	properties?: MicrosoftFabricMirroredCatalogProperties | null;
};

/** Mirrored catalog public definition object. Refer to Mirrored Catalog definition article for more details. */
export type MicrosoftFabricMirroredCatalogDefinition = {
	/** The format of the mirrored catalog definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricMirroredCatalogDefinitionPart> | null;
};

/** Mirrored catalog definition part object. */
export type MicrosoftFabricMirroredCatalogDefinitionPart = {
	/** The mirrored catalog definition part path. */
	path?: string | null;
	/** The mirrored catalog definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Mirrored catalog public definition response. */
export type MicrosoftFabricMirroredCatalogDefinitionResponse = {
	definition?: MicrosoftFabricMirroredCatalogDefinition | null;
};

/** The mirrored catalog properties. */
export type MicrosoftFabricMirroredCatalogProperties = {
	/** The source type for the underlying connection. */
	sourceType?: string | null;
	/** The connection ID used for the mirrored catalog. */
	connectionId?: string | null;
	/** The namespace hierarchy path that scopes the mirroring. Must be a `Selectable` scope as returned by the List Scopes API. */
	scope?: Array<string> | null;
	/** OneLake path to the mirrored catalog tables directory. */
	oneLakeTablesPath?: string | null;
	/** An object containing the properties of the SQL endpoint. */
	sqlEndpointProperties?: MicrosoftFabricMirroredCatalogSqlEndpointProperties | null;
};

/** An object containing the properties of the SQL endpoint. */
export type MicrosoftFabricMirroredCatalogSqlEndpointProperties = {
	/** SQL endpoint ID. */
	id?: string | null;
	/** SQL endpoint connection string. */
	connectionString?: string | null;
	/** SQL endpoint provisioning status. Additional statuses may be added over time. NotStarted: The SQL endpoint provisioning is not started yet; InProgress: The SQL endpoint provisioning is currently in progress; Success: The SQL endpoint has been successfully provisioned; Failed: The SQL endpoint provisioning has failed. */
	provisioningStatus?: string | null;
};

/** A list of mirrored catalogs. */
export type MicrosoftFabricMirroredCatalogs =
	MicrosoftFabricPaginatedResponse & {
		/** A list of mirrored catalogs. */
		value?: Array<MicrosoftFabricMirroredCatalog> | null;
	};

/** A mirrored database item. */
export type MicrosoftFabricMirroredDatabase = MicrosoftFabricCommonItem & {
	/** The mirrored database properties. */
	properties?: MicrosoftFabricMirroredDatabaseProperties | null;
};

/** Mirrored Database Change Feed source properties. */
export type MicrosoftFabricMirroredDatabaseChangeFeedSourceProperties = {
	/** The workspace identifier. */
	workspaceId?: string | null;
	/** The item identifier. */
	itemId?: string | null;
	/** The list of table names. Currently, only `["*"]` (all tables) is supported. Specific table selection will be supported in a future release. */
	tableNames?: Array<string> | null;
};

/** Represents a Mirrored Database Change Feed source response. */
export type MicrosoftFabricMirroredDatabaseChangeFeedSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Mirrored Database Change Feed source. */
		properties?: MicrosoftFabricMirroredDatabaseChangeFeedSourceProperties | null;
	};

/** Mirrored database public definition object. Refer to this article for more details on the structure of the Mirrored database definition. */
export type MicrosoftFabricMirroredDatabaseDefinition = {
	/** The format of the mirrored database definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricMirroredDatabaseDefinitionPart> | null;
};

/** Mirrored database definition part object. */
export type MicrosoftFabricMirroredDatabaseDefinitionPart = {
	/** The mirrored database part path. */
	path?: string | null;
	/** The mirrored database part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Mirrored database public definition response. */
export type MicrosoftFabricMirroredDatabaseDefinitionResponse = {
	definition?: MicrosoftFabricMirroredDatabaseDefinition | null;
};

/** Response of getting mirroring status. */
export type MicrosoftFabricMirroredDatabaseMirroringStatusResponse = {
	/** The status of mirroring */
	status?: MicrosoftFabricMirroringStatus | null;
	/** Error is set if error happens in mirroring */
	error?: MicrosoftFabricErrorResponse | null;
};

/** The mirrored database properties. */
export type MicrosoftFabricMirroredDatabaseProperties = {
	/** OneLake path to the mirrored database tables directory. */
	oneLakeTablesPath?: string | null;
	/** An object containing the properties of the SQL endpoint. */
	sqlEndpointProperties?: MicrosoftFabricSqlEndpointProperties | null;
	/** Default schema of the mirrored database. This property is returned only for mirrored database that enables default schema in definition. */
	defaultSchema?: string | null;
};

/** The table mirroring status type. Additional `TableMirroringStatus` types may be added over time. Initialized: Mirroing of the table is initialized; Snapshotting: The table is snapshotting; Replicating: The table is replicating; Reseeding: The table is reseeding; Stopped: Mirroring of the table is stopped; Failed: Mirroing of the table failed with error. */
export type MicrosoftFabricMirroredDatabaseTableMirroringStatus = string;

/** A paginated list of table mirroring statuses. */
export type MicrosoftFabricMirroredDatabaseTablesMirroringStatusResponse =
	MicrosoftFabricPaginatedResponse & {
		/** A list of table mirroring statuses. */
		data?: Array<MicrosoftFabricTableMirroringStatusResponse> | null;
	};

/** A list of mirrored databases. */
export type MicrosoftFabricMirroredDatabases =
	MicrosoftFabricPaginatedResponse & {
		/** A list of mirrored databases. */
		value?: Array<MicrosoftFabricMirroredDatabase> | null;
	};

/** A mirrored warehouse object. */
export type MicrosoftFabricMirroredWarehouse = MicrosoftFabricCommonItem;

/** A list of mirrored warehouses. */
export type MicrosoftFabricMirroredWarehouses =
	MicrosoftFabricPaginatedResponse & {
		/** A list of mirrored warehouses. */
		value?: Array<MicrosoftFabricMirroredWarehouse> | null;
	};

/** Mode for mirroring. Additional mirroringMode may be added over time. Full: Mirror everything inside a catalog except specifically excluded schemas and tables. Everything is synced by default if no exclusion is provided; Partial: Only selected schemas and tables are mirrored. Nothing is synced by default. */
export type MicrosoftFabricMirroringModes = string;

/** The mirroring status type. Additional `MirroringStatus` types may be added over time. Initializing: The associated SQL endpoint provisioning is in progress; Initialized: The associated SQL endpoint provisioning is succeeded and the mirrored database is ready for start; Starting: The mirroring instance for the mirrored database is starting; Running: The mirroring instance for the mirrored databa... */
export type MicrosoftFabricMirroringStatus = string;

/** Response containing the overall mirroring status of the mirrored catalog. */
export type MicrosoftFabricMirroringStatusResponse = {
	/** Current mirror status. */
	status?: MicrosoftFabricItemMirroringState | null;
	/** Last sync attempt timestamp. Null if no sync has been attempted yet. The timestamp is in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	lastSyncDateTime?: string | null;
	/** Item-level error details. Set when the item status is `Failed`. Null when the item is healthy or running. */
	error?: MicrosoftFabricErrorResponse | null;
};

/** A mission critical actor on a capacity. */
export type MicrosoftFabricMissionCriticalActor = {
	/** The mission critical actor ID. */
	id?: string | null;
	/** The actor that is shielded from surge-protection rejection. */
	actorDetails?: MicrosoftFabricSurgeProtectionActorDetailsVariants | null;
};

/** A list of mission critical actors. */
export type MicrosoftFabricMissionCriticalActors =
	MicrosoftFabricPaginatedResponse & {
		/** A list of mission critical actors. */
		value?: Array<MicrosoftFabricMissionCriticalActor> | null;
	};

/** Response for modifying the default OneLake access tier. */
export type MicrosoftFabricModifyOneLakeWorkspaceDefaultTierResponse = {
	/** The new default access tier for the workspace. */
	defaultTier?: MicrosoftFabricOneLakeAccessTier | null;
};

/** MongoDB CDC source properties. */
export type MicrosoftFabricMongoDBCDCSourceProperties = {
	/** The MongoDB CDC data connection identifier. */
	dataConnectionId?: string | null;
	/** The comma-separated list of regular expressions that match database names to include. */
	includedDatabases?: string | null;
	/** The comma-separated list of regular expressions that match collection names to include. */
	includedCollections?: string | null;
	/** The snapshot mode. Initial: The snapshot mode is Initial; InitialOnly: The snapshot mode is InitialOnly; NoData: The snapshot mode is NoData. */
	snapshotMode?: string | null;
};

/** MongoDB CDC source response. */
export type MicrosoftFabricMongoDBCDCSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the MongoDB CDC source. */
		properties?: MicrosoftFabricMongoDBCDCSourceProperties | null;
	};

/** A Monitoring object. */
export type MicrosoftFabricMonitoring = MicrosoftFabricCommonItem & {
	/** The Monitoring properties. */
	properties?: MicrosoftFabricMonitoringProperties | null;
};

/** The response payload for a Monitoring public definition. */
export type MicrosoftFabricMonitoringDefinitionResponse = {
	definition?: MicrosoftFabricMonitoringPublicDefinition | null;
};

/** A list of Monitoring items. */
export type MicrosoftFabricMonitoringItems =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Monitoring items. */
		value?: Array<MicrosoftFabricMonitoring> | null;
	};

/** The Monitoring properties. */
export type MicrosoftFabricMonitoringProperties = {
	/** The data collection state of the Monitoring item. This property is read-only and is transitioned only through the enable and disable data collection operations. Additional data collection states may be added over time. Enabled: Data collection is active for the Monitoring item; Disabled: Data collection is not active for the Monitoring item. */
	dataCollectionState?: string | null;
};

/** The Monitoring public definition object. Refer to this article for more details on the structure of the Monitoring definition. */
export type MicrosoftFabricMonitoringPublicDefinition = {
	/** The format of the Monitoring definition. Additional `format` types may be added over time. MonitoringV1: The format for Monitoring definitions, designed to support CI/CD scenarios in Fabric. See Monitoring - MonitoringV1 specification for more details. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricMonitoringPublicDefinitionPart> | null;
};

/** The Monitoring definition part object. */
export type MicrosoftFabricMonitoringPublicDefinitionPart = {
	/** The Monitoring public definition part path. */
	path?: string | null;
	/** The Monitoring public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Specifies the day for triggering jobs */
export type MicrosoftFabricMonthlyOccurrence = {
	/** An enumerator that lists the day for triggering jobs. Additional types may be added over time. DayOfMonth: A date; OrdinalWeekday: A day. */
	occurrenceType?: string | null;
};

/** Specifies the day for triggering jobs */
export type MicrosoftFabricMonthlyOccurrenceVariants =
	| MicrosoftFabricDayOfMonth
	| MicrosoftFabricOrdinalWeekday;

export type MicrosoftFabricMonthlyScheduleConfig =
	MicrosoftFabricScheduleConfig & {
		type?: string | null;
	} & {
		/** Specifies the monthly job repeat interval. For example, when set to 1 the job is triggered every month. */
		recurrence?: number | null;
		/** A date for triggering the job. */
		occurrence?: MicrosoftFabricMonthlyOccurrenceVariants | null;
		/** A list of time slots in the hh:mm format. The maximum time slots you can use is 100. */
		times?: Array<string> | null;
	};

/** The storage mount point. */
export type MicrosoftFabricMountPoint = {
	/** The local path that to mount the remote storage to. */
	mountPointPath?: string | null;
	/** Source storage abfss path. */
	source?: string | null;
};

/** A list of MountedDataFactories. */
export type MicrosoftFabricMountedDataFactories =
	MicrosoftFabricPaginatedResponse & {
		/** A list of MountedDataFactories. */
		value?: Array<MicrosoftFabricMountedDataFactory> | null;
	};

/** A MountedDataFactory object. */
export type MicrosoftFabricMountedDataFactory = MicrosoftFabricCommonItem;

/** MountedDataFactory public definition object. Refer to this article for more details on the structure of the MountedDataFactory definition. */
export type MicrosoftFabricMountedDataFactoryDefinition = {
	/** The format of the mounted data factory definition. Supported format: `MountedDataFactoryV1`. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricMountedDataFactoryDefinitionPart> | null;
};

/** MountedDataFactory definition part object. */
export type MicrosoftFabricMountedDataFactoryDefinitionPart = {
	/** The MountedDataFactory public definition part path. */
	path?: string | null;
	/** The MountedDataFactory public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** MountedDataFactory public definition response. */
export type MicrosoftFabricMountedDataFactoryDefinitionResponse = {
	definition?: MicrosoftFabricMountedDataFactoryDefinition | null;
};

export type MicrosoftFabricMovedItems = {
	/** A list of items. */
	value?: Array<MicrosoftFabricCommonItem> | null;
};

/** MQTT source properties. */
export type MicrosoftFabricMqttSourceProperties = {
	/** The MQTT data connection identifier. */
	dataConnectionId?: string | null;
	/** The MQTT server version. V3: The MQTT server version is V3; V5: The MQTT server version is V5. */
	serverVersion?: string | null;
	/** The MQTT topic. */
	topic?: string | null;
	/** The TLS settings for the MQTT connection. */
	tlsSettings?: MicrosoftFabricTLSSettings | null;
};

/** MQTT source response. */
export type MicrosoftFabricMqttSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the MQTT source. */
		properties?: MicrosoftFabricMqttSourceProperties | null;
	};

/** MySQL CDC source properties. */
export type MicrosoftFabricMySQLCDCSourceProperties =
	MicrosoftFabricBaseSQLCDCSourceProperties & {
		/** The server identifier for the CDC connector. */
		serverId?: number | null;
		/** The port number. Default is 3306. */
		port?: number | null;
		/** Specifies the locking strategy used when taking the initial snapshot (for example, minimal locks vs extended locking for stronger consistency). Minimal: The snapshot locking mode is Minimal; Extended: The snapshot locking mode is Extended; None: The snapshot locking mode is None. */
		snapshotLockingMode?: string | null;
		/** Indicates whether schema history stores data definition language statements only for captured tables. */
		storeOnlyCapturedTablesDdl?: boolean | null;
	};

/** MySQL CDC source response. */
export type MicrosoftFabricMySQLCDCSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the MySQL CDC source. */
		properties?: MicrosoftFabricMySQLCDCSourceProperties | null;
	};

/** A name-value pair. */
export type MicrosoftFabricNameValuePair = {
	/** The name. */
	name?: string | null;
	/** The value. */
	value?: string | null;
};

/** A list of network communication policy settings for workspaces in the tenant. */
export type MicrosoftFabricNetworkCommunicationPolicies =
	MicrosoftFabricPaginatedResponse & {
		/** A list of network communication policy settings for workspaces in the tenant. */
		value?: Array<MicrosoftFabricNetworkCommunicationPolicyDetails> | null;
	};

/** Represents the details of network communication policy settings for each workspace. */
export type MicrosoftFabricNetworkCommunicationPolicyDetails = {
	/** The workspace ID. */
	workspaceId?: string | null;
	/** The display name of the workspace. */
	workspaceName?: string | null;
	/** The workspace type. */
	workspaceType?: MicrosoftFabricWorkspaceType | null;
	/** Defines the inbound access protection settings. */
	inbound?: MicrosoftFabricNetworkCommunicationPolicyInboundDetails | null;
	/** Defines the outbound access protection settings. */
	outbound?: MicrosoftFabricNetworkCommunicationPolicyOutboundDetails | null;
};

/** Represents the inbound network communication policy settings for a workspace. */
export type MicrosoftFabricNetworkCommunicationPolicyInboundDetails = {
	/** The policy for all inbound communications to a workspace. */
	publicAccessRules?: MicrosoftFabricNetworkRules | null;
	/** The IP firewall rules configured for the workspace's inbound access protection. */
	firewall?: MicrosoftFabricFirewallRules | null;
};

/** Represents the outbound network communication policy settings for a workspace. */
export type MicrosoftFabricNetworkCommunicationPolicyOutboundDetails = {
	/** The policy for all outbound communications from a workspace. */
	publicAccessRules?: MicrosoftFabricNetworkRules | null;
	/** Represents the complete set of outbound access protection cloud connection rules configured for a workspace as part of its networking communication policy. This object defines the connection rules that govern which external endpoints and workspaces are permitted or denied for outbound communication. */
	connections?: MicrosoftFabricWorkspaceOutboundConnections | null;
	/** Represents the complete set of gateway outbound access protection rules configured for a workspace as part of its networking communication policy. This object defines the gateway rules that govern outbound communication. */
	gateways?: MicrosoftFabricWorkspaceOutboundGateways | null;
	/** Represents the Git outbound policy for the workspace as part of its networking communication policy. */
	git?: MicrosoftFabricNetworkRules | null;
	/** The managed private endpoints configured for the workspace's outbound access protection. */
	managedPrivateEndpoints?: Array<MicrosoftFabricManagedPrivateEndpoint> | null;
};

/** The policy defining access to/from a workspace to/from public networks. */
export type MicrosoftFabricNetworkRules = {
	/** The default policy for workspace access from public networks. **If omitted from a PUT request body, this field defaults to `Allow`, which may unintentionally open network access. Always explicitly specify this field in every PUT request body.** */
	defaultAction?: MicrosoftFabricDefaultAction | null;
};

/** An expiration policy where the block does not expire automatically. */
export type MicrosoftFabricNeverExpireBlockedActorExpirationPolicy =
	MicrosoftFabricBlockedActorExpirationPolicy & {
		policyType?: string | null;
	};

/** Create a SQL database item creation payload with supported settings */
export type MicrosoftFabricNewSQLDatabaseCreationPayload =
	MicrosoftFabricSQLDatabaseCreationPayload & {
		creationMode?: string | null;
	} & {
		/** Set the backup retention period in days. The minimum is 1 days. The maximum is 35 days. */
		backupRetentionDays?: number | null;
		/** Set the collation of the SQL database. */
		collation?: string | null;
	};

/** Response for the NLToKQL request. */
export type MicrosoftFabricNlToKqlResponse = {
	/** the generated KQL query. */
	kqlQuery?: string | null;
	/** Error message if the KQL query generation failed. */
	error?: string | null;
};

/** Node family. Additional `NodeFamily` types may be added over time. MemoryOptimized: Memory optimized. */
export type MicrosoftFabricNodeFamily = string;

/** Represents a reference to a node using its unique name. */
export type MicrosoftFabricNodeReference = {
	/** The unique name of the node. */
	name?: string | null;
};

/** Node size. Additional `NodeSize` types may be added over time. Small: Small node size; Large: Large node size. */
export type MicrosoftFabricNodeSize = string;

/** A graph node type. */
export type MicrosoftFabricNodeType = {
	/** The node type alias. */
	alias?: string | null;
	/** The node type labels. */
	labels?: Array<string> | null;
	/** A list of node type properties. */
	properties?: Array<MicrosoftFabricProperty> | null;
	/** A list of node type primary key properties. */
	primaryKeyProperties?: Array<string> | null;
};

/** A reference to a node type. */
export type MicrosoftFabricNodeTypeReference = {
	/** The node type alias. */
	alias?: string | null;
};

/** Not configured Git credentials. */
export type MicrosoftFabricNoneGitCredentialsResponse =
	MicrosoftFabricGitCredentialsConfigurationResponse & {
		source?: string | null;
	};

/** Predicate that matches when none of the provided values match. */
export type MicrosoftFabricNoneOfPredicate = MicrosoftFabricPredicate & {
	operator?: string | null;
} & {
	/** List of values to compare against the targeted property. */
	values?: Array<string> | null;
};

/** A notebook object. */
export type MicrosoftFabricNotebook = MicrosoftFabricCommonItem;

/** Notebook public definition object. Refer to this article for more details on the structure of the Notebook definition. */
export type MicrosoftFabricNotebookDefinition = {
	/** The format of the Notebook definition. Supported format: `ipynb` and `fabricGitSource`. If no format is provided, `fabricGitSource` is used. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricNotebookDefinitionPart> | null;
};

/** Notebook definition part object. */
export type MicrosoftFabricNotebookDefinitionPart = {
	/** The notebook part path. Supported notebook content extensions: `.ipynb` for `ipynb` format; `.py`, `.scala`, `.r`, `.sql` for `fabricGitSource` format. */
	path?: string | null;
	/** The notebook part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Notebook public definition response. */
export type MicrosoftFabricNotebookDefinitionResponse = {
	definition?: MicrosoftFabricNotebookDefinition | null;
};

/** Notebook destination properties. */
export type MicrosoftFabricNotebookDestinationProperties = {
	/** The Notebook workspace identifier. */
	workspaceId?: string | null;
	/** The Notebook item identifier. */
	itemId?: string | null;
};

/** Represents a Notebook destination response. */
export type MicrosoftFabricNotebookDestinationResponse =
	MicrosoftFabricDestinationResponse & {
		type?: string | null;
	} & {
		/** The properties of the Notebook destination. */
		properties?: MicrosoftFabricNotebookDestinationProperties | null;
	};

/** An object representing notebook job instance. */
export type MicrosoftFabricNotebookJobInstance =
	MicrosoftFabricItemJobInstance & {
		/** Notebook job instance properties. */
		properties?: MicrosoftFabricNotebookJobInstancePropertiesVariants | null;
	};

/** Notebook job instance properties. */
export type MicrosoftFabricNotebookJobInstanceProperties = {
	/** User defined exit value in notebook. Refer to this article for more details on how to set the notebook exit value. */
	exitValue?: string | null;
	/** The execution engine for the job instance. */
	compute?: MicrosoftFabricComputeType | null;
};

/** Notebook job instance properties. */
export type MicrosoftFabricNotebookJobInstancePropertiesVariants =
	| MicrosoftFabricSparkNotebookJobInstanceProperties
	| MicrosoftFabricJupyterNotebookJobInstanceProperties
	| MicrosoftFabricDataWarehouseNotebookJobInstanceProperties;

/** A list of notebooks. */
export type MicrosoftFabricNotebooks = MicrosoftFabricPaginatedResponse & {
	/** A list of notebooks. */
	value?: Array<MicrosoftFabricNotebook> | null;
};

/** An advanced filter that matches when the numeric key value is strictly greater than the specified threshold. */
export type MicrosoftFabricNumberGreaterThanAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The exclusive lower numeric threshold. */
		value?: number | null;
	};

/** An advanced filter that matches when the numeric key value is greater than or equal to the specified threshold. */
export type MicrosoftFabricNumberGreaterThanOrEqualsAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The inclusive lower numeric threshold. */
		value?: number | null;
	};

/** An advanced filter that matches when the numeric key value equals any of the specified numbers. */
export type MicrosoftFabricNumberInAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The alternatives accepted by numeric equality. */
		values?: Array<number> | null;
	};

/** An advanced filter that matches when the numeric key value falls within any of the specified inclusive ranges. */
export type MicrosoftFabricNumberInRangeAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The inclusive lower/upper ranges accepted by the condition. */
		values?: Array<Array<number>> | null;
	};

/** An advanced filter that matches when the numeric key value is strictly less than the specified threshold. */
export type MicrosoftFabricNumberLessThanAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The exclusive upper numeric threshold. */
		value?: number | null;
	};

/** An advanced filter that matches when the numeric key value is less than or equal to the specified threshold. */
export type MicrosoftFabricNumberLessThanOrEqualsAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The inclusive upper numeric threshold. */
		value?: number | null;
	};

/** An advanced filter that matches when the numeric key value does not equal any of the specified numbers. */
export type MicrosoftFabricNumberNotInAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The alternatives excluded by numeric equality. */
		values?: Array<number> | null;
	};

/** An advanced filter that matches when the numeric key value does not fall within any of the specified inclusive ranges. */
export type MicrosoftFabricNumberNotInRangeAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The inclusive lower/upper ranges excluded by the condition. */
		values?: Array<Array<number>> | null;
	};

/** Represents the OAuthBearer SASL authentication mechanism. */
export type MicrosoftFabricOAuthBearerAuthentication =
	MicrosoftFabricEndpointAuthentication & {
		saslMechanism?: string | null;
	} & {
		/** The OAuth scope. */
		scope?: string | null;
	};

/** The catalog metadata representation of an object contained by a Fabric item. Tables are the initial object type; more object kinds may be added over time. A table entry is also returned when the search text matches one of its column names or descriptions. Table objects currently have parent items of type `Lakehouse`, `SemanticModel`, or `MirroredDatabase`. Object entries carry no endorsement or... */
export type MicrosoftFabricObjectCatalogEntry = MicrosoftFabricCatalogEntry & {
	catalogEntryType?: string | null;
} & {
	/** The object identifier. This is not a GUID. */
	id?: string | null;
	/** The object kind. Currently `Table`; may be extended to more object kinds in the future. */
	type?: MicrosoftFabricObjectCatalogEntryType | null;
	/** The hierarchy of the object catalog entry, containing the item and immediate parent object. */
	hierarchy?: MicrosoftFabricObjectCatalogEntryHierarchy | null;
};

/** The immediate ancestors of an object catalog entry. Only applicable levels are returned. */
export type MicrosoftFabricObjectCatalogEntryHierarchy = {
	/** The workspace that contains the object. */
	workspace?: MicrosoftFabricCatalogWorkspace | null;
	/** The Fabric item that owns the object. */
	item?: MicrosoftFabricCatalogItem | null;
	/** The immediate parent object, for example the schema that owns a table. Returned only when an intermediate parent exists. */
	object?: MicrosoftFabricCatalogObject | null;
};

/** The object kind reported on an object catalog entry. Additional `ObjectCatalogEntryType` types may be added over time. Table: A table inside a Fabric item. */
export type MicrosoftFabricObjectCatalogEntryType = string;

/** A gateway ID and its encrypted serialized credentials. */
export type MicrosoftFabricOnPremisesCredentialEntry = {
	/** The object ID of the gateway. */
	gatewayId?: string | null;
	/** The encrypted serialized .json of the list of name value pairs. Name is a credential name and value is a credential value. Encryption is performed using the Rivest-Shamir-Adleman (RSA) encryption algorithm with the on-premises gateway member's public key. */
	encryptedCredentials?: string | null;
};

export type MicrosoftFabricOnPremisesGateway = MicrosoftFabricGateway & {
	type?: string | null;
} & {
	/** The display name of the on-premises gateway. */
	displayName?: string | null;
	/** The public key of the primary gateway member. Used to encrypt the credentials for creating and updating connections. */
	publicKey?: MicrosoftFabricPublicKey | null;
	/** The version of the installed primary gateway member. */
	version?: string | null;
	/** The number of gateway members in the on-premises gateway. */
	numberOfMemberGateways?: number | null;
	/** The load balancing setting of the on-premises gateway. */
	loadBalancingSetting?: MicrosoftFabricLoadBalancingSetting | null;
	/** Whether to allow cloud connections to refresh through this on-premises gateway. True - Allow, False - Do not allow. */
	allowCloudConnectionRefresh?: boolean | null;
	/** Whether to allow custom connectors to be used with this on-premises gateway. True - Allow, False - Do not allow. */
	allowCustomConnectors?: boolean | null;
};

/** A connection that connects through on-premises data gateway. */
export type MicrosoftFabricOnPremisesGatewayConnection =
	MicrosoftFabricConnection & {
		connectivityType?: string | null;
	};

/** Credentials for authenticating through an on-premises gateway. */
export type MicrosoftFabricOnPremisesGatewayCredentials = {
	/** The credential type of the connection. */
	credentialType?: MicrosoftFabricCredentialType | null;
	/** The credential payload to send to the on-premises gateway. */
	values?: Array<MicrosoftFabricOnPremisesCredentialEntry> | null;
};

/** The gateway member information. */
export type MicrosoftFabricOnPremisesGatewayMember = {
	/** The object ID of the gateway member. */
	id?: string | null;
	/** The display name of the gateway member. */
	displayName?: string | null;
	/** The public key of the gateway member. Used to encrypt the credentials for creating and updating connections. */
	publicKey?: MicrosoftFabricPublicKey | null;
	/** The version of the installed gateway member. */
	version?: string | null;
	/** Whether the gateway member is enabled. True - Enabled, False - Not enabled. */
	enabled?: boolean | null;
};

export type MicrosoftFabricOnPremisesGatewayPersonal =
	MicrosoftFabricGateway & {
		type?: string | null;
	} & {
		/** The public key of the gateway. Used to encrypt the credentials for creating and updating connections. */
		publicKey?: MicrosoftFabricPublicKey | null;
		/** The version of the gateway. */
		version?: string | null;
	};

/** A connection that connects through a personal on-premises data gateway. */
export type MicrosoftFabricOnPremisesGatewayPersonalConnection =
	MicrosoftFabricConnection & {
		connectivityType?: string | null;
	};

/** Credentials for authenticating through an on-premises gateway (personal mode). */
export type MicrosoftFabricOnPremisesGatewayPersonalCredentials = {
	/** The credential type of the connection. */
	credentialType?: MicrosoftFabricCredentialType | null;
	/** The encrypted serialized .json of the list of name value pairs. Name is a credential name and value is a credential value. Encryption is performed using the Rivest-Shamir-Adleman (RSA) encryption algorithm with the on-premises gateway's public key. */
	encryptedCredentials?: string | null;
};

/** An object containing the properties of the target OneDrive for Business or SharePoint Online data source. */
export type MicrosoftFabricOneDriveSharePoint = {
	/** Specifies the location of the target OneDrive SharePoint container. The URI must be in the format `https://microsoft.sharepoint.com` which is the path of the target OneDrive SharePoint account. */
	location?: string | null;
	/** Specifies the container and subfolder within the OneDrive SharePoint account where the target folder is located. Must be of the format [container]/[subfolder]. [Container] is the name of the container that holds the files and folders. [Subfolder] is the name of the subfolder within the container and is optional. For example: /mycontainer/mysubfolder */
	subpath?: string | null;
	/** A string representing the connection that is bound with the shortcut. The connectionId is a unique identifier used to establish a connection between the shortcut and the target datasource. To find this connection ID, first create a cloud connection to be used by the shortcut when connecting to the OneDrive SharePoint data location. Open the cloud connection's settings view and copy the GUID tha... */
	connectionId?: string | null;
	/** Specifies whether the user wants the fabric item sensitivity to be consistent with site level labels for Sharepoint shortcuts. If user sets it to true, and if a sharepoint site has a more restrictive label than the Fabric item, then only the label of the fabric item will be updated to match the sharepoint site. */
	updateFabricItemSensitivity?: boolean | null;
};

/** An object containing the properties of the target OneLake data source. */
export type MicrosoftFabricOneLake = {
	/** The ID of the target in OneLake. The target can be an item of Lakehouse, KQLDatabase, or Warehouse. */
	itemId?: string | null;
	/** The ID of the target workspace. */
	workspaceId?: string | null;
	/** A string representing the full path to the target folder within the Item. This path should be relative to the root of the OneLake directory structure. For example: "Tables/myTablesFolder/someTableSubFolder". */
	path?: string | null;
	/** A string representing the connection that is bound with the shortcut. The connectionId is a unique identifier used to establish a connection between the shortcut and the target datasource. To find this connection ID, first create a cloud connection to be used by the shortcut when connecting to the Amazon S3 data location. Open the cloud connection's Settings view and copy the connection ID; thi... */
	connectionId?: string | null;
};

/** The OneLake access tier. Additional access tier values may be added over time. Hot: Hot access tier. Highest storage costs and lowest transaction costs; Cool: Cool access tier. Lower storage costs and higher transaction costs. Minimum 30 days storage; Cold: Cold access tier. Lowest storage costs and highest transaction costs. Minimum 60 days storage. */
export type MicrosoftFabricOneLakeAccessTier = string;

/** OneLake diagnostic settings object. */
export type MicrosoftFabricOneLakeDiagnosticSettings = {
	/** The status of the diagnostics settings. */
	status?: string | null;
	/** The destination where OneLake diagnostic logs are stored. If disabling, this is not required. */
	destination?: MicrosoftFabricOneLakeDiagnosticSettingsDestinationInfoVariants | null;
};

/** The destination where OneLake diagnostic logs are stored. */
export type MicrosoftFabricOneLakeDiagnosticSettingsDestinationInfo = {
	/** The item type of the destination. */
	type?: string | null;
};

/** The destination where OneLake diagnostic logs are stored. */
export type MicrosoftFabricOneLakeDiagnosticSettingsDestinationInfoVariants =
	MicrosoftFabricLakehouseOneLakeDiagnosticSettingsDestination;

/** The OneLake API endpoints associated with this workspace. */
export type MicrosoftFabricOneLakeEndpoints = {
	/** The OneLake API endpoint available for Blob API operations. By default, this is a region specific endpoint. If the user enables preferWorkspaceSpecificEndpoints or the workspace has public access disabled, the workspace-specific endpoint is provided to allow for access over private links. */
	blobEndpoint?: string | null;
	/** The OneLake API endpoint available for Distributed File System (DFS) or ADLSgen2 filesystem API operations. By default, this is a region specific endpoint. If the user enables preferWorkspaceSpecificEndpoints or the workspace has public access disabled, the workspace-specific endpoint is provided to allow for access over private links. */
	dfsEndpoint?: string | null;
};

/** This object contains the file soft-delete settings for a workspace. */
export type MicrosoftFabricOneLakeFileSoftDeleteSettings = {
	/** The file soft-delete status that identifies the settings variant. When set to `Disabled`, the retention period configuration is not retained and must be provided again when set back to `Enabled`. */
	status?: MicrosoftFabricOneLakeFileSoftDeleteStatus | null;
};

/** This object contains the file soft-delete settings for a workspace. */
export type MicrosoftFabricOneLakeFileSoftDeleteSettingsVariants =
	| MicrosoftFabricEnabledOneLakeFileSoftDeleteSettings
	| MicrosoftFabricDisabledOneLakeFileSoftDeleteSettings;

/** The status of file soft-delete for a workspace. Additional status values may be added over time. Enabled: File soft-delete is enabled. Deleted files are retained for the configured retention period before permanent deletion; Disabled: File soft-delete is disabled. Files deleted after disabling bypass retention and are permanently removed immediately. Files already in a soft-deleted state retain... */
export type MicrosoftFabricOneLakeFileSoftDeleteStatus = string;

/** The status of the OneLake lifecycle policy. Additional status values may be added over time. Inactive: No lifecycle policy rules are configured; Active: Lifecycle policy rules are configured and active. */
export type MicrosoftFabricOneLakeLifecyclePolicyStatus = string;

/** OneLake lifecycle management settings. */
export type MicrosoftFabricOneLakeLifecycleSettings = {
	/** The default access tier for the workspace. All files without an explicitly set tier are stored in the default tier. */
	defaultTier?: MicrosoftFabricOneLakeAccessTier | null;
	/** Indicates whether there is at least one active lifecycle rule in the workspace. */
	policy?: MicrosoftFabricOneLakeLifecyclePolicyStatus | null;
	/** Indicates whether Azure Storage access time tracking is enabled for OneLake files in the workspace. When disabled, Azure Storage does not update the LastAccessTime property on file reads and writes, and lifecycle management policies are unchanged. */
	accessTimeTracking?: boolean | null;
};

/** Base object describing a path that a principal has access to, with the level of access. The concrete subtype is determined by the `type` discriminator: `Folder` or `Table` or `ExpandedTable`. Additional subtypes may be added over time. */
export type MicrosoftFabricOneLakePrincipalAccessBaseMetadata = {
	/** The kind of path entry. Additional kinds may be added over time. Folder: A folder path entry; Table: A table path entry (possibly covering multiple tables), which may carry column and row constraints grouped by table path; ExpandedTable: An individual table path entry that may carry row or column constraints. */
	type?: string | null;
	/** The relative path the principal has access to (for example `/Files/MyFolder` or `/Tables/MyTable`). */
	path?: string | null;
	/** The set of actions the principal is permitted to perform on this path (for example `Read`). */
	access?: Array<string> | null;
	/** The effect given to the item. Allowed values are `Permit` and `Deny`. Additional OneLake principal access effect types may be added over time. Permit: The effect type is Permit; Deny: The effect type is Deny. */
	effect?: string | null;
};

/** Base object describing a path that a principal has access to, with the level of access. The concrete subtype is determined by the `type` discriminator: `Folder` or `Table` or `ExpandedTable`. Additional subtypes may be added over time. */
export type MicrosoftFabricOneLakePrincipalAccessBaseMetadataVariants =
	| MicrosoftFabricOneLakePrincipalAccessFolderMetadata
	| MicrosoftFabricOneLakePrincipalAccessTableMetadata
	| MicrosoftFabricOneLakePrincipalAccessExpandedTableMetadata;

/** An individual table path entry that may carry row or column constraints. */
export type MicrosoftFabricOneLakePrincipalAccessExpandedTableMetadata =
	MicrosoftFabricOneLakePrincipalAccessBaseMetadata & {
		type?: string | null;
	} & {
		/** The row constraints applied to this table for this principal. */
		rowsConstraint?: string | null;
		/** The column constraints applied to this table for this principal. */
		columnConstraints?: Array<MicrosoftFabricOneLakePrincipalRolesMetadataColumn> | null;
	};

/** A folder path entry that a principal has access to. */
export type MicrosoftFabricOneLakePrincipalAccessFolderMetadata =
	MicrosoftFabricOneLakePrincipalAccessBaseMetadata & {
		type?: string | null;
	};

/** A single row-level constraint: a filter expression that applies to a specific table path. */
export type MicrosoftFabricOneLakePrincipalAccessRow = {
	/** Path of the table the row-level filter applies to. */
	tablePath?: string | null;
	/** Row-level constraint expression (e.g., a SQL predicate). */
	rowsConstraint?: string | null;
};

/** Column-level constraints grouped by the table path they apply to. */
export type MicrosoftFabricOneLakePrincipalAccessTableColumns = {
	/** Path of the table the column constraints apply to. */
	tablePath?: string | null;
	/** Per-column constraint entries for this table path. */
	columnConstraints?: Array<MicrosoftFabricOneLakePrincipalRolesMetadataColumn> | null;
};

/** A table path, which may scope to an individual table, a schema, or a root level. */
export type MicrosoftFabricOneLakePrincipalAccessTableMetadata =
	MicrosoftFabricOneLakePrincipalAccessBaseMetadata & {
		type?: string | null;
	} & {
		/** The row constraints applied under this path for this principal, keyed by table path. */
		rows?: Array<MicrosoftFabricOneLakePrincipalAccessRow> | null;
		/** The column constraints applied under this path for this principal, grouped by table path. */
		columns?: Array<MicrosoftFabricOneLakePrincipalAccessTableColumns> | null;
	};

/** A single column-level constraint entry returned in principal access metadata. */
export type MicrosoftFabricOneLakePrincipalRolesMetadataColumn = {
	/** The case sensitive name of the column from the associated table. Use `*` to indicate all columns in the table. */
	name?: string | null;
	/** The effect given to the column. The only allowed value is *Permit*. Additional columnEffect types may be added over time. Permit: The ColumnEffect type Permit. */
	columnEffect?: string | null;
	/** The array of actions applied to the column. This determines which actions a principal will be able to perform on the column. The allowed values are: *Read*. Additional columnAction types may be added over time. */
	columnAction?: Array<string> | null;
};

/** The OneLake workspace lifecycle policy response. Contains the policy properties and type as returned by Azure Storage lifecycle management (https://learn.microsoft.com/azure/storage/blobs/lifecycle-management-overview). */
export type MicrosoftFabricOneLakeWorkspaceLifecyclePolicyResponse = {
	/** The lifecycle policy properties. The structure follows Azure Storage lifecycle management (https://learn.microsoft.com/azure/storage/blobs/lifecycle-management-overview). */
	properties?: { [key: string]: MicrosoftFabricJsonValue } | null;
	/** The ARM resource type, as returned by Azure Storage lifecycle management (https://learn.microsoft.com/azure/storage/blobs/lifecycle-management-overview). */
	type?: string | null;
};

/** A list of ontologies. */
export type MicrosoftFabricOntologies = MicrosoftFabricPaginatedResponse & {
	/** A list of ontologies. */
	value?: Array<MicrosoftFabricOntology> | null;
};

/** An ontology object. */
export type MicrosoftFabricOntology = MicrosoftFabricCommonItem & {
	/** The ontology properties. */
	properties?: MicrosoftFabricOntologyProperties | null;
};

/** Ontology public definition object. Refer to this article for more details on the structure of the Ontology definition. */
export type MicrosoftFabricOntologyDefinition = {
	/** The format of the Ontology definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricOntologyDefinitionPart> | null;
};

/** Ontology definition part object. */
export type MicrosoftFabricOntologyDefinitionPart = {
	/** The ontology part path. */
	path?: string | null;
	/** The ontology part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Ontology public definition response. */
export type MicrosoftFabricOntologyDefinitionResponse = {
	definition?: MicrosoftFabricOntologyDefinition | null;
};

/** The properties of an ontology item. */
export type MicrosoftFabricOntologyProperties = {
	/** The resolved ontology generation (`1` or `2`). The value reflects the generation created, regardless of creation mode. */
	generation?: number | null;
};

/** A Fabric ontology. */
export type MicrosoftFabricOntologyReference =
	MicrosoftFabricContextReference & {
		itemType?: string | null;
	} & {
		/** The identifiers for the Fabric ontology. */
		identifiers?: MicrosoftFabricFabricItemIdentifiers | null;
	};

/** An object describing the details and current state of a long running operation */
export type MicrosoftFabricOperationState = {
	/** The current status of the operation. Additional operation statuses may be added over time. Undefined: The status of the operation is undefined; NotStarted: The operation didn't start; Running: The operation is running; Succeeded: The operation has finished successfully; Failed: The operation has failed. */
	status?: string | null;
	/** The start date and time of the operation */
	createdTimeUtc?: string | null;
	/** The date and time of the last change to the operation */
	lastUpdatedTimeUtc?: string | null;
	/** Operation progress as a percentage */
	percentComplete?: number | null;
	/** The error details in case the operation is in failed state */
	error?: MicrosoftFabricErrorResponse | null;
};

/** A OperationsAgent object. */
export type MicrosoftFabricOperationsAgent = MicrosoftFabricCommonItem & {
	/** The OperationsAgent properties. */
	properties?: MicrosoftFabricOperationsAgentProperties | null;
};

/** OperationsAgent public definition response. */
export type MicrosoftFabricOperationsAgentDefinitionResponse = {
	definition?: MicrosoftFabricOperationsAgentPublicDefinition | null;
};

/** The OperationsAgent properties. */
export type MicrosoftFabricOperationsAgentProperties = {
	/** The current state of the OperationsAgent. Additional AgentState values may be added over time. Active: The OperationsAgent is active and running; Inactive: The OperationsAgent is inactive and not running. */
	state?: string | null;
};

/** OperationsAgent public definition object. Refer to this article for more details on the structure of the OperationsAgent definition. */
export type MicrosoftFabricOperationsAgentPublicDefinition = {
	/** The format of the operations agent definition. Additional `format` types may be added over time. OperationsAgentV1: The V1 JSON format for the OperationsAgent public definition, specifically designed to support CI/CD scenarios in Fabric. See OperationsAgent - OperationsAgentV1 specification for more details. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricOperationsAgentPublicDefinitionPart> | null;
};

/** OperationsAgent definition part object. */
export type MicrosoftFabricOperationsAgentPublicDefinitionPart = {
	/** The OperationsAgent public definition part path. */
	path?: string | null;
	/** The OperationsAgent public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of Operations Agents. */
export type MicrosoftFabricOperationsAgents =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Operations Agents. */
		value?: Array<MicrosoftFabricOperationsAgent> | null;
	};

/** Operator type. Additional types may be added over time. AnyOf: AnyOf operator; NoneOf: NoneOf operator. */
export type MicrosoftFabricOperator = string;

/** Represents the duration. */
export type MicrosoftFabricOperatorCommonDuration = {
	/** The value of the duration. */
	value?: number | null;
	/** The unit of the duration. Microsecond: Microsecond unit; Millisecond: Millisecond unit; Second: Second unit; Minute: Minute unit; Hour: Hour unit; Day: Day unit; Weekday: Weekday unit; Week: Week unit; DayOfYear: DayOfYear unit; Month: Month unit; Quarter: Quarter unit; Year: Year unit. */
	unit?: string | null;
};

/** Table maintenance optimization settings. */
export type MicrosoftFabricOptimizeSettings = {
	/** A list of column names to Z-Order the data by. If not provided, Z-Ordering isn't applied. */
	zOrderBy?: Array<string> | null;
	/** The V-Order settings. True - Enabled, False - Disabled. */
	vOrder?: boolean | null;
};

/** Oracle DB CDC source properties. */
export type MicrosoftFabricOracleDBCDCSourceProperties = {
	/** The Oracle DB CDC data connection identifier. */
	dataConnectionId?: string | null;
	/** The list of fully qualified table names to capture changes from. When not specified, all tables in the database are captured. */
	tableNames?: Array<string> | null;
	/** Specifies how decimal values are represented by the connector (precise decimal, double, or string). Precise: The decimal handling mode is Precise; Double: The decimal handling mode is Double; String: The decimal handling mode is String. */
	decimalHandlingMode?: string | null;
	/** Specifies the criteria for performing a snapshot when the connector starts. Initial: The snapshot mode is Initial; InitialOnly: The snapshot mode is InitialOnly; NoData: The snapshot mode is NoData. */
	snapshotMode?: string | null;
	/** Specifies the locking strategy used when taking the initial snapshot of Oracle tables. Shared: The snapshot locking mode is Shared; None: The snapshot locking mode is None. */
	snapshotLockingMode?: string | null;
	/** Indicates whether schema history stores data definition language statements only for captured tables. */
	storeOnlyCapturedTablesDdl?: boolean | null;
};

/** Represents an Oracle DB CDC source response. */
export type MicrosoftFabricOracleDBCDCSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Oracle DB CDC source. */
		properties?: MicrosoftFabricOracleDBCDCSourceProperties | null;
	};

/** Specifies the ordinal week and weekday to trigger the job. The value must be a valid date. Otherwise, it will be skipped. */
export type MicrosoftFabricOrdinalWeekday = MicrosoftFabricMonthlyOccurrence & {
	occurrenceType?: string | null;
} & {
	/** The week of the month. First: First; Second: Second; Third: Third; Fourth: Fourth; Fifth: Fifth. */
	weekIndex?: string | null;
	/** Week day for triggering jobs. */
	weekday?: MicrosoftFabricDayOfWeek | null;
};

/** An OrgApp object. */
export type MicrosoftFabricOrgApp = MicrosoftFabricCommonItem & {
	/** The OrgApp properties. */
	properties?: MicrosoftFabricOrgAppProperties | null;
};

/** An OrgAppAudience object. */
export type MicrosoftFabricOrgAppAudience = MicrosoftFabricCommonItem & {
	/** The OrgAppAudience properties. */
	properties?: MicrosoftFabricOrgAppAudienceProperties | null;
};

/** OrgAppAudience public definition response. */
export type MicrosoftFabricOrgAppAudienceDefinitionResponse = {
	definition?: MicrosoftFabricOrgAppAudiencePublicDefinition | null;
};

/** The OrgAppAudience properties. */
export type MicrosoftFabricOrgAppAudienceProperties = {
	/** OneLake path to the OrgAppAudience root directory. */
	oneLakeRootPath?: string | null;
};

/** OrgAppAudience public definition object. Refer to this article for more details on the structure of the OrgAppAudience definition. */
export type MicrosoftFabricOrgAppAudiencePublicDefinition = {
	/** The format of the OrgAppAudience definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricOrgAppAudiencePublicDefinitionPart> | null;
};

/** OrgAppAudience definition part object. */
export type MicrosoftFabricOrgAppAudiencePublicDefinitionPart = {
	/** The OrgAppAudience public definition part path. */
	path?: string | null;
	/** The OrgAppAudience public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of OrgAppAudiences. */
export type MicrosoftFabricOrgAppAudiences =
	MicrosoftFabricPaginatedResponse & {
		/** The list of OrgAppAudiences. */
		value?: Array<MicrosoftFabricOrgAppAudience> | null;
	};

/** OrgApp public definition response. */
export type MicrosoftFabricOrgAppDefinitionResponse = {
	definition?: MicrosoftFabricOrgAppPublicDefinition | null;
};

/** The OrgApp properties. */
export type MicrosoftFabricOrgAppProperties = {
	/** OneLake path to the OrgApp root directory. */
	oneLakeRootPath?: string | null;
};

/** OrgApp public definition object. Refer to this article for more details on the structure of the OrgApp definition. */
export type MicrosoftFabricOrgAppPublicDefinition = {
	/** The format of the OrgApp definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricOrgAppPublicDefinitionPart> | null;
};

/** OrgApp definition part object. */
export type MicrosoftFabricOrgAppPublicDefinitionPart = {
	/** The OrgApp public definition part path. */
	path?: string | null;
	/** The OrgApp public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of OrgApps. */
export type MicrosoftFabricOrgApps = MicrosoftFabricPaginatedResponse & {
	/** The list of OrgApps. */
	value?: Array<MicrosoftFabricOrgApp> | null;
};

/** Orientation of data. Additional Orientation types may be added over time. split: Split orientation; values: Values orientation; record: Record orientation; index: Index orientation; table: Table orientation. */
export type MicrosoftFabricOrientation = string;

/** Defines an outbound access rule for a specific cloud connection. */
export type MicrosoftFabricOutboundConnectionRule = {
	/** Specifies the cloud connection type to which the rule applies. The behavior and applicability of other rule properties (such as allowedEndpoints or allowedWorkspaces) may vary depending on the capabilities of connection type. */
	connectionType?: string | null;
	/** Defines the default outbound access behavior for the connectionType. This field determines whether connections of this type are permitted or blocked by default, unless further refined by allowedEndpoints or allowedWorkspaces. If set to "Allow": All connections of this type are permitted unless explicitly denied by a more specific rule. This field provides fine-grained control over each connecti... */
	defaultAction?: MicrosoftFabricConnectionAccessActionType | null;
	/** Defines a list of explicitly permitted external endpoints for the connectionType. Each entry in the array represents a hostname pattern that is allowed for outbound communication from the workspace. This field is applicable only to connection types that support endpoint-based filtering (e.g., SQL, MySQL, Web, etc.). If defaultAction is set to "Deny" for the connection type, only the endpoints l... */
	allowedEndpoints?: Array<MicrosoftFabricConnectionRuleEndpointMetadata> | null;
	/** Specifies a list of workspace IDs that are explicitly permitted for outbound communication for the given fabric connectionType. This field is applicable only to fabric connection types that support workspace-based filtering, limited to Lakehouse, Warehouse, FabricSql, and PowerPlatformDataflows. When defaultAction is set to "Deny" for a connection type, only the workspaces listed in allowedWork... */
	allowedWorkspaces?: Array<MicrosoftFabricConnectionRuleWorkspaceMetadata> | null;
};

/** The policy for all outbound communications from a workspace. */
export type MicrosoftFabricOutboundRules = {
	/** The policy for outbound communications to public networks from a workspace. */
	publicAccessRules?: MicrosoftFabricNetworkRules | null;
};

/** The page-based HTTP pagination configuration. */
export type MicrosoftFabricPagePagination = MicrosoftFabricHttpPagination & {
	type?: string | null;
} & {
	/** The initial page number. The value must be greater than or equal to 0. */
	initialPage?: number | null;
	/** The number to increment per page. The value must be greater than or equal to 1. */
	pageIncrement?: number | null;
};

/** A paginated report object. */
export type MicrosoftFabricPaginatedReport = MicrosoftFabricCommonItem;

/** Paginated report public definition object. Refer to this article for more details on the structure of the Paginated Report definition. */
export type MicrosoftFabricPaginatedReportDefinition = {
	/** The format of the paginated report definition. Supported format: `PaginatedReportDefinition`. Additional format types may be added over time. */
	format?: MicrosoftFabricPaginatedReportDefinitionFormat | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricPaginatedReportDefinitionPart> | null;
};

/** The format of the paginated report definition. Additional format types may be added over time. PaginatedReportDefinition: The default format for paginated report definitions. The definition contains an RDL file encoded as Base64. */
export type MicrosoftFabricPaginatedReportDefinitionFormat = string;

/** Paginated report definition part object. */
export type MicrosoftFabricPaginatedReportDefinitionPart = {
	/** The paginated report part path (e.g., `ContosoReport.rdl`, `.platform`). */
	path?: string | null;
	/** The paginated report part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Paginated report public definition response. */
export type MicrosoftFabricPaginatedReportDefinitionResponse = {
	definition?: MicrosoftFabricPaginatedReportDefinition | null;
};

/** A list of paginated reports. */
export type MicrosoftFabricPaginatedReports =
	MicrosoftFabricPaginatedResponse & {
		/** A list of paginated reports. */
		value?: Array<MicrosoftFabricPaginatedReport> | null;
	};

export type MicrosoftFabricPaginatedResponse = {
	/** The token for the next result set batch. If there are no more records, it's removed from the response. */
	continuationToken?: string | null;
	/** The URI of the next result set batch. If there are no more records, it's removed from the response. */
	continuationUri?: string | null;
};

/** An item job parameter. */
export type MicrosoftFabricParameter = {
	/** The parameter name, specified by the caller, must be unique (case-insensitive check) and no longer than 256 characters. */
	name?: string | null;
	/** The parameter type. */
	type?: MicrosoftFabricItemJobParameterType | null;
	/** The parameter value based on the parameter type. */
	value?: MicrosoftFabricJsonValue | null;
};

/** Format options for Parquet files. */
export type MicrosoftFabricParquet = MicrosoftFabricFileFormatOptions & {
	format?: string | null;
};

/** The type of the definition part payload. Additional payload types may be added over time. InlineBase64: Inline Base 64. */
export type MicrosoftFabricPayloadType = string;

/** Defines a set of attributes (properties) that determine the scope and level of access to a resource. When `attributeName` property is set to `Path`, the `attributeValueIncludedIn` property must specify the location of the resource being accessed, such as "Tables/Table1". When the `attributeName` property is set to `Action`, the `attributeValueIncludedIn` property must specify the type of access... */
export type MicrosoftFabricPermissionScope = {
	/** Specifies the name of the attribute that is being evaluated for access permissions. AttributeName can be `Path` or `Action`. Additional attributeName types may be added over time. Path: Attribute name Path; Action: Attribute name Action. */
	attributeName?: string | null;
	/** Specifies a list of values for the `attributeName` to define the scope and the level of access to a resource. When `attributeName` is `Path`, `attributeValueIncludedIn` must specify the location of the resource being accessed, such as "Tables/Table1". When `attributeName` is `Action`, the `attributeValueIncludedIn` must specify the type of access being granted, such as `Read`. */
	attributeValueIncludedIn?: Array<string> | null;
};

/** Identifiers for a referenced Microsoft 365 person. */
export type MicrosoftFabricPersonIdentifiers = {
	/** The person as `<objectId>@<tenantId>`, with each component a non-zero GUID. */
	personId?: string | null;
};

/** A Microsoft 365 person. */
export type MicrosoftFabricPersonReference = MicrosoftFabricContextReference & {
	itemType?: string | null;
} & {
	/** The identifiers for the Microsoft 365 person. */
	identifiers?: MicrosoftFabricPersonIdentifiers | null;
};

/** A connection that connects through the cloud and cannot be shared. */
export type MicrosoftFabricPersonalCloudConnection =
	MicrosoftFabricConnection & {
		connectivityType?: string | null;
	} & {
		/** Allow this connection to be utilized with either on-premises data gateways or VNet data gateways. */
		allowConnectionUsageInGateway?: boolean | null;
	};

/** Represents the Plain SASL authentication mechanism. */
export type MicrosoftFabricPlainAuthentication =
	MicrosoftFabricEndpointAuthentication & {
		saslMechanism?: string | null;
	} & {
		/** The primary connection string. */
		primaryConnectionString?: string | null;
		/** The secondary connection string for key rotation. */
		secondaryConnectionString?: string | null;
		/** The SASL JAAS configuration string. */
		saslJaasConfig?: string | null;
	};

/** A plan object. */
export type MicrosoftFabricPlan = MicrosoftFabricCommonItem;

/** The plan public definition object. Refer to this article for more details on the structure of the plan definition. */
export type MicrosoftFabricPlanDefinition = {
	/** The format of the plan definition. Additional formats may be added over time. PlanV1: The format for plan definitions, designed to support CI/CD scenarios in Fabric. See Plan - PlanV1 specification for more details. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricPlanDefinitionPart> | null;
};

/** A plan definition part. */
export type MicrosoftFabricPlanDefinitionPart = {
	/** The plan definition part path. */
	path?: string | null;
	/** The plan definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** The response containing a plan definition. */
export type MicrosoftFabricPlanDefinitionResponse = {
	/** The plan public definition. */
	definition?: MicrosoftFabricPlanDefinition | null;
};

/** A list of plans. */
export type MicrosoftFabricPlans = MicrosoftFabricPaginatedResponse & {
	/** A list of plans. */
	value?: Array<MicrosoftFabricPlan> | null;
};

/** The recipient of an external data share. Use 'ExternalDataShareUserRecipient' to share with a user by email, or 'ExternalDataShareSPRecipient' to share with a service principal by object ID. If 'type' is not specified, it defaults to 'User'. */
export type MicrosoftFabricPlatformBaseExternalDataShareRecipientVariants =
	| MicrosoftFabricExternalDataShareSPRecipient
	| MicrosoftFabricExternalDataShareUserRecipient;

/** An object that contains the target datasource, and must specify exactly one of the supported destinations as described in the table below. */
export type MicrosoftFabricPlatformCreatableShortcutTarget = {
	/** An object containing the properties of the target OneLake data source. */
	oneLake?: MicrosoftFabricOneLake | null;
	/** An object containing the properties of the target Amazon S3 data source. */
	amazonS3?: MicrosoftFabricAmazonS3 | null;
	/** An object containing the properties of the target ADLS Gen2 data source. */
	adlsGen2?: MicrosoftFabricAdlsGen2 | null;
	/** An object containing the properties of the target Google Cloud Storage data source. */
	googleCloudStorage?: MicrosoftFabricGoogleCloudStorage | null;
	/** An object containing the properties of the target S3 compatible data source. */
	s3Compatible?: MicrosoftFabricS3Compatible | null;
	/** An object containing the properties of the target Dataverse data source. */
	dataverse?: MicrosoftFabricDataverse | null;
	/** An object containing the properties of the target Azure Blob Storage data source. */
	azureBlobStorage?: MicrosoftFabricAzureBlobStorage | null;
	/** An object containing the properties of the target OneDrive for Business & SharePoint Online data source. */
	oneDriveSharePoint?: MicrosoftFabricOneDriveSharePoint | null;
};

/** The data type of the connection creation parameter value. Additional data type values may be added over time. Text: Use text as the parameter input value; Number: Use number as the parameter input value (integer or floating point); Boolean: Use boolean as the parameter input value. False - the value is false, True - the value is true; Duration: Use duration as the parameter input value, using [... */
export type MicrosoftFabricPlatformDataType = string;

/** Represents a domain. */
export type MicrosoftFabricPlatformDomain = {
	/** The domain ID. */
	id?: string | null;
	/** The name of the domain. */
	displayName?: string | null;
	/** The description of the domain. */
	description?: string | null;
	/** The parent domain ID, for a subdomain. */
	parentDomainId?: string | null;
};

/** Defines a firewall rule, identified by its name and containing a single IP address, an IP address range, or a CIDR IP address as its value. */
export type MicrosoftFabricPlatformFirewallRule = {
	/** Specifies the name of the rule. Display names can be up to 128 characters in length and are required to be unique per workspace. */
	displayName?: string | null;
	/** Specifies the value of the rule, specified as a single IP address, an IP address range, or a CIDR IP address. */
	value?: string | null;
};

export type MicrosoftFabricPlatformItems = MicrosoftFabricPaginatedResponse & {
	/** A list of items. */
	value?: Array<MicrosoftFabricCommonItem> | null;
};

export type MicrosoftFabricPlatformListConnectionsResponse =
	MicrosoftFabricPaginatedResponse & {
		/** A list of connections returned. */
		value?: Array<MicrosoftFabricConnectionVariants> | null;
	};

/** An object that contains the target datasource, and must specify exactly one of the supported destinations as described in the table below. */
export type MicrosoftFabricPlatformTarget = {
	/** The type object contains properties like target shortcut account type. Additional types may be added over time. OneLake: OneLake; AmazonS3: AmazonS3; AdlsGen2: AdlsGen2; GoogleCloudStorage: GoogleCloudStorage; S3Compatible: S3Compatible; Dataverse: Dataverse; ExternalDataShare: ExternalDataShare; AzureBlobStorage: AzureBlobStorage; OneDriveSharePoint: OneDriveSharePoint. */
	type?: string | null;
	/** An object containing the properties of the target OneLake data source. */
	oneLake?: MicrosoftFabricOneLake | null;
	/** An object containing the properties of the target Amazon S3 data source. */
	amazonS3?: MicrosoftFabricAmazonS3 | null;
	/** An object containing the properties of the target ADLS Gen2 data source. */
	adlsGen2?: MicrosoftFabricAdlsGen2 | null;
	/** An object containing the properties of the target Google Cloud Storage data source. */
	googleCloudStorage?: MicrosoftFabricGoogleCloudStorage | null;
	/** An object containing the properties of the target S3 compatible data source. */
	s3Compatible?: MicrosoftFabricS3Compatible | null;
	/** An object containing the properties of the target Dataverse data source. */
	dataverse?: MicrosoftFabricDataverse | null;
	/** An object containing the properties of the target external data share. */
	externalDataShare?: MicrosoftFabricExternalDataShareTarget | null;
	/** An object containing the properties of the target Azure Blob Storage data source. */
	azureBlobStorage?: MicrosoftFabricAzureBlobStorage | null;
	/** An object containing the properties of the target OneDrive for Business & SharePoint Online data source. */
	oneDriveSharePoint?: MicrosoftFabricOneDriveSharePoint | null;
};

/** A workspace object. */
export type MicrosoftFabricPlatformWorkspace = {
	/** The workspace ID. */
	id?: string | null;
	/** The workspace display name. */
	displayName?: string | null;
	/** The workspace description. */
	description?: string | null;
	/** The workspace type. */
	type?: MicrosoftFabricWorkspaceType | null;
	/** The ID of the capacity the workspace is assigned to. */
	capacityId?: string | null;
	/** HTTP URL that represents the API endpoint specific to the workspace. This endpoint value is returned when the user enables preferWorkspaceSpecificEndpoints. It allows for API access over private links. */
	apiEndpoint?: string | null;
	/** The ID of the domain the workspace is assigned to. */
	domainId?: string | null;
	/** List of applied tags. */
	tags?: Array<MicrosoftFabricWorkspaceAppliedTag> | null;
	/** The region of the capacity associated with this workspace. */
	capacityRegion?: MicrosoftFabricCapacityRegion | null;
};

export type MicrosoftFabricPlatformWorkspaces =
	MicrosoftFabricPaginatedResponse & {
		/** A list of workspaces. */
		value?: Array<MicrosoftFabricPlatformWorkspace> | null;
	};

/** A Playbook object. */
export type MicrosoftFabricPlaybook = MicrosoftFabricCommonItem;

/** The Playbook public definition object. Refer to this article for more details on the structure of the Playbook definition. */
export type MicrosoftFabricPlaybookDefinition = {
	/** The format of the Playbook definition. The only supported value is `PlaybookV1`. Additional Playbook definition formats may be added over time. PlaybookV1: The Playbook definition format for the complete section hierarchy. */
	format?: string | null;
	/** A list of definition parts. Exactly one `PlaybookV1.json` part is required, and an optional `.platform` part can also be included. */
	parts?: Array<MicrosoftFabricPlaybookDefinitionPart> | null;
};

/** A Playbook definition part object. */
export type MicrosoftFabricPlaybookDefinitionPart = {
	/** The definition part path. Use `PlaybookV1.json` for the complete section hierarchy or `.platform` for standard item metadata. */
	path?: string | null;
	/** The definition part payload, encoded according to `payloadType`. */
	payload?: string | null;
	/** The payload encoding type. Playbook definition parts use `InlineBase64`. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** The response payload for a Playbook public definition. */
export type MicrosoftFabricPlaybookDefinitionResponse = {
	/** The Playbook public definition. */
	definition?: MicrosoftFabricPlaybookDefinition | null;
};

/** A list of Playbooks. */
export type MicrosoftFabricPlaybooks = MicrosoftFabricPaginatedResponse & {
	/** A list of Playbooks. */
	value?: Array<MicrosoftFabricPlaybook> | null;
};

/** Policy. Additional types may be added over time. ItemCreation: ItemCreation policy. Refer to this article for more details; WorkspaceSettingsEditing: WorkspaceSettingsEditing policy. Refer to this article for more details. */
export type MicrosoftFabricPolicy = string;

/** Policy rule object. */
export type MicrosoftFabricPolicyRule = {
	/** The policy rule ID. */
	id?: string | null;
	/** The policy rule display name. */
	displayName?: string | null;
	/** The policy rule description. */
	description?: string | null;
	/** The policy rule policy type. */
	policy?: MicrosoftFabricPolicy | null;
	/** The policy rule conditions, all conditions must be met. */
	conditions?: Array<MicrosoftFabricConditionVariants> | null;
	/** The creation date time in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	createdDateTime?: string | null;
	/** The last modification date time in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	lastModifiedDateTime?: string | null;
	/** The user who last modified the policy rule. */
	modifiedByUser?: MicrosoftFabricPrincipalVariants | null;
	/** The list of effects to apply when all conditions are met. */
	effects?: Array<MicrosoftFabricEffectVariants> | null;
};

/** A list of policy rules. */
export type MicrosoftFabricPolicyRules = MicrosoftFabricPaginatedResponse & {
	/** A list of policy rules. */
	value?: Array<MicrosoftFabricPolicyRule> | null;
};

/** A policy scope object. */
export type MicrosoftFabricPolicyScope = {
	/** Policy scope type. */
	type?: MicrosoftFabricPolicySetScope | null;
	/** The scope ID. */
	id?: string | null;
};

/** A policy set item. */
export type MicrosoftFabricPolicySet = MicrosoftFabricCommonItem & {
	/** The policy set properties. */
	properties?: MicrosoftFabricPolicySetProperties | null;
};

/** Policy set item payload. */
export type MicrosoftFabricPolicySetCreationPayload = {
	/** Policy set scope object. */
	scope?: MicrosoftFabricPolicyScope | null;
};

/** Policy set public definition object. Refer to this article for more details on the structure of the policy set definition. */
export type MicrosoftFabricPolicySetDefinition = {
	/** The format of the policy set definition. Additional `format` types may be added over time. Beta: The beta format for the PolicySet public definition, provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricPolicySetDefinitionPart> | null;
};

/** Policy set definition part object. */
export type MicrosoftFabricPolicySetDefinitionPart = {
	/** The policy set part path. */
	path?: string | null;
	/** The policy set part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Policy set public definition response. */
export type MicrosoftFabricPolicySetDefinitionResponse = {
	/** The policy set public definition. */
	definition?: MicrosoftFabricPolicySetDefinition | null;
};

/** The policy set properties. */
export type MicrosoftFabricPolicySetProperties = {
	/** Policy set scope object. */
	scope?: MicrosoftFabricPolicyScope | null;
	/** Policy status type. Additional types may be added over time. Active: Active policy status; Inactive: Inactive policy status. */
	status?: string | null;
};

/** Policy scope type. Additional types may be added over time. Tenant: Tenant policy scope; Capacity: Capacity policy scope. */
export type MicrosoftFabricPolicySetScope = string;

/** A list of policy sets. */
export type MicrosoftFabricPolicySets = MicrosoftFabricPaginatedResponse & {
	/** A list of policy sets. */
	value?: Array<MicrosoftFabricPolicySet> | null;
};

/** A pool activation object. */
export type MicrosoftFabricPoolActivation =
	MicrosoftFabricCustomLivePoolSettings & {
		/** The pool activation job instance identifier. */
		jobInstanceId?: string | null;
		/** The pool activation name. */
		name?: string | null;
		/** The capacity identifier. */
		capacityId?: string | null;
		/** The current lifecycle state of the activation. */
		state?: MicrosoftFabricJobHistoryStatus | null;
		/** The scheduled start time in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
		scheduledStartDateTime?: string | null;
		/** The actual start time in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
		startDateTime?: string | null;
		/** The scheduled end time in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
		scheduledEndDateTime?: string | null;
		/** The actual end time in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. Omitted if the activation is ongoing. */
		endDateTime?: string | null;
		/** Whether the activation recurs on a schedule. */
		isRecurring?: boolean | null;
		/** The reason for cancellation, if applicable. */
		cancellationReason?: string | null;
		/** The monitoring job type classification. */
		jobType?: string | null;
		/** The Fabric runtime version used for the activation. */
		runtimeVersion?: string | null;
	};

/** A pool activation details object with extended diagnostic properties. */
export type MicrosoftFabricPoolActivationDetails =
	MicrosoftFabricPoolActivation & {
		/** The pool display name. */
		poolName?: string | null;
		/** The Spark configuration for the activation. Always present in the Get pool activation detail response. */
		sparkConfiguration?: MicrosoftFabricSparkConfiguration | null;
		/** The summary of activation resources grouped by lifecycle status. */
		resourceStatusSummary?: MicrosoftFabricResourceStatusSummary | null;
	};

/** A paginated list of pool activations. */
export type MicrosoftFabricPoolActivations =
	MicrosoftFabricPaginatedResponse & {
		/** A list of pool activations. */
		value?: Array<MicrosoftFabricPoolActivation> | null;
	};

/** Properties of a pool */
export type MicrosoftFabricPoolProperties = {
	/** Customize compute configurations for items. False - Disabled, true - Enabled. */
	customizeComputeEnabled?: boolean | null;
	/** Default pool for workspace. It should be a valid custom pool name. "Starter Pool" means use starter pool. */
	defaultPool?: MicrosoftFabricInstancePool | null;
	/** Customize starter pool. For more information about configuring starter pool, see configuring starter pool. */
	starterPool?: MicrosoftFabricStarterPoolProperties | null;
};

/** PostgreSQL CDC source properties. */
export type MicrosoftFabricPostgreSQLCDCSourceProperties =
	MicrosoftFabricBaseSQLCDCSourceProperties & {
		/** The slot name for the CDC connector. */
		slotName?: string | null;
		/** The port number. Default is 5432. */
		port?: number | null;
		/** The publication name for the CDC connector. */
		publicationName?: string | null;
		/** The publication auto-create mode. Filtered: The publication auto-create mode is Filtered; AllTables: The publication auto-create mode is AllTables; Disabled: The publication auto-create mode is Disabled. */
		publicationAutoCreateMode?: string | null;
		/** The heartbeat action query. A SQL statement executed periodically to keep the replication slot active. */
		heartbeatActionQuery?: string | null;
		/** The snapshot select statement overrides. Each entry specifies a table and a custom SELECT statement to use for the initial snapshot. */
		snapshotSelectStatementOverrides?: Array<MicrosoftFabricSnapshotSelectStatementOverrideItem> | null;
		/** The interval in milliseconds between heartbeat messages. */
		heartbeatIntervalMs?: number | null;
	};

/** PostgreSQL CDC source response. */
export type MicrosoftFabricPostgreSQLCDCSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the PostgreSQL CDC source. */
		properties?: MicrosoftFabricPostgreSQLCDCSourceProperties | null;
	};

/** A PostgreSQL database object. */
export type MicrosoftFabricPostgreSQLDatabase = MicrosoftFabricCommonItem & {
	/** The PostgreSQL database properties. */
	properties?: MicrosoftFabricPostgreSQLDatabaseProperties | null;
};

/** The optional provisioning information for creating a PostgreSQL database. */
export type MicrosoftFabricPostgreSQLDatabaseCreationPayload = {
	/** The caller-declared, unverified product that initiated database creation. This value is informational provisioning input only and is not an identity or authorization claim. */
	originatingProduct?: string | null;
};

/** The PostgreSQL database public definition object in the `pgschema` format. Refer to this article for more details on the structure of the PostgreSQL database definition. */
export type MicrosoftFabricPostgreSQLDatabaseDefinition = {
	/** The format of the PostgreSQL database definition. Additional `format` types may be added over time. pgschema: The `pgschema` format for PostgreSQL database definitions. */
	format?: string | null;
	/** A list containing exactly one required `definition.pgschema` workload part and an optional `.platform` metadata part. */
	parts?: Array<MicrosoftFabricPostgreSQLDatabaseDefinitionPart> | null;
};

/** The options that apply when updating a PostgreSQL database definition. */
export type MicrosoftFabricPostgreSQLDatabaseDefinitionOptions = {
	/** Whether to consent to any schema change, including a purely additive change. When absent or false, a submitted schema that differs from the current schema fails without making changes. When true, the service may alter or rebuild objects, without guaranteeing atomic application or preservation of data in affected objects. An identical schema succeeds as a no-op without this consent. The default ... */
	allowTableRebuild?: boolean | null;
};

/** A PostgreSQL database definition part object. */
export type MicrosoftFabricPostgreSQLDatabaseDefinitionPart = {
	/** The PostgreSQL database definition part path. The workload part path is `definition.pgschema`; an optional `.platform` part carries Fabric item metadata. */
	path?: string | null;
	/** The Base64-encoded PostgreSQL database definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** The response payload for a PostgreSQL database definition. */
export type MicrosoftFabricPostgreSQLDatabaseDefinitionResponse = {
	/** The PostgreSQL database definition. */
	definition?: MicrosoftFabricPostgreSQLDatabaseDefinition | null;
};

/** The properties of a PostgreSQL database. */
export type MicrosoftFabricPostgreSQLDatabaseProperties = {
	/** The service-assigned name of the underlying PostgreSQL database. This name is distinct from the item display name and is needed to connect. */
	databaseName?: string | null;
	/** The fully qualified domain name (FQDN) of the server hosting the PostgreSQL database. This name is needed to connect. */
	serverFqdn?: string | null;
};

/** A list of PostgreSQL databases. */
export type MicrosoftFabricPostgreSQLDatabases =
	MicrosoftFabricPaginatedResponse & {
		/** A list of PostgreSQL databases. */
		value?: Array<MicrosoftFabricPostgreSQLDatabase> | null;
	};

/** The number of new, different and identical deployed items before deployment. */
export type MicrosoftFabricPreDeploymentDiffInformation = {
	/** The number of new items deployed to the target stage. */
	newItemsCount?: number | null;
	/** The number of deployed items with differences between source and target stages, before deployment. */
	differentItemsCount?: number | null;
	/** The number of identical deployed items in the source and target stages, before deployment. */
	noDifferenceItemsCount?: number | null;
};

/** A policy rule predicate object. */
export type MicrosoftFabricPredicate = {
	/** The predicate operator. */
	operator?: MicrosoftFabricOperator | null;
};

/** A policy rule predicate object. */
export type MicrosoftFabricPredicateVariants =
	| MicrosoftFabricAnyOfPredicate
	| MicrosoftFabricNoneOfPredicate;

/** Represents an identity or a Microsoft Entra group. */
export type MicrosoftFabricPrincipal = {
	/** The principal's ID. */
	id?: string | null;
	/** The principal's display name. */
	displayName?: string | null;
	/** The type of the principal. Additional principal types may be added over time. */
	type?: MicrosoftFabricPrincipalType | null;
};

/** The type of the principal. Additional principal types may be added over time. User: Principal is a Microsoft Entra user principal; ServicePrincipal: Principal is a Microsoft Entra service principal; Group: Principal is a security group; ServicePrincipalProfile: Principal is a service principal profile; EntireTenant: Principal represents all tenant users. */
export type MicrosoftFabricPrincipalType = string;

/** Represents an identity or a Microsoft Entra group. */
export type MicrosoftFabricPrincipalVariants =
	| MicrosoftFabricUserPrincipal
	| MicrosoftFabricServicePrincipalPrincipal
	| MicrosoftFabricGroupPrincipal
	| MicrosoftFabricServicePrincipalProfilePrincipal
	| MicrosoftFabricEntireTenantPrincipal;

/** The privacy level setting of the connection. Additional privacy levels may be added over time. None: No privacy level setting is configured; Private: Connections set to private contain sensitive or confidential information. Visibility can be restricted to authorized users. Data from a private connection won't fold in to other connections, including other private connections; Organizational: Con... */
export type MicrosoftFabricPrivacyLevel = string;

/** Private endpoint connection state */
export type MicrosoftFabricPrivateEndpointConnectionState = {
	/** Connection status */
	status?: MicrosoftFabricConnectionStatus | null;
	/** Description message (if any) provided on approving or rejecting the end point. */
	description?: string | null;
	/** Actions required to establish connection. */
	actionsRequired?: string | null;
};

/** The producer tenant details for a share. */
export type MicrosoftFabricProducerTenantDetails = {
	/** The producer tenant ID. */
	tenantId?: string | null;
	/** The producer tenant display name. */
	displayName?: string | null;
	/** The producer tenant verified domain name. */
	verifiedDomainName?: string | null;
};

/** A graph element property. */
export type MicrosoftFabricProperty = {
	/** The property name. */
	name?: string | null;
	/** The property type. */
	type?: string | null;
};

/** An asset provisioned for a Share Subscription. */
export type MicrosoftFabricProvisionedShareAsset = {
	/** The consumer-side Fabric item created in the caller's workspace. */
	item?: MicrosoftFabricItemReferenceVariants | null;
	/** The consumer-side display name of the provisioned item, which may include a uniqueness suffix when it conflicts with an existing item in the caller's workspace. */
	displayName?: string | null;
	/** The Fabric item type of the provisioned item. */
	itemType?: MicrosoftFabricItemType | null;
	/** The date and time when the asset was added to the subscription, in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	addedDateTime?: string | null;
};

/** A list of assets provisioned for a Share Subscription. */
export type MicrosoftFabricProvisionedShareAssets =
	MicrosoftFabricPaginatedResponse & {
		/** A list of assets provisioned for a Share Subscription. */
		value?: Array<MicrosoftFabricProvisionedShareAsset> | null;
	};

/** A list of policies provisioned for a Share Subscription. */
export type MicrosoftFabricProvisionedSharePolicies =
	MicrosoftFabricPaginatedResponse & {
		/** A list of policies provisioned for a Share Subscription. */
		value?: Array<MicrosoftFabricShareSubscriptionPolicyVariants> | null;
	};

/** PrivateEndpointProvisioningState type. Additional Provisioning state may be added over time. Provisioning: Private endpoint in provisioning is in-progress; Succeeded: Private endpoint provisioning Succeeded; Updating: Private endpoint updating; Deleting: Private endpoint deleting; Failed: Private endpoint provisioning failed. */
export type MicrosoftFabricProvisioningState = string;

/** The public key of the on-premises gateway. */
export type MicrosoftFabricPublicKey = {
	/** The exponent of the public key. */
	exponent?: string | null;
	/** The modulus of the public key. */
	modulus?: string | null;
};

/** Publish DataAgent response. */
export type MicrosoftFabricPublishDataAgentResponse = {
	/** The publish description. */
	publishedDescription?: string | null;
};

/** Details of publish operation. */
export type MicrosoftFabricPublishDetails = {
	/** Publish state. Additional state types may be added over time. Waiting: Environment publish is in waiting state; Running: Environment publish is in running state; Cancelling: Environment publish is in cancelling state; Cancelled: Environment publish is in cancelled state; Failed: Environment publish is in failed state; Success: Environment publish is in success state. */
	state?: string | null;
	/** Target verion to be published. */
	targetVersion?: string | null;
	/** Start time of publish operation in UTC, using the YYYY-MM-DDTHH:mm:ss.sssssssZ format. */
	startTime?: string | null;
	/** End time of publish operation in UTC, using the YYYY-MM-DDTHH:mm:ss.sssssssZ format. */
	endTime?: string | null;
	/** Environment component publish information. */
	componentPublishInfo?: MicrosoftFabricComponentPublishInfo | null;
};

/** The response returned after publishing a semantic view. */
export type MicrosoftFabricPublishSemanticViewResponse = {
	/** A reference to the semantic model produced or updated by publishing the semantic view. */
	semanticModel?: MicrosoftFabricItemReferenceVariants | null;
	/** The non-fatal issues encountered while publishing the semantic view. */
	warnings?: Array<MicrosoftFabricSemanticViewPublishWarning> | null;
};

/** Query activations response. Contains one result table per statement in the query, in source-text order. */
export type MicrosoftFabricQueryActivationsResponse = {
	/** An array of result tables. A single-statement query returns one table; a multi-statement query (for example a `.show table {tableName} cslschema` command chained with a data query) returns one table per statement, in source-text order. */
	tables?: Array<MicrosoftFabricActivationsTable> | null;
};

/** ReadWrite KQL database item creation payload */
export type MicrosoftFabricReadWriteDatabaseCreationPayload =
	MicrosoftFabricKQLDatabaseCreationPayload & {
		databaseType?: string | null;
	};

/** Real Time Weather source properties. */
export type MicrosoftFabricRealTimeWeatherSourceProperties = {
	/** The latitude for the weather data. */
	latitude?: number | null;
	/** The longitude for the weather data. */
	longitude?: number | null;
};

/** Real Time Weather source response. */
export type MicrosoftFabricRealTimeWeatherSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Real Time Weather source. */
		properties?: MicrosoftFabricRealTimeWeatherSourceProperties | null;
	};

/** Recoverable item. */
export type MicrosoftFabricRecoverableItem = {
	/** The recoverable item ID. */
	id?: string | null;
	/** The recoverable item display name. */
	displayName?: string | null;
	/** The recoverable item description. */
	description?: string | null;
	/** The recoverable item type. */
	type?: MicrosoftFabricItemType | null;
	/** The workspace ID. */
	workspaceId?: string | null;
	/** The parent item ID of the recoverable item. */
	parentItemId?: string | null;
	/** The UTC retention expiration timestamp for the recoverable item, in ISO 8601 format (for example, '2025-12-31T23:59:59.999Z'). */
	retentionExpirationDateTime?: string | null;
	/** List of applied tags. */
	tags?: Array<MicrosoftFabricItemTag> | null;
};

export type MicrosoftFabricRecoverableItems =
	MicrosoftFabricPaginatedResponse & {
		/** A list of recoverable items. */
		value?: Array<MicrosoftFabricRecoverableItem> | null;
	};

/** Reference Lakehouse source properties. The schema and table are identified by absoluteOneLakePath; workspaceId and itemId are still required for OneLake authorization and must match the workspaceId/itemId segments embedded in the URL. Note that a Reference Lakehouse source can only be used as input to a Join operator (or to a SQL operator when its reference-input feature is enabled). When joine... */
export type MicrosoftFabricReferenceLakehouseSourceProperties = {
	/** The Lakehouse workspace identifier. */
	workspaceId?: string | null;
	/** The Lakehouse item identifier. */
	itemId?: string | null;
	/** Absolute OneLake DFS URL to the delta table, in the form https://onelake.dfs.fabric.microsoft.com/{workspaceId}/{itemId}/Tables/{schema}/{table}. The schema and table segments identify the reference table; workspaceId and itemId segments must match the workspaceId and itemId properties. */
	absoluteOneLakePath?: string | null;
	/** The columns to include from the delta table. When omitted, all columns are included. */
	referencedColumns?: Array<string> | null;
	/** Refresh rate for the reference data snapshot, as a .NET TimeSpan-formatted string ("hh:mm:ss", e.g. "00:05:00" for 5 minutes). Must be at least 00:00:00 (static, no refresh) and less than 24 hours. When omitted, the reference data is treated as static (no refresh). OneLake operations are billed separately, so an explicit non-zero refresh rate has cost implications. */
	refreshRate?: string | null;
};

/** Reference Lakehouse source response. Reference data sources provide point-in-time snapshots from a Lakehouse delta table used for enrichment joins. */
export type MicrosoftFabricReferenceLakehouseSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Reference Lakehouse source. */
		properties?: MicrosoftFabricReferenceLakehouseSourceProperties | null;
	};

/** A typed pointer to the primary content described by a context summary. Additional reference URI types may be added over time. */
export type MicrosoftFabricReferenceUri = {
	/** The reference URI type. */
	$type?: string | null;
};

/** A typed pointer to the primary content described by a context summary. Additional reference URI types may be added over time. */
export type MicrosoftFabricReferenceUriVariants =
	| MicrosoftFabricMicrosoftIqSkillUri
	| MicrosoftFabricFabricIqSemanticModelUri
	| MicrosoftFabricFabricIqReportUri
	| MicrosoftFabricFabricIqDataAgentUri
	| MicrosoftFabricFabricIqOntologyUri
	| MicrosoftFabricFoundryIqKnowledgeBaseUri
	| MicrosoftFabricWorkIqFileUri
	| MicrosoftFabricWorkIqMailUri
	| MicrosoftFabricWorkIqMeetingUri
	| MicrosoftFabricWorkIqPersonUri
	| MicrosoftFabricWorkIqChatUri
	| MicrosoftFabricWorkIqChannelUri
	| MicrosoftFabricWorkIqSiteUri
	| MicrosoftFabricConnectorIqItemUri
	| MicrosoftFabricWebIqItemUri;

/** A Reflex object. */
export type MicrosoftFabricReflex = MicrosoftFabricCommonItem;

/** Reflex public definition object. Refer to this article for more details on the structure of the Reflex definition. */
export type MicrosoftFabricReflexDefinition = {
	/** The format of the reflex definition. Supported format: `json`. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricReflexDefinitionPart> | null;
};

/** Reflex definition part object. */
export type MicrosoftFabricReflexDefinitionPart = {
	/** The Reflex public definition part path. */
	path?: string | null;
	/** The Reflex public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Reflex public definition response. */
export type MicrosoftFabricReflexDefinitionResponse = {
	definition?: MicrosoftFabricReflexDefinition | null;
};

/** A list of Reflexes. */
export type MicrosoftFabricReflexes = MicrosoftFabricPaginatedResponse & {
	/** A list of Reflexes. */
	value?: Array<MicrosoftFabricReflex> | null;
};

/** The execution data for the refresh materialized lake views. */
export type MicrosoftFabricRefreshMaterializedLakeViewsExecutionData = {
	/** The MLV Execution Definition Id. */
	mlvExecutionDefinitionId?: string | null;
};

/** The refresh mode for the execution definition. Additional `RefreshMode` types may be added over time. Optimal: This mode chooses the best strategy to maximize performance from among incremental, full, or no recompute while refreshing each materialized lake view; Full: This mode enforces the full recompute for materialized lake views being refreshed. */
export type MicrosoftFabricRefreshMode = string;

/** A relation edge between two items. */
export type MicrosoftFabricRelationsEdge = {
	/** The source item identifier. */
	itemId?: string | null;
	/** The identifier of the item that the source item depends on. */
	dependentOnItemId?: string | null;
	/** The type of relation between the two items. Additional relation types may be added over time. CascadeDelete: A CascadeDelete relationship indicates that the item is the Parent of the dependentOnItemId and deleting the item will cause the Dependent item to also be deleted; WeakAssociation: A WeakAssociation relationship indicates that there is a soft dependency on the item identified by the depe... */
	relationType?: string | null;
};

/** An item that is related to the specified item. This is a subset of the full item object, containing only the properties returned by the relations APIs. */
export type MicrosoftFabricRelationsRelatedItem = {
	/** The item ID. */
	id?: string | null;
	/** The item type. */
	type?: MicrosoftFabricItemType | null;
	/** The item display name. */
	displayName?: string | null;
	/** The ID of the workspace that contains the item. Use this ID to find the workspace in the `workspaces` list. */
	workspaceId?: string | null;
};

/** A response containing related items, relation edges, and referenced workspaces. */
export type MicrosoftFabricRelationsResponse = {
	/** A list of related items. */
	items?: Array<MicrosoftFabricRelationsRelatedItem> | null;
	/** A list of relation edges between items. */
	relations?: Array<MicrosoftFabricRelationsEdge> | null;
	/** A list of workspaces referenced by the related items. */
	workspaces?: Array<MicrosoftFabricRelationsWorkspace> | null;
};

/** A workspace referenced in the relations response. */
export type MicrosoftFabricRelationsWorkspace = {
	/** The workspace identifier. */
	id?: string | null;
	/** The workspace display name. */
	displayName?: string | null;
};

/** Properties for a rename operation. */
export type MicrosoftFabricRenameProperties = {
	column?: MicrosoftFabricColumnReferenceExpression | null;
};

/** A report object. */
export type MicrosoftFabricReport = MicrosoftFabricCommonItem;

/** Creation payload for creating a report without a definition. */
export type MicrosoftFabricReportCreationPayload = {
	/** A reference to the semantic model to connect the report to. The semantic model must be accessible to the caller. */
	semanticModelReference?: MicrosoftFabricItemReferenceById | null;
};

/** Report public definition object. Refer to this article for more details on the structure of the Report definition. */
export type MicrosoftFabricReportDefinition = {
	/** The format of the report definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricReportDefinitionPart> | null;
};

/** Report definition part object. */
export type MicrosoftFabricReportDefinitionPart = {
	/** The report part path. */
	path?: string | null;
	/** The report part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Report public definition response. */
export type MicrosoftFabricReportDefinitionResponse = {
	definition?: MicrosoftFabricReportDefinition | null;
};

/** A Fabric report. */
export type MicrosoftFabricReportReference = MicrosoftFabricContextReference & {
	itemType?: string | null;
} & {
	/** The identifiers for the Fabric report. */
	identifiers?: MicrosoftFabricFabricItemIdentifiers | null;
};

/** A list of reports. */
export type MicrosoftFabricReports = MicrosoftFabricPaginatedResponse & {
	/** A list of reports. */
	value?: Array<MicrosoftFabricReport> | null;
};

/** Required action after the initialization process has finished. Additional actions may be added over time. None: No action is required; UpdateFromGit: Update from Git is required; CommitToGit: Commit to Git is required. */
export type MicrosoftFabricRequiredAction = string;

/** The summary of custom live pool activation resources grouped by user-facing lifecycle status. */
export type MicrosoftFabricResourceStatusSummary = {
	/** The number of resources currently provisioning. */
	starting?: number | null;
	/** The number of resources warmed up and available. */
	ready?: number | null;
	/** The number of resources acquired by (actively assigned to) a session. */
	acquired?: number | null;
	/** The number of resources being decommissioned. */
	stopping?: number | null;
	/** The number of resources intentionally deactivated by policy. */
	deactivated?: number | null;
	/** The number of resources that exceeded their lifetime. */
	expired?: number | null;
	/** The number of resources cancelled before completion. */
	cancelled?: number | null;
	/** The number of resources that failed to provision. */
	failed?: number | null;
};

/** A restorable deleted SQL database object. */
export type MicrosoftFabricRestorableDeletedSQLDatabase = {
	/** The Fabric display name of the restorable deleted SQL database. */
	displayName?: string | null;
	/** The restorable deleted SQL database properties. */
	properties?: MicrosoftFabricRestorableDeletedSQLDatabaseProperties | null;
};

/** The restorable deleted SQL database properties. */
export type MicrosoftFabricRestorableDeletedSQLDatabaseProperties = {
	/** The name of the restorable deleted SQL database. This is the name that will be used in the creation payload when restoring from this restorable deleted database. */
	restorableDeletedDatabaseName?: string | null;
	/** ISO 8601 timestamp for the earliest restore point of the database in UTC (e.g., '2024-12-01T00:00:00Z'). */
	earliestRestorePoint?: string | null;
	/** ISO 8601 timestamp for the latest restore point of the database in UTC (e.g., '2024-12-02T00:00:00Z'). */
	latestRestorePoint?: string | null;
	/** ISO 8601 timestamp for the deletion of the database in UTC (e.g., '2024-12-01T00:00:00Z'). */
	deletionTimestamp?: string | null;
};

/** A list of restorable deleted SQL databases. */
export type MicrosoftFabricRestorableDeletedSQLDatabases =
	MicrosoftFabricPaginatedResponse & {
		/** Properties of a restorable deleted SQL database. */
		value?: Array<MicrosoftFabricRestorableDeletedSQLDatabase> | null;
	};

/** > > PITR from deleted databases is currently in Preview (learn more). Creates a SQL database item by restoring from a restorable deleted database. */
export type MicrosoftFabricRestoreDeletedDatabaseCreationPayload =
	MicrosoftFabricSQLDatabaseCreationPayload & {
		creationMode?: string | null;
	} & {
		/** Set the time to restore the source database in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
		restorePointInTime?: string | null;
		/** Set the name for the restorable deleted database to be restored. */
		restorableDeletedDatabaseName?: string | null;
	};

/** The properties of a restore point. */
export type MicrosoftFabricRestorePoint = {
	/** The restore point ID. */
	id?: string | null;
	/** The restore point name. */
	displayName?: string | null;
	/** The restore point description. */
	description?: string | null;
	/** The creation mode of the restore point. Additional creation mode types may be added over time. UserDefined: User defined restore point; SystemCreated: System created restore point. */
	creationMode?: string | null;
	/** The creation metadata of the restore point. */
	creationDetails?: MicrosoftFabricRestorePointEventDetails | null;
};

/** The restore point event details. */
export type MicrosoftFabricRestorePointEventDetails = {
	/** The time of the restore point event in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	eventDateTime?: string | null;
	/** The principal that initiated the restore point event. */
	eventInitiator?: MicrosoftFabricPrincipalVariants | null;
};

/** A list of restore points. */
export type MicrosoftFabricRestorePoints = MicrosoftFabricPaginatedResponse & {
	/** A list of restore points. */
	value?: Array<MicrosoftFabricRestorePoint> | null;
};

/** Create a SQL database item creation payload with restoring from a source database */
export type MicrosoftFabricRestoreSQLDatabaseCreationPayload =
	MicrosoftFabricSQLDatabaseCreationPayload & {
		creationMode?: string | null;
	} & {
		/** Set the time to restore the source database in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
		restorePointInTime?: string | null;
		/** Set the reference for the source database to be restored from. */
		sourceDatabaseReference?: MicrosoftFabricItemReferenceById | null;
	};

/** The natural-language query used to retrieve organizational context. */
export type MicrosoftFabricRetrieveQuery = {
	/** The non-empty natural-language query text. */
	text?: string | null;
};

/** The response containing relevance-ranked organizational context. */
export type MicrosoftFabricRetrieveResponse = {
	/** The relevance-ranked context items the caller is entitled to see. The array is empty when no relevant, permitted context is found and contains at most 50 items. */
	results?: Array<MicrosoftFabricRetrieveResult> | null;
};

/** A relevance-ranked organizational context result. */
export type MicrosoftFabricRetrieveResult = {
	/** The stable SHA-256 hexadecimal digest of the context's normalized source path, which callers can use to correlate or de-duplicate context across repeated queries. */
	identifier?: string | null;
	/** The content media type, such as `application/agent-instructions`. */
	type?: string | null;
	/** The opaque, service-assigned relevance score, where a higher value indicates greater relevance. The score is relative and is not guaranteed to be comparable across different queries. */
	score?: number | null;
	/** The size of the context summary, expressed as a token count. */
	tokenCount?: number | null;
	/** The zero-based position in the relevance-ordered results, where zero identifies the most relevant result. */
	rank?: number | null;
	/** Whether the context matched the query terms textually rather than only semantically. */
	lexicalMatch?: boolean | null;
	/** The context payload for the result. */
	data?: MicrosoftFabricRetrieveResultData | null;
};

/** The organizational context payload for a retrieval result. */
export type MicrosoftFabricRetrieveResultData = {
	/** The instruction summary text. */
	summary?: string | null;
	/** A typed pointer to the fuller primary content described by the summary, or null when no pointer is available. */
	uri?: MicrosoftFabricReferenceUriVariants | null;
};

/** The chat message role type. Additional Role types may be added over time. System: System role; User: User role; Assistant: Assistant role. */
export type MicrosoftFabricRole = string;

/** RowConstraint indicates a constraint that determines the rows in a table that users can see. Roles defined with RowConstraints use T-SQL to define a predicate that filters data in a table. Rows that do not meet the predicate’s conditions are filtered out, leaving a subset of the original rows. RowConstraints can also be used to specify dynamic and multi-table flavors of RLS using T-SQL. */
export type MicrosoftFabricRowConstraint = {
	/** A relative file path specifying which table the row constraint applies to. This should be in the form of `/Tables/{optionalSchema}/{tableName}`. Only one value can be given here and the tableName must be a table included in the PermissionScope. */
	tablePath?: string | null;
	/** A T-SQL expression that is used to evaluate which rows the role members can see. Only a subset of T-SQL can be used as a predicate. */
	value?: string | null;
};

/** Data Warehouse notebook execution data. This compute type does not support compute configuration. */
export type MicrosoftFabricRunDataWarehouseNotebookExecutionData =
	MicrosoftFabricRunNotebookExecutionData & {
		compute?: string | null;
	};

/** Jupyter notebook execution data. */
export type MicrosoftFabricRunJupyterNotebookExecutionData =
	MicrosoftFabricRunNotebookExecutionData & {
		compute?: string | null;
	} & {
		/** The Jupyter notebook execution configuration. */
		computeConfiguration?: MicrosoftFabricJupyterNotebookComputeConfiguration | null;
	};

/** Execution data for the notebook run. */
export type MicrosoftFabricRunNotebookExecutionData = {
	/** The execution engine for the job instance. This value needs to match the language of the notebook. */
	compute?: MicrosoftFabricComputeType | null;
};

/** Execution data for the notebook run. */
export type MicrosoftFabricRunNotebookExecutionDataVariants =
	| MicrosoftFabricRunSparkNotebookExecutionData
	| MicrosoftFabricRunJupyterNotebookExecutionData
	| MicrosoftFabricRunDataWarehouseNotebookExecutionData;

/** Spark notebook execution data. */
export type MicrosoftFabricRunSparkNotebookExecutionData =
	MicrosoftFabricRunNotebookExecutionData & {
		compute?: string | null;
	} & {
		/** The Spark notebook execution configuration. */
		computeConfiguration?: MicrosoftFabricSparkNotebookComputeConfiguration | null;
	};

/** Represents the runtime information of a node. */
export type MicrosoftFabricRuntimeInformation = {
	/** The status of the node. Additional node status may be added over time. Unknown: The status of the node is unknown; Creating: The node is being created; Created: The node has been created; Updating: The node is being updated; Running: The node is running; Paused: The node is paused; Failed: The node has failed; Warning: The node has a warning; Deleting: The node is being deleted; Pausing: The no... */
	status?: string | null;
	/** The error information. */
	error?: MicrosoftFabricErrorInfo | null;
};

/** An object containing the properties of the target S3 compatible data source. */
export type MicrosoftFabricS3Compatible = {
	/** HTTP URL of the S3 compatible endpoint. This endpoint must be able to receive ListBuckets S3 API calls. The URL must be in the non-bucket specific format; no bucket should be specified here. For example: https://s3endpoint.contoso.com */
	location?: string | null;
	/** Specifies a target folder or subfolder within the S3 compatible bucket. For example: /folder */
	subpath?: string | null;
	/** Specifies the target bucket within the S3 compatible location. */
	bucket?: string | null;
	/** A string representing the connection that is bound with the shortcut. The connectionId is a unique identifier used to establish a connection between the shortcut and the target datasource. */
	connectionId?: string | null;
};

/** Represents the properties of an SAP Datasphere source. Connection information (bootstrap server, topic name, and authentication credentials) is returned through the separate source connection API. */
export type MicrosoftFabricSAPDatasphereSourceProperties = {
	[key: string]: MicrosoftFabricJsonValue;
};

/** Represents an SAP Datasphere source response. */
export type MicrosoftFabricSAPDatasphereSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the SAP Datasphere source. */
		properties?: MicrosoftFabricSAPDatasphereSourceProperties | null;
	};

/** A SQL database object. */
export type MicrosoftFabricSQLDatabase = MicrosoftFabricCommonItem & {
	/** The SQLDatabase properties. */
	properties?: MicrosoftFabricSQLDatabaseProperties | null;
};

/** The compute settings for a SQL database. */
export type MicrosoftFabricSQLDatabaseComputeSettings = {
	/** The current maximum vCore ceiling that is fully enforced across the SQL database compute components. */
	maxVCores?: number | null;
	/** The non-empty list of maximum vCore target values supported by this SQL database. */
	supportedMaxVCores?: Array<number> | null;
};

/** SQL database item payload. */
export type MicrosoftFabricSQLDatabaseCreationPayload = {
	/** The creation mode of the SQL database creation. */
	creationMode?: MicrosoftFabricCreationMode | null;
};

/** SQL database item payload. */
export type MicrosoftFabricSQLDatabaseCreationPayloadVariants =
	| MicrosoftFabricNewSQLDatabaseCreationPayload
	| MicrosoftFabricRestoreSQLDatabaseCreationPayload
	| MicrosoftFabricRestoreDeletedDatabaseCreationPayload;

/** The SQL database public definition object. Refer to this article for more details on the structure of the SQL database definition. */
export type MicrosoftFabricSQLDatabaseDefinition = {
	/** The format of the SQL database definition. Supported format: `dacpac` and `sqlproj`. If no format is provided, `dacpac` is used. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricSQLDatabasePublicDefinitionPart> | null;
};

/** The SQL database public definition response. */
export type MicrosoftFabricSQLDatabaseDefinitionResponse = {
	definition?: MicrosoftFabricSQLDatabaseDefinition | null;
};

/** The SQL database properties. */
export type MicrosoftFabricSQLDatabaseProperties = {
	/** The connection string of the database. */
	connectionString?: string | null;
	/** The database name. */
	databaseName?: string | null;
	/** The server fully qualified domain name (FQDN). */
	serverFqdn?: string | null;
	/** ISO 8601 timestamp for the earliest restore point of the database in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	earliestRestorePoint?: string | null;
	/** ISO 8601 timestamp for the latest restore point of the database in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	latestRestorePoint?: string | null;
	/** The backup retention period in days. */
	backupRetentionDays?: number | null;
	/** The collation of the SQL database. */
	collation?: string | null;
};

/** SQL database definition part object. */
export type MicrosoftFabricSQLDatabasePublicDefinitionPart = {
	/** The SQL database public definition part path. Supported SQL database content extensions: `.dacpac` for `dacpac` format; `.sqlproj`, `.sql` for `sqlproj` format. */
	path?: string | null;
	/** The SQL database public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of SQL databases. */
export type MicrosoftFabricSQLDatabases = MicrosoftFabricPaginatedResponse & {
	/** A list of SQL databases. */
	value?: Array<MicrosoftFabricSQLDatabase> | null;
};

/** A SQL endpoint object. */
export type MicrosoftFabricSQLEndpoint = MicrosoftFabricCommonItem;

/** A list of SQL endpoints. */
export type MicrosoftFabricSQLEndpoints = MicrosoftFabricPaginatedResponse & {
	/** A list of SQL endpoints. */
	value?: Array<MicrosoftFabricSQLEndpoint> | null;
};

/** SQL pools configuration response. */
export type MicrosoftFabricSQLPoolsConfigurationResponse = {
	/** Indicates whether the SQL pools configuration is enabled. When set to false, the configuration is disabled but preserved. Re-enabling it restores the previously saved configuration. */
	customSQLPoolsEnabled?: boolean | null;
	/** A list of SQL pool elements. */
	customSQLPools?: Array<MicrosoftFabricCustomSQLPool> | null;
};

/** Azure SQL Server on VM DB CDC source response. */
export type MicrosoftFabricSQLServerOnVMDBCDCSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the SQL Server on VM DB CDC source. */
		properties?: MicrosoftFabricBaseSQLServerCDCSourceProperties | null;
	};

/** Sample data source properties. */
export type MicrosoftFabricSampleDataSourceProperties = {
	/** The sample data type. Additional sample data types may be added over time. YellowTaxi: Yellow Taxi sample data; StockMarket: Stock Market sample data; Bicycles: Bicycles sample data; Buses: Buses sample data; SP500Stocks: S&P 500 Stocks sample data; SemanticModelLogs: Semantic Model Logs sample data. */
	type?: string | null;
};

/** Sample data events source response. */
export type MicrosoftFabricSampleDataSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the sample data events source. */
		properties?: MicrosoftFabricSampleDataSourceProperties | null;
	};

/** Machine learning model endpoint scale rule. Additional ScaleRule types may be added over time. AlwaysOn: Machine learning model endpoint should be AlwaysOn; AllowScaleToZero: Machine learning model endpoint can be scaled to zero after a period of inactivity. */
export type MicrosoftFabricScaleRule = string;

/** Item schedule plan detail settings. */
export type MicrosoftFabricScheduleConfig = {
	/** The type of schedule configuration. Additional types may be added over time. Cron: Triggers a job periodically; Daily: Triggers a job daily; Weekly: Triggers a job weekly; Monthly: Triggers a job monthly. */
	type?: string | null;
	/** The schedule's start date and time in `localTimeZoneId`. Use `YYYY-MM-DDTHH:mm:ss` format without converting to UTC. A `Z` suffix does not override the specified time zone. Avoid nonzero UTC offsets, which can shift the clock time before the time zone is applied. A past start time triggers a job immediately. */
	startDateTime?: string | null;
	/** The schedule's end date and time in `localTimeZoneId`. Use `YYYY-MM-DDTHH:mm:ss` format without converting to UTC. A `Z` suffix does not override the specified time zone. Avoid nonzero UTC offsets, which can shift the clock time before the time zone is applied. This value must be later than `startDateTime`. */
	endDateTime?: string | null;
	/** The time zone identifier registry on local computer for windows, see Default Time Zones */
	localTimeZoneId?: string | null;
};

/** Item schedule plan detail settings. */
export type MicrosoftFabricScheduleConfigVariants =
	| MicrosoftFabricCronScheduleConfig
	| MicrosoftFabricDailyScheduleConfig
	| MicrosoftFabricWeeklyScheduleConfig
	| MicrosoftFabricMonthlyScheduleConfig;

/** Represents the schema of the data. */
export type MicrosoftFabricSchema = {
	/** A list of the columns in the schema. */
	columns?: Array<MicrosoftFabricColumnSchema> | null;
};

/** A namespace scope from the source catalog. */
export type MicrosoftFabricScope = {
	/** The namespace name (leaf segment of the hierarchy). When listing from the root level, the top-level entry is a virtual `(root)` node. */
	name?: string | null;
	/** Full namespace hierarchy as an array. For `Selectable` namespaces, this array can be passed as the `scope` when creating a MirroredCatalog. */
	fullyQualifiedScope?: Array<string> | null;
	/** Indicates whether this namespace can be selected as a `scope`. */
	isSelectable?: MicrosoftFabricIsSelectable | null;
	/** Nested child namespaces. Only populated when `recursive=true`. */
	children?: Array<MicrosoftFabricScope> | null;
};

/** A list of scopes from the source catalog. When listing from the root level (no `parent` specified), the response contains a single virtual `(root)` entry with `fullyQualifiedScope: []` as the top-level item in `value`, with all actual namespaces nested under its `children` array. When `parent` is specified, the child namespaces are returned directly in `value` without the `(root)` wrapper. */
export type MicrosoftFabricScopesResponse = MicrosoftFabricPaginatedResponse & {
	/** A list of namespace scopes. */
	value?: Array<MicrosoftFabricScope> | null;
};

/** Machine learning model endpoint response to score the given input data. */
export type MicrosoftFabricScoreDataResponse = {
	formatType?: MicrosoftFabricFormatType | null;
	orientation?: MicrosoftFabricOrientation | null;
	/** Machine learning predictions represented in the form of Pandas dataset arrays that can include strings, numbers, integers and booleans. */
	predictions?: Array<Array<MicrosoftFabricJsonValue>> | null;
};

/** An immediate child of a section resource. */
export type MicrosoftFabricSectionResourceChild = {
	/** The kind of section resource child. */
	type?: MicrosoftFabricSectionResourceChildType | null;
	/** The complete unescaped logical path without a leading slash. */
	path?: string | null;
};

/** The kind of section resource child. Additional kinds may be added over time. section: A child section; contextRoot: The context root that holds a section's groups; group: A group within a section's context root; context: A context held by a group. */
export type MicrosoftFabricSectionResourceChildType = string;

/** A list of immediate section resources. */
export type MicrosoftFabricSectionResourceChildren =
	MicrosoftFabricPaginatedResponse & {
		/** The immediate section resources. */
		value?: Array<MicrosoftFabricSectionResourceChild> | null;
	};

/** The role held on a section. Additional section roles may be added over time. User: Grants access to the section without curation rights; Curator: Grants access and the ability to configure the section and its descendants. */
export type MicrosoftFabricSectionRole = string;

/** A direct role assignment on a section. */
export type MicrosoftFabricSectionRoleAssignment = {
	/** The assigned identity. The `id` and `type` properties are populated; `displayName` is not returned. */
	principal?: MicrosoftFabricPrincipalVariants | null;
	/** The role the identity holds on the section. */
	role?: MicrosoftFabricSectionRole | null;
};

/** A list of direct role assignments on a section. */
export type MicrosoftFabricSectionRoleAssignmentList =
	MicrosoftFabricPaginatedResponse & {
		/** The direct role assignments. The order is not guaranteed. */
		value?: Array<MicrosoftFabricSectionRoleAssignment> | null;
	};

/** A semantic model object. */
export type MicrosoftFabricSemanticModel = MicrosoftFabricCommonItem;

/** Creation payload for creating a semantic model without a definition. */
export type MicrosoftFabricSemanticModelCreationPayload = {
	/** A list of OneLake table URLs to connect the semantic model to (maximum 100). Each URL must follow one of two formats: `https://onelake.dfs.fabric.microsoft.com/{workspaceId}/{dataItemId}/Tables/{tableName}` for a table in the default `dbo` schema, or `https://onelake.dfs.fabric.microsoft.com/{workspaceId}/{dataItemId}/Tables/{schemaName}/{tableName}` for a table in an explicit custom schema. UR... */
	oneLakeTables?: Array<string> | null;
};

/** Semantic model public definition object. Refer to this article for more details on the structure of the Semantic model definition. */
export type MicrosoftFabricSemanticModelDefinition = {
	/** The format of the semantic model definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricSemanticModelDefinitionPart> | null;
};

/** Options that apply when creating a semantic model with a definition or updating a semantic model's definition. */
export type MicrosoftFabricSemanticModelDefinitionOptions = {
	/** Whether to allow purging the semantic model's existing data when applying the updated definition. Some definition changes require existing data to be cleared; set this to true to allow those changes to proceed, in which case any data that can't be retained under the new definition is purged. After the operation completes, refresh the semantic model to reload the data. Default value is false. */
	allowPurgeData?: boolean | null;
};

/** Semantic model definition part object. */
export type MicrosoftFabricSemanticModelDefinitionPart = {
	/** The semantic model part path. */
	path?: string | null;
	/** The semantic model part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Semantic model public definition response. */
export type MicrosoftFabricSemanticModelDefinitionResponse = {
	definition?: MicrosoftFabricSemanticModelDefinition | null;
};

/** A Fabric semantic model. */
export type MicrosoftFabricSemanticModelReference =
	MicrosoftFabricContextReference & {
		itemType?: string | null;
	} & {
		/** The identifiers for the Fabric semantic model. */
		identifiers?: MicrosoftFabricFabricItemIdentifiers | null;
	};

/** A list of semantic models. */
export type MicrosoftFabricSemanticModels = MicrosoftFabricPaginatedResponse & {
	/** A list of semantic models. */
	value?: Array<MicrosoftFabricSemanticModel> | null;
};

/** A semantic view authored inside a lakehouse. */
export type MicrosoftFabricSemanticView = {
	/** The name of the semantic view. */
	name?: string | null;
};

/** A non-fatal issue encountered while publishing a semantic view. */
export type MicrosoftFabricSemanticViewPublishWarning = {
	/** The stable, machine-readable warning code. */
	code?: string | null;
	/** The human-readable, localizable description of the warning. */
	message?: string | null;
	/** The authored source file related to the warning. */
	sourcePath?: string | null;
	/** The line within the authored source file related to the warning. */
	line?: number | null;
	/** The column within the authored source file line related to the warning. */
	column?: number | null;
};

/** A list of semantic views. */
export type MicrosoftFabricSemanticViews = MicrosoftFabricPaginatedResponse & {
	/** The semantic views under the lakehouse on this page. */
	value?: Array<MicrosoftFabricSemanticView> | null;
};

/** Represents a sensitivity label applied to an item. */
export type MicrosoftFabricSensitivityLabel = {
	/** The sensitivity label ID. */
	id?: string | null;
};

/** The strategy for applying the sensitivity label. The default value is ApplyOrFail. Additional types may be added over time. ApplyOrFail: Apply the sensitivity label or fail the operation if it cannot be applied; Ignore: Ignore the sensitivity label if it cannot be applied and proceed with the operation without applying the label. */
export type MicrosoftFabricSensitivityLabelApplyStrategy = string;

/** The sensitivity label settings. */
export type MicrosoftFabricSensitivityLabelSettings = {
	/** The sensitivity label ID. */
	labelId?: string | null;
	/** The strategy for applying the sensitivity label. */
	sensitivityLabelApplyStrategy?: MicrosoftFabricSensitivityLabelApplyStrategy | null;
};

/** Serialization information. */
export type MicrosoftFabricSerializationInfo = {
	/** The serialization type. */
	type?: MicrosoftFabricSerializationType | null;
};

/** Serialization information. */
export type MicrosoftFabricSerializationInfoVariants =
	| MicrosoftFabricJsonSerializationInfo
	| MicrosoftFabricCsvSerializationInfo
	| MicrosoftFabricAvroSerializationInfo;

/** The serialization type. Additional serialization types may be added over time. Avro: The serialization type is Avro; Json: The serialization type is JSON; Csv: The serialization type is CSV. */
export type MicrosoftFabricSerializationType = string;

/** Credentials for ServicePrincipal CredentialType. */
export type MicrosoftFabricServicePrincipalCredentials =
	MicrosoftFabricCredentials & {
		credentialType?: string | null;
	} & {
		/** The tenant ID of the service principal. */
		tenantId?: string | null;
		/** The client ID of the service principal. */
		servicePrincipalClientId?: string | null;
		/** The secret of the service principal. Use servicePrincipalSecret or servicePrincipalSecretReference. You can't use both at the same time. */
		servicePrincipalSecret?: string | null;
		/** The reference to a service principal secret stored in Azure Key Vault. Use servicePrincipalSecret or servicePrincipalSecretReference. You can't use both at the same time. */
		servicePrincipalSecretReference?: MicrosoftFabricKeyVaultSecretReference | null;
	};

/** Represents a Microsoft Entra service principal. */
export type MicrosoftFabricServicePrincipalPrincipal =
	MicrosoftFabricPrincipal & {
		type?: string | null;
	} & {
		/** Service principal specific details. Applicable when the principal type is `ServicePrincipal`. */
		servicePrincipalDetails?: {
			/** The service principal's Microsoft Entra AppId. */
			aadAppId?: string | null;
		} | null;
	};

/** Represents a service principal profile. */
export type MicrosoftFabricServicePrincipalProfilePrincipal =
	MicrosoftFabricPrincipal & {
		type?: string | null;
	} & {
		/** Service principal profile details. Applicable when the principal type is `ServicePrincipalProfile`. */
		servicePrincipalProfileDetails?: {
			/** The service principal profile's parent principal. */
			parentPrincipal?: MicrosoftFabricPrincipalVariants | null;
		} | null;
	};

/** Represents the session source. Additional source types may be added over time. Created: The session is created by the current notebook job instance; Attached: The current notebook job instance is attached to an existing session. */
export type MicrosoftFabricSessionSource = string;

export type MicrosoftFabricSessionWindow = MicrosoftFabricGroupByWindow & {
	type?: string | null;
} & {
	/** The properties for a session window. */
	properties?: MicrosoftFabricSessionWindowProperties | null;
};

/** Properties for a session window. */
export type MicrosoftFabricSessionWindowProperties = {
	maxDuration?: MicrosoftFabricOperatorCommonDuration | null;
	timeout?: MicrosoftFabricOperatorCommonDuration | null;
	partitionBy?: MicrosoftFabricColumnReferenceExpression | null;
};

/** A share object. */
export type MicrosoftFabricShare = MicrosoftFabricCommonItem & {
	/** The share properties. */
	properties?: MicrosoftFabricShareProperties | null;
};

/** The representation in which an asset is shared. Additional ShareAsType values may be added over time. MirroredOneLake: The asset is shared as a OneLake mirrored item; Self: The asset is shared as its own native Fabric item type. */
export type MicrosoftFabricShareAsType = string;

/** An asset included in a share. */
export type MicrosoftFabricShareAsset = {
	/** A reference to the shared Fabric item. */
	item?: MicrosoftFabricItemReferenceVariants | null;
	/** The resolved type of the shared Fabric item. */
	itemType?: MicrosoftFabricItemType | null;
	/** The resolved display name of the shared Fabric item. */
	displayName?: string | null;
	/** The representation in which the asset is shared. */
	shareAs?: MicrosoftFabricShareAsType | null;
	/** The date and time when the asset was added, in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	addedDateTime?: string | null;
};

/** An asset to add to a share. */
export type MicrosoftFabricShareAssetForCreation = {
	/** A reference to the Fabric item to share. The item must be in the share's workspace. */
	item?: MicrosoftFabricItemReferenceById | null;
	/** The representation in which to share the asset. The default is `Self`. */
	shareAs?: MicrosoftFabricShareAsType | null;
};

/** A list of share assets. */
export type MicrosoftFabricShareAssets = MicrosoftFabricPaginatedResponse & {
	/** A list of share assets. */
	value?: Array<MicrosoftFabricShareAsset> | null;
};

/** The share public definition object. Refer to this article for more details on the structure of the Share definition. */
export type MicrosoftFabricShareDefinition = {
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricShareDefinitionPart> | null;
};

/** A share definition part object. */
export type MicrosoftFabricShareDefinitionPart = {
	/** The share definition part path. */
	path?: string | null;
	/** The share definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** The share public definition response. */
export type MicrosoftFabricShareDefinitionResponse = {
	/** The share public definition. */
	definition?: MicrosoftFabricShareDefinition | null;
};

/** A share expiration policy. */
export type MicrosoftFabricShareExpirationPolicy =
	MicrosoftFabricSharePolicy & {
		type?: string | null;
	} & {
		/** The expiration policy properties. */
		properties?: MicrosoftFabricShareExpirationPolicyProperties | null;
	};

/** A share expiration policy to add to a share. */
export type MicrosoftFabricShareExpirationPolicyForCreation =
	MicrosoftFabricSharePolicyForCreation & {
		type?: string | null;
	} & {
		/** The expiration policy properties. */
		properties?: MicrosoftFabricShareExpirationPolicyProperties | null;
	};

/** The properties of a share expiration policy. */
export type MicrosoftFabricShareExpirationPolicyProperties = {
	/** The expiration date and time for the share, in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	expirationDateTime?: string | null;
};

/** A list of share policies. */
export type MicrosoftFabricSharePolicies = MicrosoftFabricPaginatedResponse & {
	/** A list of share policies. */
	value?: Array<MicrosoftFabricSharePolicyVariants> | null;
};

/** A policy governing a share. */
export type MicrosoftFabricSharePolicy = {
	/** The system-assigned policy ID. */
	id?: string | null;
	/** The policy type. */
	type?: MicrosoftFabricSharePolicyType | null;
};

/** A policy to add to a share. */
export type MicrosoftFabricSharePolicyForCreation = {
	/** The policy type. */
	type?: MicrosoftFabricSharePolicyType | null;
};

/** A policy to add to a share. */
export type MicrosoftFabricSharePolicyForCreationVariants =
	MicrosoftFabricShareExpirationPolicyForCreation;

/** The type of a share policy. Additional SharePolicyType values may be added over time. ShareExpiration: The policy sets an expiration date and time for the share. */
export type MicrosoftFabricSharePolicyType = string;

/** A policy governing a share. */
export type MicrosoftFabricSharePolicyVariants =
	MicrosoftFabricShareExpirationPolicy;

/** A recipient's preview of a share. */
export type MicrosoftFabricSharePreview = {
	/** The producer share ID. */
	shareId?: string | null;
	/** The recipient identity matched to the caller. */
	recipient?: MicrosoftFabricShareRecipientIdentityVariants | null;
	/** The items included in the share. */
	items?: Array<MicrosoftFabricSharePreviewItem> | null;
	/** The producer tenant details. */
	producerTenantDetails?: MicrosoftFabricProducerTenantDetails | null;
	/** The policies attached to the share. */
	sharePolicies?: Array<MicrosoftFabricSharePolicyVariants> | null;
	/** The date and time when the share was shared with the recipient, in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	sharedDateTime?: string | null;
};

/** An item included in a share preview. */
export type MicrosoftFabricSharePreviewItem = {
	/** A reference to the shared Fabric item. */
	item?: MicrosoftFabricItemReferenceVariants | null;
	/** The type of the shared Fabric item. */
	itemType?: MicrosoftFabricItemType | null;
	/** The display name of the shared Fabric item. */
	displayName?: string | null;
	/** The representation in which the asset is shared. */
	shareAs?: MicrosoftFabricShareAsType | null;
};

/** The system-generated share properties. */
export type MicrosoftFabricShareProperties = {
	/** The service-generated invitation URL. This property is available once the share has content and may be omitted for a newly created empty share. */
	invitationUrl?: string | null;
	/** The current status of the share. Additional ShareStatus values may be added over time. Active: The share is in its normal, non-expired lifecycle state. A share is active from creation, including when it is empty and doesn't have an invitation URL; Expired: The share's expiration policy elapsed and the share no longer grants access. */
	shareStatus?: string | null;
	/** The sequential, monotonically increasing share revision. The revision starts as the four-digit, zero-padded value `0001`, may grow beyond four digits, and increments whenever assets, recipients, or policies change. */
	shareVersion?: string | null;
};

/** A recipient of a share. */
export type MicrosoftFabricShareRecipient = {
	/** The recipient identity. */
	recipient?: MicrosoftFabricShareRecipientIdentityVariants | null;
	/** The recipient's invitation acceptance status. */
	invitationAcceptanceStatus?: MicrosoftFabricInvitationAcceptanceStatus | null;
	/** The date and time when the recipient was added, in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	addedDateTime?: string | null;
	/** The date and time when the recipient accepted the invitation, in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. Omitted until the invitation is accepted. */
	invitationAcceptedDateTime?: string | null;
};

/** The identity of a share recipient. */
export type MicrosoftFabricShareRecipientIdentity = {
	/** The share recipient type. */
	type?: MicrosoftFabricShareRecipientType | null;
};

/** The identity of a share recipient. */
export type MicrosoftFabricShareRecipientIdentityVariants =
	| MicrosoftFabricShareUserRecipient
	| MicrosoftFabricShareServicePrincipalRecipient;

/** The type of a share recipient. Additional ShareRecipientType values may be added over time. User: The recipient is a Microsoft Entra user; ServicePrincipal: The recipient is a Microsoft Entra service principal. */
export type MicrosoftFabricShareRecipientType = string;

/** A list of share recipients. */
export type MicrosoftFabricShareRecipients =
	MicrosoftFabricPaginatedResponse & {
		/** A list of share recipients. */
		value?: Array<MicrosoftFabricShareRecipient> | null;
	};

/** A service principal recipient identified by principal ID and tenant ID. */
export type MicrosoftFabricShareServicePrincipalRecipient =
	MicrosoftFabricShareRecipientIdentity & {
		type?: string | null;
	} & {
		/** The object ID of the service principal. */
		principalId?: string | null;
		/** The service principal's home tenant ID. */
		tenantId?: string | null;
	};

/** Represents a Share Subscription. */
export type MicrosoftFabricShareSubscription = MicrosoftFabricCommonItem & {
	/** Contains the Share Subscription properties. */
	properties?: MicrosoftFabricShareSubscriptionProperties | null;
};

/** Contains the creation payload for a Share Subscription. */
export type MicrosoftFabricShareSubscriptionCreationPayload = {
	/** The IQShare invitation URL used to bind the Share Subscription to the producer offer. */
	invitationUrl?: string | null;
};

/** An expiration policy for a Share Subscription. */
export type MicrosoftFabricShareSubscriptionExpirationPolicy =
	MicrosoftFabricShareSubscriptionPolicy & {
		type?: string | null;
	} & {
		/** The point in time, strictly in the future, at which the caller's access to the shared content ends, in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
		expirationDateTime?: string | null;
	};

/** A governance policy for a Share Subscription. */
export type MicrosoftFabricShareSubscriptionPolicy = {
	/** The policy ID. */
	id?: string | null;
	/** The policy type. */
	type?: MicrosoftFabricShareSubscriptionPolicyType | null;
};

/** The Share Subscription policy type. Additional ShareSubscriptionPolicyType types may be added over time. Expiration: The subscription's access to the shared content ends at a specific UTC point in time. */
export type MicrosoftFabricShareSubscriptionPolicyType = string;

/** A governance policy for a Share Subscription. */
export type MicrosoftFabricShareSubscriptionPolicyVariants =
	MicrosoftFabricShareSubscriptionExpirationPolicy;

/** Contains the identity details of the producer tenant. */
export type MicrosoftFabricShareSubscriptionProducerTenantDetails = {
	/** The producer tenant ID. */
	tenantId?: string | null;
	/** The producer tenant display name. */
	displayName?: string | null;
	/** The producer tenant verified domain name. */
	verifiedDomainName?: string | null;
};

/** The Share Subscription properties. */
export type MicrosoftFabricShareSubscriptionProperties = {
	/** The consumer-side lifecycle status of the Share Subscription. Additional ShareSubscriptionStatus types may be added over time. Pending: The subscription is bound to the producer offer, but its shared content is not yet provisioned; Active: The shared content is provisioned and accessible; Revoked: The producer withdrew the share; Expired: The invitation or share is no longer valid. */
	status?: string | null;
	/** The identity details of the producer tenant offering the shared content. This property is returned only when getting a Share Subscription and is excluded when listing Share Subscriptions. */
	producerTenantDetails?: MicrosoftFabricShareSubscriptionProducerTenantDetails | null;
	/** The zero-padded producer content version that the subscription last synchronized. The value is null until the first synchronization. */
	shareVersion?: string | null;
};

/** Contains a list of Share Subscriptions. */
export type MicrosoftFabricShareSubscriptions =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Share Subscriptions. */
		value?: Array<MicrosoftFabricShareSubscription> | null;
	};

/** A user recipient identified by either a user principal name or an email address. */
export type MicrosoftFabricShareUserRecipient =
	MicrosoftFabricShareRecipientIdentity & {
		type?: string | null;
	} & {
		/** The recipient's Microsoft Entra user principal name. Supply either this property or `email`, but not both. */
		userPrincipalName?: string | null;
		/** The recipient's email address. Supply either this property or `userPrincipalName`, but not both. */
		email?: string | null;
		/** The recipient's home tenant ID. */
		tenantId?: string | null;
	};

/** A connection that connects through the cloud. */
export type MicrosoftFabricShareableCloudConnection =
	MicrosoftFabricConnection & {
		connectivityType?: string | null;
	} & {
		/** Allow this connection to be utilized with either on-premises data gateways or VNet data gateways. */
		allowConnectionUsageInGateway?: boolean | null;
		/** Allow this connection to be used with items that allow user-controlled code such as Notebook. */
		allowUsageInUserControlledCode?: boolean | null;
	};

/** Credentials for SharedAccessSignature CredentialType. */
export type MicrosoftFabricSharedAccessSignatureCredentials =
	MicrosoftFabricCredentials & {
		credentialType?: string | null;
	} & {
		/** The token. Use token or tokenReference. You can't use both at the same time. */
		token?: string | null;
		/** The reference to a token stored in Azure Key Vault. Use token or tokenReference. You can't use both at the same time. */
		tokenReference?: MicrosoftFabricKeyVaultSecretReference | null;
	};

/** A list of shares. */
export type MicrosoftFabricShares = MicrosoftFabricPaginatedResponse & {
	/** A list of shares. */
	value?: Array<MicrosoftFabricShare> | null;
};

/** Specifies the type of sharing link that is required to be deleted for each Fabric item. Additional sharing link types may be added over time. OrgLink: The sharing link grants access to entire organization (default value). */
export type MicrosoftFabricSharingLinkType = string;

/** The status of removal of sharing links. Additional `SharingLinksRemovalStatus` types may be added over time. NotFound: The Fabric item ID, label or type wasn't found; Succeeded: All sharing links were removed. */
export type MicrosoftFabricSharingLinksRemovalStatus = string;

/** An object representing a reference that points to other storage locations which can be internal or external to OneLake. Shortcut is defined by name, path where the shortcut is created and target specifying the target storage location. */
export type MicrosoftFabricShortcut = {
	/** A string representing the full path where the shortcut is created, including either "Files" or "Tables". */
	path?: string | null;
	/** Name of the shortcut. */
	name?: string | null;
	/** An object that contains the target datasource, and must specify exactly one of the supported destinations. */
	target?: MicrosoftFabricPlatformTarget | null;
	/** An object that contains the transform name and its corresponding properties to be applied to target data, and must specify exactly one of the supported transformations. */
	transform?: MicrosoftFabricTransformVariants | null;
};

/** Request payload for shortcut creation */
export type MicrosoftFabricShortcutCreationPayload =
	MicrosoftFabricExternalDataShareAcceptRequestPayload & {
		payloadType?: string | null;
	} & {
		/** A full path in a data item, in which to create the shortcut pointing to the external data. A valid path to accept an external data share in must start with "Files/" or "Tables/". For example, these paths are valid: * "Files/" * "Files/MyFolder1" * "Tables/" */
		path?: string | null;
		/** A list of definitions for creating the external data share shortcuts. */
		createShortcutRequests?: Array<MicrosoftFabricCreateExternalDataShareShortcutRequest> | null;
	};

/** Shortcut KQL database item creation payload */
export type MicrosoftFabricShortcutDatabaseCreationPayload =
	MicrosoftFabricKQLDatabaseCreationPayload & {
		databaseType?: string | null;
	} & {
		/** The URI of the source Eventhouse or Azure Data Explorer cluster */
		sourceClusterUri?: string | null;
		/** The name of the database to follow in the source Eventhouse or Azure Data Explorer cluster. */
		sourceDatabaseName?: string | null;
		/** Invitation token to follow the source database */
		invitationToken?: string | null;
	};

/** An object representing a reference that points to other storage locations which can be internal or external to OneLake. Shortcut is defined by name, path where the shortcut is created and target specifying the target storage location. */
export type MicrosoftFabricShortcutTransformFlagged =
	MicrosoftFabricShortcut & {
		/** Determines whether this shortcut is a transform shortcut. True - A shortcut transform, False - A regular shortcut. You can get the shortcut transform properties using Get Shortcut. */
		isShortcutTransform?: boolean | null;
	};

/** Target type of the shortcut. String value representing one of the supported datasources. Additional `ShortcutType` types may be added over time. OneLake: Specifies target properties for OneLake datasource; AmazonS3: Specifies target properties for Amazon S3 datasource; AdlsGen2: Specifies target properties for AdlsGen2 datasource; GoogleCloudStorage: Specifies target properties for GoogleCloudS... */
export type MicrosoftFabricShortcutType = string;

export type MicrosoftFabricShortcuts = MicrosoftFabricPaginatedResponse & {
	/** A list of shortcuts. */
	value?: Array<MicrosoftFabricShortcutTransformFlagged> | null;
};

/** Shutdown policy. Additional `ShutdownPolicy` types may be added over time. AlwaysOn: Always on; OneHourInactivity: Shutdown after one hour of inactivity. */
export type MicrosoftFabricShutdownPolicy = string;

/** The single sign-on type of the connection. Additional single sign on types may be added over time. None: Connection does not use single sign-on to connect; Kerberos: Connection uses Kerberos single sign-on to connect; MicrosoftEntraID: Connection uses Microsoft Entra ID single sign-on to connect; SecurityAssertionMarkupLanguage: Connection uses Security Assertion Markup Language (SAML) single s... */
export type MicrosoftFabricSingleSignOnType = string;

/** Identifiers for a referenced SharePoint site. */
export type MicrosoftFabricSiteIdentifiers = {
	/** The SharePoint site ID in its Work IQ form. */
	siteId?: string | null;
};

/** A SharePoint site. */
export type MicrosoftFabricSiteReference = MicrosoftFabricContextReference & {
	itemType?: string | null;
} & {
	/** The identifiers for the SharePoint site. */
	identifiers?: MicrosoftFabricSiteIdentifiers | null;
};

export type MicrosoftFabricSlidingWindow = MicrosoftFabricGroupByWindow & {
	type?: string | null;
} & {
	/** The properties for a sliding window. */
	properties?: MicrosoftFabricSlidingWindowProperties | null;
};

/** Properties for a sliding window. */
export type MicrosoftFabricSlidingWindowProperties = {
	duration?: MicrosoftFabricOperatorCommonDuration | null;
};

/** Represents a snapshot select statement override for a specific table. */
export type MicrosoftFabricSnapshotSelectStatementOverrideItem = {
	/** The table name. */
	tableName?: string | null;
	/** The custom SELECT statement to use for the initial snapshot. */
	selectStatement?: string | null;
};

export type MicrosoftFabricSnapshotWindow = MicrosoftFabricGroupByWindow & {
	type?: string | null;
} & {
	/** The properties for a snapshot window. */
	properties?: MicrosoftFabricSnapshotWindowProperties | null;
};

/** Properties for a snapshot window. */
export type MicrosoftFabricSnapshotWindowProperties = {
	[key: string]: MicrosoftFabricJsonValue;
};

/** A Snowflake Database item. */
export type MicrosoftFabricSnowflakeDatabase = MicrosoftFabricCommonItem & {
	/** The Snowflake Database properties. */
	properties?: MicrosoftFabricSnowflakeDatabaseProperties | null;
};

/** The creation payload for the Snowflake Database. */
export type MicrosoftFabricSnowflakeDatabaseCreationPayload = {
	/** The Snowflake database name. */
	snowflakeDatabaseName?: string | null;
	/** The connection ID for the Snowflake Database. */
	connectionId?: string | null;
};

/** Snowflake Database public definition object. Refer to this article for more details on the structure of the Snowflake Database definition. */
export type MicrosoftFabricSnowflakeDatabaseDefinition = {
	/** The format of the snowflake database definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricSnowflakeDatabaseDefinitionPart> | null;
};

/** Snowflake Database definition part object. */
export type MicrosoftFabricSnowflakeDatabaseDefinitionPart = {
	/** The Snowflake Database part path. */
	path?: string | null;
	/** The Snowflake Database part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** Snowflake Database public definition response. */
export type MicrosoftFabricSnowflakeDatabaseDefinitionResponse = {
	definition?: MicrosoftFabricSnowflakeDatabaseDefinition | null;
};

/** The Snowflake Database properties. */
export type MicrosoftFabricSnowflakeDatabaseProperties = {
	/** The Snowflake account URL. */
	snowflakeAccountURL?: string | null;
	/** The Snowflake database name. */
	snowflakeDatabaseName?: string | null;
	/** The connection ID for the Snowflake Database. */
	connectionId?: string | null;
	/** OneLake path to the Snowflake Database tables directory. */
	onelakeTablesPath?: string | null;
	/** OneLake path to the Snowflake Database files directory. */
	snowflakeVolumePath?: string | null;
	/** The default schema name for the Snowflake Database. */
	defaultSchema?: string | null;
	/** An object containing the properties of the SQL endpoint. */
	sqlEndpointProperties?: MicrosoftFabricSnowflakeDatabaseSqlEndpointProperties | null;
};

/** An object containing the properties of the SQL endpoint. */
export type MicrosoftFabricSnowflakeDatabaseSqlEndpointProperties = {
	/** SQL endpoint ID. */
	id?: string | null;
	/** SQL endpoint connection string. */
	connectionString?: string | null;
	/** SQL endpoint provisioning status. Additional statuses may be added over time. NotStarted: The SQL endpoint provisioning is not started yet; InProgress: The SQL endpoint provisioning is currently in progress; Success: The SQL endpoint has been successfully provisioned; Failed: The SQL endpoint provisioning has failed. */
	provisioningStatus?: string | null;
};

/** A list of Snowflake Databases. */
export type MicrosoftFabricSnowflakeDatabases =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Snowflake Databases. */
		value?: Array<MicrosoftFabricSnowflakeDatabase> | null;
	};

/** Solace PubSub queue source properties. */
export type MicrosoftFabricSolacePubSubQueueSourceProperties =
	MicrosoftFabricSolacePubSubSourceProperties & {
		pubSubType?: string | null;
	} & {
		/** The Solace PubSub queue name. */
		queue?: string | null;
	};

/** Solace PubSub source properties. */
export type MicrosoftFabricSolacePubSubSourceProperties = {
	/** The Solace PubSub data connection identifier. */
	dataConnectionId?: string | null;
	/** The Solace PubSub type. Topics: The Solace PubSub topics type; Queue: The Solace PubSub queue type. */
	pubSubType?: string | null;
	/** The Solace PubSub message VPN name. */
	messageVpnName?: string | null;
	/** Indicates whether to map user properties from Solace message to Kafka record headers. */
	mapUserProperties?: boolean | null;
	/** Indicates whether to map Solace standard message properties to Kafka record headers. */
	mapSolaceProperties?: boolean | null;
	/** The TLS and mutual TLS settings for the Solace PubSub connection. */
	tlsSettings?: MicrosoftFabricTLSSettings | null;
};

/** Solace PubSub source properties. */
export type MicrosoftFabricSolacePubSubSourcePropertiesVariants =
	| MicrosoftFabricSolacePubSubTopicsSourceProperties
	| MicrosoftFabricSolacePubSubQueueSourceProperties;

/** Solace PubSub source response. */
export type MicrosoftFabricSolacePubSubSourceResponse =
	MicrosoftFabricSourceResponse & {
		type?: string | null;
	} & {
		/** The properties of the Solace PubSub source. */
		properties?: MicrosoftFabricSolacePubSubSourcePropertiesVariants | null;
	};

/** Solace PubSub topics source properties. */
export type MicrosoftFabricSolacePubSubTopicsSourceProperties =
	MicrosoftFabricSolacePubSubSourceProperties & {
		pubSubType?: string | null;
	} & {
		/** The Solace PubSub topics. */
		topics?: Array<string> | null;
	};

/** Represents an Eventstream source response. */
export type MicrosoftFabricSourceResponse = MicrosoftFabricBaseSource &
	MicrosoftFabricRuntimeInformation & {
		/** The type of the source. */
		type?: MicrosoftFabricSourceType | null;
	};

/** Represents an Eventstream source response. */
export type MicrosoftFabricSourceResponseVariants =
	| MicrosoftFabricBusinessEventsSourceResponse
	| MicrosoftFabricAzureEventGridNamespaceSourceResponse
	| MicrosoftFabricAzureEventHubSourceResponse
	| MicrosoftFabricAzureEventHubExtendedSourceResponse
	| MicrosoftFabricAzureIoTHubSourceResponse
	| MicrosoftFabricAzureIoTHubExtendedSourceResponse
	| MicrosoftFabricAzureBlobStorageEventsSourceResponse
	| MicrosoftFabricAzureServiceBusSourceResponse
	| MicrosoftFabricCustomEndpointSourceResponse
	| MicrosoftFabricCustomStreamConnectorSourceResponse
	| MicrosoftFabricSAPDatasphereSourceResponse
	| MicrosoftFabricCriblSourceResponse
	| MicrosoftFabricFabricAnomalyDetectionEventsSourceResponse
	| MicrosoftFabricFabricCapacityOperationEventsSourceResponse
	| MicrosoftFabricFabricCapacityOverviewEventsSourceResponse
	| MicrosoftFabricSampleDataSourceResponse
	| MicrosoftFabricSolacePubSubSourceResponse
	| MicrosoftFabricAmazonKinesisSourceResponse
	| MicrosoftFabricAmazonMSKKafkaSourceResponse
	| MicrosoftFabricApacheKafkaSourceResponse
	| MicrosoftFabricConfluentCloudSourceResponse
	| MicrosoftFabricAzureCosmosDBCDCSourceResponse
	| MicrosoftFabricAzureDataExplorerSourceResponse
	| MicrosoftFabricAzureSQLDBCDCSourceResponse
	| MicrosoftFabricAzureSQLMIDBCDCSourceResponse
	| MicrosoftFabricSQLServerOnVMDBCDCSourceResponse
	| MicrosoftFabricMySQLCDCSourceResponse
	| MicrosoftFabricPostgreSQLCDCSourceResponse
	| MicrosoftFabricRealTimeWeatherSourceResponse
	| MicrosoftFabricReferenceLakehouseSourceResponse
	| MicrosoftFabricGooglePubSubSourceResponse
	| MicrosoftFabricHttpSourceResponse
	| MicrosoftFabricLakehouseChangeFeedSourceResponse
	| MicrosoftFabricMirroredDatabaseChangeFeedSourceResponse
	| MicrosoftFabricMongoDBCDCSourceResponse
	| MicrosoftFabricMqttSourceResponse
	| MicrosoftFabricOracleDBCDCSourceResponse
	| MicrosoftFabricFabricJobEventsSourceResponse
	| MicrosoftFabricFabricOneLakeEventsSourceResponse
	| MicrosoftFabricFabricWorkspaceItemEventsSourceResponse;

/** Represents the type of the source. Additional SourceType types may be added over time. */
export type MicrosoftFabricSourceType = string;

/** Common Spark compute configuration properties. */
export type MicrosoftFabricSparkComputeConfiguration = {
	/** The driver memory allocation including the unit suffix, for example `7g` or `28g`. */
	driverMemory?: string | null;
	/** The number of CPU cores allocated to the driver. */
	driverCores?: number | null;
	/** The executor memory allocation including the unit suffix, for example `7g` or `28g`. */
	executorMemory?: string | null;
	/** The number of CPU cores allocated to each executor. */
	executorCores?: number | null;
};

/** The Spark configuration for a pool activation. */
export type MicrosoftFabricSparkConfiguration =
	MicrosoftFabricSparkComputeConfiguration & {
		/** The number of executors. */
		numExecutors?: number | null;
		/** Whether dynamic allocation was enabled for the activation. When `false`, the activation used a fixed executor count from `numExecutors` and no dynamic scaling was applied. */
		isDynamicAllocationEnabled?: boolean | null;
	};

/** Dynamic executor allocation proerties. */
export type MicrosoftFabricSparkDynamicExecutorAllocationProperties = {
	/** The status of the dynamic executor allocation. False - Disabled, true - Enabled. */
	enabled?: boolean | null;
	/** The minimum executors. */
	minExecutors?: number | null;
	/** The maximum executors. */
	maxExecutors?: number | null;
};

/** Properties of an environment. */
export type MicrosoftFabricSparkEnvironmentProperties = {
	/** The name of the default environment. Empty string indicated there is no workspace default environment. */
	name?: string | null;
	/** Runtime version. For example: 1.3 */
	runtimeVersion?: string | null;
};

/** A spark job definition object. */
export type MicrosoftFabricSparkJobDefinition = MicrosoftFabricCommonItem & {
	/** The spark job definition properties. */
	properties?: MicrosoftFabricSparkJobDefinitionProperties | null;
};

/** Spark job definition public definition response. */
export type MicrosoftFabricSparkJobDefinitionDefinitionResponse = {
	definition?: MicrosoftFabricSparkJobDefinitionPublicDefinition | null;
};

/** The format of the request. Can be either `SparkJobDefinitionV1` or `SparkJobDefinitionV2`. Additional Format types may be added over time. SparkJobDefinitionV1: The default format for spark job definitions. Does not support Main/Libs file parts. Refer to SparkJobDefinitionV1 article for more details; SparkJobDefinitionV2: The new format for spark job definitions. Supports Main/Libs file parts. ... */
export type MicrosoftFabricSparkJobDefinitionFormat = string;

/** The spark job definition properties. */
export type MicrosoftFabricSparkJobDefinitionProperties = {
	/** OneLake path to the SparkJobDefinition root directory. */
	oneLakeRootPath?: string | null;
};

/** Spark job definition public definition object. Refer to this article for more details on the structure of the Spark job definition. */
export type MicrosoftFabricSparkJobDefinitionPublicDefinition = {
	format?: MicrosoftFabricSparkJobDefinitionFormat | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricSparkJobDefinitionPublicDefinitionPart> | null;
};

/** Spark job definition definition part object. */
export type MicrosoftFabricSparkJobDefinitionPublicDefinitionPart = {
	/** The spark job definition public definition part path. */
	path?: string | null;
	/** The spark job definition public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of spark job definitions. */
export type MicrosoftFabricSparkJobDefinitions =
	MicrosoftFabricPaginatedResponse & {
		/** A list of spark job definitions. */
		value?: Array<MicrosoftFabricSparkJobDefinition> | null;
	};

/** Properties of a Spark job. */
export type MicrosoftFabricSparkJobsProperties = {
	/** Reserve maximum cores for active Spark jobs. When this setting is enabled, your Fabric capacity reserves the maximum number of cores needed for active Spark jobs, ensuring job reliability by making sure that cores are available if a job scales up. When this setting is disabled, jobs are started based on the minimum number of cores needed, letting more jobs run at the same time. For more informa... */
	conservativeJobAdmissionEnabled?: boolean | null;
	/** Time to terminate inactive Spark sessions. The maximum is 14 days. */
	sessionTimeoutInMinutes?: number | null;
};

/** Spark libraries. */
export type MicrosoftFabricSparkLibraries = {
	/** Publish state. Additional state types may be added over time. Waiting: Environment publish is in waiting state; Running: Environment publish is in running state; Cancelling: Environment publish is in cancelling state; Cancelled: Environment publish is in cancelled state; Failed: Environment publish is in failed state; Success: Environment publish is in success state. */
	state?: string | null;
};

/** Node size. Additional `NodeSize` types may be added over time. Small: Small node size; Medium: Medium node size; Large: Large node size; XLarge: XLarge node size; XXLarge: XXLarge node size. */
export type MicrosoftFabricSparkNodeSize = string;

/** Spark notebook livy session details. */
export type MicrosoftFabricSparkNotebookActivityDetails = {
	/** A Spark application ID is a unique identifier assigned to each Apache Spark application. It also appears in the Spark UI. */
	sparkApplicationId?: string | null;
	/** Name of the Livy session. */
	livyName?: string | null;
	/** ID of the item creator. When `isHighConcurrency` is set to `true` this value might be different than `itemId`. */
	creatorItem?: MicrosoftFabricItemReferenceById | null;
	/** Name of the item. */
	itemName?: string | null;
	/** Current state of the job. */
	jobType?: MicrosoftFabricLivySessionJobType | null;
	/** Timestamp when the job was submitted in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	submittedDateTime?: string | null;
	/** Timestamp when the job started in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	startDateTime?: string | null;
	/** Timestamp when the job ended in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	endDateTime?: string | null;
	/** Flag indicating high concurrency. */
	isHighConcurrency?: boolean | null;
	/** Reason for the job cancellation. */
	cancellationReason?: string | null;
	/** ID of the capacity. */
	capacityId?: string | null;
	/** Name of the operation. Possible values include: _Notebook run_, _Notebook HC run_ and _Notebook pipeline run_. */
	operationName?: string | null;
	/** The fabric runtime version. */
	runtimeVersion?: string | null;
};

/** Spark notebook compute configuration. */
export type MicrosoftFabricSparkNotebookComputeConfiguration = {
	/** The name of this session. */
	name?: string | null;
	/** Spark driver core. Must be one of the following values: 4, 8, 16, 32, 64. */
	driverCores?: number | null;
	/** Spark driver memory. */
	driverMemory?: MicrosoftFabricCustomPoolMemory | null;
	/** Spark executor core. Must be one of the following values: 4, 8, 16, 32, 64. */
	executorCores?: number | null;
	/** Spark executor memory. */
	executorMemory?: MicrosoftFabricCustomPoolMemory | null;
	/** Number of executors to launch for this session. The minimum value is 1, and the maximum value has to be lower than the instance pool `maxNodeCount`. */
	numExecutors?: number | null;
	/** The list of abfs path of jars to be used in this session. Jars to include on the driver and executor classpaths. */
	jars?: Array<string> | null;
	/** The list of abfs path of python files to be used in this session. `.zip`, `.egg`, or `.py` files to place on the PYTHONPATH for Python apps. */
	pyFiles?: Array<string> | null;
	/** The list of abfs path of files to be used in this session. Files to be placed in the working directory of each executor. */
	files?: Array<string> | null;
	/** The list of abfs path of archives to be used in this session. Archives to be extracted into the working directory of each executor. `.jar`, `.tar.gz`, `.tgz` and `.zip` are supported. You can specify the directory name to unpack via adding # after the file name to unpack, for example, `file.zip#directory`. */
	archives?: Array<string> | null;
	/** A dictionary of Spark property key to their value. */
	sparkProperties?: Array<MicrosoftFabricSparkProperty> | null;
	/** Instance pool used to run this notebook. */
	instancePool?: MicrosoftFabricInstancePool | null;
	/** Mount points to be used in this session. */
	mountPoints?: Array<MicrosoftFabricMountPoint> | null;
	/** Default lakehouse to be used in this session. */
	defaultLakehouse?: MicrosoftFabricItemReferenceById | null;
	/** Environment to be used in this session. */
	attachedEnvironment?: MicrosoftFabricItemReferenceById | null;
	/** High concurrency mode options. */
	highConcurrencyModeOptions?: MicrosoftFabricHighConcurrencyModeOptions | null;
};

/** Spark notebook compute details. */
export type MicrosoftFabricSparkNotebookComputeDetails = {
	/** The high concurrency mode details. */
	highConcurrencyModeStatus?: MicrosoftFabricHighConcurrencyModeStatus | null;
	/** The livy id. */
	livyId?: string | null;
	/** The spark notebook monitoring infomation. */
	monitoringInfo?: MicrosoftFabricSparkNotebookMonitoringInfo | null;
};

/** Spark notebook job instance properties. */
export type MicrosoftFabricSparkNotebookJobInstanceProperties =
	MicrosoftFabricNotebookJobInstanceProperties & {
		compute?: string | null;
	} & {
		/** The details of spark notebook job instance. */
		computeDetails?: MicrosoftFabricSparkNotebookComputeDetails | null;
	};

/** Spark notebook monitoring information. */
export type MicrosoftFabricSparkNotebookMonitoringInfo = {
	/** Livy session details. */
	activityDetails?: MicrosoftFabricSparkNotebookActivityDetails | null;
	/** Spark UI url. */
	sparkUiUrl?: string | null;
	/** Spark job details url. */
	sparkJobDetailsUrl?: string | null;
	/** Driver log url. */
	driverLogUrl?: string | null;
	/** Notebook execution snapshot url. */
	executionSnapshotUrl?: string | null;
};

/** A Spark property key and its value. */
export type MicrosoftFabricSparkProperty = {
	/** The Spark property key. */
	key?: string | null;
	/** The Spark property value. */
	value?: string | null;
};

/** Spark settings. */
export type MicrosoftFabricSparkSettings = {
	/** Publish state. Additional state types may be added over time. Waiting: Environment publish is in waiting state; Running: Environment publish is in running state; Cancelling: Environment publish is in cancelling state; Cancelled: Environment publish is in cancelled state; Failed: Environment publish is in failed state; Success: Environment publish is in success state. */
	state?: string | null;
};

/** Advanced settings for the SQL operator. */
export type MicrosoftFabricSqlAdvancedSettings = {
	/** The policy for handling events that arrive out of order. Additional policies may be added over time. Adjust: Adjust the timestamp of out-of-order events; Drop: Drop out-of-order events. */
	eventsOutOfOrderPolicy?: string | null;
	/** The maximum delay in seconds for out-of-order events. The value must be between 0 and 3600. */
	eventsOutOfOrderMaxDelayInSeconds?: number | null;
	/** The maximum delay in seconds for late arrival events. The value must be between 0 and 1814400. */
	eventsLateArrivalMaxDelayInSeconds?: number | null;
};

/** The current state of audit settings for an item. */
export type MicrosoftFabricSqlAuditSettings = {
	/** Audit settings state type. */
	state?: MicrosoftFabricAuditSettingsState | null;
	/** Retention days. 0 indicates indefinite retention period. */
	retentionDays?: number | null;
	/** Audit actions and groups. */
	auditActionsAndGroups?: Array<string> | null;
	/** The predicate expression that determines whether an audit event is processed. Specify only the `<predicate_expression>` value; don't include the `WHERE` keyword. The expression uses the following syntax from CREATE SERVER AUDIT (Transact-SQL) (https://learn.microsoft.com/sql/t-sql/statements/create-server-audit-transact-sql?view=sql-server-ver17): ```syntaxsql <predicate_expression> ::= { [ NOT... */
	predicateExpression?: string | null;
};

/** Sql Audit settings state. When enabling the audit policy for the first time after database creation (by setting state to 'Enabled' without other properties), default values are applied. For all subsequent enable/disable operations, the previous policy settings are preserved. Additional SqlAuditSettingsState may be added over time. Enabled: Enable the SQL audit; Disabled: Disable the SQL audit. */
export type MicrosoftFabricSqlAuditSettingsState = string;

/** The current state of audit settings for a database. */
export type MicrosoftFabricSqlDatabaseAuditSettings = {
	/** Audit settings state type. */
	state?: MicrosoftFabricSqlAuditSettingsState | null;
	/** Retention days. 0 indicates indefinite retention period. */
	retentionDays?: number | null;
	/** Audit actions and groups. */
	auditActionsAndGroups?: Array<string> | null;
	/** The storage endpoint where audit logs are stored. */
	storageEndpoint?: string | null;
	/** The predicate expression used to filter audit logs. */
	predicateExpression?: string | null;
};

/** An object containing the properties of the SQL endpoint. */
export type MicrosoftFabricSqlEndpointProperties = {
	/** SQL endpoint ID. */
	id?: string | null;
	/** SQL endpoint connection string. */
	connectionString?: string | null;
	/** The SQL endpoint provisioning status. */
	provisioningStatus?: MicrosoftFabricSqlEndpointProvisioningStatus | null;
};

/** The SQL endpoint provisioning status type. Additional `SqlEndpointProvisioningStatus` types may be added over time. InProgress: SQL endpoint provisioning is in progress; Success: SQL endpoint provisioning succeeded; Failed: SQL endpoint provisioning failed. */
export type MicrosoftFabricSqlEndpointProvisioningStatus = string;

/** SQL operator. */
export type MicrosoftFabricSqlOperator = MicrosoftFabricEventstreamOperator & {
	type?: string | null;
} & {
	/** SQL operator properties. */
	properties?: MicrosoftFabricSqlOperatorProperties | null;
};

/** SQL operator properties. */
export type MicrosoftFabricSqlOperatorProperties = {
	/** The Azure Stream Analytics and Eventstream query to execute. Language reference documentation is available here (https://learn.microsoft.com/en-us/stream-analytics-query/stream-analytics-query-language-reference). */
	query?: string | null;
	/** The advanced settings for the SQL operator. */
	advancedSettings?: MicrosoftFabricSqlAdvancedSettings | null;
};

/** Custom starter pool. */
export type MicrosoftFabricStarterPoolProperties = {
	/** The maximum node count. */
	maxNodeCount?: number | null;
	/** The maximum executors count. */
	maxExecutors?: number | null;
};

/** Static boolean condition. */
export type MicrosoftFabricStaticCondition = MicrosoftFabricCondition & {
	type?: string | null;
} & {
	/** The static value. */
	value?: boolean | null;
};

/** Represents an Eventstream default or derived stream. */
export type MicrosoftFabricStreamResponse = {
	/** The unique identifier of the stream. */
	id?: string | null;
	/** The unique name of the stream. */
	name?: string | null;
	/** The type of the stream. */
	type?: MicrosoftFabricStreamType | null;
	/** A list of the references to the input nodes of the stream. */
	inputNodes?: Array<MicrosoftFabricNodeReference> | null;
};

/** Represents an Eventstream default or derived stream. */
export type MicrosoftFabricStreamResponseVariants =
	| MicrosoftFabricDefaultStreamResponse
	| MicrosoftFabricDerivedStreamResponse;

/** Represents the type of the stream. Additional stream types may be added over time. DefaultStream: The stream is a default stream; DerivedStream: The stream is derived from another stream. */
export type MicrosoftFabricStreamType = string;

/** A streaming virtual network gateway. */
export type MicrosoftFabricStreamingVirtualNetworkGateway =
	MicrosoftFabricGateway & {
		type?: string | null;
	} & {
		/** The display name of the streaming virtual network gateway. */
		displayName?: string | null;
		/** The Azure virtual network resource. */
		virtualNetworkAzureResource?: MicrosoftFabricVirtualNetworkAzureResource | null;
	};

/** A connection that connects through a streaming virtual network data gateway. */
export type MicrosoftFabricStreamingVirtualNetworkGatewayConnection =
	MicrosoftFabricConnection & {
		connectivityType?: string | null;
	} & {
		/** The gateway object ID of the connection. */
		gatewayId?: string | null;
	};

/** An advanced filter that matches when the string key value begins with any of the specified prefixes (case-insensitive). */
export type MicrosoftFabricStringBeginsWithAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The accepted text prefixes. */
		values?: Array<string> | null;
	};

/** An advanced filter that matches when the string key value contains any of the specified substrings (case-insensitive). */
export type MicrosoftFabricStringContainsAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The accepted text substrings. */
		values?: Array<string> | null;
	};

/** An advanced filter that matches when the string key value ends with any of the specified suffixes (case-insensitive). */
export type MicrosoftFabricStringEndsWithAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The accepted text suffixes. */
		values?: Array<string> | null;
	};

/** An advanced filter that matches when the string key value equals any of the specified strings (case-insensitive). */
export type MicrosoftFabricStringInAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The alternatives accepted by text equality. */
		values?: Array<string> | null;
	};

/** An advanced filter that matches when the string key value does not begin with any of the specified prefixes (case-insensitive). */
export type MicrosoftFabricStringNotBeginsWithAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The excluded text prefixes. */
		values?: Array<string> | null;
	};

/** An advanced filter that matches when the string key value does not contain any of the specified substrings (case-insensitive). */
export type MicrosoftFabricStringNotContainsAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The excluded text substrings. */
		values?: Array<string> | null;
	};

/** An advanced filter that matches when the string key value does not end with any of the specified suffixes (case-insensitive). */
export type MicrosoftFabricStringNotEndsWithAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The excluded text suffixes. */
		values?: Array<string> | null;
	};

/** An advanced filter that matches when the string key value does not equal any of the specified strings (case-insensitive). */
export type MicrosoftFabricStringNotInAdvancedFilter =
	MicrosoftFabricAdvancedFilter & {
		operatorType?: string | null;
	} & {
		/** The alternatives excluded by text equality. */
		values?: Array<string> | null;
	};

/** The details of the actor. */
export type MicrosoftFabricSurgeProtectionActorDetails = {
	/** The type of the actor. */
	actorType?: MicrosoftFabricSurgeProtectionActorType | null;
};

/** The details of the actor. */
export type MicrosoftFabricSurgeProtectionActorDetailsVariants =
	MicrosoftFabricWorkspaceActorDetails;

/** The type of the actor. Additional SurgeProtectionActorType values may be added over time. Workspace: The actor is a workspace. */
export type MicrosoftFabricSurgeProtectionActorType = string;

/** The state of surge protection on a capacity. Additional `SurgeProtectionState` values may be added over time. Enabled: Surge protection is enabled and the configured thresholds are enforced; Disabled: Surge protection is disabled and no thresholds are enforced. */
export type MicrosoftFabricSurgeProtectionState = string;

/** The synchronization architecture version. Additional SyncArchitectureVersion types may be added over time. V1: The v1 regular-table synchronization architecture; V2: The v2 external-table synchronization architecture. */
export type MicrosoftFabricSyncArchitectureVersion = string;

/** The MirroredAzureDatabricksCatalog mirroring status. */
export type MicrosoftFabricSyncDetails = {
	/** The sync status. Additional status may be added over time. NotStarted: The catalog mirroring is not started yet; InProgress: The mirroring process is currently in progress; Success: The catalog has been successfully mirrored; Failed: The mirroring process has failed. */
	status?: string | null;
	/** The last sync date time in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	lastSyncDateTime?: string | null;
	/** The error information. */
	errorInfo?: MicrosoftFabricMirroredAzureDatabricksCatalogErrorInfo | null;
};

/** The status of the synchronization operation. Additional SyncStatus types may be added over time. Success: Indicates a success; Failure: Indicates a failure; NotRun: Indicates that the operation did not run. */
export type MicrosoftFabricSyncStatus = string;

/** Represents the TLS settings for a source connection. */
export type MicrosoftFabricTLSSettings = {
	/** The trust CA certificate settings. */
	trustCACertificate?: MicrosoftFabricTrustCACertificate | null;
	/** The client certificate settings. */
	clientCertificate?: MicrosoftFabricClientCertificate | null;
};

/** Table information. */
export type MicrosoftFabricTable = {
	/** Table type. */
	type?: MicrosoftFabricTableType | null;
	/** Table name. */
	name?: string | null;
	/** Table location. */
	location?: string | null;
	/** Table format. */
	format?: string | null;
};

/** A pair of schema and table names for scoping a selective refresh. */
export type MicrosoftFabricTableDefinition = {
	/** The schema name for table resolution. Must not be a reserved system schema. */
	schema?: string | null;
	/** One or more table names to refresh under the specified schema. */
	tableNames?: Array<string> | null;
};

/** Information about a table in the source catalog. */
export type MicrosoftFabricTableInfo = {
	/** The complete namespace hierarchy from scope to the leaf schema containing the table. Use this value in `mountedTables[].source.typeProperties.fullyQualifiedScope`. */
	fullyQualifiedScope?: Array<string> | null;
	/** The table name. Use this value in `mountedTables[].source.typeProperties.tableName`. */
	name?: string | null;
};

/** Run on demand lakehouse table maintenance instance payload */
export type MicrosoftFabricTableMaintenanceExecutionData = {
	/** Name of the table to run maintenance on. Max length of 256 character alphanumeric string with underscores. */
	tableName?: string | null;
	/** Name of the schema under which the table is created. This property is applicable only for a schema enabled Lakehouse. Max length of 128 character alphanumeric string with underscores. */
	schemaName?: string | null;
	/** Configures the optimization settings of the maintenance job. To skip table optimization, leave this parameter empty. */
	optimizeSettings?: MicrosoftFabricOptimizeSettings | null;
	/** Configures the vacuum (https://docs.delta.io/latest/delta-utility.html#-delta-vacuum) settings of the maintenance job. To skip table vacuum, leave this parameter empty. */
	vacuumSettings?: MicrosoftFabricVacuumSettings | null;
	/** When true, executes REORG TABLE APPLY (PURGE) to rewrite files with deletion vectors (https://docs.delta.io/latest/delta-deletion-vectors.html), physically removing deleted rows. */
	purgeDeletionVectors?: boolean | null;
};

/** Table mirroring metrics. */
export type MicrosoftFabricTableMirroringMetrics = {
	/** Processed bytes for this table. */
	processedBytes?: number | null;
	/** Processed row count for this table. */
	processedRows?: number | null;
	/** Last processed time of the table in in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	lastSyncDateTime?: string | null;
	/** Latency in seconds between source commit time and target commit time of last processed change. For sources whose source commit time is not available, this value is not returned. */
	lastSyncLatencyInSeconds?: number | null;
};

/** The table mirroring state. Additional `TableMirroringState` types may be added over time. Running: Table is actively being mirrored and ready for use; Failed: Table mirroring failed. Check the `error` field for details; Stopped: Table is not being mirrored. */
export type MicrosoftFabricTableMirroringState = string;

/** The mirroring status for a single table. */
export type MicrosoftFabricTableMirroringStatus = {
	/** The schema (leaf namespace) name where the table resides. */
	schemaName?: string | null;
	/** The table name. */
	name?: string | null;
	/** Table mirroring state. */
	status?: MicrosoftFabricTableMirroringState | null;
	/** Last sync attempt timestamp for this table. Null if the table was discovered but has not completed its first sync cycle yet. The timestamp is in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	lastSyncDateTime?: string | null;
	/** Last successful shortcut creation or update timestamp for this table. Null if the shortcut has never been successfully created. The timestamp is in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	lastUpdateDateTime?: string | null;
	/** Populated when an error occurs while mirroring this table. */
	error?: MicrosoftFabricErrorResponse | null;
};

/** Table mirroring status response. */
export type MicrosoftFabricTableMirroringStatusResponse = {
	/** Source object type. */
	sourceObjectType?: MicrosoftFabricTableSourceObjectType | null;
	/** Source table schema name. */
	sourceSchemaName?: string | null;
	/** Source table name. */
	sourceTableName?: string | null;
	/** The mirroring status type of table. */
	status?: MicrosoftFabricMirroredDatabaseTableMirroringStatus | null;
	/** The mirroring metrics of table. */
	metrics?: MicrosoftFabricTableMirroringMetrics | null;
	/** Table level error is set if error happens in mirroring for this table */
	error?: MicrosoftFabricErrorResponse | null;
};

/** Properties of a table shortcut. */
export type MicrosoftFabricTableShortcut = {
	/** The table shortcut name. The table shortcut name cannot contain the following characters: ? : / \ " ] [ + # % */
	name?: string | null;
	/** A boolean flag indicating whether the shortcut has query acceleration enabled. */
	enableQueryAcceleration?: boolean | null;
	/** An object that contains the target datasource, and it must specify exactly one of the supported destinations: OneLake, Amazon S3, ADLS Gen2, Google Cloud Storage, S3 compatible or Azure Blob storage */
	target?: MicrosoftFabricTarget | null;
};

export type MicrosoftFabricTableShortcuts = MicrosoftFabricPaginatedResponse & {
	/** A list of table shortcuts. */
	value?: Array<MicrosoftFabricTableShortcut> | null;
};

/** The table source object type. Additional `TableSourceObjectType` types may be added over time. Table: Table type; View: View type. */
export type MicrosoftFabricTableSourceObjectType = string;

/** A table synchronization status object. */
export type MicrosoftFabricTableSyncStatus = {
	/** The name of the table that synchronized. For schema-enabled items, the table name is prefixed with the schema name (e.g., "schema.tableName"). */
	tableName?: string | null;
	/** The date and time when the table synchronization started in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	startDateTime?: string | null;
	/** The date and time when the table synchronization completed in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	endDateTime?: string | null;
	/** The error response details */
	error?: MicrosoftFabricErrorResponseDetails | null;
	/** Whether the table synchronized without errors. */
	status?: MicrosoftFabricSyncStatus | null;
	/** The date and time when the table synchronization was successful in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	lastSuccessfulSyncDateTime?: string | null;
	/** > > Metadata sync architecture version reporting is currently in Preview (learn more). The synchronization architecture version used to synchronize this table. */
	syncArchitectureVersion?: MicrosoftFabricSyncArchitectureVersion | null;
};

/** A list of table synchronization statuses. */
export type MicrosoftFabricTableSyncStatuses = {
	/** A list of table synchronization statuses. */
	value?: Array<MicrosoftFabricTableSyncStatus> | null;
};

/** The table type. Additional `TableType` types may be added over time. Managed: Managed table; External: External table. */
export type MicrosoftFabricTableType = string;

/** A paginated list of tables. */
export type MicrosoftFabricTables = {
	/** Token to get the next page of results. */
	continuationToken?: string | null;
	/** The URI of the next chunk in the result set. */
	continuationUri?: string | null;
	/** List of tables. */
	data?: Array<MicrosoftFabricTable> | null;
};

/** Response containing the per-table mirroring status for the mirrored catalog. */
export type MicrosoftFabricTablesMirroringStatusResponse =
	MicrosoftFabricPaginatedResponse & {
		/** A list of per-table mirroring statuses. */
		value?: Array<MicrosoftFabricTableMirroringStatus> | null;
	};

/** A list of tables from the source catalog. */
export type MicrosoftFabricTablesResponse = MicrosoftFabricPaginatedResponse & {
	/** A list of tables within the namespace scope. */
	value?: Array<MicrosoftFabricTableInfo> | null;
};

/** Represents a tag. */
export type MicrosoftFabricTag = {
	/** The tag object ID. */
	id?: string | null;
	/** The name of the tag. */
	displayName?: string | null;
	/** The scope of the tag. */
	scope?: MicrosoftFabricTagScopeVariants | null;
};

/** Represents a tag scope */
export type MicrosoftFabricTagScope = {
	/** Denotes tag scope. Additional tag scopes may be added over time. Tenant: Tag is a tenant level tag; Domain: Tag is a domain level tag. */
	type?: string | null;
};

/** Represents a tag scope */
export type MicrosoftFabricTagScopeVariants =
	| MicrosoftFabricTenantTagScope
	| MicrosoftFabricDomainTagScope;

/** A response wrapper for a list of tags. */
export type MicrosoftFabricTags = MicrosoftFabricPaginatedResponse & {
	/** An array of tags */
	value?: Array<MicrosoftFabricTag> | null;
};

/** An object that contains the target datasource, and must specify exactly one of the supported destinations as described in the table below. */
export type MicrosoftFabricTarget = {
	/** Target type of the shortcut. String value representing one of the supported datasources. */
	type?: MicrosoftFabricShortcutType | null;
	/** An object containing the properties of the target OneLake data source. */
	oneLake?: MicrosoftFabricOneLake | null;
	/** An object containing the properties of the target Amazon S3 data source. */
	amazonS3?: MicrosoftFabricAmazonS3 | null;
	/** An object containing the properties of the target ADLS Gen2 data source. */
	adlsGen2?: MicrosoftFabricAdlsGen2 | null;
	/** An object containing the properties of the target Google Cloud Storage data source. */
	googleCloudStorage?: MicrosoftFabricGoogleCloudStorage | null;
	/** An object containing the properties of the target S3 compatible data source. */
	s3Compatible?: MicrosoftFabricS3Compatible | null;
	/** An object containing the properties of the target Azure Blob Storage data source. */
	azureBlobStorage?: MicrosoftFabricAzureBlobStorage | null;
};

/** Tenant level setting details. */
export type MicrosoftFabricTenantSetting = MicrosoftFabricBaseTenantSetting & {
	/** Indicates whether the tenant setting can be delegated to a workspace admin. False - Workspace admin cannot override the tenant setting. True - Workspace admin can override the tenant setting. */
	delegateToWorkspace?: boolean | null;
	/** Indicates whether the tenant setting can be delegated to a capacity admin. False - Capacity admin cannot override the tenant setting. True - Capacity admin can override the tenant setting. */
	delegateToCapacity?: boolean | null;
	/** Indicates whether the tenant setting can be delegated to a domain admin. False - Domain admin cannot override the tenant setting. True - Domain admin can override the tenant setting. */
	delegateToDomain?: boolean | null;
};

/** Tenant setting property. */
export type MicrosoftFabricTenantSettingProperty = {
	/** The name of the property. */
	name?: string | null;
	/** The value of the property. */
	value?: string | null;
	/** The type of the property. */
	type?: MicrosoftFabricTenantSettingPropertyType | null;
};

/** Tenant setting property type. Additional tenant setting property types may be added over time. FreeText: UI accepts any string for the text box; Url: UI accepts only URLs for the text box; Boolean: A checkbox in the UI; MailEnabledSecurityGroup: UI accepts only email enabled security groups for the text box; Integer: UI accepts only integers for the text box. */
export type MicrosoftFabricTenantSettingPropertyType = string;

/** Tenant setting security group. */
export type MicrosoftFabricTenantSettingSecurityGroup = {
	/** The graph ID of the security group. */
	graphId?: string | null;
	/** The name of the security group. */
	name?: string | null;
};

/** A list of tenant settings. */
export type MicrosoftFabricTenantSettings = MicrosoftFabricPaginatedResponse & {
	/** A list of tenant settings. */
	value?: Array<MicrosoftFabricTenantSetting> | null;
};

/** Represents tenant tag scope. */
export type MicrosoftFabricTenantTagScope = MicrosoftFabricTagScope & {
	type?: string | null;
};

/** An object that contains the transform name and its corresponding properties to be applied to target data. */
export type MicrosoftFabricTransform = {
	/** The type of transform. Additional transform types may be added over time. csvToDelta: Transform CSV files to Delta format. */
	type?: string | null;
	/** Determines whether subfolders within the target path are included in the transform operation. True - Include subfolders, False - Do not include subfolders. Default value is False. */
	includeSubfolders?: boolean | null;
};

/** An object that contains the transform name and its corresponding properties to be applied to target data. */
export type MicrosoftFabricTransformVariants =
	MicrosoftFabricCsvToDeltaTransform;

/** Triggerers status. Additional `TriggerersStatus` values may be added over time. Enabled: Triggerers are enabled; Disabled: Triggerers are disabled. */
export type MicrosoftFabricTriggerersStatus = string;

/** Represents the trust CA certificate settings. */
export type MicrosoftFabricTrustCACertificate = {
	/** The trusted CA certificate resource. */
	certificateResource?: MicrosoftFabricCertificateResourceVariants | null;
	/** Determines whether the client verifies the broker's certificate hostname during the TLS handshake. When false, the client can connect even if the broker's certificate does not match its hostname. */
	verifyHostname?: boolean | null;
	/** The cipher suites to use for the TLS connection. */
	cipherSuites?: string | null;
};

export type MicrosoftFabricTumblingWindow = MicrosoftFabricGroupByWindow & {
	type?: string | null;
} & {
	/** The properties for a tumbling window. */
	properties?: MicrosoftFabricTumblingWindowProperties | null;
};

/** Properties for a tumbling window. */
export type MicrosoftFabricTumblingWindowProperties = {
	duration?: MicrosoftFabricOperatorCommonDuration | null;
	offset?: MicrosoftFabricOperatorCommonDuration | null;
};

/** Union operator. */
export type MicrosoftFabricUnionOperator =
	MicrosoftFabricEventstreamOperator & {
		type?: string | null;
	} & {
		/** Union operator properties. */
		properties?: MicrosoftFabricUnionOperatorProperties | null;
	};

/** Union operator properties. */
export type MicrosoftFabricUnionOperatorProperties = {
	[key: string]: MicrosoftFabricJsonValue;
};

/** Capacity tenant setting override update request. */
export type MicrosoftFabricUpdateCapacityTenantSettingOverrideResponse = {
	/** A list of tenant settings that were updated in given capacity. */
	overrides?: Array<MicrosoftFabricCapacityTenantSetting> | null;
};

/** The credential details input for updating a connection. */
export type MicrosoftFabricUpdateCredentialDetails =
	MicrosoftFabricCredentialDetails & {
		/** The credentials of the connection. */
		credentials?: MicrosoftFabricCredentialsVariants | null;
	};

/** Associate identity response. */
export type MicrosoftFabricUpdateItemIdentityResponse = {
	/** The identity assigned to the item after update. */
	assignmentStatus?: Array<MicrosoftFabricItemAssignmentStatus> | null;
};

/** The credential details input for updating an on-premises gateway connection. */
export type MicrosoftFabricUpdateOnPremisesGatewayCredentialDetails =
	MicrosoftFabricCredentialDetails & {
		/** The credentials of the connection. */
		credentials?: MicrosoftFabricOnPremisesGatewayCredentials | null;
	};

/** The credential details input for updating an on-premises gateway connection. */
export type MicrosoftFabricUpdateOnPremisesGatewayPersonalCredentialDetails =
	MicrosoftFabricCredentialDetails & {
		/** The credentials of the connection. */
		credentials?: MicrosoftFabricOnPremisesGatewayPersonalCredentials | null;
	};

/** Contains the options that are enabled for the update from Git. */
export type MicrosoftFabricUpdateOptions = {
	/** User consent to override incoming items during the update from Git process. When incoming items are present and the allow override items is not specified or is provided as false, the update operation will not start. Default value is false. */
	allowOverrideItems?: boolean | null;
	/** Per-item update options. Each entry targets its item by logical ID and applies its options to that item. */
	itemOptionsByLogicalId?: Array<MicrosoftFabricItemOptionsByLogicalIdEntry> | null;
	/** A reference to a deployment plan item to orchestrate the deployment. When provided, the plan controls item deployment ordering and executes pre/post deployment actions. When absent or null, the operation behaves as today. Currently, only the `ByLogicalId` reference type is supported. Deployment plan support is currently in Beta. This property can be used only when the query parameter `beta` is ... */
	deploymentPlan?: MicrosoftFabricDeploymentPlanReferenceVariants | null;
};

/** Tenant setting update response. */
export type MicrosoftFabricUpdateTenantSettingResponse = {
	/** A list of tenant settings that were updated. */
	tenantSettings?: Array<MicrosoftFabricTenantSetting> | null;
};

/** A UserDataFunction object. */
export type MicrosoftFabricUserDataFunction = MicrosoftFabricCommonItem;

/** UserDataFunction public definition response. */
export type MicrosoftFabricUserDataFunctionDefinitionResponse = {
	definition?: MicrosoftFabricUserDataFunctionPublicDefinition | null;
};

/** UserDataFunction public definition object. Refer to this article for more details on the structure of the UserDataFunction definition. */
export type MicrosoftFabricUserDataFunctionPublicDefinition = {
	/** The format of the user data function definition. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricUserDataFunctionPublicDefinitionPart> | null;
};

/** UserDataFunction definition part object. */
export type MicrosoftFabricUserDataFunctionPublicDefinitionPart = {
	/** The UserDataFunction public definition part path. */
	path?: string | null;
	/** The UserDataFunction public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A list of User Data Functions. */
export type MicrosoftFabricUserDataFunctions =
	MicrosoftFabricPaginatedResponse & {
		/** A list of User Data Functions. */
		value?: Array<MicrosoftFabricUserDataFunction> | null;
	};

/** The resolved calling identity's preference for a Playbook. */
export type MicrosoftFabricUserPreference = {
	/** Whether the Playbook participates in the caller's Microsoft IQ agent-query context after applying defaults and policy. */
	active?: boolean | null;
	/** Whether and why the caller can change the preference. */
	lockState?: MicrosoftFabricLockState | null;
};

/** Represents a Microsoft Entra user principal. */
export type MicrosoftFabricUserPrincipal = MicrosoftFabricPrincipal & {
	type?: string | null;
} & {
	/** User principal specific details. Applicable when the principal type is `User`. */
	userDetails?: {
		/** The user principal name. */
		userPrincipalName?: string | null;
	} | null;
};

/** User provided pair of natural language and KQL query to be used to fulfill the NLToKQL request. */
export type MicrosoftFabricUserShot = {
	/** The natural language. */
	naturalLanguage?: string | null;
	/** The KQL query. */
	kqlQuery?: string | null;
};

/** Table maintenance vacuum settings. */
export type MicrosoftFabricVacuumSettings = {
	/** Overrides the default retention period. Unreferenced files or data files associated with delta table versions older than the specified retention period are removed. This value should follow the pattern of `d:hh:mm:ss` where d is the number of days, hh is the number of hours between 00 and 23, mm is the number of minutes between 00 and 59, and ss is the number of seconds between 00 and 59. */
	retentionPeriod?: string | null;
};

/** A list of VariableLibraries. */
export type MicrosoftFabricVariableLibraries =
	MicrosoftFabricPaginatedResponse & {
		/** A list of VariableLibraries. */
		value?: Array<MicrosoftFabricVariableLibrary> | null;
	};

/** A VariableLibrary object. */
export type MicrosoftFabricVariableLibrary = MicrosoftFabricCommonItem & {
	/** The VariableLibrary properties. */
	properties?: MicrosoftFabricVariableLibraryProperties | null;
};

/** VariableLibrary public definition response. */
export type MicrosoftFabricVariableLibraryDefinitionResponse = {
	definition?: MicrosoftFabricVariableLibraryPublicDefinition | null;
};

/** The VariableLibrary properties. */
export type MicrosoftFabricVariableLibraryProperties = {
	/** The VariableLibrary current active value set. */
	activeValueSetName?: string | null;
};

/** VariableLibrary public definition object. Refer to this article for more details on the structure of the VariableLibrary definition. */
export type MicrosoftFabricVariableLibraryPublicDefinition = {
	/** The format of the variable library definition. Supported format: `VariableLibraryV1`. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricVariableLibraryPublicDefinitionPart> | null;
};

/** VariableLibrary definition part object. */
export type MicrosoftFabricVariableLibraryPublicDefinitionPart = {
	/** The VariableLibrary public definition part path. */
	path?: string | null;
	/** The VariableLibrary public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** A variable reference string that specifies the Variable Library and the variable name inside it. Format: `$(/** /_VarLibrary_/_VarName_)` for a Variable Library named VarLibrary and a variable named VarName. */
export type MicrosoftFabricVariableReference = string;

/** The properties of a Virtual Network Azure resource */
export type MicrosoftFabricVirtualNetworkAzureResource =
	MicrosoftFabricAzureResource & {
		/** The name of the virtual network */
		virtualNetworkName?: string | null;
		/** The name of the subnet */
		subnetName?: string | null;
	};

export type MicrosoftFabricVirtualNetworkGateway = MicrosoftFabricGateway & {
	type?: string | null;
} & {
	/** The display name of the virtual network gateway. */
	displayName?: string | null;
	/** The object ID of the Fabric license capacity. */
	capacityId?: string | null;
	/** The Azure virtual network resource. */
	virtualNetworkAzureResource?: MicrosoftFabricVirtualNetworkAzureResource | null;
	/** The minutes of inactivity before the virtual network gateway goes into auto-sleep. */
	inactivityMinutesBeforeSleep?: number | null;
	/** The number of member gateways. A number between 1 and 11. */
	numberOfMemberGateways?: number | null;
	/** The maximum number of member gateways. A number between 1 and 11. */
	maxMemberGatewayCount?: number | null;
	/** The minimum number of member gateways. A number between 1 and 11. */
	minMemberGatewayCount?: number | null;
};

/** A connection that connects through a virtual network data gateway. */
export type MicrosoftFabricVirtualNetworkGatewayConnection =
	MicrosoftFabricConnection & {
		connectivityType?: string | null;
	};

/** A warehouse object. */
export type MicrosoftFabricWarehouse = MicrosoftFabricCommonItem & {
	/** The warehouse properties. */
	properties?: MicrosoftFabricWarehouseProperties | null;
};

/** The SQL connection string for the workspace containing this warehouse. */
export type MicrosoftFabricWarehouseConnectionStringResponse = {
	/** The SQL connection string for the workspace containing this warehouse. */
	connectionString?: string | null;
};

/** Warehouse item payload */
export type MicrosoftFabricWarehouseCreationPayload = {
	/** The default collation type of the warehouse. */
	collationType?: MicrosoftFabricCollationType | null;
};

/** The warehouse public definition object. Refer to this article for more details on the structure of the warehouse definition. */
export type MicrosoftFabricWarehouseDefinition = {
	/** The format of the warehouse definition. Supported formats: `dacpac` and `sqlproj`. If no format is provided, `sqlproj` is used. */
	format?: string | null;
	/** A list of definition parts. */
	parts?: Array<MicrosoftFabricWarehouseDefinitionPart> | null;
};

/** Warehouse definition part object. */
export type MicrosoftFabricWarehouseDefinitionPart = {
	/** The warehouse public definition part path. */
	path?: string | null;
	/** The warehouse public definition part payload. */
	payload?: string | null;
	/** The payload type. */
	payloadType?: MicrosoftFabricPayloadType | null;
};

/** The warehouse public definition response. */
export type MicrosoftFabricWarehouseDefinitionResponse = {
	definition?: MicrosoftFabricWarehouseDefinition | null;
};

/** The warehouse item properties. */
export type MicrosoftFabricWarehouseProperties = {
	/** The SQL connection string connected to the workspace containing this warehouse. */
	connectionString?: string | null;
	/** The date and time the warehouse was created. */
	createdDate?: string | null;
	/** The date and time the warehouse was last updated */
	lastUpdatedTime?: string | null;
	/** The collation type of the warehouse. */
	collationType?: MicrosoftFabricCollationType | null;
};

/** A Warehouse snapshot object. */
export type MicrosoftFabricWarehouseSnapshot = MicrosoftFabricCommonItem & {
	/** The Warehouse snapshot properties. */
	properties?: MicrosoftFabricWarehouseSnapshotProperties | null;
};

/** The Warehouse snapshot creation payload. */
export type MicrosoftFabricWarehouseSnapshotCreationPayload = {
	/** The parent Warehouse ID. */
	parentWarehouseId?: string | null;
	/** The date and time used for the Warehouse snapshot, if not provided the current date and time will be taken. If given it should be in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	snapshotDateTime?: string | null;
};

/** The Warehouse snapshot properties. */
export type MicrosoftFabricWarehouseSnapshotProperties = {
	/** The SQL connection string connected to the workspace containing this warehouse. */
	connectionString?: string | null;
	/** The parent Warehouse ID. */
	parentWarehouseId?: string | null;
	/** The current warehouse snapshot date and time in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	snapshotDateTime?: string | null;
};

/** The Warehouse snapshot update properties payload. */
export type MicrosoftFabricWarehouseSnapshotUpdateProperties = {
	/** The date and time used for the Warehouse snapshot, if not provided the current date and time will be taken. If given it should be in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
	snapshotDateTime?: string | null;
};

/** A list of Warehouse snapshots. */
export type MicrosoftFabricWarehouseSnapshots =
	MicrosoftFabricPaginatedResponse & {
		/** A list of Warehouse snapshots. */
		value?: Array<MicrosoftFabricWarehouseSnapshot> | null;
	};

/** A list of warehouses. */
export type MicrosoftFabricWarehouses = MicrosoftFabricPaginatedResponse & {
	/** A list of warehouses. */
	value?: Array<MicrosoftFabricWarehouse> | null;
};

/** Identifiers for a referenced public web page. */
export type MicrosoftFabricWebIQItemIdentifiers = {
	/** The absolute HTTPS address of the page, without user information or a fragment. */
	url?: string | null;
};

/** A public web page. */
export type MicrosoftFabricWebIQItemReference =
	MicrosoftFabricContextReference & {
		itemType?: string | null;
	} & {
		/** The identifiers for the public web page. */
		identifiers?: MicrosoftFabricWebIQItemIdentifiers | null;
	};

/** A reference to a public web page. */
export type MicrosoftFabricWebIqItemUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The public web page URL. */
	webUrl?: string | null;
};

export type MicrosoftFabricWeeklyScheduleConfig =
	MicrosoftFabricScheduleConfig & {
		type?: string | null;
	} & {
		/** A list of time slots in the hh:mm format. The maximum time slots you can use is 100. */
		times?: Array<string> | null;
		/** A list of weekdays, at most seven elements are allowed. */
		weekdays?: Array<MicrosoftFabricDayOfWeek> | null;
	};

/** Credentials for Windows CredentialType. */
export type MicrosoftFabricWindowsCredentials = MicrosoftFabricCredentials & {
	credentialType?: string | null;
} & {
	/** The username. */
	username?: string | null;
	/** The password. */
	password?: string | null;
};

/** Credentials for WindowsWithoutImpersonation CredentialType. */
export type MicrosoftFabricWindowsWithoutImpersonationCredentials =
	MicrosoftFabricCredentials & {
		credentialType?: string | null;
	};

/** A reference to a Microsoft Teams channel. */
export type MicrosoftFabricWorkIqChannelUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The channel identifier. */
	channelId?: string | null;
};

/** A reference to a Microsoft Teams chat. */
export type MicrosoftFabricWorkIqChatUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The chat identifier. */
	chatId?: string | null;
};

/** A reference to a OneDrive or SharePoint file. */
export type MicrosoftFabricWorkIqFileUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The drive item identifier. */
	itemId?: string | null;
};

/** A reference to a Microsoft 365 mail message. */
export type MicrosoftFabricWorkIqMailUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The internet message identifier. */
	internetMessageId?: string | null;
};

/** A reference to a Microsoft 365 meeting. */
export type MicrosoftFabricWorkIqMeetingUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The meeting iCalendar unique identifier. */
	iCalUId?: string | null;
	/** Whether the meeting is a recurring series. The property is omitted when not specified. */
	isSeries?: boolean | null;
};

/** A reference to a person. */
export type MicrosoftFabricWorkIqPersonUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The Microsoft Entra object identifier of the person. */
	personId?: string | null;
};

/** A reference to a SharePoint site. */
export type MicrosoftFabricWorkIqSiteUri = MicrosoftFabricReferenceUri & {
	$type?: string | null;
} & {
	/** The site identifier. */
	siteId?: string | null;
};

/** Workload assignment information. Contains details about a workload and its assignment status across the tenant, capacities, and workspaces. */
export type MicrosoftFabricWorkloadAssignmentInfo = {
	/** The unique identifier of the workload. */
	id?: string | null;
	/** The display name of the workload. */
	name?: string | null;
	/** The publisher of the workload. */
	publisher?: string | null;
	/** Specifies if the workload is assignable. When true, the workload can be assigned to tenant, capacities or workspaces. */
	isAssignable?: boolean | null;
	/** Specifies if the workload is assigned to the tenant scope. When true, the workload is available across the entire tenant. */
	isAssignedToTenant?: boolean | null;
	/** The number of capacities to which the workload has been assigned. */
	assignedCapacitiesCount?: number | null;
	/** The number of workspaces to which the workload has been assigned. */
	assignedWorkspacesCount?: number | null;
};

/** A paginated list of workloads in the tenant. Contains workload information with assignment status details. */
export type MicrosoftFabricWorkloadAssignmentInfos =
	MicrosoftFabricPaginatedResponse & {
		/** The list of workloads with their assignment information. */
		value?: Array<MicrosoftFabricWorkloadAssignmentInfo> | null;
	};

/** The type of workload assignment. Specifies whether a workload is assigned to a capacity, workspace, or tenant. Additional assignment types may be added over time. Capacity: Capacity assignment type. The workload is assigned to a specific capacity; Workspace: Workspace assignment type. The workload is assigned to a specific workspace; Tenant: Tenant assignment type. The workload is assigned to t... */
export type MicrosoftFabricWorkloadAssignmentType = string;

/** A paginated list of workload assignments. Contains assignments for workloads to capacities, workspaces, or tenant. */
export type MicrosoftFabricWorkloadAssignments =
	MicrosoftFabricPaginatedResponse & {
		/** The list of workload assignments. Each item can be a Capacity, Workspace, or Tenant assignment. */
		value?: Array<MicrosoftFabricBaseWorkloadAssignmentVariants> | null;
	};

/** Capacity workload assignment. Represents an assignment of a workload to a specific capacity. */
export type MicrosoftFabricWorkloadCapacityAssignment =
	MicrosoftFabricBaseWorkloadAssignment &
		MicrosoftFabricWorkloadCapacityAssignmentProperties & {
			type?: string | null;
		};

/** Properties specific to capacity workload assignments. Contains the capacity identifier and display name. */
export type MicrosoftFabricWorkloadCapacityAssignmentProperties = {
	/** The unique identifier of the capacity to which the workload is assigned. */
	capacityId?: string | null;
	/** The display name of the capacity to which the workload is assigned. */
	capacityName?: string | null;
};

/** Tenant workload assignment. Represents an assignment of a workload to the entire tenant scope. */
export type MicrosoftFabricWorkloadTenantAssignment =
	MicrosoftFabricBaseWorkloadAssignment & {
		type?: string | null;
	};

/** Workspace workload assignment. Represents an assignment of a workload to a specific workspace. */
export type MicrosoftFabricWorkloadWorkspaceAssignment =
	MicrosoftFabricBaseWorkloadAssignment &
		MicrosoftFabricWorkloadWorkspaceAssignmentProperties & {
			type?: string | null;
		};

/** Properties specific to workspace workload assignments. Contains the workspace identifier and display name. */
export type MicrosoftFabricWorkloadWorkspaceAssignmentProperties = {
	/** The unique identifier of the workspace to which the workload is assigned. */
	workspaceId?: string | null;
	/** The display name of the workspace to which the workload is assigned. */
	workspaceName?: string | null;
};

/** Workspace. */
export type MicrosoftFabricWorkspace = {
	/** The workspace ID. */
	id?: string | null;
	/** The workspace name. */
	name?: string | null;
	/** The workspace type. */
	type?: MicrosoftFabricWorkspaceType | null;
	/** The workspace state. */
	state?: MicrosoftFabricWorkspaceState | null;
	/** The capacity ID of the workspace. */
	capacityId?: string | null;
	/** The domain ID of the workspace. */
	domainId?: string | null;
	/** List of applied tags. */
	tags?: Array<MicrosoftFabricWorkspaceAppliedTag> | null;
	/** The encryption details of the workspace. */
	encryption?: MicrosoftFabricEncryption | null;
};

/** Workspace permission details. */
export type MicrosoftFabricWorkspaceAccessDetail = {
	/** Workspace type. */
	type?: MicrosoftFabricWorkspaceType | null;
	/** The workspace role. */
	workspaceRole?: MicrosoftFabricWorkspaceRole | null;
};

/** User access details for the workspace. */
export type MicrosoftFabricWorkspaceAccessDetails = {
	/** Information regarding the user who has access to the entity. */
	principal?: MicrosoftFabricPrincipalVariants | null;
	/** Workspace permissions for the user. */
	workspaceAccessDetails?: MicrosoftFabricWorkspaceAccessDetail | null;
};

/** A list of users with access to a given entity. */
export type MicrosoftFabricWorkspaceAccessDetailsResponse = {
	/** A list of users with access to an entity. */
	accessDetails?: Array<MicrosoftFabricWorkspaceAccessDetails> | null;
};

/** The details of a workspace actor. */
export type MicrosoftFabricWorkspaceActorDetails =
	MicrosoftFabricSurgeProtectionActorDetails & {
		actorType?: string | null;
	} & {
		/** The workspace ID. */
		workspaceId?: string | null;
	};

/** Represents an applied tag. */
export type MicrosoftFabricWorkspaceAppliedTag = MicrosoftFabricAppliedTag;

/** The catalog metadata representation of a Fabric workspace. */
export type MicrosoftFabricWorkspaceCatalogEntry =
	MicrosoftFabricCatalogEntry & {
		catalogEntryType?: string | null;
	} & {
		/** The unique identifier of the workspace. */
		id?: string | null;
		/** The catalog entry type. Always `Workspace` for workspace catalog entries. */
		type?: MicrosoftFabricWorkspaceCatalogEntryType | null;
	};

/** The type reported on a workspace catalog entry. Additional `WorkspaceCatalogEntryType` types may be added over time. Workspace: A workspace. */
export type MicrosoftFabricWorkspaceCatalogEntryType = string;

/** The basic conflict resolution data. */
export type MicrosoftFabricWorkspaceConflictResolution = {
	conflictResolutionType?: MicrosoftFabricConflictResolutionType | null;
	conflictResolutionPolicy?: MicrosoftFabricConflictResolutionPolicy | null;
};

/** Workspace encryption settings and status details. */
export type MicrosoftFabricWorkspaceEncryptionDetail = {
	/** The workspace encryption detail. */
	encryptionDetail?: MicrosoftFabricEncryptionDetail | null;
	/** The previous workspace encryption detail. */
	previousEncryptionDetail?: MicrosoftFabricEncryptionDetail | null;
	/** The encryption status of items in the workspace. */
	workspaceEncryptionItemsDetails?: Array<MicrosoftFabricWorkspaceEncryptionItemsDetail> | null;
};

/** Workspace item details. */
export type MicrosoftFabricWorkspaceEncryptionItem = {
	/** The item display name. */
	displayName?: string | null;
	/** The item Id. */
	id?: string | null;
	/** The item type. */
	type?: string | null;
};

/** Encryption status details for items in the workspace. */
export type MicrosoftFabricWorkspaceEncryptionItemsDetail = {
	/** The array of workspace item details. */
	items?: Array<MicrosoftFabricWorkspaceEncryptionItem> | null;
	/** The encryption status for the items. */
	encryptionStatus?: MicrosoftFabricEncryptionStatus | null;
};

/** A workspace identity object. */
export type MicrosoftFabricWorkspaceIdentity = {
	/** The application ID. */
	applicationId?: string | null;
	/** The service principal ID. */
	servicePrincipalId?: string | null;
	/** The item reference for the workspace identity. Only ItemReferenceById is supported. */
	identityReference?: MicrosoftFabricItemReferenceVariants | null;
};

/** Credentials for WorkspaceIdentity CredentialType. */
export type MicrosoftFabricWorkspaceIdentityCredentials =
	MicrosoftFabricCredentials & {
		credentialType?: string | null;
	};

/** Represents a single inbound Azure resource instance rule that specifies an allowed Azure resource instance for the workspace. */
export type MicrosoftFabricWorkspaceInboundAzureResourceRule = {
	/** A user-friendly display name for the rule. This name is used for display purposes only and does not affect the rule's functionality. */
	displayName?: string | null;
	/** The full Azure Resource Manager (ARM) resource ID of the resource within the rule. This is a unique identifier in the format: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}`. You can retrieve this from the Azure Portal (Resource properties), Azure CLI (az resource show), or ARM templates. */
	resourceId?: string | null;
};

/** Represents a collection of inbound Azure resource instance rules configured for a workspace. These rules define which Azure resource instances are allowed to access the workspace. */
export type MicrosoftFabricWorkspaceInboundAzureResourceRules = {
	/** An array of inbound Azure resource instance rules associated with the workspace. */
	rules?: Array<MicrosoftFabricWorkspaceInboundAzureResourceRule> | null;
};

/** The inbound networking exception policy for External Data Shares in a workspace. */
export type MicrosoftFabricWorkspaceInboundExternalDataSharesPolicy = {
	/** Defines whether External Data Shares traffic is allowed to bypass inbound networking restrictions. */
	defaultAction?: MicrosoftFabricDefaultAction | null;
};

/** A workspace object. */
export type MicrosoftFabricWorkspaceInfo = MicrosoftFabricPlatformWorkspace & {
	/** The status of the workspace's capacity assignment progress. */
	capacityAssignmentProgress?: MicrosoftFabricCapacityAssignmentProgress | null;
	/** The workspace identity. */
	workspaceIdentity?: MicrosoftFabricWorkspaceIdentity | null;
	/** The OneLake API endpoints associated with this workspace. */
	oneLakeEndpoints?: MicrosoftFabricOneLakeEndpoints | null;
};

/** The networking communication policy for a workspace. */
export type MicrosoftFabricWorkspaceNetworkingCommunicationPolicy = {
	/** The inbound network communications properties for a workspace. */
	inbound?: MicrosoftFabricInboundRules | null;
	/** The outbound network communications properties for a workspace. */
	outbound?: MicrosoftFabricOutboundRules | null;
};

/** Represents the complete set of outbound access protection cloud connection rules configured for a workspace as part of its networking communication policy. This object defines the connection rules that govern which external endpoints and workspaces are permitted or denied for outbound communication */
export type MicrosoftFabricWorkspaceOutboundConnections = {
	/** Defines the default behavior for all cloud connection types that are not explicitly listed in the rules array. If set to "Allow", all unspecified connection types are permitted by default. If set to "Deny", all unspecified connection types are blocked by default unless explicitly allowed. This setting acts as a global fallback policy and is critical for enforcing a secure default posture in env... */
	defaultAction?: MicrosoftFabricConnectionAccessActionType | null;
	/** A list of rules that define outbound access behavior for specific cloud connection types. Each rule may include endpoint-based or workspace-based restrictions depending on supported connection types. */
	rules?: Array<MicrosoftFabricOutboundConnectionRule> | null;
};

/** Represents the complete set of gateway outbound access protection rules configured for a workspace as part of its networking communication policy. This object defines the gateway rules that govern outbound communication */
export type MicrosoftFabricWorkspaceOutboundGateways = {
	/** Defines the default behavior for all gateways that are not explicitly listed in the allowed list array. If set to "Allow", all unspecified gateways are permitted by default. If set to "Deny", all unspecified gateways are blocked. **If omitted from a PUT request body, this field defaults to `Allow`, which may unintentionally permit all outbound gateway connections. Always explicitly specify this... */
	defaultAction?: MicrosoftFabricGatewayAccessActionType | null;
	/** A list of rules that define outbound access behavior for gateways. */
	allowedGateways?: Array<MicrosoftFabricGatewayAccessRuleMetadata> | null;
};

/** A workspace relation object. */
export type MicrosoftFabricWorkspaceRelation = {
	/** The workspace relation ID. */
	id?: string | null;
	/** The workspace ID. */
	workspaceId?: string | null;
	/** The related workspace ID. */
	relatedWorkspaceId?: string | null;
	/** The type of the related workspace in the relation. */
	relationType?: MicrosoftFabricWorkspaceRelationType | null;
};

/** The type of the related workspace in the relation. Additional related workspace types may be added over time. Base: The related workspace is the base (source) workspace; Branch: The related workspace is a branch workspace; RelatedWorkspace: The related workspace has a general relation. */
export type MicrosoftFabricWorkspaceRelationType = string;

/** A list of workspace relations. */
export type MicrosoftFabricWorkspaceRelations =
	MicrosoftFabricPaginatedResponse & {
		/** A list of workspace relations. */
		value?: Array<MicrosoftFabricWorkspaceRelation> | null;
	};

/** A Workspace role. Additional workspace roles may be added over time. Admin: Enables administrative access to the workspace; Member: Enables membership access to the workspace; Contributor: Enables contribution to the workspace; Viewer: Enables viewing of the workspace. */
export type MicrosoftFabricWorkspaceRole = string;

/** A workspace role assignment object. */
export type MicrosoftFabricWorkspaceRoleAssignment = {
	/** The workspace role assignment ID. */
	id?: string | null;
	/** The principal. */
	principal?: MicrosoftFabricPrincipalVariants | null;
	/** The workspace role of the principal. */
	role?: MicrosoftFabricWorkspaceRole | null;
};

export type MicrosoftFabricWorkspaceRoleAssignments =
	MicrosoftFabricPaginatedResponse & {
		value?: Array<MicrosoftFabricWorkspaceRoleAssignment> | null;
	};

/** Workspace Spark settings. */
export type MicrosoftFabricWorkspaceSparkSettings = {
	/** Automatic log settings. */
	automaticLog?: MicrosoftFabricAutomaticLogProperties | null;
	/** High concurrency settings. */
	highConcurrency?: MicrosoftFabricHighConcurrencyProperties | null;
	/** Pool settings. */
	pool?: MicrosoftFabricPoolProperties | null;
	/** Environment settings. */
	environment?: MicrosoftFabricSparkEnvironmentProperties | null;
	/** Job management settings. */
	job?: MicrosoftFabricSparkJobsProperties | null;
};

/** The workspace state. Additional workspace states may be added over time. Active: The workspace is active. Orphaned workspaces are displayed as active; Deleted: The workspace is deleted. */
export type MicrosoftFabricWorkspaceState = string;

/** Workspace tenant setting details. */
export type MicrosoftFabricWorkspaceTenantSetting =
	MicrosoftFabricBaseTenantSetting & {
		/** Tenant setting delegated from tenant, capacity or domain. */
		delegatedFrom?: MicrosoftFabricDelegatedFrom | null;
	};

/** A workspaceadmin can override the tenant setting. */
export type MicrosoftFabricWorkspaceTenantSettingOverride = {
	/** The ID of a workspace. */
	id?: string | null;
	/** A list of workspace tenant settings. */
	tenantSettings?: Array<MicrosoftFabricWorkspaceTenantSetting> | null;
};

/** A list of tenant settings overrides. */
export type MicrosoftFabricWorkspaceTenantSettingOverrides =
	MicrosoftFabricPaginatedResponse & {
		/** A list of tenant settings that were overridden by a workspace admin. */
		value?: Array<MicrosoftFabricWorkspaceTenantSettingOverride> | null;
	};

/** A workspace type. Additional workspace types may be added over time. Personal: My folder or My workspace used to manage user items; Workspace: Workspace used to manage the Fabric items; AdminWorkspace: Admin monitoring workspace. Contains admin reports such as the audit report and the usage and adoption report. */
export type MicrosoftFabricWorkspaceType = string;

/** A list of workspaces. */
export type MicrosoftFabricWorkspaces = MicrosoftFabricPaginatedResponse & {
	/** The list of fabric workspaces. */
	workspaces?: Array<MicrosoftFabricWorkspace> | null;
};

/** The fully qualified path of libraries. */
export type MicrosoftFabricLibraryuris = string;

export type MicrosoftFabricOperationInputs = {
	'adminConnections.addRoleAssignment': {
		/** The connection ID. */
		connectionId: string;
		/** The principal. Group principal type is not supported. */
		principal: MicrosoftFabricPrincipalVariants;
		/** The connection role of the principal. */
		role: MicrosoftFabricAssignableAdminConnectionRole;
	};
	'adminConnections.delete': {
		/** The connection ID. */
		connectionId: string;
	};
	'adminConnections.deleteRoleAssignment': {
		/** The connection ID. */
		connectionId: string;
		/** The ID of the connection role assignment. */
		connectionRoleAssignmentId: string;
	};
	'adminConnections.get': {
		/** The connection ID. */
		connectionId: string;
	};
	'adminConnections.getRoleAssignment': {
		/** The connection ID. */
		connectionId: string;
		/** The ID of the connection role assignment. */
		connectionRoleAssignmentId: string;
	};
	'adminConnections.list': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminConnections.listRoleAssignments': {
		/** The connection ID. */
		connectionId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminConnections.updateRoleAssignment': {
		/** The connection ID. */
		connectionId: string;
		/** The ID of the connection role assignment. */
		connectionRoleAssignmentId: string;
		/** The connection role of the principal. */
		role: MicrosoftFabricAssignableAdminConnectionRole;
	};
	'adminDomains.assignWorkspacesByCapacities': {
		/** The domain ID. */
		domainId: string;
		/** The capacity IDs. */
		capacitiesIds?: Array<string>;
	};
	'adminDomains.assignWorkspacesByIds': {
		/** The domain ID. */
		domainId: string;
		/** The workspace IDs that will be assigned to that domain. */
		workspacesIds?: Array<string>;
	};
	'adminDomains.assignWorkspacesByPrincipals': {
		/** The domain ID. */
		domainId: string;
		/** The principals that are admins of the workspaces. */
		principals?: Array<MicrosoftFabricPrincipalVariants>;
	};
	'adminDomains.create': {
		/** The domain display name. The display name cannot contain more than 40 characters. */
		displayName: string;
		/** The domain description. The description cannot contain more than 256 characters. */
		description?: string;
		/** The domain parent object ID. */
		parentDomainId?: string;
	};
	'adminDomains.delete': {
		/** The domain ID. */
		domainId: string;
	};
	'adminDomains.get': {
		/** The domain ID. */
		domainId: string;
	};
	'adminDomains.list': {
		/** When true, only return domains with workspaces assigned that contain one or more items the user has at least read access to. Default: false. */
		nonEmptyOnly?: boolean;
		/** When true, only return domains that have at least one workspace assigned to them, or to any of their subdomains. Default: false. */
		withAssignedWorkspacesOnly?: boolean;
	};
	'adminDomains.listRoleAssignments': {
		/** The domain ID. */
		domainId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminDomains.listWorkspaces': {
		/** The domain ID. */
		domainId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminDomains.roleAssignmentsBulkAssign': {
		/** The domain ID. */
		domainId: string;
		/** The update request type. */
		type: MicrosoftFabricDomainRole;
		/** The principals that will be assigned to the domain role. */
		principals?: Array<MicrosoftFabricPrincipalVariants>;
	};
	'adminDomains.roleAssignmentsBulkUnassign': {
		/** The domain ID. */
		domainId: string;
		/** The update request type. */
		type: MicrosoftFabricDomainRole;
		/** The principals that will be unassigned from the domain role. */
		principals?: Array<MicrosoftFabricPrincipalVariants>;
	};
	'adminDomains.syncRoleAssignmentsToSubdomains': {
		/** The domain ID. */
		domainId: string;
		/** Specifies the role of members to be synchronized with subdomains. */
		role: MicrosoftFabricDomainRole;
	};
	'adminDomains.unassignAllWorkspaces': {
		/** The domain ID. */
		domainId: string;
	};
	'adminDomains.unassignWorkspacesByIds': {
		/** The domain ID. */
		domainId: string;
		/** The workspace IDs that will be unassigned from that domain. */
		workspacesIds?: Array<string>;
	};
	'adminDomains.update': {
		/** The domain ID. */
		domainId: string;
		/** The domain display name. The display name cannot contain more than 40 characters. */
		displayName?: string;
		/** The domain description. The description cannot contain more than 256 characters. */
		description?: string;
		/** The domain default sensitivity label. To remove the defaultLabelId from a domain, set its value to an empty UUID in your request: "00000000-0000-0000-0000-000000000000". */
		defaultLabelId?: string;
	};
	'adminExternalDataShares.list': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminExternalDataShares.revoke': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The external data share ID. */
		externalDataShareId: string;
	};
	'adminItems.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID */
		itemId: string;
		/** The type of the item. When querying for the following types, this parameter is required: * Report * Dashboard * SemanticModel * App * Dataflow */
		type?: string;
	};
	'adminItems.list': {
		/** The workspace ID. */
		workspaceId?: string;
		/** The capacity ID of the workspace. */
		capacityId?: string;
		/** The item state. Supported states are active. */
		state?: string;
		/** The item type. */
		type?: string;
		/** Continuous token used to get the next page items. */
		continuationToken?: string;
	};
	'adminItems.listAccessDetails': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The type of the item. When querying for the following types, this parameter is required: * Report * Dashboard * SemanticModel * App * Dataflow */
		type?: string;
	};
	'adminLabels.bulkRemove': {
		/** A list of items. */
		items?: Array<MicrosoftFabricItemInfo>;
	};
	'adminLabels.bulkSet': {
		/** A list of items. The list includes item ID and type. */
		items: Array<MicrosoftFabricItemInfo>;
		/** The label ID, which must be in the user's label policy. */
		labelId: string;
		/** Delegated user details. A delegated user is a user within an organization whose admin sets a label on behalf of the user. Although the admin sets the label, the delegated user is marked as the label issuer. Only principals of type 'User' are supported. */
		delegatedPrincipal?: MicrosoftFabricPrincipalVariants;
		/** Specifies whether the assigned label was set by an automated process or manually. Additional tenant setting property types may be added over time. Standard: The label was set by an automated process (default value); Priviledged: The label was set manually. */
		assignmentMethod?: 'Standard' | 'Priviledged';
	};
	'adminPolicySets.activate': {
		/** The workspace ID. */
		workspaceId: string;
		/** The PolicySet ID. */
		policySetId: string;
		/** When true, allow to replace existing active PolicySet. Default: false. */
		allowReplace?: boolean;
	};
	'adminPolicySets.deactivate': {
		/** The workspace ID. */
		workspaceId: string;
		/** The PolicySet ID. */
		policySetId: string;
	};
	'adminPolicySets.getActive': { [key: string]: MicrosoftFabricJsonValue };
	'adminSharingLinks.bulkRemove': {
		/** A list of items. The list includes item ID and type. */
		items: Array<MicrosoftFabricItemInfo>;
		/** Specifies the type of sharing link that is required to be deleted for each Fabric item. Additional sharing link types may be added over time. */
		sharingLinkType: MicrosoftFabricSharingLinkType;
	};
	'adminSharingLinks.removeAll': {
		/** Specifies the type of sharing link that is required to be deleted. Additional sharing link types may be added over time. */
		sharingLinkType: MicrosoftFabricSharingLinkType;
	};
	'adminTags.bulkCreate': {
		scope?: MicrosoftFabricTagScopeVariants;
		/** An array of createTagRequest */
		createTagsRequest: Array<MicrosoftFabricCreateTagRequest>;
	};
	'adminTags.delete': {
		/** The tag ID. */
		tagId: string;
	};
	'adminTags.list': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminTags.update': {
		/** The tag ID. */
		tagId: string;
		/** The tag display name. The display name cannot contain more than 40 characters. */
		displayName: string;
	};
	'adminTenantSettings.deleteCapacityOverride': {
		/** The capacity ID. */
		capacityId: string;
		/** The name of tenant setting. */
		tenantSettingName: string;
	};
	'adminTenantSettings.list': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminTenantSettings.listCapacitiesOverrides': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminTenantSettings.listCapacityOverridesByCapacityId': {
		/** The capacity ID. */
		capacityId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminTenantSettings.listDomainsOverrides': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminTenantSettings.listWorkspacesOverrides': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminTenantSettings.update': {
		/** The name of tenant setting. */
		tenantSettingName: string;
		/** The status of the tenant setting. False - Disabled, True - Enabled. */
		enabled: boolean;
		/** A list of enabled security groups. */
		enabledSecurityGroups?: Array<MicrosoftFabricTenantSettingSecurityGroup>;
		/** A list of excluded security groups. */
		excludedSecurityGroups?: Array<MicrosoftFabricTenantSettingSecurityGroup>;
		/** Tenant setting properties. */
		properties?: Array<MicrosoftFabricTenantSettingProperty>;
		/** Indicates whether the tenant setting can be delegated to a capacity admin. False - Capacity admin cannot override the tenant setting. True - Capacity admin can override the tenant setting. */
		delegateToCapacity?: boolean;
		/** Indicates whether the tenant setting can be delegated to a domain admin. False - Domain admin cannot override the tenant setting. True - Domain admin can override the tenant setting. */
		delegateToDomain?: boolean;
		/** Indicates whether the tenant setting can be delegated to a workspace admin. False - Workspace admin cannot override the tenant setting. True - Workspace admin can override the tenant setting. */
		delegateToWorkspace?: boolean;
	};
	'adminTenantSettings.updateCapacityOverride': {
		/** The capacity ID. */
		capacityId: string;
		/** The name of tenant setting. */
		tenantSettingName: string;
		/** The status of the tenant setting. False - Disabled, True - Enabled. */
		enabled: boolean;
		/** A list of enabled security groups. */
		enabledSecurityGroups?: Array<MicrosoftFabricTenantSettingSecurityGroup>;
		/** A list of excluded security groups. */
		excludedSecurityGroups?: Array<MicrosoftFabricTenantSettingSecurityGroup>;
		/** Indicates whether the tenant setting can be delegated to a workspace admin. False - Workspace admin cannot override the tenant setting. True - Workspace admin can override the tenant setting. */
		delegateToWorkspace?: boolean;
	};
	'adminUsers.listAccessEntities': {
		/** The user graph ID or User Principal Name (UPN). */
		userId: string;
		/** The item type. */
		type?: string;
		/** Continuous token used to get the next page items. */
		continuationToken?: string;
	};
	'adminWorkloads.createAssignment': {
		/** Which kind: Capacity, Tenant, Workspace. */
		type: 'Capacity' | 'Tenant' | 'Workspace';
		/** The unique identifier of the workload to assign. */
		workloadId: string;
		/** The unique identifier of the capacity to assign the workload to. */
		capacityId?: string;
		/** The unique identifier of the workspace to assign the workload to. */
		workspaceId?: string;
	};
	'adminWorkloads.deleteAssignment': {
		/** Assignment ID. */
		assignmentId: string;
	};
	'adminWorkloads.list': {
		/** Assignment status of workloads. Additional assignment statuses may be added over time. Any: Workloads that are assigned or unassigned; Assigned: Workloads that are assigned to the tenant or to at least one workspace or capacity in the tenant; Unassigned: Workloads that are not assigned to the tenant, any workspace, or any capacity in the tenant. */
		assignmentStatus?: 'Any' | 'Assigned' | 'Unassigned';
		/** Continuation token. Used to get the next items in the list. */
		continuationToken?: string;
	};
	'adminWorkloads.listAssignments': {
		/** Continuation token. Used to get the next items in the list. */
		continuationToken?: string;
		/** Assignment type. Additional assignment types may be added over time. Capacity: Capacity assignment type; Workspace: Workspace assignment type; Tenant: Tenant assignment type. */
		Type?: 'Capacity' | 'Workspace' | 'Tenant';
		/** WorkloadID filter. */
		workloadId?: string;
	};
	'adminWorkspaces.get': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'adminWorkspaces.grantAdminTemporaryAccess': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'adminWorkspaces.list': {
		/** The workspace type. Supported types are personal, workspace, adminworkspace. */
		type?: string;
		/** The capacity ID of the workspace. */
		capacityId?: string;
		/** The workspace name. */
		name?: string;
		/** The workspace state. Supported states are active and deleted. */
		state?: string;
		/** Continuation token. Used to get the next items in the list. */
		continuationToken?: string;
		/** Indicates the CMK encryption status of the workspace and is used to filter workspaces that match the specified status. */
		encryptionStatus?: string;
		/** Specifies additional data to include for each workspace in the response. Supported values: `encryption`. */
		include?: string;
	};
	'adminWorkspaces.listAccessDetails': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'adminWorkspaces.listGitConnections': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'adminWorkspaces.listNetworkingCommunicationPolicies': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
		/** Filters workspaces by policy direction. Supported filter expressions: `inbound/publicAccessRules/defaultAction eq 'deny'`, `outbound/publicAccessRules/defaultAction eq 'deny'`, or both combined with `or`. */
		filter?: string;
	};
	'adminWorkspaces.removeAdminTemporaryAccess': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'adminWorkspaces.restore': {
		/** The workspace ID. */
		workspaceId: string;
		/** The name of the workspace. Mandatory if the restore request is for *My workspace*. */
		newWorkspaceName?: string;
		/** The workspace's admin. */
		newWorkspaceAdminPrincipal?: MicrosoftFabricPrincipalVariants;
	};
	'anomalyDetectors.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AnomalyDetector display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The AnomalyDetector description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the AnomalyDetector is created with the workspace as its folder. */
		folderId?: string;
		/** The AnomalyDetector definition. */
		definition?: MicrosoftFabricAnomalyDetectorDefinition;
		/** The sensitivity label settings for the AnomalyDetector. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'anomalyDetectors.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AnomalyDetector ID. */
		anomalyDetectorId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'anomalyDetectors.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AnomalyDetector ID. */
		anomalyDetectorId: string;
	};
	'anomalyDetectors.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AnomalyDetector ID. */
		anomalyDetectorId: string;
		/** The format of the AnomalyDetector definition. Additional `format` types may be added over time. AnomalyDetectorV1: Format for the AnomalyDetector definition, specifically designed to support CI/CD scenarios in Fabric. see AnomalyDetector - AnomalyDetectorV1 specification for more details. */
		format?: 'AnomalyDetectorV1';
	};
	'anomalyDetectors.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'anomalyDetectors.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AnomalyDetector ID. */
		anomalyDetectorId: string;
		/** The AnomalyDetector display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The AnomalyDetector description. Maximum length is 256 characters. */
		description?: string;
	};
	'anomalyDetectors.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AnomalyDetector ID. */
		anomalyDetectorId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricAnomalyDetectorDefinition;
	};
	'apacheAirflowJobs.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The Apache Airflow job description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the Apache Airflow job is created with the workspace as its folder. */
		folderId?: string;
		/** The Apache Airflow job public definition. */
		definition?: MicrosoftFabricApacheAirflowJobDefinition;
		/** The sensitivity label settings for the Apache Airflow job. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'apacheAirflowJobs.createAirflowPoolTemplate': {
		/** The workspace ID. */
		workspaceId: string;
		/** The pool template name. */
		name: string;
		/** The node size. */
		nodeSize: MicrosoftFabricNodeSize;
		/** Compute scalability settings. */
		computeScalability: MicrosoftFabricComputeScalability;
		/** The Apache Airflow job version (e.g., '1.0.0'). */
		apacheAirflowJobVersion: string;
	};
	'apacheAirflowJobs.createOrUpdateFile': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** The file path relative to the Apache Airflow job root. It must begin with either 'dags/' or 'plugins/' (for example, `dags/example_dag.py`). */
		filePath: string;
		/** The file to send. */
		file: FileInput;
	};
	'apacheAirflowJobs.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'apacheAirflowJobs.deleteAirflowPoolTemplate': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow pool template ID. */
		poolTemplateId: string;
	};
	'apacheAirflowJobs.deleteFile': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** The file path relative to the Apache Airflow job root. It must begin with either 'dags/' or 'plugins/' (for example, `dags/example_dag.py`). */
		filePath: string;
	};
	'apacheAirflowJobs.deployRequirements': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** The path to an existing requirements file to deploy. If not provided, the request body should contain the requirements file content. */
		filePath?: string;
		/** The text/plain body. */
		content?: string;
	};
	'apacheAirflowJobs.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
	};
	'apacheAirflowJobs.getAirflowPoolTemplate': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow pool template ID. */
		poolTemplateId: string;
	};
	'apacheAirflowJobs.getAirflowWorkspaceSettings': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'apacheAirflowJobs.getCompute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
	};
	'apacheAirflowJobs.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** The format of the Apache Airflow job public definition. If no format is provided, the default Apache Airflow job definition format is used. */
		format?: string;
	};
	'apacheAirflowJobs.getEnvironment': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
	};
	'apacheAirflowJobs.getFile': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** The file path relative to the Apache Airflow job root. It must begin with either 'dags/' or 'plugins/' (for example, `dags/example_dag.py`). */
		filePath: string;
	};
	'apacheAirflowJobs.getSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
	};
	'apacheAirflowJobs.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'apacheAirflowJobs.listAirflowPoolTemplates': {
		/** The workspace ID. */
		workspaceId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'apacheAirflowJobs.listFiles': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** The folder path to list. If not provided, the root directory is used. */
		rootPath?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'apacheAirflowJobs.listLibraries': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'apacheAirflowJobs.startEnvironment': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
	};
	'apacheAirflowJobs.stopEnvironment': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
	};
	'apacheAirflowJobs.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** The Apache Airflow job display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The Apache Airflow job description. Maximum length is 256 characters. */
		description?: string;
	};
	'apacheAirflowJobs.updateAirflowWorkspaceSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** The default pool template ID for the workspace. */
		defaultPoolTemplateId?: string;
	};
	'apacheAirflowJobs.updateCompute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** The pool template ID. */
		poolTemplateId: string;
	};
	'apacheAirflowJobs.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricApacheAirflowJobDefinition;
	};
	'apacheAirflowJobs.updateSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Apache Airflow job ID. */
		apacheAirflowJobId: string;
		/** Environment variables to configure for the Airflow environment. When updating, users must submit the complete set of desired values; existing values will be replaced. */
		environmentVariables?: Array<MicrosoftFabricNameValuePair>;
		/** Airflow configuration overrides. When updating, users must submit the complete set of desired values; existing values will be replaced. */
		airflowConfigurationOverrides?: Array<MicrosoftFabricNameValuePair>;
		/** The triggerers status for the Airflow environment. When set to `Disabled`, triggerers do not run. When set to `Enabled`, triggerers resume running. Disabling triggerers does not delete any environment settings. */
		triggerers?: MicrosoftFabricTriggerersStatus;
	};
	'appBackends.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AppBackend display name. The name can't exceed 91 characters, can't use special characters (< > * % & : \ / ? # ! [ ] = @ ^ " ' ; ( ) `), can't end with a period or space, and can't be a reserved name (master, msdb, model, tempdb, resource). */
		displayName: string;
		/** The AppBackend description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the AppBackend is created with the workspace as its folder. */
		folderId?: string;
		/** The sensitivity label settings for the AppBackend. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'appBackends.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AppBackend ID. */
		appBackendId: string;
	};
	'appBackends.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AppBackend ID. */
		appBackendId: string;
	};
	'appBackends.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Indicates whether to list items recursively. If `true`, lists items in the folder and all nested folders. If `false`, lists only the items directly within the folder. Default is `true`. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'appBackends.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AppBackend ID. */
		appBackendId: string;
		/** The AppBackend display name. The name can't exceed 91 characters, can't use special characters (< > * % & : \ / ? # ! [ ] = @ ^ " ' ; ( ) `), can't end with a period or space, and can't be a reserved name (master, msdb, model, tempdb, resource). */
		displayName?: string;
		/** The AppBackend description. Maximum length is 256 characters. */
		description?: string;
	};
	'azureDatabricksStorages.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AzureDatabricksStorage display name. The display name must follow naming rules according to the item type. */
		displayName: string;
		/** The AzureDatabricksStorage description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the AzureDatabricksStorage is created with the workspace as its folder. */
		folderId?: string;
		/** The AzureDatabricksStorage public definition. */
		definition?: MicrosoftFabricAzureDatabricksStorageDefinition;
		/** The sensitivity label settings for the AzureDatabricksStorage. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'azureDatabricksStorages.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AzureDatabricksStorage ID. */
		azureDatabricksStorageId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'azureDatabricksStorages.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AzureDatabricksStorage ID. */
		azureDatabricksStorageId: string;
	};
	'azureDatabricksStorages.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AzureDatabricksStorage ID. */
		azureDatabricksStorageId: string;
		/** The format of the AzureDatabricksStorage public definition. Additional formats may be added over time. AzureDatabricksStorageV1: AzureDatabricksStorage version 1 definition format. */
		format?: 'AzureDatabricksStorageV1';
	};
	'azureDatabricksStorages.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in the specified folder, optionally including items in nested folders. When `true`, items in the folder and all nested folders are listed. When `false`, only items directly in the folder are listed. The default value is `true`. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'azureDatabricksStorages.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AzureDatabricksStorage ID. */
		azureDatabricksStorageId: string;
		/** The AzureDatabricksStorage display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The AzureDatabricksStorage description. Maximum length is 256 characters. */
		description?: string;
	};
	'azureDatabricksStorages.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The AzureDatabricksStorage ID. */
		azureDatabricksStorageId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file. */
		updateMetadata?: boolean;
		/** The AzureDatabricksStorage public definition. */
		definition: MicrosoftFabricAzureDatabricksStorageDefinition;
	};
	'capacities.get': {
		/** The capacity ID. */
		capacityId: string;
	};
	'capacities.getOverageConfiguration': {
		/** The capacity ID. */
		capacityId: string;
	};
	'capacities.list': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'capacities.updateOverageConfiguration': {
		/** The capacity ID. */
		capacityId: string;
		/** The overage state. When set to `Disabled`, `thresholdCapacityUnitHours` is automatically reset to 0. */
		state?: MicrosoftFabricCapacityOverageState;
		/** The capacity unit hours threshold for overage. Valid range is 0 to 240000. Setting to 0 automatically disables overage. */
		thresholdCapacityUnitHours?: number;
	};
	'catalog.search': {
		/** The text query for the search. This field supports searching across the display name, workspace display name, and description of the CatalogEntry. The search field supports the following operators: * " " : Double quotes; match the enclosed words as an exact phrase. * \* : Asterisk; wildcard matching zero or more characters. * ? : Question mark; wildcard matching a single character. * && : Doubl... */
		search?: string;
		/** The page size that needs to be returned. Page size must be between 1 and 1000. Defaults to 50. */
		pageSize?: number;
		/** The filter for the search. Additional filter options may be added over time. The filter parameter supports the following properties: * **Type**: Matches the `type` property of a catalog entry, for example `Report`, `Lakehouse`, or `Workspace`. A single filter can specify at most 500 Type values, each up to 50 characters long. * **WorkspaceId**: The ID of the workspace that contains the catalog ... */
		filter?: string;
		/** The continuation token for the next page. A continuation token carries forward the `search`, `filter`, and `pageSize` of the original request, so it may be sent on its own. It must not be combined with `search` or `filter` in the same request; doing so returns an error. */
		continuationToken?: string;
	};
	'connections.addRoleAssignment': {
		/** The ID of the connection. */
		connectionId: string;
		/** The principal. */
		principal: MicrosoftFabricPrincipalVariants;
		/** The connection role of the principal. */
		role: MicrosoftFabricAssignableConnectionRole;
	};
	'connections.create': {
		/** Which kind: OnPremisesGateway, ShareableCloud, StreamingVirtualNetworkGateway, VirtualNetworkGateway. */
		connectivityType:
			| 'OnPremisesGateway'
			| 'ShareableCloud'
			| 'StreamingVirtualNetworkGateway'
			| 'VirtualNetworkGateway';
		/** The display name of the connection. Maximum length is 200 characters. */
		displayName: string;
		/** The connection details of the connection. */
		connectionDetails: MicrosoftFabricCreateConnectionDetails;
		/** (Optional) The privacy level of the connection. When no value is passed, this is set to 'Organizational'. */
		privacyLevel?: MicrosoftFabricPrivacyLevel;
		/** The object ID of the primary gateway of the on-premises gateway that the connection is created under. */
		gatewayId?: string;
		credentialDetails:
			| MicrosoftFabricCreateOnPremisesCredentialDetails
			| MicrosoftFabricCreateCredentialDetails;
		/** Allow this connection to be utilized with either on-premises data gateways or VNet data gateways. */
		allowConnectionUsageInGateway?: boolean;
		/** Allow this connection to be used with items that allow user-controlled code such as Notebook */
		allowUsageInUserControlledCode?: boolean;
	};
	'connections.delete': {
		/** The ID of the connection. */
		connectionId: string;
	};
	'connections.deleteRoleAssignment': {
		/** The ID of the connection */
		connectionId: string;
		/** The ID of the role assignment */
		connectionRoleAssignmentId: string;
	};
	'connections.get': {
		/** The ID of the connection. */
		connectionId: string;
	};
	'connections.getRoleAssignment': {
		/** The ID of the connection */
		connectionId: string;
		/** The ID of the connection role assignment */
		connectionRoleAssignmentId: string;
	};
	'connections.list': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'connections.listRoleAssignments': {
		/** The ID of the connection. */
		connectionId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'connections.listSupportedTypes': {
		/** The gateway to list supported connection types. If omitted, the API lists supported connection types in the cloud. */
		gatewayId?: string;
		/** Setting that controls whether to show all creation methods. True - Show all creation methods, False - Show only recommended creation methods. */
		showAllCreationMethods?: boolean;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'connections.test': {
		/** The ID of the connection. */
		connectionId: string;
	};
	'connections.update': {
		/** The ID of the connection. */
		connectionId: string;
		/** Which kind: OnPremisesGateway, OnPremisesGatewayPersonal, PersonalCloud, ShareableCloud, StreamingVirtualNetworkGateway, VirtualNetworkGateway. */
		connectivityType:
			| 'OnPremisesGateway'
			| 'OnPremisesGatewayPersonal'
			| 'PersonalCloud'
			| 'ShareableCloud'
			| 'StreamingVirtualNetworkGateway'
			| 'VirtualNetworkGateway';
		/** The privacy level of the connection. */
		privacyLevel?: MicrosoftFabricPrivacyLevel;
		/** The display name of the connection. Maximum length is 200 characters. */
		displayName?: string;
		credentialDetails?:
			| MicrosoftFabricUpdateOnPremisesGatewayCredentialDetails
			| MicrosoftFabricUpdateOnPremisesGatewayPersonalCredentialDetails
			| MicrosoftFabricUpdateCredentialDetails;
		/** Allow this connection to be utilized with either on-premises data gateways or VNet data gateways. */
		allowConnectionUsageInGateway?: boolean;
	};
	'connections.updateRoleAssignment': {
		/** The ID of the connection */
		connectionId: string;
		/** The ID of the role assignment */
		connectionRoleAssignmentId: string;
		/** The connection role of the principal. */
		role: MicrosoftFabricAssignableConnectionRole;
	};
	'copyJobs.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The CopyJob description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the CopyJob is created with the workspace as its folder. */
		folderId?: string;
		/** The CopyJob public definition. */
		definition?: MicrosoftFabricCopyJobDefinition;
		/** The sensitivity label settings for the CopyJob. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'copyJobs.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'copyJobs.deleteExecuteSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** The CopyJob schedule ID. */
		scheduleId: string;
	};
	'copyJobs.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
	};
	'copyJobs.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** The format of the CopyJob public definition. */
		format?: string;
	};
	'copyJobs.getExecuteJobInstance': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** The job instance ID. */
		jobInstanceId: string;
	};
	'copyJobs.getExecuteSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** The CopyJob schedule ID. */
		scheduleId: string;
	};
	'copyJobs.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'copyJobs.listExecuteJobInstances': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'copyJobs.listExecuteSchedules': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'copyJobs.reset': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** Whether to reset all CopyJob entities. */
		resetAllCopyJobEntities?: boolean;
		/** A list of CopyJob entities to reset. */
		copyJobEntitiesToReset?: Array<MicrosoftFabricCopyJobEntityReset>;
	};
	'copyJobs.runOnDemandExecute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
	};
	'copyJobs.scheduleExecute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
	};
	'copyJobs.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** The CopyJob display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The CopyJob description. Maximum length is 256 characters. */
		description?: string;
	};
	'copyJobs.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricCopyJobDefinition;
	};
	'copyJobs.updateExecuteSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The CopyJob ID. */
		copyJobId: string;
		/** The CopyJob schedule ID. */
		scheduleId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
	};
	'cosmosDbDatabases.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Cosmos DB database display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The Cosmos DB database description. Maximum length is 256 characters. */
		description?: string;
		/** The Cosmos DB database definition. */
		definition?: MicrosoftFabricCosmosDBDatabaseDefinition;
		/** The sensitivity label settings for the Cosmos DB database. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'cosmosDbDatabases.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Cosmos DB database ID. */
		cosmosDbDatabaseId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'cosmosDbDatabases.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Cosmos DB database ID. */
		cosmosDbDatabaseId: string;
	};
	'cosmosDbDatabases.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Cosmos DB database ID. */
		cosmosDbDatabaseId: string;
		/** The format of the Cosmos DB database public definition. */
		format?: string;
	};
	'cosmosDbDatabases.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'cosmosDbDatabases.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Cosmos DB database ID. */
		cosmosDbDatabaseId: string;
		/** The Cosmos DB database description. Maximum length is 256 characters. */
		description?: string;
	};
	'cosmosDbDatabases.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Cosmos DB database ID. */
		cosmosDbDatabaseId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file. > NOTE: The CosmosDBDatabase item type does not support renaming via the .platform file. */
		updateMetadata?: boolean;
		definition: MicrosoftFabricCosmosDBDatabaseDefinition;
	};
	'customStreamConnectors.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Custom Stream Connector display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The Custom Stream Connector description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the Custom Stream Connector is created with the workspace as its folder. */
		folderId?: string;
		/** The Custom Stream Connector public definition. Providing a `definition` is optional; when supplied, the Custom Stream Connector is created with that content. If it is omitted, the Custom Stream Connector is created without a definition and its content can be supplied later through the update definition API. This item type does not support `creationPayload`. */
		definition?: MicrosoftFabricCustomStreamConnectorDefinition;
	};
	'customStreamConnectors.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Custom Stream Connector ID. */
		customStreamConnectorId: string;
	};
	'customStreamConnectors.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Custom Stream Connector ID. */
		customStreamConnectorId: string;
	};
	'customStreamConnectors.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Custom Stream Connector ID. */
		customStreamConnectorId: string;
		/** The format of the Custom Stream Connector public definition. */
		format?: string;
	};
	'customStreamConnectors.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'customStreamConnectors.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Custom Stream Connector ID. */
		customStreamConnectorId: string;
		/** The Custom Stream Connector display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The Custom Stream Connector description. Maximum length is 256 characters. */
		description?: string;
	};
	'customStreamConnectors.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Custom Stream Connector ID. */
		customStreamConnectorId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file. */
		updateMetadata?: boolean;
		definition: MicrosoftFabricCustomStreamConnectorDefinition;
	};
	'dashboards.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataAccessRoles.createOrUpdate': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ID of the Fabric item to put the roles. */
		itemId: string;
		/** Used to trigger a dry run of the API call. True - The API call will trigger a dry run and no roles will be changed. False - Will not trigger a dry run and roles will be updated. */
		dryRun?: boolean;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag matches the provided ETag. */
		'If-Match'?: string;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag doesn't match the provided ETag. */
		'If-None-Match'?: string;
		/** A list of roles that are used to manage data access security and ensure that only authorized users can view certain data. A role represents a set of permissions and permission scopes that define what actions its members are allowed to perform for the data in scope. Members are users or groups who have been granted the role, and they can read the data based on the permissions assigned to the rol... */
		value?: Array<MicrosoftFabricDataAccessRole>;
	};
	'dataAccessRoles.createOrUpdateSingle': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ID of the Fabric item to create or update the role on. */
		itemId: string;
		/** Determines the behavior when there are conflicting data access role assignments. Overwrite means new assignments replace existing ones. Abort means the operation fails if there are conflicts. Additional dataAccessRoleConflictPolicy types may be added over time. Overwrite: Create a new role or overwrite existing role with the provided definition; Abort: Abort the operation when there is a confli... */
		dataAccessRoleConflictPolicy?: 'Overwrite' | 'Abort';
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag matches the provided ETag. */
		'If-Match'?: string;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag doesn't match the provided ETag. */
		'If-None-Match'?: string;
		/** The name of the Data access role. */
		name: string;
		/** The kind of the Data access role. Currently, the only supported kind is `Policy`. Additional kind types may be added over time. Policy: Policy-based data access role. */
		kind?: 'Policy';
		/** The array of permissions that make up the Data access role. */
		decisionRules: Array<MicrosoftFabricDecisionRule>;
		/** The members object which contains the members of the role as arrays of different member types. */
		members?: MicrosoftFabricMembers;
	};
	'dataAccessRoles.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ID of the Fabric item to delete the role from. */
		itemId: string;
		/** The name of the role to delete. */
		roleName: string;
	};
	'dataAccessRoles.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ID of the Fabric item to get the role from. */
		itemId: string;
		/** The name of the role to retrieve. */
		roleName: string;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag matches the provided ETag. */
		'If-Match'?: string;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag doesn't match the provided ETag. */
		'If-None-Match'?: string;
	};
	'dataAccessRoles.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ID of the Fabric item to put the roles. */
		itemId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataAccessRoles.listPrincipalAccess': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ID of the Fabric item to evaluate access on. */
		itemId: string;
		/** The object ID of the principal whose effective access is evaluated. A workspace viewer or contributor may only specify their own object ID. If omitted, default value is the caller's id */
		principalId?: string;
		/** Scopes results to entries under a known customer-facing root path (Right now, only `Tables` or `Files` are accepted). When omitted, results cover the entire item. Wildcards aren't supported, and unrecognized paths are rejected. */
		rootPath?: string;
		/** When `true`, resolves high-level table grants into individual expanded table entries. Only valid when `rootPath` scopes to tables. */
		expandTables?: boolean;
		/** The requested number of entries to return per page. The default is 500 and the server-enforced maximum is 1000. Larger values are clamped to the maximum. */
		pageSize?: number;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag matches the provided ETag. */
		'If-Match'?: string;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag doesn't match the provided ETag. */
		'If-None-Match'?: string;
	};
	'dataAgents.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The DataAgent description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the DataAgent is created with the workspace as its folder. */
		folderId?: string;
		/** The DataAgent public definition. */
		definition?: MicrosoftFabricDataAgentPublicDefinition;
		/** The sensitivity label settings for the DataAgent. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'dataAgents.createStagingDatasource': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource type to create. */
		type: MicrosoftFabricDatasourceType;
		itemReference?: MicrosoftFabricItemReferenceById;
		lakehouseReference?: MicrosoftFabricItemReferenceById;
	};
	'dataAgents.createStagingDatasourceFewshot': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** Natural language question. */
		question: string;
		/** The SQL/KQL query answer. */
		query?: string;
	};
	'dataAgents.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'dataAgents.deleteAllStagingDatasourceFewshots': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
	};
	'dataAgents.deleteStagingDatasource': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
	};
	'dataAgents.deleteStagingDatasourceElement': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The element identifier. */
		id: string;
	};
	'dataAgents.deleteStagingDatasourceFewshot': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The fewshot ID. */
		fewShotId: string;
	};
	'dataAgents.deleteStagingDatasourceTopic': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The topic file name (e.g., "company-policies.md"). Must end with the .md extension. */
		fileName: string;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag matches the provided ETag. */
		'If-Match'?: string;
	};
	'dataAgents.downloadFeedbackAttachments': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Fabric data agent ID. */
		dataAgentId: string;
		/** The ID of the feedback record. Use the `id` value from the Search Feedback (beta) results, exactly as returned. The maximum length is 200 characters. */
		feedbackId: string;
		/** The language of the retention notice in `README.txt`. Use a BCP 47 language tag, such as `en` or `en-US`, with a maximum length of 35 characters. If omitted, the default is `en`. Invalid tags return `400 InvalidInput`. */
		language?: string;
		/** Set to `true` to acknowledge that downloaded attachments don't preserve Microsoft sensitivity labels or protections. You must set it on every request. After earlier request checks pass, omission or boolean `false` returns `400 SensitivityLabelAcknowledgementRequired`. Repeated, empty, whitespace-only, or non-boolean values return `400 InvalidInput`. Letter case and surrounding spaces don't matt... */
		allowDownloadWithoutSensitivityLabel: boolean;
	};
	'dataAgents.downloadPublishedDatasourceTopic': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The topic file name (e.g., "company-policies.md"). Must end with the .md extension. */
		fileName: string;
	};
	'dataAgents.downloadStagingDatasourceTopic': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The topic file name (e.g., "company-policies.md"). Must end with the .md extension. */
		fileName: string;
	};
	'dataAgents.formatStagingDatasourceTopic': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The topic file name (e.g., "company-policies.md"). Must end with the .md extension. */
		fileName: string;
	};
	'dataAgents.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
	};
	'dataAgents.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The format of the data agent public definition. */
		format?: string;
	};
	'dataAgents.getFeedback': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Fabric data agent ID. */
		dataAgentId: string;
		/** The ID of the feedback record. Use the `id` value from the Search Feedback (beta) results, exactly as returned. The maximum length is 200 characters. */
		feedbackId: string;
	};
	'dataAgents.getPublishedDatasource': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
	};
	'dataAgents.getPublishedDatasourceFewshot': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The fewshot ID. */
		fewShotId: string;
	};
	'dataAgents.getPublishedSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
	};
	'dataAgents.getStagingDatasource': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
	};
	'dataAgents.getStagingDatasourceFewshot': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The fewshot ID. */
		fewShotId: string;
	};
	'dataAgents.getStagingSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
	};
	'dataAgents.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
	};
	'dataAgents.listPublishedDatasourceElements': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The identifier of a parent element. Omit to get the root level. */
		rootId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataAgents.listPublishedDatasourceFewshots': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataAgents.listPublishedDatasourceTopics': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataAgents.listPublishedDatasources': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataAgents.listStagingDatasourceElements': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The identifier of a parent element. Omit to get the root level. */
		rootId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataAgents.listStagingDatasourceFewshots': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataAgents.listStagingDatasourceTopics': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataAgents.listStagingDatasources': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataAgents.publish': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** A description shown when the agent appears in other experiences. */
		publishedDescription?: string;
	};
	'dataAgents.resetStaging': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
	};
	'dataAgents.searchFeedback': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Fabric data agent ID. */
		dataAgentId: string;
		/** The maximum number of feedback records to return for the initial request. The value must be an integer from 1 through 9,999. The default is 50 only when this parameter is omitted. Malformed, overflowing, repeated, or empty values return `InvalidInput`. Large values can increase latency and the risk of throttling. Omit this parameter when using a continuation token. */
		pageSize?: number;
		/** A token returned by the preceding page to retrieve the next page of results. Use it exactly as returned, without interpreting or changing it. The token is valid for 24 hours and can be used only with the same tenant, signed-in user, workspace, Fabric data agent, and resolved MetaOS title identifier. Changing that title invalidates outstanding tokens; republishing with the same title does not it... */
		continuationToken?: string;
		/** An optional free-text search term with a maximum length of 200 characters. Control characters, including newlines and tabs, return `InvalidInput`. The provider searches the feedback comment, feedback ID, submitter email, and submitter user ID. Matching, tokenization, and case behavior are provider-defined. */
		search?: string;
		/** The inclusive lower bound for the feedback submission time. Provide an RFC 3339 timestamp with `Z` or a numeric UTC offset, for example, `2026-07-01T00:00:00-04:00`. */
		startSubmittedDateTime?: string;
		/** The inclusive upper bound for the feedback submission time. Provide an RFC 3339 timestamp with `Z` or a numeric UTC offset, for example, `2026-08-01T00:00:00Z`. */
		endSubmittedDateTime?: string;
		/** The typed allowlist of filters applied to the feedback query. */
		filter?: MicrosoftFabricFeedbackFilter;
		/** The property used to sort the feedback. */
		sortBy?: MicrosoftFabricFeedbackSortBy;
		/** The sort order applied to the feedback. If not specified, the default is `Descending`. */
		sortOrder?: MicrosoftFabricFeedbackSortOrder;
	};
	'dataAgents.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The DataAgent display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The DataAgent description. Maximum length is 256 characters. */
		description?: string;
	};
	'dataAgents.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricDataAgentPublicDefinition;
	};
	'dataAgents.updateStagingDatasource': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** Custom AI instructions specific to this datasource. */
		instructions?: string;
		/** The description of the datasource. */
		description?: string;
	};
	'dataAgents.updateStagingDatasourceElement': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The element identifier. */
		id: string;
		/** Select or deselect the element. When deselected, the element configuration is preserved and restored when re-selected. */
		isSelected?: boolean;
		/** Set a custom description for the element. */
		description?: string;
	};
	'dataAgents.updateStagingDatasourceFewshot': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The fewshot ID. */
		fewShotId: string;
		/** Natural language question. */
		question?: string;
		/** The SQL/KQL query answer. */
		query?: string;
	};
	'dataAgents.updateStagingSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** Custom AI system prompt for the DataAgent. */
		aiInstructions?: string;
	};
	'dataAgents.uploadStagingDatasourceTopic': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataAgent ID. */
		dataAgentId: string;
		/** The datasource ID. */
		datasourceId: string;
		/** The topic file name (e.g., "company-policies.md"). Must end with the .md extension. */
		fileName: string;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag matches the provided ETag. */
		'If-Match'?: string;
		/** The text/markdown body. */
		content: string;
	};
	'dataBuildToolJobs.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataBuildToolJob display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The DataBuildToolJob description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the DataBuildToolJob is created with the workspace as its folder. */
		folderId?: string;
		/** The DataBuildToolJob public definition. */
		definition?: MicrosoftFabricDataBuildToolJobPublicDefinition;
		/** The sensitivity label settings for the DataBuildToolJob. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'dataBuildToolJobs.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataBuildToolJob ID. */
		dataBuildToolJobId: string;
	};
	'dataBuildToolJobs.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataBuildToolJob ID. */
		dataBuildToolJobId: string;
	};
	'dataBuildToolJobs.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataBuildToolJob ID. */
		dataBuildToolJobId: string;
		/** The format of the DataBuildToolJob definition. */
		format?: string;
	};
	'dataBuildToolJobs.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataBuildToolJobs.runOnDemandExecute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataBuildToolJob item ID. */
		dataBuildToolJobId: string;
	};
	'dataBuildToolJobs.schedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataBuildToolJob ID. */
		dataBuildToolJobId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
	};
	'dataBuildToolJobs.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataBuildToolJob ID. */
		dataBuildToolJobId: string;
		/** The DataBuildToolJob display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The DataBuildToolJob description. Maximum length is 256 characters. */
		description?: string;
	};
	'dataBuildToolJobs.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The DataBuildToolJob ID. */
		dataBuildToolJobId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file. */
		updateMetadata?: boolean;
		definition: MicrosoftFabricDataBuildToolJobPublicDefinition;
	};
	'dataPipelines.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline display name. */
		displayName: string;
		/** The data pipeline description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the data pipeline is created with the workspace as its folder. */
		folderId?: string;
		/** The data pipeline public definition. */
		definition?: MicrosoftFabricDataPipelineDefinition;
		/** The sensitivity label settings for the data pipeline. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'dataPipelines.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'dataPipelines.deleteExecuteSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
		/** The data pipeline schedule ID. */
		scheduleId: string;
	};
	'dataPipelines.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
	};
	'dataPipelines.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
		/** The format of the data pipeline public definition. */
		format?: string;
	};
	'dataPipelines.getExecuteJobInstance': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
		/** The job instance ID. */
		jobInstanceId: string;
	};
	'dataPipelines.getExecuteSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
		/** The data pipeline schedule ID. */
		scheduleId: string;
	};
	'dataPipelines.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataPipelines.listExecuteJobInstances': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataPipelines.listExecuteSchedules': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataPipelines.runOnDemandExecute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
	};
	'dataPipelines.scheduleExecute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
	};
	'dataPipelines.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
		/** The data pipeline display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The data pipeline description. Maximum length is 256 characters. */
		description?: string;
	};
	'dataPipelines.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricDataPipelineDefinition;
	};
	'dataPipelines.updateExecuteSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The data pipeline ID. */
		dataPipelineId: string;
		/** The data pipeline schedule ID. */
		scheduleId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
	};
	'dataflows.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Dataflow display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The Dataflow description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the Dataflow is created with the workspace as its folder. */
		folderId?: string;
		/** The Dataflow public definition. */
		definition?: MicrosoftFabricDataflowDefinition;
		/** The sensitivity label settings for the Dataflow. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'dataflows.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Dataflow ID. */
		dataflowId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'dataflows.discoverParameters': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Dataflow ID. */
		dataflowId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataflows.executeQuery': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Dataflow ID. */
		dataflowId: string;
		/** The name of the query to execute from the dataflow (or from the custom mashup document if provided). */
		queryName: string;
		/** Optional custom mashup document to override the dataflow's default mashup. */
		customMashupDocument?: string;
	};
	'dataflows.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Dataflow ID. */
		dataflowId: string;
	};
	'dataflows.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Dataflow ID. */
		dataflowId: string;
		/** The format of the dataflow public definition. */
		format?: string;
	};
	'dataflows.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataflows.listUpgradeReadiness': {
		/** The workspace ID. */
		workspaceId: string;
		/** The maximum number of results per page. The value must be between 1 and 30. When omitted, the server selects the page size. */
		pageSize?: number;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'dataflows.runOnDemandApplyChanges': {
		/** The workspace ID. */
		workspaceId: string;
		/** The dataflow ID. */
		dataflowId: string;
	};
	'dataflows.runOnDemandExecute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The dataflow ID. */
		dataflowId: string;
		/** Payload for run on-demand execute job request. Needed only if the dataflow has parameterization enabled. */
		executionData?: MicrosoftFabricDataflowExecutionPayload;
	};
	'dataflows.scheduleApplyChanges': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		dataflowId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
		/** The execution data for a scheduled job. This is fixed static data, defined by the specific item job type. */
		executionData?: { [key: string]: MicrosoftFabricJsonValue };
	};
	'dataflows.scheduleExecute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		dataflowId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
		/** The execution data for a scheduled job. This is fixed static data, defined by the specific item job type. */
		executionData?: { [key: string]: MicrosoftFabricJsonValue };
	};
	'dataflows.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Dataflow ID. */
		dataflowId: string;
		/** The Dataflow display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The Dataflow description. Maximum length is 256 characters. */
		description?: string;
	};
	'dataflows.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Dataflow ID. */
		dataflowId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricDataflowDefinition;
	};
	'dataflows.upgrade': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Gen1 dataflows to upgrade in the specified workspace. */
		dataflows: Array<MicrosoftFabricGen1DataflowUpgradeTarget>;
	};
	'datamarts.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'deploymentPipelines.addRoleAssignment': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** The principal. */
		principal: MicrosoftFabricPrincipalVariants;
		/** The deployment pipeline role of the principal. */
		role: MicrosoftFabricDeploymentPipelineRole;
	};
	'deploymentPipelines.assignWorkspaceToStage': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** The deployment pipeline stage ID. */
		stageId: string;
		/** The workspace ID. */
		workspaceId: string;
	};
	'deploymentPipelines.create': {
		/** The display name for the deployment pipeline. The display name cannot contain more than 256 characters. */
		displayName: string;
		/** The description for the deployment pipeline. The description cannot contain more than 1024 characters. */
		description?: string;
		/** The collection of deployment pipeline stages. */
		stages: Array<MicrosoftFabricDeploymentPipelineStageRequest>;
	};
	'deploymentPipelines.delete': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
	};
	'deploymentPipelines.deleteRoleAssignment': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** The principal ID. */
		principalId: string;
	};
	'deploymentPipelines.deployStageContent': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** Set to `true` to enable Beta functionality, including deployment plan support. When omitted or set to `false`, only generally available functionality is accessible and deployment plan input is not accepted. */
		beta?: boolean;
		/** The ID of the source stage. */
		sourceStageId: string;
		/** The ID of the target stage. */
		targetStageId: string;
		/** The configuration details for creating a new workspace. Required when deploying to a stage that has no assigned workspaces, otherwise it is ignored. The deployment will fail if the new workspace configuration details aren't provided when required. */
		createdWorkspaceDetails?: MicrosoftFabricDeploymentPipelineNewWorkspaceConfiguration;
		/** A note describing the deployment. The text size is limited to 1024 characters. */
		note?: string;
		/** A list of items to be deployed. If not used, all supported stage items are deployed. */
		items?: Array<MicrosoftFabricItemDeploymentRequest>;
		/** Deployment options that control the behavior of the deployment. */
		options?: MicrosoftFabricDeploymentOptions;
	};
	'deploymentPipelines.get': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
	};
	'deploymentPipelines.getOperation': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** The operation ID. */
		operationId: string;
	};
	'deploymentPipelines.getStage': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** The deployment pipeline stage ID. */
		stageId: string;
	};
	'deploymentPipelines.list': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'deploymentPipelines.listOperations': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'deploymentPipelines.listRoleAssignments': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'deploymentPipelines.listStageItems': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** The deployment pipeline stage ID. */
		stageId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'deploymentPipelines.listStages': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'deploymentPipelines.unassignWorkspaceFromStage': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** The deployment pipeline stage ID. */
		stageId: string;
	};
	'deploymentPipelines.update': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** The display name for the deployment pipeline. The display name cannot contain more than 256 characters. */
		displayName?: string;
		/** The description for the deployment pipeline. The description cannot contain more than 1024 characters. */
		description?: string;
	};
	'deploymentPipelines.updateStage': {
		/** The deployment pipeline ID. */
		deploymentPipelineId: string;
		/** The deployment pipeline stage ID. */
		stageId: string;
		/** The deployment pipeline stage display name. The display name cannot contain more than 256 characters. */
		displayName: string;
		/** The deployment pipeline stage description. The description cannot contain more than 1024 characters. */
		description?: string;
		/** Whether the deployment pipeline stage is public. */
		isPublic?: boolean;
	};
	'deploymentPlans.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The deployment plan display name. The display name must follow naming rules according to the item type. */
		displayName: string;
		/** The deployment plan description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the deployment plan is created with the workspace as its folder. */
		folderId?: string;
		/** The deployment plan public definition. */
		definition?: MicrosoftFabricDeploymentPlanPublicDefinition;
		/** The sensitivity label settings for the deployment plan. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'deploymentPlans.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The deployment plan ID. */
		deploymentPlanId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'deploymentPlans.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The deployment plan ID. */
		deploymentPlanId: string;
	};
	'deploymentPlans.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The deployment plan ID. */
		deploymentPlanId: string;
		/** The format of the deployment plan definition. */
		format?: string;
	};
	'deploymentPlans.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in the specified folder and its nested folders, or only in the specified folder. When set to `true`, all items in the folder and its nested folders are listed. When set to `false`, only items in the folder are listed. The default value is `true`. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'deploymentPlans.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The deployment plan ID. */
		deploymentPlanId: string;
		/** The deployment plan display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The deployment plan description. Maximum length is 256 characters. */
		description?: string;
	};
	'deploymentPlans.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The deployment plan ID. */
		deploymentPlanId: string;
		/** When set to `true` and the `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file. */
		updateMetadata?: boolean;
		definition: MicrosoftFabricDeploymentPlanPublicDefinition;
	};
	'digitalTwinBuilderFlows.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Digital Twin Builder Flow display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The Digital Twin Builder Flow description. Maximum length is 256 characters. */
		description?: string;
		/** The creation payload. Use `definition` or `creationPayload`. You can't use both at the same time. */
		creationPayload?: MicrosoftFabricDigitalTwinBuilderFlowCreationPayload;
		/** The Digital Twin Builder Flow public definition. */
		definition?: MicrosoftFabricDigitalTwinBuilderFlowPublicDefinition;
		/** The sensitivity label settings for the Digital Twin Builder Flow. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'digitalTwinBuilderFlows.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Digital Twin Builder Flow ID. */
		digitalTwinBuilderFlowId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'digitalTwinBuilderFlows.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Digital Twin Builder Flow ID. */
		digitalTwinBuilderFlowId: string;
	};
	'digitalTwinBuilderFlows.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Digital Twin Builder Flow ID. */
		digitalTwinBuilderFlowId: string;
		/** The format of the Digital Twin Builder Flow public definition. */
		format?: string;
	};
	'digitalTwinBuilderFlows.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'digitalTwinBuilderFlows.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Digital Twin Builder Flow ID. */
		digitalTwinBuilderFlowId: string;
		/** The Digital Twin Builder Flow display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The Digital Twin Builder Flow description. Maximum length is 256 characters. */
		description?: string;
	};
	'digitalTwinBuilderFlows.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Digital Twin Builder Flow ID. */
		digitalTwinBuilderFlowId: string;
		/** When set to true and the Digital Twin Builder Flow.platform file is provided as part of the definition, the item's metadata is updated using the metadata in the Digital Twin Builder Flow.platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricDigitalTwinBuilderFlowPublicDefinition;
	};
	'digitalTwinBuilders.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The digitaltwinbuilder display name. The display name must follow naming rules according to item type i.e., It should start with letter, only has numbers and letters or _ and is less than 100. */
		displayName: string;
		/** The digitaltwinbuilder description. Maximum length is 256 characters. */
		description?: string;
		/** The DigitalTwinBuilder public definition. */
		definition?: MicrosoftFabricDigitalTwinBuilderDefinition;
		/** The sensitivity label settings for the DigitalTwinBuilder. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'digitalTwinBuilders.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The digitaltwinbuilder ID. */
		digitaltwinbuilderId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'digitalTwinBuilders.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The digitaltwinbuilder ID. */
		digitaltwinbuilderId: string;
	};
	'digitalTwinBuilders.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The digitaltwinbuilder ID. */
		digitaltwinbuilderId: string;
		/** The format of the DigitalTwinBuilder public definition. */
		format?: string;
	};
	'digitalTwinBuilders.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'digitalTwinBuilders.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The digitaltwinbuilder ID. */
		digitaltwinbuilderId: string;
		/** The DigitalTwinBuilder display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The DigitalTwinBuilder description. Maximum length is 256 characters. */
		description?: string;
	};
	'digitalTwinBuilders.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The digitaltwinbuilder ID. */
		digitaltwinbuilderId: string;
		/** Whether to update the item's metadata if it is provided in the `.platform` file. True - Update the metadata if it is provided in the `.platform` file as part of the definition, False - Do not update the metadata. */
		updateMetadata?: boolean;
		definition: MicrosoftFabricDigitalTwinBuilderDefinition;
	};
	'domains.get': {
		/** The domain ID. */
		domainId: string;
	};
	'domains.list': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'environments.cancelPublish': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
	};
	'environments.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment display name. */
		displayName: string;
		/** The environment description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the environment is created with the workspace as its folder. */
		folderId?: string;
		/** The environment public definition. */
		definition?: MicrosoftFabricEnvironmentDefinition;
		/** The sensitivity label settings for the environment. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'environments.createCustomLivePoolSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment item ID. */
		environmentId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
	};
	'environments.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'environments.deleteCustomLivePoolSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment item ID. */
		environmentId: string;
		/** The environment schedule ID. */
		scheduleId: string;
	};
	'environments.deleteStagingCustomLibrary': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
		/** The library name to be deleted. The library name needs to include its extension if it is a custom library, for example `samplefile.jar`. */
		libraryName: string;
	};
	'environments.exportPublishedExternalLibraries': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
	};
	'environments.exportStagingExternalLibraries': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
	};
	'environments.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
	};
	'environments.getCustomLivePoolSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment item ID. */
		environmentId: string;
		/** The environment schedule ID. */
		scheduleId: string;
	};
	'environments.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
		/** The format of the environment public definition. */
		format?: string;
	};
	'environments.getPoolActivation': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The environment identifier. */
		environmentId: string;
		/** The pool activation identifier. */
		activationId: string;
	};
	'environments.getPublishedSparkCompute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
	};
	'environments.getStagingPublishLog': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
	};
	'environments.getStagingSparkCompute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
	};
	'environments.importStagingExternalLibraries': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
		/** The file to send. */
		file: FileInput;
	};
	'environments.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'environments.listCustomLivePoolSchedules': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment item ID. */
		environmentId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'environments.listPoolActivations': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The environment identifier. */
		environmentId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
		/** The requested number of items per page. The server may return fewer items. If unspecified or exceeds the server maximum, the server uses its configured default. */
		pageSize?: number;
		/** An expression that filters the collection. Supported filter: `state eq '<state>'`. Supported values for `<state>`: `NotStarted`, `InProgress`, `Succeeded`, `Failed`, `Cancelled`, `Unknown`. */
		filter?: string;
	};
	'environments.listPublishedLibraries': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
		/** Token to retrieve the next page of results, if available. */
		continuationToken?: string;
	};
	'environments.listStagingLibraries': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
		/** Token to retrieve the next page of results, if available. */
		continuationToken?: string;
	};
	'environments.publish': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
	};
	'environments.removeStagingExternalLibrary': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
		/** The name of library. */
		name: string;
		/** The version of external library. */
		version: string;
	};
	'environments.runOnDemandCustomLivePool': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment item ID. */
		environmentId: string;
	};
	'environments.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
		/** The environment display name. */
		displayName?: string;
		/** The environment description. Maximum length is 256 characters. */
		description?: string;
	};
	'environments.updateCustomLivePoolSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment item ID. */
		environmentId: string;
		/** The environment schedule ID. */
		scheduleId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
	};
	'environments.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricEnvironmentDefinition;
	};
	'environments.updateStagingSparkCompute': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
		/** Environment pool has to be a valid custom pool. The name for a default workspace pool is *Starter Pool*. */
		instancePool?: MicrosoftFabricInstancePool;
		/** Spark driver core. Must be one of the following values: 4, 8, 16, 32, 64. */
		driverCores?: number;
		/** Spark driver memory. */
		driverMemory?: MicrosoftFabricCustomPoolMemory;
		/** Spark executor core. Must be one of the following values: 4, 8, 16, 32, 64. */
		executorCores?: number;
		/** Spark executor memory. */
		executorMemory?: MicrosoftFabricCustomPoolMemory;
		/** Dynamic executor allocation. */
		dynamicExecutorAllocation?: MicrosoftFabricDynamicExecutorAllocationProperties;
		/** Spark properties. */
		sparkProperties?: Array<MicrosoftFabricSparkProperty>;
		/** Runtime version, find the supported fabric runtimes. For example: 1.3 */
		runtimeVersion?: string;
		/** Controls whether the live pool is active. Setting `Disabled` turns it off but retains the hydration settings. Omit to leave the existing value unchanged. */
		customLivePoolSupport?: MicrosoftFabricCustomLivePoolSupport;
		/** Live pool hydration settings. Pass `null` to remove the hydration settings entirely. Omit to leave the existing value unchanged. */
		customLivePoolSettings?: MicrosoftFabricCustomLivePoolSettings;
	};
	'environments.uploadStagingCustomLibrary': {
		/** The workspace ID. */
		workspaceId: string;
		/** The environment ID. */
		environmentId: string;
		/** The library name to be uploaded. The library name needs to include its extension, for example `samplefile.jar`. */
		libraryName: string;
		/** The file to send. */
		file: FileInput;
	};
	'eventSchemaSets.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The EventSchemaSet display name. */
		displayName: string;
		/** The EventSchemaSet description. Maximum length is 256 characters. */
		description?: string;
		/** The EventSchemaSet public definition. */
		definition?: MicrosoftFabricEventSchemaSetPublicDefinition;
		/** The sensitivity label settings for the EventSchemaSet. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'eventSchemaSets.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The EventSchemaSet ID. */
		eventSchemaSetId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'eventSchemaSets.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The EventSchemaSet ID. */
		eventSchemaSetId: string;
	};
	'eventSchemaSets.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The EventSchemaSet ID. */
		eventSchemaSetId: string;
		/** The format of the EventSchemaSet public definition. */
		format?: string;
	};
	'eventSchemaSets.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'eventSchemaSets.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The EventSchemaSet ID. */
		eventSchemaSetId: string;
		/** The EventSchemaSet display name. */
		displayName?: string;
		/** The EventSchemaSet description. Maximum length is 256 characters. */
		description?: string;
	};
	'eventSchemaSets.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The EventSchemaSet ID. */
		eventSchemaSetId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricEventSchemaSetPublicDefinition;
	};
	'eventhouses.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventhouse display name. The eventhouse name can contain alphanumeric characters, underscores, periods, and hyphens. Special characters aren't supported. */
		displayName: string;
		/** The eventhouse description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the eventhouse is created with the workspace as its folder. */
		folderId?: string;
		/** The eventhouse creation payload. Use `definition` or `creationPayload`. You can't use both at the same time. */
		creationPayload?: MicrosoftFabricEventhouseCreationPayload;
		/** The eventhouse public definition. Use `definition` or `creationPayload`. You can't use both at the same time. */
		definition?: MicrosoftFabricEventhouseDefinition;
		/** The sensitivity label settings for the eventhouse. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'eventhouses.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventhouse ID. */
		eventhouseId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'eventhouses.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventhouse ID. */
		eventhouseId: string;
	};
	'eventhouses.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventhouse ID. */
		eventhouseId: string;
		/** The format of the eventhouse public definition. */
		format?: string;
	};
	'eventhouses.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'eventhouses.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventhouse ID. */
		eventhouseId: string;
		/** The eventhouse display name. The eventhouse name can contain alphanumeric characters, underscores, periods, and hyphens. Special characters aren't supported. */
		displayName?: string;
		/** The eventhouse description. Maximum length is 256 characters. */
		description?: string;
	};
	'eventhouses.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventhouse ID. */
		eventhouseId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricEventhouseDefinition;
	};
	'eventstreams.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The eventstream description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the eventstream is created with the workspace as its folder. */
		folderId?: string;
		/** The eventstream public definition. */
		definition?: MicrosoftFabricEventstreamDefinition;
		/** The sensitivity label settings for the eventstream. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'eventstreams.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'eventstreams.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
	};
	'eventstreams.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** The format of the eventstream public definition. */
		format?: string;
	};
	'eventstreams.getTopology': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
	};
	'eventstreams.getTopologyDestination': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** The destination ID. */
		destinationId: string;
	};
	'eventstreams.getTopologyDestinationConnection': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** The destination ID. */
		destinationId: string;
	};
	'eventstreams.getTopologySource': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** The source ID. */
		sourceId: string;
	};
	'eventstreams.getTopologySourceConnection': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** The source ID. */
		sourceId: string;
	};
	'eventstreams.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'eventstreams.pauseTopology': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
	};
	'eventstreams.pauseTopologyDestination': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** The eventstream destination ID. */
		destinationId: string;
	};
	'eventstreams.pauseTopologySource': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** The eventstream source ID. */
		sourceId: string;
	};
	'eventstreams.resumeTopology': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** The start type of the data source. */
		startType: MicrosoftFabricDataSourceStartType;
		/** The custom start time of the data source in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
		customStartDateTime?: string;
	};
	'eventstreams.resumeTopologyDestination': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** The eventstream destination ID. */
		destinationId: string;
		/** The start type of the data source. */
		startType: MicrosoftFabricDataSourceStartType;
		/** The custom start time of the data source in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
		customStartDateTime?: string;
	};
	'eventstreams.resumeTopologySource': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** The eventstream source ID. */
		sourceId: string;
		/** The start type of the data source. */
		startType: MicrosoftFabricDataSourceStartType;
		/** The custom start time of the data source in UTC, using the YYYY-MM-DDTHH:mm:ssZ format. */
		customStartDateTime?: string;
	};
	'eventstreams.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** The eventstream display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The eventstream description. Maximum length is 256 characters. */
		description?: string;
	};
	'eventstreams.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The eventstream ID. */
		eventstreamId: string;
		/** Whether to update the item's metadata if it is provided in the `.platform` file. True - Update the metadata if it is provided in the `.platform` file as part of the definition, False - Do not update the metadata. */
		updateMetadata?: boolean;
		definition: MicrosoftFabricEventstreamDefinition;
	};
	'externalDataShareInvitations.accept': {
		/** The external data share invitation ID. */
		invitationId: string;
		/** The provider tenant ID. */
		providerTenantId: string;
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The payload for the Accept External Data Share invitation request. */
		payload: MicrosoftFabricExternalDataShareAcceptRequestPayloadVariants;
	};
	'externalDataShareInvitations.get': {
		/** The external data share invitation ID. */
		invitationId: string;
		/** The external data share provider tenant ID. */
		providerTenantId: string;
	};
	'externalDataShares.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The path or list of paths that are to be externally shared. You can share up to 100 paths in each share. A valid path to an external data share must start with "Files/" or "Tables/". You can't share the root folder itself (Files or Tables). For example, these paths are valid: * "Files/MyFolder1" * "Tables/MySchema" * "Tables/MyTable1" */
		paths: Array<string>;
		/** The recipient who is invited to accept the external data share. */
		recipient: MicrosoftFabricPlatformBaseExternalDataShareRecipientVariants;
	};
	'externalDataShares.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The external data share ID. */
		externalDataShareId: string;
	};
	'externalDataShares.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The external data share ID. */
		externalDataShareId: string;
	};
	'externalDataShares.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'externalDataShares.revoke': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The external data share ID. */
		externalDataShareId: string;
	};
	'folders.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The folder display name. The name must meet Folder name requirements */
		displayName: string;
		/** The parent folder ID. If not specified or null, the folder is created with the workspace as its parent folder. */
		parentFolderId?: string;
	};
	'folders.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The folder ID. */
		folderId: string;
	};
	'folders.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The folder ID. */
		folderId: string;
	};
	'folders.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** This parameter allows users to filter folders based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** Lists folders in a folder and its nested folders, or just a folder only. True - All folders in the folder and its nested folders are listed, False - Only folders in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'folders.move': {
		/** The workspace ID. */
		workspaceId: string;
		/** The folder ID. */
		folderId: string;
		/** The destination folder ID. If not provided, the workspace is used as the destination folder. */
		targetFolderId?: string;
	};
	'folders.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The folder ID. */
		folderId: string;
		/** The folder display name. The name must meet Folder name requirements */
		displayName: string;
	};
	'gateways.addRoleAssignment': {
		/** The ID of the gateway. */
		gatewayId: string;
		/** The principal. */
		principal: MicrosoftFabricPrincipalVariants;
		/** The gateway role of the principal. */
		role: MicrosoftFabricGatewayRole;
	};
	'gateways.checkMemberStatus': {
		/** The ID of the gateway. */
		gatewayId: string;
		/** The ID of the gateway member. */
		gatewayMemberId: string;
	};
	'gateways.checkStatus': {
		/** The ID of the gateway. */
		gatewayId: string;
	};
	'gateways.create': {
		/** Which kind: StreamingVirtualNetwork, VirtualNetwork. */
		type: 'StreamingVirtualNetwork' | 'VirtualNetwork';
		/** The display name of the virtual network gateway. Maximum length is 200 characters. */
		displayName: string;
		/** The object ID of the Fabric license capacity. */
		capacityId?: string;
		/** The Azure virtual network resource. */
		virtualNetworkAzureResource: MicrosoftFabricVirtualNetworkAzureResource;
		/** The minutes of inactivity before the virtual network gateway goes into auto-sleep. Must be one of the following values: 30, 60, 90, 120, 150, 240, 360, 480, 720, 1440. */
		inactivityMinutesBeforeSleep?: number;
		/** The number of member gateways. A number between 1 and 11. Cannot be used together with maxMemberGatewayCount and minMemberGatewayCount. */
		numberOfMemberGateways?: number;
		/** The maximum number of member gateways. A number between 1 and 11. Cannot be used together with numberOfMemberGateways. minMemberGatewayCount must also be specified. maxMemberGatewayCount value must be greater than or equal to minMemberGatewayCount value. */
		maxMemberGatewayCount?: number;
		/** The minimum number of member gateways. A number between 1 and 11. Cannot be used together with numberOfMemberGateways. maxMemberGatewayCount must also be specified. minMemberGatewayCount value must be less than or equal to maxMemberGatewayCount value. */
		minMemberGatewayCount?: number;
	};
	'gateways.delete': {
		/** The ID of the gateway. */
		gatewayId: string;
	};
	'gateways.deleteMember': {
		/** The ID of the gateway. */
		gatewayId: string;
		/** The ID of the gateway member. */
		gatewayMemberId: string;
	};
	'gateways.deleteRoleAssignment': {
		/** The ID of the gateway */
		gatewayId: string;
		/** The ID of the role assignment */
		gatewayRoleAssignmentId: string;
	};
	'gateways.get': {
		/** The ID of the gateway. */
		gatewayId: string;
	};
	'gateways.getRoleAssignment': {
		/** The ID of the gateway */
		gatewayId: string;
		/** The ID of the gateway role assignment. */
		gatewayRoleAssignmentId: string;
	};
	'gateways.list': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'gateways.listMembers': {
		/** The ID of the gateway. */
		gatewayId: string;
	};
	'gateways.listRoleAssignments': {
		/** The ID of the gateway. */
		gatewayId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'gateways.restart': {
		/** The ID of the gateway. */
		gatewayId: string;
	};
	'gateways.shutdown': {
		/** The ID of the gateway. */
		gatewayId: string;
	};
	'gateways.update': {
		/** The ID of the gateway. */
		gatewayId: string;
		/** Which kind: OnPremises, StreamingVirtualNetwork, VirtualNetwork. */
		type: 'OnPremises' | 'StreamingVirtualNetwork' | 'VirtualNetwork';
		/** The name of the gateway. Maximum length is 200 characters. */
		displayName?: string;
		/** The load balancing setting of the on-premises gateway. */
		loadBalancingSetting?: MicrosoftFabricLoadBalancingSetting;
		/** Whether to allow cloud connections to refresh through this on-premises gateway. True - Allow, False - Do not allow. */
		allowCloudConnectionRefresh?: boolean;
		/** Whether to allow custom connectors to be used with this on-premises gateway. True - Allow, False - Do not allow. */
		allowCustomConnectors?: boolean;
		/** The object ID of the Fabric license capacity. */
		capacityId?: string;
		/** The minutes of inactivity before the virtual network gateway goes into auto-sleep. Must be one of the following values: 30, 60, 90, 120, 150, 240, 360, 480, 720, 1440. */
		inactivityMinutesBeforeSleep?: number;
		/** The number of member gateways. A number between 1 and 11. Cannot be used together with maxMemberGatewayCount and minMemberGatewayCount. */
		numberOfMemberGateways?: number;
		/** The maximum number of member gateways. A number between 1 and 11. Cannot be used together with numberOfMemberGateways. minMemberGatewayCount must also be specified. maxMemberGatewayCount value must be greater than or equal to minMemberGatewayCount value. */
		maxMemberGatewayCount?: number;
		/** The minimum number of member gateways. A number between 1 and 11. Cannot be used together with numberOfMemberGateways. maxMemberGatewayCount must also be specified. minMemberGatewayCount value must be less than or equal to maxMemberGatewayCount value. */
		minMemberGatewayCount?: number;
	};
	'gateways.updateMember': {
		/** The ID of the gateway. */
		gatewayId: string;
		/** The ID of the gateway member. */
		gatewayMemberId: string;
		/** The display name of the gateway member. Maximum length is 200 characters. */
		displayName?: string;
		/** Whether the gateway member is enabled. True - Enabled, False - Not enabled. */
		enabled?: boolean;
	};
	'gateways.updateRoleAssignment': {
		/** The ID of the gateway */
		gatewayId: string;
		/** The ID of the role assignment */
		gatewayRoleAssignmentId: string;
		/** The gateway role of the principal. */
		role: MicrosoftFabricGatewayRole;
	};
	'git.commit': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mode for the commit operation. */
		mode: MicrosoftFabricCommitMode;
		/** Full SHA hash that the workspace is synced to. The hash can be retrieved from the Git Status API. */
		workspaceHead?: string;
		/** Caller-free comment for this commit. Maximum length is 300 characters. If no comment is provided by the caller, use the default Git provider comment. */
		comment?: string;
		/** Specific items to commit. This is relevant only for the Selective commit mode. Mutually exclusive with itemsWithFileSelection. The items can be retrieved from the Git Status API. */
		items?: Array<MicrosoftFabricItemIdentifier>;
		/** Items with per-file selection for the FileLevelSelective commit mode. Mutually exclusive with items. Each entry specifies an item and optionally a list of file paths to commit. If selectedFiles is null or empty for an item, all files for that item are committed. */
		itemsWithFileSelection?: Array<MicrosoftFabricItemIdentifierWithFileSelection>;
	};
	'git.connect': {
		/** The workspace ID. */
		workspaceId: string;
		gitProviderDetails: MicrosoftFabricGitProviderDetailsVariants;
		/** User-specific Git credentials for authentication to the GitProvider. These credentials are not shared with other workspace contributors. For GitHub, this property is required. For AzureDevOps, this property is optional. If not set, the default is AutomaticGitCredentials. */
		myGitCredentials?: MicrosoftFabricGitCredentialsVariants;
		/** Optional connection settings to apply at connection time. If omitted, defaults apply. */
		connectionSettings?: MicrosoftFabricGitConnectionSettings;
	};
	'git.createWorkspaceRelation': {
		/** The workspace ID. */
		workspaceId: string;
		/** The related workspace ID. */
		relatedWorkspaceId: string;
		/** The type of the related workspace to create in the relation. Only `Base` and `Branch` are valid for creation. */
		relationType: MicrosoftFabricWorkspaceRelationType;
	};
	'git.deleteWorkspaceRelation': {
		/** The workspace ID. */
		workspaceId: string;
		/** The workspace relation ID. */
		workspaceRelationId: string;
	};
	'git.disconnect': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'git.getConnection': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'git.getConnectionSettings': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'git.getMyCredentials': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'git.getStatus': {
		/** The workspace ID. */
		workspaceId: string;
		/** When true, each item change in the response includes a fileChanges array with per-file change details. */
		includeFilesDetails?: boolean;
	};
	'git.initializeConnection': {
		/** The workspace ID. */
		workspaceId: string;
		initializationStrategy?: MicrosoftFabricInitializationStrategy;
	};
	'git.listWorkspaceRelations': {
		/** The workspace ID. */
		workspaceId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'git.updateConnectionSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** The additional workspace roles beyond admin that are allowed to change the connected Git branch. */
		additionalRolesAuthorizedToChangeBranch?: MicrosoftFabricGitAdditionalBranchChangingRoles;
	};
	'git.updateFromRemote': {
		/** The workspace ID. */
		workspaceId: string;
		/** Set to `true` to enable Beta functionality, including deployment plan support. When omitted or set to `false`, only generally available functionality is accessible and deployment plan input is not accepted. */
		beta?: boolean;
		/** Full SHA hash that the workspace is synced to. This value may be null only after Initialize Connection. In other cases, the system will validate that the given value is aligned with the head known to the system. */
		workspaceHead?: string;
		/** Remote full SHA commit hash. */
		remoteCommitHash: string;
		/** Conflict resolution to be used in the update from Git operation. If items are in conflict and a conflict resolution is not specified, the update operation will not start. */
		conflictResolution?: MicrosoftFabricWorkspaceConflictResolution;
		/** Options to be used in the update from Git operation */
		options?: MicrosoftFabricUpdateOptions;
	};
	'git.updateMyCredentials': {
		/** The workspace ID. */
		workspaceId: string;
		/** Which kind: Automatic, ConfiguredConnection, None. */
		source: 'Automatic' | 'ConfiguredConnection' | 'None';
		connectionId?: MicrosoftFabricConnectionId;
	};
	'graphModels.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphModel display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The GraphModel description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the GraphModel is created with the workspace as its folder. */
		folderId?: string;
		/** The GraphModel public definition. */
		definition?: MicrosoftFabricGraphModelPublicDefinition;
		/** The sensitivity label settings for the GraphModel. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'graphModels.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphModel ID. */
		graphModelId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'graphModels.executeQuery': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphModel ID. */
		graphModelId: string;
		/** The query string. */
		query: string;
	};
	'graphModels.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphModel ID. */
		graphModelId: string;
	};
	'graphModels.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphModel ID. */
		graphModelId: string;
		/** The format of the GraphModel public definition. */
		format?: string;
	};
	'graphModels.getQueryableGraphType': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphModel ID. */
		graphModelId: string;
	};
	'graphModels.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'graphModels.runOnDemandRefreshGraph': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphModel item ID. */
		graphModelId: string;
	};
	'graphModels.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphModel ID. */
		graphModelId: string;
		/** The GraphModel display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The GraphModel description. Maximum length is 256 characters. */
		description?: string;
	};
	'graphModels.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphModel ID. */
		graphModelId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricGraphModelPublicDefinition;
	};
	'graphQLApis.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The API for GraphQL display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The API for GraphQL description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the API for GraphQL is created with the workspace as its folder. */
		folderId?: string;
		/** The API for GraphQL public definition. */
		definition?: MicrosoftFabricGraphQLApiPublicDefinition;
		/** The sensitivity label settings for the API for GraphQL. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'graphQLApis.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The API for GraphQL ID. */
		graphQLApiId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'graphQLApis.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The API for GraphQL ID. */
		graphQLApiId: string;
	};
	'graphQLApis.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphQLApi ID. */
		graphQLApiId: string;
		/** The format of the GraphQLApi public definition. */
		format?: string;
	};
	'graphQLApis.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'graphQLApis.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The API for GraphQL ID. */
		graphQLApiId: string;
		/** The API for GraphQL display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The API for GraphQL description. Maximum length is 256 characters. */
		description?: string;
	};
	'graphQLApis.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphQLApi ID. */
		graphQLApiId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricGraphQLApiPublicDefinition;
	};
	'graphQuerySets.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphQuerySet display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The GraphQuerySet description. Maximum length is 256 characters. */
		description?: string;
		/** The GraphQuerySet public definition. */
		definition?: MicrosoftFabricGraphQuerySetPublicDefinition;
		/** The sensitivity label settings for the GraphQuerySet. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'graphQuerySets.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphQuerySet ID. */
		graphQuerySetId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'graphQuerySets.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphQuerySet ID. */
		graphQuerySetId: string;
	};
	'graphQuerySets.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphQuerySet ID. */
		graphQuerySetId: string;
		/** The format of the GraphQuerySet public definition. */
		format?: string;
	};
	'graphQuerySets.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'graphQuerySets.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphQuerySet ID. */
		graphQuerySetId: string;
		/** The GraphQuerySet display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The GraphQuerySet description. Maximum length is 256 characters. */
		description?: string;
	};
	'graphQuerySets.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The GraphQuerySet ID. */
		graphQuerySetId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricGraphQuerySetPublicDefinition;
	};
	'items.assignIdentity': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The type of subject that makes an associaste identity request. */
		assignmentType: MicrosoftFabricIdentityAssignmentType;
	};
	'items.bulkExportDefinitions': {
		/** The workspace ID. */
		workspaceId: string;
		/** A list of item identifiers to retrieve */
		items?: Array<MicrosoftFabricExportItemIdentifier>;
		/** The mode for bulk export item definitions operation */
		mode: MicrosoftFabricBulkExportItemDefinitionsMode;
	};
	'items.bulkImportDefinitions': {
		/** The workspace ID. */
		workspaceId: string;
		/** Set to `true` to enable Beta functionality, including deployment plan support. When omitted or set to `false`, only generally available functionality is accessible and deployment plan input is not accepted. */
		beta?: boolean;
		/** A list of items definitions parts to import */
		definitionParts: Array<MicrosoftFabricItemDefinitionPart>;
		/** The import items request's configuration. */
		options?: {
			/** Specifies how to handle an imported item without a Logical ID when an item with the same display name and item type already exists in the workspace. True – The imported item will be paired with the existing workspace item based on display name and type. False – Name-based pairing is disabled. If a workspace item with the same display name and type exists, the import fails due to a name duplicat... */
			allowPairingByName?: boolean;
			/** Per-item options. Each entry targets its item by logical ID and applies its options to that item. */
			itemOptionsByLogicalId?: Array<MicrosoftFabricItemOptionsByLogicalIdEntry>;
			/** A reference to a deployment plan item to orchestrate the deployment. When provided, the plan controls item deployment ordering and executes pre/post deployment actions. When absent or null, the operation behaves as today. Currently, only the `ByLogicalId` reference type is supported. Deployment plan support is currently in Beta. This property can be used only when the query parameter `beta` is ... */
			deploymentPlan?: MicrosoftFabricDeploymentPlanReferenceVariants;
		};
	};
	'items.bulkMove': {
		/** The workspace ID. */
		workspaceId: string;
		/** The destination folder ID. If not provided, the workspace is used as the destination folder. */
		targetFolderId?: string;
		/** The IDs of requested items to move. */
		items: Array<string>;
	};
	'items.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The item description. Maximum length is 256 characters. */
		description?: string;
		/** The item type. */
		type: MicrosoftFabricItemType;
		/** The folder ID. If not specified or null, the item is created with the workspace as its folder. */
		folderId?: string;
		/** The item definition. The *Create Item* page of the relevant type indicates whether the definition is supported and details its structure. Use `definition` or `creationPayload`. You can't use both at the same time. */
		definition?: MicrosoftFabricItemDefinition;
		/** A set of properties used to create the item. The *Create Item* page of the relevant type indicates whether `creationPayload` is supported and lists the item's properties. Use `creationPayload` or `definition`. You can't use both at the same time. */
		creationPayload?: { [key: string]: MicrosoftFabricJsonValue };
		/** The sensitivity label settings for the item. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
		/** Options for the item being created. Only honored when a `definition` is also provided; supplying `options` without `definition` results in a `BadRequest` error. Property names are option names valid for the item type; values are the option values. For the options supported by a specific item type, see that item type's `Update-Definition` API documentation. */
		options?: { [key: string]: MicrosoftFabricJsonValue };
	};
	'items.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'items.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** Specifies which item properties to include in the response as a comma-separated list. Additional values may be added over time. */
		include?: Array<'DefaultIdentity'>;
	};
	'items.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The format of the item definition. */
		format?: string;
	};
	'items.getDownstreamRelations': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
	};
	'items.getUpstreamRelations': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
	};
	'items.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item's type. */
		type?: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
		/** Specifies which item properties to include in the response as a comma-separated list. Additional values may be added over time. */
		include?: Array<'DefaultIdentity'>;
	};
	'items.listConnections': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'items.move': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The destination folder ID. If not provided, the workspace is used as the destination folder. */
		targetFolderId?: string;
	};
	'items.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The item display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The item description. Maximum length is 256 characters. */
		description?: string;
	};
	'items.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricItemDefinition;
		/** Options for the item whose definition is being updated. Property names are option names valid for the item type; values are the option values. For the options supported by a specific item type, see that item type's `Update-Definition` API documentation. */
		options?: { [key: string]: MicrosoftFabricJsonValue };
	};
	'items.updateLogicalId': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The logical ID to update for the item. */
		logicalId: string;
	};
	'jobs.cancelInstance': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The job instance ID. */
		jobInstanceId: string;
	};
	'jobs.createSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The job type. */
		jobType: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
		/** The execution data for a scheduled job. This is fixed static data, defined by the specific item job type. */
		executionData?: { [key: string]: MicrosoftFabricJsonValue };
	};
	'jobs.deleteSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The job type. */
		jobType: string;
		/** The item schedule ID. */
		scheduleId: string;
	};
	'jobs.getInstance': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The job instance ID. */
		jobInstanceId: string;
	};
	'jobs.getSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The job type. */
		jobType: string;
		/** The item schedule ID. */
		scheduleId: string;
	};
	'jobs.listInstances': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'jobs.listSchedules': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The job type. */
		jobType: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'jobs.run': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** Job type */
		jobType: string;
		/** The execution data for an on-demand job. This is fixed static data, defined by the specific item job type. */
		executionData?: { [key: string]: MicrosoftFabricJsonValue };
		/** The parameter list for an on-demand job. These are per-run, user-defined inputs that tailor this invocation. Note: This property is not broadly supported. If the API returns an error with errorCode `FeatureNotAvailable` and errorMessage `Parameter is not allowed for this item type or this item job type`, the `parameters` property is not supported for the specified item type or item job type. */
		parameters?: Array<MicrosoftFabricParameter>;
	};
	'jobs.updateSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The job type. */
		jobType: string;
		/** The item schedule ID. */
		scheduleId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
		/** The execution data for a scheduled job. This is fixed static data, defined by the specific item job type. */
		executionData?: { [key: string]: MicrosoftFabricJsonValue };
	};
	'kqlDashboards.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL dashboard name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The KQL dashboard description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the KQL dashboard is created with the workspace as its folder. */
		folderId?: string;
		/** The KQL dashboard public definition. */
		definition?: MicrosoftFabricKQLDashboardDefinition;
		/** The sensitivity label settings for the KQL dashboard. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'kqlDashboards.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL dashboard ID. */
		kqlDashboardId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'kqlDashboards.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL dashboard ID. */
		kqlDashboardId: string;
	};
	'kqlDashboards.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL dashboard ID. */
		kqlDashboardId: string;
		/** The format of the KQL dashboard public definition. */
		format?: string;
	};
	'kqlDashboards.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'kqlDashboards.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL dashboard ID. */
		kqlDashboardId: string;
		/** The KQL dashboard display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The KQL dashboard description. Maximum length is 256 characters. */
		description?: string;
	};
	'kqlDashboards.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL dashboard ID. */
		kqlDashboardId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricKQLDashboardDefinition;
	};
	'kqlDatabases.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL database display name. The database name can contain alphanumeric characters, underscores, periods, and hyphens. Special characters aren't supported. */
		displayName: string;
		/** The KQL database description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the KQL database is created with the workspace as its folder. */
		folderId?: string;
		/** The KQL database creation payload. Use `definition` or `creationPayload`. You can't use both at the same time. */
		creationPayload?: MicrosoftFabricKQLDatabaseCreationPayloadVariants;
		/** The KQL database public definition. Use `creationPayload` or `definition`. You can't use both at the same time. */
		definition?: MicrosoftFabricKQLDatabaseDefinition;
		/** The sensitivity label settings for the KQL database. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'kqlDatabases.createShortcut': {
		/** The ID of the workspace. */
		workspaceId: string;
		/** The KQL database ID. */
		kqlDatabaseId: string;
		/** The table shortcut name. The table shortcut name cannot contain the following characters: ? : / \ " ] [ + # % */
		name: string;
		/** A boolean flag indicating whether the shortcut has query acceleration enabled. */
		enableQueryAcceleration: boolean;
		/** An object that contains the target datasource, and it must specify exactly one of the supported destinations: OneLake, Amazon S3, ADLS Gen2, Google Cloud Storage, S3 compatible or Azure Blob storage */
		target: MicrosoftFabricCreatableShortcutTarget;
	};
	'kqlDatabases.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL database ID. */
		kqlDatabaseId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'kqlDatabases.deleteShortcut': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL database ID. */
		kqlDatabaseId: string;
		/** The name of the shortcut */
		shortcutName: string;
	};
	'kqlDatabases.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL database ID. */
		kqlDatabaseId: string;
	};
	'kqlDatabases.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL database ID. */
		kqlDatabaseId: string;
		/** The format of the KQL database public definition. */
		format?: string;
	};
	'kqlDatabases.getShortcut': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL database ID. */
		kqlDatabaseId: string;
		/** The name of the shortcut */
		shortcutName: string;
	};
	'kqlDatabases.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'kqlDatabases.listShortcuts': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL database ID. */
		kqlDatabaseId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'kqlDatabases.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL database ID. */
		kqlDatabaseId: string;
		/** The KQL database display name. The database name can contain alphanumeric characters, underscores, periods, and hyphens. Special characters aren't supported. */
		displayName?: string;
		/** The KQL database description. Maximum length is 256 characters. */
		description?: string;
	};
	'kqlDatabases.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL database ID. */
		kqlDatabaseId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricKQLDatabaseDefinition;
	};
	'kqlQuerysets.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL queryset display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The KQL queryset description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the KQL queryset is created with the workspace as its folder. */
		folderId?: string;
		/** The KQL queryset public definition. */
		definition?: MicrosoftFabricKQLQuerysetDefinition;
		/** The sensitivity label settings for the KQL queryset. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'kqlQuerysets.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL queryset ID. */
		kqlQuerysetId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'kqlQuerysets.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL queryset ID. */
		kqlQuerysetId: string;
	};
	'kqlQuerysets.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL queryset ID. */
		kqlQuerysetId: string;
		/** The format of the KQL queryset public definition. */
		format?: string;
	};
	'kqlQuerysets.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'kqlQuerysets.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL queryset ID. */
		kqlQuerysetId: string;
		/** The KQL queryset display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The KQL queryset description. Maximum length is 256 characters. */
		description?: string;
	};
	'kqlQuerysets.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The KQL queryset ID. */
		kqlQuerysetId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricKQLQuerysetDefinition;
	};
	'lakehouses.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The lakehouse description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the lakehouse is created with the workspace as its folder. */
		folderId?: string;
		/** The lakehouse creation payload. */
		creationPayload?: MicrosoftFabricLakehouseCreationPayload;
		/** The lakehouse public definition. */
		definition?: MicrosoftFabricLakehouseDefinition;
		/** The sensitivity label settings for the lakehouse. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'lakehouses.createMlvExecutionDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The materialized lake views execution definition display name. */
		displayName: string;
		/** A short description of the materialized lake views execution definition. */
		description?: string;
		/** The materialized lake views execution definition settings. */
		settings?: MicrosoftFabricMaterializedLakeViewExecutionDefinitionSettingsRequest;
		/** The current lakehouse execution context for the materialized lake views execution definition. */
		currentLakehouseExecutionContext: MicrosoftFabricCurrentLakehouseExecutionContextVariants;
		/** The extended lineage execution context for the materialized lake views execution definition. */
		extendedLineageExecutionContext?: MicrosoftFabricExtendedLineageExecutionContextRequestVariants;
	};
	'lakehouses.createRefreshMaterializedLakeViewsSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
		/** The execution data for the refresh materialized lake views. */
		executionData?: MicrosoftFabricRefreshMaterializedLakeViewsExecutionData;
	};
	'lakehouses.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'lakehouses.deleteMlvExecutionDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The materialized lake views execution definition ID. */
		mlvExecutionDefinitionId: string;
	};
	'lakehouses.deleteRefreshMaterializedLakeViewsSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The lakehouse schedule ID. */
		scheduleId: string;
	};
	'lakehouses.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
	};
	'lakehouses.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The format of the lakehouse public definition. */
		format?: string;
	};
	'lakehouses.getLivySession': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The session identifier. */
		livyId: string;
	};
	'lakehouses.getMlvExecutionDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The materialized lake views execution definition ID. */
		mlvExecutionDefinitionId: string;
	};
	'lakehouses.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'lakehouses.listLivySessions': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** Token to retrieve the next page of results, if available. */
		continuationToken?: string;
	};
	'lakehouses.listMlvExecutionDefinitions': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'lakehouses.listSemanticViews': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The maximum number of results per page to return. */
		maxResults?: number;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'lakehouses.listTables': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The maximum number of results per page to return. */
		maxResults?: number;
		/** Token to retrieve the next page of results, if available. */
		continuationToken?: string;
	};
	'lakehouses.loadSchemaTable': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse item ID. */
		lakehouseId: string;
		/** The schema name. */
		schemaName: string;
		/** The table name. */
		tableName: string;
		/** The relative path of the data file or folder. */
		relativePath: string;
		/** The type of `relativePath`, either file or folder. Additional `PathType` types may be added over time. File: load table from file; Folder: load table from folder. */
		pathType: 'File' | 'Folder';
		/** The file extension of the data file. */
		fileExtension?: string;
		/** The load table operation mode, overwrite or append. Additional mode types may be added over time. Overwrite: load table in overwrite mode; Append: load table in append mode. */
		mode?: 'Overwrite' | 'Append';
		/** Indicates whether to search data files recursively or not, when loading a table from a folder. */
		recursive?: boolean;
		formatOptions?: MicrosoftFabricFileFormatOptionsVariants;
	};
	'lakehouses.loadTable': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse item ID. */
		lakehouseId: string;
		/** The table name. */
		tableName: string;
		/** The relative path of the data file or folder. */
		relativePath: string;
		/** The type of `relativePath`, either file or folder. Additional `PathType` types may be added over time. File: load table from file; Folder: load table from folder. */
		pathType: 'File' | 'Folder';
		/** The file extension of the data file. */
		fileExtension?: string;
		/** The load table operation mode, overwrite or append. Additional mode types may be added over time. Overwrite: load table in overwrite mode; Append: load table in append mode. */
		mode?: 'Overwrite' | 'Append';
		/** Indicates whether to search data files recursively or not, when loading a table from a folder. */
		recursive?: boolean;
		formatOptions?: MicrosoftFabricFileFormatOptionsVariants;
	};
	'lakehouses.publishSemanticViews': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The name of the authored semantic view to publish. */
		semanticViewName: string;
	};
	'lakehouses.runOnDemandRefreshMaterializedLakeViews': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
	};
	'lakehouses.runOnDemandTableMaintenance': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Lakehouse item ID. */
		lakehouseId: string;
		/** Execution data to configure the table maintenance job. */
		executionData: MicrosoftFabricTableMaintenanceExecutionData;
	};
	'lakehouses.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The lakehouse display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The lakehouse description. Maximum length is 256 characters. */
		description?: string;
	};
	'lakehouses.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricLakehouseDefinition;
	};
	'lakehouses.updateMlvExecutionDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The materialized lake views execution definition ID. */
		mlvExecutionDefinitionId: string;
		/** The materialized lake views execution definition display name. */
		displayName?: string;
		/** A short description of the materialized lake views execution definition. */
		description?: string;
		/** The materialized lake views execution definition settings. */
		settings?: MicrosoftFabricMaterializedLakeViewExecutionDefinitionSettingsRequest;
		/** The current lakehouse execution context for the materialized lake views execution definition. */
		currentLakehouseExecutionContext?: MicrosoftFabricCurrentLakehouseExecutionContextVariants;
		/** The extended lineage execution context for the materialized lake views execution definition. */
		extendedLineageExecutionContext?: MicrosoftFabricExtendedLineageExecutionContextRequestVariants;
	};
	'lakehouses.updateRefreshMaterializedLakeViewsSchedule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lakehouse ID. */
		lakehouseId: string;
		/** The lakehouse schedule ID. */
		scheduleId: string;
		/** Whether this schedule is enabled. True - Enabled, False - Disabled. */
		enabled: boolean;
		/** The actual data contains the time/weekdays of this schedule. */
		configuration: MicrosoftFabricScheduleConfigVariants;
		/** The execution data for the refresh materialized lake views. */
		executionData?: MicrosoftFabricRefreshMaterializedLakeViewsExecutionData;
	};
	'managedPrivateEndpoints.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The private endpoint name. Should not be more than 64 characters. */
		name: string;
		/** Resource Id of data source for which private endpoint needs to be created. */
		targetPrivateLinkResourceId: string;
		/** Sub-resource pointing to Private-link resoure. */
		targetSubresourceType?: string;
		/** Message to approve private endpoint request. Should not be more than 140 characters. */
		requestMessage?: string;
		/** Fully qualified domain names (FQDNs) to be associated with the private endpoint. Should not be more than 20 FQDNs. */
		targetFQDNs?: Array<string>;
	};
	'managedPrivateEndpoints.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The managed private endpoint ID. */
		managedPrivateEndpointId: string;
	};
	'managedPrivateEndpoints.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The managed private endpoint ID. */
		managedPrivateEndpointId: string;
	};
	'managedPrivateEndpoints.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'maps.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Map display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The Map description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the Map is created with the workspace as its folder. */
		folderId?: string;
		/** The Map public definition. */
		definition?: MicrosoftFabricMapPublicDefinition;
		/** The sensitivity label settings for the Map. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'maps.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Map ID. */
		mapId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'maps.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Map ID. */
		mapId: string;
	};
	'maps.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Map ID. */
		mapId: string;
		/** The format of the Map public definition. Additional `format` types may be added over time. */
		format?: string;
	};
	'maps.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'maps.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Map ID. */
		mapId: string;
		/** The Map display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The Map description. Maximum length is 256 characters. */
		description?: string;
	};
	'maps.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Map ID. */
		mapId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricMapPublicDefinition;
	};
	'microsoftIq.amIInScope': { [key: string]: MicrosoftFabricJsonValue };
	'microsoftIq.retrieve': {
		/** The query to retrieve organizational context for. */
		query: MicrosoftFabricRetrieveQuery;
		/** The maximum total token count of the returned summaries. Only results that fit within the budget are returned. The minimum is 1 and the default is 2048. */
		tokenBudget?: number;
	};
	'mirroredAzureDatabricksCatalogs.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MirroredAzureDatabricksCatalog display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The MirroredAzureDatabricksCatalog description. Maximum length is 256 characters. */
		description?: string;
		/** The MirroredAzureDatabricksCatalog creation payload. */
		creationPayload?: MicrosoftFabricMirroredAzureDatabricksCatalogCreationPayload;
		/** The MirroredAzureDatabricksCatalog public definition. Use `definition` or `creationPayload`. You can't use both at the same time. */
		definition?: MicrosoftFabricMirroredAzureDatabricksCatalogPublicDefinition;
		/** The sensitivity label settings for the MirroredAzureDatabricksCatalog. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'mirroredAzureDatabricksCatalogs.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirroredAzureDatabricksCatalog ID. */
		mirroredAzureDatabricksCatalogId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'mirroredAzureDatabricksCatalogs.discoverCatalogs': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Databricks workspace connection ID. */
		databricksWorkspaceConnectionId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
		/** The maximum number of results to return. */
		maxResults?: number;
	};
	'mirroredAzureDatabricksCatalogs.discoverSchemas': {
		/** The workspace ID. */
		workspaceId: string;
		/** The catalog name. */
		catalogName: string;
		/** The Databricks workspace connection ID. */
		databricksWorkspaceConnectionId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
		/** The maximum number of results to return. */
		maxResults?: number;
	};
	'mirroredAzureDatabricksCatalogs.discoverTables': {
		/** The workspace ID. */
		workspaceId: string;
		/** The catalog name. */
		catalogName: string;
		/** The schema name. */
		schemaName: string;
		/** The Databricks workspace connection ID. */
		databricksWorkspaceConnectionId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
		/** The maximum number of results to return. */
		maxResults?: number;
	};
	'mirroredAzureDatabricksCatalogs.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirroredAzureDatabricksCatalog ID. */
		mirroredAzureDatabricksCatalogId: string;
	};
	'mirroredAzureDatabricksCatalogs.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirroredAzureDatabricksCatalog ID. */
		mirroredAzureDatabricksCatalogId: string;
		/** The format of the Mirrored Azure Databricks Catalog public definition. */
		format?: string;
	};
	'mirroredAzureDatabricksCatalogs.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mirroredAzureDatabricksCatalogs.refreshCatalogMetadata': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirroredAzureDatabricksCatalog ID. */
		mirroredAzureDatabricksCatalogId: string;
	};
	'mirroredAzureDatabricksCatalogs.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirroredAzureDatabricksCatalog ID. */
		mirroredAzureDatabricksCatalogId: string;
		/** The MirroredAzureDatabricksCatalog display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The MirroredAzureDatabricksCatalog description. Maximum length is 256 characters. */
		description?: string;
		/** The MirroredAzureDatabricksCatalog updatable properties payload. */
		properties?: MicrosoftFabricMirroredAzureDatabricksCatalogUpdatePayload;
	};
	'mirroredAzureDatabricksCatalogs.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirroredAzureDatabricksCatalog ID. */
		mirroredAzureDatabricksCatalogId: string;
		definition: MicrosoftFabricMirroredAzureDatabricksCatalogPublicDefinition;
	};
	'mirroredCatalogs.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirrored catalog display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The mirrored catalog description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the item is created with the workspace as its folder. */
		folderId?: string;
		/** The mirrored catalog public definition. */
		definition: MicrosoftFabricMirroredCatalogDefinition;
	};
	'mirroredCatalogs.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MirroredCatalog ID. */
		mirroredCatalogId: string;
	};
	'mirroredCatalogs.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MirroredCatalog ID. */
		mirroredCatalogId: string;
	};
	'mirroredCatalogs.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MirroredCatalog ID. */
		mirroredCatalogId: string;
		/** The format of the Mirrored Catalog public definition. */
		format?: string;
	};
	'mirroredCatalogs.getMirroringStatus': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MirroredCatalog ID. */
		mirroredCatalogId: string;
	};
	'mirroredCatalogs.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mirroredCatalogs.listScopes': {
		/** The workspace ID. */
		workspaceId: string;
		/** The connection ID to the catalog. */
		connectionId: string;
		/** Parent namespace segments. Pass each segment as a separate repeated query parameter (e.g., `parent=Accounting&parent=US`). The segments form the fully qualified parent namespace hierarchy and **must be provided in hierarchical order** (root-level segment first, leaf segment last). Omit for root namespaces. */
		parent?: Array<string>;
		/** If true, returns nested children. Default: false. */
		recursive?: boolean;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mirroredCatalogs.listTables': {
		/** The workspace ID. */
		workspaceId: string;
		/** Required. Selectable namespace scope segments as repeated query parameters (e.g., `scope=Accounting&scope=US`) in root-first order. Pass empty (`scope=`) for root namespace. */
		scope?: Array<string>;
		/** The connection ID to the catalog. */
		connectionId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mirroredCatalogs.listTablesMirroringStatus': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MirroredCatalog ID. */
		mirroredCatalogId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mirroredCatalogs.refreshCatalogMetadata': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MirroredCatalog ID. */
		mirroredCatalogId: string;
	};
	'mirroredCatalogs.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MirroredCatalog ID. */
		mirroredCatalogId: string;
		/** The mirrored catalog display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The mirrored catalog description. Maximum length is 256 characters. */
		description?: string;
	};
	'mirroredCatalogs.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MirroredCatalog ID. */
		mirroredCatalogId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricMirroredCatalogDefinition;
	};
	'mirroredDatabases.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirrored database display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The mirrored database description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the mirrored database is created with the workspace as its folder. */
		folderId?: string;
		/** The mirrored database public definition. */
		definition: MicrosoftFabricMirroredDatabaseDefinition;
		/** The sensitivity label settings for the mirrored database. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'mirroredDatabases.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirrored database ID. */
		mirroredDatabaseId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'mirroredDatabases.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirrored database ID. */
		mirroredDatabaseId: string;
	};
	'mirroredDatabases.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirrored database ID. */
		mirroredDatabaseId: string;
		/** The format of the Mirrored Database public definition. */
		format?: string;
	};
	'mirroredDatabases.getMirroringStatus': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirrored database ID. */
		mirroredDatabaseId: string;
	};
	'mirroredDatabases.getTablesMirroringStatus': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirrored database ID. */
		mirroredDatabaseId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mirroredDatabases.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mirroredDatabases.startMirroring': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirrored database ID. */
		mirroredDatabaseId: string;
	};
	'mirroredDatabases.stopMirroring': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirrored database ID. */
		mirroredDatabaseId: string;
	};
	'mirroredDatabases.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirrored database ID. */
		mirroredDatabaseId: string;
		/** The mirrored database display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The mirrored database description. Maximum length is 256 characters. */
		description?: string;
	};
	'mirroredDatabases.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The mirrored database ID. */
		mirroredDatabaseId: string;
		definition: MicrosoftFabricMirroredDatabaseDefinition;
	};
	'mirroredWarehouses.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mlExperiments.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning experiment display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The machine learning experiment description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the machine learning experiment is created with the workspace as its folder. */
		folderId?: string;
		/** The sensitivity label settings for the machine learning experiment. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'mlExperiments.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning experiment ID. */
		mlExperimentId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'mlExperiments.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning experiment ID. */
		mlExperimentId: string;
	};
	'mlExperiments.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mlExperiments.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning experiment ID. */
		mlExperimentId: string;
		/** The machine learning experiment display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The machine learning experiment description. Maximum length is 256 characters. */
		description?: string;
	};
	'mlModels.activateEndpointVersion': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		modelId: string;
		/** The MLModel version name. */
		name: string;
	};
	'mlModels.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The machine learning model description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the machine learning model is created with the workspace as its folder. */
		folderId?: string;
		/** The sensitivity label settings for the machine learning model. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'mlModels.deactivateAllEndpointVersions': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		modelId: string;
	};
	'mlModels.deactivateEndpointVersion': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		modelId: string;
		/** The MLModel version name. */
		name: string;
	};
	'mlModels.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		mlModelId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'mlModels.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		mlModelId: string;
	};
	'mlModels.getEndpoint': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		modelId: string;
	};
	'mlModels.getEndpointVersion': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		modelId: string;
		/** The MLModel version name. */
		name: string;
	};
	'mlModels.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mlModels.listEndpointVersions': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		modelId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mlModels.scoreEndpoint': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		modelId: string;
		formatType?: MicrosoftFabricFormatType;
		orientation?: MicrosoftFabricOrientation;
		/** Machine learning inputs to score in the form of Pandas dataset arrays that can include strings, numbers, integers and booleans. */
		inputs: Array<Array<MicrosoftFabricJsonValue>>;
	};
	'mlModels.scoreEndpointVersion': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		modelId: string;
		/** The MLModel version name. */
		name: string;
		formatType?: MicrosoftFabricFormatType;
		orientation?: MicrosoftFabricOrientation;
		/** Machine learning inputs to score in the form of Pandas dataset arrays that can include strings, numbers, integers and booleans. */
		inputs: Array<Array<MicrosoftFabricJsonValue>>;
	};
	'mlModels.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		mlModelId: string;
		/** The machine learning model description. Maximum length is 256 characters. */
		description?: string;
	};
	'mlModels.updateEndpoint': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		modelId: string;
		/** Default machine learning model endpoint version name. */
		defaultVersionName?: string;
		defaultVersionAssignmentBehavior?: MicrosoftFabricEndpointDefaultVersionConfigurationPolicy;
	};
	'mlModels.updateEndpointVersion': {
		/** The workspace ID. */
		workspaceId: string;
		/** The machine learning model ID. */
		modelId: string;
		/** The MLModel version name. */
		name: string;
		scaleRule?: MicrosoftFabricScaleRule;
	};
	'monitoring.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Monitoring display name. Must contain 2 to 128 characters using only ASCII letters, digits, underscores (_), periods (.), and hyphens (-), with no spaces and no leading or trailing double underscore (__). */
		displayName: string;
		/** The Monitoring description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the Monitoring is created with the workspace as its folder. */
		folderId?: string;
		/** The Monitoring public definition. */
		definition?: MicrosoftFabricMonitoringPublicDefinition;
		/** The sensitivity label settings for the Monitoring. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'monitoring.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Monitoring ID. */
		monitoringId: string;
	};
	'monitoring.disableDataCollection': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Monitoring ID. */
		monitoringId: string;
	};
	'monitoring.enableDataCollection': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Monitoring ID. */
		monitoringId: string;
	};
	'monitoring.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Monitoring ID. */
		monitoringId: string;
	};
	'monitoring.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Monitoring ID. */
		monitoringId: string;
		/** The format of the Monitoring definition. */
		format?: string;
	};
	'monitoring.listItems': {
		/** The workspace ID. */
		workspaceId: string;
		/** Specifies whether to include items in nested folders. When true, all items in the folder and its nested folders are listed. When false, only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'monitoring.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Monitoring ID. */
		monitoringId: string;
		/** The Monitoring display name. Maximum length is 128 characters. */
		displayName?: string;
		/** The Monitoring description. Maximum length is 256 characters. */
		description?: string;
	};
	'monitoring.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Monitoring ID. */
		monitoringId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file. */
		updateMetadata?: boolean;
		definition: MicrosoftFabricMonitoringPublicDefinition;
	};
	'mountedDataFactories.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MountedDataFactory display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The MountedDataFactory description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the MountedDataFactory is created with the workspace as its folder. */
		folderId?: string;
		/** The MountedDataFactory public definition. */
		definition?: MicrosoftFabricMountedDataFactoryDefinition;
		/** The sensitivity label settings for the MountedDataFactory. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'mountedDataFactories.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MountedDataFactory ID. */
		mountedDataFactoryId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'mountedDataFactories.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MountedDataFactory ID. */
		mountedDataFactoryId: string;
	};
	'mountedDataFactories.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MountedDataFactory ID. */
		mountedDataFactoryId: string;
		/** The format of the MountedDataFactory public definition. */
		format?: string;
	};
	'mountedDataFactories.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'mountedDataFactories.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MountedDataFactory ID. */
		mountedDataFactoryId: string;
		/** The MountedDataFactory display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The MountedDataFactory description. Maximum length is 256 characters. */
		description?: string;
	};
	'mountedDataFactories.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The MountedDataFactory ID. */
		mountedDataFactoryId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricMountedDataFactoryDefinition;
	};
	'notebooks.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The notebook display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The notebook description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the notebook is created with the workspace as its folder. */
		folderId?: string;
		/** The notebook public definition. */
		definition?: MicrosoftFabricNotebookDefinition;
		/** The sensitivity label settings for the notebook. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'notebooks.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The notebook ID. */
		notebookId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'notebooks.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The notebook ID. */
		notebookId: string;
	};
	'notebooks.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The notebook ID. */
		notebookId: string;
		/** The format of the notebook public definition. Supported format: `ipynb` and `fabricGitSource`. If no format is provided, `fabricGitSource` is used. */
		format?: string;
	};
	'notebooks.getJobInstance': {
		/** The workspace ID. */
		workspaceId: string;
		/** The notebook ID. */
		notebookId: string;
		/** The job instance ID. */
		jobInstanceId: string;
	};
	'notebooks.getLivySession': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The notebook ID. */
		notebookId: string;
		/** The session identifier. */
		livyId: string;
	};
	'notebooks.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'notebooks.listLivySessions': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The notebook ID. */
		notebookId: string;
		/** Token to retrieve the next page of results, if available. */
		continuationToken?: string;
	};
	'notebooks.runOnDemand': {
		/** The workspace ID. */
		workspaceId: string;
		/** The notebook item ID. */
		notebookId: string;
		/** Optional. The notebook configurations used during execution. */
		executionData?: MicrosoftFabricRunNotebookExecutionDataVariants;
		/** The parameter list for run on-demand job request. Per-run, user-defined inputs to tailor this invocation. Note: parameter names are case-insensitive, but the casing must match the parameter name used in the code cell. */
		parameters?: Array<MicrosoftFabricParameter>;
	};
	'notebooks.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The notebook ID. */
		notebookId: string;
		/** The notebook display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The notebook description. Maximum length is 256 characters. */
		description?: string;
	};
	'notebooks.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The notebook ID. */
		notebookId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricNotebookDefinition;
	};
	'oneLakeLifecyclePolicy.export': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'oneLakeLifecyclePolicy.import': {
		/** The workspace ID. */
		workspaceId: string;
		/** The lifecycle policy properties. The structure follows Azure Storage lifecycle management (https://learn.microsoft.com/azure/storage/blobs/lifecycle-management-overview). */
		properties: { [key: string]: MicrosoftFabricJsonValue };
	};
	'oneLakeSettings.get': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'oneLakeSettings.modifyAccessTimeTracking': {
		/** The workspace ID. */
		workspaceId: string;
		/** The desired access time tracking status. */
		status: MicrosoftFabricAccessTimeTrackingStatus;
	};
	'oneLakeSettings.modifyDefaultTier': {
		/** The workspace ID. */
		workspaceId: string;
		/** The new default access tier for the workspace. Additional access tier values may be added over time. Hot: Hot access tier; Cool: Cool access tier; Cold: Cold access tier. */
		defaultTier: 'Hot' | 'Cool' | 'Cold';
	};
	'oneLakeSettings.modifyDiagnostics': {
		/** The workspace ID. */
		workspaceId: string;
		/** The status of the diagnostics settings. */
		status: string;
		/** The destination where OneLake diagnostic logs are stored. If disabling, this is not required. */
		destination?: MicrosoftFabricOneLakeDiagnosticSettingsDestinationInfoVariants;
	};
	'oneLakeSettings.modifyFileSoftDelete': {
		/** The workspace ID. */
		workspaceId: string;
		/** Which kind: Disabled, Enabled. */
		status: 'Disabled' | 'Enabled';
		/** The number of days deleted files are retained before permanent deletion. Valid range is 1 to 365 days. */
		retentionPeriodInDays?: number;
	};
	'oneLakeSettings.modifyImmutabilityPolicy': {
		/** The workspace ID. */
		workspaceId: string;
		/** Scope of the current immutability setting. */
		scope: MicrosoftFabricImmutabilityScope;
		/** Retention Days for the action. */
		retentionDays: number;
	};
	'ontologies.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology display name. The display name must follow naming rules according to item type i.e., It should start with letter, only has numbers and letters or _ and is less than 100. */
		displayName: string;
		/** The ontology description. Maximum length is 256 characters. */
		description?: string;
		/** The Ontology public definition. */
		definition?: MicrosoftFabricOntologyDefinition;
		/** The sensitivity label settings for the Ontology. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'ontologies.createVersion': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology ID. */
		ontologyId: string;
		/** The display name of the version. The name does not need to be unique. */
		displayName: string;
		/** The description of the version. */
		description?: string;
		/** The source creating the version. The default value is `Manual`. */
		creationSource?: MicrosoftFabricItemVersionCreationSource;
	};
	'ontologies.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology ID. */
		ontologyId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'ontologies.deleteVersion': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology ID. */
		ontologyId: string;
		/** The version ID. */
		versionId: string;
	};
	'ontologies.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology ID. */
		ontologyId: string;
	};
	'ontologies.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology ID. */
		ontologyId: string;
		/** The format of the Ontology public definition. */
		format?: string;
	};
	'ontologies.getVersion': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology ID. */
		ontologyId: string;
		/** The version ID. */
		versionId: string;
	};
	'ontologies.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'ontologies.listVersions': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology ID. */
		ontologyId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'ontologies.restoreVersion': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology ID. */
		ontologyId: string;
		/** The version ID. */
		versionId: string;
		/** The item-type-defined import options controlling how the stored definition is applied. */
		options?: { [key: string]: MicrosoftFabricJsonValue };
	};
	'ontologies.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology ID. */
		ontologyId: string;
		/** The ontology display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The ontology description. Maximum length is 256 characters. */
		description?: string;
	};
	'ontologies.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology ID. */
		ontologyId: string;
		/** Whether to update the item's metadata if it is provided in the `.platform` file. True - Update the metadata if it is provided in the `.platform` file as part of the definition, False - Do not update the metadata. */
		updateMetadata?: boolean;
		definition: MicrosoftFabricOntologyDefinition;
	};
	'ontologies.updateVersion': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ontology ID. */
		ontologyId: string;
		/** The version ID. */
		versionId: string;
		/** The new display name of the version. */
		displayName?: string;
		/** The new description of the version. */
		description?: string;
	};
	'operations.getResult': {
		/** The operation ID */
		operationId: string;
	};
	'operations.getState': {
		/** The operation ID */
		operationId: string;
	};
	'operationsAgents.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OperationsAgent display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The OperationsAgent description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the OperationsAgent is created with the workspace as its folder. */
		folderId?: string;
		/** The OperationsAgent public definition. */
		definition?: MicrosoftFabricOperationsAgentPublicDefinition;
		/** The sensitivity label settings for the OperationsAgent. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'operationsAgents.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OperationsAgent ID. */
		operationsAgentId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'operationsAgents.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OperationsAgent ID. */
		operationsAgentId: string;
	};
	'operationsAgents.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OperationsAgent ID. */
		operationsAgentId: string;
		/** The format of the OperationsAgent public definition. Additional `format` types may be added over time. OperationsAgentV1: Custom format for the OperationsAgent public definition, specifically designed to support CI/CD scenarios in Fabric. see OperationsAgent - OperationsAgentV1 specification for more details. */
		format?: 'OperationsAgentV1';
	};
	'operationsAgents.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'operationsAgents.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OperationsAgent ID. */
		operationsAgentId: string;
		/** The OperationsAgent display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The OperationsAgent description. Maximum length is 256 characters. */
		description?: string;
	};
	'operationsAgents.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OperationsAgent ID. */
		operationsAgentId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricOperationsAgentPublicDefinition;
	};
	'orgAppAudiences.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgAppAudience display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The OrgAppAudience description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the OrgAppAudience is created with the workspace as its folder. */
		folderId?: string;
		/** The OrgAppAudience public definition. */
		definition?: MicrosoftFabricOrgAppAudiencePublicDefinition;
		/** The sensitivity label settings for the OrgAppAudience. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'orgAppAudiences.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgAppAudience ID. */
		orgAppAudienceId: string;
	};
	'orgAppAudiences.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgAppAudience ID. */
		orgAppAudienceId: string;
	};
	'orgAppAudiences.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgAppAudience ID. */
		orgAppAudienceId: string;
		/** The format of the OrgAppAudience public definition. Additional `format` types may be added over time. */
		format?: string;
	};
	'orgAppAudiences.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'orgAppAudiences.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgAppAudience ID. */
		orgAppAudienceId: string;
		/** The OrgAppAudience display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The OrgAppAudience description. Maximum length is 256 characters. */
		description?: string;
	};
	'orgAppAudiences.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgAppAudience ID. */
		orgAppAudienceId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricOrgAppAudiencePublicDefinition;
	};
	'orgApps.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgApp display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The OrgApp description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the OrgApp is created with the workspace as its folder. */
		folderId?: string;
		/** The OrgApp public definition. */
		definition?: MicrosoftFabricOrgAppPublicDefinition;
		/** The sensitivity label settings for the OrgApp. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'orgApps.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgApp ID. */
		orgAppId: string;
	};
	'orgApps.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgApp ID. */
		orgAppId: string;
	};
	'orgApps.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgApp ID. */
		orgAppId: string;
		/** The format of the OrgApp public definition. Additional `format` types may be added over time. */
		format?: string;
	};
	'orgApps.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'orgApps.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgApp ID. */
		orgAppId: string;
		/** The OrgApp display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The OrgApp description. Maximum length is 256 characters. */
		description?: string;
	};
	'orgApps.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The OrgApp ID. */
		orgAppId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricOrgAppPublicDefinition;
	};
	'paginatedReports.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The paginated report display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The paginated report description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the paginated report is created with the workspace as its folder. */
		folderId?: string;
		/** The paginated report public definition. */
		definition: MicrosoftFabricPaginatedReportDefinition;
	};
	'paginatedReports.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The paginated report ID. */
		paginatedReportId: string;
	};
	'paginatedReports.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The paginated report ID. */
		paginatedReportId: string;
	};
	'paginatedReports.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The paginated report ID. */
		paginatedReportId: string;
		/** The format of the paginated report public definition. Supported format: `PaginatedReportDefinition`. If not provided, `PaginatedReportDefinition` is used. */
		format?: string;
	};
	'paginatedReports.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'paginatedReports.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The paginated report ID. */
		paginatedReportId: string;
		/** The paginated report display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The paginated report description. Maximum length is 256 characters. */
		description?: string;
	};
	'paginatedReports.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The paginated report ID. */
		paginatedReportId: string;
		/** When set to `true` and the `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata from the `.platform` file. */
		updateMetadata?: boolean;
		definition: MicrosoftFabricPaginatedReportDefinition;
	};
	'plans.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The plan display name. */
		displayName: string;
		/** The plan description. Maximum length is 256 characters. */
		description?: string;
		/** The plan public definition. This property is optional and can be omitted to create an empty plan. */
		definition?: MicrosoftFabricPlanDefinition;
	};
	'plans.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The plan ID. */
		planId: string;
	};
	'plans.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The plan ID. */
		planId: string;
	};
	'plans.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The plan ID. */
		planId: string;
		/** The format of the plan definition. */
		format?: string;
	};
	'plans.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists plans in the folder specified by `rootFolderId`. When `true`, includes plans in nested folders. When `false`, lists only plans directly in the folder. The default value is `true`. */
		recursive?: boolean;
		/** This parameter allows users to filter plans based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'plans.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The plan ID. */
		planId: string;
		/** The plan display name. */
		displayName?: string;
		/** The plan description. Maximum length is 256 characters. */
		description?: string;
	};
	'plans.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The plan ID. */
		planId: string;
		/** The plan public definition. */
		definition: MicrosoftFabricPlanDefinition;
	};
	'playbooks.addSectionRoleAssignment': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical section path rooted at the Playbook display name. The value can contain slash-separated segments and matches to the end of the route. */
		sectionPath: string;
		/** The identity to assign. The caller supplies `id` and `type`; supported types are `User`, `Group`, and `ServicePrincipal`. */
		principal: MicrosoftFabricPrincipalVariants;
		/** The role to grant. */
		role: MicrosoftFabricSectionRole;
	};
	'playbooks.create': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook display name. */
		displayName: string;
		/** The Playbook description. Maximum length is 256 characters. */
		description?: string;
		/** The folder identifier. If not specified or null, the Playbook is created in the workspace root. */
		folderId?: string;
		/** The Playbook public definition. If omitted, an empty Playbook is created. */
		definition?: MicrosoftFabricPlaybookDefinition;
		/** The sensitivity label settings for the Playbook. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'playbooks.createOrUpdateContext': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path to the context, rooted at the Playbook display name. It includes the section, context root, group, and context name, is case-sensitive, and can contain slash-separated segments. */
		path: string;
		/** What the context holds, in the caller's words. It must not be empty or whitespace only, and it can contain at most 2,048 bytes in UTF-8. It is stored and returned exactly as supplied. */
		summary: string;
		/** Uploaded content. Supplying both content and reference is invalid. */
		content?: MicrosoftFabricContextContent;
		/** A reference to an external knowledge source. Supplying both content and reference is invalid. */
		reference?: MicrosoftFabricContextReferenceVariants;
	};
	'playbooks.createOrUpdateGroup': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path rooted at the Playbook display name. The value can contain slash-separated segments and matches to the end of the route. */
		path: string;
		/** The current complete logical path in rename mode. The value is ASCII percent-encoded, includes the root, and uses literal `/` separators. */
		'x-ms-rename-source'?: string;
		/** The description. Omitting this property resets the description to an empty string. */
		description?: string;
	};
	'playbooks.createOrUpdateSection': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path rooted at the Playbook display name. The value can contain slash-separated segments and matches to the end of the route. */
		path: string;
		/** The current complete logical path in rename mode. The value is ASCII percent-encoded, includes the root, and uses literal `/` separators. */
		'x-ms-rename-source'?: string;
		/** The description. Omitting this property resets the description to an empty string. */
		description?: string;
	};
	'playbooks.delete': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
	};
	'playbooks.deleteContext': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path to the context, rooted at the Playbook display name. It includes the section, context root, group, and context name, is case-sensitive, and can contain slash-separated segments. */
		path: string;
	};
	'playbooks.deleteGroup': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path rooted at the Playbook display name. The value can contain slash-separated segments and matches to the end of the route. */
		path: string;
		/** Whether to delete the resource and everything beneath it. The default value is `false`. */
		recursive?: boolean;
	};
	'playbooks.deleteSection': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path rooted at the Playbook display name. The value can contain slash-separated segments and matches to the end of the route. */
		path: string;
		/** Whether to delete the resource and everything beneath it. The default value is `false`. */
		recursive?: boolean;
	};
	'playbooks.deleteSectionRoleAssignment': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical section path rooted at the Playbook display name. The value can contain slash-separated segments and matches to the end of the route. */
		sectionPath: string;
		/** The principal identifier. */
		principalId: string;
	};
	'playbooks.get': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
	};
	'playbooks.getContext': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path to the context, rooted at the Playbook display name. It includes the section, context root, group, and context name, is case-sensitive, and can contain slash-separated segments. */
		path: string;
		/** The optional context properties to include. The value `content` includes stored uploaded content. Additional values may be added over time. */
		include?: Array<'content'>;
	};
	'playbooks.getContextContent': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path to the context, rooted at the Playbook display name. It includes the section, context root, group, and context name, is case-sensitive, and can contain slash-separated segments. */
		path: string;
	};
	'playbooks.getDefinition': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The requested definition format. The only supported value is `PlaybookV1`; if omitted, `PlaybookV1` is returned. Additional formats may be added over time. PlaybookV1: Playbook version 1 definition format. */
		format?: 'PlaybookV1';
	};
	'playbooks.getGroup': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path rooted at the Playbook display name. The value can contain slash-separated segments and matches to the end of the route. */
		path: string;
	};
	'playbooks.getSection': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path rooted at the Playbook display name. The value can contain slash-separated segments and matches to the end of the route. */
		path: string;
	};
	'playbooks.getUserPreference': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
	};
	'playbooks.list': {
		/** The workspace identifier. */
		workspaceId: string;
		/** Whether to include items in nested folders. The default value is `true`; when `false`, only items directly in the selected folder are listed. */
		recursive?: boolean;
		/** The folder used as the listing root. If not specified, the workspace is used as the root. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'playbooks.listGroups': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path rooted at the Playbook display name. The value can contain slash-separated segments and matches to the end of the route. */
		path: string;
	};
	'playbooks.listSectionRoleAssignments': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical section path rooted at the Playbook display name. The value can contain slash-separated segments and matches to the end of the route. */
		sectionPath: string;
	};
	'playbooks.update': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The Playbook display name. Because it is the root segment of every section and content-group path, a new value that would place an existing path or stored descendant beyond the OneLake storage path limits is rejected. */
		displayName?: string;
		/** The Playbook description. Maximum length is 256 characters. */
		description?: string;
	};
	'playbooks.updateContext': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical path to the context, rooted at the Playbook display name. It includes the section, context root, group, and context name, is case-sensitive, and can contain slash-separated segments. */
		path: string;
		/** The replacement summary. It must not be empty or whitespace only, and it can contain at most 2,048 bytes in UTF-8. */
		summary: string;
	};
	'playbooks.updateDefinition': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** Whether to update the item's standard metadata when a `.platform` part is included. This parameter does not affect the section hierarchy. */
		updateMetadata?: boolean;
		/** The complete desired Playbook public definition. */
		definition: MicrosoftFabricPlaybookDefinition;
	};
	'playbooks.updateSectionRoleAssignment': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The complete logical section path rooted at the Playbook display name. The value can contain slash-separated segments and matches to the end of the route. */
		sectionPath: string;
		/** The principal identifier. */
		principalId: string;
		/** The new role. */
		role: MicrosoftFabricSectionRole;
	};
	'playbooks.updateUserPreference': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The Playbook identifier. */
		playbookId: string;
		/** The desired state. `true` includes the Playbook in the caller's agent-query context; `false` excludes it. */
		active: boolean;
	};
	'policySets.activate': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
		/** When true, allow to replace existing active PolicySet. Default: false. */
		allowReplace?: boolean;
		/** Which kind: Capacity. */
		scopeType: 'Capacity';
		/** The capacity ID on which to activate the policy set. */
		capacityId: string;
	};
	'policySets.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The policy set description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the policy set is created with the workspace as its folder. */
		folderId?: string;
		/** The policy set creation payload. Use `definition` or `creationPayload`, you can't use both at the same time. */
		creationPayload?: MicrosoftFabricPolicySetCreationPayload;
		/** The policy set public definition. Use `definition` or `creationPayload`, you can't use both at the same time. */
		definition?: MicrosoftFabricPolicySetDefinition;
	};
	'policySets.createPolicyRule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
		/** The policy rule display name. */
		displayName: string;
		/** The policy rule description. */
		description?: string;
		/** The policy. */
		policy: MicrosoftFabricPolicy;
		/** The policy rule conditions. */
		conditions: Array<MicrosoftFabricConditionVariants>;
		/** The list of effects to apply when all conditions are met. */
		effects: Array<MicrosoftFabricEffectVariants>;
	};
	'policySets.deactivate': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
		/** Scope type. */
		scopeType: MicrosoftFabricPolicySetScope;
	};
	'policySets.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
	};
	'policySets.deletePolicyRule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
		/** The policy rule ID. */
		policyRuleId: string;
	};
	'policySets.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
	};
	'policySets.getActiveForCapacity': {
		/** The capacity ID. */
		capacityId: string;
	};
	'policySets.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
		/** The format of the policy set public definition. Supported format: `Beta`. Additional `format` types may be added over time. Beta: The beta format for the PolicySet public definition, provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. */
		format?: 'Beta';
	};
	'policySets.getPolicyRule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
		/** The policy rule ID. */
		policyRuleId: string;
	};
	'policySets.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists policy sets in a folder and its nested folders, or just a folder only. True - All policy sets in the folder and its nested folders are listed, False - Only policy sets in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter policy sets based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'policySets.listPolicyRules': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'policySets.replacePolicyRulesByPolicy': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
		/** The policy. */
		policy: MicrosoftFabricPolicy;
		/** A list of policy rules for the specified policy. */
		policyRules: Array<MicrosoftFabricCreatePolicyRuleForPolicyRequest>;
	};
	'policySets.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
		/** The policy set display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The policy set description. Maximum length is 256 characters. */
		description?: string;
	};
	'policySets.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		/** The policy set public definition. */
		definition: MicrosoftFabricPolicySetDefinition;
	};
	'policySets.updatePolicyRule': {
		/** The workspace ID. */
		workspaceId: string;
		/** The policy set ID. */
		policySetId: string;
		/** The policy rule ID. */
		policyRuleId: string;
		/** The policy rule display name. */
		displayName?: string;
		/** The policy rule description. */
		description?: string;
		/** The policy rule conditions. Updating the conditions will overwrite all existing conditions of the policy rule. */
		conditions?: Array<MicrosoftFabricConditionVariants>;
	};
	'postgreSqlDatabases.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The PostgreSQL database display name. The display name must follow naming rules according to item type and can't exceed 63 characters. */
		displayName: string;
		/** The PostgreSQL database description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the PostgreSQL database is created with the workspace as its folder. */
		folderId?: string;
		/** The PostgreSQL database definition. Use `definition` or `creationPayload`. You can't use both at the same time. */
		definition?: MicrosoftFabricPostgreSQLDatabaseDefinition;
		/** The optional provisioning information for the PostgreSQL database. Use `definition` or `creationPayload`. You can't use both at the same time. */
		creationPayload?: MicrosoftFabricPostgreSQLDatabaseCreationPayload;
	};
	'postgreSqlDatabases.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The PostgreSQL database ID. */
		postgreSQLDatabaseId: string;
		/** Specifies whether to perform a hard delete. PostgreSQL databases are always deleted immediately and permanently, so `false` behaves the same as `true`. */
		hardDelete?: boolean;
	};
	'postgreSqlDatabases.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The PostgreSQL database ID. */
		postgreSQLDatabaseId: string;
	};
	'postgreSqlDatabases.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The PostgreSQL database ID. */
		postgreSQLDatabaseId: string;
		/** The format of the PostgreSQL database public definition. The supported value is `pgschema`. */
		format?: string;
	};
	'postgreSqlDatabases.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'postgreSqlDatabases.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The PostgreSQL database ID. */
		postgreSQLDatabaseId: string;
		/** The PostgreSQL database display name. The display name must follow naming rules according to item type and can't exceed 63 UTF-16 code units. A character outside the Basic Multilingual Plane, such as most emoji, counts as two. */
		displayName?: string;
		/** The PostgreSQL database description. Maximum length is 256 characters. */
		description?: string;
	};
	'postgreSqlDatabases.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The PostgreSQL database ID. */
		postgreSQLDatabaseId: string;
		/** When set to `true` and the `.platform` file is provided as part of the definition, the item's display name and description are updated using the metadata in the `.platform` file. */
		updateMetadata?: boolean;
		/** The PostgreSQL database definition to apply. */
		definition: MicrosoftFabricPostgreSQLDatabaseDefinition;
		/** The options that apply when updating the PostgreSQL database definition. */
		options?: MicrosoftFabricPostgreSQLDatabaseDefinitionOptions;
	};
	'realTimeIntelligence.nlToKql': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ID of the item for the request. This can be a KQLQueryset, KQLDashboard, or Eventhouse item. This item is used for billing the request. */
		itemIdForBilling: string;
		/** The cluster URL for the request */
		clusterUrl: string;
		/** The natural language to generate the KQL query from. */
		naturalLanguage: string;
		/** The name of the database for the request. */
		databaseName: string;
		/** The user shots for the request. This consists of user provided pairs of natural language and KQL queries in order to help in generating the current requested KQL query. */
		userShots?: Array<MicrosoftFabricUserShot>;
		/** The chat messages for the request. The chat messages provide additional context for generating the KQL query if necessary. */
		chatMessages?: Array<MicrosoftFabricChatMessage>;
	};
	'recoverableItems.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The recoverable item ID. */
		itemId: string;
	};
	'recoverableItems.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** The recoverable item's type. */
		type?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
		/** When set to true, only items that can be immediately recovered by the caller are returned. */
		recoverableByMe?: boolean;
	};
	'recoverableItems.recover': {
		/** The workspace ID. */
		workspaceId: string;
		/** The recoverable item ID. */
		itemId: string;
	};
	'reflexes.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Reflex display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The Reflex description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the Reflex is created with the workspace as its folder. */
		folderId?: string;
		/** The Reflex public definition. */
		definition?: MicrosoftFabricReflexDefinition;
		/** The sensitivity label settings for the Reflex. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'reflexes.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Reflex ID. */
		reflexId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'reflexes.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Reflex ID. */
		reflexId: string;
	};
	'reflexes.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Reflex ID. */
		reflexId: string;
		/** The format of the Reflex public definition. */
		format?: string;
	};
	'reflexes.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'reflexes.queryActivations': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Reflex ID. */
		reflexId: string;
		/** The KQL query string to execute against the activation records. Supports standard KQL data queries (e.g., table queries, `union`, filtering, aggregation) and limited management commands (`.show tables`, `.show table {tableName} cslschema`). Wildcard `union` (e.g. `union *`) is not supported. */
		query: string;
	};
	'reflexes.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Reflex ID. */
		reflexId: string;
		/** The Reflex display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The Reflex description. Maximum length is 256 characters. */
		description?: string;
	};
	'reflexes.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Reflex ID. */
		reflexId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricReflexDefinition;
	};
	'reports.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The report display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The report description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the report is created with the workspace as its folder. */
		folderId?: string;
		/** The report public definition. Either `definition` or `creationPayload` is required. You can't use both at the same time. */
		definition?: MicrosoftFabricReportDefinition;
		/** The creation payload for creating a report connected to an existing semantic model. Either `definition` or `creationPayload` is required. You can't use both at the same time. */
		creationPayload?: MicrosoftFabricReportCreationPayload;
		/** The sensitivity label settings for the report. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'reports.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The report ID. */
		reportId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'reports.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The report ID. */
		reportId: string;
	};
	'reports.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The report ID. */
		reportId: string;
		/** The format of the report public definition. */
		format?: string;
	};
	'reports.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'reports.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The report ID. */
		reportId: string;
		/** The report display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The report description. Maximum length is 256 characters. */
		description?: string;
	};
	'reports.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The report ID. */
		reportId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricReportDefinition;
	};
	'semanticModels.bindConnection': {
		/** The workspace ID. */
		workspaceId: string;
		/** The semantic model ID. */
		semanticModelId: string;
		/** The details of the connection binding. */
		connectionBinding: MicrosoftFabricConnectionBinding;
	};
	'semanticModels.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The semantic model display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The semantic model description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the semantic model is created with the workspace as its folder. */
		folderId?: string;
		/** The semantic model public definition. Use `definition` or `creationPayload`. You can't use both at the same time. */
		definition?: MicrosoftFabricSemanticModelDefinition;
		/** The creation payload for creating a semantic model without a full definition. Provide OneLake table URLs to create a DirectLake model, or omit both `definition` and `creationPayload` to create an empty semantic model. Use `definition` or `creationPayload`. You can't use both at the same time. */
		creationPayload?: MicrosoftFabricSemanticModelCreationPayload;
		/** The sensitivity label settings for the semantic model. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'semanticModels.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The semantic model ID. */
		semanticModelId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'semanticModels.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The semantic model ID. */
		semanticModelId: string;
	};
	'semanticModels.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The semantic model ID. */
		semanticModelId: string;
		/** The format of the semantic model definition. The following formats are allowed (case sensitive) * - TMDL * - TMSL If not specified, the default is 'TMDL'. */
		format?: string;
	};
	'semanticModels.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'semanticModels.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The semantic model ID. */
		semanticModelId: string;
		/** The semantic model display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The semantic model description. Maximum length is 256 characters. */
		description?: string;
	};
	'semanticModels.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The semantic model ID. */
		semanticModelId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricSemanticModelDefinition;
		/** Options for the semantic model whose definition is being updated. */
		options?: MicrosoftFabricSemanticModelDefinitionOptions;
	};
	'shareSubscriptions.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Share Subscription display name. */
		displayName: string;
		/** The Share Subscription description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the Share Subscription is created with the workspace as its folder. */
		folderId?: string;
		/** The sensitivity label settings for the Share Subscription. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
		/** The payload that binds the Share Subscription to a producer invitation. */
		creationPayload: MicrosoftFabricShareSubscriptionCreationPayload;
	};
	'shareSubscriptions.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Share Subscription ID. */
		shareSubscriptionId: string;
	};
	'shareSubscriptions.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Share Subscription ID. */
		shareSubscriptionId: string;
	};
	'shareSubscriptions.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'shareSubscriptions.listAssets': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Share Subscription ID. */
		shareSubscriptionId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'shareSubscriptions.listSharePolicies': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Share Subscription ID. */
		shareSubscriptionId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'shareSubscriptions.synchronize': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Share Subscription ID. */
		shareSubscriptionId: string;
	};
	'shareSubscriptions.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Share Subscription ID. */
		shareSubscriptionId: string;
		/** The Share Subscription display name. */
		displayName?: string;
		/** The Share Subscription description. Maximum length is 256 characters. */
		description?: string;
	};
	'shares.bulkAddAssets': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** The assets to add to the share. */
		assets: Array<MicrosoftFabricShareAssetForCreation>;
	};
	'shares.bulkAddPolicies': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** The policies to add to the share. */
		sharePolicies: Array<MicrosoftFabricSharePolicyForCreationVariants>;
	};
	'shares.bulkAddRecipients': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** The recipient identities to add. */
		recipients: Array<MicrosoftFabricShareRecipientIdentityVariants>;
	};
	'shares.bulkRemoveAssets': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** The item references for the assets to remove. */
		items: Array<MicrosoftFabricItemReferenceById>;
	};
	'shares.bulkRemovePolicies': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** The policy IDs to remove. */
		sharePolicyIds: Array<string>;
	};
	'shares.bulkRemoveRecipients': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** The recipient identities to remove. */
		recipients: Array<MicrosoftFabricShareRecipientIdentityVariants>;
	};
	'shares.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share display name. */
		displayName: string;
		/** The share description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the share is created with the workspace as its folder. */
		folderId?: string;
		/** The sensitivity label settings for the share. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
		/** The share public definition. */
		definition?: MicrosoftFabricShareDefinition;
	};
	'shares.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
	};
	'shares.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
	};
	'shares.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
	};
	'shares.initialize': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** The assets with which to initialize the share. */
		assets: Array<MicrosoftFabricShareAssetForCreation>;
		/** The recipients with which to initialize the share. */
		recipients: Array<MicrosoftFabricShareRecipientIdentityVariants>;
		/** The optional policies with which to initialize the share. */
		sharePolicies?: Array<MicrosoftFabricSharePolicyForCreationVariants>;
	};
	'shares.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'shares.listAssets': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'shares.listPolicies': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'shares.listRecipients': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'shares.preview': {
		/** The producer tenant ID. */
		producerTenantId: string;
		/** The producer workspace ID. */
		producerWorkspaceId: string;
		/** The producer share ID. */
		producerShareId: string;
	};
	'shares.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** The share display name. */
		displayName?: string;
		/** The share description. Maximum length is 256 characters. */
		description?: string;
		/** The sensitivity label settings for the share. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'shares.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** When set to true and the `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file. */
		updateMetadata?: boolean;
		/** The share public definition to apply. */
		definition: MicrosoftFabricShareDefinition;
	};
	'shares.updatePolicies': {
		/** The workspace ID. */
		workspaceId: string;
		/** The share ID. */
		shareId: string;
		/** The share policy ID. */
		sharePolicyId: string;
		/** The policy ID. This value must match the policy ID in the request path. */
		id: string;
		/** Which kind: ShareExpiration. */
		type: 'ShareExpiration';
		/** The full explicit payload of the mutable expiration policy properties. */
		properties: MicrosoftFabricShareExpirationPolicyProperties;
	};
	'shortcuts.create': {
		/** The ID of the workspace. */
		workspaceId: string;
		/** The ID of the data item. */
		itemId: string;
		/** When provided, it defines the action to take when a shortcut with the same name and path already exists. The default action is 'Abort'. Additional ShortcutConflictPolicy types may be added over time. Abort: When a shortcut with the same name and path already exists the shortcut creation will be cancelled; GenerateUniqueName: When a shortcut with the same name and path already exists the shortcu... */
		shortcutConflictPolicy?:
			| 'Abort'
			| 'GenerateUniqueName'
			| 'CreateOrOverwrite'
			| 'OverwriteOnly';
		/** A string representing the full path where the shortcut is created, including either "Files" or "Tables". */
		path: string;
		/** Name of the shortcut. */
		name: string;
		/** An object that contains the target datasource, and it must specify exactly one of the supported destinations: OneLake, Amazon S3, ADLS Gen2, Google Cloud Storage, S3 compatible, Dataverse, Azure Blob storage or OneDrive SharePoint. */
		target: MicrosoftFabricPlatformCreatableShortcutTarget;
	};
	'shortcuts.createMany': {
		/** The ID of the workspace. */
		workspaceId: string;
		/** The ID of the data item. */
		itemId: string;
		/** When provided, it defines the action to take when a shortcut with the same name and path already exists. The default action is 'Abort'. Additional ShortcutConflictPolicy types may be added over time. Abort: When a shortcut with the same name and path already exists the shortcut creation will be cancelled; GenerateUniqueName: When a shortcut with the same name and path already exists the shortcu... */
		shortcutConflictPolicy?:
			| 'Abort'
			| 'GenerateUniqueName'
			| 'CreateOrOverwrite'
			| 'OverwriteOnly';
		/** A list of shortcut creation requests. */
		createShortcutRequests: Array<MicrosoftFabricCreateShortcutWithTransformRequest>;
	};
	'shortcuts.delete': {
		/** The ID of the workspace. */
		workspaceId: string;
		/** The ID of the data item. */
		itemId: string;
		/** The path of the shortcut to be deleted. For more information see: Directory and file names. */
		shortcutPath: string;
		/** The name of the shortcut to delete. For more information see: Directory and file names. */
		shortcutName: string;
	};
	'shortcuts.get': {
		/** The ID of the workspace. */
		workspaceId: string;
		/** The ID of the data item. */
		itemId: string;
		/** The creation path of the shortcut. For more information see: Directory and file names. */
		shortcutPath: string;
		/** The name of the shortcut. For more information see: Directory and file names. */
		shortcutName: string;
	};
	'shortcuts.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The starting path from which to retrieve the shortcuts */
		parentPath?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'shortcuts.resetCache': {
		/** The ID of the workspace. */
		workspaceId: string;
	};
	'snowflakeDatabases.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The display name of the Snowflake Database. */
		displayName: string;
		/** The description of the Snowflake Database. */
		description?: string;
		/** The creation payload for the Snowflake Database. */
		creationPayload?: MicrosoftFabricSnowflakeDatabaseCreationPayload;
		/** The definition for the Snowflake Database. */
		definition?: MicrosoftFabricSnowflakeDatabaseDefinition;
		/** The sensitivity label settings for the Snowflake Database. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'snowflakeDatabases.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Snowflake Database ID. */
		snowflakeDatabaseId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'snowflakeDatabases.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Snowflake Database ID. */
		snowflakeDatabaseId: string;
	};
	'snowflakeDatabases.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Snowflake Database ID. */
		snowflakeDatabaseId: string;
		/** The format of the Snowflake database public definition. */
		format?: string;
	};
	'snowflakeDatabases.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'snowflakeDatabases.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Snowflake Database ID. */
		snowflakeDatabaseId: string;
		/** The display name of the Snowflake Database. */
		displayName?: string;
		/** The description of the Snowflake Database. */
		description?: string;
	};
	'snowflakeDatabases.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Snowflake Database ID. */
		snowflakeDatabaseId: string;
		definition: MicrosoftFabricSnowflakeDatabaseDefinition;
	};
	'spark.createCapacityCustomPool': {
		/** The capacity ID. */
		capacityId: string;
		/** Custom pool name. The name must be between 1 and 64 characters long and must contain only letters, numbers, dashes, underscores and spaces. Custom pool names must be unique within the workspace. "Starter Pool" is a reserved custom pool name. */
		name: string;
		/** Node family. */
		nodeFamily: MicrosoftFabricNodeFamily;
		/** Node size. */
		nodeSize: MicrosoftFabricSparkNodeSize;
		/** Autoscale. */
		autoScale: MicrosoftFabricAutoScaleProperties;
		/** Dynamic executor allocation. */
		dynamicExecutorAllocation: MicrosoftFabricSparkDynamicExecutorAllocationProperties;
	};
	'spark.createWorkspaceCustomPool': {
		/** The workspace ID. */
		workspaceId: string;
		/** Custom pool name. The name must be between 1 and 64 characters long and must contain only letters, numbers, dashes, underscores and spaces. Custom pool names must be unique within the workspace. "Starter Pool" is a reserved custom pool name. */
		name: string;
		/** Node family. */
		nodeFamily: MicrosoftFabricNodeFamily;
		/** Node size. */
		nodeSize: MicrosoftFabricSparkNodeSize;
		/** Autoscale. */
		autoScale: MicrosoftFabricAutoScaleProperties;
		/** Dynamic executor allocation. */
		dynamicExecutorAllocation: MicrosoftFabricSparkDynamicExecutorAllocationProperties;
	};
	'spark.deleteCapacityCustomPool': {
		/** The capacity ID. */
		capacityId: string;
		/** The custom pool ID. */
		poolId: string;
	};
	'spark.deleteWorkspaceCustomPool': {
		/** The workspace ID. */
		workspaceId: string;
		/** The custom pool ID. */
		poolId: string;
	};
	'spark.getCapacityCustomPool': {
		/** The capacity ID. */
		capacityId: string;
		/** The custom pool ID. */
		poolId: string;
	};
	'spark.getCapacitySettings': {
		/** The capacity ID. */
		capacityId: string;
	};
	'spark.getWorkspaceCustomPool': {
		/** The workspace ID. */
		workspaceId: string;
		/** The custom pool ID. */
		poolId: string;
	};
	'spark.getWorkspaceSettings': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'spark.listCapacityCustomPools': {
		/** The capacity ID. */
		capacityId: string;
		/** Continuation token. Used to get the next items in the list. */
		continuationToken?: string;
	};
	'spark.listLivySessions': {
		/** The workspace identifier. */
		workspaceId: string;
		/** Token to retrieve the next page of results, if available. */
		continuationToken?: string;
	};
	'spark.listWorkspaceCustomPools': {
		/** The workspace ID. */
		workspaceId: string;
		/** Continuation token. Used to get the next items in the list. */
		continuationToken?: string;
	};
	'spark.updateCapacityCustomPool': {
		/** The capacity ID. */
		capacityId: string;
		/** The custom pool ID. */
		poolId: string;
		/** Custom pool name. The name must be between 1 and 64 characters long and must contain only letters, numbers, dashes, underscores and spaces. Custom pool names must be unique within the workspace. "Starter Pool" is a reserved custom pool name. */
		name?: string;
		/** Node family. */
		nodeFamily?: MicrosoftFabricNodeFamily;
		/** Node size. */
		nodeSize?: MicrosoftFabricSparkNodeSize;
		/** Autoscale. */
		autoScale?: MicrosoftFabricAutoScaleProperties;
		/** Dynamic executor allocation. */
		dynamicExecutorAllocation?: MicrosoftFabricSparkDynamicExecutorAllocationProperties;
	};
	'spark.updateCapacitySettings': {
		/** The capacity ID. */
		capacityId: string;
		/** Allow workspace admins to create custom Spark pools based on their compute needs. */
		workspaceCustomPoolsSupport?: MicrosoftFabricEnablement;
		/** Disable starter pools in the workspaces attached to the capacity. */
		workspaceStarterPoolStatus?: MicrosoftFabricEnablement;
		/** Allow a single job to use the maximum available VCores with burst factor. When this is off, each job will be limited to the max VCores without burst factor. */
		jobBurstSupport?: MicrosoftFabricEnablement;
	};
	'spark.updateWorkspaceCustomPool': {
		/** The workspace ID. */
		workspaceId: string;
		/** The custom pool ID. */
		poolId: string;
		/** Custom pool name. The name must be between 1 and 64 characters long and must contain only letters, numbers, dashes, underscores and spaces. Custom pool names must be unique within the workspace. "Starter Pool" is a reserved custom pool name. */
		name?: string;
		/** Node family. */
		nodeFamily?: MicrosoftFabricNodeFamily;
		/** Node size. */
		nodeSize?: MicrosoftFabricSparkNodeSize;
		/** Autoscale. */
		autoScale?: MicrosoftFabricAutoScaleProperties;
		/** Dynamic executor allocation. */
		dynamicExecutorAllocation?: MicrosoftFabricSparkDynamicExecutorAllocationProperties;
	};
	'spark.updateWorkspaceSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** Automatic log settings. */
		automaticLog?: MicrosoftFabricAutomaticLogProperties;
		/** High concurrency settings. */
		highConcurrency?: MicrosoftFabricHighConcurrencyProperties;
		/** Pool settings. */
		pool?: MicrosoftFabricPoolProperties;
		/** Environment settings. */
		environment?: MicrosoftFabricSparkEnvironmentProperties;
		/** Job management settings. */
		job?: MicrosoftFabricSparkJobsProperties;
	};
	'sparkJobDefinitions.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The spark job definition display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The spark job definition description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the spark job definition is created with the workspace as its folder. */
		folderId?: string;
		/** The spark job definition public definition. */
		definition?: MicrosoftFabricSparkJobDefinitionPublicDefinition;
		/** The sensitivity label settings for the spark job definition. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'sparkJobDefinitions.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The spark job definition ID. */
		sparkJobDefinitionId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'sparkJobDefinitions.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The spark job definition ID. */
		sparkJobDefinitionId: string;
	};
	'sparkJobDefinitions.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The spark job definition ID. */
		sparkJobDefinitionId: string;
		/** The format of the request. Can be either `SparkJobDefinitionV1` or `SparkJobDefinitionV2`. Additional Format types may be added over time. SparkJobDefinitionV1: The default format for spark job definitions. Does not support Main/Libs file parts. Refer to SparkJobDefinitionV1 article for more details; SparkJobDefinitionV2: The new format for spark job definitions. Supports Main/Libs file parts. ... */
		format?: 'SparkJobDefinitionV1' | 'SparkJobDefinitionV2';
	};
	'sparkJobDefinitions.getLivySession': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The sparkJobDefinition ID. */
		sparkJobDefinitionId: string;
		/** The session identifier. */
		livyId: string;
	};
	'sparkJobDefinitions.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'sparkJobDefinitions.listLivySessions': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The sparkJobDefinition ID. */
		sparkJobDefinitionId: string;
		/** Token to retrieve the next page of results, if available. */
		continuationToken?: string;
	};
	'sparkJobDefinitions.runOnDemand': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Spark job definition item ID. */
		sparkJobDefinitionId: string;
		/** The spark job definition parameters to be used during execution if needed. By default no body is needed */
		executionData?: MicrosoftFabricExecutionData;
	};
	'sparkJobDefinitions.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The spark job definition ID. */
		sparkJobDefinitionId: string;
		/** The spark job definition display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The spark job definition description. Maximum length is 256 characters. */
		description?: string;
	};
	'sparkJobDefinitions.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The spark job definition ID. */
		sparkJobDefinitionId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricSparkJobDefinitionPublicDefinition;
	};
	'sqlDatabases.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The SQL database display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The SQL database description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the SQL database is created with the workspace as its folder. */
		folderId?: string;
		/** The SQL database creation payload. */
		creationPayload?: MicrosoftFabricSQLDatabaseCreationPayloadVariants;
		/** The SQL database definition. */
		definition?: MicrosoftFabricSQLDatabaseDefinition;
		/** The sensitivity label settings for the SQL database. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'sqlDatabases.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The SQL database ID. */
		sqlDatabaseId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'sqlDatabases.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The SQL database ID. */
		sqlDatabaseId: string;
	};
	'sqlDatabases.getComputeSettings': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The SQL database identifier. */
		sqlDatabaseId: string;
	};
	'sqlDatabases.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The SQL database ID. */
		sqlDatabaseId: string;
		/** The format of the SQL database public definition. Supported format: `dacpac` and `sqlproj`. If no format is provided, `dacpac` is used. */
		format?: string;
	};
	'sqlDatabases.getSqlAuditSettings': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The SQL database ID. */
		sqlDatabaseId: string;
	};
	'sqlDatabases.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'sqlDatabases.listRestorableDeletedDatabases': {
		/** The workspace identifier. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
	};
	'sqlDatabases.resizeCompute': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The SQL database identifier. */
		sqlDatabaseId: string;
		/** The target maximum vCore ceiling, which must be one of the values returned in `supportedMaxVCores` for the SQL database. */
		maxVCores: number;
	};
	'sqlDatabases.revalidateCmk': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The SQL database ID. */
		sqlDatabaseId: string;
	};
	'sqlDatabases.startMirroring': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The SQL database ID. */
		sqlDatabaseId: string;
	};
	'sqlDatabases.stopMirroring': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The SQL database ID. */
		sqlDatabaseId: string;
	};
	'sqlDatabases.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The SQL database ID. */
		sqlDatabaseId: string;
		/** The SQL database description. Maximum length is 256 characters. */
		description?: string;
	};
	'sqlDatabases.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The SQL database ID. */
		sqlDatabaseId: string;
		/** When set to true and the SQL database.platform file is provided as part of the definition, the item's metadata is updated using the metadata in the SQL database.platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricSQLDatabaseDefinition;
	};
	'sqlDatabases.updateSqlAuditSettings': {
		/** The workspace identifier. */
		workspaceId: string;
		/** The SQL database ID. */
		sqlDatabaseId: string;
		/** Audit settings state type. */
		state?: MicrosoftFabricSqlAuditSettingsState;
		/** Retention days. For the first time, when state is set to Enabled and this property is not provided, retentionDays will be set to 0 (indefinite retention period) by default. */
		retentionDays?: number;
		/** Audit actions and groups. For the first time, when state is set to Enabled and this property is not provided, default audit actions and groups will be applied. */
		auditActionsAndGroups?: Array<string>;
		/** The predicate expression used to filter audit logs. For the first time, when state is set to Enabled and this property is not provided, no predicate expression will be applied by default. */
		predicateExpression?: string;
	};
	'sqlEndpoints.getConnectionString': {
		/** The workspace ID. */
		workspaceId: string;
		/** The SQL endpoint ID. */
		sqlEndpointId: string;
		/** The guest tenant ID if the end user's tenant is different from the SQL endpoint's tenant. */
		guestTenantId?: string;
		/** Indicates the type of private link this connection string uses. Additional `privateLinkType` types may be added over time. None: No private link (default); Workspace: Workspace private Link. */
		privateLinkType?: 'None' | 'Workspace';
	};
	'sqlEndpoints.getMetadataSyncMigrationStatus': {
		/** The workspace ID. */
		workspaceId: string;
		/** The SQL analytics endpoint ID. */
		itemId: string;
	};
	'sqlEndpoints.getSqlAuditSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
	};
	'sqlEndpoints.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'sqlEndpoints.preflightMetadataSyncUpgrade': {
		/** The workspace ID. */
		workspaceId: string;
		/** The SQL analytics endpoint ID. */
		itemId: string;
	};
	'sqlEndpoints.refreshMetadata': {
		/** The workspace ID. */
		workspaceId: string;
		/** The SQL analytics endpoint ID. */
		sqlEndpointId: string;
		/** The amount of time the request can run before timing out. Defaults to 15 minutes, with a maximum of 24 hours. */
		timeout?: MicrosoftFabricDuration;
		/** When set to true, this property instructs the system to drop and recreate all tables on the SQL analytics endpoint during the refresh process. Use this option if you need to fully rebuild tables from their source definitions, for example, to resolve inconsistencies or ensure a clean refresh. When combined with `tables`, the sync state reset is scoped only to the specified tables. The default va... */
		recreateTables?: boolean;
		/** When provided, scopes the refresh to only the listed tables. When omitted or empty, all tables are refreshed. Each entry specifies a schema and one or more table names to refresh under that schema. The maximum number of tables that can be synchronized in a single request is 25. Table resolution depends on whether the SQL endpoint's parent item is schema-enabled. For schema-enabled items, tables... */
		tables?: Array<MicrosoftFabricTableDefinition>;
	};
	'sqlEndpoints.setAuditActionsAndGroups': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		body: Array<string>;
	};
	'sqlEndpoints.updateSqlAuditSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** Audit settings state type. */
		state?: MicrosoftFabricAuditSettingsState;
		/** Retention days. */
		retentionDays?: number;
		/** The predicate expression that determines whether an audit event is processed. Specify only the `<predicate_expression>` value; don't include the `WHERE` keyword. The expression uses the following syntax from CREATE SERVER AUDIT (Transact-SQL) (https://learn.microsoft.com/sql/t-sql/statements/create-server-audit-transact-sql?view=sql-server-ver17): ```syntaxsql <predicate_expression> ::= { [ NOT... */
		predicateExpression?: string;
	};
	'sqlEndpoints.upgradeMetadataSync': {
		/** The workspace ID. */
		workspaceId: string;
		/** The SQL analytics endpoint ID. */
		itemId: string;
	};
	'surgeProtection.createActorAutoDetectionRule': {
		/** The capacity ID. */
		capacityId: string;
		/** The actors that are subject to the rule. */
		actorsSubjectToRule: MicrosoftFabricActorAutoDetectionRuleActorsSubjectToRuleVariants;
		/** The capacity unit consumption threshold per actor as a percentage of total capacity units over a rolling 24-hour window. */
		capacityUnitsConsumptionThresholdPercentage: number;
		/** The duration for which an automatically blocked actor remains blocked. */
		blockDuration: MicrosoftFabricActorAutoDetectionRuleBlockDurationVariants;
	};
	'surgeProtection.createBlockedActor': {
		/** The capacity ID. */
		capacityId: string;
		/** The actor to block. */
		actorDetails: MicrosoftFabricSurgeProtectionActorDetailsVariants;
		/** Defines when the block expires. */
		expirationPolicy: MicrosoftFabricBlockedActorExpirationPolicyVariants;
	};
	'surgeProtection.createMissionCriticalActor': {
		/** The capacity ID. */
		capacityId: string;
		/** The actor to shield from surge-protection rejection. */
		actorDetails: MicrosoftFabricSurgeProtectionActorDetailsVariants;
	};
	'surgeProtection.deleteActorAutoDetectionRule': {
		/** The capacity ID. */
		capacityId: string;
		/** The actor auto-detection rule ID. */
		actorAutoDetectionRuleId: string;
	};
	'surgeProtection.deleteBlockedActor': {
		/** The capacity ID. */
		capacityId: string;
		/** The blocked actor ID. */
		blockedActorId: string;
	};
	'surgeProtection.deleteMissionCriticalActor': {
		/** The capacity ID. */
		capacityId: string;
		/** The mission critical actor ID. */
		missionCriticalActorId: string;
	};
	'surgeProtection.get': {
		/** The capacity ID. */
		capacityId: string;
	};
	'surgeProtection.getActorAutoDetectionRule': {
		/** The capacity ID. */
		capacityId: string;
		/** The actor auto-detection rule ID. */
		actorAutoDetectionRuleId: string;
	};
	'surgeProtection.getBlockedActor': {
		/** The capacity ID. */
		capacityId: string;
		/** The blocked actor ID. */
		blockedActorId: string;
	};
	'surgeProtection.getMissionCriticalActor': {
		/** The capacity ID. */
		capacityId: string;
		/** The mission critical actor ID. */
		missionCriticalActorId: string;
	};
	'surgeProtection.listActorAutoDetectionRules': {
		/** The capacity ID. */
		capacityId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'surgeProtection.listBlockedActors': {
		/** The capacity ID. */
		capacityId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'surgeProtection.listMissionCriticalActors': {
		/** The capacity ID. */
		capacityId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'surgeProtection.update': {
		/** The capacity ID. */
		capacityId: string;
		/** Set to `Enabled` to enable surge protection or `Disabled` to disable it and clear the persisted threshold values. Additional `SurgeProtectionState` values may be added over time. */
		state?: MicrosoftFabricSurgeProtectionState;
		/** The 24-hour background utilization percentage at which background operations are rejected. Valid range: 15-100. */
		rejectionThreshold?: number;
		/** The 24-hour background utilization percentage at which surge protection deactivates. Must be greater than 5 and strictly less than `rejectionThreshold`. */
		recoveryThreshold?: number;
	};
	'surgeProtection.updateActorAutoDetectionRule': {
		/** The capacity ID. */
		capacityId: string;
		/** The actor auto-detection rule ID. */
		actorAutoDetectionRuleId: string;
		/** The capacity unit consumption threshold per actor as a percentage of total capacity units over a rolling 24-hour window. Omit this property to leave the existing value unchanged. */
		capacityUnitsConsumptionThresholdPercentage?: number;
		/** The duration for which an automatically blocked actor remains blocked. When provided, this property replaces the entire block-duration configuration. Omit this property to leave the existing value unchanged. */
		blockDuration?: MicrosoftFabricActorAutoDetectionRuleBlockDurationVariants;
	};
	'surgeProtection.updateBlockedActor': {
		/** The capacity ID. */
		capacityId: string;
		/** The blocked actor ID. */
		blockedActorId: string;
		/** Defines when the block expires. */
		expirationPolicy: MicrosoftFabricBlockedActorExpirationPolicyVariants;
	};
	'tags.apply': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The array of tag IDs. */
		tags: Array<string>;
	};
	'tags.list': {
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'tags.unapply': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** The array of tag IDs. */
		tags: Array<string>;
	};
	'userDataFunctions.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The UserDataFunction display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The UserDataFunction description. Maximum length is 256 characters. */
		description?: string;
		/** The UserDataFunction public definition. */
		definition?: MicrosoftFabricUserDataFunctionPublicDefinition;
		/** The sensitivity label settings for the UserDataFunction. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'userDataFunctions.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The UserDataFunction ID. */
		userDataFunctionId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'userDataFunctions.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The UserDataFunction ID. */
		userDataFunctionId: string;
	};
	'userDataFunctions.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The UserDataFunction ID. */
		userDataFunctionId: string;
		/** The format of the UserDataFunction public definition. */
		format?: string;
	};
	'userDataFunctions.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'userDataFunctions.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The UserDataFunction ID. */
		userDataFunctionId: string;
		/** The UserDataFunction display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The UserDataFunction description. Maximum length is 256 characters. */
		description?: string;
	};
	'userDataFunctions.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The UserDataFunction ID. */
		userDataFunctionId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricUserDataFunctionPublicDefinition;
	};
	'variableLibraries.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The VariableLibrary display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The VariableLibrary description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the VariableLibrary is created with the workspace as its folder. */
		folderId?: string;
		/** The VariableLibrary public definition. */
		definition?: MicrosoftFabricVariableLibraryPublicDefinition;
		/** The sensitivity label settings for the VariableLibrary. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'variableLibraries.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The VariableLibrary ID. */
		variableLibraryId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'variableLibraries.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The VariableLibrary ID. */
		variableLibraryId: string;
	};
	'variableLibraries.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The VariableLibrary ID. */
		variableLibraryId: string;
		/** The format of the VariableLibrary public definition. */
		format?: string;
	};
	'variableLibraries.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'variableLibraries.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The VariableLibrary ID. */
		variableLibraryId: string;
		/** The VariableLibrary display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The VariableLibrary description. Maximum length is 256 characters. */
		description?: string;
		/** The VariableLibrary properties. */
		properties?: MicrosoftFabricVariableLibraryProperties;
	};
	'variableLibraries.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The VariableLibrary ID. */
		variableLibraryId: string;
		/** When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file */
		updateMetadata?: boolean;
		definition: MicrosoftFabricVariableLibraryPublicDefinition;
	};
	'warehouseSnapshots.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Warehouse snapshot display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The Warehouse snapshot description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the Warehouse snapshot is created with the workspace as its folder. */
		folderId?: string;
		/** The Warehouse snapshot creation payload. */
		creationPayload?: MicrosoftFabricWarehouseSnapshotCreationPayload;
		/** The sensitivity label settings for the Warehouse snapshot. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'warehouseSnapshots.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Warehouse snapshot ID. */
		warehouseSnapshotId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'warehouseSnapshots.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Warehouse snapshot ID. */
		warehouseSnapshotId: string;
	};
	'warehouseSnapshots.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'warehouseSnapshots.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Warehouse snapshot ID. */
		warehouseSnapshotId: string;
		/** The Warehouse snapshot display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The Warehouse snapshot description. Maximum length is 256 characters. */
		description?: string;
		/** The Warehouse snapshot update properties payload. */
		properties?: MicrosoftFabricWarehouseSnapshotUpdateProperties;
	};
	'warehouses.create': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse display name. The display name must follow naming rules according to item type. */
		displayName: string;
		/** The warehouse description. Maximum length is 256 characters. */
		description?: string;
		/** The folder ID. If not specified or null, the warehouse is created with the workspace as its folder. */
		folderId?: string;
		/** The warehouse creation payload. You cannot use `definition` and `creationPayload` at the same time. */
		creationPayload?: MicrosoftFabricWarehouseCreationPayload;
		/** The warehouse definition. You cannot use `definition` and `creationPayload` at the same time. */
		definition?: MicrosoftFabricWarehouseDefinition;
		/** The sensitivity label settings for the warehouse. */
		sensitivityLabelSettings?: MicrosoftFabricSensitivityLabelSettings;
	};
	'warehouses.createRestorePoint': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
		/** The restore point name. Maximum length is 128 characters. */
		displayName?: string;
		/** The restore point description. Maximum length is 512 characters. */
		description?: string;
	};
	'warehouses.delete': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
		/** Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it. */
		hardDelete?: boolean;
	};
	'warehouses.deleteRestorePoint': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
		/** The restore point ID. */
		restorePointId: string;
	};
	'warehouses.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
	};
	'warehouses.getConnectionString': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
		/** The guest tenant ID if the end user's tenant is different from the warehouse tenant. */
		guestTenantId?: string;
		/** Indicates the type of private link this connection string uses. Additional `privateLinkType` types may be added over time. None: No private link (default); Workspace: Workspace private Link. */
		privateLinkType?: 'None' | 'Workspace';
	};
	'warehouses.getDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
		/** The format of the warehouse public definition. Supported formats: `dacpac` and `sqlproj`. If no format is provided, `sqlproj` is used. Additional warehouse definition formats may be added over time. dacpac: The warehouse definition in DACPAC format; sqlproj: The warehouse definition in SQL project format. */
		format?: 'dacpac' | 'sqlproj';
	};
	'warehouses.getRestorePoint': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
		/** The restore point ID. */
		restorePointId: string;
	};
	'warehouses.getSqlAuditSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
	};
	'warehouses.getSqlPoolsConfiguration': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'warehouses.list': {
		/** The workspace ID. */
		workspaceId: string;
		/** Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. */
		recursive?: boolean;
		/** This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder. */
		rootFolderId?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'warehouses.listRestorePoints': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'warehouses.restoreToRestorePoint': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
		/** The restore point ID. */
		restorePointId: string;
	};
	'warehouses.setAuditActionsAndGroups': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		body: Array<string>;
	};
	'warehouses.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
		/** The warehouse display name. The display name must follow naming rules according to item type. */
		displayName?: string;
		/** The warehouse description. Maximum length is 256 characters. */
		description?: string;
	};
	'warehouses.updateDefinition': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
		/** When set to `true` and the `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file. */
		updateMetadata?: boolean;
		definition: MicrosoftFabricWarehouseDefinition;
	};
	'warehouses.updateRestorePoint': {
		/** The workspace ID. */
		workspaceId: string;
		/** The warehouse ID. */
		warehouseId: string;
		/** The restore point ID. */
		restorePointId: string;
		/** The restore point name. Maximum length is 128 characters. */
		displayName?: string;
		/** The restore point description. Maximum length is 512 characters. */
		description?: string;
	};
	'warehouses.updateSqlAuditSettings': {
		/** The workspace ID. */
		workspaceId: string;
		/** The item ID. */
		itemId: string;
		/** Audit settings state type. */
		state?: MicrosoftFabricAuditSettingsState;
		/** Retention days. */
		retentionDays?: number;
		/** The predicate expression that determines whether an audit event is processed. Specify only the `<predicate_expression>` value; don't include the `WHERE` keyword. The expression uses the following syntax from CREATE SERVER AUDIT (Transact-SQL) (https://learn.microsoft.com/sql/t-sql/statements/create-server-audit-transact-sql?view=sql-server-ver17): ```syntaxsql <predicate_expression> ::= { [ NOT... */
		predicateExpression?: string;
	};
	'warehouses.updateSqlPoolsConfiguration': {
		/** The workspace ID. */
		workspaceId: string;
		/** Indicates whether the SQL pools configuration is enabled. When set to false, the configuration is disabled but preserved. Re-enabling it restores the previously saved configuration. */
		customSQLPoolsEnabled?: boolean;
		/** A list of SQL pool elements. In update requests, you must explicitly specify the name of the pools to retain. Any SQL pool not included in the update request will be deleted. */
		customSQLPools?: Array<MicrosoftFabricCustomSQLPool>;
	};
	'workspaces.addRoleAssignment': {
		/** The workspace ID. */
		workspaceId: string;
		/** The principal. */
		principal: MicrosoftFabricPrincipalVariants;
		/** The workspace role of the principal. */
		role: MicrosoftFabricWorkspaceRole;
	};
	'workspaces.applyTags': {
		/** The workspace ID. */
		workspaceId: string;
		/** An array of tag IDs to apply. */
		tags: Array<string>;
	};
	'workspaces.assignCapacity': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ID of the capacity the workspace should be assigned to. */
		capacityId: string;
	};
	'workspaces.assignDomain': {
		/** The workspace ID. */
		workspaceId: string;
		/** The ID of the domain the workspace should be assigned to. */
		domainId: string;
	};
	'workspaces.assignEncryption': {
		/** The workspace ID. */
		workspaceId: string;
		/** The Azure Key Vault key identifier. This must be a versionless key URI. */
		keyIdentifier: string;
	};
	'workspaces.create': {
		/** The workspace display name. The display name cannot contain more than 256 characters. Only unused workspace names are allowed. "Admin monitoring" is a reserved workspace name. */
		displayName: string;
		/** The workspace description. The description cannot contain more than 4000 characters. */
		description?: string;
		/** The ID of the capacity to assign the workspace to. */
		capacityId?: string;
		/** The ID of the domain to assign the workspace to. */
		domainId?: string;
	};
	'workspaces.delete': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'workspaces.deleteRoleAssignment': {
		/** The workspace ID. */
		workspaceId: string;
		/** The workspace role assignment ID. */
		workspaceRoleAssignmentId: string;
	};
	'workspaces.deprovisionIdentity': {
		/** The ID of the workspace. */
		workspaceId: string;
	};
	'workspaces.get': {
		/** The workspace ID. */
		workspaceId: string;
		/** A setting that controls whether to include workspace-specific or general public endpoints for API and OneLake access. True - Include workspace-specific endpoints for API and OneLake access, False - Include general public endpoints for OneLake access. */
		preferWorkspaceSpecificEndpoints?: boolean;
	};
	'workspaces.getEncryption': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'workspaces.getFirewallRules': {
		/** Unique identifier of the workspace whose firewall rules are being queried. */
		workspaceId: string;
	};
	'workspaces.getGitOutboundPolicy': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'workspaces.getInboundAzureResourceRules': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'workspaces.getInboundExternalDataSharesPolicy': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'workspaces.getNetworkCommunicationPolicy': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'workspaces.getOutboundCloudConnectionRules': {
		/** Unique identifier of the workspace whose outbound rules are being queried. */
		workspaceId: string;
	};
	'workspaces.getOutboundGatewayRules': {
		/** Unique identifier of the workspace whose outbound rules are being queried. */
		workspaceId: string;
	};
	'workspaces.getRoleAssignment': {
		/** The workspace ID. */
		workspaceId: string;
		/** The workspace role assignment ID. */
		workspaceRoleAssignmentId: string;
	};
	'workspaces.list': {
		/** A list of roles. Separate values using a comma. If not provided, all workspaces are returned. */
		roles?: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
		/** A setting that controls whether to include the workspace-specific API endpoint per workspace. True - Include the workspace-specific API endpoint, False - Do not include the workspace-specific API endpoint. */
		preferWorkspaceSpecificEndpoints?: boolean;
	};
	'workspaces.listRoleAssignments': {
		/** The workspace ID. */
		workspaceId: string;
		/** A token for retrieving the next page of results. */
		continuationToken?: string;
	};
	'workspaces.provisionIdentity': {
		/** The ID of the workspace. */
		workspaceId: string;
	};
	'workspaces.resetEncryption': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'workspaces.setFirewallRules': {
		/** Unique identifier of the workspace to update. */
		workspaceId: string;
		/** A list of rules that define IP addresses permitted for inbound access. Each rule may include a name and a single IP address, an IP address range, or a CIDR IP address. A maximum of 256 rules can be specified per workspace. */
		rules?: Array<MicrosoftFabricPlatformFirewallRule>;
	};
	'workspaces.setGitOutboundPolicy': {
		/** The workspace ID. */
		workspaceId: string;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag matches the provided ETag. */
		'If-Match'?: string;
		/** The default policy for workspace access from public networks. **If omitted from a PUT request body, this field defaults to `Allow`, which may unintentionally open network access. Always explicitly specify this field in every PUT request body.** */
		defaultAction?: MicrosoftFabricDefaultAction;
	};
	'workspaces.setInboundAzureResourceRules': {
		/** The workspace ID. */
		workspaceId: string;
		/** An array of inbound Azure resource instance rules associated with the workspace. */
		rules?: Array<MicrosoftFabricWorkspaceInboundAzureResourceRule>;
	};
	'workspaces.setInboundExternalDataSharesPolicy': {
		/** The workspace ID. */
		workspaceId: string;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag matches the provided ETag. */
		'If-Match'?: string;
		/** Defines whether External Data Shares traffic is allowed to bypass inbound networking restrictions. */
		defaultAction?: MicrosoftFabricDefaultAction;
	};
	'workspaces.setNetworkCommunicationPolicy': {
		/** The workspace ID. */
		workspaceId: string;
		/** An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag matches the provided ETag. */
		'If-Match'?: string;
		/** The inbound network communications properties for a workspace. */
		inbound?: MicrosoftFabricInboundRules;
		/** The outbound network communications properties for a workspace. */
		outbound?: MicrosoftFabricOutboundRules;
	};
	'workspaces.setOutboundCloudConnectionRules': {
		/** Unique identifier of the workspace to update. */
		workspaceId: string;
		/** Defines the default behavior for all cloud connection types that are not explicitly listed in the rules array. If set to "Allow", all unspecified connection types are permitted by default. If set to "Deny", all unspecified connection types are blocked by default unless explicitly allowed. This setting acts as a global fallback policy and is critical for enforcing a secure default posture in env... */
		defaultAction?: MicrosoftFabricConnectionAccessActionType;
		/** A list of rules that define outbound access behavior for specific cloud connection types. Each rule may include endpoint-based or workspace-based restrictions depending on supported connection types. */
		rules?: Array<MicrosoftFabricOutboundConnectionRule>;
	};
	'workspaces.setOutboundGatewayRules': {
		/** Unique identifier of the workspace to update. */
		workspaceId: string;
		/** Defines the default behavior for all gateways that are not explicitly listed in the allowed list array. If set to "Allow", all unspecified gateways are permitted by default. If set to "Deny", all unspecified gateways are blocked. **If omitted from a PUT request body, this field defaults to `Allow`, which may unintentionally permit all outbound gateway connections. Always explicitly specify this... */
		defaultAction?: MicrosoftFabricGatewayAccessActionType;
		/** A list of rules that define outbound access behavior for gateways. */
		allowedGateways?: Array<MicrosoftFabricGatewayAccessRuleMetadata>;
	};
	'workspaces.unapplyTags': {
		/** The workspace ID. */
		workspaceId: string;
		/** An array of tag IDs to unapply. */
		tags: Array<string>;
	};
	'workspaces.unassignCapacity': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'workspaces.unassignDomain': {
		/** The workspace ID. */
		workspaceId: string;
	};
	'workspaces.update': {
		/** The workspace ID. */
		workspaceId: string;
		/** The workspace display name. The display name cannot contain more than 256 characters. Workspace names must be unique within the tenant. "Admin monitoring" is a reserved workspace name. */
		displayName?: string;
		/** The workspace description. The description cannot contain more than 4000 characters. */
		description?: string;
	};
	'workspaces.updateRoleAssignment': {
		/** The workspace ID. */
		workspaceId: string;
		/** The workspace role assignment ID. */
		workspaceRoleAssignmentId: string;
		/** The workspace role of the principal. */
		role: MicrosoftFabricWorkspaceRole;
	};
};

export type MicrosoftFabricOperationOutputs = {
	'adminConnections.addRoleAssignment':
		| MicrosoftFabricConnectionRoleAssignment
		| MicrosoftFabricLanded;
	'adminConnections.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminConnections.deleteRoleAssignment':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminConnections.get': MicrosoftFabricConnectionVariants;
	'adminConnections.getRoleAssignment': MicrosoftFabricConnectionRoleAssignment;
	'adminConnections.list': MicrosoftFabricListConnectionsResponse;
	'adminConnections.listRoleAssignments': MicrosoftFabricConnectionRoleAssignments;
	'adminConnections.updateRoleAssignment':
		| MicrosoftFabricConnectionRoleAssignment
		| MicrosoftFabricLanded;
	'adminDomains.assignWorkspacesByCapacities':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminDomains.assignWorkspacesByIds':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminDomains.assignWorkspacesByPrincipals':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminDomains.create': MicrosoftFabricDomain | MicrosoftFabricLanded;
	'adminDomains.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminDomains.get': MicrosoftFabricDomain;
	'adminDomains.list': MicrosoftFabricDomainsResponse;
	'adminDomains.listRoleAssignments': MicrosoftFabricDomainRoleAssignments;
	'adminDomains.listWorkspaces': MicrosoftFabricDomainWorkspaces;
	'adminDomains.roleAssignmentsBulkAssign':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminDomains.roleAssignmentsBulkUnassign':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminDomains.syncRoleAssignmentsToSubdomains':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminDomains.unassignAllWorkspaces':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminDomains.unassignWorkspacesByIds':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminDomains.update': MicrosoftFabricDomain | MicrosoftFabricLanded;
	'adminExternalDataShares.list': MicrosoftFabricExternalDataShares;
	'adminExternalDataShares.revoke':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminItems.get': MicrosoftFabricItem;
	'adminItems.list': MicrosoftFabricItems;
	'adminItems.listAccessDetails': MicrosoftFabricItemAccessDetailsResponse;
	'adminLabels.bulkRemove':
		| MicrosoftFabricItemsChangeLabelResponse
		| MicrosoftFabricLanded;
	'adminLabels.bulkSet':
		| MicrosoftFabricItemsChangeLabelResponse
		| MicrosoftFabricLanded;
	'adminPolicySets.activate':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminPolicySets.deactivate':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminPolicySets.getActive': MicrosoftFabricActivePolicySetWithRulesResponse;
	'adminSharingLinks.bulkRemove':
		| MicrosoftFabricAccepted
		| MicrosoftFabricBulkRemoveSharingLinksResponse
		| MicrosoftFabricLanded;
	'adminSharingLinks.removeAll':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminTags.bulkCreate':
		| MicrosoftFabricCreateTagsResponse
		| MicrosoftFabricLanded;
	'adminTags.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminTags.list': MicrosoftFabricAdminTagsInfo;
	'adminTags.update': MicrosoftFabricTag | MicrosoftFabricLanded;
	'adminTenantSettings.deleteCapacityOverride':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminTenantSettings.list': MicrosoftFabricTenantSettings;
	'adminTenantSettings.listCapacitiesOverrides': MicrosoftFabricCapacityTenantSettingOverrides;
	'adminTenantSettings.listCapacityOverridesByCapacityId': MicrosoftFabricCapacityTenantSettingsByCapacityIdResponse;
	'adminTenantSettings.listDomainsOverrides': MicrosoftFabricDomainTenantSettingOverrides;
	'adminTenantSettings.listWorkspacesOverrides': MicrosoftFabricWorkspaceTenantSettingOverrides;
	'adminTenantSettings.update':
		| MicrosoftFabricUpdateTenantSettingResponse
		| MicrosoftFabricLanded;
	'adminTenantSettings.updateCapacityOverride':
		| MicrosoftFabricUpdateCapacityTenantSettingOverrideResponse
		| MicrosoftFabricLanded;
	'adminUsers.listAccessEntities': MicrosoftFabricAccessEntityResponse;
	'adminWorkloads.createAssignment':
		| MicrosoftFabricBaseWorkloadAssignmentVariants
		| MicrosoftFabricLanded;
	'adminWorkloads.deleteAssignment':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminWorkloads.list': MicrosoftFabricWorkloadAssignmentInfos;
	'adminWorkloads.listAssignments': MicrosoftFabricWorkloadAssignments;
	'adminWorkspaces.get': MicrosoftFabricWorkspace;
	'adminWorkspaces.grantAdminTemporaryAccess':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminWorkspaces.list': MicrosoftFabricWorkspaces;
	'adminWorkspaces.listAccessDetails': MicrosoftFabricWorkspaceAccessDetailsResponse;
	'adminWorkspaces.listGitConnections': MicrosoftFabricGitConnections;
	'adminWorkspaces.listNetworkingCommunicationPolicies': MicrosoftFabricNetworkCommunicationPolicies;
	'adminWorkspaces.removeAdminTemporaryAccess':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'adminWorkspaces.restore':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'anomalyDetectors.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricAnomalyDetector
		| MicrosoftFabricLanded;
	'anomalyDetectors.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'anomalyDetectors.get': MicrosoftFabricAnomalyDetector;
	'anomalyDetectors.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricAnomalyDetectorDefinitionResponse
		| MicrosoftFabricLanded;
	'anomalyDetectors.list': MicrosoftFabricAnomalyDetectors;
	'anomalyDetectors.update':
		| MicrosoftFabricAnomalyDetector
		| MicrosoftFabricLanded;
	'anomalyDetectors.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricApacheAirflowJob
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.createAirflowPoolTemplate':
		| MicrosoftFabricAirflowPoolTemplate
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.createOrUpdateFile':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.deleteAirflowPoolTemplate':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.deleteFile':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.deployRequirements':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.get': MicrosoftFabricApacheAirflowJob;
	'apacheAirflowJobs.getAirflowPoolTemplate': MicrosoftFabricAirflowPoolTemplate;
	'apacheAirflowJobs.getAirflowWorkspaceSettings': MicrosoftFabricAirflowWorkspaceSettings;
	'apacheAirflowJobs.getCompute': MicrosoftFabricAirflowComputeResponse;
	'apacheAirflowJobs.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricApacheAirflowJobDefinitionResponse
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.getEnvironment': MicrosoftFabricAirflowEnvironmentStatusResponse;
	'apacheAirflowJobs.getFile': FileOutput;
	'apacheAirflowJobs.getSettings': MicrosoftFabricAirflowEnvironmentSettingsResponse;
	'apacheAirflowJobs.list': MicrosoftFabricApacheAirflowJobs;
	'apacheAirflowJobs.listAirflowPoolTemplates': MicrosoftFabricAirflowPoolTemplates;
	'apacheAirflowJobs.listFiles': MicrosoftFabricApacheAirflowJobFiles;
	'apacheAirflowJobs.listLibraries': MicrosoftFabricAirflowLibrariesResponse;
	'apacheAirflowJobs.startEnvironment':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.stopEnvironment':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.update':
		| MicrosoftFabricApacheAirflowJob
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.updateAirflowWorkspaceSettings':
		| MicrosoftFabricAirflowWorkspaceSettings
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.updateCompute':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'apacheAirflowJobs.updateSettings':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'appBackends.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricAppBackend
		| MicrosoftFabricLanded;
	'appBackends.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'appBackends.get': MicrosoftFabricAppBackend;
	'appBackends.list': MicrosoftFabricAppBackends;
	'appBackends.update': MicrosoftFabricAppBackend | MicrosoftFabricLanded;
	'azureDatabricksStorages.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricAzureDatabricksStorage
		| MicrosoftFabricLanded;
	'azureDatabricksStorages.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'azureDatabricksStorages.get': MicrosoftFabricAzureDatabricksStorage;
	'azureDatabricksStorages.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricAzureDatabricksStorageDefinitionResponse
		| MicrosoftFabricLanded;
	'azureDatabricksStorages.list': MicrosoftFabricAzureDatabricksStorages;
	'azureDatabricksStorages.update':
		| MicrosoftFabricAzureDatabricksStorage
		| MicrosoftFabricLanded;
	'azureDatabricksStorages.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'capacities.get': MicrosoftFabricCapacity;
	'capacities.getOverageConfiguration': MicrosoftFabricCapacityOverageConfiguration;
	'capacities.list': MicrosoftFabricCapacities;
	'capacities.updateOverageConfiguration':
		| MicrosoftFabricCapacityOverageConfiguration
		| MicrosoftFabricLanded;
	'catalog.search': MicrosoftFabricCatalogQueryResponse | MicrosoftFabricLanded;
	'connections.addRoleAssignment':
		| MicrosoftFabricConnectionRoleAssignment
		| MicrosoftFabricLanded;
	'connections.create':
		| MicrosoftFabricConnectionVariants
		| MicrosoftFabricLanded;
	'connections.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'connections.deleteRoleAssignment':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'connections.get': MicrosoftFabricConnectionVariants;
	'connections.getRoleAssignment': MicrosoftFabricConnectionRoleAssignment;
	'connections.list': MicrosoftFabricPlatformListConnectionsResponse;
	'connections.listRoleAssignments': MicrosoftFabricConnectionRoleAssignments;
	'connections.listSupportedTypes': MicrosoftFabricListSupportedConnectionTypesResponse;
	'connections.test':
		| MicrosoftFabricAccepted
		| MicrosoftFabricConnectionStatusResponse
		| MicrosoftFabricLanded;
	'connections.update':
		| MicrosoftFabricConnectionVariants
		| MicrosoftFabricLanded;
	'connections.updateRoleAssignment':
		| MicrosoftFabricConnectionRoleAssignment
		| MicrosoftFabricLanded;
	'copyJobs.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricCopyJob
		| MicrosoftFabricLanded;
	'copyJobs.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'copyJobs.deleteExecuteSchedule':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'copyJobs.get': MicrosoftFabricCopyJob;
	'copyJobs.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricCopyJobDefinitionResponse
		| MicrosoftFabricLanded;
	'copyJobs.getExecuteJobInstance': MicrosoftFabricCopyJobExecuteJobInstance;
	'copyJobs.getExecuteSchedule': MicrosoftFabricCopyJobExecuteSchedule;
	'copyJobs.list': MicrosoftFabricCopyJobs;
	'copyJobs.listExecuteJobInstances': MicrosoftFabricCopyJobExecuteJobInstances;
	'copyJobs.listExecuteSchedules': MicrosoftFabricCopyJobExecuteSchedules;
	'copyJobs.reset':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'copyJobs.runOnDemandExecute':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'copyJobs.scheduleExecute':
		| MicrosoftFabricCopyJobExecuteSchedule
		| MicrosoftFabricLanded;
	'copyJobs.update': MicrosoftFabricCopyJob | MicrosoftFabricLanded;
	'copyJobs.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'copyJobs.updateExecuteSchedule':
		| MicrosoftFabricCopyJobExecuteSchedule
		| MicrosoftFabricLanded;
	'cosmosDbDatabases.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricCosmosDBDatabase
		| MicrosoftFabricLanded;
	'cosmosDbDatabases.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'cosmosDbDatabases.get': MicrosoftFabricCosmosDBDatabase;
	'cosmosDbDatabases.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricCosmosDBDatabaseDefinitionResponse
		| MicrosoftFabricLanded;
	'cosmosDbDatabases.list': MicrosoftFabricCosmosDBDatabases;
	'cosmosDbDatabases.update':
		| MicrosoftFabricCosmosDBDatabase
		| MicrosoftFabricLanded;
	'cosmosDbDatabases.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'customStreamConnectors.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricCustomStreamConnector
		| MicrosoftFabricLanded;
	'customStreamConnectors.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'customStreamConnectors.get': MicrosoftFabricCustomStreamConnector;
	'customStreamConnectors.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricCustomStreamConnectorDefinitionResponse
		| MicrosoftFabricLanded;
	'customStreamConnectors.list': MicrosoftFabricCustomStreamConnectors;
	'customStreamConnectors.update':
		| MicrosoftFabricCustomStreamConnector
		| MicrosoftFabricLanded;
	'customStreamConnectors.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dashboards.list': MicrosoftFabricDashboards;
	'dataAccessRoles.createOrUpdate':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
				/** The `ETag` the matching `If-Match` input takes. */
				etag?: string;
		  }
		| MicrosoftFabricLanded;
	'dataAccessRoles.createOrUpdateSingle':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
				/** The `ETag` the matching `If-Match` input takes. */
				etag?: string;
		  }
		| MicrosoftFabricLanded;
	'dataAccessRoles.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataAccessRoles.get': MicrosoftFabricDataAccessRoleBase & { etag?: string };
	'dataAccessRoles.list': MicrosoftFabricDataAccessRoles & { etag?: string };
	'dataAccessRoles.listPrincipalAccess': MicrosoftFabricDataAccessRolePrincipalAccess & {
		etag?: string;
	};
	'dataAgents.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDataAgent
		| MicrosoftFabricLanded;
	'dataAgents.createStagingDatasource':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDataAgentDatasourceResponseVariants
		| MicrosoftFabricLanded;
	'dataAgents.createStagingDatasourceFewshot':
		| MicrosoftFabricDataAgentFewshot
		| MicrosoftFabricLanded;
	'dataAgents.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataAgents.deleteAllStagingDatasourceFewshots':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataAgents.deleteStagingDatasource':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataAgents.deleteStagingDatasourceElement':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataAgents.deleteStagingDatasourceFewshot':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataAgents.deleteStagingDatasourceTopic':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataAgents.downloadFeedbackAttachments': FileOutput;
	'dataAgents.downloadPublishedDatasourceTopic': FileOutput;
	'dataAgents.downloadStagingDatasourceTopic': FileOutput;
	'dataAgents.formatStagingDatasourceTopic':
		| MicrosoftFabricAccepted
		| FileOutput
		| MicrosoftFabricLanded;
	'dataAgents.get': MicrosoftFabricDataAgent;
	'dataAgents.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDataAgentDefinitionResponse
		| MicrosoftFabricLanded;
	'dataAgents.getFeedback': MicrosoftFabricFeedback;
	'dataAgents.getPublishedDatasource': MicrosoftFabricDataAgentDatasourceResponseVariants;
	'dataAgents.getPublishedDatasourceFewshot': MicrosoftFabricDataAgentFewshot;
	'dataAgents.getPublishedSettings': MicrosoftFabricDataAgentSettingsResponse;
	'dataAgents.getStagingDatasource': MicrosoftFabricDataAgentDatasourceResponseVariants;
	'dataAgents.getStagingDatasourceFewshot': MicrosoftFabricDataAgentFewshot;
	'dataAgents.getStagingSettings': MicrosoftFabricDataAgentSettingsResponse;
	'dataAgents.list': MicrosoftFabricDataAgents;
	'dataAgents.listPublishedDatasourceElements': MicrosoftFabricDataSourceElements;
	'dataAgents.listPublishedDatasourceFewshots': MicrosoftFabricDataAgentFewshots;
	'dataAgents.listPublishedDatasourceTopics': MicrosoftFabricDataAgentTopics;
	'dataAgents.listPublishedDatasources': MicrosoftFabricDataAgentDatasources;
	'dataAgents.listStagingDatasourceElements': MicrosoftFabricDataSourceElements;
	'dataAgents.listStagingDatasourceFewshots': MicrosoftFabricDataAgentFewshots;
	'dataAgents.listStagingDatasourceTopics': MicrosoftFabricDataAgentTopics;
	'dataAgents.listStagingDatasources': MicrosoftFabricDataAgentDatasources;
	'dataAgents.publish':
		| MicrosoftFabricPublishDataAgentResponse
		| MicrosoftFabricLanded;
	'dataAgents.resetStaging':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataAgents.searchFeedback':
		| MicrosoftFabricFeedbackPage
		| MicrosoftFabricLanded;
	'dataAgents.update': MicrosoftFabricDataAgent | MicrosoftFabricLanded;
	'dataAgents.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataAgents.updateStagingDatasource':
		| MicrosoftFabricDataAgentDatasourceResponseVariants
		| MicrosoftFabricLanded;
	'dataAgents.updateStagingDatasourceElement':
		| MicrosoftFabricDataSourceElement
		| MicrosoftFabricLanded;
	'dataAgents.updateStagingDatasourceFewshot':
		| MicrosoftFabricDataAgentFewshot
		| MicrosoftFabricLanded;
	'dataAgents.updateStagingSettings':
		| MicrosoftFabricDataAgentSettingsResponse
		| MicrosoftFabricLanded;
	'dataAgents.uploadStagingDatasourceTopic':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
				/** The `ETag` the matching `If-Match` input takes. */
				etag?: string;
		  }
		| MicrosoftFabricLanded;
	'dataBuildToolJobs.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDataBuildToolJob
		| MicrosoftFabricLanded;
	'dataBuildToolJobs.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataBuildToolJobs.get': MicrosoftFabricDataBuildToolJob;
	'dataBuildToolJobs.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDataBuildToolJobDefinitionResponse
		| MicrosoftFabricLanded;
	'dataBuildToolJobs.list': MicrosoftFabricDataBuildToolJobs;
	'dataBuildToolJobs.runOnDemandExecute':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataBuildToolJobs.schedule':
		| MicrosoftFabricDataBuildToolJobExecuteSchedule
		| MicrosoftFabricLanded;
	'dataBuildToolJobs.update':
		| MicrosoftFabricDataBuildToolJob
		| MicrosoftFabricLanded;
	'dataBuildToolJobs.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataPipelines.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDataPipeline
		| MicrosoftFabricLanded;
	'dataPipelines.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataPipelines.deleteExecuteSchedule':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataPipelines.get': MicrosoftFabricDataPipeline;
	'dataPipelines.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDataPipelineDefinitionResponse
		| MicrosoftFabricLanded;
	'dataPipelines.getExecuteJobInstance': MicrosoftFabricDataPipelineExecuteJobInstance;
	'dataPipelines.getExecuteSchedule': MicrosoftFabricDataPipelineExecuteSchedule;
	'dataPipelines.list': MicrosoftFabricDataPipelines;
	'dataPipelines.listExecuteJobInstances': MicrosoftFabricDataPipelineExecuteJobInstances;
	'dataPipelines.listExecuteSchedules': MicrosoftFabricDataPipelineExecuteSchedules;
	'dataPipelines.runOnDemandExecute':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataPipelines.scheduleExecute':
		| MicrosoftFabricDataPipelineExecuteSchedule
		| MicrosoftFabricLanded;
	'dataPipelines.update': MicrosoftFabricDataPipeline | MicrosoftFabricLanded;
	'dataPipelines.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataPipelines.updateExecuteSchedule':
		| MicrosoftFabricDataPipelineExecuteSchedule
		| MicrosoftFabricLanded;
	'dataflows.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDataflow
		| MicrosoftFabricLanded;
	'dataflows.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataflows.discoverParameters': MicrosoftFabricDataflowParameters;
	'dataflows.executeQuery':
		| MicrosoftFabricAccepted
		| FileOutput
		| MicrosoftFabricLanded;
	'dataflows.get': MicrosoftFabricDataflow;
	'dataflows.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDataflowDefinitionResponse
		| MicrosoftFabricLanded;
	'dataflows.list': MicrosoftFabricDataflows;
	'dataflows.listUpgradeReadiness': MicrosoftFabricDataflowUpgradeReadinessList;
	'dataflows.runOnDemandApplyChanges':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataflows.runOnDemandExecute':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataflows.scheduleApplyChanges':
		| MicrosoftFabricDataflowSchedule
		| MicrosoftFabricLanded;
	'dataflows.scheduleExecute':
		| MicrosoftFabricDataflowSchedule
		| MicrosoftFabricLanded;
	'dataflows.update': MicrosoftFabricDataflow | MicrosoftFabricLanded;
	'dataflows.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'dataflows.upgrade':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDataflowUpgradeResult
		| MicrosoftFabricLanded;
	'datamarts.list': MicrosoftFabricDatamarts;
	'deploymentPipelines.addRoleAssignment':
		| MicrosoftFabricDeploymentPipelineRoleAssignment
		| MicrosoftFabricLanded;
	'deploymentPipelines.assignWorkspaceToStage':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'deploymentPipelines.create':
		| MicrosoftFabricDeploymentPipelineExtendedInfo
		| MicrosoftFabricLanded;
	'deploymentPipelines.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'deploymentPipelines.deleteRoleAssignment':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'deploymentPipelines.deployStageContent':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDeploymentPipelineOperationExtendedInfo
		| MicrosoftFabricLanded;
	'deploymentPipelines.get': MicrosoftFabricDeploymentPipelineExtendedInfo;
	'deploymentPipelines.getOperation': MicrosoftFabricDeploymentPipelineOperationExtendedInfo;
	'deploymentPipelines.getStage': MicrosoftFabricDeploymentPipelineStage;
	'deploymentPipelines.list': MicrosoftFabricDeploymentPipelines;
	'deploymentPipelines.listOperations': MicrosoftFabricDeploymentPipelineOperations;
	'deploymentPipelines.listRoleAssignments': MicrosoftFabricDeploymentPipelineRoleAssignments;
	'deploymentPipelines.listStageItems': MicrosoftFabricDeploymentPipelineStageItems;
	'deploymentPipelines.listStages': MicrosoftFabricDeploymentPipelineStages;
	'deploymentPipelines.unassignWorkspaceFromStage':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'deploymentPipelines.update':
		| MicrosoftFabricDeploymentPipelineExtendedInfo
		| MicrosoftFabricLanded;
	'deploymentPipelines.updateStage':
		| MicrosoftFabricDeploymentPipelineStage
		| MicrosoftFabricLanded;
	'deploymentPlans.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDeploymentPlan
		| MicrosoftFabricLanded;
	'deploymentPlans.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'deploymentPlans.get': MicrosoftFabricDeploymentPlan;
	'deploymentPlans.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDeploymentPlanDefinitionResponse
		| MicrosoftFabricLanded;
	'deploymentPlans.list': MicrosoftFabricDeploymentPlans;
	'deploymentPlans.update':
		| MicrosoftFabricDeploymentPlan
		| MicrosoftFabricLanded;
	'deploymentPlans.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'digitalTwinBuilderFlows.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDigitalTwinBuilderFlow
		| MicrosoftFabricLanded;
	'digitalTwinBuilderFlows.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'digitalTwinBuilderFlows.get': MicrosoftFabricDigitalTwinBuilderFlow;
	'digitalTwinBuilderFlows.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDigitalTwinBuilderFlowDefinitionResponse
		| MicrosoftFabricLanded;
	'digitalTwinBuilderFlows.list': MicrosoftFabricDigitalTwinBuilderFlows;
	'digitalTwinBuilderFlows.update':
		| MicrosoftFabricDigitalTwinBuilderFlow
		| MicrosoftFabricLanded;
	'digitalTwinBuilderFlows.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'digitalTwinBuilders.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDigitalTwinBuilder
		| MicrosoftFabricLanded;
	'digitalTwinBuilders.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'digitalTwinBuilders.get': MicrosoftFabricDigitalTwinBuilder;
	'digitalTwinBuilders.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricDigitalTwinBuilderDefinitionResponse
		| MicrosoftFabricLanded;
	'digitalTwinBuilders.list': MicrosoftFabricDigitalTwinBuilders;
	'digitalTwinBuilders.update':
		| MicrosoftFabricDigitalTwinBuilder
		| MicrosoftFabricLanded;
	'digitalTwinBuilders.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'domains.get': MicrosoftFabricPlatformDomain;
	'domains.list': MicrosoftFabricDomains;
	'environments.cancelPublish':
		| MicrosoftFabricEnvironmentProperties
		| MicrosoftFabricLanded;
	'environments.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricEnvironment
		| MicrosoftFabricLanded;
	'environments.createCustomLivePoolSchedule':
		| MicrosoftFabricEnvironmentCustomLivePoolSchedule
		| MicrosoftFabricLanded;
	'environments.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'environments.deleteCustomLivePoolSchedule':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'environments.deleteStagingCustomLibrary':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'environments.exportPublishedExternalLibraries': {
		/** The call was accepted; it answered with no body. */
		success: true;
	};
	'environments.exportStagingExternalLibraries': {
		/** The call was accepted; it answered with no body. */
		success: true;
	};
	'environments.get': MicrosoftFabricEnvironment;
	'environments.getCustomLivePoolSchedule': MicrosoftFabricEnvironmentCustomLivePoolSchedule;
	'environments.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricEnvironmentDefinitionResponse
		| MicrosoftFabricLanded;
	'environments.getPoolActivation': MicrosoftFabricPoolActivationDetails;
	'environments.getPublishedSparkCompute': MicrosoftFabricEnvironmentSparkCompute;
	'environments.getStagingPublishLog': FileOutput;
	'environments.getStagingSparkCompute': MicrosoftFabricEnvironmentSparkCompute;
	'environments.importStagingExternalLibraries':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'environments.list': MicrosoftFabricEnvironments;
	'environments.listCustomLivePoolSchedules': MicrosoftFabricEnvironmentCustomLivePoolSchedules;
	'environments.listPoolActivations': MicrosoftFabricPoolActivations;
	'environments.listPublishedLibraries': MicrosoftFabricLibraries;
	'environments.listStagingLibraries': MicrosoftFabricLibraries;
	'environments.publish':
		| MicrosoftFabricAccepted
		| MicrosoftFabricEnvironmentProperties
		| MicrosoftFabricLanded;
	'environments.removeStagingExternalLibrary':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'environments.runOnDemandCustomLivePool':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'environments.update': MicrosoftFabricEnvironment | MicrosoftFabricLanded;
	'environments.updateCustomLivePoolSchedule':
		| MicrosoftFabricEnvironmentCustomLivePoolSchedule
		| MicrosoftFabricLanded;
	'environments.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'environments.updateStagingSparkCompute':
		| MicrosoftFabricEnvironmentSparkCompute
		| MicrosoftFabricLanded;
	'environments.uploadStagingCustomLibrary':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventSchemaSets.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricEventSchemaSet
		| MicrosoftFabricLanded;
	'eventSchemaSets.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventSchemaSets.get': MicrosoftFabricEventSchemaSet;
	'eventSchemaSets.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricEventSchemaSetDefinitionResponse
		| MicrosoftFabricLanded;
	'eventSchemaSets.list': MicrosoftFabricEventSchemaSets;
	'eventSchemaSets.update':
		| MicrosoftFabricEventSchemaSet
		| MicrosoftFabricLanded;
	'eventSchemaSets.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventhouses.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricEventhouse
		| MicrosoftFabricLanded;
	'eventhouses.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventhouses.get': MicrosoftFabricEventhouse;
	'eventhouses.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricEventhouseDefinitionResponse
		| MicrosoftFabricLanded;
	'eventhouses.list': MicrosoftFabricEventhouses;
	'eventhouses.update': MicrosoftFabricEventhouse | MicrosoftFabricLanded;
	'eventhouses.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventstreams.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricEventstream
		| MicrosoftFabricLanded;
	'eventstreams.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventstreams.get': MicrosoftFabricEventstream;
	'eventstreams.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricEventstreamDefinitionResponse
		| MicrosoftFabricLanded;
	'eventstreams.getTopology': MicrosoftFabricEventstreamTopologyResponse;
	'eventstreams.getTopologyDestination': MicrosoftFabricDestinationResponseVariants;
	'eventstreams.getTopologyDestinationConnection': MicrosoftFabricEndpointConnectionVariants;
	'eventstreams.getTopologySource': MicrosoftFabricSourceResponseVariants;
	'eventstreams.getTopologySourceConnection': MicrosoftFabricEndpointConnectionVariants;
	'eventstreams.list': MicrosoftFabricEventstreams;
	'eventstreams.pauseTopology':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventstreams.pauseTopologyDestination':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventstreams.pauseTopologySource':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventstreams.resumeTopology':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventstreams.resumeTopologyDestination':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventstreams.resumeTopologySource':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'eventstreams.update': MicrosoftFabricEventstream | MicrosoftFabricLanded;
	'eventstreams.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'externalDataShareInvitations.accept':
		| MicrosoftFabricAcceptExternalDataShareInvitationResponse
		| MicrosoftFabricLanded;
	'externalDataShareInvitations.get': MicrosoftFabricExternalDataShareInvitationDetails;
	'externalDataShares.create':
		| MicrosoftFabricExternalDataShare
		| MicrosoftFabricLanded;
	'externalDataShares.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'externalDataShares.get': MicrosoftFabricExternalDataShare;
	'externalDataShares.list': MicrosoftFabricExternalDataShares;
	'externalDataShares.revoke':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'folders.create': MicrosoftFabricFolder | MicrosoftFabricLanded;
	'folders.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'folders.get': MicrosoftFabricFolder;
	'folders.list': MicrosoftFabricFolders;
	'folders.move': MicrosoftFabricFolder | MicrosoftFabricLanded;
	'folders.update': MicrosoftFabricFolder | MicrosoftFabricLanded;
	'gateways.addRoleAssignment':
		| MicrosoftFabricGatewayRoleAssignment
		| MicrosoftFabricLanded;
	'gateways.checkMemberStatus':
		| MicrosoftFabricAccepted
		| MicrosoftFabricGatewayStatusResponse
		| MicrosoftFabricLanded;
	'gateways.checkStatus':
		| MicrosoftFabricAccepted
		| MicrosoftFabricGatewayStatusResponse
		| MicrosoftFabricLanded;
	'gateways.create': MicrosoftFabricGatewayVariants | MicrosoftFabricLanded;
	'gateways.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'gateways.deleteMember':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'gateways.deleteRoleAssignment':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'gateways.get': MicrosoftFabricGatewayVariants;
	'gateways.getRoleAssignment': MicrosoftFabricGatewayRoleAssignment;
	'gateways.list': MicrosoftFabricListGatewaysResponse;
	'gateways.listMembers': MicrosoftFabricListGatewayMembersResponse;
	'gateways.listRoleAssignments': MicrosoftFabricGatewayRoleAssignments;
	'gateways.restart':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'gateways.shutdown':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'gateways.update': MicrosoftFabricGatewayVariants | MicrosoftFabricLanded;
	'gateways.updateMember':
		| MicrosoftFabricOnPremisesGatewayMember
		| MicrosoftFabricLanded;
	'gateways.updateRoleAssignment':
		| MicrosoftFabricGatewayRoleAssignment
		| MicrosoftFabricLanded;
	'git.commit':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'git.connect':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'git.createWorkspaceRelation':
		| MicrosoftFabricWorkspaceRelation
		| MicrosoftFabricLanded;
	'git.deleteWorkspaceRelation':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'git.disconnect':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'git.getConnection': MicrosoftFabricGitConnection;
	'git.getConnectionSettings': MicrosoftFabricGitConnectionSettings;
	'git.getMyCredentials': MicrosoftFabricGitCredentialsConfigurationResponseVariants;
	'git.getStatus': MicrosoftFabricAccepted | MicrosoftFabricGitStatusResponse;
	'git.initializeConnection':
		| MicrosoftFabricAccepted
		| MicrosoftFabricInitializeGitConnectionResponse
		| MicrosoftFabricLanded;
	'git.listWorkspaceRelations': MicrosoftFabricWorkspaceRelations;
	'git.updateConnectionSettings':
		| MicrosoftFabricGitConnectionSettings
		| MicrosoftFabricLanded;
	'git.updateFromRemote':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'git.updateMyCredentials':
		| MicrosoftFabricGitCredentialsConfigurationResponseVariants
		| MicrosoftFabricLanded;
	'graphModels.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricGraphModel
		| MicrosoftFabricLanded;
	'graphModels.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'graphModels.executeQuery':
		| FileOutput
		| MicrosoftFabricJsonValue
		| MicrosoftFabricLanded;
	'graphModels.get': MicrosoftFabricGraphModel;
	'graphModels.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricGraphModelDefinitionResponse
		| MicrosoftFabricLanded;
	'graphModels.getQueryableGraphType': MicrosoftFabricGraphType;
	'graphModels.list': MicrosoftFabricGraphModels;
	'graphModels.runOnDemandRefreshGraph':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'graphModels.update': MicrosoftFabricGraphModel | MicrosoftFabricLanded;
	'graphModels.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'graphQLApis.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricGraphQLApi
		| MicrosoftFabricLanded;
	'graphQLApis.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'graphQLApis.get': MicrosoftFabricGraphQLApi;
	'graphQLApis.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricGraphQLApiDefinitionResponse
		| MicrosoftFabricLanded;
	'graphQLApis.list': MicrosoftFabricGraphQLApis;
	'graphQLApis.update': MicrosoftFabricGraphQLApi | MicrosoftFabricLanded;
	'graphQLApis.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'graphQuerySets.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricGraphQuerySet
		| MicrosoftFabricLanded;
	'graphQuerySets.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'graphQuerySets.get': MicrosoftFabricGraphQuerySet;
	'graphQuerySets.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricGraphQuerySetDefinitionResponse
		| MicrosoftFabricLanded;
	'graphQuerySets.list': MicrosoftFabricGraphQuerySets;
	'graphQuerySets.update': MicrosoftFabricGraphQuerySet | MicrosoftFabricLanded;
	'graphQuerySets.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'items.assignIdentity':
		| MicrosoftFabricAccepted
		| MicrosoftFabricUpdateItemIdentityResponse
		| MicrosoftFabricLanded;
	'items.bulkExportDefinitions':
		| MicrosoftFabricAccepted
		| MicrosoftFabricBulkExportItemDefinitionsResponse
		| MicrosoftFabricLanded;
	'items.bulkImportDefinitions':
		| MicrosoftFabricAccepted
		| MicrosoftFabricBulkImportItemDefinitionsResponse
		| MicrosoftFabricLanded;
	'items.bulkMove': MicrosoftFabricMovedItems | MicrosoftFabricLanded;
	'items.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricCommonItem
		| MicrosoftFabricLanded;
	'items.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'items.get': MicrosoftFabricCommonItem;
	'items.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricItemDefinitionResponse
		| MicrosoftFabricLanded;
	'items.getDownstreamRelations': MicrosoftFabricRelationsResponse;
	'items.getUpstreamRelations': MicrosoftFabricRelationsResponse;
	'items.list': MicrosoftFabricPlatformItems;
	'items.listConnections': MicrosoftFabricItemConnections;
	'items.move': MicrosoftFabricMovedItems | MicrosoftFabricLanded;
	'items.update': MicrosoftFabricCommonItem | MicrosoftFabricLanded;
	'items.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'items.updateLogicalId':
		| MicrosoftFabricLogicalIdResponse
		| MicrosoftFabricLanded;
	'jobs.cancelInstance':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'jobs.createSchedule': MicrosoftFabricItemSchedule | MicrosoftFabricLanded;
	'jobs.deleteSchedule':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'jobs.getInstance': MicrosoftFabricItemJobInstance;
	'jobs.getSchedule': MicrosoftFabricItemSchedule;
	'jobs.listInstances': MicrosoftFabricItemJobInstances;
	'jobs.listSchedules': MicrosoftFabricItemSchedules;
	'jobs.run':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'jobs.updateSchedule': MicrosoftFabricItemSchedule | MicrosoftFabricLanded;
	'kqlDashboards.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricKQLDashboard
		| MicrosoftFabricLanded;
	'kqlDashboards.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'kqlDashboards.get': MicrosoftFabricKQLDashboard;
	'kqlDashboards.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricKQLDashboardDefinitionResponse
		| MicrosoftFabricLanded;
	'kqlDashboards.list': MicrosoftFabricKQLDashboards;
	'kqlDashboards.update': MicrosoftFabricKQLDashboard | MicrosoftFabricLanded;
	'kqlDashboards.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'kqlDatabases.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricKQLDatabase
		| MicrosoftFabricLanded;
	'kqlDatabases.createShortcut':
		| MicrosoftFabricAccepted
		| MicrosoftFabricTableShortcut
		| MicrosoftFabricLanded;
	'kqlDatabases.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'kqlDatabases.deleteShortcut':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'kqlDatabases.get': MicrosoftFabricKQLDatabase;
	'kqlDatabases.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricKQLDatabaseDefinitionResponse
		| MicrosoftFabricLanded;
	'kqlDatabases.getShortcut': MicrosoftFabricTableShortcut;
	'kqlDatabases.list': MicrosoftFabricKQLDatabases;
	'kqlDatabases.listShortcuts': MicrosoftFabricTableShortcuts;
	'kqlDatabases.update': MicrosoftFabricKQLDatabase | MicrosoftFabricLanded;
	'kqlDatabases.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'kqlQuerysets.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricKQLQueryset
		| MicrosoftFabricLanded;
	'kqlQuerysets.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'kqlQuerysets.get': MicrosoftFabricKQLQueryset;
	'kqlQuerysets.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricKQLQuerysetDefinitionResponse
		| MicrosoftFabricLanded;
	'kqlQuerysets.list': MicrosoftFabricKQLQuerysets;
	'kqlQuerysets.update': MicrosoftFabricKQLQueryset | MicrosoftFabricLanded;
	'kqlQuerysets.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'lakehouses.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricLakehouse
		| MicrosoftFabricLanded;
	'lakehouses.createMlvExecutionDefinition':
		| MicrosoftFabricMaterializedLakeViewExecutionDefinition
		| MicrosoftFabricLanded;
	'lakehouses.createRefreshMaterializedLakeViewsSchedule':
		| MicrosoftFabricLakehouseRefreshMaterializedLakeViewsSchedule
		| MicrosoftFabricLanded;
	'lakehouses.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'lakehouses.deleteMlvExecutionDefinition':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'lakehouses.deleteRefreshMaterializedLakeViewsSchedule':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'lakehouses.get': MicrosoftFabricLakehouse;
	'lakehouses.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricLakehouseDefinitionResponse
		| MicrosoftFabricLanded;
	'lakehouses.getLivySession': MicrosoftFabricLivySession;
	'lakehouses.getMlvExecutionDefinition': MicrosoftFabricMaterializedLakeViewExecutionDefinition;
	'lakehouses.list': MicrosoftFabricLakehouses;
	'lakehouses.listLivySessions': MicrosoftFabricLivySessions;
	'lakehouses.listMlvExecutionDefinitions': MicrosoftFabricMaterializedLakeViewExecutionDefinitions;
	'lakehouses.listSemanticViews': MicrosoftFabricSemanticViews;
	'lakehouses.listTables': MicrosoftFabricTables;
	'lakehouses.loadSchemaTable':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'lakehouses.loadTable':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'lakehouses.publishSemanticViews':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPublishSemanticViewResponse
		| MicrosoftFabricLanded;
	'lakehouses.runOnDemandRefreshMaterializedLakeViews':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'lakehouses.runOnDemandTableMaintenance':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'lakehouses.update': MicrosoftFabricLakehouse | MicrosoftFabricLanded;
	'lakehouses.updateDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricLakehouse
		| MicrosoftFabricLanded;
	'lakehouses.updateMlvExecutionDefinition':
		| MicrosoftFabricMaterializedLakeViewExecutionDefinition
		| MicrosoftFabricLanded;
	'lakehouses.updateRefreshMaterializedLakeViewsSchedule':
		| MicrosoftFabricLakehouseRefreshMaterializedLakeViewsSchedule
		| MicrosoftFabricLanded;
	'managedPrivateEndpoints.create':
		| MicrosoftFabricManagedPrivateEndpoint
		| MicrosoftFabricLanded;
	'managedPrivateEndpoints.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'managedPrivateEndpoints.get': MicrosoftFabricManagedPrivateEndpoint;
	'managedPrivateEndpoints.list': MicrosoftFabricManagedPrivateEndpoints;
	'maps.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMap
		| MicrosoftFabricLanded;
	'maps.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'maps.get': MicrosoftFabricMap;
	'maps.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMapDefinitionResponse
		| MicrosoftFabricLanded;
	'maps.list': MicrosoftFabricMaps;
	'maps.update': MicrosoftFabricMap | MicrosoftFabricLanded;
	'maps.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'microsoftIq.amIInScope':
		| MicrosoftFabricAmIInScopeResponse
		| MicrosoftFabricLanded;
	'microsoftIq.retrieve':
		| MicrosoftFabricRetrieveResponse
		| MicrosoftFabricLanded;
	'mirroredAzureDatabricksCatalogs.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMirroredAzureDatabricksCatalog
		| MicrosoftFabricLanded;
	'mirroredAzureDatabricksCatalogs.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mirroredAzureDatabricksCatalogs.discoverCatalogs': MicrosoftFabricDatabricksCatalogs;
	'mirroredAzureDatabricksCatalogs.discoverSchemas': MicrosoftFabricDatabricksSchemas;
	'mirroredAzureDatabricksCatalogs.discoverTables': MicrosoftFabricDatabricksTables;
	'mirroredAzureDatabricksCatalogs.get': MicrosoftFabricMirroredAzureDatabricksCatalog;
	'mirroredAzureDatabricksCatalogs.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMirroredAzureDatabricksCatalogDefinitionResponse
		| MicrosoftFabricLanded;
	'mirroredAzureDatabricksCatalogs.list': MicrosoftFabricMirroredAzureDatabricksCatalogs;
	'mirroredAzureDatabricksCatalogs.refreshCatalogMetadata':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mirroredAzureDatabricksCatalogs.update':
		| MicrosoftFabricMirroredAzureDatabricksCatalog
		| MicrosoftFabricLanded;
	'mirroredAzureDatabricksCatalogs.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mirroredCatalogs.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMirroredCatalog
		| MicrosoftFabricLanded;
	'mirroredCatalogs.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mirroredCatalogs.get': MicrosoftFabricMirroredCatalog;
	'mirroredCatalogs.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMirroredCatalogDefinitionResponse
		| MicrosoftFabricLanded;
	'mirroredCatalogs.getMirroringStatus': MicrosoftFabricMirroringStatusResponse;
	'mirroredCatalogs.list': MicrosoftFabricMirroredCatalogs;
	'mirroredCatalogs.listScopes': MicrosoftFabricScopesResponse;
	'mirroredCatalogs.listTables': MicrosoftFabricTablesResponse;
	'mirroredCatalogs.listTablesMirroringStatus': MicrosoftFabricTablesMirroringStatusResponse;
	'mirroredCatalogs.refreshCatalogMetadata':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mirroredCatalogs.update':
		| MicrosoftFabricMirroredCatalog
		| MicrosoftFabricLanded;
	'mirroredCatalogs.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mirroredDatabases.create':
		| MicrosoftFabricMirroredDatabase
		| MicrosoftFabricLanded;
	'mirroredDatabases.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mirroredDatabases.get': MicrosoftFabricMirroredDatabase;
	'mirroredDatabases.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMirroredDatabaseDefinitionResponse
		| MicrosoftFabricLanded;
	'mirroredDatabases.getMirroringStatus':
		| MicrosoftFabricMirroredDatabaseMirroringStatusResponse
		| MicrosoftFabricLanded;
	'mirroredDatabases.getTablesMirroringStatus':
		| MicrosoftFabricMirroredDatabaseTablesMirroringStatusResponse
		| MicrosoftFabricLanded;
	'mirroredDatabases.list': MicrosoftFabricMirroredDatabases;
	'mirroredDatabases.startMirroring':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mirroredDatabases.stopMirroring':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mirroredDatabases.update':
		| MicrosoftFabricMirroredDatabase
		| MicrosoftFabricLanded;
	'mirroredDatabases.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mirroredWarehouses.list': MicrosoftFabricMirroredWarehouses;
	'mlExperiments.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMLExperiment
		| MicrosoftFabricLanded;
	'mlExperiments.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mlExperiments.get': MicrosoftFabricMLExperiment;
	'mlExperiments.list': MicrosoftFabricMLExperiments;
	'mlExperiments.update': MicrosoftFabricMLExperiment | MicrosoftFabricLanded;
	'mlModels.activateEndpointVersion':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mlModels.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMLModel
		| MicrosoftFabricLanded;
	'mlModels.deactivateAllEndpointVersions':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mlModels.deactivateEndpointVersion':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mlModels.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mlModels.get': MicrosoftFabricMLModel;
	'mlModels.getEndpoint': MicrosoftFabricMLModelEndpoint;
	'mlModels.getEndpointVersion': MicrosoftFabricMLModelEndpointVersionInfo;
	'mlModels.list': MicrosoftFabricMLModels;
	'mlModels.listEndpointVersions': MicrosoftFabricMLModelEndpointVersions;
	'mlModels.scoreEndpoint':
		| MicrosoftFabricAccepted
		| MicrosoftFabricScoreDataResponse
		| MicrosoftFabricLanded;
	'mlModels.scoreEndpointVersion':
		| MicrosoftFabricAccepted
		| MicrosoftFabricScoreDataResponse
		| MicrosoftFabricLanded;
	'mlModels.update': MicrosoftFabricMLModel | MicrosoftFabricLanded;
	'mlModels.updateEndpoint':
		| MicrosoftFabricMLModelEndpoint
		| MicrosoftFabricLanded;
	'mlModels.updateEndpointVersion':
		| MicrosoftFabricMLModelEndpointVersionInfo
		| MicrosoftFabricLanded;
	'monitoring.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMonitoring
		| MicrosoftFabricLanded;
	'monitoring.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'monitoring.disableDataCollection':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'monitoring.enableDataCollection':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'monitoring.get': MicrosoftFabricMonitoring;
	'monitoring.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMonitoringDefinitionResponse
		| MicrosoftFabricLanded;
	'monitoring.listItems': MicrosoftFabricMonitoringItems;
	'monitoring.update': MicrosoftFabricMonitoring | MicrosoftFabricLanded;
	'monitoring.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mountedDataFactories.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMountedDataFactory
		| MicrosoftFabricLanded;
	'mountedDataFactories.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'mountedDataFactories.get': MicrosoftFabricMountedDataFactory;
	'mountedDataFactories.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMountedDataFactoryDefinitionResponse
		| MicrosoftFabricLanded;
	'mountedDataFactories.list': MicrosoftFabricMountedDataFactories;
	'mountedDataFactories.update':
		| MicrosoftFabricMountedDataFactory
		| MicrosoftFabricLanded;
	'mountedDataFactories.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'notebooks.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricNotebook
		| MicrosoftFabricLanded;
	'notebooks.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'notebooks.get': MicrosoftFabricNotebook;
	'notebooks.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricNotebookDefinitionResponse
		| MicrosoftFabricLanded;
	'notebooks.getJobInstance': MicrosoftFabricNotebookJobInstance;
	'notebooks.getLivySession': MicrosoftFabricLivySession;
	'notebooks.list': MicrosoftFabricNotebooks;
	'notebooks.listLivySessions': MicrosoftFabricLivySessions;
	'notebooks.runOnDemand':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'notebooks.update': MicrosoftFabricNotebook | MicrosoftFabricLanded;
	'notebooks.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'oneLakeLifecyclePolicy.export':
		| MicrosoftFabricOneLakeWorkspaceLifecyclePolicyResponse
		| MicrosoftFabricLanded;
	'oneLakeLifecyclePolicy.import':
		| MicrosoftFabricOneLakeWorkspaceLifecyclePolicyResponse
		| MicrosoftFabricLanded;
	'oneLakeSettings.get': MicrosoftFabricGetOneLakeSettingsResponse;
	'oneLakeSettings.modifyAccessTimeTracking':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'oneLakeSettings.modifyDefaultTier':
		| MicrosoftFabricModifyOneLakeWorkspaceDefaultTierResponse
		| MicrosoftFabricLanded;
	'oneLakeSettings.modifyDiagnostics':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'oneLakeSettings.modifyFileSoftDelete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'oneLakeSettings.modifyImmutabilityPolicy':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'ontologies.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricOntology
		| MicrosoftFabricLanded;
	'ontologies.createVersion':
		| MicrosoftFabricAccepted
		| MicrosoftFabricItemVersion
		| MicrosoftFabricLanded;
	'ontologies.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'ontologies.deleteVersion':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'ontologies.get': MicrosoftFabricOntology;
	'ontologies.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricOntologyDefinitionResponse
		| MicrosoftFabricLanded;
	'ontologies.getVersion': MicrosoftFabricItemVersion;
	'ontologies.list': MicrosoftFabricOntologies;
	'ontologies.listVersions': MicrosoftFabricItemVersions;
	'ontologies.restoreVersion':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'ontologies.update': MicrosoftFabricOntology | MicrosoftFabricLanded;
	'ontologies.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'ontologies.updateVersion':
		| MicrosoftFabricItemVersion
		| MicrosoftFabricLanded;
	'operations.getResult': FileOutput | MicrosoftFabricJsonValue;
	'operations.getState': MicrosoftFabricOperationState;
	'operationsAgents.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricOperationsAgent
		| MicrosoftFabricLanded;
	'operationsAgents.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'operationsAgents.get': MicrosoftFabricOperationsAgent;
	'operationsAgents.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricOperationsAgentDefinitionResponse
		| MicrosoftFabricLanded;
	'operationsAgents.list': MicrosoftFabricOperationsAgents;
	'operationsAgents.update':
		| MicrosoftFabricOperationsAgent
		| MicrosoftFabricLanded;
	'operationsAgents.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'orgAppAudiences.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricOrgAppAudience
		| MicrosoftFabricLanded;
	'orgAppAudiences.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'orgAppAudiences.get': MicrosoftFabricOrgAppAudience;
	'orgAppAudiences.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricOrgAppAudienceDefinitionResponse
		| MicrosoftFabricLanded;
	'orgAppAudiences.list': MicrosoftFabricOrgAppAudiences;
	'orgAppAudiences.update':
		| MicrosoftFabricOrgAppAudience
		| MicrosoftFabricLanded;
	'orgAppAudiences.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'orgApps.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricOrgApp
		| MicrosoftFabricLanded;
	'orgApps.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'orgApps.get': MicrosoftFabricOrgApp;
	'orgApps.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricOrgAppDefinitionResponse
		| MicrosoftFabricLanded;
	'orgApps.list': MicrosoftFabricOrgApps;
	'orgApps.update': MicrosoftFabricOrgApp | MicrosoftFabricLanded;
	'orgApps.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'paginatedReports.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPaginatedReport
		| MicrosoftFabricLanded;
	'paginatedReports.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'paginatedReports.get': MicrosoftFabricPaginatedReport;
	'paginatedReports.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPaginatedReportDefinitionResponse
		| MicrosoftFabricLanded;
	'paginatedReports.list': MicrosoftFabricPaginatedReports;
	'paginatedReports.update':
		| MicrosoftFabricPaginatedReport
		| MicrosoftFabricLanded;
	'paginatedReports.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'plans.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPlan
		| MicrosoftFabricLanded;
	'plans.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'plans.get': MicrosoftFabricPlan;
	'plans.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPlanDefinitionResponse
		| MicrosoftFabricLanded;
	'plans.list': MicrosoftFabricPlans;
	'plans.update': MicrosoftFabricPlan | MicrosoftFabricLanded;
	'plans.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'playbooks.addSectionRoleAssignment':
		| MicrosoftFabricSectionRoleAssignment
		| MicrosoftFabricLanded;
	'playbooks.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPlaybook
		| MicrosoftFabricLanded;
	'playbooks.createOrUpdateContext':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'playbooks.createOrUpdateGroup':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'playbooks.createOrUpdateSection':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'playbooks.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'playbooks.deleteContext':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'playbooks.deleteGroup':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'playbooks.deleteSection':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'playbooks.deleteSectionRoleAssignment':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'playbooks.get': MicrosoftFabricPlaybook;
	'playbooks.getContext': MicrosoftFabricContext;
	'playbooks.getContextContent': FileOutput;
	'playbooks.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPlaybookDefinitionResponse
		| MicrosoftFabricLanded;
	'playbooks.getGroup': MicrosoftFabricGetSectionResourceResponse;
	'playbooks.getSection': MicrosoftFabricGetSectionResourceResponse;
	'playbooks.getUserPreference': MicrosoftFabricUserPreference;
	'playbooks.list': MicrosoftFabricPlaybooks;
	'playbooks.listGroups': MicrosoftFabricGetContextRootResponse;
	'playbooks.listSectionRoleAssignments': MicrosoftFabricSectionRoleAssignmentList;
	'playbooks.update': MicrosoftFabricPlaybook | MicrosoftFabricLanded;
	'playbooks.updateContext': MicrosoftFabricContext | MicrosoftFabricLanded;
	'playbooks.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'playbooks.updateSectionRoleAssignment':
		| MicrosoftFabricSectionRoleAssignment
		| MicrosoftFabricLanded;
	'playbooks.updateUserPreference':
		| MicrosoftFabricUserPreference
		| MicrosoftFabricLanded;
	'policySets.activate':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'policySets.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPolicySet
		| MicrosoftFabricLanded;
	'policySets.createPolicyRule':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPolicyRule
		| MicrosoftFabricLanded;
	'policySets.deactivate':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'policySets.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'policySets.deletePolicyRule':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'policySets.get': MicrosoftFabricPolicySet;
	'policySets.getActiveForCapacity': MicrosoftFabricActivePolicySetResponse;
	'policySets.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPolicySetDefinitionResponse
		| MicrosoftFabricLanded;
	'policySets.getPolicyRule': MicrosoftFabricPolicyRule;
	'policySets.list': MicrosoftFabricPolicySets;
	'policySets.listPolicyRules': MicrosoftFabricPolicyRules;
	'policySets.replacePolicyRulesByPolicy':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPolicyRules
		| MicrosoftFabricLanded;
	'policySets.update': MicrosoftFabricPolicySet | MicrosoftFabricLanded;
	'policySets.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'policySets.updatePolicyRule':
		| MicrosoftFabricPolicyRule
		| MicrosoftFabricLanded;
	'postgreSqlDatabases.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPostgreSQLDatabase
		| MicrosoftFabricLanded;
	'postgreSqlDatabases.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'postgreSqlDatabases.get': MicrosoftFabricPostgreSQLDatabase;
	'postgreSqlDatabases.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPostgreSQLDatabaseDefinitionResponse
		| MicrosoftFabricLanded;
	'postgreSqlDatabases.list': MicrosoftFabricPostgreSQLDatabases;
	'postgreSqlDatabases.update':
		| MicrosoftFabricPostgreSQLDatabase
		| MicrosoftFabricLanded;
	'postgreSqlDatabases.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'realTimeIntelligence.nlToKql':
		| MicrosoftFabricNlToKqlResponse
		| MicrosoftFabricLanded;
	'recoverableItems.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'recoverableItems.list': MicrosoftFabricRecoverableItems;
	'recoverableItems.recover':
		| MicrosoftFabricAccepted
		| MicrosoftFabricPlatformItems
		| MicrosoftFabricLanded;
	'reflexes.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricReflex
		| MicrosoftFabricLanded;
	'reflexes.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'reflexes.get': MicrosoftFabricReflex;
	'reflexes.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricReflexDefinitionResponse
		| MicrosoftFabricLanded;
	'reflexes.list': MicrosoftFabricReflexes;
	'reflexes.queryActivations':
		| MicrosoftFabricQueryActivationsResponse
		| MicrosoftFabricLanded;
	'reflexes.update': MicrosoftFabricReflex | MicrosoftFabricLanded;
	'reflexes.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'reports.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricReport
		| MicrosoftFabricLanded;
	'reports.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'reports.get': MicrosoftFabricReport;
	'reports.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricReportDefinitionResponse
		| MicrosoftFabricLanded;
	'reports.list': MicrosoftFabricReports;
	'reports.update': MicrosoftFabricReport | MicrosoftFabricLanded;
	'reports.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'semanticModels.bindConnection':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'semanticModels.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricSemanticModel
		| MicrosoftFabricLanded;
	'semanticModels.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'semanticModels.get': MicrosoftFabricSemanticModel;
	'semanticModels.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricSemanticModelDefinitionResponse
		| MicrosoftFabricLanded;
	'semanticModels.list': MicrosoftFabricSemanticModels;
	'semanticModels.update': MicrosoftFabricSemanticModel | MicrosoftFabricLanded;
	'semanticModels.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'shareSubscriptions.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricShareSubscription
		| MicrosoftFabricLanded;
	'shareSubscriptions.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'shareSubscriptions.get': MicrosoftFabricShareSubscription;
	'shareSubscriptions.list': MicrosoftFabricShareSubscriptions;
	'shareSubscriptions.listAssets': MicrosoftFabricProvisionedShareAssets;
	'shareSubscriptions.listSharePolicies': MicrosoftFabricProvisionedSharePolicies;
	'shareSubscriptions.synchronize':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'shareSubscriptions.update':
		| MicrosoftFabricShareSubscription
		| MicrosoftFabricLanded;
	'shares.bulkAddAssets':
		| MicrosoftFabricAccepted
		| MicrosoftFabricShareAssets
		| MicrosoftFabricLanded;
	'shares.bulkAddPolicies':
		| MicrosoftFabricAccepted
		| MicrosoftFabricSharePolicies
		| MicrosoftFabricLanded;
	'shares.bulkAddRecipients':
		| MicrosoftFabricAccepted
		| MicrosoftFabricShareRecipients
		| MicrosoftFabricLanded;
	'shares.bulkRemoveAssets':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'shares.bulkRemovePolicies':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'shares.bulkRemoveRecipients':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'shares.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricShare
		| MicrosoftFabricLanded;
	'shares.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'shares.get': MicrosoftFabricShare;
	'shares.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricShareDefinitionResponse
		| MicrosoftFabricLanded;
	'shares.initialize':
		| MicrosoftFabricAccepted
		| MicrosoftFabricShare
		| MicrosoftFabricLanded;
	'shares.list': MicrosoftFabricShares;
	'shares.listAssets': MicrosoftFabricShareAssets;
	'shares.listPolicies': MicrosoftFabricSharePolicies;
	'shares.listRecipients': MicrosoftFabricShareRecipients;
	'shares.preview': MicrosoftFabricSharePreview;
	'shares.update': MicrosoftFabricShare | MicrosoftFabricLanded;
	'shares.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'shares.updatePolicies':
		| MicrosoftFabricAccepted
		| MicrosoftFabricSharePolicyVariants
		| MicrosoftFabricLanded;
	'shortcuts.create': MicrosoftFabricShortcut | MicrosoftFabricLanded;
	'shortcuts.createMany':
		| MicrosoftFabricAccepted
		| MicrosoftFabricBulkCreateShortcutResponse
		| MicrosoftFabricLanded;
	'shortcuts.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'shortcuts.get': MicrosoftFabricShortcut;
	'shortcuts.list': MicrosoftFabricShortcuts;
	'shortcuts.resetCache':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'snowflakeDatabases.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricSnowflakeDatabase
		| MicrosoftFabricLanded;
	'snowflakeDatabases.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'snowflakeDatabases.get': MicrosoftFabricSnowflakeDatabase;
	'snowflakeDatabases.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricSnowflakeDatabaseDefinitionResponse
		| MicrosoftFabricLanded;
	'snowflakeDatabases.list': MicrosoftFabricSnowflakeDatabases;
	'snowflakeDatabases.update':
		| MicrosoftFabricSnowflakeDatabase
		| MicrosoftFabricLanded;
	'snowflakeDatabases.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'spark.createCapacityCustomPool':
		| MicrosoftFabricCustomPool
		| MicrosoftFabricLanded;
	'spark.createWorkspaceCustomPool':
		| MicrosoftFabricCustomPool
		| MicrosoftFabricLanded;
	'spark.deleteCapacityCustomPool':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'spark.deleteWorkspaceCustomPool':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'spark.getCapacityCustomPool': MicrosoftFabricCustomPool;
	'spark.getCapacitySettings': MicrosoftFabricCapacitySparkSettings;
	'spark.getWorkspaceCustomPool': MicrosoftFabricCustomPool;
	'spark.getWorkspaceSettings': MicrosoftFabricWorkspaceSparkSettings;
	'spark.listCapacityCustomPools': MicrosoftFabricCustomPools;
	'spark.listLivySessions': MicrosoftFabricLivySessions;
	'spark.listWorkspaceCustomPools': MicrosoftFabricCustomPools;
	'spark.updateCapacityCustomPool':
		| MicrosoftFabricCustomPool
		| MicrosoftFabricLanded;
	'spark.updateCapacitySettings':
		| MicrosoftFabricCapacitySparkSettings
		| MicrosoftFabricLanded;
	'spark.updateWorkspaceCustomPool':
		| MicrosoftFabricCustomPool
		| MicrosoftFabricLanded;
	'spark.updateWorkspaceSettings':
		| MicrosoftFabricWorkspaceSparkSettings
		| MicrosoftFabricLanded;
	'sparkJobDefinitions.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricSparkJobDefinition
		| MicrosoftFabricLanded;
	'sparkJobDefinitions.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'sparkJobDefinitions.get': MicrosoftFabricSparkJobDefinition;
	'sparkJobDefinitions.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricSparkJobDefinitionDefinitionResponse
		| MicrosoftFabricLanded;
	'sparkJobDefinitions.getLivySession': MicrosoftFabricLivySession;
	'sparkJobDefinitions.list': MicrosoftFabricSparkJobDefinitions;
	'sparkJobDefinitions.listLivySessions': MicrosoftFabricLivySessions;
	'sparkJobDefinitions.runOnDemand':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'sparkJobDefinitions.update':
		| MicrosoftFabricSparkJobDefinition
		| MicrosoftFabricLanded;
	'sparkJobDefinitions.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'sqlDatabases.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricSQLDatabase
		| MicrosoftFabricLanded;
	'sqlDatabases.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'sqlDatabases.get': MicrosoftFabricSQLDatabase;
	'sqlDatabases.getComputeSettings': MicrosoftFabricSQLDatabaseComputeSettings;
	'sqlDatabases.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricSQLDatabaseDefinitionResponse
		| MicrosoftFabricLanded;
	'sqlDatabases.getSqlAuditSettings': MicrosoftFabricSqlDatabaseAuditSettings;
	'sqlDatabases.list': MicrosoftFabricSQLDatabases;
	'sqlDatabases.listRestorableDeletedDatabases': MicrosoftFabricRestorableDeletedSQLDatabases;
	'sqlDatabases.resizeCompute':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'sqlDatabases.revalidateCmk':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'sqlDatabases.startMirroring':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'sqlDatabases.stopMirroring':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'sqlDatabases.update': MicrosoftFabricSQLDatabase | MicrosoftFabricLanded;
	'sqlDatabases.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'sqlDatabases.updateSqlAuditSettings':
		| MicrosoftFabricSqlDatabaseAuditSettings
		| MicrosoftFabricLanded;
	'sqlEndpoints.getConnectionString': MicrosoftFabricConnectionStringResponse;
	'sqlEndpoints.getMetadataSyncMigrationStatus': MicrosoftFabricMetadataSyncMigrationStatus;
	'sqlEndpoints.getSqlAuditSettings': MicrosoftFabricSqlAuditSettings;
	'sqlEndpoints.list': MicrosoftFabricSQLEndpoints;
	'sqlEndpoints.preflightMetadataSyncUpgrade':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMetadataSyncMigrationPreflightResult
		| MicrosoftFabricLanded;
	'sqlEndpoints.refreshMetadata':
		| MicrosoftFabricAccepted
		| MicrosoftFabricTableSyncStatuses
		| MicrosoftFabricLanded;
	'sqlEndpoints.setAuditActionsAndGroups':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'sqlEndpoints.updateSqlAuditSettings':
		| MicrosoftFabricSqlAuditSettings
		| MicrosoftFabricLanded;
	'sqlEndpoints.upgradeMetadataSync':
		| MicrosoftFabricAccepted
		| MicrosoftFabricMetadataSyncMigrationResult
		| MicrosoftFabricLanded;
	'surgeProtection.createActorAutoDetectionRule':
		| MicrosoftFabricActorAutoDetectionRule
		| MicrosoftFabricLanded;
	'surgeProtection.createBlockedActor':
		| MicrosoftFabricBlockedActor
		| MicrosoftFabricLanded;
	'surgeProtection.createMissionCriticalActor':
		| MicrosoftFabricMissionCriticalActor
		| MicrosoftFabricLanded;
	'surgeProtection.deleteActorAutoDetectionRule':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'surgeProtection.deleteBlockedActor':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'surgeProtection.deleteMissionCriticalActor':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'surgeProtection.get': MicrosoftFabricCapacitySurgeProtection;
	'surgeProtection.getActorAutoDetectionRule': MicrosoftFabricActorAutoDetectionRule;
	'surgeProtection.getBlockedActor': MicrosoftFabricBlockedActor;
	'surgeProtection.getMissionCriticalActor': MicrosoftFabricMissionCriticalActor;
	'surgeProtection.listActorAutoDetectionRules': MicrosoftFabricListActorAutoDetectionRulesResponse;
	'surgeProtection.listBlockedActors': MicrosoftFabricBlockedActors;
	'surgeProtection.listMissionCriticalActors': MicrosoftFabricMissionCriticalActors;
	'surgeProtection.update':
		| MicrosoftFabricCapacitySurgeProtection
		| MicrosoftFabricLanded;
	'surgeProtection.updateActorAutoDetectionRule':
		| MicrosoftFabricActorAutoDetectionRule
		| MicrosoftFabricLanded;
	'surgeProtection.updateBlockedActor':
		| MicrosoftFabricBlockedActor
		| MicrosoftFabricLanded;
	'tags.apply':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'tags.list': MicrosoftFabricTags;
	'tags.unapply':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'userDataFunctions.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricUserDataFunction
		| MicrosoftFabricLanded;
	'userDataFunctions.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'userDataFunctions.get': MicrosoftFabricUserDataFunction;
	'userDataFunctions.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricUserDataFunctionDefinitionResponse
		| MicrosoftFabricLanded;
	'userDataFunctions.list': MicrosoftFabricUserDataFunctions;
	'userDataFunctions.update':
		| MicrosoftFabricUserDataFunction
		| MicrosoftFabricLanded;
	'userDataFunctions.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'variableLibraries.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricVariableLibrary
		| MicrosoftFabricLanded;
	'variableLibraries.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'variableLibraries.get': MicrosoftFabricVariableLibrary;
	'variableLibraries.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricVariableLibraryDefinitionResponse
		| MicrosoftFabricLanded;
	'variableLibraries.list': MicrosoftFabricVariableLibraries;
	'variableLibraries.update':
		| MicrosoftFabricVariableLibrary
		| MicrosoftFabricLanded;
	'variableLibraries.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'warehouseSnapshots.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricWarehouseSnapshot
		| MicrosoftFabricLanded;
	'warehouseSnapshots.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'warehouseSnapshots.get': MicrosoftFabricWarehouseSnapshot;
	'warehouseSnapshots.list': MicrosoftFabricWarehouseSnapshots;
	'warehouseSnapshots.update':
		| MicrosoftFabricWarehouseSnapshot
		| MicrosoftFabricLanded;
	'warehouses.create':
		| MicrosoftFabricAccepted
		| MicrosoftFabricWarehouse
		| MicrosoftFabricLanded;
	'warehouses.createRestorePoint':
		| MicrosoftFabricAccepted
		| MicrosoftFabricRestorePoint
		| MicrosoftFabricLanded;
	'warehouses.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'warehouses.deleteRestorePoint':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'warehouses.get': MicrosoftFabricWarehouse;
	'warehouses.getConnectionString': MicrosoftFabricWarehouseConnectionStringResponse;
	'warehouses.getDefinition':
		| MicrosoftFabricAccepted
		| MicrosoftFabricWarehouseDefinitionResponse
		| MicrosoftFabricLanded;
	'warehouses.getRestorePoint': MicrosoftFabricRestorePoint;
	'warehouses.getSqlAuditSettings': MicrosoftFabricSqlAuditSettings;
	'warehouses.getSqlPoolsConfiguration': MicrosoftFabricSQLPoolsConfigurationResponse;
	'warehouses.list': MicrosoftFabricWarehouses;
	'warehouses.listRestorePoints': MicrosoftFabricRestorePoints;
	'warehouses.restoreToRestorePoint':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'warehouses.setAuditActionsAndGroups':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'warehouses.update': MicrosoftFabricWarehouse | MicrosoftFabricLanded;
	'warehouses.updateDefinition':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'warehouses.updateRestorePoint':
		| MicrosoftFabricRestorePoint
		| MicrosoftFabricLanded;
	'warehouses.updateSqlAuditSettings':
		| MicrosoftFabricSqlAuditSettings
		| MicrosoftFabricLanded;
	'warehouses.updateSqlPoolsConfiguration':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.addRoleAssignment':
		| MicrosoftFabricWorkspaceRoleAssignment
		| MicrosoftFabricLanded;
	'workspaces.applyTags':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.assignCapacity':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.assignDomain':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.assignEncryption':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.create': MicrosoftFabricPlatformWorkspace | MicrosoftFabricLanded;
	'workspaces.delete':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.deleteRoleAssignment':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.deprovisionIdentity':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.get': MicrosoftFabricWorkspaceInfo;
	'workspaces.getEncryption': MicrosoftFabricWorkspaceEncryptionDetail;
	'workspaces.getFirewallRules': MicrosoftFabricInboundFirewallConfiguration & {
		etag?: string;
	};
	'workspaces.getGitOutboundPolicy': MicrosoftFabricNetworkRules & {
		etag?: string;
	};
	'workspaces.getInboundAzureResourceRules': MicrosoftFabricWorkspaceInboundAzureResourceRules;
	'workspaces.getInboundExternalDataSharesPolicy': MicrosoftFabricWorkspaceInboundExternalDataSharesPolicy & {
		etag?: string;
	};
	'workspaces.getNetworkCommunicationPolicy': MicrosoftFabricWorkspaceNetworkingCommunicationPolicy & {
		etag?: string;
	};
	'workspaces.getOutboundCloudConnectionRules': MicrosoftFabricWorkspaceOutboundConnections & {
		etag?: string;
	};
	'workspaces.getOutboundGatewayRules': MicrosoftFabricWorkspaceOutboundGateways & {
		etag?: string;
	};
	'workspaces.getRoleAssignment': MicrosoftFabricWorkspaceRoleAssignment;
	'workspaces.list': MicrosoftFabricPlatformWorkspaces;
	'workspaces.listRoleAssignments': MicrosoftFabricWorkspaceRoleAssignments;
	'workspaces.provisionIdentity':
		| MicrosoftFabricAccepted
		| MicrosoftFabricWorkspaceIdentity
		| MicrosoftFabricLanded;
	'workspaces.resetEncryption':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.setFirewallRules':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
				/** The `ETag` the matching `If-Match` input takes. */
				etag?: string;
		  }
		| MicrosoftFabricLanded;
	'workspaces.setGitOutboundPolicy':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
				/** The `ETag` the matching `If-Match` input takes. */
				etag?: string;
		  }
		| MicrosoftFabricLanded;
	'workspaces.setInboundAzureResourceRules':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.setInboundExternalDataSharesPolicy':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
				/** The `ETag` the matching `If-Match` input takes. */
				etag?: string;
		  }
		| MicrosoftFabricLanded;
	'workspaces.setNetworkCommunicationPolicy':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
				/** The `ETag` the matching `If-Match` input takes. */
				etag?: string;
		  }
		| MicrosoftFabricLanded;
	'workspaces.setOutboundCloudConnectionRules':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
				/** The `ETag` the matching `If-Match` input takes. */
				etag?: string;
		  }
		| MicrosoftFabricLanded;
	'workspaces.setOutboundGatewayRules':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
				/** The `ETag` the matching `If-Match` input takes. */
				etag?: string;
		  }
		| MicrosoftFabricLanded;
	'workspaces.unapplyTags':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.unassignCapacity':
		| MicrosoftFabricAccepted
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.unassignDomain':
		| {
				/** The call was accepted; it answered with no body. */
				success: true;
		  }
		| MicrosoftFabricLanded;
	'workspaces.update': MicrosoftFabricPlatformWorkspace | MicrosoftFabricLanded;
	'workspaces.updateRoleAssignment':
		| MicrosoftFabricWorkspaceRoleAssignment
		| MicrosoftFabricLanded;
};
