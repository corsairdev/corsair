# @corsair-dev/octopusdeploy

Manage Octopus spaces, projects, environments, releases, tenants, deployments, runbooks and workers.

Install with `pnpm add corsair @corsair-dev/octopusdeploy zod`.

Use Octopus Cloud or Octopus Server 2027.0 or later. The API reference comes from the Cloud 2027.1 demo. Some endpoints may require that version. In Profile, open My API Keys and create a scoped key. Paste the server root including any virtual directory.

```ts
import { createCorsair } from 'corsair/core';
import { octopusdeploy } from '@corsair-dev/octopusdeploy';

const app = createCorsair({
  plugins: [octopusdeploy({
    key: process.env.OCTOPUSDEPLOY_API_KEY,
    baseUrl: process.env.OCTOPUSDEPLOY_BASE_URL,
  })],
});
const result = await app.octopusdeploy.api.users.current({});
```

Use HTTPS or loopback HTTP. Call `spaces.list` to find the space ID. For paginated resources, advance skip by take. Supply IDs from the same space when deploying. A deployment can run production scripts. Inspect tasks before retrying a timed-out deployment.

[API reference](https://octopus.com/docs/api-and-integration/api/how-to-create-an-api-key)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `users.current` | read | Read the current user. |
| `actiontemplates.list` | read | Get a list of Action Templates. |
| `actiontemplates.get` | read | Get an Action Template by ID. |
| `artifacts.list` | read | List artifacts. |
| `artifacts.get` | read | Get an Artifact by ID. |
| `certificates.list` | read | List X.509 certificates managed by Octopus. |
| `certificates.get` | read | Get a Certificate by ID or Thumbprint. |
| `deploymentprocesses.list` | read | List all the deployment processes. |
| `deploymentprocesses.get` | read | Get a specific snapshotted version of a deployment process. |
| `deployments.list` | read | Get a list of Deployments. |
| `deployments.get` | read | Get a Deployment by ID. |
| `machines.list` | read | List machines. |
| `machines.get` | read | Get an existing Deployment Target. |
| `environments.list` | read | Get a list of Environments. |
| `environments.get` | read | Get a specific Deployment Environment. |
| `feeds.list` | read | Get a list of feeds. |
| `feeds.get` | read | Get a feed resource by ID. |
| `interruptions.list` | read | List interruptions for user attention. The results will be sorted by date from most recently to least recently created. |
| `interruptions.get` | read | Get an Interruption by ID. |
| `libraryvariablesets.list` | read | List Library Variable Sets. |
| `libraryvariablesets.get` | read | Get a Library Variable Set by ID. |
| `lifecycles.list` | read | List Lifecycles. |
| `lifecycles.get` | read | Get a specific Lifecycle. |
| `machinepolicies.list` | read | List Machine Policies. |
| `machinepolicies.get` | read | Get a Machine Policy by ID. |
| `packages.list` | read | Get the built in packages. |
| `packages.get` | read | Return package information for the specified package id. |
| `projectgroups.list` | read | List Project Groups. |
| `projectgroups.get` | read | Get a Project Group by ID. |
| `projects.list` | read | List Projects. |
| `projects.get` | read | Get a Project by ID or slug. |
| `projecttriggers.list` | read | Get a list of Project Triggers. |
| `projecttriggers.get` | read | Get a Project Trigger by ID. |
| `releases.list` | read | Get a list of Releases for the given Space. |
| `releases.get` | read | Get a Release by ID. |
| `runbookRuns.list` | read | Get a list of Runbook Runs. |
| `runbookRuns.get` | read | Get a Runbook Run by ID. |
| `runbooks.list` | read | Get a list of Runbooks. |
| `runbooks.get` | read | Get a Runbook by ID. |
| `runbookSnapshots.list` | read | Get a paginated list of Runbook Snapshots. |
| `runbookSnapshots.get` | read | Get a Runbook Snapshot by ID. |
| `spaces.list` | read | Get a list of Spaces. |
| `spaces.get` | read | Get a Space by ID. |
| `tagsets.list` | read | Get a list of Tag Sets. |
| `tagsets.get` | read | Get a Tag Set by ID. |
| `tasks.list` | read | List all of the tasks in the supplied Octopus Deploy Space. The results will be sorted from newest to oldest. |
| `tasks.get` | read | Get a single Task by ID. |
| `teams.list` | read | Get a list of Teams. |
| `teams.get` | read | Get a Team by ID. |
| `tenants.list` | read | Get a list of tenants. |
| `tenants.get` | read | Get a tenant by it's Id. |
| `users.list` | read | Get a list of Users. |
| `users.get` | read | Get a User by ID. |
| `workerpools.list` | read | Get a list of Worker Pools. |
| `workerpools.get` | read | Get a Worker Pool by ID. |
| `workers.list` | read | List Workers. |
| `workers.get` | read | Get a Worker by ID. |
| `deployments.create` | destructive | Create a deployment in the selected space. |
| `releases.create` | destructive | Create a release in the selected space. |
| `accounts.getAccountsBySpace` | read | Get a list of accounts. |
| `accounts.createAccountBySpace` | destructive | Create a new account - of the type defined by body content. |
| `accounts.getAllAccountsBySpace` | read | Get a list of Accounts. |
| `accounts.modifyAccountBySpace` | destructive | Modify the account identified by the accoutId. |
| `accounts.getAccountByIdBySpace` | read | Get an Account by ID. |
| `accounts.deleteAccountBySpace` | destructive | Delete an existing Account. |
| `accounts.getAccountCertificateBySpace` | read | Retrieve the public key portion of the account's associated certificate, if present. |
| `accounts.getAzureResourceGroupsListBySpace` | read | List the Resource Groups associated with an Azure account. |
| `accounts.getAzureStorageAccountsListBySpace` | read | List the storage accounts associated with an Azure account. |
| `accounts.getAccountUsageBySpace` | read | List projects and deployments which are using an account. |
| `accounts.deleteAccountV1BySpace` | destructive | Delete an existing Account. |
| `accounts.getAzureWebSitesListBySpace` | read | List the websites associated with an Azure account. |
| `actiontemplates.createActionTemplateBySpace` | destructive | Create an Action Template. |
| `actiontemplates.getAllActionTemplatesBySpace` | read | Get all Action Templates. |
| `actiontemplates.getActionTemplateCategoriesBySpace` | read | Get a list of Action Template categories. |
| `actiontemplates.searchActionTemplatesBySpace` | read | List all available action templates. |
| `actiontemplates.modifyActionTemplateBySpace` | destructive | Modify an existing action template. |
| `actionTemplates.deleteActionTemplateByIdBySpace` | destructive | Delete an existing Action Template and all its versions. |
| `actiontemplates.updateActionTemplateActionsBySpace` | destructive | Update deployment and runbook actions to a specific version of the action template. |
| `actiontemplates.getActionTemplateLogoBySpace` | read | Get the logo associated with the latest version of action template. |
| `actiontemplates.modifyActionTemplateLogoBySpace` | destructive | Update the action template logo. |
| `actiontemplates.modifyActionTemplateLogoBySpaceUsingPut` | destructive | Update the action template logo. |
| `actiontemplates.getActionTemplateUsagesBySpace` | read | Get usages for an Action Template. |
| `actiontemplates.getActionTemplateByIdV1BySpace` | read | Get an Action Template by ID. |
| `actionTemplates.deleteActionTemplateByIdV1BySpace` | destructive | Delete an existing Action Template and all its versions. |
| `actiontemplates.getAllActionTemplateVersionsBySpace` | read | Get all versions of an Action Template. |
| `approvalrules.listApprovalRulesBySpace` | read | Get a list of Approval rules. |
| `approvalrules.createApprovalRuleBySpace` | destructive | Creates a new approval rule in the specified Octopus Deploy space. |
| `approvalrules.getApprovalRuleByIdBySpace` | read | Gets an ApprovalRuleResource by ID. |
| `approvalrules.modifyApprovalRuleBySpace` | destructive | Modifies an existing approval rule in the specified Octopus Deploy space. |
| `approvalrules.deleteApprovalRuleBySpace` | destructive | Deletes an existing ApprovalRule. |
| `servertaskapprovals.listApprovalsBySpace` | read | Get a list of all approvals for a server task approval. |
| `servertaskapprovals.createApprovalBySpace` | destructive | Create a new Approval. |
| `artifacts.createArtifactBySpace` | destructive | Create a new artifact. |
| `artifacts.modifyArtifactBySpace` | destructive | Modify an existing artifact. |
| `artifacts.deleteArtifactBySpace` | destructive | Delete an existing Artifact. |
| `artifacts.getArtifactContentBySpace` | read | Download artifact content. |
| `artifacts.updateArtifactContentBySpace` | destructive | Upload artifact content. |
| `buildInformation.getAllBuildInformationBySpace` | read | List build information for a package. |
| `buildInformation.createBuildInformationBySpace` | destructive | Create or update a specific build information record describing the vcs information for a given package. |
| `buildInformation.bulkDeleteBuildInformationBySpace` | destructive | Bulk delete specific Build Information records. |
| `buildInformation.getBuildInformationByIdBySpace` | read | Retrieve a specific build information record describing the vcs information for a given package. |
| `buildInformation.deleteBuildInformationBySpace` | destructive | Delete a specific Build Information record. |
| `certificates.createCertificateBySpace` | destructive | Create a new certificate. |
| `certificates.getAllCertificatesBySpace` | read | List all Certificates (unpaginated). |
| `certificates.createSelfSignedCertificateBySpace` | destructive | Create a self-signed Certificate. |
| `certificates.getCertificatesV2BySpace` | read | List Certificates. |
| `certificates.modifyCertificateBySpace` | destructive | Modify a certificate by ID. |
| `certificates.deleteCertificateBySpace` | destructive | Delete an existing Certificate. |
| `certificates.archiveCertificateBySpace` | destructive | Archive an existing Certificate. |
| `certificates.exportCertificateBySpace` | read | Export the certificate. |
| `certificates.replaceCertificateBySpace` | destructive | Replace an existing Certificate with another. |
| `certificates.unarchiveCertificateBySpace` | destructive | Unarchive an existing archived Certificate. |
| `certificates.getCertificateUsagesBySpace` | read | Get the usages of a certificate. |
| `channels.createChannel_LegacyInferProjectBySpace` | destructive | Create a Channel. |
| `channels.getAllChannelsBySpace` | read | Get a list of Channels. |
| `channels.testChannelVersionRulesBySpace` | read | Perform Channel version rule test against provided Package version. |
| `channels.testChannelVersionRulesBySpaceUsingPost` | destructive | Perform Channel version rule test against provided Package version. |
| `channels.testChannelVersionRulesV1BySpace` | read | Test Channel version rules. |
| `channels.testChannelVersionRulesV1BySpaceUsingPost` | destructive | Test Channel version rules. |
| `channels.modifyChannel_LegacyInferProjectBySpace` | destructive | Update an existing Channel. |
| `channels.deleteChannel_LegacyInferProjectBySpace` | destructive | Delete a ChannelResource by ID. |
| `projects.getChannelsBySpace` | read | Get a list of ChannelResources for the given ProjectResource. |
| `projects.createChannelBySpace` | destructive | Create a Channel. |
| `dashboard.getDashboardBySpace` | read | Return information required to render the Octopus dashboard. |
| `dashboard.getDynamicDashboardBySpace` | read | Return the information required to render the dynamic dashboard. Deprecated. |
| `dashboardconfiguration.getDashboardConfigurationBySpace` | read | Get dashboard configuration. |
| `dashboardconfiguration.modifyDashboardConfigurationBySpace` | destructive | Modify dashboard configuration. |
| `deployments.createDeploymentFreezeOverrideBySpace` | destructive | Override a deployment freeze to create a deployment. |
| `deploymentprocesses.getReleaseSnapshotTemplateBySpace` | read | Get a Release Snapshot Template. |
| `projects.getDeploymentProcessInDatabaseBySpace` | read | Get the deployment process for a project. |
| `projects.modifyDeploymentProcessInDatabaseBySpace` | destructive | Modify a deployment process. |
| `deployments.createDeploymentV1BySpace` | destructive | Create a Deployment. |
| `deployments.deleteDeploymentBySpace` | destructive | Delete an existing Deployment. |
| `projects.getDeploymentSettingsInDatabaseBySpace` | read | Get deployment settings by ID. |
| `projects.modifyDeploymentSettingsInDatabaseBySpace` | destructive | Modify deployment settings. |
| `machines.createDeploymentTargetBySpace` | destructive | Create a MachineResource. |
| `machines.getAllDeploymentTargetsBySpace` | read | Get a list of Deployment Targets. |
| `machines.getAllDeploymentTargetsV1BySpace` | read | Get a list of Deployment Targets. |
| `machines.getDeploymentTargetsSummaryBySpace` | read | Summarise deployment targets and their health by deployment target type. |
| `machines.getDeploymentTargetsV2BySpace` | read | List machines sorted by health status. |
| `machines.deleteDeploymentTargetBySpace` | destructive | Delete an existing Deployment Target. |
| `machines.getLatestDeploymentPerProjectForDeploymentTargetBySpace` | read | Get a list of the latest deployments by project for the given Deployment Target. |
| `machines.getTasksForDeploymentTargetBySpace` | read | Get a list of Tasks for the given Deployment Target. |
| `machines.modifyDeploymentTargetBySpace` | destructive | Modify an existing Deployment Target (identified by ID). |
| `machines.getVariablesScopedToSingleDeploymentTargetBySpace` | read | List all the variable set names (projects and library variable sets) that have variables that are scoped to only the given machine. |
| `deploymenttargettags.getDeploymentTargetTagsBySpace` | read | Get DeploymentTargetTags by DeploymentTargetTag IDs and Machine ID (deployment target ID). |
| `deploymenttargettags.createDeploymentTargetTagBySpace` | destructive | Create a new DeploymentTargetTag. |
| `deploymentTargetTags.getDeploymentTargetTagByTagBySpace` | read | Get a DeploymentTargetTag by ID or Slug. |
| `deploymenttargettags.deleteDeploymentTargetTagBySpace` | destructive | Delete a DeploymentTargetTag. |
| `environments.createEnvironmentBySpace` | destructive | Create a new environment. |
| `environments.getAllEnvironmentsBySpace` | read | Get a list of Environments. |
| `environments.getAllEnvironmentsV1BySpace` | read | Get a list of Environments. |
| `environments.sortEnvironmentsBySpace` | destructive | Set Environment sort order. |
| `environments.getEnvironmentsSummaryBySpace` | read | List all environments, including a summary of machine information. |
| `environments.getEnvironmentsSummaryV2BySpace` | read | List all environments, including a summary of machine information. |
| `environments.getEnvironmentsV1BySpace` | read | Get a list of Environments. |
| `environments.getEnvironmentsV2BySpace` | read | List environments including Ephemeral. |
| `environments.modifyEnvironmentBySpace` | destructive | Modify an existing environment. |
| `environments.getEnvironmentMetadataBySpace` | read | Get the environment custom settings metadata from the extensions. |
| `environments.getVariablesScopedToSingleEnvironmentBySpace` | read | List all the variable set names (projects and library variable sets) that have variables that are scoped to only the given environment. |
| `environments.deleteDeploymentEnvironmentBySpace` | destructive | Delete an existing Environment. |
| `environments.getEnvironmentMachinesBySpace` | read | Return the list of machines in an environment that matches the filters requested by the user. |
| `environments.getDeploymentEnvironmentV2BySpace` | read | Get a specific Static, Parent or Ephemeral Environment by ID. |
| `projects.getProjectEnvironmentsBySpace` | read | List environments available for a project. |
| `events.getEventsBySpace` | read | List Events. |
| `events.getEventAgentsBySpace` | read | List Event Agents. |
| `events.getEventCategoriesBySpace` | read | List Event Categories. |
| `events.getEventDocumentTypesBySpace` | read | List Document Types. |
| `events.getEventGroupsBySpace` | read | List Event Groups. |
| `events.getEventBySpace` | read | Get a single event by ID. |
| `feeds.createFeedBySpace` | destructive | Create a feed. |
| `feeds.getAllFeedsBySpace` | read | Get all Feeds. |
| `feeds.getFeedStatsBySpace` | read | Get all feed statistics. |
| `feeds.modifyFeedBySpace` | destructive | Modify a feed by ID. |
| `feeds.deleteFeedBySpace` | destructive | Delete an existing Feed. |
| `github.getGitHubAppConnectionsBySpace` | read | Get GitHub App connections for the space. |
| `github.createGitHubAppConnectionBySpace` | destructive | Create a new GitHub App connection for an installation. |
| `github.getGitHubAppConnectionByIdBySpace` | read | Get a single GitHub app connection by id. |
| `github.modifyGitHubAppConnectionBySpace` | destructive | Update a GitHub App connection with a new set of repositories. |
| `github.deleteGitHubAppConnectionByIdBySpace` | destructive | Delete a GitHub App Connection. |
| `github.getGitHubAppInstallationsForUserBySpace` | read | Get a list of GitHub organisations accessible to the current GitHub OAuth user. Request will fail if the user does not have a valid GitHub OAuth token. |
| `insights.getInsightsReportsBySpace` | read | Get a list of Insights Reports. |
| `insights.createInsightsReportBySpace` | destructive | Create an Insights Report. |
| `insights.createInsightsReportV1BySpace` | destructive | Create an Insights Report. |
| `insights.getInsightsReportByIdBySpace` | read | Get an Insights Report by ID. |
| `insights.modifyInsightsReportBySpace` | destructive | Update an existing Insights Report. |
| `insights.deleteInsightsReportBySpace` | destructive | Delete an Insights Report by ID. |
| `interruptions.getInterruptionResponsibleUserBySpace` | read | Get the User that is currently responsible for this Interruption (if any). |
| `interruptions.takeResponsibilityForInterruptionBySpace` | destructive | Allow the current user to take responsibility for this interruption. |
| `interruptions.submitInterruptionBySpace` | destructive | Submit a dictionary of form values for the interruption. |
| `users.createInvitationBySpace` | destructive | Create an invitation to allow a new person to join this Octopus instance. |
| `users.getInvitationByIdBySpace` | read | Get an Invitation by ID. |
| `libraryvariablesets.createLibraryVariableSetsBySpace` | destructive | Create a new library variable set. |
| `libraryvariablesets.getAllLibraryVariableSetsBySpace` | read | Get a list of Library Variable Sets (unpaginated). |
| `libraryvariablesets.getAllLibraryVariableSetsV1BySpace` | read | Get a list of Library Variable Sets (unpaginated). |
| `libraryvariablesets.getAllLibraryVariableSetsV1BySpaceUsingPost` | destructive | Get a list of Library Variable Sets (unpaginated). |
| `libraryvariablesets.modifyLibraryVariableSetBySpace` | destructive | Modify an existing library variable set. |
| `libraryvariablesets.deleteLibraryVariableSetBySpace` | destructive | Delete an existing Library Variable Set. |
| `libraryvariablesets.getLibraryVariableSetUsageBySpace` | read | List projects and deployments which are using an library variable set. |
| `lifecycles.createLifecycleBySpace` | destructive | Create a new Lifecycle. |
| `lifecycles.getAllLifecyclesBySpace` | read | List all the lifecycles in the supplied Octopus Deploy Space. |
| `lifecycles.getLifecyclePreviewsBySpace` | read | Get a list of Lifecycle previews. |
| `lifecycles.modifyLifecycleBySpace` | destructive | Modify a Lifecycle. |
| `lifecycles.deleteLifecycleBySpace` | destructive | Delete an existing Lifecycle. |
| `lifecycles.getLifecyclePreviewBySpace` | read | Get a Lifecycle preview by Lifecycle id. |
| `lifecycles.getProjectsByLifecycleBySpace` | read | Get all projects that use this lifecycle. |
| `machinepolicies.createMachinePolicyBySpace` | destructive | Create a new Machine Policy. |
| `machinepolicies.getAllMachinePoliciesBySpace` | read | Get a list of Machine Policies. |
| `machinepolicies.getMachinePolicyTemplateBySpace` | read | Get a template for a new Machine Policy, which includes any defaults. |
| `machinepolicies.modifyMachinePolicyBySpace` | destructive | Modify an existing Machine Policy. |
| `machinepolicies.deleteMachinePolicyBySpace` | destructive | Delete the specified Machine Policy. |
| `machinepolicies.getMachinePolicyMachinesBySpace` | read | Get a paginated list of the machines that belong to the given Machine Policy. |
| `machinepolicies.deleteMachinePolicyV1BySpace` | destructive | Delete the specified Machine Policy. |
| `machinepolicies.getMachinePolicyWorkersBySpace` | read | Get a paginated list of the workers that belong to the given Machine Policy. |
| `machineroles.getAllMachineRolesBySpace` | read | Get all machine roles that have been defined in this Octopus installation. |
| `machineroles.getAllMachineRolesV1BySpace` | read | Get all machine roles that have been defined in this Octopus installation. |
| `machines.getMachineConnectionBySpace` | read | Get the status of the network connection between the Octopus server and a machine. |
| `nuget.uploadNugetPackageBySpace` | destructive | Push packages to this endpoint using NuGet.exe or compatible tools. |
| `observability.registerKubernetesMonitorBySpace_Legacy0` | destructive | Register and trusts new Kubernetes Monitor. |
| `observability.registerKubernetesMonitorBySpace` | destructive | Register and trusts new Kubernetes Monitor. |
| `observability.getKubernetesMonitorByIdBySpace` | read | Get a Kubernetes Monitor by ID. |
| `observability.deleteKubernetesMonitorByIdBySpace` | destructive | Delete a Kubernetes Monitor by ID. |
| `feeds.getPackagesBySpace` | read | List packages according to specified search criteria. |
| `packages.bulkDeletePackagesBySpace` | destructive | Bulk delete Packages. |
| `packages.bulkDeletePackagesV1BySpace` | destructive | Bulk delete Packages. |
| `packages.listPackageNotesBySpace` | read | Request a list of Release Notes for the specified Packages. |
| `packages.deletePackageBySpace` | destructive | Delete the specified Package. |
| `packages.deletePackageV1BySpace` | destructive | Delete the specified Package. |
| `parentEnvironments.createParentEnvironmentBySpace` | destructive | Create a new parent environment. |
| `parentEnvironments.modifyParentEnvironmentBySpace` | destructive | Modify an existing parent environment. |
| `parentEnvironments.getParentEnvironmentBySpace` | read | Get a specific Parent Environment. |
| `parentEnvironments.deleteParentEnvironmentBySpace` | destructive | Delete an existing Parent Environment. |
| `processtemplates.getProcessTemplateByVersionMaskBySpace` | read | Retrieve a single process template and its version by version mask. |
| `progression.getRunbookProgressionTaskRunsBySpace` | read | List Runbook Dashboard Items. |
| `progression.getRunbookProgressionBySpace` | read | Get the progress of a runbook in the environment lifecycle. |
| `progression.getProjectProgressionBySpace_Legacy0` | read | Get the progress of a release in the environment lifecycle. |
| `projects.getProjectProgressionBySpace` | read | Get the progress of a release in the environment lifecycle. |
| `projectgroups.createProjectGroupBySpace` | destructive | Create a new project group. |
| `projectgroups.getAllProjectGroupsBySpace` | read | List Project Groups (unpaginated). |
| `projectgroups.modifyProjectGroupBySpace` | destructive | Modify an existing project group. |
| `projectgroups.deleteProjectGroupBySpace` | destructive | Delete an existing Project Group. |
| `projectgroups.getProjectGroupProjectsBySpace` | read | Get a paginated list of the Projects that belong to the given Project Group. |
| `projects.createProjectBySpace` | destructive | Create a new project. |
| `projects.getAllProjectsBySpace` | read | List Projects (unpaginated). |
| `projects.getProjectLogoBySpace` | read | Get the logo associated with the project. |
| `projects.modifyProjectBySpace` | destructive | Modify an existing Project. |
| `projects.deleteProjectBySpace` | destructive | Delete an existing Project. |
| `projects.modifyProjectLogoBySpace` | destructive | Update the logo associated with the project. |
| `projects.modifyProjectLogoBySpaceUsingPut` | destructive | Update the logo associated with the project. |
| `projects.getProjectSettingsMetadataBySpace` | read | Get the custom settings metadata from the extensions. |
| `projects.getProjectSummaryInDatabaseBySpace` | read | Get a summary of project-specific information. |
| `projects.getProjectByIdOrSlugBySpace` | read | Get a Project by ID or slug. |
| `projects.getProjectTriggersForProjectBySpace` | read | Get Project Triggers within a given Project. |
| `projects.createProjectTriggerBySpace` | destructive | Create a new project trigger. |
| `projecttriggers.createProjectTrigger_LegacyInferProjectBySpace` | destructive | Create a new project trigger. |
| `projecttriggers.modifyProjectTrigger_LegacyInferProjectBySpace` | destructive | Modify a ProjectTriggerResource by ID. |
| `projecttriggers.deleteProjectTrigger_LegacyInferProjectBySpace` | destructive | Delete an existing Project Trigger. |
| `proxies.getProxiesBySpace` | read | Get a list of Proxies. |
| `proxies.createProxyBySpace` | destructive | Create a Proxy in the specified Space. |
| `proxies.getAllProxiesBySpace` | read | Get a list of Proxies. |
| `proxies.getProxyByIdBySpace` | read | Get a Proxy by ID. |
| `proxies.modifyProxyBySpace` | destructive | Modify the specified Proxy in the specified Space. |
| `proxies.deleteProxyBySpace` | destructive | Delete an existing Proxy by Id. |
| `channels.getReleasesForChannel_LegacyInferProjectBySpace` | read | List all of the releases that belong to the given Channel. |
| `projects.getReleasesForProjectBySpace` | read | List all of the releases that belong to the given Project. |
| `releases.createReleaseV1BySpace` | destructive | Create a Release. |
| `releases.modifyReleaseBySpace` | destructive | Update an existing Release. |
| `releases.deleteReleaseByIdBySpace` | destructive | Delete an existing release, along with all of the deployments, tasks and other associated resources belonging to the release. |
| `releases.getReleaseDefectsBySpace` | read | Get all defects for a release. |
| `releases.createReleaseDefectBySpace` | destructive | Record defect in a release. |
| `releases.getReleaseDeploymentsBySpace` | read | List all of the Deployments that belong to the given Release. |
| `releases.getMissingPackagesForReleaseBySpace` | read | Get the list of Packages that are missing from the built-in feed for a release. |
| `releases.getReleaseProgressionBySpace` | read | Get all of the information necessary for creating or editing a deployment for this release. |
| `releases.updateReleaseNotesBySpace` | destructive | Update the release notes on an existing Release. |
| `releases.updateReleaseVariablesSnapshotBySpace` | destructive | Update the Variable Snapshot for a Release. |
| `reporting.getDeploymentsXmlReportBySpace` | read | Get an XML report of deployments. |
| `retentionpolicies.getDefaultRetentionPolicyByTypeBySpace` | read | Get the configured default retention policies for the given retention type. |
| `retentionpolicies.modifyDefaultRetentionPolicyBySpace` | destructive | Modify a default retention policy. |
| `projects.getRunbookProcessesWithProjectIdBySpace` | read | Get a list of Runbook Processes. |
| `runbookProcesses.getRunbookProcessesBySpace` | read | Get a list of Runbook Processes. |
| `runbookProcesses.getRunbookProcessByIdBySpace` | read | Get the runbook process for the given ID. |
| `runbookProcesses.modifyRunbookProcessInDatabase_LegacyInferProjectBySpace` | destructive | Modify a Runbook Process. |
| `runbookProcesses.getRunbookProcessSnapshotTemplate_LegacyInferProjectBySpace` | read | Get all of the information necessary for creating or editing a Runbook Snapshot using this Runbook Process. |
| `projects.getRunbookRunsBySpace` | read | Get a list of Runbook Runs. |
| `projects.createRunbookRunBySpace` | destructive | Create a new Runbook Run. |
| `runbookRuns.createRunbookRunV1BySpace` | destructive | Create a new runbook run. |
| `runbookRuns.createRunbookRun_LegacyInferProjectBySpace` | destructive | Create a new Runbook Run. |
| `runbookruns.deleteRunbookRunBySpace` | destructive | Delete an existing Runbook Run. |
| `projects.getRunbooksForProjectInDatabaseBySpace` | read | Get a paginated list of the Runbooks that belong to the given Project. |
| `projects.createOrCloneRunbookInDatabaseBySpace` | destructive | Create a new Runbook or clone an existing Runbook. |
| `runbooks.createOrCloneRunbookInDatabase_LegacyInferProjectBySpace` | destructive | Create a new Runbook or clone an existing Runbook. |
| `runbooks.getAllRunbooksBySpace` | read | Get a list of Runbooks. |
| `runbooks.modifyRunbookInDatabase_LegacyInferProjectBySpace` | destructive | Update an existing Runbook. |
| `runbooks.deleteRunbookInDatabase_LegacyInferProjectBySpace` | destructive | Delete an existing Runbook. |
| `runbooks.getRunbookEnvironmentsInDatabase_LegacyInferProjectBySpace` | read | Get a list of environments a Runbook can be run within, based on its EnvironmentScope. |
| `runbooks.getRunbookTemplateInDatabase_LegacyInferProjectBySpace` | read | Get all of the information necessary for creating or editing a Runbook Run for this Runbook (when you do not have a snapshot). |
| `runbooks.runRunbook_LegacyInferProjectBySpace` | destructive | Run the published version of this Runbook. |
| `runbooks.generateRunbookSnapshotTemplateInDatabase_LegacyInferProjectBySpace` | read | Get all of the information necessary for creating or editing a Snapshot for a Runbook. |
| `projects.getRunbookSnapshotsForProjectBySpace` | read | Get a paginated list of all of the Runbook Snapshots that belong to the given Project. |
| `projects.createRunbookSnapshotBySpace` | destructive | Create a Runbook Snapshot. |
| `runbooks.getRunbookSnapshotsForRunbook_LegacyInferProjectBySpace` | read | Get a paginated list of all of the Runbook Snapshots that belong to the given Runbook. |
| `runbookSnapshots.createRunbookSnapshot_LegacyInferProjectBySpace` | destructive | Create a Runbook Snapshot. |
| `runbookSnapshots.modifyRunbookSnapshot_LegacyInferProjectBySpace` | destructive | Modify a Runbook Snapshot. |
| `runbooksnapshots.deleteRunbookSnapshot_LegacyInferProjectBySpace` | destructive | Delete an existing Runbook Snapshot. |
| `runbookSnapshots.getRunbookSnapshotRunbookRunsBySpace` | read | Get the runbook runs for the given snapshot. |
| `runbookSnapshots.refreshRunbookSnapshotVariables_LegacyInferProjectBySpace` | destructive | Update the variable snapshots for a Runbook Snapshot. |
| `scopeduserroles.getScopedUserRolesBySpace` | read | List Scoped User Roles. |
| `scopeduserroles.createScopedUserRoleBySpace` | destructive | Create a scoped user role. |
| `scopeduserroles.getScopedUserRoleByIdBySpace` | read | Get a Scoped User Role by ID. |
| `scopeduserroles.modifyScopedUserRoleBySpace` | destructive | Modify a scoped user role. |
| `scopeduserroles.deleteScopedUserRoleBySpace` | destructive | Delete an existing Scoped User Role. |
| `spaces.searchSpaceBySpace` | read | Search in the supplied Octopus Deploy Space using the given keyword. |
| `subscriptions.getSubscriptionsBySpace` | read | Get a list of Subscriptions. |
| `subscriptions.createSubscriptionBySpace` | destructive | Create a new Subscription. |
| `subscriptions.getAllSubscriptionsBySpace` | read | Get all Subscriptions. |
| `subscriptions.getSubscriptionByIdBySpace` | read | Get a Subscription by ID. |
| `subscriptions.modifySubscriptionBySpace` | destructive | Update an existing Subscription. |
| `subscriptions.deleteSubscriptionBySpace` | destructive | Delete an existing Subscription. |
| `tagsets.createTagSetBySpace` | write | Create a new Tag Set. |
| `tagsets.getAllTagSetsBySpace` | read | Get a list of Tag Sets. |
| `tagsets.sortTagSetsBySpace` | destructive | Set TagSet sort order. |
| `tagsets.modifyTagSetBySpace` | destructive | Modify an existing Tag Set. |
| `tagsets.deleteTagSetBySpace` | destructive | Delete an existing Tag Set. |
| `tasks.createServerTaskBySpace` | destructive | Create a new Task. |
| `tasks.rerunServerTaskBySpace` | destructive | Create a new task and execute it, using a given task as the input. |
| `tasks.listServerTaskTypesBySpace` | read | List supported task types. |
| `tasks.abandonServerTaskBySpace` | destructive | Abandon a task that has stopped responding to cancellation. |
| `tasks.cancelServerTaskBySpace` | destructive | Mark the given task as canceled. |
| `tasks.getServerTaskDetailsBySpace` | read | Get a single task by ID, including the full task log as a tree of activity elements. |
| `tasks.prioritizeServerTaskBySpace` | destructive | Prioritize given task to the top of the Task Queue. |
| `tasks.getServerTaskQueuedBehindBySpace` | read | Get a list of tasks that this task is currently queued behind. |
| `tasks.modifyServerTaskStateBySpace` | destructive | Change the state of a task. |
| `teammembership.getTeamMembershipByUserIdBySpace_Legacy0` | read | Get a list of Team Memberships for a user. |
| `teammembership.getTeamMembershipPreviewBySpace` | destructive | Preview Users that would belong to the specified Team. |
| `users.getTeamMembershipByUserIdBySpace` | read | Get a list of Team Memberships for a user. |
| `teams.createTeamBySpace` | destructive | Create a new team. |
| `teams.getAllTeamsBySpace` | read | Get a list of Teams. |
| `teams.modifyTeamBySpace` | destructive | Modify an existing Team. |
| `teams.deleteTeamBySpace` | destructive | Delete an existing Team. |
| `teams.getTeamScopedUserRolesBySpace` | read | Get a list of a Team's Scoped User Roles. |
| `tenants.createTenantBySpace` | destructive | Create a new Tenant. |
| `tenants.getAllTenantsBySpace` | read | List all tenants. |
| `tenants.getTenantStatusBySpace` | read | Report back the status of multi-tenancy. |
| `tenants.testTenantTagBySpace` | read | Check tenants for matching tags. |
| `tenants.getTenantMissingVariablesBySpace` | read | Return a list of tenants who are missing required variables. |
| `tenants.modifyTenantBySpace` | destructive | Modify an existing Tenant. |
| `tenants.deleteTenantBySpace` | destructive | Delete an existing Tenant. |
| `tenants.getTenantLogoBySpace` | read | Get the logo associated with the Tenant. |
| `tenants.modifyTenantLogoBySpace` | destructive | Modify the logo associated with the tenant. |
| `tenants.modifyTenantLogoBySpaceUsingPut` | destructive | Modify the logo associated with the tenant. |
| `tenants.getVariablesByTenantIdBySpace` | read | Get variables associated with the provided tenant ID. |
| `tenants.modifyVariablesByTenantIdBySpace` | destructive | Create or Update the variables associated with the tenant. |
| `tenants.modifyVariablesByTenantIdBySpaceUsingPut` | destructive | Create or Update the variables associated with the tenant. |
| `tenants.getCommonVariablesByTenantIdBySpace` | read | Get the common variables associated with the tenant. |
| `tenants.modifyCommonVariablesByTenantIdBySpace` | destructive | Create or Update the common variables associated with the tenant. |
| `tenants.modifyCommonVariablesByTenantIdBySpaceUsingPut` | destructive | Create or Update the common variables associated with the tenant. |
| `tenants.getProjectVariablesByTenantIdBySpace` | read | Get the project variables associated with the tenant. |
| `tenants.modifyProjectVariablesByTenantIdBySpace` | destructive | Create or Update the project variables associated with the tenant. |
| `tenants.modifyProjectVariablesByTenantIdBySpaceUsingPut` | destructive | Create or Update the project variables associated with the tenant. |
| `tenantvariables.getAllTenantVariablesBySpace` | read | List all of the tenant variables in the supplied Octopus Deploy Space. The results will be sorted alphabetically by id. |
| `users.getUserPermissionsBySpace` | read | Get the user's permission information. |
| `projects.getProjectVariableSetInDatabaseBySpace` | read | Get variables for a project. |
| `projects.modifyProjectVariableSetInDatabaseBySpace` | destructive | Modify variables for the project. |
| `variables.getAllVariablesBySpace` | read | Get a list of Variable Sets. |
| `variables.getVariableNamesBySpace` | read | Get a list of Variable names. |
| `variables.getVariableSetPreviewBySpace` | read | Get a Variable Set preview. |
| `variables.getVariableSetBySpace` | read | Get a Variable Set by Id. |
| `variables.modifyVariableSetBySpace` | destructive | Update a Variable Set. |
| `workerpools.createWorkerPoolBySpace` | destructive | Create a new Worker Pool. |
| `workerpools.getAllWorkerPoolsBySpace` | read | Get a list of Worker Pools. |
| `workerpools.getDynamicWorkerTypesBySpace` | read | List the available Worker Types for the Dynamic Worker Pool. |
| `workerpools.sortWorkerPoolsBySpace` | destructive | Takes an array of work pool IDs as the request body, uses the order of items in the array to sort the worker pools on the server. |
| `workerpools.getWorkerPoolsSummaryBySpace` | read | List all worker pools, including a summary of worker information. |
| `workerpools.getWorkerPoolSupportedTypesBySpace` | read | Get the available Worker Pool types. |
| `workerpools.modifyWorkerPoolBySpace` | destructive | Modify an existing worker pool. |
| `workerpools.deleteWorkerPoolBySpace` | destructive | Delete an existing Worker Pool. |
| `workerpools.getWorkersByWorkerPoolBySpace` | read | Get a list of WorkerResources for the given WorkerPoolResource. |
| `workers.createWorkerBySpace` | destructive | Create a new worker. |
| `workers.getAllWorkersBySpace` | read | Get a list of Workers. |
| `workers.getWorkersV2BySpace` | read | List Workers. |
| `workers.modifyWorkerBySpace` | destructive | Modify an existing worker machine. |
| `workers.deleteWorkerBySpace` | destructive | Delete an existing Worker. |
| `workers.getWorkerConnectionStatusBySpace` | read | Get the status of the network connection between the Octopus server and a worker. |
| `workertaskleases.getWorkerTaskLeasesBySpace` | read | Get WorkerTaskLeases. |
| `users.generateAccessToken` | destructive | Create an access token for the current user. |
| `spaces.modifySpaceIconBySpace` | destructive | Modify the logo of a Space to be a specified icon. |
| `users.postAzureADUserAuthentication` | destructive | Post azure aduser authentication. |
| `users.postGenericOidcUserAuthentication` | destructive | Post generic oidc user authentication. |
| `users.postGoogleAppsUserAuthentication` | destructive | Post google apps user authentication. |
| `users.postOctopusIDUserAuthentication` | destructive | Post octopus iduser authentication. |
| `users.postOktaUserAuthentication` | destructive | Post okta user authentication. |
| `users.getAzureADUserAuthenticatedPkce` | read | Get azure aduser authenticated pkce. |
| `users.postAzureADUserAuthenticated` | destructive | Post azure aduser authenticated. |
| `users.getGenericOidcUserAuthenticatedPkce` | read | Get generic oidc user authenticated pkce. |
| `users.postGenericOidcUserAuthenticated` | destructive | Post generic oidc user authenticated. |
| `users.getGoogleAppsUserAuthenticatedPkce` | read | Get google apps user authenticated pkce. |
| `users.postGoogleAppsUserAuthenticated` | destructive | Post google apps user authenticated. |
| `users.getOctopusIDUserAuthenticatedPkce` | read | Get octopus iduser authenticated pkce. |
| `users.getOktaUserAuthenticatedPkce` | read | Get okta user authenticated pkce. |
| `users.postOktaUserAuthenticated` | destructive | Post okta user authenticated. |
| `serverstatus.getServerStatus` | read | Get the status of Octopus Server. |
| `serverstatus.getServerDocumentCounts` | read | Get counts of documents in the server. |
| `serverstatus.triggerGarbageCollection` | destructive | Force a GC collect. |
| `serverstatus.triggerGarbageCollectionV1` | destructive | Force a GC collect. |
| `serverstatus.getServerStatusHealth` | read | Get the general health of Octopus Server. |
