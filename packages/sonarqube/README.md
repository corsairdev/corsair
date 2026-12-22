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

The connection reads your favorites. For Cloud, supply the organization key where required. Server editions can omit it. Each edition exposes a different subset of the Web API. Check /web_api on your instance for supported filters. Pages start at 1. Pass comma-separated lists for multi-value filters. Cloud and Server expose different APIs. Check your installation’s [reference](https://api-docs.sonarsource.com/content/server) before using an operation. The Server v2 user and group endpoints require the matching server version. Files use the Corsair file format. Supply a public URL or a small base64 file with an optional filename. The transfer limit is 256 MiB. Larger downloads require the provider’s direct download tools. Operations with a separate approval path reject the sensitive settings in the basic call. See each operation description for the matching action. Under Administration, Webhooks, add a receiver with a unique secret. Set `webhook_signature` on the account or use `webhookSecret` for local development. Corsair verifies X-Sonar-Webhook-HMAC-SHA256 against the exact request bytes. Deduplicate by task ID.

[API reference](https://sonarcloud.io/web_api)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `favorites.search` | read | Search for the authenticated user favorites. |
| `ce.activity` | read | Search for tasks. |
| `ce.activityStatus` | read | Returns CE activity related metrics. |
| `ce.component` | read | Get the pending tasks, in-progress tasks and the last executed task of a given component (usually a project). |
| `ce.task` | read | Give Compute Engine task details such as type, status, duration and associated component. |
| `components.search` | read | Search for components. |
| `components.show` | read | Returns a component (file, directory, project, portfolio…) and its ancestors. |
| `components.tree` | read | Navigate through components based on the chosen strategy. |
| `duplications.show` | read | Get duplications. |
| `issues.addComment` | destructive | Add a comment. |
| `issues.assign` | write | Assign/Unassign an issue. |
| `issues.authors` | read | Search SCM accounts which match a given query. |
| `issues.changelog` | read | Display changelog of an issue. |
| `issues.deleteComment` | destructive | Delete a comment. |
| `issues.doTransition` | destructive | Do workflow transition on an issue. |
| `issues.editComment` | destructive | Edit a comment. |
| `issues.search` | read | Search for issues. |
| `issues.setTags` | destructive | Set tags on an issue. |
| `issues.tags` | read | List tags matching a given query. |
| `languages.list` | read | List supported programming languages. |
| `measures.component` | read | Return component with specified measures. |
| `measures.componentTree` | read | Navigate through components based on the chosen strategy with specified measures. |
| `measures.searchHistory` | read | Search measures history of a component. |
| `metrics.search` | read | Search for metrics. |
| `metrics.types` | read | List all available metric types. |
| `projectAnalyses.search` | read | Search a project analyses and attached events. |
| `projectBranches.list` | read | List the branches of a project or application. |
| `projectPullRequests.list` | read | List the pull requests of a project. |
| `projectTags.search` | read | Search tags. |
| `projects.search` | read | Search for projects or views to administrate them. |
| `qualityProfiles.changelog` | read | Get the history of changes on a quality profile: rule activation/deactivation, change in parameters/severity/impacts. |
| `qualityProfiles.inheritance` | read | Show a quality profile's ancestors and children. |
| `qualityProfiles.projects` | read | List projects with their association status regarding a quality profile. |
| `qualityProfiles.search` | read | Search quality profiles. |
| `rules.repositories` | read | List available rule repositories. |
| `rules.search` | read | Search for a collection of relevant rules matching a specified query. |
| `rules.show` | read | Get detailed information about a rule. |
| `rules.tags` | read | List rule tags. |
| `dopTranslation.createOrUpdateBoundProject` | destructive | Create a SonarQube project bound to a DevOps platform repository, or update the binding if the project already exists. |
| `dopTranslation.createBoundProject` | destructive | Create a SonarQube project with the information from the provided DevOps platform project. |
| `usersManagement.searchUsers` | read | Get a list of users. |
| `usersManagement.createUser` | destructive | Create a user. |
| `remediationAgent.createPullRequestJob` | destructive | Triggers a new pull-request-scoped remediation job for a project. |
| `remediationAgent.createBacklogJob` | destructive | Triggers a new full-repository remediation job for a project. |
| `fixSuggestions.createAiFixSuggestion` | destructive | Requires Code Viewer permission. |
| `dashboards.list` | read | List dashboards for a resource. |
| `dashboards.create` | write | Create a custom dashboard. |
| `authorizations.searchGroups` | read | Get the list of groups. |
| `authorizations.createGroup` | destructive | Create a new group. |
| `authorizations.searchGroupMemberships` | read | Get the list of groups and members matching the query. |
| `authorizations.addGroupMembership` | destructive | Add a user to a group. |
| `architecture.getSdks` | read | Return the SDKs defined for the given organization. |
| `architecture.createSdks` | write | Create a new SDK for the given organization. |
| `architecture.getProjectRelationships` | read | Return all project relationships for a project. |
| `architecture.createProjectRelationships` | write | Store a project relationship. |
| `architecture.getProjectIntendedArchitectures` | read | Search intended architectures by project. |
| `architecture.createProjectIntendedArchitecture` | write | Create intended architecture for a project from a full set of perspectives. |
| `architecture.getProjectDirectives` | read | Returns the directives stored for a project, oldest first. |
| `architecture.createProjectDirective` | write | Creates a new directive for a project. |
| `architecture.getPatterns` | read | Return all patterns for an organization. |
| `architecture.createPatterns` | write | Create a pattern and return it including the generated id. |
| `architecture.getOrganizationPlaceholders` | read | Return the placeholders for the given organization. |
| `architecture.createOrganizationPlaceholders` | write | Create a new placeholder for the given organization. |
| `architecture.getOrganizationModels` | read | Find the organization model for the given organization. |
| `architecture.createOrganizationModels` | write | Create a new organization model for the given organization. |
| `architecture.getDirectives` | read | Return all directives for a project sorted by dateCreated ascending (oldest first). |
| `architecture.createDirectives` | write | Store a directive. |
| `architecture.getBoundaryDescriptors` | read | Return all boundary descriptors for a project sorted by their uuid. |
| `architecture.createBoundaryDescriptors` | write | Store a boundary descriptor. |
| `architecture.getAssertions` | read | Return the architecture assertions defined for the given organization. |
| `architecture.createAssertions` | write | Create a new architecture assertion for the given organization. |
| `architecture.createAnalysis` | destructive | Store analysis data. |
| `a3s.createPrivateAnalysis` | destructive | Create a new analysis. |
| `usersManagement.fetchUser` | read | Fetch a single user. |
| `usersManagement.deactivateUser` | destructive | Deactivates a user. |
| `usersManagement.updateUser` | destructive | Update users attributes. |
| `dashboards.get` | read | Get a custom dashboard. |
| `dashboards.delete` | destructive | Delete a custom dashboard. |
| `dashboards.update` | write | Update a custom dashboard. |
| `authorizations.fetchGroup` | read | Fetch a single group. |
| `authorizations.deleteGroup` | destructive | Deletes a group. |
| `authorizations.updateGroup` | destructive | Update a group name or description. |
| `architecture.getSdksById` | read | Return the SDK with the given id. |
| `architecture.deleteSdks` | destructive | Delete the SDK with the given id, together with its boundary descriptors. |
| `architecture.updateSdks` | write | Update the mutable fields of an SDK. |
| `architecture.getProjectRelationshipsById` | read | Return a single project relationship by id. |
| `architecture.deleteProjectRelationships` | destructive | Delete a project relationship by id. |
| `architecture.updateProjectRelationships` | write | Update project relationship fields. |
| `architecture.deleteProjectIntendedArchitecture` | destructive | Delete the entire intended architecture model for a project, including every perspective it defines. |
| `architecture.updateProjectIntendedArchitecture` | destructive | Replace the full set of perspectives of an intended architecture model by id — every perspective is overwritten by this call's payload in one step. |
| `architecture.getProjectDirective` | read | Returns a single directive by id. |
| `architecture.deleteProjectDirective` | destructive | Deletes a directive by id. |
| `architecture.updateProjectDirective` | write | Updates a directive's data. |
| `architecture.getPatternsById` | read | Return a single pattern by id. |
| `architecture.deletePatterns` | destructive | Delete a pattern by id. |
| `architecture.updatePatterns` | write | Update pattern data and/or name. |
| `architecture.getOrganizationPlaceholdersById` | read | Return the placeholder with the given id. |
| `architecture.deleteOrganizationPlaceholders` | destructive | Delete the placeholder with the given id. |
| `architecture.updateOrganizationPlaceholders` | write | Update the mutable fields of a placeholder. |
| `architecture.getOrganizationModelsById` | read | Return the organization model with the given id. |
| `architecture.deleteOrganizationModels` | destructive | Delete the organization model for the given organization. |
| `architecture.updateOrganizationModels` | write | Partially update the organization model with the given id. |
| `architecture.getBoundaryDescriptorsById` | read | Return a single boundary descriptor by id. |
| `architecture.deleteBoundaryDescriptors` | destructive | Delete a boundary descriptor by id. |
| `architecture.updateBoundaryDescriptors` | write | Update a boundary descriptor. |
| `architecture.getAssertionsById` | read | Return the architecture assertion with the given id. |
| `architecture.deleteAssertions` | destructive | Delete the architecture assertion with the given id. |
| `architecture.updateAssertions` | write | Update the mutable fields of an architecture assertion. |
| `sca.getSbomReport` | read | Return a report based on the dependencies in this component's branch, using. |
| `sca.getRiskReport` | read | Returns list of all current risks for a given component and branch. |
| `remediationAgent.getPullRequestJob` | read | Retrieve a remediation pull-request job, including its current status. |
| `remediationAgent.getBlockedRules` | read | Returns the rules and rule repositories that the orchestrator refuses to dispatch to the remediation agent. |
| `remediationAgent.getBacklogJob` | read | Retrieve a remediation backlog job, including its current status. |
| `onboarding.getStatistics` | read | Get onboarding statistics. |
| `onboarding.getProjects` | read | Get onboarding projects. |
| `onboarding.getOverview` | read | Get onboarding overview. |
| `onboarding.getOrganizations` | read | Get onboarding organizations. |
| `history.getScaResolutionHistory` | read | Returns the history of SCA resolution metrics for an entity. |
| `history.getProjectScaResolution` | read | Get SCA resolution values for the flattened list of projects in a portfolio or application. |
| `history.getProjectMeasures` | read | Get current measure values for the flattened list of projects in a portfolio or application. |
| `history.getProjectIssueResolution` | read | Get issue resolution values for the flattened list of projects in a portfolio or application. |
| `history.getProjectIssueCounts` | read | Get issue counts for the flattened list of projects in a portfolio or application. |
| `history.getMeasuresHistory` | read | Returns the history of measures for the given entity. |
| `history.getIssueResolutionHistory` | read | Returns issue resolution metrics for an entity. |
| `history.getIssueDensityHistory` | read | Returns the history of issue density (issues per 1000 NCLOC) for an entity. |
| `history.getIssueCountHistory` | read | Returns the history of issue counts for an entity. |
| `fixSuggestions.getIssueAiFixSuggestionAvailability` | read | Requires Code Viewer permission. |
| `dopTranslation.getJFrogEvidence` | read | Returns a JFrog evidence statement for the specified Compute Engine task. |
| `dopTranslation.fetchAllDopSettings` | read | Requires the 'Create Projects' permission. |
| `dashboards.listBuiltInDashboards` | read | List built-in dashboards. |
| `dashboards.getBuiltInDashboard` | read | Get a built-in dashboard. |
| `components.getProjects` | read | Get projects using query parameters. |
| `architecture.getUdgBundles` | read | Returns UDG bundle resources with pre-signed download URLs. |
| `architecture.getSnapshots` | read | Return all snapshots for a project, sorted by analysis date descending. |
| `architecture.getProjectSummaries` | read | Returns the per-language architecture summaries for the current state. |
| `architecture.getProjectFindings` | read | Returns current findings, filtered before counting and pagination. |
| `architecture.getProjectConfigurations` | read | Return project configurations for a given project. |
| `architecture.getOrganizationFindings` | read | Return findings raised against the organization architecture. |
| `architecture.getOrganizationComponents` | read | Return the organization components (projects and placeholders) for the given organization. |
| `architecture.getOrganizationComponentsById` | read | Return the organization component (project or placeholder) with the given id. |
| `architecture.getOrganizationArchitectures` | read | fetch the current architecture for the organization. |
| `architecture.getExternalInterfaces` | read | Allow searching for external interfaces within an organization, filtering by direction or organization component ID if provided. |
| `architecture.getDirectivesById` | read | Return a single directive by id. |
| `architecture.deleteDirectives` | destructive | Delete a directive by id. |
| `architecture.getCurrentArchitectures` | read | Returns the current architecture graph(s) identified by organizationId, branchId and language. |
| `analysis.getVersion` | read | Get the version of the Scanner Engine. |
| `analysis.getJresMetadata` | read | Get metadata of all available JREs. |
| `analysis.downloadJre` | read | This endpoint return the JRE metadata by default. |
| `analysis.downloadScannerEngine` | read | This endpoint return the Scanner Engine metadata by default. |
| `analysis.getActiveRules` | read | Used by the scanner-engine to get all active rules for a given project. |
| `agentic.searchJobs` | read | List agentic orchestration jobs (Hunter and Remediation agents), most recent first. |
| `agentic.downloadJobLogs` | read | Download the stdout/stderr logs archive for a Hunter/Remediation agent job, as a zip file. |
| `a3s.getPrivateOrgEntitlement` | read | Get the A3S entitlement for an organization (internal). |
| `mcpOauth.revokeMcpOAuthAuthorizations` | destructive | Revoke all the MCP OAuth authorizations of a user, whatever the MCP client: the access tokens stop being accepted. |
| `authorizations.removeGroupMembership` | destructive | Remove a user from a group. |
| `almIntegrations.listAzureProjects` | read | List Azure projects Requires the 'Create Projects' permission. |
| `almIntegrations.listBitbucketserverProjects` | read | List the Bitbucket Server projects Requires the 'Create Projects' permission. |
| `almIntegrations.searchAzureRepos` | read | Search the Azure repositories Requires the 'Create Projects' permission. |
| `almIntegrations.searchBitbucketcloudRepos` | read | Search the Bitbucket Cloud repositories Requires the 'Create Projects' permission. |
| `almIntegrations.searchBitbucketserverRepos` | read | Search the Bitbucket Server repositories with REPO_ADMIN access Requires the 'Create Projects' permission. |
| `almIntegrations.searchGitlabRepos` | read | Search the GitLab projects. |
| `almIntegrations.setPat` | destructive | Set a Personal Access Token for the given DevOps Platform setting Requires the 'Create Projects' permission. |
| `almSettings.countBinding` | read | Count number of project bound to an DevOps Platform setting. |
| `almSettings.createAzure` | destructive | Create Azure instance Setting. |
| `almSettings.createBitbucket` | destructive | Create Bitbucket instance Setting. |
| `almSettings.createBitbucketcloud` | destructive | Configure a new instance of Bitbucket Cloud. |
| `almSettings.createGithub` | destructive | Create GitHub instance Setting. |
| `almSettings.createGitlab` | destructive | Create GitLab instance Setting. |
| `almSettings.delete` | destructive | Delete an DevOps Platform Setting. |
| `almSettings.deleteBinding` | destructive | Delete the DevOps Platform binding of a project. |
| `almSettings.getBinding` | read | Get DevOps Platform binding of a given project. |
| `almSettings.list` | read | List DevOps Platform setting available for a given project, sorted by DevOps Platform key Requires the 'Administer project' permission if the 'project' parameter is provided, requires the 'Create Projects' permission otherwise. |
| `almSettings.listDefinitions` | read | List DevOps Platform Settings, sorted by created date. |
| `almSettings.updateAzure` | destructive | Update Azure instance Setting. |
| `almSettings.updateBitbucket` | destructive | Update Bitbucket instance Setting. |
| `almSettings.updateBitbucketcloud` | destructive | Update Bitbucket Cloud Setting. |
| `almSettings.updateGithub` | destructive | Update GitHub instance Setting. |
| `almSettings.updateGitlab` | destructive | Update GitLab instance Setting. |
| `almSettings.validate` | read | Validate an DevOps Platform Setting by checking connectivity and permissions Requires the 'Administer System' permission. |
| `analysisCache.get` | read | Get the scanner's cached data for a branch. Returns a file. |
| `applications.addProject` | write | Add a project to an application. |
| `applications.create` | write | Create a new application. Use applications.createWithVisibility for visibility. |
| `applications.createBranch` | destructive | Create a new branch on a given application. |
| `applications.delete` | destructive | Delete an application definition. |
| `applications.deleteBranch` | destructive | Delete a branch on a given application. |
| `applications.removeProject` | destructive | Remove a project from an application Requires 'Administrator' permission on the application. |
| `applications.setTags` | destructive | Set tags on a application. |
| `applications.show` | read | Returns an application and its associated projects. |
| `applications.update` | write | Update an application. |
| `applications.updateBranch` | write | Update a branch on a given application. |
| `auditLogs.download` | read | Returns security related audits of this SonarQube instance. |
| `editions.activateGracePeriod` | destructive | Enable a license 7-days grace period if the Server ID is invalid. |
| `favorites.add` | write | Add a component (project, portfolio, etc.) as favorite for the authenticated user. |
| `favorites.remove` | destructive | Remove a component (project, portfolio, application etc.) as favorite for the authenticated user. |
| `issues.bulkChange` | destructive | Bulk change on issues. |
| `issues.gitlabSastExport` | read | Return a list of vulnerabilities according to the Gitlab SAST JSON format. |
| `issues.reindex` | destructive | Reindex issues for a project. |
| `issues.setSeverity` | destructive | Change severity. |
| `newCodePeriods.list` | read | Lists the new code definition for all branches in a project. |
| `newCodePeriods.set` | write | Updates the new code definition on different levels: Not providing a project key and a branch key will update the default value at global level. |
| `newCodePeriods.show` | read | Shows the new code definition. |
| `newCodePeriods.unset` | write | Unsets the new code definition for a branch, project or global. |
| `notifications.add` | destructive | Add a notification for the authenticated user. |
| `notifications.list` | read | List notifications of the authenticated user. |
| `notifications.remove` | destructive | Remove a notification for the authenticated user. |
| `permissions.addGroup` | destructive | Add a permission to a group. |
| `permissions.addGroupToTemplate` | destructive | Add a group to a permission template. |
| `permissions.addProjectCreatorToTemplate` | destructive | Add a project creator to a permission template. |
| `permissions.addUser` | destructive | Add permission to a user. |
| `permissions.addUserToTemplate` | destructive | Add a user to a permission template. |
| `permissions.applyTemplate` | destructive | Apply a permission template to one project. |
| `permissions.bulkApplyTemplate` | destructive | Apply a permission template to several components. |
| `permissions.createTemplate` | destructive | Create a permission template. |
| `permissions.deleteTemplate` | destructive | Delete a permission template. |
| `permissions.removeGroup` | destructive | Remove a permission from a group. |
| `permissions.removeGroupFromTemplate` | destructive | Remove a group from a permission template. |
| `permissions.removeProjectCreatorFromTemplate` | destructive | Remove a project creator from a permission template. |
| `permissions.removeUser` | destructive | Remove permission from a user. |
| `permissions.removeUserFromTemplate` | destructive | Remove a user from a permission template. |
| `permissions.searchTemplates` | read | List permission templates. |
| `permissions.setDefaultTemplate` | destructive | Set a permission template as default. |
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
| `projects.bulkDelete` | destructive | Delete one or several projects. |
| `projects.create` | write | Create a project. Use projects.createWithVisibility for visibility. |
| `projects.delete` | destructive | Delete a project. |
| `projects.exportFindings` | read | Export all findings (issues and hotspots) of a specific project branch. |
| `projects.getContainsAiCode` | read | Get whether a project contains AI code or not. |
| `projects.licenseUsage` | read | Help admins to understand how much each project affects the total number of lines of code. |
| `projects.setContainsAiCode` | destructive | Sets if the project passed as parameter contains or not AI code according to the value of the contains_ai_code parameter. |
| `projects.updateKey` | write | Update a project all its sub-components keys. |
| `projects.updateVisibility` | destructive | Updates visibility of a project, application or a portfolio. |
| `qualityGates.addGroup` | destructive | Allow a group of users to edit a Quality Gate. |
| `qualityGates.addUser` | destructive | Allow a user to edit a Quality Gate. |
| `qualityGates.copy` | write | Copy a Quality Gate. |
| `qualityGates.create` | write | Create a Quality Gate. |
| `qualityGates.createCondition` | write | Add a new condition to a quality gate. |
| `qualityGates.deleteCondition` | destructive | Delete a condition from a quality gate. |
| `qualityGates.deselect` | write | Remove the association of a project from a quality gate. |
| `qualityGates.destroy` | destructive | Delete a Quality Gate. |
| `qualityGates.getByProject` | read | Get the quality gate of a project. |
| `qualityGates.list` | read | Get a list of quality gates. |
| `qualityGates.projectStatus` | read | Get the quality gate status of a project or a Compute Engine task. |
| `qualityGates.removeGroup` | destructive | Remove the ability from a group to edit a Quality Gate. |
| `qualityGates.removeUser` | destructive | Remove the ability from an user to edit a Quality Gate. |
| `qualityGates.rename` | write | Rename a Quality Gate. |
| `qualityGates.search` | read | Search for projects associated (or not) to a quality gate. |
| `qualityGates.searchGroups` | read | List the groups that are allowed to edit a Quality Gate. |
| `qualityGates.searchUsers` | read | List the users that are allowed to edit a Quality Gate. |
| `qualityGates.select` | write | Associate a project to a quality gate. |
| `qualityGates.setAsDefault` | destructive | Set a quality gate as the default quality gate. |
| `qualityGates.show` | read | Display the details of a quality gate. |
| `qualityGates.updateCondition` | write | Update a condition attached to a quality gate. |
| `qualityProfiles.activateRule` | destructive | Activate a rule on a Quality Profile. |
| `qualityProfiles.activateRules` | destructive | Bulk-activate rules on one quality profile. |
| `qualityProfiles.addProject` | write | Associate a project with a quality profile. |
| `qualityProfiles.changeParent` | destructive | Change a quality profile's parent. |
| `qualityProfiles.copy` | write | Copy a quality profile. |
| `qualityProfiles.create` | write | Create a quality profile. |
| `qualityProfiles.deactivateRule` | destructive | Deactivate a rule on a quality profile. |
| `qualityProfiles.deactivateRules` | destructive | Bulk deactivate rules on Quality profiles. |
| `qualityProfiles.delete` | destructive | Delete a quality profile and all its descendants. |
| `qualityProfiles.removeProject` | destructive | Remove a project's association with a quality profile. |
| `qualityProfiles.rename` | write | Rename a quality profile. |
| `qualityProfiles.setDefault` | destructive | Select the default profile for a given language. |
| `rules.create` | write | Create a custom rule. |
| `rules.delete` | destructive | Delete custom rule. |
| `rules.update` | write | Update an existing rule. |
| `views.addApplication` | write | Add an existing application to a portfolio. |
| `views.addApplicationBranch` | write | Add a branch of an application selected in a portfolio. |
| `views.addPortfolio` | write | Add an existing portfolio to the structure of another portfolio. |
| `views.addProject` | write | Add a project to a portfolio. |
| `views.addProjectBranch` | write | Add a branch of a project selected in a portfolio. |
| `views.applications` | read | List applications which the user has access to that can be added to a portfolio. |
| `views.create` | write | Create a new portfolio. |
| `views.delete` | destructive | Delete a portfolio definition. |
| `views.list` | read | List root portfolios. |
| `views.move` | write | Move a portfolio. |
| `views.moveOptions` | read | List possible portfolio destinations. |
| `views.portfolios` | read | List portfolios that can be referenced. |
| `views.removeApplication` | destructive | Remove an application from a portfolio. |
| `views.removeApplicationBranch` | destructive | Remove a branch of an application selected in a portfolio. |
| `views.removePortfolio` | destructive | Remove a reference to a portfolio. |
| `views.removeProject` | destructive | Remove a project from a portfolio. |
| `views.removeProjectBranch` | destructive | Remove a branch of a project selected in a portfolio. |
| `views.setManualMode` | write | Set the projects selection mode of a portfolio on manual selection. |
| `views.setNoneMode` | write | Set the projects selection mode of a portfolio to none. |
| `views.setRegexpMode` | write | Set the projects selection mode of a portfolio on regular expression. |
| `views.setRemainingProjectsMode` | write | Set the projects selection mode of a portfolio on unassociated projects in hierarchy. |
| `views.setTagsMode` | write | Set the projects selection mode of a portfolio on project tags. |
| `views.show` | read | Show the details of a portfolio, including its hierarchy and project selection mode. |
| `views.update` | write | Update a portfolio. |
| `webhooks.create` | destructive | Create a Webhook. |
| `webhooks.delete` | destructive | Delete a Webhook. |
| `webhooks.list` | read | Search for global webhooks or project webhooks. |
| `webhooks.update` | destructive | Update a Webhook. |
| `applications.createWithVisibility` | destructive | Create a new application. Can change visibility. |
| `projects.createWithVisibility` | destructive | Create a project. Can change visibility. |
