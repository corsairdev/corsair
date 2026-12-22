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
| `actionTemplates.list` | read | Get a list of Action Templates. |
| `actionTemplates.get` | read | Get an Action Template by ID. |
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
| `libraryVariableSets.list` | read | List Library Variable Sets. |
| `libraryVariableSets.get` | read | Get a Library Variable Set by ID. |
| `lifecycles.list` | read | List Lifecycles. |
| `lifecycles.get` | read | Get a specific Lifecycle. |
| `machinePolicies.list` | read | List Machine Policies. |
| `machinePolicies.get` | read | Get a Machine Policy by ID. |
| `packages.list` | read | Get the built in packages. |
| `packages.get` | read | Return package information for the specified package id. |
| `projectGroups.list` | read | List Project Groups. |
| `projectGroups.get` | read | Get a Project Group by ID. |
| `projects.list` | read | List Projects. |
| `projects.get` | read | Get a Project by ID or slug. |
| `projectTriggers.list` | read | Get a list of Project Triggers. |
| `projectTriggers.get` | read | Get a Project Trigger by ID. |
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
| `tagSets.list` | read | Get a list of Tag Sets. |
| `tagSets.get` | read | Get a Tag Set by ID. |
| `tasks.list` | read | List all of the tasks in the supplied Octopus Deploy Space. The results will be sorted from newest to oldest. |
| `tasks.get` | read | Get a single Task by ID. |
| `teams.list` | read | Get a list of Teams. |
| `teams.get` | read | Get a Team by ID. |
| `tenants.list` | read | Get a list of tenants. |
| `tenants.get` | read | Get a tenant by it's Id. |
| `users.list` | read | Get a list of Users. |
| `users.get` | read | Get a User by ID. |
| `workerPools.list` | read | Get a list of Worker Pools. |
| `workerPools.get` | read | Get a Worker Pool by ID. |
| `workers.list` | read | List Workers. |
| `workers.get` | read | Get a Worker by ID. |
| `deployments.create` | destructive | Create a deployment in the selected space. |
| `releases.create` | destructive | Create a release in the selected space. |
| `accounts.get` | read | Get a list of accounts. |
| `accounts.create` | destructive | Create a new account - of the type defined by body content. |
| `accounts.getAllAccounts` | read | Get a list of Accounts. |
| `accounts.update` | destructive | Modify the account identified by the accoutId. |
| `accounts.getById` | read | Get an Account by ID. |
| `accounts.delete` | destructive | Delete an existing Account. |
| `accounts.getCertificate` | read | Retrieve the public key portion of the account's associated certificate, if present. |
| `accounts.getAzureResourceGroupsList` | read | List the Resource Groups associated with an Azure account. |
| `accounts.getAzureStorageAccountsList` | read | List the storage accounts associated with an Azure account. |
| `accounts.getUsage` | read | List projects and deployments which are using an account. |
| `accounts.getAzureWebSitesList` | read | List the websites associated with an Azure account. |
| `actionTemplates.create` | write | Create an Action Template. |
| `actionTemplates.getAllActionTemplates` | read | Get all Action Templates. |
| `actionTemplates.getCategories` | read | Get a list of Action Template categories. |
| `actionTemplates.search` | read | List all available action templates. |
| `actionTemplates.update` | write | Modify an existing action template. |
| `actionTemplates.delete` | destructive | Delete an existing Action Template and all its versions. |
| `actionTemplates.updateActions` | destructive | Update deployment and runbook actions to a specific version of the action template. |
| `actionTemplates.getLogo` | read | Get the logo associated with the latest version of action template. |
| `actionTemplates.updateLogo` | write | Update the action template logo. |
| `actionTemplates.getUsages` | read | Get usages for an Action Template. |
| `actionTemplates.getAllActionTemplateVersions` | read | Get all versions of an Action Template. |
| `approvalRules.list` | read | Get a list of Approval rules. |
| `approvalRules.create` | destructive | Creates a new approval rule in the specified Octopus Deploy space. |
| `approvalRules.get` | read | Gets an ApprovalRuleResource by ID. |
| `approvalRules.update` | destructive | Modifies an existing approval rule in the specified Octopus Deploy space. |
| `approvalRules.delete` | destructive | Deletes an existing ApprovalRule. |
| `servertaskapprovals.listApprovals` | read | Get a list of all approvals for a server task approval. |
| `servertaskapprovals.createApproval` | destructive | Create a new Approval. |
| `artifacts.create` | write | Create a new artifact. |
| `artifacts.update` | write | Modify an existing artifact. |
| `artifacts.delete` | destructive | Delete an existing Artifact. |
| `artifacts.getContent` | read | Download artifact content. |
| `artifacts.updateContent` | destructive | Upload artifact content. |
| `buildInformation.getAllBuildInformation` | read | List build information for a package. |
| `buildInformation.create` | write | Create or update a specific build information record describing the vcs information for a given package. |
| `buildInformation.bulkDeleteBuildInformation` | destructive | Bulk delete specific Build Information records. |
| `buildInformation.get` | read | Retrieve a specific build information record describing the vcs information for a given package. |
| `buildInformation.delete` | destructive | Delete a specific Build Information record. |
| `certificates.create` | destructive | Create a new certificate. |
| `certificates.getAllCertificates` | read | List all Certificates (unpaginated). |
| `certificates.createSelfSignedCertificate` | destructive | Create a self-signed Certificate. |
| `certificates.getV` | read | List Certificates. |
| `certificates.update` | destructive | Modify a certificate by ID. |
| `certificates.delete` | destructive | Delete an existing Certificate. |
| `certificates.archiveCertificate` | destructive | Archive an existing Certificate. |
| `certificates.export` | read | Export the certificate. |
| `certificates.replace` | destructive | Replace an existing Certificate with another. |
| `certificates.unarchiveCertificate` | destructive | Unarchive an existing archived Certificate. |
| `certificates.getUsages` | read | Get the usages of a certificate. |
| `channels.getAllChannels` | read | Get a list of Channels. |
| `channels.testChannelVersionRules` | read | Perform Channel version rule test against provided Package version. |
| `projects.getChannels` | read | Get a list of ChannelResources for the given ProjectResource. |
| `projects.createChannel` | write | Create a Channel. |
| `dashboard.get` | read | Return information required to render the Octopus dashboard. |
| `dashboard.getDynamicDashboard` | read | Return the information required to render the dynamic dashboard. Deprecated. |
| `dashboardConfiguration.get` | read | Get dashboard configuration. |
| `dashboardConfiguration.update` | write | Modify dashboard configuration. |
| `deployments.createFreezeOverride` | destructive | Override a deployment freeze to create a deployment. |
| `deploymentprocesses.getReleaseSnapshotTemplate` | read | Get a Release Snapshot Template. |
| `projects.getDeploymentProcess` | read | Get the deployment process for a project. |
| `projects.updateDeploymentProcess` | destructive | Modify a deployment process. |
| `deployments.delete` | destructive | Delete an existing Deployment. |
| `projects.getDeploymentSettings` | read | Get deployment settings by ID. |
| `projects.updateDeploymentSettings` | destructive | Modify deployment settings. |
| `machines.createDeploymentTarget` | destructive | Create a MachineResource. |
| `machines.getAllDeploymentTargets` | read | Get a list of Deployment Targets. |
| `machines.getDeploymentTargetsSummary` | read | Summarise deployment targets and their health by deployment target type. |
| `machines.getDeploymentTargetsV` | read | List machines sorted by health status. |
| `machines.deleteDeploymentTarget` | destructive | Delete an existing Deployment Target. |
| `machines.getLatestDeploymentPerProjectForDeploymentTarget` | read | Get a list of the latest deployments by project for the given Deployment Target. |
| `machines.getTasksForDeploymentTarget` | read | Get a list of Tasks for the given Deployment Target. |
| `machines.updateDeploymentTarget` | destructive | Modify an existing Deployment Target (identified by ID). |
| `machines.getVariablesScopedToSingleDeploymentTarget` | read | List all the variable set names (projects and library variable sets) that have variables that are scoped to only the given machine. |
| `deploymenttargettags.getDeploymentTargetTags` | read | Get DeploymentTargetTags by DeploymentTargetTag IDs and Machine ID (deployment target ID). |
| `deploymenttargettags.createDeploymentTargetTag` | write | Create a new DeploymentTargetTag. |
| `deploymentTargetTags.getByTag` | read | Get a DeploymentTargetTag by ID or Slug. |
| `deploymenttargettags.deleteDeploymentTargetTag` | destructive | Delete a DeploymentTargetTag. |
| `environments.create` | write | Create a new environment. |
| `environments.getAllEnvironments` | read | Get a list of Environments. |
| `environments.sortEnvironments` | write | Set Environment sort order. |
| `environments.getSummary` | read | List all environments, including a summary of machine information. |
| `environments.getSummaryV` | read | List all environments, including a summary of machine information. |
| `environments.getV` | read | List environments including Ephemeral. |
| `environments.update` | destructive | Modify an existing environment. |
| `environments.getMetadata` | read | Get the environment custom settings metadata from the extensions. |
| `environments.getVariablesScopedToSingleEnvironment` | read | List all the variable set names (projects and library variable sets) that have variables that are scoped to only the given environment. |
| `environments.deleteDeploymentEnvironment` | destructive | Delete an existing Environment. |
| `environments.getMachines` | read | Return the list of machines in an environment that matches the filters requested by the user. |
| `environments.getDeploymentEnvironmentV` | read | Get a specific Static, Parent or Ephemeral Environment by ID. |
| `projects.getEnvironments` | read | List environments available for a project. |
| `events.get` | read | List Events. |
| `events.getAgents` | read | List Event Agents. |
| `events.getCategories` | read | List Event Categories. |
| `events.getDocumentTypes` | read | List Document Types. |
| `events.getGroups` | read | List Event Groups. |
| `events.getById` | read | Get a single event by ID. |
| `feeds.create` | destructive | Create a feed. |
| `feeds.getAllFeeds` | read | Get all Feeds. |
| `feeds.getStats` | read | Get all feed statistics. |
| `feeds.update` | destructive | Modify a feed by ID. |
| `feeds.delete` | destructive | Delete an existing Feed. |
| `github.getGitHubAppConnections` | read | Get GitHub App connections for the space. |
| `github.createGitHubAppConnection` | destructive | Create a new GitHub App connection for an installation. |
| `github.getGitHubAppConnection` | read | Get a single GitHub app connection by id. |
| `github.updateGitHubAppConnection` | destructive | Update a GitHub App connection with a new set of repositories. |
| `github.deleteGitHubAppConnection` | destructive | Delete a GitHub App Connection. |
| `github.getGitHubAppInstallationsForUser` | read | Get a list of GitHub organisations accessible to the current GitHub OAuth user. Request will fail if the user does not have a valid GitHub OAuth token. |
| `insights.getReports` | read | Get a list of Insights Reports. |
| `insights.createReport` | write | Create an Insights Report. |
| `insights.getReport` | read | Get an Insights Report by ID. |
| `insights.updateReport` | write | Update an existing Insights Report. |
| `insights.deleteReport` | destructive | Delete an Insights Report by ID. |
| `interruptions.getResponsibleUser` | read | Get the User that is currently responsible for this Interruption (if any). |
| `interruptions.takeResponsibility` | write | Allow the current user to take responsibility for this interruption. |
| `interruptions.submitInterruption` | destructive | Submit a dictionary of form values for the interruption. |
| `users.createInvitation` | destructive | Create an invitation to allow a new person to join this Octopus instance. |
| `users.getInvitation` | read | Get an Invitation by ID. |
| `libraryVariableSets.create` | write | Create a new library variable set. |
| `libraryVariableSets.getAllLibraryVariableSets` | read | Get a list of Library Variable Sets (unpaginated). |
| `libraryVariableSets.update` | destructive | Modify an existing library variable set. |
| `libraryVariableSets.delete` | destructive | Delete an existing Library Variable Set. |
| `libraryVariableSets.getUsage` | read | List projects and deployments which are using an library variable set. |
| `lifecycles.create` | write | Create a new Lifecycle. |
| `lifecycles.getAllLifecycles` | read | List all the lifecycles in the supplied Octopus Deploy Space. |
| `lifecycles.getPreviews` | read | Get a list of Lifecycle previews. |
| `lifecycles.update` | destructive | Modify a Lifecycle. |
| `lifecycles.delete` | destructive | Delete an existing Lifecycle. |
| `lifecycles.getPreview` | read | Get a Lifecycle preview by Lifecycle id. |
| `lifecycles.getProjectsByLifecycle` | read | Get all projects that use this lifecycle. |
| `machinePolicies.create` | destructive | Create a new Machine Policy. |
| `machinePolicies.getAllMachinePolicies` | read | Get a list of Machine Policies. |
| `machinePolicies.getTemplate` | read | Get a template for a new Machine Policy, which includes any defaults. |
| `machinePolicies.update` | destructive | Modify an existing Machine Policy. |
| `machinePolicies.delete` | destructive | Delete the specified Machine Policy. |
| `machinePolicies.getMachines` | read | Get a paginated list of the machines that belong to the given Machine Policy. |
| `machinePolicies.getWorkers` | read | Get a paginated list of the workers that belong to the given Machine Policy. |
| `machineroles.getAllMachineRoles` | read | Get all machine roles that have been defined in this Octopus installation. |
| `machines.getConnection` | read | Get the status of the network connection between the Octopus server and a machine. |
| `nuget.uploadNugetPackage` | destructive | Push packages to this endpoint using NuGet.exe or compatible tools. |
| `observability.registerKubernetesMonitor` | destructive | Register and trusts new Kubernetes Monitor. |
| `observability.getKubernetesMonitor` | read | Get a Kubernetes Monitor by ID. |
| `observability.deleteKubernetesMonitor` | destructive | Delete a Kubernetes Monitor by ID. |
| `feeds.getPackages` | read | List packages according to specified search criteria. |
| `packages.bulkDeletePackages` | destructive | Bulk delete Packages. |
| `packages.listNotes` | read | Request a list of Release Notes for the specified Packages. |
| `packages.delete` | destructive | Delete the specified Package. |
| `parentEnvironments.create` | destructive | Create a new parent environment. |
| `parentEnvironments.update` | destructive | Modify an existing parent environment. |
| `parentEnvironments.get` | read | Get a specific Parent Environment. |
| `parentEnvironments.delete` | destructive | Delete an existing Parent Environment. |
| `processtemplates.getProcessTemplateByVersionMask` | read | Retrieve a single process template and its version by version mask. |
| `progression.getRunbookProgressionTaskRuns` | read | List Runbook Dashboard Items. |
| `progression.getRunbookProgression` | read | Get the progress of a runbook in the environment lifecycle. |
| `projects.getProgression` | read | Get the progress of a release in the environment lifecycle. |
| `projectGroups.create` | write | Create a new project group. |
| `projectGroups.getAllProjectGroups` | read | List Project Groups (unpaginated). |
| `projectGroups.update` | write | Modify an existing project group. |
| `projectGroups.delete` | destructive | Delete an existing Project Group. |
| `projectGroups.getProjects` | read | Get a paginated list of the Projects that belong to the given Project Group. |
| `projects.create` | write | Create a new project. |
| `projects.getAllProjects` | read | List Projects (unpaginated). |
| `projects.getLogo` | read | Get the logo associated with the project. |
| `projects.update` | write | Modify an existing Project. |
| `projects.delete` | destructive | Delete an existing Project. |
| `projects.updateLogo` | write | Update the logo associated with the project. |
| `projects.getSettingsMetadata` | read | Get the custom settings metadata from the extensions. |
| `projects.getSummary` | read | Get a summary of project-specific information. |
| `projects.getByIdOrSlug` | read | Get a Project by ID or slug. |
| `projects.getTriggers` | read | Get Project Triggers within a given Project. |
| `projects.createTrigger` | destructive | Create a new project trigger. |
| `proxies.get` | read | Get a list of Proxies. |
| `proxies.create` | destructive | Create a Proxy in the specified Space. |
| `proxies.getAllProxies` | read | Get a list of Proxies. |
| `proxies.getById` | read | Get a Proxy by ID. |
| `proxies.update` | destructive | Modify the specified Proxy in the specified Space. |
| `proxies.delete` | destructive | Delete an existing Proxy by Id. |
| `projects.getReleases` | read | List all of the releases that belong to the given Project. |
| `releases.update` | destructive | Update an existing Release. |
| `releases.delete` | destructive | Delete an existing release, along with all of the deployments, tasks and other associated resources belonging to the release. |
| `releases.getDefects` | read | Get all defects for a release. |
| `releases.createDefect` | write | Record defect in a release. |
| `releases.getDeployments` | read | List all of the Deployments that belong to the given Release. |
| `releases.getMissingPackages` | read | Get the list of Packages that are missing from the built-in feed for a release. |
| `releases.getProgression` | read | Get all of the information necessary for creating or editing a deployment for this release. |
| `releases.updateNotes` | write | Update the release notes on an existing Release. |
| `releases.updateVariablesSnapshot` | destructive | Update the Variable Snapshot for a Release. |
| `reporting.getDeploymentsXmlReport` | read | Get an XML report of deployments. |
| `retentionPolicies.getDefaultRetentionPolicyByType` | read | Get the configured default retention policies for the given retention type. |
| `retentionPolicies.updateDefaultRetentionPolicy` | destructive | Modify a default retention policy. |
| `projects.getRunbookProcessesWithProjectId` | read | Get a list of Runbook Processes. |
| `runbookProcesses.get` | read | Get a list of Runbook Processes. |
| `runbookProcesses.getRunbookProcess` | read | Get the runbook process for the given ID. |
| `projects.getRunbookRuns` | read | Get a list of Runbook Runs. |
| `projects.createRunbookRun` | destructive | Create a new Runbook Run. |
| `runbookruns.deleteRunbookRun` | destructive | Delete an existing Runbook Run. |
| `projects.getRunbooks` | read | Get a paginated list of the Runbooks that belong to the given Project. |
| `projects.createOrCloneRunbook` | write | Create a new Runbook or clone an existing Runbook. |
| `runbooks.getAllRunbooks` | read | Get a list of Runbooks. |
| `projects.getRunbookSnapshots` | read | Get a paginated list of all of the Runbook Snapshots that belong to the given Project. |
| `projects.createRunbookSnapshot` | write | Create a Runbook Snapshot. |
| `runbookSnapshots.getRunbookRuns` | read | Get the runbook runs for the given snapshot. |
| `scopedUserRoles.get` | read | List Scoped User Roles. |
| `scopedUserRoles.create` | destructive | Create a scoped user role. |
| `scopedUserRoles.getById` | read | Get a Scoped User Role by ID. |
| `scopedUserRoles.update` | destructive | Modify a scoped user role. |
| `scopedUserRoles.delete` | destructive | Delete an existing Scoped User Role. |
| `spaces.search` | read | Search in the supplied Octopus Deploy Space using the given keyword. |
| `subscriptions.get` | read | Get a list of Subscriptions. |
| `subscriptions.create` | destructive | Create a new Subscription. |
| `subscriptions.getAllSubscriptions` | read | Get all Subscriptions. |
| `subscriptions.getById` | read | Get a Subscription by ID. |
| `subscriptions.update` | destructive | Update an existing Subscription. |
| `subscriptions.delete` | destructive | Delete an existing Subscription. |
| `tagSets.create` | write | Create a new Tag Set. |
| `tagSets.getAllTagSets` | read | Get a list of Tag Sets. |
| `tagSets.sortTagSets` | write | Set TagSet sort order. |
| `tagSets.update` | write | Modify an existing Tag Set. |
| `tagSets.delete` | destructive | Delete an existing Tag Set. |
| `tasks.createServerTask` | destructive | Create a new Task. |
| `tasks.rerunServerTask` | destructive | Create a new task and execute it, using a given task as the input. |
| `tasks.listServerTaskTypes` | read | List supported task types. |
| `tasks.abandonServerTask` | destructive | Abandon a task that has stopped responding to cancellation. |
| `tasks.cancelServerTask` | destructive | Mark the given task as canceled. |
| `tasks.getServerTaskDetails` | read | Get a single task by ID, including the full task log as a tree of activity elements. |
| `tasks.prioritizeServerTask` | destructive | Prioritize given task to the top of the Task Queue. |
| `tasks.getServerTaskQueuedBehind` | read | Get a list of tasks that this task is currently queued behind. |
| `tasks.updateServerTaskState` | destructive | Change the state of a task. |
| `teams.getMembershipPreview` | read | Preview Users that would belong to the specified Team. |
| `users.getTeamMembershipByUserId` | read | Get a list of Team Memberships for a user. |
| `teams.create` | destructive | Create a new team. |
| `teams.getAllTeams` | read | Get a list of Teams. |
| `teams.update` | destructive | Modify an existing Team. |
| `teams.delete` | destructive | Delete an existing Team. |
| `teams.getScopedUserRoles` | read | Get a list of a Team's Scoped User Roles. |
| `tenants.create` | write | Create a new Tenant. |
| `tenants.getAllTenants` | read | List all tenants. |
| `tenants.getStatus` | read | Report back the status of multi-tenancy. |
| `tenants.testTenantTag` | read | Check tenants for matching tags. |
| `tenants.getMissingVariables` | read | Return a list of tenants who are missing required variables. |
| `tenants.update` | destructive | Modify an existing Tenant. |
| `tenants.delete` | destructive | Delete an existing Tenant. |
| `tenants.getLogo` | read | Get the logo associated with the Tenant. |
| `tenants.updateLogo` | write | Modify the logo associated with the tenant. |
| `tenants.getVariables` | read | Get variables associated with the provided tenant ID. |
| `tenants.updateVariables` | destructive | Create or Update the variables associated with the tenant. |
| `tenants.getCommonVariables` | read | Get the common variables associated with the tenant. |
| `tenants.updateCommonVariables` | destructive | Create or Update the common variables associated with the tenant. |
| `tenants.getProjectVariables` | read | Get the project variables associated with the tenant. |
| `tenants.updateProjectVariables` | destructive | Create or Update the project variables associated with the tenant. |
| `tenantvariables.getAllTenantVariables` | read | List all of the tenant variables in the supplied Octopus Deploy Space. The results will be sorted alphabetically by id. |
| `users.getPermissions` | read | Get the user's permission information. |
| `projects.getVariableSet` | read | Get variables for a project. |
| `projects.updateVariableSet` | destructive | Modify variables for the project. |
| `variables.getAllVariables` | read | Get a list of Variable Sets. |
| `variables.getNames` | read | Get a list of Variable names. |
| `variables.getSetPreview` | read | Get a Variable Set preview. |
| `variables.getSet` | read | Get a Variable Set by Id. |
| `variables.updateSet` | destructive | Update a Variable Set. |
| `workerPools.create` | write | Create a new Worker Pool. |
| `workerPools.getAllWorkerPools` | read | Get a list of Worker Pools. |
| `workerPools.getDynamicWorkerTypes` | read | List the available Worker Types for the Dynamic Worker Pool. |
| `workerPools.sortWorkerPools` | write | Takes an array of work pool IDs as the request body, uses the order of items in the array to sort the worker pools on the server. |
| `workerPools.getSummary` | read | List all worker pools, including a summary of worker information. |
| `workerPools.getSupportedTypes` | read | Get the available Worker Pool types. |
| `workerPools.update` | destructive | Modify an existing worker pool. |
| `workerPools.delete` | destructive | Delete an existing Worker Pool. |
| `workerPools.getWorkersByWorkerPool` | read | Get a list of WorkerResources for the given WorkerPoolResource. |
| `workers.create` | destructive | Create a new worker. |
| `workers.getAllWorkers` | read | Get a list of Workers. |
| `workers.getV` | read | List Workers. |
| `workers.update` | destructive | Modify an existing worker machine. |
| `workers.delete` | destructive | Delete an existing Worker. |
| `workers.getConnectionStatus` | read | Get the status of the network connection between the Octopus server and a worker. |
| `workertaskleases.getWorkerTaskLeases` | read | Get WorkerTaskLeases. |
| `spaces.updateIcon` | write | Modify the logo of a Space to be a specified icon. |
| `serverStatus.get` | read | Get the status of Octopus Server. |
| `serverStatus.getServerDocumentCounts` | read | Get counts of documents in the server. |
| `serverStatus.triggerGarbageCollection` | destructive | Force a GC collect. |
| `serverStatus.getHealth` | read | Get the general health of Octopus Server. |
