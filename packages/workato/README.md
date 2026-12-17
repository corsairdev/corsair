# @corsair-dev/workato

Manage Workato recipes and connections, inspect jobs and administer workspace resources.

## Install

```bash
pnpm add @corsair-dev/workato
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accountProperties.listPropertiesByPrefix` | `workato.api.accountProperties.listPropertiesByPrefix` | `read` | List properties by prefix |
| `accountProperties.upsertProperty` | `workato.api.accountProperties.upsertProperty` | `write` | Upsert property |
| `agentStudio.assignAKnowledgeBaseToAGenie` | `workato.api.agentStudio.assignAKnowledgeBaseToAGenie` | `destructive` | Assign a knowledge base to a genie |
| `agentStudio.assignASkillToAGenie` | `workato.api.agentStudio.assignASkillToAGenie` | `destructive` | Assign a skill to a genie |
| `agentStudio.assignAUserGroupToAGenie` | `workato.api.agentStudio.assignAUserGroupToAGenie` | `destructive` | Assign a user group to a genie |
| `agentStudio.createAGenie` | `workato.api.agentStudio.createAGenie` | `write` | Create a genie |
| `agentStudio.createAKnowledgeBase` | `workato.api.agentStudio.createAKnowledgeBase` | `write` | Create a knowledge base |
| `agentStudio.createASkillFromAnExistingRecipe` | `workato.api.agentStudio.createASkillFromAnExistingRecipe` | `destructive` | Create a skill from an existing recipe |
| `agentStudio.createOrUpdateAPolicy` | `workato.api.agentStudio.createOrUpdateAPolicy` | `write` | Create or update a policy |
| `agentStudio.deleteAGenie` | `workato.api.agentStudio.deleteAGenie` | `destructive` | Delete a genie |
| `agentStudio.deleteAKnowledgeBase` | `workato.api.agentStudio.deleteAKnowledgeBase` | `destructive` | Delete a knowledge base |
| `agentStudio.getAConversation` | `workato.api.agentStudio.getAConversation` | `read` | Get a conversation |
| `agentStudio.getAGenieClient` | `workato.api.agentStudio.getAGenieClient` | `read` | Get a genie client |
| `agentStudio.getAGenieGuardrail` | `workato.api.agentStudio.getAGenieGuardrail` | `read` | Get a genie guardrail |
| `agentStudio.getAKnowledgeBaseByID` | `workato.api.agentStudio.getAKnowledgeBaseByID` | `read` | Get a knowledge base by ID |
| `agentStudio.getASkillByID` | `workato.api.agentStudio.getASkillByID` | `read` | Get a skill by ID |
| `agentStudio.getKnowledgeBaseDataSources` | `workato.api.agentStudio.getKnowledgeBaseDataSources` | `read` | Get knowledge base data sources |
| `agentStudio.getKnowledgeBaseRecipes` | `workato.api.agentStudio.getKnowledgeBaseRecipes` | `read` | Get knowledge base recipes |
| `agentStudio.listAvailablePIIEntityTypes` | `workato.api.agentStudio.listAvailablePIIEntityTypes` | `read` | List available PII entity types |
| `agentStudio.listChatInterfaceTriggers` | `workato.api.agentStudio.listChatInterfaceTriggers` | `read` | List chat interface triggers |
| `agentStudio.listConversationEvents` | `workato.api.agentStudio.listConversationEvents` | `read` | List conversation events |
| `agentStudio.listConversations` | `workato.api.agentStudio.listConversations` | `read` | List conversations |
| `agentStudio.listGenieClients` | `workato.api.agentStudio.listGenieClients` | `read` | List genie clients |
| `agentStudio.listGenies` | `workato.api.agentStudio.listGenies` | `read` | List genies |
| `agentStudio.listKnowledgeBases` | `workato.api.agentStudio.listKnowledgeBases` | `read` | List knowledge bases |
| `agentStudio.listSkills` | `workato.api.agentStudio.listSkills` | `read` | List skills |
| `agentStudio.removeAKnowledgeBaseFromAGenie` | `workato.api.agentStudio.removeAKnowledgeBaseFromAGenie` | `destructive` | Remove a knowledge base from a genie |
| `agentStudio.removeASkillFromAGenie` | `workato.api.agentStudio.removeASkillFromAGenie` | `destructive` | Remove a skill from a genie |
| `agentStudio.removeAUserGroupFromAGenie` | `workato.api.agentStudio.removeAUserGroupFromAGenie` | `destructive` | Remove a user group from a genie |
| `agentStudio.startAGenie` | `workato.api.agentStudio.startAGenie` | `destructive` | Start a genie |
| `agentStudio.stopAGenie` | `workato.api.agentStudio.stopAGenie` | `destructive` | Stop a genie |
| `apiClientApis.getADeveloperAPIClientByID` | `workato.api.apiClientApis.getADeveloperAPIClientByID` | `read` | Get a Developer API client by ID |
| `apiClientApis.listDeveloperAPIClients` | `workato.api.apiClientApis.listDeveloperAPIClients` | `read` | List Developer API clients |
| `apiConnectors.listConnectorMetadata` | `workato.api.apiConnectors.listConnectorMetadata` | `read` | List connector metadata |
| `apiPlatform.createAnAPICollection` | `workato.api.apiPlatform.createAnAPICollection` | `write` | Create an API collection |
| `apiPlatform.createAnAPIEndpoint` | `workato.api.apiPlatform.createAnAPIEndpoint` | `write` | Create an API endpoint |
| `apiPlatform.deleteACertificateBundle` | `workato.api.apiPlatform.deleteACertificateBundle` | `destructive` | Delete a certificate bundle |
| `apiPlatform.deleteAnAPICollection` | `workato.api.apiPlatform.deleteAnAPICollection` | `destructive` | Delete an API collection |
| `apiPlatform.getAPIClient` | `workato.api.apiPlatform.getAPIClient` | `read` | Get API client |
| `apiPlatform.getAPICollectionOpenAPISpecification` | `workato.api.apiPlatform.getAPICollectionOpenAPISpecification` | `read` | Get API collection OpenAPI specification |
| `apiPlatform.getAPIEndpointOpenAPISpecification` | `workato.api.apiPlatform.getAPIEndpointOpenAPISpecification` | `read` | Get API endpoint OpenAPI specification |
| `apiPlatform.listAccessProfiles` | `workato.api.apiPlatform.listAccessProfiles` | `read` | List access profiles |
| `apiPlatform.listAPIClients` | `workato.api.apiPlatform.listAPIClients` | `read` | List API clients |
| `apiPlatform.listAPIClientsV2` | `workato.api.apiPlatform.listAPIClientsV2` | `read` | List API clients (v2) |
| `apiPlatform.listAPICollections` | `workato.api.apiPlatform.listAPICollections` | `read` | List API collections |
| `apiPlatform.listAPIEndpoints` | `workato.api.apiPlatform.listAPIEndpoints` | `read` | List API endpoints |
| `apiPlatform.listAPIKeys` | `workato.api.apiPlatform.listAPIKeys` | `read` | List API keys |
| `apiPlatform.listAPIPortals` | `workato.api.apiPlatform.listAPIPortals` | `read` | List API portals |
| `apiPlatform.listCertificateBundles` | `workato.api.apiPlatform.listCertificateBundles` | `read` | List certificate bundles |
| `apiPlatform.updateAnAPICollection` | `workato.api.apiPlatform.updateAnAPICollection` | `write` | Update an API collection |
| `apiPlatform.updateAnAPIEndpoint` | `workato.api.apiPlatform.updateAnAPIEndpoint` | `write` | Update an API endpoint |
| `collaboratorGroups.createACollaboratorGroup` | `workato.api.collaboratorGroups.createACollaboratorGroup` | `write` | Create a collaborator group |
| `collaboratorGroups.getCollaboratorGroupDetails` | `workato.api.collaboratorGroups.getCollaboratorGroupDetails` | `read` | Get collaborator group details |
| `collaboratorGroups.listACollaboratorGroupSProjectGrants` | `workato.api.collaboratorGroups.listACollaboratorGroupSProjectGrants` | `read` | List a collaborator group's project grants |
| `collaboratorGroups.listCollaboratorGroupMembers` | `workato.api.collaboratorGroups.listCollaboratorGroupMembers` | `read` | List collaborator group members |
| `collaboratorGroups.listCollaboratorGroups` | `workato.api.collaboratorGroups.listCollaboratorGroups` | `read` | List collaborator groups |
| `collaboratorGroups.updateACollaboratorGroup` | `workato.api.collaboratorGroups.updateACollaboratorGroup` | `write` | Update a collaborator group |
| `connections.createAConnection` | `workato.api.connections.createAConnection` | `write` | Create a connection |
| `connections.deleteAConnection` | `workato.api.connections.deleteAConnection` | `destructive` | Delete a connection |
| `connections.disconnectAConnection` | `workato.api.connections.disconnectAConnection` | `destructive` | Disconnect a connection |
| `connections.getPicklistValues` | `workato.api.connections.getPicklistValues` | `read` | Get picklist values |
| `connections.listConnections` | `workato.api.connections.listConnections` | `read` | List connections |
| `connections.updateAConnection` | `workato.api.connections.updateAConnection` | `write` | Update a connection |
| `crossWorkspaceSharing.createAGrant` | `workato.api.crossWorkspaceSharing.createAGrant` | `destructive` | Create a grant |
| `crossWorkspaceSharing.getAnIncomingGrant` | `workato.api.crossWorkspaceSharing.getAnIncomingGrant` | `read` | Get an incoming grant |
| `crossWorkspaceSharing.getAnOutgoingGrant` | `workato.api.crossWorkspaceSharing.getAnOutgoingGrant` | `read` | Get an outgoing grant |
| `crossWorkspaceSharing.listIncomingGrants` | `workato.api.crossWorkspaceSharing.listIncomingGrants` | `read` | List incoming grants |
| `crossWorkspaceSharing.listOutgoingGrants` | `workato.api.crossWorkspaceSharing.listOutgoingGrants` | `read` | List outgoing grants |
| `crossWorkspaceSharing.listSourceEnvironments` | `workato.api.crossWorkspaceSharing.listSourceEnvironments` | `read` | List source environments |
| `crossWorkspaceSharing.listTargetEnvironments` | `workato.api.crossWorkspaceSharing.listTargetEnvironments` | `read` | List target environments |
| `dataPipelines.createADataPipeline` | `workato.api.dataPipelines.createADataPipeline` | `write` | Create a data pipeline |
| `dataPipelines.deleteADataPipeline` | `workato.api.dataPipelines.deleteADataPipeline` | `destructive` | Delete a data pipeline |
| `dataPipelines.getADataPipeline` | `workato.api.dataPipelines.getADataPipeline` | `read` | Get a data pipeline |
| `dataPipelines.getAPipelineRun` | `workato.api.dataPipelines.getAPipelineRun` | `read` | Get a pipeline run |
| `dataPipelines.listDataPipelines` | `workato.api.dataPipelines.listDataPipelines` | `read` | List data pipelines |
| `dataPipelines.listDestinationProviders` | `workato.api.dataPipelines.listDestinationProviders` | `read` | List destination providers |
| `dataPipelines.listPipelineObjects` | `workato.api.dataPipelines.listPipelineObjects` | `read` | List pipeline objects |
| `dataPipelines.listPipelineRuns` | `workato.api.dataPipelines.listPipelineRuns` | `read` | List pipeline runs |
| `dataPipelines.listSourceObjectFields` | `workato.api.dataPipelines.listSourceObjectFields` | `read` | List source object fields |
| `dataPipelines.listSourceObjects` | `workato.api.dataPipelines.listSourceObjects` | `read` | List source objects |
| `dataPipelines.listSourceProviders` | `workato.api.dataPipelines.listSourceProviders` | `read` | List source providers |
| `dataPipelines.reSyncObjects` | `workato.api.dataPipelines.reSyncObjects` | `destructive` | Re-sync objects |
| `dataPipelines.startADataPipeline` | `workato.api.dataPipelines.startADataPipeline` | `destructive` | Start a data pipeline |
| `dataPipelines.stopADataPipeline` | `workato.api.dataPipelines.stopADataPipeline` | `destructive` | Stop a data pipeline |
| `dataPipelines.updateADataPipeline` | `workato.api.dataPipelines.updateADataPipeline` | `write` | Update a data pipeline |
| `dataTables.createDataTable` | `workato.api.dataTables.createDataTable` | `write` | Create data table |
| `dataTables.deleteDataTable` | `workato.api.dataTables.deleteDataTable` | `destructive` | Delete data table |
| `dataTables.getDataTableByID` | `workato.api.dataTables.getDataTableByID` | `read` | Get data table by ID |
| `dataTables.listDataTables` | `workato.api.dataTables.listDataTables` | `read` | List data tables |
| `dataTables.truncateDataTable` | `workato.api.dataTables.truncateDataTable` | `destructive` | Truncate data table |
| `dataTables.updateDataTable` | `workato.api.dataTables.updateDataTable` | `write` | Update data table |
| `environmentManagement.createATag` | `workato.api.environmentManagement.createATag` | `write` | Create a tag |
| `environmentManagement.listTags` | `workato.api.environmentManagement.listTags` | `read` | List tags |
| `environmentManagement.updateATag` | `workato.api.environmentManagement.updateATag` | `write` | Update a tag |
| `environmentRoles.createAnEnvironmentRole` | `workato.api.environmentRoles.createAnEnvironmentRole` | `write` | Create an environment role |
| `environmentRoles.getEnvironmentRoleDetails` | `workato.api.environmentRoles.getEnvironmentRoleDetails` | `read` | Get environment role details |
| `environmentRoles.listEnvironmentRoles` | `workato.api.environmentRoles.listEnvironmentRoles` | `read` | List environment roles |
| `environmentRoles.updateAnEnvironmentRole` | `workato.api.environmentRoles.updateAnEnvironmentRole` | `write` | Update an environment role |
| `eventStreams.deleteATopic` | `workato.api.eventStreams.deleteATopic` | `destructive` | Delete a topic |
| `eventStreams.getTopicByID` | `workato.api.eventStreams.getTopicByID` | `read` | Get topic by ID |
| `eventStreams.listTopics` | `workato.api.eventStreams.listTopics` | `read` | List topics |
| `eventStreams.purgeATopic` | `workato.api.eventStreams.purgeATopic` | `destructive` | Purge a topic |
| `eventStreams.updateATopic` | `workato.api.eventStreams.updateATopic` | `write` | Update a topic |
| `folders.createAProjectOrFolder` | `workato.api.folders.createAProjectOrFolder` | `write` | Create a project or folder |
| `folders.deleteAFolder` | `workato.api.folders.deleteAFolder` | `destructive` | Delete a folder |
| `folders.deleteAProject` | `workato.api.folders.deleteAProject` | `destructive` | Delete a project |
| `folders.getAFolder` | `workato.api.folders.getAFolder` | `read` | Get a folder |
| `folders.listFolders` | `workato.api.folders.listFolders` | `read` | List folders |
| `folders.listProjects` | `workato.api.folders.listProjects` | `read` | List projects |
| `folders.updateAFolder` | `workato.api.folders.updateAFolder` | `write` | Update a folder |
| `insights.executeInsightsSQLQuery` | `workato.api.insights.executeInsightsSQLQuery` | `destructive` | Execute Insights SQL query |
| `insights.getInsightsTableColumns` | `workato.api.insights.getInsightsTableColumns` | `read` | Get Insights table columns |
| `insights.listInsightsSchemaTables` | `workato.api.insights.listInsightsSchemaTables` | `read` | List Insights schema tables |
| `jobs.cancelJobs` | `workato.api.jobs.cancelJobs` | `destructive` | Cancel jobs |
| `jobs.getAJob` | `workato.api.jobs.getAJob` | `read` | Get a job |
| `jobs.listJobsFromARecipe` | `workato.api.jobs.listJobsFromARecipe` | `read` | List jobs from a recipe |
| `jobs.repeatJobs` | `workato.api.jobs.repeatJobs` | `destructive` | Repeat jobs |
| `lookupTables.addARow` | `workato.api.lookupTables.addARow` | `write` | Add a row |
| `lookupTables.createANewLookupTable` | `workato.api.lookupTables.createANewLookupTable` | `write` | Create a new lookup table |
| `lookupTables.deleteARow` | `workato.api.lookupTables.deleteARow` | `destructive` | Delete a row |
| `lookupTables.getARow` | `workato.api.lookupTables.getARow` | `read` | Get a row |
| `lookupTables.listLookupTables` | `workato.api.lookupTables.listLookupTables` | `read` | List lookup tables |
| `lookupTables.listRows` | `workato.api.lookupTables.listRows` | `read` | List rows |
| `lookupTables.lookupARow` | `workato.api.lookupTables.lookupARow` | `read` | Lookup a row |
| `lookupTables.updateARow` | `workato.api.lookupTables.updateARow` | `write` | Update a row |
| `mcpServers.assignToolsToAnMCPServer` | `workato.api.mcpServers.assignToolsToAnMCPServer` | `destructive` | Assign tools to an MCP server |
| `mcpServers.assignUserGroupsToAnMCPServer` | `workato.api.mcpServers.assignUserGroupsToAnMCPServer` | `destructive` | Assign user groups to an MCP server |
| `mcpServers.createAnMCPAccessAssignment` | `workato.api.mcpServers.createAnMCPAccessAssignment` | `destructive` | Create an MCP access assignment |
| `mcpServers.createAnMCPServer` | `workato.api.mcpServers.createAnMCPServer` | `write` | Create an MCP server |
| `mcpServers.getAnMCPAccessAssignment` | `workato.api.mcpServers.getAnMCPAccessAssignment` | `read` | Get an MCP access assignment |
| `mcpServers.getMCPServerDetails` | `workato.api.mcpServers.getMCPServerDetails` | `read` | Get MCP server details |
| `mcpServers.getServerPolicyConfiguration` | `workato.api.mcpServers.getServerPolicyConfiguration` | `read` | Get server policy configuration |
| `mcpServers.listIdentityProviderUserGroups` | `workato.api.mcpServers.listIdentityProviderUserGroups` | `read` | List identity provider user groups |
| `mcpServers.listMCPAccessAssignments` | `workato.api.mcpServers.listMCPAccessAssignments` | `read` | List MCP access assignments |
| `mcpServers.listMCPServers` | `workato.api.mcpServers.listMCPServers` | `read` | List MCP servers |
| `mcpServers.listToolsForAnMCPServer` | `workato.api.mcpServers.listToolsForAnMCPServer` | `read` | List tools for an MCP server |
| `mcpServers.moveMCPServerToADifferentFolder` | `workato.api.mcpServers.moveMCPServerToADifferentFolder` | `write` | Move MCP server to a different folder |
| `mcpServers.removeUserGroupsFromAnMCPServer` | `workato.api.mcpServers.removeUserGroupsFromAnMCPServer` | `destructive` | Remove user groups from an MCP server |
| `mcpServers.updateAnMCPAccessAssignment` | `workato.api.mcpServers.updateAnMCPAccessAssignment` | `destructive` | Update an MCP access assignment |
| `mcpServers.updateAnMCPServer` | `workato.api.mcpServers.updateAnMCPServer` | `write` | Update an MCP server |
| `mcpServers.updateServerPolicyConfiguration` | `workato.api.mcpServers.updateServerPolicyConfiguration` | `write` | Update server policy configuration |
| `mcpServers.updateToolDescription` | `workato.api.mcpServers.updateToolDescription` | `write` | Update tool description |
| `onPrem.getOnPremAgentActivationCode` | `workato.api.onPrem.getOnPremAgentActivationCode` | `read` | Get on-prem agent activation code |
| `onPrem.getOnPremAgentDetails` | `workato.api.onPrem.getOnPremAgentDetails` | `read` | Get on-prem agent details |
| `onPrem.getOnPremAgentStatus` | `workato.api.onPrem.getOnPremAgentStatus` | `read` | Get on-prem agent status |
| `onPrem.getOnPremGroupDetails` | `workato.api.onPrem.getOnPremGroupDetails` | `read` | Get on-prem group details |
| `onPrem.getOnPremGroupStatus` | `workato.api.onPrem.getOnPremGroupStatus` | `read` | Get on-prem group status |
| `onPrem.listOnPremAgents` | `workato.api.onPrem.listOnPremAgents` | `read` | List on-prem agents |
| `onPrem.listOnPremGroups` | `workato.api.onPrem.listOnPremGroups` | `read` | List on-prem groups |
| `onPrem.searchForOnPremAgentByCommonName` | `workato.api.onPrem.searchForOnPremAgentByCommonName` | `read` | Search for on-prem agent by common name |
| `projectGrants.getAProjectGrant` | `workato.api.projectGrants.getAProjectGrant` | `read` | Get a project grant |
| `projectGrants.listProjectGrants` | `workato.api.projectGrants.listProjectGrants` | `read` | List project grants |
| `projectGrants.updateAProjectGrant` | `workato.api.projectGrants.updateAProjectGrant` | `destructive` | Update a project grant |
| `projectRoles.createAProjectRole` | `workato.api.projectRoles.createAProjectRole` | `write` | Create a project role |
| `projectRoles.getProjectRoleDetails` | `workato.api.projectRoles.getProjectRoleDetails` | `read` | Get project role details |
| `projectRoles.listProjectRoles` | `workato.api.projectRoles.listProjectRoles` | `read` | List project roles |
| `projectRoles.updateAProjectRole` | `workato.api.projectRoles.updateAProjectRole` | `write` | Update a project role |
| `projects.approveADeployment` | `workato.api.projects.approveADeployment` | `destructive` | Approve a deployment |
| `projects.assignReviewersToADeployment` | `workato.api.projects.assignReviewersToADeployment` | `destructive` | Assign reviewers to a deployment |
| `projects.buildAProject` | `workato.api.projects.buildAProject` | `write` | Build a project |
| `projects.deployAnApprovedDeployment` | `workato.api.projects.deployAnApprovedDeployment` | `destructive` | Deploy an approved deployment |
| `projects.deployAProject` | `workato.api.projects.deployAProject` | `destructive` | Deploy a project |
| `projects.deployAProjectBuild` | `workato.api.projects.deployAProjectBuild` | `destructive` | Deploy a project build |
| `projects.getADeployment` | `workato.api.projects.getADeployment` | `read` | Get a deployment |
| `projects.getAProjectBuild` | `workato.api.projects.getAProjectBuild` | `read` | Get a project build |
| `projects.listDeployments` | `workato.api.projects.listDeployments` | `read` | List deployments |
| `projects.listEligibleReviewersForADeployment` | `workato.api.projects.listEligibleReviewersForADeployment` | `read` | List eligible reviewers for a deployment |
| `projects.rejectADeployment` | `workato.api.projects.rejectADeployment` | `destructive` | Reject a deployment |
| `projects.reOpenADeploymentForReview` | `workato.api.projects.reOpenADeploymentForReview` | `destructive` | Re-open a deployment for review |
| `projects.submitADeploymentForReview` | `workato.api.projects.submitADeploymentForReview` | `destructive` | Submit a deployment for review |
| `projects.updateADeploymentReviewComment` | `workato.api.projects.updateADeploymentReviewComment` | `destructive` | Update a deployment review comment |
| `recipeLifecycleManagement.createAnExportManifest` | `workato.api.recipeLifecycleManagement.createAnExportManifest` | `destructive` | Create an export manifest |
| `recipeLifecycleManagement.deleteAnExportManifest` | `workato.api.recipeLifecycleManagement.deleteAnExportManifest` | `destructive` | Delete an export manifest |
| `recipeLifecycleManagement.exportAPackageBasedOnAManifest` | `workato.api.recipeLifecycleManagement.exportAPackageBasedOnAManifest` | `destructive` | Export a package based on a manifest |
| `recipeLifecycleManagement.getPackageByID` | `workato.api.recipeLifecycleManagement.getPackageByID` | `read` | Get package by ID |
| `recipeLifecycleManagement.updateAnExportManifest` | `workato.api.recipeLifecycleManagement.updateAnExportManifest` | `destructive` | Update an export manifest |
| `recipeLifecycleManagement.viewAnExportManifest` | `workato.api.recipeLifecycleManagement.viewAnExportManifest` | `read` | View an export manifest |
| `recipeLifecycleManagement.viewAssetsInAFolder` | `workato.api.recipeLifecycleManagement.viewAssetsInAFolder` | `read` | View assets in a folder |
| `recipes.activateAPollingTriggerForARecipe` | `workato.api.recipes.activateAPollingTriggerForARecipe` | `destructive` | Activate a polling trigger for a recipe |
| `recipes.copyARecipe` | `workato.api.recipes.copyARecipe` | `destructive` | Copy a recipe |
| `recipes.createARecipe` | `workato.api.recipes.createARecipe` | `destructive` | Create a recipe |
| `recipes.deleteARecipe` | `workato.api.recipes.deleteARecipe` | `destructive` | Delete a recipe |
| `recipes.forceAnOnDemandRunOfARecipe` | `workato.api.recipes.forceAnOnDemandRunOfARecipe` | `destructive` | Force an on-demand run of a recipe |
| `recipes.getASpecificRecipeVersion` | `workato.api.recipes.getASpecificRecipeVersion` | `read` | Get a specific recipe version |
| `recipes.getRecipeDetails` | `workato.api.recipes.getRecipeDetails` | `read` | Get recipe details |
| `recipes.getRecipeHealth` | `workato.api.recipes.getRecipeHealth` | `read` | Get recipe health |
| `recipes.getRecipeVersions` | `workato.api.recipes.getRecipeVersions` | `read` | Get recipe versions |
| `recipes.listRecipeJobCounts` | `workato.api.recipes.listRecipeJobCounts` | `read` | List recipe job counts |
| `recipes.listRecipesBelongingToAUser` | `workato.api.recipes.listRecipesBelongingToAUser` | `read` | List recipes belonging to a user |
| `recipes.resetRecipeTrigger` | `workato.api.recipes.resetRecipeTrigger` | `destructive` | Reset recipe trigger |
| `recipes.startAnalyzingRecipeHealth` | `workato.api.recipes.startAnalyzingRecipeHealth` | `destructive` | Start analyzing recipe health |
| `recipes.startARecipe` | `workato.api.recipes.startARecipe` | `destructive` | Start a recipe |
| `recipes.stopARecipe` | `workato.api.recipes.stopARecipe` | `destructive` | Stop a recipe |
| `recipes.updateAConnectionForARecipe` | `workato.api.recipes.updateAConnectionForARecipe` | `destructive` | Update a connection for a recipe |
| `recipes.updateARecipe` | `workato.api.recipes.updateARecipe` | `destructive` | Update a recipe |
| `recipes.updateARecipeVersionComment` | `workato.api.recipes.updateARecipeVersionComment` | `destructive` | Update a recipe version comment |
| `roleMigration.migrateACustomRole` | `workato.api.roleMigration.migrateACustomRole` | `destructive` | Migrate a custom role |
| `roleMigration.migrateSystemRoles` | `workato.api.roleMigration.migrateSystemRoles` | `destructive` | Migrate system roles |
| `roles.copyACustomRole` | `workato.api.roles.copyACustomRole` | `write` | Copy a custom role |
| `roles.updateACustomRole` | `workato.api.roles.updateACustomRole` | `write` | Update a custom role |
| `staticAssets.deleteAResource` | `workato.api.staticAssets.deleteAResource` | `destructive` | Delete a resource |
| `staticAssets.listResources` | `workato.api.staticAssets.listResources` | `read` | List resources |
| `tagAssignments.manageTagAssignments` | `workato.api.tagAssignments.manageTagAssignments` | `destructive` | Manage tag assignments |
| `team.getCollaboratorDetails` | `workato.api.team.getCollaboratorDetails` | `read` | Get collaborator details |
| `team.getCollaboratorPrivileges` | `workato.api.team.getCollaboratorPrivileges` | `read` | Get collaborator privileges |
| `team.getCollaboratorProjectPrivileges` | `workato.api.team.getCollaboratorProjectPrivileges` | `read` | Get collaborator project privileges |
| `team.getListOfCollaborators` | `workato.api.team.getListOfCollaborators` | `read` | Get list of collaborators |
| `team.listACollaboratorSProjectGrants` | `workato.api.team.listACollaboratorSProjectGrants` | `read` | List a collaborator's project grants |
| `testAutomation.getTheCurrentStateOfATestCaseRunRequest` | `workato.api.testAutomation.getTheCurrentStateOfATestCaseRunRequest` | `read` | Get the current state of a test case run request |
| `testAutomation.runTestCases` | `workato.api.testAutomation.runTestCases` | `destructive` | Run test cases |
| `users.getDetails` | `workato.api.users.getDetails` | `read` | Get details |
| `workatoIdentityIam.addUsersToGroup` | `workato.api.workatoIdentityIam.addUsersToGroup` | `write` | Add users to group |
| `workatoIdentityIam.addUserToGroup` | `workato.api.workatoIdentityIam.addUserToGroup` | `write` | Add user to group |
| `workatoIdentityIam.createAppLink` | `workato.api.workatoIdentityIam.createAppLink` | `write` | Create app link |
| `workatoIdentityIam.createUser` | `workato.api.workatoIdentityIam.createUser` | `destructive` | Create user |
| `workatoIdentityIam.createUserGroup` | `workato.api.workatoIdentityIam.createUserGroup` | `destructive` | Create user group |
| `workatoIdentityIam.deleteAppLink` | `workato.api.workatoIdentityIam.deleteAppLink` | `destructive` | Delete app link |
| `workatoIdentityIam.deleteAppLinks` | `workato.api.workatoIdentityIam.deleteAppLinks` | `destructive` | Delete app links |
| `workatoIdentityIam.deleteUser` | `workato.api.workatoIdentityIam.deleteUser` | `destructive` | Delete user |
| `workatoIdentityIam.deleteUserGroup` | `workato.api.workatoIdentityIam.deleteUserGroup` | `destructive` | Delete user group |
| `workatoIdentityIam.getUserByID` | `workato.api.workatoIdentityIam.getUserByID` | `read` | Get user by ID |
| `workatoIdentityIam.getUserGroupByID` | `workato.api.workatoIdentityIam.getUserGroupByID` | `read` | Get user group by ID |
| `workatoIdentityIam.listAppLinks` | `workato.api.workatoIdentityIam.listAppLinks` | `read` | List app links |
| `workatoIdentityIam.listGroupMembers` | `workato.api.workatoIdentityIam.listGroupMembers` | `read` | List group members |
| `workatoIdentityIam.listUserGroups` | `workato.api.workatoIdentityIam.listUserGroups` | `read` | List user groups |
| `workatoIdentityIam.listUsers` | `workato.api.workatoIdentityIam.listUsers` | `read` | List users |
| `workatoIdentityIam.removeUserFromGroup` | `workato.api.workatoIdentityIam.removeUserFromGroup` | `destructive` | Remove user from group |
| `workatoIdentityIam.removeUsersFromGroup` | `workato.api.workatoIdentityIam.removeUsersFromGroup` | `destructive` | Remove users from group |
| `workatoIdentityIam.updateUser` | `workato.api.workatoIdentityIam.updateUser` | `write` | Update user |
| `workatoIdentityIam.updateUserGroup` | `workato.api.workatoIdentityIam.updateUserGroup` | `write` | Update user group |
| `workspaceWebSearch.getTheWorkspaceWebSearchSetting` | `workato.api.workspaceWebSearch.getTheWorkspaceWebSearchSetting` | `read` | Get the workspace web search setting |
| `workspaceWebSearch.updateTheWorkspaceWebSearchSetting` | `workato.api.workspaceWebSearch.updateTheWorkspaceWebSearchSetting` | `write` | Update the workspace web search setting |
| `xchange.approveAPackageVersion` | `workato.api.xchange.approveAPackageVersion` | `destructive` | Approve a package version |
| `xchange.createADistributionBatch` | `workato.api.xchange.createADistributionBatch` | `destructive` | Create a distribution batch |
| `xchange.getADistributionBatchByID` | `workato.api.xchange.getADistributionBatchByID` | `read` | Get a distribution batch by ID |
| `xchange.getAPackageVersion` | `workato.api.xchange.getAPackageVersion` | `read` | Get a package version |
| `xchange.getAVersionZipDownloadURL` | `workato.api.xchange.getAVersionZipDownloadURL` | `read` | Get a version .zip download URL |
| `xchange.getVersionCreationStatus` | `workato.api.xchange.getVersionCreationStatus` | `read` | Get version creation status |
| `xchange.importANewPackageFromAZip` | `workato.api.xchange.importANewPackageFromAZip` | `destructive` | Import a new package from a .zip |
| `xchange.listAPackageSVersions` | `workato.api.xchange.listAPackageSVersions` | `read` | List a package's versions |
| `xchange.listDistributionBatches` | `workato.api.xchange.listDistributionBatches` | `read` | List distribution batches |
| `xchange.listPackageConsumers` | `workato.api.xchange.listPackageConsumers` | `read` | List package consumers |
| `xchange.listPackages` | `workato.api.xchange.listPackages` | `read` | List packages |
| `xchange.publishAVersion` | `workato.api.xchange.publishAVersion` | `destructive` | Publish a version |
| `xchange.retryFailedDistributions` | `workato.api.xchange.retryFailedDistributions` | `destructive` | Retry failed distributions |
| `xchange.unpublishAVersion` | `workato.api.xchange.unpublishAVersion` | `destructive` | Unpublish a version |
| `xchange.updateAVersionSMetadata` | `workato.api.xchange.updateAVersionSMetadata` | `write` | Update a version's metadata |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/workato

## License

Apache-2.0
