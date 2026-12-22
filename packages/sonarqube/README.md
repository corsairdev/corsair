# @corsair-dev/sonarqube

Manage SonarQube projects, quality gates, profiles, rules, issues, permissions and webhooks. Review analysis and branch results.

Install with `pnpm add corsair @corsair-dev/sonarqube zod`.

Create a user token under My Account, Security. Set the base URL to https://sonarcloud.io, your regional Cloud URL or a SonarQube Server 2025.1 LTA or later instance.

```ts
import { createCorsair } from 'corsair/core';
import { sonarqube } from '@corsair-dev/sonarqube';

const app = createCorsair({
  plugins: [sonarqube({
    key: process.env.SONARQUBE_API_KEY,
    baseUrl: process.env.SONARQUBE_BASE_URL,
  })],
});
const result = await app.sonarqube.api.favorites.search({"p": 1, "ps": 10});
```

The connection reads your favorites. For Cloud, supply the organization key where required. Server editions can omit it. Each edition exposes a different subset of the Web API. Check /web_api on your instance for supported filters. Pages start at 1. Pass comma-separated lists for multi-value filters. Cloud and Server expose different APIs. Check your installation’s [reference](https://api-docs.sonarsource.com/content/server) before using an operation. The Server v2 user and group endpoints require the matching server version.  Operations with a separate approval path reject the sensitive settings in the basic call. See each operation description for the matching action. The response limit is 256 MiB. File content is inline up to 680,000 bytes. Larger files use a file ID when the host provides storage, or contentOmitted otherwise. New applications and projects use private visibility by default. Use the matching creation operation with visibility to choose a different setting. Under Administration, Webhooks, add a receiver with a unique secret. Set `webhook_signature` on the account or use `webhookSecret` for local development. Corsair verifies X-Sonar-Webhook-HMAC-SHA256 against the exact request bytes. Deduplicate by task ID and status.

[API reference](https://sonarcloud.io/web_api)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `favorites.search` | read | Search for the authenticated user favorites. |
| `ce.activity` | read | Search for tasks. |
| `ce.activityStatus` | read | Returns CE activity related metrics. |
| `ce.component` | read | Get the pending tasks, in-progress tasks and the last executed task of a given component (usually a project). |
| `ce.task` | read | Give Compute Engine task details such as type, status, duration and associated component. |
| `components.search` | read | Search for components. The organization key is required on Cloud. |
| `components.show` | read | Returns a component (file, directory, project, portfolio…) and its ancestors. |
| `components.tree` | read | Navigate through components based on the chosen strategy. |
| `duplications.show` | read | Get duplications. |
| `issues.addComment` | write | Add a comment. |
| `issues.assign` | write | Assign/Unassign an issue. |
| `issues.authors` | read | Search SCM accounts which match a given query. The organization key is required on Cloud. |
| `issues.changelog` | read | Display changelog of an issue. |
| `issues.deleteComment` | destructive | Delete a comment. |
| `issues.doTransition` | destructive | Do workflow transition on an issue. |
| `issues.editComment` | write | Edit a comment. |
| `issues.search` | read | Search for issues. The organization key is supported on Cloud. |
| `issues.setTags` | write | Set tags on an issue. |
| `issues.tags` | read | List tags matching a given query. The organization key is supported on Cloud. |
| `languages.list` | read | List supported programming languages. The organization key is supported on Cloud. |
| `measures.component` | read | Return component with specified measures. |
| `measures.componentTree` | read | Navigate through components based on the chosen strategy with specified measures. |
| `measures.searchHistory` | read | Search measures history of a component. |
| `metrics.search` | read | Search for metrics. |
| `metrics.types` | read | List all available metric types. |
| `projectAnalyses.search` | read | Search a project analyses and attached events. |
| `projectBranches.list` | read | List the branches of a project or application. |
| `projectPullRequests.list` | read | List the pull requests of a project. |
| `projectTags.search` | read | Search tags. |
| `projects.search` | read | Search for projects or views to administrate them. The organization key is required on Cloud. |
| `qualityProfiles.changelog` | read | Get the history of changes on a quality profile: rule activation/deactivation, change in parameters/severity/impacts. The organization key is supported on Cloud. |
| `qualityProfiles.inheritance` | read | Show a quality profile's ancestors and children. The organization key is supported on Cloud. |
| `qualityProfiles.projects` | read | List projects with their association status regarding a quality profile. |
| `qualityProfiles.search` | read | Search quality profiles. The organization key is required on Cloud. |
| `rules.repositories` | read | List available rule repositories. The organization key is supported on Cloud. |
| `rules.search` | read | Search for a collection of relevant rules matching a specified query. The organization key is supported on Cloud. |
| `rules.show` | read | Get detailed information about a rule. The organization key is required on Cloud. |
| `rules.tags` | read | List rule tags. The organization key is required on Cloud. |
| `dopTranslation.createOrUpdateBoundProject` | destructive | Create a SonarQube project bound to a DevOps platform repository, or update the binding if the project already exists. Server and edition availability varies. Cloud may return 404. |
| `dopTranslation.createBoundProject` | destructive | Create a SonarQube project with the information from the provided DevOps platform project. Server and edition availability varies. Cloud may return 404. |
| `usersManagement.searchUsers` | read | Get a list of users. Server and edition availability varies. Cloud may return 404. |
| `usersManagement.createUser` | destructive | Create a user. Server and edition availability varies. Cloud may return 404. |
| `remediationAgent.createPullRequestJob` | destructive | Triggers a new pull-request-scoped remediation job for a project. Server and edition availability varies. Cloud may return 404. |
| `remediationAgent.createBacklogJob` | destructive | Triggers a new full-repository remediation job for a project. Server and edition availability varies. Cloud may return 404. |
| `fixSuggestions.createAiFixSuggestion` | destructive | Requires Code Viewer permission. Server and edition availability varies. Cloud may return 404. |
| `dashboards.list` | read | List dashboards for a resource. Server and edition availability varies. Cloud may return 404. |
| `dashboards.create` | write | Create a custom dashboard. Server and edition availability varies. Cloud may return 404. |
| `authorizations.searchGroups` | read | Get the list of groups. Server and edition availability varies. Cloud may return 404. |
| `authorizations.createGroup` | destructive | Create a new group. Server and edition availability varies. Cloud may return 404. |
| `authorizations.searchGroupMemberships` | read | Get the list of groups and members matching the query. Server and edition availability varies. Cloud may return 404. |
| `authorizations.addGroupMembership` | destructive | Add a user to a group. Server and edition availability varies. Cloud may return 404. |
| `architecture.getSdks` | read | Return the SDKs defined for the given organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.createSdks` | write | Create a new SDK for the given organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.getProjectRelationships` | read | Return all project relationships for a project. Server and edition availability varies. Cloud may return 404. |
| `architecture.createProjectRelationships` | write | Store a project relationship. Server and edition availability varies. Cloud may return 404. |
| `architecture.getProjectIntendedArchitectures` | read | Search intended architectures by project. Server and edition availability varies. Cloud may return 404. |
| `architecture.createProjectIntendedArchitecture` | write | Create intended architecture for a project from a full set of perspectives. Server and edition availability varies. Cloud may return 404. |
| `architecture.getProjectDirectives` | read | Returns the directives stored for a project, oldest first. Server and edition availability varies. Cloud may return 404. |
| `architecture.createProjectDirective` | write | Creates a new directive for a project. Server and edition availability varies. Cloud may return 404. |
| `architecture.getPatterns` | read | Return all patterns for an organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.createPatterns` | write | Create a pattern and return it including the generated id. Server and edition availability varies. Cloud may return 404. |
| `architecture.getOrganizationPlaceholders` | read | Return the placeholders for the given organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.createOrganizationPlaceholders` | write | Create a new placeholder for the given organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.getOrganizationModels` | read | Find the organization model for the given organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.createOrganizationModels` | write | Create a new organization model for the given organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.getDirectives` | read | Return all directives for a project sorted by dateCreated ascending (oldest first). Server and edition availability varies. Cloud may return 404. |
| `architecture.createDirectives` | write | Store a directive. Server and edition availability varies. Cloud may return 404. |
| `architecture.getBoundaryDescriptors` | read | Return all boundary descriptors for a project sorted by their uuid. Server and edition availability varies. Cloud may return 404. |
| `architecture.createBoundaryDescriptors` | write | Store a boundary descriptor. Server and edition availability varies. Cloud may return 404. |
| `architecture.getAssertions` | read | Return the architecture assertions defined for the given organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.createAssertions` | write | Create a new architecture assertion for the given organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.createAnalysis` | destructive | Store analysis data. Server and edition availability varies. Cloud may return 404. |
| `usersManagement.fetchUser` | read | Fetch a single user. Server and edition availability varies. Cloud may return 404. |
| `usersManagement.deactivateUser` | destructive | Deactivates a user. Server and edition availability varies. Cloud may return 404. |
| `usersManagement.updateUser` | destructive | Update users attributes. Server and edition availability varies. Cloud may return 404. |
| `dashboards.get` | read | Get a custom dashboard. Server and edition availability varies. Cloud may return 404. |
| `dashboards.delete` | destructive | Delete a custom dashboard. Server and edition availability varies. Cloud may return 404. |
| `dashboards.update` | write | Update a custom dashboard. Server and edition availability varies. Cloud may return 404. |
| `authorizations.fetchGroup` | read | Fetch a single group. Server and edition availability varies. Cloud may return 404. |
| `authorizations.deleteGroup` | destructive | Deletes a group. Server and edition availability varies. Cloud may return 404. |
| `authorizations.updateGroup` | destructive | Update a group name or description. Server and edition availability varies. Cloud may return 404. |
| `architecture.getSdksById` | read | Return the SDK with the given id. Server and edition availability varies. Cloud may return 404. |
| `architecture.deleteSdks` | destructive | Delete the SDK with the given id, together with its boundary descriptors. Server and edition availability varies. Cloud may return 404. |
| `architecture.updateSdks` | write | Update the mutable fields of an SDK. Server and edition availability varies. Cloud may return 404. |
| `architecture.getProjectRelationshipsById` | read | Return a single project relationship by id. Server and edition availability varies. Cloud may return 404. |
| `architecture.deleteProjectRelationships` | destructive | Delete a project relationship by id. Server and edition availability varies. Cloud may return 404. |
| `architecture.updateProjectRelationships` | write | Update project relationship fields. Server and edition availability varies. Cloud may return 404. |
| `architecture.deleteProjectIntendedArchitecture` | destructive | Delete the entire intended architecture model for a project, including every perspective it defines. Server and edition availability varies. Cloud may return 404. |
| `architecture.updateProjectIntendedArchitecture` | destructive | Replace the full set of perspectives of an intended architecture model by id — every perspective is overwritten by this call's payload in one step. Server and edition availability varies. Cloud may return 404. |
| `architecture.getProjectDirective` | read | Returns a single directive by id. Server and edition availability varies. Cloud may return 404. |
| `architecture.deleteProjectDirective` | destructive | Deletes a directive by id. Server and edition availability varies. Cloud may return 404. |
| `architecture.updateProjectDirective` | write | Updates a directive's data. Server and edition availability varies. Cloud may return 404. |
| `architecture.getPatternsById` | read | Return a single pattern by id. Server and edition availability varies. Cloud may return 404. |
| `architecture.deletePatterns` | destructive | Delete a pattern by id. Server and edition availability varies. Cloud may return 404. |
| `architecture.updatePatterns` | write | Update pattern data and/or name. Server and edition availability varies. Cloud may return 404. |
| `architecture.getOrganizationPlaceholdersById` | read | Return the placeholder with the given id. Server and edition availability varies. Cloud may return 404. |
| `architecture.deleteOrganizationPlaceholders` | destructive | Delete the placeholder with the given id. Server and edition availability varies. Cloud may return 404. |
| `architecture.updateOrganizationPlaceholders` | write | Update the mutable fields of a placeholder. Server and edition availability varies. Cloud may return 404. |
| `architecture.getOrganizationModelsById` | read | Return the organization model with the given id. Server and edition availability varies. Cloud may return 404. |
| `architecture.deleteOrganizationModels` | destructive | Delete the organization model for the given organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.updateOrganizationModels` | write | Partially update the organization model with the given id. Server and edition availability varies. Cloud may return 404. |
| `architecture.getBoundaryDescriptorsById` | read | Return a single boundary descriptor by id. Server and edition availability varies. Cloud may return 404. |
| `architecture.deleteBoundaryDescriptors` | destructive | Delete a boundary descriptor by id. Server and edition availability varies. Cloud may return 404. |
| `architecture.updateBoundaryDescriptors` | write | Update a boundary descriptor. Server and edition availability varies. Cloud may return 404. |
| `architecture.getAssertionsById` | read | Return the architecture assertion with the given id. Server and edition availability varies. Cloud may return 404. |
| `architecture.deleteAssertions` | destructive | Delete the architecture assertion with the given id. Server and edition availability varies. Cloud may return 404. |
| `architecture.updateAssertions` | write | Update the mutable fields of an architecture assertion. Server and edition availability varies. Cloud may return 404. |
| `sca.getSbomReport` | read | Return a report based on the dependencies in this component's branch, using. Server and edition availability varies. Cloud may return 404. |
| `sca.getRiskReport` | read | Returns list of all current risks for a given component and branch. Server and edition availability varies. Cloud may return 404. |
| `remediationAgent.getPullRequestJob` | read | Retrieve a remediation pull-request job, including its current status. Server and edition availability varies. Cloud may return 404. |
| `remediationAgent.getBlockedRules` | read | Returns the rules and rule repositories that the orchestrator refuses to dispatch to the remediation agent. Server and edition availability varies. Cloud may return 404. |
| `remediationAgent.getBacklogJob` | read | Retrieve a remediation backlog job, including its current status. Server and edition availability varies. Cloud may return 404. |
| `onboarding.getStatistics` | read | Get onboarding statistics. Server and edition availability varies. Cloud may return 404. |
| `onboarding.getProjects` | read | Get onboarding projects. Server and edition availability varies. Cloud may return 404. |
| `onboarding.getOverview` | read | Get onboarding overview. Server and edition availability varies. Cloud may return 404. |
| `onboarding.getOrganizations` | read | Get onboarding organizations. Server and edition availability varies. Cloud may return 404. |
| `history.getScaResolutionHistory` | read | Returns the history of SCA resolution metrics for an entity. Server and edition availability varies. Cloud may return 404. |
| `history.getProjectScaResolution` | read | Get SCA resolution values for the flattened list of projects in a portfolio or application. Server and edition availability varies. Cloud may return 404. |
| `history.getProjectMeasures` | read | Get current measure values for the flattened list of projects in a portfolio or application. Server and edition availability varies. Cloud may return 404. |
| `history.getProjectIssueResolution` | read | Get issue resolution values for the flattened list of projects in a portfolio or application. Server and edition availability varies. Cloud may return 404. |
| `history.getProjectIssueCounts` | read | Get issue counts for the flattened list of projects in a portfolio or application. Server and edition availability varies. Cloud may return 404. |
| `history.getMeasuresHistory` | read | Returns the history of measures for the given entity. Server and edition availability varies. Cloud may return 404. |
| `history.getIssueResolutionHistory` | read | Returns issue resolution metrics for an entity. Server and edition availability varies. Cloud may return 404. |
| `history.getIssueDensityHistory` | read | Returns the history of issue density (issues per 1000 NCLOC) for an entity. Server and edition availability varies. Cloud may return 404. |
| `history.getIssueCountHistory` | read | Returns the history of issue counts for an entity. Server and edition availability varies. Cloud may return 404. |
| `fixSuggestions.getIssueAiFixSuggestionAvailability` | read | Requires Code Viewer permission. Server and edition availability varies. Cloud may return 404. |
| `dopTranslation.getJFrogEvidence` | read | Returns a JFrog evidence statement for the specified Compute Engine task. Server and edition availability varies. Cloud may return 404. |
| `dopTranslation.fetchAllDopSettings` | read | Requires the 'Create Projects' permission. Server and edition availability varies. Cloud may return 404. |
| `dashboards.listBuiltInDashboards` | read | List built-in dashboards. Server and edition availability varies. Cloud may return 404. |
| `dashboards.getBuiltInDashboard` | read | Get a built-in dashboard. Server and edition availability varies. Cloud may return 404. |
| `components.getProjects` | read | Get projects using query parameters. Server and edition availability varies. Cloud may return 404. |
| `architecture.getUdgBundles` | read | Returns UDG bundle resources with pre-signed download URLs. Server and edition availability varies. Cloud may return 404. |
| `architecture.getSnapshots` | read | Return all snapshots for a project, sorted by analysis date descending. Server and edition availability varies. Cloud may return 404. |
| `architecture.getProjectSummaries` | read | Returns the per-language architecture summaries for the current state. Server and edition availability varies. Cloud may return 404. |
| `architecture.getProjectFindings` | read | Returns current findings, filtered before counting and pagination. Server and edition availability varies. Cloud may return 404. |
| `architecture.getProjectConfigurations` | read | Return project configurations for a given project. Server and edition availability varies. Cloud may return 404. |
| `architecture.getOrganizationFindings` | read | Return findings raised against the organization architecture. Server and edition availability varies. Cloud may return 404. |
| `architecture.getOrganizationComponents` | read | Return the organization components (projects and placeholders) for the given organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.getOrganizationComponentsById` | read | Return the organization component (project or placeholder) with the given id. Server and edition availability varies. Cloud may return 404. |
| `architecture.getOrganizationArchitectures` | read | fetch the current architecture for the organization. Server and edition availability varies. Cloud may return 404. |
| `architecture.getExternalInterfaces` | read | Allow searching for external interfaces within an organization, filtering by direction or organization component ID if provided. Server and edition availability varies. Cloud may return 404. |
| `architecture.getDirectivesById` | read | Return a single directive by id. Server and edition availability varies. Cloud may return 404. |
| `architecture.deleteDirectives` | destructive | Delete a directive by id. Server and edition availability varies. Cloud may return 404. |
| `architecture.getCurrentArchitectures` | read | Returns the current architecture graph(s) identified by organizationId, branchId and language. Server and edition availability varies. Cloud may return 404. |
| `analysis.getVersion` | read | Get the version of the Scanner Engine. Server and edition availability varies. Cloud may return 404. |
| `analysis.getJresMetadata` | read | Get metadata of all available JREs. Server and edition availability varies. Cloud may return 404. |
| `analysis.downloadJre` | read | This endpoint return the JRE metadata by default. Server and edition availability varies. Cloud may return 404. |
| `analysis.downloadScannerEngine` | read | This endpoint return the Scanner Engine metadata by default. Server and edition availability varies. Cloud may return 404. |
| `analysis.getActiveRules` | read | Used by the scanner-engine to get all active rules for a given project. Server and edition availability varies. Cloud may return 404. |
| `agentic.searchJobs` | read | List agentic orchestration jobs (Hunter and Remediation agents), most recent first. Server and edition availability varies. Cloud may return 404. |
| `agentic.downloadJobLogs` | read | Download the stdout/stderr logs archive for a Hunter/Remediation agent job, as a zip file. Server and edition availability varies. Cloud may return 404. |
| `mcpOauth.revokeMcpOAuthAuthorizations` | destructive | Revoke all the MCP OAuth authorizations of a user, whatever the MCP client: the access tokens stop being accepted. Server and edition availability varies. Cloud may return 404. |
| `authorizations.removeGroupMembership` | destructive | Remove a user from a group. Server and edition availability varies. Cloud may return 404. |
| `almIntegrations.listAzureProjects` | read | List Azure projects Requires the 'Create Projects' permission. |
| `almIntegrations.listBitbucketserverProjects` | read | List the Bitbucket Server projects Requires the 'Create Projects' permission. |
| `almIntegrations.searchAzureRepos` | read | Search the Azure repositories Requires the 'Create Projects' permission. |
| `almIntegrations.searchBitbucketcloudRepos` | read | Search the Bitbucket Cloud repositories Requires the 'Create Projects' permission. |
| `almIntegrations.searchBitbucketserverRepos` | read | Search the Bitbucket Server repositories with REPO_ADMIN access Requires the 'Create Projects' permission. |
| `almIntegrations.searchGitlabRepos` | read | Search the GitLab projects. |
| `almIntegrations.setPat` | destructive | Set a Personal Access Token for the given DevOps Platform setting Requires the 'Create Projects' permission. |
| `almSettings.countBinding` | read | Count number of project bound to an DevOps Platform setting. Server and edition availability varies. Cloud may return 404. |
| `almSettings.createAzure` | destructive | Create Azure instance Setting. Server and edition availability varies. Cloud may return 404. |
| `almSettings.createBitbucket` | destructive | Create Bitbucket instance Setting. Server and edition availability varies. Cloud may return 404. |
| `almSettings.createBitbucketcloud` | destructive | Configure a new instance of Bitbucket Cloud. Server and edition availability varies. Cloud may return 404. |
| `almSettings.createGithub` | destructive | Create GitHub instance Setting. Server and edition availability varies. Cloud may return 404. |
| `almSettings.createGitlab` | destructive | Create GitLab instance Setting. Server and edition availability varies. Cloud may return 404. |
| `almSettings.delete` | destructive | Delete an DevOps Platform Setting. Server and edition availability varies. Cloud may return 404. |
| `almSettings.deleteBinding` | destructive | Delete the DevOps Platform binding of a project. Server and edition availability varies. Cloud may return 404. |
| `almSettings.getBinding` | read | Get DevOps Platform binding of a given project. Server and edition availability varies. Cloud may return 404. |
| `almSettings.list` | read | List DevOps Platform setting available for a given project, sorted by DevOps Platform key Requires the 'Administer project' permission if the 'project' parameter is provided, requires the 'Create Projects' permission otherwise. Server and edition availability varies. Cloud may return 404. |
| `almSettings.listDefinitions` | read | List DevOps Platform Settings, sorted by created date. Server and edition availability varies. Cloud may return 404. |
| `almSettings.updateAzure` | destructive | Update Azure instance Setting. Server and edition availability varies. Cloud may return 404. |
| `almSettings.updateBitbucket` | destructive | Update Bitbucket instance Setting. Server and edition availability varies. Cloud may return 404. |
| `almSettings.updateBitbucketcloud` | destructive | Update Bitbucket Cloud Setting. Server and edition availability varies. Cloud may return 404. |
| `almSettings.updateGithub` | destructive | Update GitHub instance Setting. Server and edition availability varies. Cloud may return 404. |
| `almSettings.updateGitlab` | destructive | Update GitLab instance Setting. Server and edition availability varies. Cloud may return 404. |
| `almSettings.validate` | read | Validate an DevOps Platform Setting by checking connectivity and permissions Requires the 'Administer System' permission. Server and edition availability varies. Cloud may return 404. |
| `analysisCache.get` | read | Get the scanner's cached data for a branch. Returns a file. |
| `applications.addProject` | write | Add a project to an application. Server and edition availability varies. Cloud may return 404. |
| `applications.create` | write | Create a new application. Use applications.createWithVisibility for visibility. Server and edition availability varies. Cloud may return 404. |
| `applications.createBranch` | destructive | Create a new branch on a given application. Server and edition availability varies. Cloud may return 404. |
| `applications.delete` | destructive | Delete an application definition. Server and edition availability varies. Cloud may return 404. |
| `applications.deleteBranch` | destructive | Delete a branch on a given application. Server and edition availability varies. Cloud may return 404. |
| `applications.removeProject` | destructive | Remove a project from an application Requires 'Administrator' permission on the application. Server and edition availability varies. Cloud may return 404. |
| `applications.setTags` | write | Set tags on a application. Server and edition availability varies. Cloud may return 404. |
| `applications.show` | read | Returns an application and its associated projects. Server and edition availability varies. Cloud may return 404. |
| `applications.update` | write | Update an application. Server and edition availability varies. Cloud may return 404. |
| `applications.updateBranch` | write | Update a branch on a given application. Server and edition availability varies. Cloud may return 404. |
| `auditLogs.download` | read | Returns security related audits of this SonarQube instance. |
| `editions.activateGracePeriod` | destructive | Enable a license 7-days grace period if the Server ID is invalid. |
| `favorites.add` | write | Add a component (project, portfolio, etc.) as favorite for the authenticated user. |
| `favorites.remove` | write | Remove a component (project, portfolio, application etc.) as favorite for the authenticated user. |
| `issues.bulkChange` | destructive | Bulk change on issues. |
| `issues.gitlabSastExport` | read | Return a list of vulnerabilities according to the Gitlab SAST JSON format. |
| `issues.reindex` | destructive | Reindex issues for a project. |
| `issues.setSeverity` | write | Change severity. |
| `newCodePeriods.list` | read | Lists the new code definition for all branches in a project. Server and edition availability varies. Cloud may return 404. |
| `newCodePeriods.set` | destructive | Updates the new code definition on different levels: Not providing a project key and a branch key will update the default value at global level. Server and edition availability varies. Cloud may return 404. |
| `newCodePeriods.show` | read | Shows the new code definition. Server and edition availability varies. Cloud may return 404. |
| `newCodePeriods.unset` | destructive | Unsets the new code definition for a branch, project or global. Server and edition availability varies. Cloud may return 404. |
| `notifications.add` | write | Add a notification for the authenticated user. |
| `notifications.list` | read | List notifications of the authenticated user. |
| `notifications.remove` | write | Remove a notification for the authenticated user. |
| `permissions.addGroup` | destructive | Add a permission to a group. The organization key is supported on Cloud. |
| `permissions.addGroupToTemplate` | destructive | Add a group to a permission template. The organization key is supported on Cloud. |
| `permissions.addProjectCreatorToTemplate` | destructive | Add a project creator to a permission template. The organization key is supported on Cloud. |
| `permissions.addUser` | destructive | Add permission to a user. The organization key is required on Cloud. |
| `permissions.addUserToTemplate` | destructive | Add a user to a permission template. The organization key is supported on Cloud. |
| `permissions.applyTemplate` | destructive | Apply a permission template to one project. The organization key is supported on Cloud. |
| `permissions.bulkApplyTemplate` | destructive | Apply a permission template to several components. The organization key is supported on Cloud. |
| `permissions.createTemplate` | destructive | Create a permission template. The organization key is required on Cloud. |
| `permissions.deleteTemplate` | destructive | Delete a permission template. The organization key is supported on Cloud. |
| `permissions.removeGroup` | destructive | Remove a permission from a group. The organization key is supported on Cloud. |
| `permissions.removeGroupFromTemplate` | destructive | Remove a group from a permission template. The organization key is supported on Cloud. |
| `permissions.removeProjectCreatorFromTemplate` | destructive | Remove a project creator from a permission template. The organization key is supported on Cloud. |
| `permissions.removeUser` | destructive | Remove permission from a user. The organization key is required on Cloud. |
| `permissions.removeUserFromTemplate` | destructive | Remove a user from a permission template. The organization key is supported on Cloud. |
| `permissions.searchTemplates` | read | List permission templates. The organization key is required on Cloud. |
| `permissions.setDefaultTemplate` | destructive | Set a permission template as default. The organization key is supported on Cloud. |
| `permissions.updateTemplate` | destructive | Update a permission template. |
| `projectAnalyses.createEvent` | write | Create a project analysis event. |
| `projectAnalyses.delete` | destructive | Delete a project analysis. |
| `projectAnalyses.deleteEvent` | destructive | Delete a project analysis event. |
| `projectAnalyses.updateEvent` | write | Update a project analysis event. |
| `projectBranches.delete` | destructive | Delete a non-main branch of a project or application. |
| `projectBranches.rename` | write | Rename the main branch of a project or application. |
| `projectBranches.setAutomaticDeletionProtection` | destructive | Protect a specific branch from automatic deletion. |
| `projectBranches.setMain` | destructive | Allow to set a new main branch. |
| `projectLinks.create` | write | Create a new project link. |
| `projectLinks.delete` | destructive | Delete existing project link. |
| `projectLinks.search` | read | List links of a project. |
| `projectPullRequests.delete` | destructive | Delete a pull request. |
| `projectTags.set` | write | Set tags on a project. |
| `projects.bulkDelete` | destructive | Delete one or several projects. The organization key is required on Cloud. |
| `projects.create` | write | Create a project. Use projects.createWithVisibility for visibility. The organization key is required on Cloud. |
| `projects.delete` | destructive | Delete a project. |
| `projects.exportFindings` | read | Export all findings (issues and hotspots) of a specific project branch. |
| `projects.getContainsAiCode` | read | Get whether a project contains AI code or not. |
| `projects.licenseUsage` | read | Help admins to understand how much each project affects the total number of lines of code. |
| `projects.setContainsAiCode` | write | Sets if the project passed as parameter contains or not AI code according to the value of the contains_ai_code parameter. |
| `projects.updateKey` | destructive | Update a project all its sub-components keys. |
| `projects.updateVisibility` | destructive | Updates visibility of a project, application or a portfolio. |
| `qualityGates.addGroup` | destructive | Allow a group of users to edit a Quality Gate. |
| `qualityGates.addUser` | destructive | Allow a user to edit a Quality Gate. |
| `qualityGates.copy` | write | Copy a Quality Gate. The organization key is required on Cloud. Use id on Cloud and sourceName on Server. |
| `qualityGates.create` | write | Create a Quality Gate. The organization key is required on Cloud. |
| `qualityGates.createCondition` | destructive | Add a new condition to a quality gate. The organization key is required on Cloud. Use gateId on Cloud and gateName on Server. |
| `qualityGates.deleteCondition` | destructive | Delete a condition from a quality gate. The organization key is required on Cloud. |
| `qualityGates.deselect` | destructive | Remove the association of a project from a quality gate. The organization key is required on Cloud. |
| `qualityGates.destroy` | destructive | Delete a Quality Gate. The organization key is required on Cloud. Use id on Cloud and name on Server. |
| `qualityGates.getByProject` | read | Get the quality gate of a project. The organization key is required on Cloud. |
| `qualityGates.list` | read | Get a list of quality gates. The organization key is required on Cloud. |
| `qualityGates.projectStatus` | read | Get the quality gate status of a project or a Compute Engine task. |
| `qualityGates.removeGroup` | destructive | Remove the ability from a group to edit a Quality Gate. |
| `qualityGates.removeUser` | destructive | Remove the ability from an user to edit a Quality Gate. |
| `qualityGates.rename` | write | Rename a Quality Gate. The organization key is required on Cloud. Use id on Cloud and currentName on Server. |
| `qualityGates.search` | read | Search for projects associated (or not) to a quality gate. The organization key is required on Cloud. Use gateId on Cloud and gateName on Server. |
| `qualityGates.searchGroups` | read | List the groups that are allowed to edit a Quality Gate. |
| `qualityGates.searchUsers` | read | List the users that are allowed to edit a Quality Gate. |
| `qualityGates.select` | destructive | Associate a project to a quality gate. The organization key is required on Cloud. Use gateId on Cloud and gateName on Server. |
| `qualityGates.setAsDefault` | destructive | Set a quality gate as the default quality gate. The organization key is required on Cloud. Use id on Cloud and name on Server. |
| `qualityGates.show` | read | Display the details of a quality gate. The organization key is required on Cloud. Use id on Cloud and name on Server. |
| `qualityGates.updateCondition` | destructive | Update a condition attached to a quality gate. The organization key is required on Cloud. |
| `qualityProfiles.activateRule` | destructive | Activate a rule on a Quality Profile. |
| `qualityProfiles.activateRules` | destructive | Bulk-activate rules on one quality profile. The organization key is supported on Cloud. |
| `qualityProfiles.addProject` | write | Associate a project with a quality profile. The organization key is supported on Cloud. |
| `qualityProfiles.changeParent` | destructive | Change a quality profile's parent. The organization key is supported on Cloud. |
| `qualityProfiles.copy` | write | Copy a quality profile. |
| `qualityProfiles.create` | write | Create a quality profile. The organization key is required on Cloud. |
| `qualityProfiles.deactivateRule` | destructive | Deactivate a rule on a quality profile. |
| `qualityProfiles.deactivateRules` | destructive | Bulk deactivate rules on Quality profiles. The organization key is supported on Cloud. |
| `qualityProfiles.delete` | destructive | Delete a quality profile and all its descendants. The organization key is supported on Cloud. |
| `qualityProfiles.removeProject` | destructive | Remove a project's association with a quality profile. The organization key is supported on Cloud. |
| `qualityProfiles.rename` | write | Rename a quality profile. |
| `qualityProfiles.setDefault` | destructive | Select the default profile for a given language. The organization key is supported on Cloud. |
| `rules.create` | write | Create a custom rule. |
| `rules.delete` | destructive | Delete custom rule. |
| `rules.update` | write | Update an existing rule. The organization key is required on Cloud. |
| `views.addApplication` | write | Add an existing application to a portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.addApplicationBranch` | write | Add a branch of an application selected in a portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.addPortfolio` | write | Add an existing portfolio to the structure of another portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.addProject` | write | Add a project to a portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.addProjectBranch` | write | Add a branch of a project selected in a portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.applications` | read | List applications which the user has access to that can be added to a portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.create` | write | Create a new portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.delete` | destructive | Delete a portfolio definition. Server and edition availability varies. Cloud may return 404. |
| `views.list` | read | List root portfolios. Server and edition availability varies. Cloud may return 404. |
| `views.move` | write | Move a portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.moveOptions` | read | List possible portfolio destinations. Server and edition availability varies. Cloud may return 404. |
| `views.portfolios` | read | List portfolios that can be referenced. Server and edition availability varies. Cloud may return 404. |
| `views.removeApplication` | destructive | Remove an application from a portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.removeApplicationBranch` | destructive | Remove a branch of an application selected in a portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.removePortfolio` | destructive | Remove a reference to a portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.removeProject` | destructive | Remove a project from a portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.removeProjectBranch` | destructive | Remove a branch of a project selected in a portfolio. Server and edition availability varies. Cloud may return 404. |
| `views.setManualMode` | write | Set the projects selection mode of a portfolio on manual selection. Server and edition availability varies. Cloud may return 404. |
| `views.setNoneMode` | write | Set the projects selection mode of a portfolio to none. Server and edition availability varies. Cloud may return 404. |
| `views.setRegexpMode` | write | Set the projects selection mode of a portfolio on regular expression. Server and edition availability varies. Cloud may return 404. |
| `views.setRemainingProjectsMode` | write | Set the projects selection mode of a portfolio on unassociated projects in hierarchy. Server and edition availability varies. Cloud may return 404. |
| `views.setTagsMode` | write | Set the projects selection mode of a portfolio on project tags. Server and edition availability varies. Cloud may return 404. |
| `views.show` | read | Show the details of a portfolio, including its hierarchy and project selection mode. Server and edition availability varies. Cloud may return 404. |
| `views.update` | write | Update a portfolio. Server and edition availability varies. Cloud may return 404. |
| `webhooks.create` | destructive | Create a Webhook. The organization key is required on Cloud. |
| `webhooks.delete` | destructive | Delete a Webhook. |
| `webhooks.list` | read | Search for global webhooks or project webhooks. The organization key is required on Cloud. |
| `webhooks.update` | destructive | Update a Webhook. |
| `applications.createWithVisibility` | destructive | Create a new application. Can change visibility. Server and edition availability varies. Cloud may return 404. |
| `projects.createWithVisibility` | destructive | Create a project. Can change visibility. The organization key is required on Cloud. |
