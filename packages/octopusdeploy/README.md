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

Use HTTPS or loopback HTTP. Call `spaces.list` to find the space ID. For paginated resources, advance skip by take. Supply IDs from the same space when deploying. A deployment can run production scripts. Inspect tasks before retrying a timed-out deployment.  Operations with a separate approval path reject the sensitive settings in the basic call. See each operation description for the matching action. File inputs accept public URLs or base64 content with an optional filename up to 256 MiB. The response limit is 256 MiB. File content is inline up to 680,000 bytes. Larger files use a file ID when the host provides storage, or contentOmitted otherwise. Paste the deployment root or the dashboard link with its #/ path. On Octopus Cloud the /app suffix is removed automatically.

[API reference](https://octopus.com/docs/api-and-integration/api/how-to-create-an-api-key)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `users.current` | read | Get information about the current user. |
| `actionTemplates.list` | read | Lists all of the Action Templates in the supplied Octopus Deploy Space. |
| `actionTemplates.get` | read | Get an Action Template by ID. |
| `artifacts.list` | read | Lists all of the artifacts in the supplied Octopus Deploy Space, from all releases. |
| `artifacts.get` | read | Get an Artifact by ID. |
| `certificates.list` | read | List X.509 certificates managed by Octopus. |
| `certificates.get` | read | Get a Certificate by ID or Thumbprint. |
| `deploymentprocesses.list` | read | Lists all the deployment processes in the supplied Octopus Deploy Space, sorted by Id. |
| `deploymentprocesses.get` | read | Get a specific snapshotted version of a deployment process. |
| `deployments.list` | read | Lists all of the Deployments in the supplied Space. |
| `deployments.get` | read | Get a Deployment by ID. |
| `machines.list` | read | List all the registered machines in the supplied Octopus Deploy Space, from all environments. |
| `machines.get` | read | Get an existing Deployment Target. |
| `environments.list` | read | Lists all of the environments in the supplied Octopus Deploy Space. |
| `environments.get` | read | Get a specific Deployment Environment. |
| `feeds.list` | read | Get a list of feeds. |
| `feeds.get` | read | Get a feed resource by ID. |
| `interruptions.list` | read | List interruptions for user attention. |
| `interruptions.get` | read | Get an Interruption by ID. |
| `libraryVariableSets.list` | read | List all the library variable sets in the supplied Octopus Deploy Space. |
| `libraryVariableSets.get` | read | Get a Library Variable Set by ID. |
| `lifecycles.list` | read | List the Lifecycles in the supplied Octopus Deploy Space in pages. |
| `lifecycles.get` | read | This request does not support getting Lifecycles that belong to Templated Projects. |
| `machinePolicies.list` | read | Get a paginated list of the Machine Policies in the supplied Octopus Deploy Space. |
| `machinePolicies.get` | read | Get a Machine Policy by ID. |
| `packages.list` | read | Get the built in packages. |
| `packages.get` | read | Return package information for the specified package id. |
| `projectGroups.list` | read | Get a paginated list of the Project Groups in the supplied Octopus Deploy Space. |
| `projectGroups.get` | read | Get a Project Group by ID. |
| `projects.list` | read | List all the projects in the supplied Octopus Deploy Space, from all project groups. |
| `projects.get` | read | Get a Project by ID or slug. |
| `projectTriggers.list` | read | Gets all the Project Triggers in the supplied Octopus Deploy Space, sorted by Id. |
| `projectTriggers.get` | read | Get a Project Trigger by ID. |
| `releases.list` | read | Lists all of the Releases in the supplied Octopus Deploy Space, from all projects. |
| `releases.get` | read | Get a Release by ID. |
| `runbookRuns.list` | read | Lists all of the runbookRuns in the supplied Octopus Deploy Space, from projects, snapshots and environments accessible by the current user. |
| `runbookRuns.get` | read | Get a Runbook Run by ID. |
| `runbooks.list` | read | Gets a paginated list of the Runbooks in the supplied Octopus Deploy Space (sorted by name). |
| `runbooks.get` | read | Get a Runbook by ID. |
| `runbookSnapshots.list` | read | Gets a paginated list of the runbook snapshots in the supplied Octopus Deploy Space, from all projects. |
| `runbookSnapshots.get` | read | Get a Runbook Snapshot by ID. |
| `spaces.list` | read | Lists all of the Spaces in the supplied Octopus Deploy Space. |
| `spaces.get` | read | Get a Space by ID. |
| `tagSets.list` | read | Lists all of the Tag Sets in the supplied Octopus Deploy Space. |
| `tagSets.get` | read | Get a Tag Set by ID. |
| `tasks.list` | read | List all of the tasks in the supplied Octopus Deploy Space. |
| `tasks.get` | read | Get a single Task by ID. |
| `teams.list` | read | List teams in the specified space. |
| `teams.get` | read | Get a Team by ID. |
| `tenants.list` | read | Lists all of the tenants in the supplied Octopus Deploy Space. |
| `tenants.get` | read | Get a tenant by it's Id. |
| `users.list` | read | Lists all of the Users in the current Octopus Deploy instance, from all Teams. |
| `users.get` | read | Get a User by ID. |
| `workerPools.list` | read | Lists the name and ID of of the Worker Pools in the supplied Octopus Deploy Space. |
| `workerPools.get` | read | Get a Worker Pool by ID. |
| `workers.list` | read | List all of the registered worker machines in the supplied Octopus Deploy Space. |
| `workers.get` | read | Get a Worker by ID. |
| `deployments.create` | destructive | Deploy a release. Pass prompted variable values in FormValues and select machines or actions as needed. |
| `releases.create` | destructive | Create a release. Supply VersionControlReference for projects that store their configuration in Git. |
| `accounts.get` | read | Lists accounts in the supplied Octopus Deploy Space in pages. |
| `accounts.create` | destructive | Create a new account - of the type defined by body content. |
| `accounts.getAllAccounts` | read | Lists all of the accounts in the supplied Octopus Deploy Space. |
| `accounts.update` | destructive | Replace the account. Copy Id from the read response into AccountId in the request body. Supply the account settings in Details. |
| `accounts.getById` | read | Get an Account by ID. |
| `accounts.delete` | destructive | Delete an existing Account. |
| `accounts.getCertificate` | read | Download the certificate as a file. |
| `accounts.getAzureResourceGroupsList` | read | List the Resource Groups associated with an Azure account. |
| `accounts.getAzureStorageAccountsList` | read | List the storage accounts associated with an Azure account. |
| `accounts.getUsage` | read | List projects and deployments which are using an account. |
| `accounts.getAzureWebSitesList` | read | List the websites associated with an Azure account. |
| `actionTemplates.create` | write | Create an Action Template. |
| `actionTemplates.getAllActionTemplates` | read | Lists the all of the action templates in the supplied Octopus Deploy Space. |
| `actionTemplates.getCategories` | read | Get a list of Action Template categories. |
| `actionTemplates.search` | read | Lists all the Action Templates in the supplied Octopus Deploy Space that fit the search criteria. |
| `actionTemplates.update` | destructive | Modify an existing action template. |
| `actionTemplates.delete` | destructive | Delete an existing Action Template and all its versions. |
| `actionTemplates.updateActions` | destructive | Update deployment and runbook actions to a specific version of the action template. |
| `actionTemplates.getLogo` | read | Download the logo as a file. |
| `actionTemplates.updateLogo` | write | Updates the logo associated with the latest version of the action template. |
| `actionTemplates.getUsages` | read | Gets a list of all steps/deployment processes that use a given action template. |
| `actionTemplates.getAllActionTemplateVersions` | read | Get all versions of an Action Template. |
| `approvalRules.list` | read | Lists all of the approval rules in the supplied Octopus Deploy Space. |
| `approvalRules.create` | destructive | Creates a new approval rule in the specified Octopus Deploy space. |
| `approvalRules.get` | read | Gets an ApprovalRule by ID. |
| `approvalRules.update` | destructive | Modifies an existing approval rule in the specified Octopus Deploy space. |
| `approvalRules.delete` | destructive | Deletes an existing ApprovalRule. |
| `servertaskapprovals.listApprovals` | read | Get a list of all approvals for a server task approval. |
| `servertaskapprovals.createApproval` | destructive | Create a new Approval. |
| `artifacts.create` | write | Creates a new artifact. |
| `artifacts.update` | destructive | Modify an existing artifact. |
| `artifacts.delete` | destructive | Delete an existing Artifact. |
| `artifacts.getContent` | read | Get the content associated with an artifact. Returns a file. |
| `artifacts.updateContent` | destructive | Sets the content associated with an artifact. |
| `buildInformation.getAllBuildInformation` | read | Retrieve a list of build information records describing the vcs information for a given package. |
| `buildInformation.create` | write | Create or update a specific build information record describing the vcs information for a given package. Use buildInformation.overwrite for Replace, OverwriteMode. |
| `buildInformation.bulkDeleteBuildInformation` | destructive | Bulk delete specific Build Information records. |
| `buildInformation.get` | read | Retrieve a specific build information record describing the vcs information for a given package. |
| `buildInformation.delete` | destructive | Delete a specific Build Information record. |
| `certificates.create` | destructive | Adds a new certificate. |
| `certificates.getAllCertificates` | read | Lists X.509 certificates managed by Octopus. |
| `certificates.createSelfSignedCertificate` | destructive | Create a self-signed Certificate. |
| `certificates.getV` | read | List the X.509 certificates in the supplied Octopus Deploy Space in pages. |
| `certificates.update` | destructive | Modifies an existing certificate. |
| `certificates.delete` | destructive | Delete an existing Certificate. |
| `certificates.archiveCertificate` | destructive | Archive an existing Certificate. |
| `certificates.export` | read | Export the public certificate only. Private key export is disabled. |
| `certificates.replace` | destructive | Replace an existing Certificate with another. |
| `certificates.unarchiveCertificate` | write | Unarchive an existing archived Certificate. |
| `certificates.getUsages` | read | Get the usages of a certificate. |
| `channels.getAllChannels` | read | Lists all of the channels in the supplied Octopus Deploy Space. |
| `channels.testChannelVersionRules` | read | Perform Channel version rule test against provided Package version. |
| `projects.getChannels` | read | Lists all the channels for the given project. |
| `projects.createChannel` | write | Create a Channel. Use projects.createDeploymentChannel for AutomaticEphemeralEnvironmentDeployments, IsDefault, EphemeralEnvironmentNameTemplate, Rules. |
| `dashboard.get` | read | Return information required to render the Octopus dashboard. |
| `dashboard.getDynamicDashboard` | read | Return the information required to render the dynamic dashboard. |
| `dashboardConfiguration.get` | read | Gets the dashboard configuration of the authenticated user for the current space. |
| `dashboardConfiguration.update` | write | Modifies the dashboard configuration for the current user per space. |
| `deployments.createFreezeOverride` | destructive | Override a deployment freeze to create a deployment. |
| `deploymentprocesses.getReleaseSnapshotTemplate` | read | Get a Release Snapshot Template. |
| `projects.getDeploymentProcess` | read | Get the deployment process for a project. |
| `projects.updateDeploymentProcess` | destructive | Modifies a deployment process. |
| `deployments.delete` | destructive | Delete an existing Deployment. |
| `projects.getDeploymentSettings` | read | Get deployment settings by ID. |
| `projects.updateDeploymentSettings` | destructive | Modifies deployment settings for a project. |
| `machines.createDeploymentTarget` | destructive | Creates a new deployment target. |
| `machines.getAllDeploymentTargets` | read | Lists all of the Deployment Targets in the supplied Space. |
| `machines.getDeploymentTargetsSummary` | read | Counts the deployment targets in the supplied Octopus Deploy Space, grouped by deployment target type, with a breakdown by health status. |
| `machines.getDeploymentTargetsV` | read | List all of the registered machines in the supplied Octopus Deploy Space, from all environments. |
| `machines.deleteDeploymentTarget` | destructive | Delete an existing Deployment Target. |
| `machines.getLatestDeploymentPerProjectForDeploymentTarget` | read | Get a list of the latest deployments by project for the given Deployment Target. |
| `machines.getTasksForDeploymentTarget` | read | Get a history of related Tasks (ie. |
| `machines.updateDeploymentTarget` | destructive | Replace the deployment target. Copy Id from the read response into MachineId in the request body. |
| `machines.getVariablesScopedToSingleDeploymentTarget` | read | List all the variable set names (projects and library variable sets) that have variables that are scoped to only the given machine. |
| `deploymenttargettags.getDeploymentTargetTags` | read | Gets a paginated list of DeploymentTargetTag. |
| `deploymenttargettags.createDeploymentTargetTag` | write | Create a new DeploymentTargetTag. |
| `deploymentTargetTags.getByTag` | read | Get a DeploymentTargetTag by ID or Slug. |
| `deploymenttargettags.deleteDeploymentTargetTag` | destructive | Delete a DeploymentTargetTag. |
| `environments.create` | write | Create a new environment. |
| `environments.getAllEnvironments` | read | Lists the name and ID of all of the environments in the supplied Space. |
| `environments.sortEnvironments` | write | Takes an array of environment IDs as the request body, uses the order of items in the array to sort the environments on the server. |
| `environments.getSummary` | read | List all environments, including a summary of machine information. |
| `environments.getSummaryV` | read | List all environments, including a summary of machine information. |
| `environments.getV` | read | List Static, Parent and Ephemeral Environments in the supplied Octopus Deploy Space. |
| `environments.update` | destructive | Replace the environment. Copy Id from the read response into EnvironmentId in the request body. |
| `environments.getMetadata` | read | Get the environment custom settings metadata from the extensions. |
| `environments.getVariablesScopedToSingleEnvironment` | read | List all the variable set names (projects and library variable sets) that have variables that are scoped to only the given environment. |
| `environments.deleteDeploymentEnvironment` | destructive | Delete an existing Environment. |
| `environments.getMachines` | read | Return the list of machines in an environment that matches the filters requested by the user. |
| `environments.getDeploymentEnvironmentV` | read | Get a specific Static, Parent or Ephemeral Environment by ID. |
| `projects.getEnvironments` | read | List environments available for a project. |
| `events.get` | read | A list of all audit events collected to date, ordered by the date of the event in descending order. |
| `events.getAgents` | read | An Event Agent represents a source of events. |
| `events.getCategories` | read | List Event Categories. |
| `events.getDocumentTypes` | read | The list of document types that you can use for the documentTypes parameter when searching for events. |
| `events.getGroups` | read | The list of event groups that you can use when searching for events. |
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
| `github.getGitHubAppInstallationsForUser` | read | Get a list of GitHub organisations accessible to the current GitHub OAuth user. |
| `insights.getReports` | read | Returns a paginated list of the Insights Reports in the supplied Octopus Deploy Space. |
| `insights.createReport` | write | Creates a new Insights Report. |
| `insights.getReport` | read | Get an Insights Report by ID. |
| `insights.updateReport` | destructive | Replace the Insights report. Settings you omit, including the report description, may be lost. |
| `insights.deleteReport` | destructive | Deletes an existing Insights Report. |
| `interruptions.getResponsibleUser` | read | Get the User that is currently responsible for this Interruption (if any). |
| `interruptions.takeResponsibility` | write | Only users in one of the responsible teams on this interruption can take responsibility for it. |
| `interruptions.submitInterruption` | destructive | Only the user with responsibility for this interruption can submit this form. |
| `users.createInvitation` | destructive | Create an invitation to allow a new person to join this Octopus instance. |
| `users.getInvitation` | read | Get an Invitation by ID. |
| `libraryVariableSets.create` | write | Create a new library variable set. |
| `libraryVariableSets.getAllLibraryVariableSets` | read | Lists all the Library Variable Sets in the supplied Space. |
| `libraryVariableSets.update` | destructive | Modify an existing library variable set. |
| `libraryVariableSets.delete` | destructive | Delete an existing Library Variable Set. |
| `libraryVariableSets.getUsage` | read | List projects and deployments which are using an library variable set. |
| `lifecycles.create` | destructive | Create a new Lifecycle. |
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
| `parentEnvironments.create` | write | Create a new parent environment. |
| `parentEnvironments.update` | destructive | Modify an existing parent environment. |
| `parentEnvironments.get` | read | Get a specific Parent Environment. |
| `parentEnvironments.delete` | destructive | Delete an existing Parent Environment. |
| `processtemplates.getProcessTemplateByVersionMask` | read | Retrieve a single process template and its version by version mask. |
| `progression.getRunbookProgressionTaskRuns` | read | Return a list of runbook dashboard items, filtered by various criteria including projectIds, environmentIds, tenantIds, tenantTags, runbookIds, runbookTags, taskIds. |
| `progression.getRunbookProgression` | read | Get the progress of a runbook in the environment lifecycle. |
| `projects.getProgression` | read | Get the progress of a release in the environment lifecycle. |
| `projectGroups.create` | write | Create a new project group. |
| `projectGroups.getAllProjectGroups` | read | List the name and ID of all of the Project Groups in the supplied Octopus Deploy Space. |
| `projectGroups.update` | write | Modify an existing project group. |
| `projectGroups.delete` | destructive | Delete an existing Project Group. |
| `projectGroups.getProjects` | read | Get a paginated list of the Projects that belong to the given Project Group. |
| `projects.create` | write | Create a new project. Use projects.createWithDeploymentSettings for AllowIgnoreChannelRules, AutoCreateRelease, AutoDeployReleaseOverrides, Clone, IsDisabled, ReleaseCreationStrategy, ProjectConnectivityPolicy, Templates, ExtensionSettings, TenantedDeploymentMode, PersistenceSettings. |
| `projects.getAllProjects` | read | List all of the projects in the supplied Octopus Deploy Space. |
| `projects.getLogo` | read | Download the logo as a file. |
| `projects.update` | destructive | Replace the project. Copy Id from the read response into ProjectId in the request body. |
| `projects.delete` | destructive | Delete an existing Project. |
| `projects.updateLogo` | write | Update the logo associated with the project. |
| `projects.getSettingsMetadata` | read | Get the custom settings metadata from the extensions. |
| `projects.getSummary` | read | Get a summary of project-specific information. |
| `projects.getByIdOrSlug` | read | Get a Project by ID or slug. |
| `projects.getTriggers` | read | Get Project Triggers within a given Project. |
| `projects.createTrigger` | destructive | Create a new project trigger. |
| `proxies.get` | read | Lists all of the Proxies in the supplied Octopus Deploy Space. |
| `proxies.create` | destructive | Create a Proxy in the specified Space. |
| `proxies.getAllProxies` | read | Lists the name and ID of all of the Proxies in the supplied Octopus Deploy Space. |
| `proxies.getById` | read | Get a Proxy by ID. |
| `proxies.update` | destructive | Modify the specified Proxy in the specified Space. |
| `proxies.delete` | destructive | Delete an existing Proxy by Id. |
| `projects.getReleases` | read | Releases will be ordered from most recent to least recent. |
| `releases.update` | destructive | Update an existing Release. |
| `releases.delete` | destructive | Delete an existing release, along with all of the deployments, tasks and other associated resources belonging to the release. |
| `releases.getDefects` | read | Get all defects for a release. |
| `releases.createDefect` | write | Record defect in a release. |
| `releases.getDeployments` | read | Deployments will be ordered from most recent to least recent. |
| `releases.getMissingPackages` | read | Get the list of Packages that are missing from the built-in feed for a release. |
| `releases.getProgression` | read | Get all of the information necessary for creating or editing a deployment for this release. |
| `releases.updateNotes` | write | Only the release notes are changed and everything else about the Release is left alone. |
| `releases.updateVariablesSnapshot` | destructive | Update the Variable Snapshot for a Release. |
| `reporting.getDeploymentsXmlReport` | read | Get an XML report of deployments. |
| `retentionPolicies.getDefaultRetentionPolicyByType` | read | Get the configured default retention policies for the given retention type. |
| `retentionPolicies.updateDefaultRetentionPolicy` | destructive | Modify a default retention policy. |
| `projects.getRunbookProcessesWithProjectId` | read | Get a list of Runbook Processes. |
| `runbookProcesses.get` | read | Get a list of Runbook Processes. |
| `runbookProcesses.getRunbookProcess` | read | Get the runbook process for the given ID. |
| `projects.getRunbookRuns` | read | Lists all of the runbookRuns in the supplied Octopus Deploy Space, from projects, snapshots and environments accessible by the current user. |
| `projects.createRunbookRun` | destructive | Create a new Runbook Run. |
| `runbookruns.deleteRunbookRun` | destructive | Delete an existing Runbook Run. |
| `projects.getRunbooks` | read | Get a paginated list of the Runbooks that belong to the given Project. |
| `projects.createOrCloneRunbook` | destructive | Create a new Runbook or clone an existing Runbook. |
| `runbooks.getAllRunbooks` | read | Lists all of the Runbooks in the supplied Space. |
| `projects.getRunbookSnapshots` | read | Runbook Snapshots will be ordered from most recent to least recent. |
| `projects.createRunbookSnapshot` | write | Create a Runbook Snapshot. Use projects.publishRunbookSnapshot for Publish. |
| `runbookSnapshots.getRunbookRuns` | read | Get the runbook runs for the given snapshot. |
| `scopedUserRoles.get` | read | List the name and ID of all of the scoped user roles in the supplied Octopus Deploy Space. |
| `scopedUserRoles.create` | destructive | Create a scoped user role. |
| `scopedUserRoles.getById` | read | Get a Scoped User Role by ID. |
| `scopedUserRoles.update` | destructive | Modify a scoped user role. |
| `scopedUserRoles.delete` | destructive | Delete an existing Scoped User Role. |
| `spaces.search` | read | Search in the supplied Octopus Deploy Space using the given keyword. |
| `subscriptions.get` | read | Lists all of the Subscriptions in the supplied Octopus Deploy Space. |
| `subscriptions.create` | destructive | Create a new Subscription. |
| `subscriptions.getAllSubscriptions` | read | Lists all the Subscriptions in the supplied Octopus Deploy Space. |
| `subscriptions.getById` | read | Get a Subscription by ID. |
| `subscriptions.update` | destructive | Update an existing Subscription. |
| `subscriptions.delete` | destructive | Delete an existing Subscription. |
| `tagSets.create` | write | Create a new Tag Set. |
| `tagSets.getAllTagSets` | read | Lists the details of all of the Tag Sets in the supplied Octopus Deploy Space. |
| `tagSets.sortTagSets` | write | Takes an array of tag set IDs as the request body, uses the order of items in the array to sort the tag sets on the server. |
| `tagSets.update` | destructive | Modify an existing Tag Set. |
| `tagSets.delete` | destructive | Delete an existing Tag Set. |
| `tasks.createServerTask` | destructive | Create a new Task. |
| `tasks.rerunServerTask` | destructive | Note that deployment tasks cannot be re-run. |
| `tasks.listServerTaskTypes` | read | List supported task types. |
| `tasks.abandonServerTask` | destructive | Abandon a task that has stopped responding to cancellation. |
| `tasks.cancelServerTask` | destructive | Mark the given task as canceled. |
| `tasks.getServerTaskDetails` | read | Get a single task by ID, including the full task log as a tree of activity elements. |
| `tasks.prioritizeServerTask` | destructive | Prioritize given task to the top of the Task Queue. |
| `tasks.getServerTaskQueuedBehind` | read | Get a list of tasks that this task is currently queued behind. |
| `tasks.updateServerTaskState` | destructive | Change the state of a task. |
| `teams.getMembershipPreview` | read | Lists all the Users that would belong to the specified Team, including information about whether they are directly assigned and/or indirectly assigned via external security groups. |
| `users.getTeamMembershipByUserId` | read | Lists all Teams a user is a member of, including any from external auth-provider security groups. |
| `teams.create` | destructive | Create a new team. |
| `teams.getAllTeams` | read | Lists all of the Teams in the supplied Octopus Deploy Space. |
| `teams.update` | destructive | The Everyone Team is treated as a special case and its members and external groups may not be changed. |
| `teams.delete` | destructive | Delete an existing Team. |
| `teams.getScopedUserRoles` | read | List all the Scoped User Roles for the Team. |
| `tenants.create` | write | Create a tenant in the specified space. |
| `tenants.getAllTenants` | read | Lists all of the tenants in the supplied Octopus Deploy Space. |
| `tenants.getStatus` | read | If multi-tenancy is enabled, \"Enabled\" will be true, otherwise it will be false. |
| `tenants.testTenantTag` | read | Check tenants for matching tags. |
| `tenants.getMissingVariables` | read | Return a list of tenants who are missing required variables. |
| `tenants.update` | destructive | Modify an existing Tenant. |
| `tenants.delete` | destructive | Delete an existing Tenant. |
| `tenants.getLogo` | read | Download the logo as a file. |
| `tenants.updateLogo` | write | Modify the logo associated with the tenant. |
| `tenants.getVariables` | read | Get variables associated with the provided tenant ID. |
| `tenants.updateVariables` | destructive | Create or Update the variables associated with the tenant. |
| `tenants.getCommonVariables` | read | Get the common variables associated with the tenant. |
| `tenants.updateCommonVariables` | destructive | Create or Update the common variables associated with the tenant. |
| `tenants.getProjectVariables` | read | Get the project variables associated with the tenant. |
| `tenants.updateProjectVariables` | destructive | Create or Update the project variables associated with the tenant. |
| `tenantvariables.getAllTenantVariables` | read | List all of the tenant variables in the supplied Octopus Deploy Space. |
| `users.getPermissions` | read | Get the user's permission information. |
| `projects.getVariableSet` | read | Get variables for a project. |
| `projects.updateVariableSet` | destructive | Modify variables for the project. |
| `variables.getAllVariables` | read | Lists all the Variable Sets in the supplied Space. |
| `variables.getNames` | read | List the names of variables that can be used in deployment actions. |
| `variables.getSetPreview` | read | Lists the evaluated Variables for a deployment. |
| `variables.getSet` | read | Get a Variable Set by Id. |
| `variables.updateSet` | destructive | Update a Variable Set. |
| `workerPools.create` | write | Create a new Worker Pool. |
| `workerPools.getAllWorkerPools` | read | Lists the name and ID of of the Worker Pools in the supplied Octopus Deploy Space. |
| `workerPools.getDynamicWorkerTypes` | read | Returns a list of the available Worker Types for the Dynamic Worker Pool. |
| `workerPools.sortWorkerPools` | write | Takes an array of work pool IDs as the request body, uses the order of items in the array to sort the worker pools on the server. |
| `workerPools.getSummary` | read | Lists all worker pools, including a summary of machine information. |
| `workerPools.getSupportedTypes` | read | Lists the available Worker Pool types. |
| `workerPools.update` | destructive | Updates an existing worker pool. |
| `workerPools.delete` | destructive | Delete an existing Worker Pool. |
| `workerPools.getWorkersByWorkerPool` | read | Lists all of the machines that belong to the given worker pool. |
| `workers.create` | destructive | Create a new worker. |
| `workers.getAllWorkers` | read | Lists all of the Workers in the supplied Space. |
| `workers.getV` | read | List all of the registered worker machines in the supplied Octopus Deploy Space. |
| `workers.update` | destructive | Modify an existing worker machine. |
| `workers.delete` | destructive | Delete an existing Worker. |
| `workers.getConnectionStatus` | read | Get the status of the network connection between the Octopus server and a worker. |
| `workertaskleases.getWorkerTaskLeases` | read | Gets a paginated set of WorkerTaskLeases. |
| `spaces.updateIcon` | write | Modify the logo of a Space to be a specified icon. |
| `serverStatus.get` | read | Shows information about the status of the Octopus Server. |
| `serverStatus.getServerDocumentCounts` | read | List counts of various document types to assist in diagnosing issues with the server. |
| `serverStatus.triggerGarbageCollection` | write | Triggers a garbage collection pass for all heap generations, including the large object heap. |
| `serverStatus.getHealth` | read | Provides a super simple interface perfect for checking the general health of your entire Octopus Server cluster. |
| `buildInformation.overwrite` | destructive | Create or update a specific build information record describing the vcs information for a given package. Can change Replace, OverwriteMode. |
| `projects.createDeploymentChannel` | destructive | Create a Channel. Can change AutomaticEphemeralEnvironmentDeployments, IsDefault, EphemeralEnvironmentNameTemplate, Rules. |
| `projects.createWithDeploymentSettings` | destructive | Create a new project. Can change AllowIgnoreChannelRules, AutoCreateRelease, AutoDeployReleaseOverrides, Clone, IsDisabled, ReleaseCreationStrategy, ProjectConnectivityPolicy, Templates, ExtensionSettings, TenantedDeploymentMode, PersistenceSettings. |
| `projects.publishRunbookSnapshot` | destructive | Create a Runbook Snapshot. Can change Publish. |
| `releases.resolveDefect` | destructive | Resolve a release defect so the release can advance again. |
