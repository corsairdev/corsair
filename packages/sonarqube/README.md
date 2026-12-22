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

The connection reads your favorites. For Cloud, supply the organization key where required. Server editions can omit it. Each edition exposes a different subset of the Web API. Check /web_api on your instance for supported filters. Pages start at 1. Pass comma-separated lists for multi-value filters. Cloud and Server expose different APIs. Check your installation’s [reference](https://api-docs.sonarsource.com/content/server) before using an operation. The Server v2 user and group endpoints require the matching server version. Under Administration, Webhooks, add a receiver with a unique secret. Set `webhook_signature` on the account or use `webhookSecret` for local development. Corsair verifies X-Sonar-Webhook-HMAC-SHA256 against the exact request bytes. Deduplicate by task ID.

[API reference](https://sonarcloud.io/web_api)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `favorites.search` | read | Search for the authenticated user favorites. |
| `ce.activity` | read | Search for tasks. |
| `ce.activityStatus` | read | Returns CE activity related metrics. |
| `ce.component` | read | Get the pending tasks, in-progress tasks and the last executed task of a given component (usually a project). |
| `ce.task` | read | Give Compute Engine task details such as type, status, duration and associated component. |
| `components.search` | read | Search for projects. |
| `components.show` | read | Returns a component (file, directory, project) and its ancestors. |
| `components.tree` | read | Navigate through components based on the chosen strategy. |
| `duplications.show` | read | Get duplications. |
| `issues.addComment` | write | Add a comment. |
| `issues.assign` | write | Assign/Unassign an issue. |
| `issues.authors` | read | Search SCM accounts which match a given query. |
| `issues.changelog` | read | Display changelog of an issue. |
| `issues.deleteComment` | destructive | Delete a comment. |
| `issues.doTransition` | write | Do workflow transition on an issue. |
| `issues.editComment` | write | Edit a comment. |
| `issues.search` | read | Search for issues. |
| `issues.setTags` | write | Set tags on an issue. |
| `issues.tags` | read | List tags matching a given query. |
| `languages.list` | read | List supported programming languages. |
| `measures.component` | read | Return component with specified measures. |
| `measures.componentTree` | read | Navigate through components based on the chosen strategy with specified measures. |
| `measures.searchHistory` | read | Search measures history of a component. |
| `metrics.search` | read | Search for metrics. |
| `metrics.types` | read | List all available metric types. |
| `projectAnalyses.search` | read | Search a project analyses and attached events. |
| `projectBranches.list` | read | List the branches of a project. |
| `projectPullRequests.list` | read | List the pull requests of a project. |
| `projectTags.search` | read | Search tags. |
| `projects.search` | read | Search for projects. |
| `qualityprofiles.changelog` | read | Get the history of changes on a quality profile: rule activation/deactivation, change in parameters/severity. |
| `qualityprofiles.inheritance` | read | Show a quality profile's ancestors and children. |
| `qualityprofiles.projects` | read | List projects with their association status regarding a quality profile. |
| `qualityprofiles.search` | read | Search quality profiles. |
| `rules.repositories` | read | List available rule repositories. |
| `rules.search` | read | Search for a collection of relevant rules matching a specified query. |
| `rules.show` | read | Get detailed information about a rule Since 5. |
| `rules.tags` | read | List rule tags. |
| `dopTranslation.createOrUpdateBoundProject` | destructive | Create or update a bound SonarQube project. |
| `dopTranslation.createBoundProject` | destructive | Create a SonarQube project with the information from the provided DevOps platform project. |
| `usersManagement.searchUsers` | read | Users search. |
| `usersManagement.createUser` | destructive | User creation. |
| `remediationAgent.createPullRequestJob` | destructive | Create a remediation pull-request job. |
| `remediationAgent.createBacklogJob` | destructive | Create a remediation backlog job. |
| `fixSuggestions.createAiFixSuggestion` | destructive | Suggest a fix for the given issueId. |
| `dashboards.listDashboards` | read | List dashboards for a resource. |
| `dashboards.createDashboard` | write | Create a custom dashboard. |
| `authorizations.searchGroups` | read | Group search. |
| `authorizations.createGroup` | destructive | Create a new group. |
| `authorizations.searchGroupMemberships` | read | Search across group memberships. |
| `authorizations.addGroupMembership` | destructive | Add a group membership. |
| `architecture.sdksGet` | read | List SDKs. |
| `architecture.sdksPost` | write | Create an SDK. |
| `architecture.projectRelationshipsGet` | read | List project relationships for a project. |
| `architecture.projectRelationshipsPost` | write | Store a project relationship. |
| `architecture.getProjectIntendedArchitectures` | read | Get intended architectures for a project. |
| `architecture.createProjectIntendedArchitecture` | write | Create intended architecture for a project. |
| `architecture.getProjectDirectives` | read | List the directives for a project. |
| `architecture.createProjectDirective` | write | Create a project directive. |
| `architecture.patternsGet` | read | List patterns for an organization. |
| `architecture.patternsPost` | write | Create a pattern. |
| `architecture.organizationPlaceholdersGet` | read | List organization placeholders. |
| `architecture.organizationPlaceholdersPost` | write | Create a placeholder. |
| `architecture.organizationModelsGet` | read | Search organization model by organization. |
| `architecture.organizationModelsPost` | write | Create organization model. |
| `architecture.directivesGet` | read | List directives for a project. |
| `architecture.directivesPost` | write | Store a directive. |
| `architecture.boundaryDescriptorsGet` | read | List boundary descriptors for a project. |
| `architecture.boundaryDescriptorsPost` | write | Store a boundary descriptor. |
| `architecture.assertionsGet` | read | List assertions. |
| `architecture.assertionsPost` | write | Create an assertion. |
| `architecture.analysisPost` | destructive | Store analysis data. |
| `a3s.createPrivateAnalysis` | destructive | Create a new analysis. |
| `usersManagement.fetchUser` | read | Fetch a single user. |
| `usersManagement.deactivateUser` | destructive | Deactivate a user. |
| `usersManagement.updateUser` | destructive | Update a user. |
| `dashboards.getDashboard` | read | Get a custom dashboard. |
| `dashboards.deleteDashboard` | destructive | Delete a custom dashboard. |
| `dashboards.updateDashboard` | write | Update a custom dashboard. |
| `authorizations.fetchGroup` | read | Fetch a single group. |
| `authorizations.deleteGroup` | destructive | Deletes a group. |
| `authorizations.updateGroup` | destructive | Update a group. |
| `architecture.sdksIdGet` | read | Get an SDK by id. |
| `architecture.sdksIdDelete` | destructive | Delete an SDK. |
| `architecture.sdksIdPatch` | write | Update an SDK. |
| `architecture.projectRelationshipsIdGet` | read | Get a project relationship by id. |
| `architecture.projectRelationshipsIdDelete` | destructive | Delete a project relationship. |
| `architecture.projectRelationshipsIdPatch` | write | Update a project relationship. |
| `architecture.deleteProjectIntendedArchitecture` | destructive | Delete intended architecture by id. |
| `architecture.updateProjectIntendedArchitecture` | write | Update intended architecture by id. |
| `architecture.getProjectDirective` | read | Get a project directive by id. |
| `architecture.deleteProjectDirective` | destructive | Delete a project directive. |
| `architecture.updateProjectDirective` | write | Update a project directive. |
| `architecture.patternsIdGet` | read | Get a pattern by id. |
| `architecture.patternsIdDelete` | destructive | Delete a pattern. |
| `architecture.patternsIdPatch` | write | Update a pattern. |
| `architecture.organizationPlaceholdersIdGet` | read | Get a placeholder by id. |
| `architecture.organizationPlaceholdersIdDelete` | destructive | Delete a placeholder. |
| `architecture.organizationPlaceholdersIdPatch` | write | Update a placeholder. |
| `architecture.organizationModelsIdGet` | read | Get organization model. |
| `architecture.organizationModelsIdDelete` | destructive | Delete organization model. |
| `architecture.organizationModelsIdPatch` | write | Update organization model. |
| `architecture.boundaryDescriptorsIdGet` | read | Get a boundary descriptor by id. |
| `architecture.boundaryDescriptorsIdDelete` | destructive | Delete a boundary descriptor. |
| `architecture.boundaryDescriptorsIdPatch` | write | Update a boundary descriptor. |
| `architecture.assertionsIdGet` | read | Get an assertion by id. |
| `architecture.assertionsIdDelete` | destructive | Delete an assertion. |
| `architecture.assertionsIdPatch` | write | Update an assertion. |
| `sca.getSbomReport` | read | Get a software bill of materials (SBOM) report. |
| `sca.getScaRiskReport` | read | Get a report for all the current SCA dependency risks for a given component and branch. |
| `remediationAgent.getPullRequestJob` | read | Get a remediation pull-request job. |
| `remediationAgent.getBlockedRules` | read | Get the rules blocked from remediation. |
| `remediationAgent.getBacklogJob` | read | Get a remediation backlog job. |
| `onboarding.getOnboardingStatistics` | read | Get onboarding statistics. |
| `onboarding.getOnboardingProjects` | read | Get onboarding projects. |
| `onboarding.getOnboardingOverview` | read | Get onboarding overview. |
| `onboarding.getOnboardingOrganizations` | read | Get onboarding organizations. |
| `history.getScaResolutionHistory` | read | Provides SCA resolution history data for an entity. |
| `history.getProjectScaResolution` | read | Get project SCA resolution. |
| `history.getProjectMeasures` | read | Get current project measure values. |
| `history.getProjectIssueResolution` | read | Get project issue resolution. |
| `history.getProjectIssueCounts` | read | Get project issue counts. |
| `history.getMeasuresHistory` | read | Get measures history. |
| `history.getIssueResolutionHistory` | read | Provides issue resolution history data for an entity. |
| `history.getIssueDensityHistory` | read | Provides issue density history data for an entity. |
| `history.getIssueCountHistory` | read | Provides issue count history data for an entity. |
| `fixSuggestions.getIssueAiFixSuggestionAvailability` | read | Fetch AI suggestion availability for the given issueId. |
| `dopTranslation.getJFrogEvidence` | read | Get JFrog evidence for a Compute Engine task. |
| `dopTranslation.fetchAllDopSettings` | read | List all DevOps Platform Integration settings. |
| `dashboards.listBuiltInDashboards` | read | List built-in dashboards. |
| `dashboards.getBuiltInDashboard` | read | Get a built-in dashboard. |
| `components.getProjects` | read | Get projects. |
| `architecture.udgBundlesGet` | read | Get UDG bundles. |
| `architecture.snapshotsGet` | read | List snapshots for a project. |
| `architecture.getProjectSummaries` | read | Get current architecture summaries for a branch. |
| `architecture.getProjectFindings` | read | Get current architecture findings for a branch. |
| `architecture.projectConfigurationsGet` | read | Get project configurations. |
| `architecture.organizationFindingsGet` | read | Search organization findings. |
| `architecture.organizationComponentsGet` | read | List organization components. |
| `architecture.organizationComponentsIdGet` | read | Get an organization component by id. |
| `architecture.organizationArchitecturesGet` | read | Get current architecture for an organization. |
| `architecture.externalInterfacesGet` | read | List external interfaces. |
| `architecture.directivesIdGet` | read | Get a directive by id. |
| `architecture.directivesIdDelete` | destructive | Delete a directive. |
| `architecture.getCurrentArchitectures` | read | Get the current (as-scanned) architecture for a branch and language. |
| `analysis.getVersion` | read | Server version. |
| `analysis.getJresMetadata` | read | All JREs metadata. |
| `analysis.downloadJre` | read | JRE download/metadata. |
| `analysis.downloadScannerEngine` | read | Scanner engine download/metadata. |
| `analysis.getActiveRules` | read | Get all active rules for a specific project. |
| `agentic.searchAgenticJobs` | read | Search agentic jobs. |
| `agentic.downloadJobLogs` | read | Download agent job logs. |
| `a3s.getPrivateOrgEntitlement` | read | Get the A3S entitlement for an organization (internal). |
| `mcpOauth.revokeMcpOAuthAuthorizations` | destructive | Revoke MCP OAuth authorizations. |
| `authorizations.removeGroupMembership` | destructive | Remove a group membership. |
| `almIntegrations.listAzureProjects` | read | List azure projects. |
| `almIntegrations.listBitbucketserverProjects` | read | List bitbucketserver projects. |
| `almIntegrations.searchAzureRepos` | read | Search azure repos. |
| `almIntegrations.searchBitbucketcloudRepos` | read | Search bitbucketcloud repos. |
| `almIntegrations.searchBitbucketserverRepos` | read | Search bitbucketserver repos. |
| `almIntegrations.searchGitlabRepos` | read | Search gitlab repos. |
| `almIntegrations.setPat` | destructive | Set pat. |
| `almSettings.countBinding` | read | Count binding. |
| `almSettings.createAzure` | destructive | Create azure. |
| `almSettings.createBitbucket` | destructive | Create bitbucket. |
| `almSettings.createBitbucketcloud` | destructive | Create bitbucketcloud. |
| `almSettings.createGithub` | destructive | Create github. |
| `almSettings.createGitlab` | destructive | Create gitlab. |
| `almSettings.delete` | destructive | Delete for alm settings. |
| `almSettings.deleteBinding` | destructive | Delete binding. |
| `almSettings.getBinding` | read | Get binding. |
| `almSettings.list` | read | List for alm settings. |
| `almSettings.listDefinitions` | read | List definitions. |
| `almSettings.updateAzure` | destructive | Update azure. |
| `almSettings.updateBitbucket` | destructive | Update bitbucket. |
| `almSettings.updateBitbucketcloud` | destructive | Update bitbucketcloud. |
| `almSettings.updateGithub` | destructive | Update github. |
| `almSettings.updateGitlab` | destructive | Update gitlab. |
| `almSettings.validate` | read | Validate for alm settings. |
| `analysisCache.get` | read | Get for analysis cache. |
| `applications.addProject` | write | Add project. |
| `applications.create` | write | Create for applications. |
| `applications.createBranch` | write | Create branch. |
| `applications.delete` | destructive | Delete for applications. |
| `applications.deleteBranch` | destructive | Delete branch. |
| `applications.removeProject` | destructive | Remove project. |
| `applications.setTags` | write | Set tags. |
| `applications.show` | read | Show for applications. |
| `applications.update` | write | Update for applications. |
| `applications.updateBranch` | write | Update branch. |
| `auditLogs.download` | read | Download for audit logs. |
| `editions.activateGracePeriod` | destructive | Activate grace period. |
| `favorites.add` | write | Add for favorites. |
| `favorites.remove` | destructive | Remove for favorites. |
| `issues.bulkChange` | destructive | Bulk change. |
| `issues.gitlabSastExport` | read | Gitlab sast export. |
| `issues.reindex` | destructive | Reindex for issues. |
| `issues.setSeverity` | write | Set severity. |
| `newCodePeriods.list` | read | List for new code periods. |
| `newCodePeriods.set` | write | Set for new code periods. |
| `newCodePeriods.show` | read | Show for new code periods. |
| `newCodePeriods.unset` | write | Unset for new code periods. |
| `notifications.add` | destructive | Add for notifications. |
| `notifications.list` | read | List for notifications. |
| `notifications.remove` | destructive | Remove for notifications. |
| `permissions.addGroup` | destructive | Add group. |
| `permissions.addGroupToTemplate` | destructive | Add group to template. |
| `permissions.addProjectCreatorToTemplate` | destructive | Add project creator to template. |
| `permissions.addUser` | destructive | Add user. |
| `permissions.addUserToTemplate` | destructive | Add user to template. |
| `permissions.applyTemplate` | destructive | Apply template. |
| `permissions.bulkApplyTemplate` | destructive | Bulk apply template. |
| `permissions.createTemplate` | destructive | Create template. |
| `permissions.deleteTemplate` | destructive | Delete template. |
| `permissions.removeGroup` | destructive | Remove group. |
| `permissions.removeGroupFromTemplate` | destructive | Remove group from template. |
| `permissions.removeProjectCreatorFromTemplate` | destructive | Remove project creator from template. |
| `permissions.removeUser` | destructive | Remove user. |
| `permissions.removeUserFromTemplate` | destructive | Remove user from template. |
| `permissions.searchTemplates` | read | Search templates. |
| `permissions.setDefaultTemplate` | destructive | Set default template. |
| `permissions.updateTemplate` | destructive | Update template. |
| `projectAnalyses.createEvent` | write | Create event. |
| `projectAnalyses.delete` | destructive | Delete for project analyses. |
| `projectAnalyses.deleteEvent` | destructive | Delete event. |
| `projectAnalyses.updateEvent` | write | Update event. |
| `projectBranches.delete` | destructive | Delete for project branches. |
| `projectBranches.rename` | write | Rename for project branches. |
| `projectBranches.setAutomaticDeletionProtection` | destructive | Set automatic deletion protection. |
| `projectBranches.setMain` | destructive | Set main. |
| `projectLinks.create` | write | Create for project links. |
| `projectLinks.delete` | destructive | Delete for project links. |
| `projectLinks.search` | read | Search for project links. |
| `projectPullRequests.delete` | destructive | Delete for project pull requests. |
| `projectTags.set` | write | Set for project tags. |
| `projects.bulkDelete` | destructive | Bulk delete. |
| `projects.create` | write | Create for projects. |
| `projects.delete` | destructive | Delete for projects. |
| `projects.exportFindings` | read | Export findings. |
| `projects.getContainsAiCode` | read | Get contains ai code. |
| `projects.licenseUsage` | read | License usage. |
| `projects.setContainsAiCode` | write | Set contains ai code. |
| `projects.updateKey` | write | Update key. |
| `projects.updateVisibility` | destructive | Update visibility. |
| `qualitygates.addGroup` | destructive | Add group. |
| `qualitygates.addUser` | destructive | Add user. |
| `qualitygates.copy` | write | Copy for qualitygates. |
| `qualitygates.create` | write | Create for qualitygates. |
| `qualitygates.createCondition` | write | Create condition. |
| `qualitygates.deleteCondition` | destructive | Delete condition. |
| `qualitygates.deselect` | write | Deselect for qualitygates. |
| `qualitygates.destroy` | destructive | Destroy for qualitygates. |
| `qualitygates.getByProject` | read | Get by project. |
| `qualitygates.list` | read | List for qualitygates. |
| `qualitygates.projectStatus` | read | Project status. |
| `qualitygates.removeGroup` | destructive | Remove group. |
| `qualitygates.removeUser` | destructive | Remove user. |
| `qualitygates.rename` | write | Rename for qualitygates. |
| `qualitygates.search` | read | Search for qualitygates. |
| `qualitygates.searchGroups` | read | Search groups. |
| `qualitygates.searchUsers` | read | Search users. |
| `qualitygates.select` | write | Select for qualitygates. |
| `qualitygates.setAsDefault` | destructive | Set as default. |
| `qualitygates.show` | read | Show for qualitygates. |
| `qualitygates.updateCondition` | write | Update condition. |
| `qualityprofiles.activateRule` | destructive | Activate rule. |
| `qualityprofiles.activateRules` | destructive | Activate rules. |
| `qualityprofiles.addProject` | write | Add project. |
| `qualityprofiles.changeParent` | write | Change parent. |
| `qualityprofiles.copy` | write | Copy for qualityprofiles. |
| `qualityprofiles.create` | write | Create for qualityprofiles. |
| `qualityprofiles.deactivateRule` | destructive | Deactivate rule. |
| `qualityprofiles.deactivateRules` | destructive | Deactivate rules. |
| `qualityprofiles.delete` | destructive | Delete for qualityprofiles. |
| `qualityprofiles.removeProject` | destructive | Remove project. |
| `qualityprofiles.rename` | write | Rename for qualityprofiles. |
| `qualityprofiles.setDefault` | destructive | Set default. |
| `rules.create` | write | Create for rules. |
| `rules.delete` | destructive | Delete for rules. |
| `rules.update` | write | Update for rules. |
| `views.addApplication` | write | Add application. |
| `views.addApplicationBranch` | write | Add application branch. |
| `views.addPortfolio` | write | Add portfolio. |
| `views.addProject` | write | Add project. |
| `views.addProjectBranch` | write | Add project branch. |
| `views.applications` | read | Applications for views. |
| `views.create` | write | Create for views. |
| `views.delete` | destructive | Delete for views. |
| `views.list` | read | List for views. |
| `views.move` | write | Move for views. |
| `views.moveOptions` | read | Move options. |
| `views.portfolios` | read | Portfolios for views. |
| `views.removeApplication` | destructive | Remove application. |
| `views.removeApplicationBranch` | destructive | Remove application branch. |
| `views.removePortfolio` | destructive | Remove portfolio. |
| `views.removeProject` | destructive | Remove project. |
| `views.removeProjectBranch` | destructive | Remove project branch. |
| `views.setManualMode` | write | Set manual mode. |
| `views.setNoneMode` | write | Set none mode. |
| `views.setRegexpMode` | write | Set regexp mode. |
| `views.setRemainingProjectsMode` | write | Set remaining projects mode. |
| `views.setTagsMode` | write | Set tags mode. |
| `views.show` | read | Show for views. |
| `views.update` | write | Update for views. |
| `webhooks.create` | destructive | Create for webhooks. |
| `webhooks.delete` | destructive | Delete for webhooks. |
| `webhooks.list` | read | List for webhooks. |
| `webhooks.update` | destructive | Update for webhooks. |
