# @corsair-dev/teamcity

Manage TeamCity projects, build configurations, parameters, triggers, agents, investigations, users and groups. Queue, tag, pin or cancel builds.

Install with `pnpm add corsair @corsair-dev/teamcity zod`.

Use TeamCity 2026.1 or later. Create a personal access token under My Settings & Tools, Access Tokens. Supply the server root, including any context path.

```ts
import { createCorsair } from 'corsair/core';
import { teamcity } from '@corsair-dev/teamcity';

const app = createCorsair({
  plugins: [teamcity({
    key: process.env.TEAMCITY_API_KEY,
    baseUrl: process.env.TEAMCITY_BASE_URL,
  })],
});
const result = await app.teamcity.api.account.current({});
```

Use HTTPS or loopback HTTP. Start with `projects.list`. Pass a TeamCity locator such as `id:27` for one build. On collections that accept a locator, set `start:0,count:20` and advance start by count. Some resource types support different locator dimensions. The plugin returns nextHref where available. Queuing a build can run deployment steps.

[API reference](https://www.jetbrains.com/help/teamcity/rest/quick-start.html)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `account.current` | read | Identify the user behind the access token. |
| `agentPools.list` | read | Get all agent pools. |
| `agentPools.get` | read | Get the agent pool matching the locator. |
| `agentPools.agents` | read | Get the agent of the matching agent pool. |
| `agentPools.projects` | read | Get all projects of the matching agent pool. |
| `agentTypes.get` | read | Get agent type matching the locator. |
| `agents.list` | read | Get all known agents. |
| `agents.get` | read | Get agent matching the locator. |
| `agents.compatibleBuildTypes` | read | Get build types compatible with the matching agent. |
| `agents.pool` | read | Get the agent pool of the matching agent. |
| `buildQueue.list` | read | Get all queued builds. |
| `buildQueue.get` | read | Get a queued matching build. |
| `buildQueue.compatibleAgents` | read | Get compatible agents for a queued matching build. |
| `buildTypes.list` | read | Get all build configurations. |
| `buildTypes.get` | read | Get build configuration matching the locator. |
| `buildTypes.builds` | read | Get builds of the matching build configuration. |
| `buildTypes.investigations` | read | Get all investigations of the matching build configuration. |
| `buildTypes.templates` | read | Get all build templates of the matching build configuration. |
| `builds.list` | read | Get all builds. |
| `builds.get` | read | Get build matching the locator. |
| `changes.list` | read | Get all changes. |
| `changes.get` | read | Get change matching the locator. |
| `investigations.list` | read | Get all investigations. |
| `investigations.get` | read | Get investigation matching the locator. |
| `mutes.list` | read | Get all muted tests. |
| `mutes.get` | read | Get a muted test. |
| `problemOccurrences.list` | read | Get all build problem occurrences. |
| `problemOccurrences.get` | read | Get a matching build problem occurrence. |
| `problems.list` | read | Get all build problems. |
| `problems.get` | read | Get a matching build problem. |
| `projects.list` | read | Get all projects. |
| `projects.get` | read | Get project matching the locator. |
| `projects.parentProject` | read | Get the parent project of the matching project. |
| `projects.templates` | read | Get all templates of the matching project. |
| `roles.list` | read | Get all roles. |
| `roles.get` | read | Get a role with specified id. |
| `server.get` | read | Get the server info. |
| `server.nodes` | read | Get all TeamCity nodes. |
| `server.plugins` | read | Get all plugins. |
| `testOccurrences.list` | read | Get all test occurrences. |
| `testOccurrences.get` | read | Get a matching test occurrence. |
| `tests.list` | read | Get all tests. |
| `tests.get` | read | Get a matching test. |
| `userGroups.list` | read | Get all user groups. |
| `userGroups.get` | read | Get user group matching the locator. |
| `userGroups.roles` | read | Get all roles of the matching user group. |
| `users.list` | read | Get all users. |
| `users.get` | read | Get user matching the locator. |
| `users.groups` | read | Get all groups of the matching user. |
| `users.roles` | read | Get all user roles of the matching user. |
| `vcsRootInstances.list` | read | Get all VCS root instances. |
| `vcsRootInstances.get` | read | Get VCS root instance matching the locator. |
| `vcsRoots.list` | read | Get all VCS roots. |
| `vcsRoots.get` | read | Get root endpoints. |
| `vcsRoots.instances` | read | Get all VCS root instances of the matching VCS root. |
| `buildQueue.add` | destructive | Queue a build by build configuration ID. |
| `builds.cancel` | destructive | Cancel a build and optionally queue it again. |
| `server.getRootEndpointsOfRoot` | read | Get root endpoints. |
| `agentPools.createAgentPool` | destructive | Create a new agent pool. |
| `agentPools.deleteAgentPool` | destructive | Delete the agent pool matching the locator. |
| `agentPools.addAgentToAgentPool` | destructive | Assign the agent to the matching agent pool. |
| `agentPools.generateAutomaticAgentAuthorizationTokens` | destructive | Generates one-time tokens that can be used by agents to be automatically authorized in the specified agent pool upon registration. |
| `agentPools.addProjectToAgentPool` | destructive | Assign the project to the matching agent pool. |
| `agentPools.setAgentPoolProjects` | destructive | Update projects of the matching agent pool. |
| `agentPools.deleteAllProjectsFromAgentPool` | destructive | Unassign all projects from the matching agent pool. |
| `agentPools.deleteProjectFromAgentPool` | destructive | Unassign the project from the matching agent pool. |
| `agentPools.setAgentPoolField` | destructive | Update a field of the matching agent pool. |
| `agents.deleteAgent` | destructive | Delete an inactive agent. |
| `agents.getAuthorizedInfo` | read | Get the authorization info of the matching agent. |
| `agents.setAuthorizedInfo` | destructive | Update the authorization info of the matching agent. |
| `agents.getBuildConfigurationRunPolicy` | read | Get the build configuration run policy of the matching agent. |
| `agents.setBuildConfigurationRunPolicy` | destructive | Update build configuration run policy of agent matching locator. |
| `agents.getEnabledInfo` | read | Check if the matching agent is enabled. |
| `agents.setEnabledInfo` | destructive | Update the enablement status of the matching agent. |
| `agents.getIncompatibleBuildTypes` | read | Get build types incompatible with the matching agent. |
| `agents.setAgentPool` | destructive | Assign the matching agent to the specified agent pool. |
| `agents.setAgentField` | destructive | Update a field of the matching agent. |
| `apiVersion.getApiVersion` | read | Get the API version. |
| `audit.getAllAuditEvents` | read | Get all audit events. |
| `audit.getAuditEvent` | read | Get audit event matching the locator. |
| `avatars.putAvatar` | destructive | Update a users avatar. |
| `avatars.deleteAvatar` | destructive | Delete a users avatar. |
| `avatars.getAvatar` | read | Get a users avatar. |
| `avatars.getAvatarWithHash` | read | Get a users avatar. |
| `buildQueue.deleteAllQueuedBuilds` | destructive | Delete all queued builds. |
| `buildQueue.setQueuedBuildsOrder` | destructive | Update the build queue order. |
| `buildQueue.getQueuedBuildPosition` | read | Get the queue position of a queued matching build. |
| `buildQueue.setQueuedBuildPosition` | destructive | Update the queue position of a queued matching build. |
| `buildQueue.updateBuildQueueStatus` | destructive | Change status of the build queue. |
| `buildQueue.getApprovalInfo` | read | Get approval info of a queued matching build. |
| `buildQueue.approveQueuedBuild` | destructive | Approve queued build with approval feature enabled. |
| `buildQueue.getQueuedBuildTags` | read | Get tags of the queued matching build. |
| `buildQueue.addTagsToBuildOfBuildQueue` | write | Add tags to the matching build. |
| `buildQueue.cancelQueuedBuild` | destructive | Cancel a queued matching build. |
| `buildQueue.deleteQueuedBuild` | destructive | Delete a queued matching build. |
| `buildQueue.getCompatibilitiesForQueuedBuild` | read | Get compatibilities for queued build for build queue. |
| `buildTypes.createBuildType` | destructive | Create a new build configuration. |
| `buildTypes.deleteBuildType` | destructive | Delete build configuration matching the locator. |
| `buildTypes.getAllAgentRequirements` | read | Get all agent requirements of the matching build configuration. |
| `buildTypes.addAgentRequirementToBuildType` | destructive | Add an agent requirement to the matching build configuration. |
| `buildTypes.replaceAllAgentRequirements` | destructive | Update all agent requirements of the matching build configuration. |
| `buildTypes.getAgentRequirement` | read | Get an agent requirement of the matching build configuration. |
| `buildTypes.replaceAgentRequirement` | destructive | Update an agent requirement of the matching build configuration. |
| `buildTypes.deleteAgentRequirement` | destructive | Remove an agent requirement of the matching build configuration. |
| `buildTypes.getAgentRequirementParameter` | read | Get a setting of an agent requirement of the matching build configuration. |
| `buildTypes.setAgentRequirementParameter` | destructive | Update a parameter of an agent requirement of the matching build configuration. |
| `buildTypes.getAliases` | read | Get external IDs of the matching build configuration. |
| `buildTypes.getAllArtifactDependencies` | read | Get all artifact dependencies of the matching build configuration. |
| `buildTypes.addArtifactDependencyToBuildType` | destructive | Add an artifact dependency to the matching build configuration. |
| `buildTypes.replaceAllArtifactDependencies` | destructive | Update all artifact dependencies of the matching build configuration. |
| `buildTypes.getArtifactDependency` | read | Get an artifact dependency of the matching build configuration. |
| `buildTypes.replaceArtifactDependency` | destructive | Update an artifact dependency of the matching build configuration. |
| `buildTypes.deleteArtifactDependency` | destructive | Remove an artifact dependency from the matching build configuration. |
| `buildTypes.getArtifactDependencyParameter` | read | Get a parameter of an artifact dependency of the matching build configuration. |
| `buildTypes.setArtifactDependencyParameter` | destructive | Update a parameter of an artifact dependency of the matching build configuration. |
| `buildTypes.getAllBranchesOfBuildType` | read | Get all branches of the matching build configuration. |
| `buildTypes.getBuildTypeBuildTags` | read | Get tags of builds of the matching build configuration. |
| `buildTypes.getAllBuildFeatures` | read | Get all build features of the matching build configuration. |
| `buildTypes.addBuildFeatureToBuildType` | destructive | Add build feature to the matching build configuration. |
| `buildTypes.replaceAllBuildFeatures` | destructive | Update all build features of the matching build configuration. |
| `buildTypes.getBuildFeature` | read | Get a build feature of the matching build configuration. |
| `buildTypes.replaceBuildFeature` | destructive | Update a build feature of the matching build configuration. |
| `buildTypes.deleteFeatureOfBuildType` | destructive | Remove a build feature of the matching build configuration. |
| `buildTypes.getAllBuildFeatureParameters` | read | Get all parameters of a build feature of the matching build configuration. |
| `buildTypes.replaceBuildFeatureParameters` | destructive | Update a parameter of a build feature of the matching build configuration. |
| `buildTypes.addParameterToBuildFeature` | destructive | Update build feature parameter for the matching build configuration. |
| `buildTypes.getBuildFeatureSetting` | read | Get the setting of a build feature of the matching build configuration. |
| `buildTypes.setBuildFeatureParameter` | destructive | Update a parameter of a build feature of the matching build configuration. |
| `buildTypes.moveBuildType` | destructive | Move build type to another project. |
| `buildTypes.getBuildParametersOfBuildType` | read | Get build parameters. |
| `buildTypes.createBuildParameterOfBuildType` | destructive | Create a build parameter. |
| `buildTypes.updateBuildParametersOfBuildType` | destructive | Update build parameters. |
| `buildTypes.deleteBuildParametersOfBuildType` | destructive | Delete all build parameters. |
| `buildTypes.getBuildParameterOfBuildType` | read | Get build parameter. |
| `buildTypes.updateBuildParameterOfBuildType` | destructive | Update build parameter. |
| `buildTypes.deleteBuildParameterOfBuildType` | destructive | Delete build parameter. |
| `buildTypes.getBuildParameterValueOfBuildType` | read | Get value of build parameter. |
| `buildTypes.updateBuildParameterValueOfBuildType` | destructive | Update value of build parameter. |
| `buildTypes.getBuildParametersOfBuildType2` | read | Get build parameters. |
| `buildTypes.createBuildParameterOfBuildType2` | destructive | Create a build parameter. |
| `buildTypes.updateBuildParametersOfBuildType2` | destructive | Update build parameters. |
| `buildTypes.deleteBuildParametersOfBuildType2` | destructive | Delete all build parameters. |
| `buildTypes.updateBuildParameterOfBuildType2` | destructive | Update build parameter. |
| `buildTypes.deleteBuildParameterOfBuildType2` | destructive | Delete build parameter. |
| `buildTypes.getBuildParameterTypeOfBuildType` | read | Get type of build parameter. |
| `buildTypes.updateBuildParameterTypeOfBuildType` | destructive | Update type of build parameter. |
| `buildTypes.getBuildParameterSpecificationOfBuildType` | read | Get build parameter specification. |
| `buildTypes.updateBuildParameterSpecificationOfBuildType` | destructive | Update build parameter specification. |
| `buildTypes.getBuildTypeSettingsFile` | read | Get the settings file of the matching build configuration. |
| `buildTypes.getAllSnapshotDependencies` | read | Get all snapshot dependencies of the matching build configuration. |
| `buildTypes.addSnapshotDependencyToBuildType` | destructive | Add a snapshot dependency to the matching build configuration. |
| `buildTypes.replaceAllSnapshotDependencies` | destructive | Update all snapshot dependencies of the matching build configuration. |
| `buildTypes.getSnapshotDependency` | read | Get a snapshot dependency of the matching build configuration. |
| `buildTypes.replaceSnapshotDependency` | destructive | Update a snapshot dependency of the matching build configuration. |
| `buildTypes.deleteSnapshotDependency` | destructive | Delete a snapshot dependency of the matching build configuration. |
| `buildTypes.getAllBuildSteps` | read | Get all build steps of the matching build configuration. |
| `buildTypes.addBuildStepToBuildType` | destructive | Add a build step to the matching build configuration. |
| `buildTypes.replaceAllBuildSteps` | destructive | Update all build steps of the matching build configuration. |
| `buildTypes.getBuildStep` | read | Get a build step of the matching build configuration. |
| `buildTypes.replaceBuildStep` | destructive | Replace a build step of the matching build configuration. |
| `buildTypes.deleteBuildStep` | destructive | Delete a build step of the matching build configuration. |
| `buildTypes.getAllBuildStepParameters` | read | Get all parameters of a build step of the matching build configuration. |
| `buildTypes.deleteBuildStepParameters` | destructive | Update a parameter of a build step of the matching build configuration. |
| `buildTypes.addParameterToBuildStep` | destructive | Add a parameter to a build step of the matching build configuration. |
| `buildTypes.getBuildStepSetting` | read | Get the setting of a build step of the matching build configuration. |
| `buildTypes.setBuildStepParameter` | destructive | Update a parameter of a build step of the matching build configuration. |
| `buildTypes.addBuildTemplate` | destructive | Add a build template to the matching build configuration. |
| `buildTypes.setBuildTypeTemplates` | destructive | Update all templates of the matching build configuration. |
| `buildTypes.removeAllTemplates` | destructive | Detach all templates from the matching build configuration. |
| `buildTypes.getBuildTemplate` | read | Get a template of the matching build configuration. |
| `buildTypes.removeTemplate` | destructive | Detach a template from the matching build configuration. |
| `buildTypes.getAllTriggers` | read | Get all triggers of the matching build configuration. |
| `buildTypes.addTriggerToBuildType` | destructive | Add a trigger to the matching build configuration. |
| `buildTypes.replaceAllTriggers` | destructive | Update all triggers of the matching build configuration. |
| `buildTypes.getTrigger` | read | Get a trigger of the matching build configuration. |
| `buildTypes.replaceTrigger` | destructive | Update a trigger of the matching build configuration. |
| `buildTypes.deleteTrigger` | destructive | Delete a trigger of the matching build configuration. |
| `buildTypes.getTriggerParameter` | read | Get a parameter of a trigger of the matching build configuration. |
| `buildTypes.setTriggerParameter` | destructive | Update a parameter of a trigger of the matching build configuration. |
| `buildTypes.getAllVcsRootsOfBuildType` | read | Get all VCS roots of the matching build configuration. |
| `buildTypes.addVcsRootToBuildType` | destructive | Add a VCS root to the matching build. |
| `buildTypes.replaceAllVcsRoots` | destructive | Update all VCS roots of the matching build configuration. |
| `buildTypes.getVcsRoot` | read | Get a VCS root of the matching build configuration. |
| `buildTypes.updateBuildTypeVcsRoot` | destructive | Update a VCS root of the matching build configuration. |
| `buildTypes.deleteVcsRootOfBuildType` | destructive | Remove a VCS root of the matching build configuration. |
| `buildTypes.getVcsRootCheckoutRules` | read | Get checkout rules of a VCS root of the matching build configuration. |
| `buildTypes.updateBuildTypeVcsRootCheckoutRules` | destructive | Update checkout rules of a VCS root of the matching build configuration. |
| `buildTypes.getFilesListOfBuildType` | read | List all files. |
| `buildTypes.getVcsRootInstancesOfBuildType` | read | Get all VCS root instances of the matching build configuration. |
| `buildTypes.setBuildTypeField` | destructive | Update a field of the matching build configuration. |
| `builds.getAggregatedBuildStatus` | read | Get the build status of aggregated matching builds. |
| `builds.getAggregatedBuildStatusIcon` | read | Get the status icon (in specified format) of aggregated matching builds. |
| `builds.getMultipleBuilds` | read | Get multiple builds matching the locator. |
| `builds.cancelMultiple` | destructive | Cancel multiple for builds. |
| `builds.deleteMultipleBuilds` | destructive | Delete multiple builds matching the locator. |
| `builds.setMultipleBuildComments` | destructive | Update comments in multiple matching builds. |
| `builds.deleteMultipleBuildComments` | destructive | Delete comments of multiple matching builds. |
| `builds.pinMultipleBuilds` | destructive | Pin multiple matching builds. |
| `builds.addTagsToMultipleBuilds` | write | Add tags to multiple matching builds. |
| `builds.removeMultipleBuildTags` | destructive | Remove tags from multiple matching builds. |
| `builds.deleteBuild` | destructive | Delete build matching the locator. |
| `builds.getArtifactDependencyChanges` | read | Get artifact dependency changes of the matching build. |
| `builds.getFilesListOfBuild` | read | List all files. |
| `builds.getZippedFileOfBuild` | read | Get specific file zipped. |
| `builds.downloadFileOfBuild` | read | Download specific file. |
| `builds.getFileMetadataOfBuild` | read | Get metadata of specific file. |
| `builds.getFilesListForSubpathOfBuild` | read | List files under this path. |
| `builds.getArtifactsDirectory` | read | Get the artifacts' directory of the matching build. |
| `builds.resetBuildFinishProperties` | destructive | Remove build parameters from the matching build. |
| `builds.getCanceledInfo` | read | Check if the matching build is canceled. |
| `builds.setBuildComment` | destructive | Update the comment on the matching build. |
| `builds.deleteBuildComment` | destructive | Remove the build comment matching the locator. |
| `builds.setFinishedTime` | destructive | Marks the running build as finished by passing agent the current time of the build to finish. |
| `builds.getBuildFinishDate` | read | Get the finish date of the matching build. |
| `builds.setBuildFinishDate` | destructive | Marks the running build as finished by passing agent the current time of the build to finish. |
| `builds.addLogMessageToBuild` | destructive | Adds a message to the build log. Service messages are accepted. |
| `builds.getBuildNumber` | read | Get the number of the matching build. |
| `builds.setBuildNumber` | destructive | Update the number of the matching build. |
| `builds.getBuildOutputParametersOfBuild` | read | Get output parameters published by the build. |
| `builds.getBuildOutputParameters` | read | Returns the value of a build output parameter. |
| `builds.getBuildPinInfo` | read | Check if the matching build is pinned. |
| `builds.setBuildPinInfo` | destructive | Update the pin info of the matching build. |
| `builds.getBuildProblems` | read | Get build problems of the matching build. |
| `builds.addProblemToBuild` | destructive | Add a build problem to the matching build. |
| `builds.getBuildRelatedIssues` | read | Get related issues of the matching build. |
| `builds.getBuildResolved` | read | Get the resolvement status of the matching build. |
| `builds.getBuildActualParameters` | read | Get actual build parameters of the matching build. |
| `builds.markBuildAsRunning` | destructive | Starts the queued build as an agent-less build and returns the corresponding running build. |
| `builds.getBuildSourceFile` | read | Get a source file of the matching build. |
| `builds.getBuildStatisticValues` | read | Get all statistical values of the matching build. |
| `builds.getBuildStatisticValue` | read | Get a statistical value of the matching build. |
| `builds.getBuildStatus` | read | Get status of the matching build. |
| `builds.setBuildStatus` | destructive | Change status of the build. |
| `builds.getBuildStatusIcon` | read | Get the status icon (in specified format) of the matching build. |
| `builds.getBuildStatusText` | read | Get the build status text of the matching build. |
| `builds.setBuildStatusText` | destructive | Update the build status of the matching build. |
| `builds.getBuildTags` | read | Get tags of the matching build. |
| `builds.addTagsToBuild` | write | Add tags to the matching build. |
| `builds.setBuildTags` | destructive | Update tags of the matching build. |
| `builds.getBuildTestOccurrences` | read | Get test occurrences of the matching build. |
| `builds.getBuildVcsLabels` | read | Get VCS labels of the matching build. |
| `builds.addBuildVcsLabel` | destructive | Add a VCS label to the matching build. |
| `changes.getChangeAttributes` | read | Get attributes of the matching change. |
| `changes.getChangeDuplicates` | read | Get duplicates of the matching change. |
| `changes.getChangeFirstBuilds` | read | Get first builds of the matching change. |
| `changes.getChangeIssue` | read | Get issues of the matching change. |
| `changes.getChangeParentChanges` | read | Get parent changes of the matching change. |
| `changes.getChangeParentRevisions` | read | Get parent revisions of the matching change. |
| `changes.getChangeVcsRoot` | read | Get a VCS root instance of the matching change. |
| `cloud.getAllCloudImages` | read | Get all cloud images. |
| `cloud.getCloudImage` | read | Get cloud image matching the locator. |
| `cloud.getAllCloudInstances` | read | Get all cloud instances. |
| `cloud.startInstance` | destructive | Start a new cloud instance. |
| `cloud.getCloudInstance` | read | Get cloud instance matching the locator. |
| `cloud.stopInstance` | destructive | Stop cloud instance matching the locator. |
| `cloud.forseTerminateInstance` | destructive | Terminates existing cloud instance immediately. |
| `cloud.terminateInstance` | destructive | Schedules existing cloud instance for termination. |
| `cloud.getAllCloudProfiles` | read | Get all cloud profiles. |
| `cloud.getCloudProfile` | read | Get cloud profile matching the locator. |
| `deploymentDashboards.getAllDashboards` | read | Get all deployment dashboards. |
| `deploymentDashboards.createDashboard` | destructive | Create a new deployment dashboard. |
| `deploymentDashboards.getDashboard` | read | Get the deployment dashboard matching the locator. |
| `deploymentDashboards.deleteDashboard` | destructive | Delete the deployment dashboard matching the locator. |
| `deploymentDashboards.getInstances` | read | Get deployment instances for a given deployment dashboard. |
| `deploymentDashboards.createInstance` | destructive | Create a new deployment instance. |
| `deploymentDashboards.getInstance` | read | Get the deployment instance matching the locator. |
| `deploymentDashboards.reportNewDeploymentForInstance` | destructive | Report a new deployment for instance. |
| `deploymentDashboards.deleteInstance` | destructive | Delete the deployment instance matching the locator. |
| `health.getHealthItems` | read | Get health items. |
| `health.getCategories` | read | Get categories. |
| `health.getSingleCategory` | read | Get single category. |
| `health.getSingleHealthItem` | read | Get single health item. |
| `info.getPluginInfo` | read | Get the plugin info. |
| `investigations.addInvestigation` | destructive | Create a new investigation. |
| `investigations.addMultipleInvestigations` | destructive | Create multiple new investigations. |
| `investigations.replaceInvestigation` | destructive | Update investigation matching the locator. |
| `investigations.deleteInvestigation` | destructive | Delete investigation matching the locator. |
| `mutes.muteTest` | destructive | Mute a test. |
| `mutes.muteMultipleTests` | destructive | Mute multiple tests. |
| `mutes.unmuteMultipleTests` | destructive | Unmute multiple tests. |
| `mutes.unmuteTest` | destructive | Unmute the matching test. |
| `projects.addProject` | destructive | Create a new project. |
| `projects.getVersionedSettingsProjectsToLoad` | read | Get a list of projects that are affected by Load Settings from VCS action. |
| `projects.checkForVersionedSettingsChanges` | destructive | Check for changes in Versioned Settings. |
| `projects.commitCurrentSettings` | destructive | Perform Versioned Settings action: Commit current settings to VCS. |
| `projects.getVersionedSettingsConfig` | read | Get Versioned Settings config. |
| `projects.setVersionedSettingsConfig` | destructive | Set Verseioned Settings config. |
| `projects.getEffectiveVersionedSettingsConfig` | read | Get effective Versioned Settings config inherited from parent projects. |
| `projects.setVersionedSettingsConfigParameter` | destructive | Set Versioned Settings config parameter value. |
| `projects.deleteVersionedSettingsConfigParameter` | destructive | Delete Versioned Settings config parameter value. |
| `projects.getVersionedSettingsContextParameters` | read | Get Versioned Settings Context Parameters. |
| `projects.setVersionedSettingsContextParameters` | destructive | Set Versioned Settings Context Parameters. |
| `projects.loadSettingsFromVCS` | destructive | Perform Versioned Settings action: Load Setting from VCS. |
| `projects.getVersionedSettingsStatus` | read | Get current status of Versioned Settings. |
| `projects.deleteProject` | destructive | Delete project matching the locator. |
| `projects.getAgentPoolsProject` | read | Get agent pools appointed to the matching project. |
| `projects.addAgentPoolsProject` | destructive | Assign the matching project to the agent pool. |
| `projects.setAgentPoolsProject` | destructive | Update agent pools apppointed to the matching project. |
| `projects.removeProjectFromAgentPool` | destructive | Unassign a project from the matching agent pool. |
| `projects.getAllBranches` | read | Get all branches of the matching project. |
| `projects.addBuildType` | destructive | Add a build configuration to the matching project. |
| `projects.getDefaultTemplate` | read | Get the default template of the matching project. |
| `projects.setDefaultTemplate` | destructive | Update the default template of the matching project. |
| `projects.removeDefaultTemplate` | destructive | Remove the default template from the matching project. |
| `projects.getDefaultValueSets` | read | Get default value sets for projects. |
| `projects.getDeploymentDashboardsInProject` | read | Get deployment dashboards in project for projects. |
| `projects.getDeploymentDashboardInProject` | read | Get deployment dashboard in project for projects. |
| `projects.getAllBuildTypesOrdered` | read | Get all build configurations from the matching project, with custom ordering applied. |
| `projects.setBuildTypesOrder` | destructive | Update custom ordering of build configurations of the matching project. |
| `projects.getAllSubprojectsOrdered` | read | Get all subprojects of the matching project, with custom ordering applied. |
| `projects.setSubprojectsOrder` | destructive | Update custom ordering of subprojects of the matching project. |
| `projects.getBuildParameters` | read | Get build parameters. |
| `projects.createBuildParameter` | destructive | Create a build parameter. |
| `projects.updateBuildParameters` | destructive | Update build parameters. |
| `projects.deleteBuildParameters` | destructive | Delete all build parameters. |
| `projects.updateBuildParameter` | destructive | Update build parameter. |
| `projects.deleteBuildParameter` | destructive | Delete build parameter. |
| `projects.getBuildParameterType` | read | Get type of build parameter. |
| `projects.updateBuildParameterType` | destructive | Update type of build parameter. |
| `projects.getBuildParameterSpecification` | read | Get build parameter specification. |
| `projects.updateBuildParameterSpecification` | destructive | Update build parameter specification. |
| `projects.setParentProject` | destructive | Update the parent project of the matching project. |
| `projects.getFeatures` | read | Get all features. |
| `projects.addFeature` | destructive | Add a feature. |
| `projects.updateFeatures` | destructive | Update all features. |
| `projects.getFeature` | read | Get a matching feature. |
| `projects.updateFeature` | destructive | Update a matching feature. |
| `projects.deleteFeature` | destructive | Delete a matching feature. |
| `projects.getProjectSettingsFile` | read | Get the settings file of the matching build configuration. |
| `projects.addTemplate` | destructive | Add a build configuration template to the matching project. |
| `projects.setProjectField` | destructive | Update a field of the matching project. |
| `roles.createRole` | destructive | Create a new role. |
| `roles.deleteRole` | destructive | Delete a role matching the id. |
| `roles.addIncludedRole` | destructive | Add an included role. |
| `roles.removeIncludedRole` | destructive | Remove an included role. |
| `roles.addPermission` | destructive | Add a permission to a role. |
| `roles.removePermission` | destructive | Remove a permission from a role. |
| `server.getBackupStatus` | read | Get the latest backup status. |
| `server.startBackup` | destructive | Start a new backup. |
| `server.getCleanupSettings` | read | Get clean-up settings. |
| `server.setCleanupSettings` | destructive | Set clean-up settings. |
| `server.getLicensingData` | read | Get the licensing data. |
| `server.getAllMetrics` | read | Get metrics. |
| `server.getNode` | read | Get a node matching the locator. |
| `server.getDisabledResponsibilities` | read | Get all effective responsibilities for a node matching the locator. |
| `server.getEffectiveResponsibilities` | read | Get all effective responsibilities for a node matching the locator. |
| `server.getEnabledResponsibilities` | read | Get all enabled responsibilities for a node matching the locator. |
| `server.changeNodeResponsibility` | destructive | Enables or disables responsibility for a node. |
| `userGroups.addGroup` | destructive | Add a new user group. |
| `userGroups.deleteGroup` | destructive | Delete user group matching the locator. |
| `userGroups.getGroupParentGroups` | read | Get parent groups of the matching user group. |
| `userGroups.setGroupParentGroups` | destructive | Update parent groups of the matching user group. |
| `userGroups.getGroupProperties` | read | Get properties of the matching user group. |
| `userGroups.setGroupProperty` | destructive | Update a property of the matching user group. |
| `userGroups.removeGroupProperty` | destructive | Remove a property of the matching user group. |
| `userGroups.addRoleToGroup` | destructive | Add a role to the matching user group. |
| `userGroups.setGroupRoles` | destructive | Update roles of the matching user group. |
| `userGroups.getGroupRoleAtScope` | read | Get a role with the specific scope of the matching user group. |
| `userGroups.addRoleAtScopeToGroup` | destructive | Add a role with the specific scope to the matching user group. |
| `userGroups.removeRoleAtScopeFromGroup` | destructive | Remove a role with the specific scope from the matching user group. |
| `users.addUser` | destructive | Create a new user. |
| `users.replaceUser` | destructive | Update user matching the locator. |
| `users.deleteUser` | destructive | Delete user matching the locator. |
| `users.setUserGroups` | destructive | Update groups of the matching user. |
| `users.getUserGroup` | read | Get a user group of the matching user. |
| `users.removeUserFromGroup` | destructive | Remove the matching user from the specific group. |
| `users.logoutUser` | destructive | Terminate all current sessions of the matching user. |
| `users.getUserPermissions` | read | Get all permissions effective for the matching user. |
| `users.getUserProperties` | read | Get all properties of the matching user. |
| `users.setUserProperty` | destructive | Update a property of the matching user. |
| `users.removeUserProperty` | destructive | Remove a property of the matching user. |
| `users.addRoleToUser` | destructive | Add a role to the matching user. |
| `users.setUserRoles` | destructive | Update user roles of the matching user. |
| `users.getUserRolesAtScope` | read | Get a user role with the specific scope from the matching user. |
| `users.addRoleToUserAtScope` | destructive | Add a role with the specific scope to the matching user. |
| `users.removeUserRoleAtScope` | destructive | Remove a role with the specific scope from the matching user. |
| `users.setUserField` | destructive | Update a field of the matching user. |
| `users.deleteUserField` | destructive | Remove a property of the matching user. |
| `vcsRootInstances.requestPendingChangesCheck` | destructive | Check for the pending changes for all VCS root instances. |
| `vcsRootInstances.triggerCommitHookNotification` | destructive | Send the commit hook notification. |
| `vcsRootInstances.getFilesList` | read | List all files. |
| `vcsRootInstances.getVcsRootInstanceProperties` | read | Get all properties of the matching VCS root instance. |
| `vcsRootInstances.getVcsRootInstanceRepositoryState` | read | Get the repository state of the matching VCS root instance. |
| `vcsRootInstances.setVcsRootInstanceRepositoryState` | destructive | Update the repository state of the matching VCS root instance. |
| `vcsRootInstances.deleteVcsRootInstanceRepositoryState` | destructive | Delete the last repository state of the matching VCS root instance. |
| `vcsRootInstances.getVcsRootInstanceCreationDate` | read | Get the creation date of the matching VCS root instance. |
| `vcsRootInstances.setVcsRootInstanceField` | destructive | Get a field of the matching VCS root instance. |
| `vcsRootInstances.deleteVcsRootInstanceField` | destructive | Remove a field of the matching VCS root instance. |
| `vcsRoots.addVcsRoot` | destructive | Add a new VCS root. |
| `vcsRoots.deleteVcsRoot` | destructive | Remove VCS root matching the locator. |
| `vcsRoots.getAllVcsRootProperties` | read | Get all properties of the matching VCS root. |
| `vcsRoots.setVcsRootProperties` | destructive | Update all properties of the matching VCS root. |
| `vcsRoots.deleteAllVcsRootProperties` | destructive | Delete all properties of the matching VCS root. |
| `vcsRoots.setVcsRootProperty` | destructive | Update a property of the matching VCS root. |
| `vcsRoots.deleteVcsRootProperty` | destructive | Delete a property of the matching VCS root. |
| `vcsRoots.getVcsRootSettingsFile` | read | Get the settings file of the matching VCS root. |
| `vcsRoots.setVcsRootField` | destructive | Update a field of the matching VCS root. |
| `version.getVersion` | read | Get the TeamCity server version. |
