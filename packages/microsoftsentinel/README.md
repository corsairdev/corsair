# @corsair-dev/microsoftsentinel

Manage Microsoft Sentinel workspaces through Azure Resource Manager: incidents with comments, tasks and relations, analytics and automation rules, watchlists, threat intelligence indicators, hunts and bookmarks, entities, data connectors, content hub packages and templates, source control, workspace manager and settings (174 operations).

## Install

```bash
pnpm add @corsair-dev/microsoftsentinel
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alertRuleActions.createOrUpdate` | `microsoftsentinel.api.alertRuleActions.createOrUpdate` | `destructive` | Creates or updates the action of alert rule. Attaches a Logic Apps playbook that runs on every alert of the rule. |
| `alertRuleActions.delete` | `microsoftsentinel.api.alertRuleActions.delete` | `destructive` | Delete the action of alert rule. |
| `alertRuleActions.get` | `microsoftsentinel.api.alertRuleActions.get` | `read` | Gets the action of alert rule. |
| `alertRuleActions.list` | `microsoftsentinel.api.alertRuleActions.list` | `read` | Gets all actions of alert rule. |
| `alertRuleRuns.get` | `microsoftsentinel.api.alertRuleRuns.get` | `read` | Gets the triggered analytics rule run (preview). |
| `alertRuleRuns.list` | `microsoftsentinel.api.alertRuleRuns.list` | `read` | Gets the triggered analytics rule runs (preview). |
| `alertRules.createOrUpdate` | `microsoftsentinel.api.alertRules.createOrUpdate` | `destructive` | Creates or updates the alert rule. Changing a rule can turn off or narrow a detection. |
| `alertRules.delete` | `microsoftsentinel.api.alertRules.delete` | `destructive` | Delete the alert rule. |
| `alertRules.get` | `microsoftsentinel.api.alertRules.get` | `read` | Gets the alert rule. |
| `alertRules.list` | `microsoftsentinel.api.alertRules.list` | `read` | Gets all alert rules. |
| `alertRules.triggerRun` | `microsoftsentinel.api.alertRules.triggerRun` | `destructive` | triggers analytics rule run (preview). Runs the rule now; incidents it creates trigger automation. The run starts in the background: the answer is `{status: "Running", location}`, and alertRuleRuns.list shows the run and its result. |
| `alertRuleTemplates.get` | `microsoftsentinel.api.alertRuleTemplates.get` | `read` | Gets the alert rule template. |
| `alertRuleTemplates.list` | `microsoftsentinel.api.alertRuleTemplates.list` | `read` | Gets all alert rule templates. |
| `automationRules.createOrUpdate` | `microsoftsentinel.api.automationRules.createOrUpdate` | `destructive` | Creates or updates the automation rule. An automation rule can close, reassign or relabel incidents and run playbooks automatically. |
| `automationRules.delete` | `microsoftsentinel.api.automationRules.delete` | `destructive` | Delete the automation rule. |
| `automationRules.get` | `microsoftsentinel.api.automationRules.get` | `read` | Gets the automation rule. |
| `automationRules.list` | `microsoftsentinel.api.automationRules.list` | `read` | Gets all automation rules. |
| `billingStatistics.get` | `microsoftsentinel.api.billingStatistics.get` | `read` | Gets a billing statistic (preview). |
| `billingStatistics.list` | `microsoftsentinel.api.billingStatistics.list` | `read` | Gets all Microsoft Sentinel billing statistics (preview). |
| `bookmarkRelations.createOrUpdate` | `microsoftsentinel.api.bookmarkRelations.createOrUpdate` | `write` | Creates the bookmark relation (preview). |
| `bookmarkRelations.delete` | `microsoftsentinel.api.bookmarkRelations.delete` | `destructive` | Delete the bookmark relation (preview). |
| `bookmarkRelations.get` | `microsoftsentinel.api.bookmarkRelations.get` | `read` | Gets a bookmark relation (preview). |
| `bookmarkRelations.list` | `microsoftsentinel.api.bookmarkRelations.list` | `read` | Gets all bookmark relations (preview). |
| `bookmarks.createOrUpdate` | `microsoftsentinel.api.bookmarks.createOrUpdate` | `write` | Creates or updates the bookmark. |
| `bookmarks.delete` | `microsoftsentinel.api.bookmarks.delete` | `destructive` | Delete the bookmark. |
| `bookmarks.expand` | `microsoftsentinel.api.bookmarks.expand` | `read` | Expand an bookmark (preview). |
| `bookmarks.get` | `microsoftsentinel.api.bookmarks.get` | `read` | Gets a bookmark. |
| `bookmarks.list` | `microsoftsentinel.api.bookmarks.list` | `read` | Gets all bookmarks. |
| `contentPackages.get` | `microsoftsentinel.api.contentPackages.get` | `read` | Gets an installed packages by its id. |
| `contentPackages.install` | `microsoftsentinel.api.contentPackages.install` | `destructive` | Install a package to the workspace. Installs a solution package with its rules, workbooks and playbooks. |
| `contentPackages.list` | `microsoftsentinel.api.contentPackages.list` | `read` | Gets all installed packages. |
| `contentPackages.uninstall` | `microsoftsentinel.api.contentPackages.uninstall` | `destructive` | Uninstall a package from the workspace. Removes a solution package. |
| `contentTemplates.delete` | `microsoftsentinel.api.contentTemplates.delete` | `destructive` | Delete an installed template. |
| `contentTemplates.get` | `microsoftsentinel.api.contentTemplates.get` | `read` | Gets a template byt its identifier. Expandable properties: - properties/mainTemplate - properties/dependantTemplates. |
| `contentTemplates.install` | `microsoftsentinel.api.contentTemplates.install` | `destructive` | Install a template. Installs a content template (rule, workbook or playbook). |
| `contentTemplates.list` | `microsoftsentinel.api.contentTemplates.list` | `read` | Gets all installed templates. Expandable properties: - properties/mainTemplate - properties/dependantTemplates. |
| `dataConnectorDefinitions.createOrUpdate` | `microsoftsentinel.api.dataConnectorDefinitions.createOrUpdate` | `destructive` | Creates or updates the data connector definition. Changes a connector definition the workspace's connectors are built from. |
| `dataConnectorDefinitions.delete` | `microsoftsentinel.api.dataConnectorDefinitions.delete` | `destructive` | Delete the data connector definition. |
| `dataConnectorDefinitions.get` | `microsoftsentinel.api.dataConnectorDefinitions.get` | `read` | Gets a data connector definition. |
| `dataConnectorDefinitions.list` | `microsoftsentinel.api.dataConnectorDefinitions.list` | `read` | Gets all data connector definitions. |
| `dataConnectors.checkRequirements` | `microsoftsentinel.api.dataConnectors.checkRequirements` | `read` | Get requirements state for a data connector type (preview). |
| `dataConnectors.connect` | `microsoftsentinel.api.dataConnectors.connect` | `destructive` | Connects a data connector (preview). Stores the connector's credentials and starts ingesting data. |
| `dataConnectors.createOrUpdate` | `microsoftsentinel.api.dataConnectors.createOrUpdate` | `destructive` | Creates or updates the data connector. Changes what data the workspace ingests and can carry connector credentials. |
| `dataConnectors.delete` | `microsoftsentinel.api.dataConnectors.delete` | `destructive` | Delete the data connector. |
| `dataConnectors.disconnect` | `microsoftsentinel.api.dataConnectors.disconnect` | `destructive` | Disconnect a data connector (preview). Stops the connector ingesting data. |
| `dataConnectors.get` | `microsoftsentinel.api.dataConnectors.get` | `read` | Gets a data connector. |
| `dataConnectors.list` | `microsoftsentinel.api.dataConnectors.list` | `read` | Gets all data connectors. |
| `enrichment.getDomainWhois` | `microsoftsentinel.api.enrichment.getDomainWhois` | `read` | Get whois information for a single domain name (preview). |
| `enrichment.getIpGeodata` | `microsoftsentinel.api.enrichment.getIpGeodata` | `read` | Get geodata for a single IP address (preview). |
| `entities.expand` | `microsoftsentinel.api.entities.expand` | `read` | Expands an entity (preview). |
| `entities.get` | `microsoftsentinel.api.entities.get` | `read` | Gets an entity (preview). |
| `entities.getInsights` | `microsoftsentinel.api.entities.getInsights` | `read` | Execute Insights for an entity (preview). |
| `entities.getTimeline` | `microsoftsentinel.api.entities.getTimeline` | `read` | Timeline for an entity (preview). |
| `entities.list` | `microsoftsentinel.api.entities.list` | `read` | Gets all entities (preview). |
| `entities.listQueries` | `microsoftsentinel.api.entities.listQueries` | `read` | Get Insights and Activities for an entity (preview). |
| `entities.runPlaybook` | `microsoftsentinel.api.entities.runPlaybook` | `destructive` | Triggers playbook on a specific entity. Runs a Logic Apps playbook, which can act on other systems. |
| `entityQueries.createOrUpdate` | `microsoftsentinel.api.entityQueries.createOrUpdate` | `write` | Creates or updates the entity query (preview). |
| `entityQueries.delete` | `microsoftsentinel.api.entityQueries.delete` | `destructive` | Delete the entity query (preview). |
| `entityQueries.get` | `microsoftsentinel.api.entityQueries.get` | `read` | Gets an entity query (preview). |
| `entityQueries.list` | `microsoftsentinel.api.entityQueries.list` | `read` | Gets all entity queries (preview). |
| `entityQueryTemplates.get` | `microsoftsentinel.api.entityQueryTemplates.get` | `read` | Gets an entity query (preview). |
| `entityQueryTemplates.list` | `microsoftsentinel.api.entityQueryTemplates.list` | `read` | Gets all entity query templates (preview). |
| `entityRelations.get` | `microsoftsentinel.api.entityRelations.get` | `read` | Gets an entity relation (preview). |
| `entityRelations.list` | `microsoftsentinel.api.entityRelations.list` | `read` | Gets all relations of an entity (preview). |
| `fileImports.create` | `microsoftsentinel.api.fileImports.create` | `write` | Creates the file import (preview). The plugin uploads `file` to the signed storage link Sentinel answers with (up to 25 MiB through the plugin), and the link is not returned; fileImports.get then shows the import's state. |
| `fileImports.delete` | `microsoftsentinel.api.fileImports.delete` | `destructive` | Delete the file import (preview). The file import is deleted in the background: the answer is then `{status: "Running", location}`; fileImports.get shows its state until it is gone. |
| `fileImports.downloadErrorFile` | `microsoftsentinel.api.fileImports.downloadErrorFile` | `read` | Downloads the error file of a file import (preview): the records that failed validation, with the reason for each. The plugin reads the signed link from fileImports.get and fetches the file; it fails when the import has no error file. |
| `fileImports.get` | `microsoftsentinel.api.fileImports.get` | `read` | Gets a file import (preview). |
| `fileImports.list` | `microsoftsentinel.api.fileImports.list` | `read` | Gets all file imports (preview). |
| `huntComments.createOrUpdate` | `microsoftsentinel.api.huntComments.createOrUpdate` | `write` | Creates or updates a hunt relation (preview). |
| `huntComments.delete` | `microsoftsentinel.api.huntComments.delete` | `destructive` | Delete a hunt comment (preview). |
| `huntComments.get` | `microsoftsentinel.api.huntComments.get` | `read` | Gets a hunt comment (preview). |
| `huntComments.list` | `microsoftsentinel.api.huntComments.list` | `read` | Gets all hunt comments (preview). |
| `huntRelations.createOrUpdate` | `microsoftsentinel.api.huntRelations.createOrUpdate` | `write` | Creates or updates a hunt relation (preview). |
| `huntRelations.delete` | `microsoftsentinel.api.huntRelations.delete` | `destructive` | Delete a hunt relation (preview). |
| `huntRelations.get` | `microsoftsentinel.api.huntRelations.get` | `read` | Gets a hunt relation (preview). |
| `huntRelations.list` | `microsoftsentinel.api.huntRelations.list` | `read` | Gets all hunt relations (preview). |
| `hunts.createOrUpdate` | `microsoftsentinel.api.hunts.createOrUpdate` | `write` | Create or update a hunt (preview). |
| `hunts.delete` | `microsoftsentinel.api.hunts.delete` | `destructive` | Delete a hunt (preview). |
| `hunts.get` | `microsoftsentinel.api.hunts.get` | `read` | Gets a hunt, without relations and comments (preview). |
| `hunts.list` | `microsoftsentinel.api.hunts.list` | `read` | Gets all hunts, without relations and comments (preview). |
| `incidentComments.createOrUpdate` | `microsoftsentinel.api.incidentComments.createOrUpdate` | `write` | Creates or updates a comment for a given incident. |
| `incidentComments.delete` | `microsoftsentinel.api.incidentComments.delete` | `destructive` | Deletes a comment for a given incident. |
| `incidentComments.get` | `microsoftsentinel.api.incidentComments.get` | `read` | Gets an incident comment. |
| `incidentComments.list` | `microsoftsentinel.api.incidentComments.list` | `read` | Gets all comments for a given incident. |
| `incidentRelations.createOrUpdate` | `microsoftsentinel.api.incidentRelations.createOrUpdate` | `write` | Creates or updates the incident relation. |
| `incidentRelations.delete` | `microsoftsentinel.api.incidentRelations.delete` | `destructive` | Deletes a relation for a given incident. |
| `incidentRelations.get` | `microsoftsentinel.api.incidentRelations.get` | `read` | Gets a relation for a given incident. |
| `incidentRelations.list` | `microsoftsentinel.api.incidentRelations.list` | `read` | Gets all relations for a given incident. |
| `incidents.createOrUpdate` | `microsoftsentinel.api.incidents.createOrUpdate` | `destructive` | Creates or updates an incident. Replaces the incident: closing one (status Closed, a classification) dismisses the finding. Get it first and send back every field to keep, with its etag. |
| `incidents.delete` | `microsoftsentinel.api.incidents.delete` | `destructive` | Deletes a given incident. |
| `incidents.get` | `microsoftsentinel.api.incidents.get` | `read` | Gets a given incident. |
| `incidents.list` | `microsoftsentinel.api.incidents.list` | `read` | Gets all incidents. |
| `incidents.listAlerts` | `microsoftsentinel.api.incidents.listAlerts` | `read` | Gets all alerts for an incident. |
| `incidents.listBookmarks` | `microsoftsentinel.api.incidents.listBookmarks` | `read` | Gets all bookmarks for an incident. |
| `incidents.listEntities` | `microsoftsentinel.api.incidents.listEntities` | `read` | Gets all entities for an incident. |
| `incidents.runPlaybook` | `microsoftsentinel.api.incidents.runPlaybook` | `destructive` | Triggers playbook on a specific incident. Runs a Logic Apps playbook, which can act on other systems. |
| `incidentTasks.createOrUpdate` | `microsoftsentinel.api.incidentTasks.createOrUpdate` | `write` | Creates or updates the incident task. |
| `incidentTasks.delete` | `microsoftsentinel.api.incidentTasks.delete` | `destructive` | Delete the incident task. |
| `incidentTasks.get` | `microsoftsentinel.api.incidentTasks.get` | `read` | Gets an incident task. |
| `incidentTasks.list` | `microsoftsentinel.api.incidentTasks.list` | `read` | Gets all incident tasks. |
| `metadata.create` | `microsoftsentinel.api.metadata.create` | `write` | Create a Metadata. |
| `metadata.delete` | `microsoftsentinel.api.metadata.delete` | `destructive` | Delete a Metadata. |
| `metadata.get` | `microsoftsentinel.api.metadata.get` | `read` | Get a Metadata. |
| `metadata.list` | `microsoftsentinel.api.metadata.list` | `read` | List of all metadata. |
| `metadata.update` | `microsoftsentinel.api.metadata.update` | `write` | Update an existing Metadata. |
| `mlAnalyticsSettings.createOrUpdate` | `microsoftsentinel.api.mlAnalyticsSettings.createOrUpdate` | `destructive` | Creates or updates the Security ML Analytics Settings. Can turn off or change a machine learning anomaly detection. |
| `mlAnalyticsSettings.delete` | `microsoftsentinel.api.mlAnalyticsSettings.delete` | `destructive` | Delete the Security ML Analytics Settings. |
| `mlAnalyticsSettings.get` | `microsoftsentinel.api.mlAnalyticsSettings.get` | `read` | Gets the Security ML Analytics Settings. |
| `mlAnalyticsSettings.list` | `microsoftsentinel.api.mlAnalyticsSettings.list` | `read` | Gets all Security ML Analytics Settings. |
| `officeConsents.delete` | `microsoftsentinel.api.officeConsents.delete` | `destructive` | Delete the office365 consent (preview). |
| `officeConsents.get` | `microsoftsentinel.api.officeConsents.get` | `read` | Gets an office365 consent (preview). |
| `officeConsents.list` | `microsoftsentinel.api.officeConsents.list` | `read` | Gets all office365 consents (preview). |
| `onboardingStates.create` | `microsoftsentinel.api.onboardingStates.create` | `destructive` | Create Sentinel onboarding state. Turns on Microsoft Sentinel for the workspace (billed per GB ingested). |
| `onboardingStates.delete` | `microsoftsentinel.api.onboardingStates.delete` | `destructive` | Delete Sentinel onboarding state. |
| `onboardingStates.get` | `microsoftsentinel.api.onboardingStates.get` | `read` | Get Sentinel onboarding state. |
| `onboardingStates.list` | `microsoftsentinel.api.onboardingStates.list` | `read` | Gets all Sentinel onboarding states. |
| `operations.list` | `microsoftsentinel.api.operations.list` | `read` | Lists all operations available Azure Security Insights Resource Provider. |
| `productPackages.get` | `microsoftsentinel.api.productPackages.get` | `read` | Gets a package by its identifier from the catalog. |
| `productPackages.list` | `microsoftsentinel.api.productPackages.list` | `read` | Gets all packages from the catalog. Expandable properties: - properties/installed - properties/packagedContent. |
| `productTemplates.get` | `microsoftsentinel.api.productTemplates.get` | `read` | Gets a template by its identifier. |
| `productTemplates.list` | `microsoftsentinel.api.productTemplates.list` | `read` | Gets all templates in the catalog. |
| `recommendations.get` | `microsoftsentinel.api.recommendations.get` | `read` | Gets a recommendation by its id (preview). |
| `recommendations.list` | `microsoftsentinel.api.recommendations.list` | `read` | Gets a list of all recommendations (preview). |
| `recommendations.reevaluate` | `microsoftsentinel.api.recommendations.reevaluate` | `write` | Reevaluate a recommendation (preview). |
| `recommendations.update` | `microsoftsentinel.api.recommendations.update` | `destructive` | Patch a recommendation (preview). Dismissing or completing a recommendation hides it. |
| `settings.delete` | `microsoftsentinel.api.settings.delete` | `destructive` | Delete setting of the product (preview). |
| `settings.get` | `microsoftsentinel.api.settings.get` | `read` | Gets a setting (preview). |
| `settings.list` | `microsoftsentinel.api.settings.list` | `read` | List of all the settings (preview). |
| `settings.update` | `microsoftsentinel.api.settings.update` | `destructive` | Updates setting (preview). Workspace settings turn features such as Anomalies, UEBA and EyesOn on or off. |
| `sourceControls.create` | `microsoftsentinel.api.sourceControls.create` | `destructive` | Creates a source control. Connects a repository with its access token and deploys its content to the workspace. |
| `sourceControls.delete` | `microsoftsentinel.api.sourceControls.delete` | `destructive` | Delete a source control. |
| `sourceControls.get` | `microsoftsentinel.api.sourceControls.get` | `read` | Gets a source control byt its identifier. |
| `sourceControls.list` | `microsoftsentinel.api.sourceControls.list` | `read` | Gets all source controls, without source control items. |
| `sourceControls.listRepositories` | `microsoftsentinel.api.sourceControls.listRepositories` | `read` | Gets a list of repositories metadata. |
| `threatIndicators.appendTags` | `microsoftsentinel.api.threatIndicators.appendTags` | `write` | Append tags to a threat intelligence indicator. |
| `threatIndicators.createNew` | `microsoftsentinel.api.threatIndicators.createNew` | `write` | Create a new threat intelligence indicator. |
| `threatIndicators.createOrUpdate` | `microsoftsentinel.api.threatIndicators.createOrUpdate` | `destructive` | Update a threat Intelligence indicator. Replaces the indicator; setting `revoked` stops it matching. |
| `threatIndicators.delete` | `microsoftsentinel.api.threatIndicators.delete` | `destructive` | Delete a threat intelligence indicator. |
| `threatIndicators.get` | `microsoftsentinel.api.threatIndicators.get` | `read` | View a threat intelligence indicator by name. |
| `threatIndicators.list` | `microsoftsentinel.api.threatIndicators.list` | `read` | Get all threat intelligence indicators. |
| `threatIndicators.listMetrics` | `microsoftsentinel.api.threatIndicators.listMetrics` | `read` | Get threat intelligence indicators metrics (Indicators counts by Type, Threat Type, Source). |
| `threatIndicators.query` | `microsoftsentinel.api.threatIndicators.query` | `read` | Query threat intelligence indicators as per filtering criteria. |
| `threatIndicators.replaceTags` | `microsoftsentinel.api.threatIndicators.replaceTags` | `destructive` | Replace tags added to a threat intelligence indicator. Replaces all of the indicator's tags. |
| `threatIntelligence.count` | `microsoftsentinel.api.threatIntelligence.count` | `read` | Gets the count of all TI objects for the workspace (preview). |
| `threatIntelligence.query` | `microsoftsentinel.api.threatIntelligence.query` | `read` | Gets all TI objects for the workspace (preview). |
| `watchlistItems.createOrUpdate` | `microsoftsentinel.api.watchlistItems.createOrUpdate` | `destructive` | Create or update a watchlist item. Analytics rules often read watchlists as allow lists, so an added or changed item can silence a detection. |
| `watchlistItems.delete` | `microsoftsentinel.api.watchlistItems.delete` | `destructive` | Delete a watchlist item. |
| `watchlistItems.get` | `microsoftsentinel.api.watchlistItems.get` | `read` | Get a watchlist item. |
| `watchlistItems.list` | `microsoftsentinel.api.watchlistItems.list` | `read` | Get all watchlist Items. |
| `watchlists.createOrUpdate` | `microsoftsentinel.api.watchlists.createOrUpdate` | `destructive` | Create or update a Watchlist and its Watchlist Items (bulk creation, e.g. through text/csv content type). To create a Watchlist and its Items, we should call this endpoint with rawContent and contentType properties. Replaces the watchlist; analytics rules often read watchlists as allow lists, so a change can silence a detection. |
| `watchlists.delete` | `microsoftsentinel.api.watchlists.delete` | `destructive` | Delete a watchlist. A large watchlist is deleted in the background: the answer is then `{status: "Running", location}`, and watchlists.get answers 404 once it is gone. |
| `watchlists.get` | `microsoftsentinel.api.watchlists.get` | `read` | Get a watchlist, without its watchlist items. |
| `watchlists.list` | `microsoftsentinel.api.watchlists.list` | `read` | Get all watchlists, without watchlist items. |
| `workspaceManagerAssignments.createOrUpdate` | `microsoftsentinel.api.workspaceManagerAssignments.createOrUpdate` | `destructive` | Creates or updates a workspace manager assignment (preview). Changes which content is deployed to member workspaces. |
| `workspaceManagerAssignments.delete` | `microsoftsentinel.api.workspaceManagerAssignments.delete` | `destructive` | Deletes a workspace manager assignment (preview). |
| `workspaceManagerAssignments.get` | `microsoftsentinel.api.workspaceManagerAssignments.get` | `read` | Gets a workspace manager assignment (preview). |
| `workspaceManagerAssignments.list` | `microsoftsentinel.api.workspaceManagerAssignments.list` | `read` | Get all workspace manager assignments for the Sentinel workspace manager (preview). |
| `workspaceManagerConfigurations.createOrUpdate` | `microsoftsentinel.api.workspaceManagerConfigurations.createOrUpdate` | `destructive` | Creates or updates a workspace manager configuration (preview). Turns workspace manager on or off for the workspace. |
| `workspaceManagerConfigurations.delete` | `microsoftsentinel.api.workspaceManagerConfigurations.delete` | `destructive` | Deletes a workspace manager configuration (preview). |
| `workspaceManagerConfigurations.get` | `microsoftsentinel.api.workspaceManagerConfigurations.get` | `read` | Gets a workspace manager configuration (preview). |
| `workspaceManagerConfigurations.list` | `microsoftsentinel.api.workspaceManagerConfigurations.list` | `read` | Gets all workspace manager configurations for a Sentinel workspace (preview). |
| `workspaceManagerGroups.createOrUpdate` | `microsoftsentinel.api.workspaceManagerGroups.createOrUpdate` | `destructive` | Creates or updates a workspace manager group (preview). Changes which workspaces receive content from this one. |
| `workspaceManagerGroups.delete` | `microsoftsentinel.api.workspaceManagerGroups.delete` | `destructive` | Deletes a workspace manager group (preview). |
| `workspaceManagerGroups.get` | `microsoftsentinel.api.workspaceManagerGroups.get` | `read` | Gets a workspace manager group (preview). |
| `workspaceManagerGroups.list` | `microsoftsentinel.api.workspaceManagerGroups.list` | `read` | Gets all workspace manager groups in the Sentinel workspace manager (preview). |
| `workspaceManagerJobs.create` | `microsoftsentinel.api.workspaceManagerJobs.create` | `destructive` | Create a job for the specified workspace manager assignment (preview). Deploys the assignment's content to every member workspace now. |
| `workspaceManagerJobs.delete` | `microsoftsentinel.api.workspaceManagerJobs.delete` | `destructive` | Deletes the specified job from the specified workspace manager assignment (preview). |
| `workspaceManagerJobs.get` | `microsoftsentinel.api.workspaceManagerJobs.get` | `read` | Gets a job (preview). |
| `workspaceManagerJobs.list` | `microsoftsentinel.api.workspaceManagerJobs.list` | `read` | Get all jobs for the specified workspace manager assignment (preview). |
| `workspaceManagerMembers.createOrUpdate` | `microsoftsentinel.api.workspaceManagerMembers.createOrUpdate` | `destructive` | Creates or updates a workspace manager member (preview). Adds a workspace that receives content from this one. |
| `workspaceManagerMembers.delete` | `microsoftsentinel.api.workspaceManagerMembers.delete` | `destructive` | Deletes a workspace manager member (preview). |
| `workspaceManagerMembers.get` | `microsoftsentinel.api.workspaceManagerMembers.get` | `read` | Gets a workspace manager member (preview). |
| `workspaceManagerMembers.list` | `microsoftsentinel.api.workspaceManagerMembers.list` | `read` | Gets all workspace manager members that exist for the given Sentinel workspace manager (preview). |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/microsoftsentinel

## License

Apache-2.0
