# @corsair-dev/tableau

Manage Tableau Cloud or Server workbooks, data sources, projects, users, flows, collections, and Tableau Pulse with 191 documented operations.

## Install

```bash
pnpm add @corsair-dev/tableau
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `collections.create` | `tableau.api.collections.create` | `write` | Creates a new collection. |
| `collections.delete` | `tableau.api.collections.delete` | `destructive` | Deletes collections. |
| `collections.deleteMany` | `tableau.api.collections.deleteMany` | `destructive` | Deletes collections. |
| `collections.get` | `tableau.api.collections.get` | `read` | Gets the details of a collection. |
| `collections.items.addMany` | `tableau.api.collections.items.addMany` | `write` | Adds items to a collection. |
| `collections.items.list` | `tableau.api.collections.items.list` | `read` | Lists items in a collection. |
| `collections.items.removeMany` | `tableau.api.collections.items.removeMany` | `destructive` | Removes items from a collection. |
| `collections.items.reorder` | `tableau.api.collections.items.reorder` | `write` | Reorders items in a collection. |
| `collections.list` | `tableau.api.collections.list` | `read` | Lists collections in Tableau. |
| `collections.updateMany` | `tableau.api.collections.updateMany` | `write` | Batch updates collections. |
| `content.search` | `tableau.api.content.search` | `read` | Searches across all supported content types for objects relevant to the search expression specified in the querystring of the request URI. |
| `content.suggest` | `tableau.api.content.suggest` | `read` | Returns a specified number of suggestions for auto-completion of user input as they type. You can specify content types of suggestions and prioritize recently viewed content. |
| `customDomains.createSettings` | `tableau.api.customDomains.createSettings` | `write` | Starts the process of custom domain setup for a Tableau site. For more information, see Setup Steps to Enable a Custom Domain. |
| `customDomains.deleteSettings` | `tableau.api.customDomains.deleteSettings` | `destructive` | Deletes the custom domain setup for a Tableau site. |
| `customDomains.get` | `tableau.api.customDomains.get` | `read` | Gets the custom domain for a Tableau site, if one is provisioned. For more information about how, see Using Custom Domains. |
| `customDomains.getSettings` | `tableau.api.customDomains.getSettings` | `read` | Gets the custom domain settings for a Tableau site. |
| `customDomains.updateSettings` | `tableau.api.customDomains.updateSettings` | `write` | Updates the custom domain setup for a Tableau site. For more information, see Setup Steps to Enable a Custom Domain. |
| `customViews.delete` | `tableau.api.customViews.delete` | `destructive` | Delete a custom view. |
| `customViews.get` | `tableau.api.customViews.get` | `read` | Get the details of a custom view. |
| `customViews.list` | `tableau.api.customViews.list` | `read` | List custom views on the signed-in site. |
| `customViews.update` | `tableau.api.customViews.update` | `write` | Update a custom view. |
| `dataSources.connections.list` | `tableau.api.dataSources.connections.list` | `read` | List the connections for a published data source. |
| `dataSources.delete` | `tableau.api.dataSources.delete` | `destructive` | Delete a published data source. |
| `dataSources.download` | `tableau.api.dataSources.download` | `read` | Download a published data source. |
| `dataSources.get` | `tableau.api.dataSources.get` | `read` | Get the details of a published data source. |
| `dataSources.list` | `tableau.api.dataSources.list` | `read` | List published data sources in the signed-in site. |
| `dataSources.publish` | `tableau.api.dataSources.publish` | `destructive` | Publish a data source file to a site project. |
| `dataSources.refresh` | `tableau.api.dataSources.refresh` | `write` | Queue a data source refresh. |
| `dataSources.revisions.delete` | `tableau.api.dataSources.revisions.delete` | `destructive` | Delete a saved data source revision. |
| `dataSources.revisions.list` | `tableau.api.dataSources.revisions.list` | `read` | List revisions for a published data source. |
| `dataSources.update` | `tableau.api.dataSources.update` | `write` | Update a data source's metadata, owner or project. |
| `extensions.blockList.create` | `tableau.api.extensions.blockList.create` | `write` | Block dashboard extension on server - Retired in API 3.21. |
| `extensions.blockList.delete` | `tableau.api.extensions.blockList.delete` | `destructive` | Unblock dashboard extension on server - Retired in API 3.21. |
| `extensions.blockList.get` | `tableau.api.extensions.blockList.get` | `read` | Get blocked dashboard extension on server - Retired in API 3.21. |
| `extensions.blockList.list` | `tableau.api.extensions.blockList.list` | `read` | List blocked dashboard extensions on server - Retired in API 3.21. |
| `extensions.connections.create` | `tableau.api.extensions.connections.create` | `write` | Adds a new analytics extension connection for an external service to a site. |
| `extensions.connections.delete` | `tableau.api.extensions.connections.delete` | `destructive` | Deletes a specific analytics extension connection for an external service from a site. |
| `extensions.connections.get` | `tableau.api.extensions.connections.get` | `read` | Get the details of a specified analytics extension connection to an external service. |
| `extensions.connections.list` | `tableau.api.extensions.connections.list` | `read` | Lists a site's analytics extension connections for external services. |
| `extensions.connections.update` | `tableau.api.extensions.connections.update` | `write` | Updates the details of specified analytics extension connection for an external service to a site. |
| `extensions.safeList.create` | `tableau.api.extensions.safeList.create` | `write` | Allow dashboard extension on site - Retired in API 3.21. |
| `extensions.safeList.delete` | `tableau.api.extensions.safeList.delete` | `destructive` | Disallow dashboard extension on site - Retired in API 3.21. |
| `extensions.safeList.get` | `tableau.api.extensions.safeList.get` | `read` | Get allowed dashboard extension on site - Retired in API 3.21. |
| `extensions.safeList.list` | `tableau.api.extensions.safeList.list` | `read` | List allowed dashboard extensions on site - Retired in API 3.21. |
| `extensions.safeList.update` | `tableau.api.extensions.safeList.update` | `write` | Update settings for allowed dashboard extension on site - Retired in API 3.21. |
| `extensions.serverAnalytics.get` | `tableau.api.extensions.serverAnalytics.get` | `read` | Gets the enabled/disabled state of analytics extensions on a server. |
| `extensions.serverAnalytics.update` | `tableau.api.extensions.serverAnalytics.update` | `write` | Enables or disables analytics extensions on a server. |
| `extensions.serverDashboard.get` | `tableau.api.extensions.serverDashboard.get` | `read` | List settings for dashboard extensions on server - Retired in API 3.21. |
| `extensions.serverDashboard.update` | `tableau.api.extensions.serverDashboard.update` | `write` | Update dashboard extensions settings of server - Retired in API 3.21. |
| `extensions.siteAnalytics.get` | `tableau.api.extensions.siteAnalytics.get` | `read` | Gets the enabled/disabled state of analytics extensions on a site. |
| `extensions.siteAnalytics.update` | `tableau.api.extensions.siteAnalytics.update` | `write` | Enables or disables analytics extensions on a site. |
| `extensions.siteDashboard.get` | `tableau.api.extensions.siteDashboard.get` | `read` | List dashboard extension settings of site - Retired in API 3.21. |
| `extensions.siteDashboard.update` | `tableau.api.extensions.siteDashboard.update` | `write` | Update dashboard extension settings of site - Retired in API 3.21. |
| `extensions.workbookConnections.get` | `tableau.api.extensions.workbookConnections.get` | `read` | Gets basic details, including connection type and name, of the analytics extension connection to an external service that the specified workbook is currently using. |
| `extensions.workbookConnections.list` | `tableau.api.extensions.workbookConnections.list` | `read` | Lists basic details of each analytics extension connection available for a specified workbook, including connection type and name. |
| `extensions.workbookConnections.remove` | `tableau.api.extensions.workbookConnections.remove` | `destructive` | Remove the currently used analytics extension connection to an external service from the specified workbook. The connection remains configured, and is available for further usage by the workbook. |
| `extensions.workbookConnections.set` | `tableau.api.extensions.workbookConnections.set` | `write` | Updates the analytics extension connection to external service currently used by a workbook. |
| `extractTasks.get` | `tableau.api.extractTasks.get` | `read` | Get an extract refresh task. |
| `extractTasks.list` | `tableau.api.extractTasks.list` | `read` | List extract refresh tasks on the site. |
| `extractTasks.run` | `tableau.api.extractTasks.run` | `write` | Run an extract refresh task now. |
| `flows.delete` | `tableau.api.flows.delete` | `destructive` | Delete a flow from the signed-in site. |
| `flows.download` | `tableau.api.flows.download` | `read` | Download a published flow. |
| `flows.get` | `tableau.api.flows.get` | `read` | Get the details of a flow. |
| `flows.list` | `tableau.api.flows.list` | `read` | List flows on the signed-in site. |
| `flows.publish` | `tableau.api.flows.publish` | `destructive` | Publish a flow file to a site project. |
| `flows.run` | `tableau.api.flows.run` | `destructive` | Run a flow and its outputs now. |
| `flows.runs.get` | `tableau.api.flows.runs.get` | `read` | Get the details of a flow execution. |
| `flows.runs.list` | `tableau.api.flows.runs.list` | `read` | List executions of flows on the site. |
| `flows.tasks.get` | `tableau.api.flows.tasks.get` | `read` | Get a scheduled flow task. |
| `flows.tasks.list` | `tableau.api.flows.tasks.list` | `read` | List scheduled flow tasks on the site. |
| `flows.tasks.run` | `tableau.api.flows.tasks.run` | `destructive` | Run a scheduled flow task now. |
| `flows.update` | `tableau.api.flows.update` | `write` | Update a flow's metadata, owner or project. |
| `groups.create` | `tableau.api.groups.create` | `write` | Create a local group on the signed-in site. |
| `groups.delete` | `tableau.api.groups.delete` | `destructive` | Delete a site group in Tableau. |
| `groups.list` | `tableau.api.groups.list` | `read` | List groups on the signed-in site. |
| `groups.members.add` | `tableau.api.groups.members.add` | `write` | Add an existing assigned-site user to a group. |
| `groups.members.list` | `tableau.api.groups.members.list` | `read` | List the users in a group. |
| `groups.members.remove` | `tableau.api.groups.members.remove` | `destructive` | Remove a user from a group. |
| `groups.update` | `tableau.api.groups.update` | `write` | Update a group's name or role options. |
| `identityPools.authentication.create` | `tableau.api.identityPools.authentication.create` | `write` | Create an instance of OpenID Connect (OIDC) authentication. For more information, see Step 3: Set up authentication in the Tableau Server Help. |
| `identityPools.authentication.delete` | `tableau.api.identityPools.authentication.delete` | `destructive` | Delete an authentication instance. |
| `identityPools.authentication.list` | `tableau.api.identityPools.authentication.list` | `read` | List information about all authentication instances associated with identity pools. |
| `identityPools.authentication.update` | `tableau.api.identityPools.authentication.update` | `write` | Update an authentication instance. **Note:** The request body must specify all the required and desired parameters, not jus the parameters you want to update. |
| `identityPools.create` | `tableau.api.identityPools.create` | `write` | Create an identity pool. For more information, see Step 4: Create an identity pool in the Tableau Server Help. |
| `identityPools.delete` | `tableau.api.identityPools.delete` | `destructive` | Delete an identity pool. **Important:** In Tableau Server, move users to another identity pool before deleting an identity pool. Users will no longer be able to sign in to Tableau Server unless they are a member of an identity pool. |
| `identityPools.get` | `tableau.api.identityPools.get` | `read` | Get information about an identity pool. |
| `identityPools.list` | `tableau.api.identityPools.list` | `read` | List all identity pools. |
| `identityPools.update` | `tableau.api.identityPools.update` | `write` | Update information about an identity pool. |
| `identityStores.create` | `tableau.api.identityStores.create` | `write` | Configure a new local identity store to provision users. For more information, see Step 2: Set up an identity store in the Tableau Server Help. **Note:** This identity store is in addition to the identity store you configured during Tableau Server setup. |
| `identityStores.delete` | `tableau.api.identityStores.delete` | `destructive` | Delete an identity store. **Important:** You cannot delete the identity store you configured during Tableau Server setup. |
| `identityStores.list` | `tableau.api.identityStores.list` | `read` | List information about all identity store instances used to provision users. |
| `jobs.cancel` | `tableau.api.jobs.cancel` | `destructive` | Cancel a background job. |
| `jobs.get` | `tableau.api.jobs.get` | `read` | Get the details and state of a background job. |
| `jobs.list` | `tableau.api.jobs.list` | `read` | List background jobs on the signed-in site. |
| `knowledge.edges.search` | `tableau.api.knowledge.edges.search` | `read` | List the edges connected to a node. |
| `knowledge.graphs.list` | `tableau.api.knowledge.graphs.list` | `read` | List the knowledge graphs on the caller's Tableau site, each with its ID, name, description, status, and `is_primary` flag. |
| `knowledge.nodes.get` | `tableau.api.knowledge.nodes.get` | `read` | Get a single node by its ID, including its business preferences and directly connected nodes. |
| `knowledge.nodes.getImpact` | `tableau.api.knowledge.nodes.getImpact` | `read` | Get the assets that depend on a node, to see the impact if it changes. |
| `knowledge.nodes.getLineage` | `tableau.api.knowledge.nodes.getLineage` | `read` | Get the lineage neighborhood of a node. |
| `knowledge.nodes.search` | `tableau.api.knowledge.nodes.search` | `read` | Search graph nodes using natural-language semantic search. |
| `knowledge.preferences.create` | `tableau.api.knowledge.preferences.create` | `write` | Create a business preference that applies to the whole graph and carries one or more statements. |
| `knowledge.preferences.delete` | `tableau.api.knowledge.preferences.delete` | `destructive` | Delete a business preference created and managed in Tableau Knowledge, along with its statements. |
| `knowledge.preferences.search` | `tableau.api.knowledge.preferences.search` | `read` | Search business preferences across the graph. |
| `knowledge.preferences.searchForNode` | `tableau.api.knowledge.preferences.searchForNode` | `read` | Search the business preferences that apply to the given node. |
| `knowledge.preferences.update` | `tableau.api.knowledge.preferences.update` | `write` | Partially update a business preference. |
| `knowledge.sources.search` | `tableau.api.knowledge.sources.search` | `read` | List the data sources and workbooks connected to the graph. |
| `knowledge.suggestions.search` | `tableau.api.knowledge.suggestions.search` | `read` | Get a report on the health of the graph, including a score and suggested improvements. |
| `projects.create` | `tableau.api.projects.create` | `write` | Create a project on the signed-in site. |
| `projects.delete` | `tableau.api.projects.delete` | `destructive` | Delete a project and its content. |
| `projects.list` | `tableau.api.projects.list` | `read` | List projects on the signed-in site. |
| `projects.update` | `tableau.api.projects.update` | `write` | Update a project and its content permissions. |
| `pulse.alerts.list` | `tableau.api.pulse.alerts.list` | `read` | List the alerts for the authorized user user on a specified site. |
| `pulse.definitions.create` | `tableau.api.pulse.definitions.create` | `write` | Creates a metric definition. |
| `pulse.definitions.delete` | `tableau.api.pulse.definitions.delete` | `destructive` | Deletes a metric definition. |
| `pulse.definitions.get` | `tableau.api.pulse.definitions.get` | `read` | Gets a metric definition and optionally metrics it contains. |
| `pulse.definitions.getMany` | `tableau.api.pulse.definitions.getMany` | `read` | Gets the details of a batch of definitions specified in a comma delimited list of LUIDs. This method is optimized for batches with large numbers of definitions. |
| `pulse.definitions.list` | `tableau.api.pulse.definitions.list` | `read` | Lists the metric definitions configured for a site or, optionally, the details and definition for a specific metric. |
| `pulse.definitions.listMetrics` | `tableau.api.pulse.definitions.listMetrics` | `read` | Lists the metrics contained in a metric definition. |
| `pulse.definitions.listTags` | `tableau.api.pulse.definitions.listTags` | `read` | Lists all definition tags for the site. Results can be filtered by tag value, definition name, or datasource ID. Each result includes the tag value and a count of how many definitions use it. |
| `pulse.definitions.update` | `tableau.api.pulse.definitions.update` | `write` | Updates a metric definition. |
| `pulse.entitlements.get` | `tableau.api.pulse.entitlements.get` | `read` | Returns entitlements available for a site. If entitlements are True, then Pulse premium features are enabled for the site. |
| `pulse.images.generate` | `tableau.api.pulse.images.generate` | `read` | Generates a PNG image of a Pulse metric card with full visual parity to the web UI homepage. |
| `pulse.insights.explore` | `tableau.api.pulse.insights.explore` | `read` | Generates an exploration insight bundle. This provides the BAN, anchor, and followup groups of insights. |
| `pulse.insights.getBan` | `tableau.api.pulse.insights.getBan` | `read` | Generates a bundle the current aggregated value for each metric. > **Version:** Available in API 3.21 (Tableau Cloud December 2023) and later. Not available for Tableau Server. *Version Overview*. |
| `pulse.insights.getBasic` | `tableau.api.pulse.insights.getBasic` | `read` | Generates a basic insight bundle. |
| `pulse.insights.getBreakdown` | `tableau.api.pulse.insights.getBreakdown` | `read` | Generates a breakdown insight bundle. This provides the BAN and breakdown groups of insights. |
| `pulse.insights.getBrief` | `tableau.api.pulse.insights.getBrief` | `destructive` | Generates an insight brief based on a user utterance by gathering insights for the specified metrics. For supplemental information, see *Using Pulse Generate Insight Brief*. |
| `pulse.insights.getDetail` | `tableau.api.pulse.insights.getDetail` | `read` | Generates a detail insight bundle. |
| `pulse.insights.getPeriods` | `tableau.api.pulse.insights.getPeriods` | `read` | Gets the measurement periods for the specified metric definition. |
| `pulse.insights.getSpringboard` | `tableau.api.pulse.insights.getSpringboard` | `read` | Generates a springboard insight bundle. |
| `pulse.metrics.create` | `tableau.api.pulse.metrics.create` | `write` | Creates a metric in Tableau. |
| `pulse.metrics.createTag` | `tableau.api.pulse.metrics.createTag` | `write` | Creates a tag for the specified metric, for the signed in user. |
| `pulse.metrics.delete` | `tableau.api.pulse.metrics.delete` | `destructive` | Deletes a metric in Tableau. |
| `pulse.metrics.deleteTag` | `tableau.api.pulse.metrics.deleteTag` | `destructive` | Deletes the specified metric tag. > **Version:** Available in API 3.25 (Tableau Cloud March 2025) and later. Not available for Tableau Server. *Version Overview*. |
| `pulse.metrics.get` | `tableau.api.pulse.metrics.get` | `read` | Gets the details of the specified metric. |
| `pulse.metrics.getMany` | `tableau.api.pulse.metrics.getMany` | `read` | Gets batches of metrics available on a server. Only metrics a user has privileges to view will be visible. This endpoint uses POST as an alternative to GET, where long lists of URL parameters could be problematic. |
| `pulse.metrics.getOrCreate` | `tableau.api.pulse.metrics.getOrCreate` | `write` | Returns the details of a metric in a definition if it exists, or creates a new metric if it does not. Also returns 'true' if a new metric was created, or 'false' if it already existed. |
| `pulse.metrics.listFollowed` | `tableau.api.pulse.metrics.listFollowed` | `read` | Gets the user's followed metrics. Optionally metrics can be grouped by characteristics like datasource, and sorted. |
| `pulse.metrics.listRecommended` | `tableau.api.pulse.metrics.listRecommended` | `read` | Gets personalized groups of metrics to recommend to a user. Only metric that the user has privileges to view will be returned. |
| `pulse.metrics.update` | `tableau.api.pulse.metrics.update` | `write` | Updates the specification of a metric. |
| `pulse.preferences.get` | `tableau.api.pulse.preferences.get` | `read` | Gets the signed in user's preferences for notifications channels and cadence, and for grouping and sorting followed metrics in REST responses and UI. |
| `pulse.preferences.update` | `tableau.api.pulse.preferences.update` | `write` | Updates the signed in user's preferences for notifications channels and cadence, and for grouping and sorting followed metrics in REST responses and UI. |
| `pulse.subscriptions.countFollowers` | `tableau.api.pulse.subscriptions.countFollowers` | `read` | Gets the number of unique users subscribed to a set of metrics specified in a comma separated list of metric LUIDs. |
| `pulse.subscriptions.create` | `tableau.api.pulse.subscriptions.create` | `destructive` | Creates a subscription to a specified metric for a specified user or group. |
| `pulse.subscriptions.createMany` | `tableau.api.pulse.subscriptions.createMany` | `destructive` | Creates multiple subscriptions to a metric for specified users and/or groups. |
| `pulse.subscriptions.delete` | `tableau.api.pulse.subscriptions.delete` | `destructive` | Deletes a specified subscription to a metric. |
| `pulse.subscriptions.get` | `tableau.api.pulse.subscriptions.get` | `read` | Gets a specified subscription to a metric. |
| `pulse.subscriptions.getMany` | `tableau.api.pulse.subscriptions.getMany` | `read` | Looks up each supplied subscription LUID through the documented single-subscription route. |
| `pulse.subscriptions.list` | `tableau.api.pulse.subscriptions.list` | `read` | Lists the subscriptions to a specified metric and/or for a specified user. |
| `schedules.delete` | `tableau.api.schedules.delete` | `destructive` | Delete a schedule from Tableau Server. |
| `schedules.get` | `tableau.api.schedules.get` | `read` | Get a schedule on Tableau Server. |
| `schedules.list` | `tableau.api.schedules.list` | `read` | List schedules on Tableau Server. |
| `subscriptions.create` | `tableau.api.subscriptions.create` | `destructive` | Subscribe a user to scheduled email reports. |
| `subscriptions.delete` | `tableau.api.subscriptions.delete` | `destructive` | Delete an email subscription. |
| `subscriptions.get` | `tableau.api.subscriptions.get` | `read` | Get the details of an email subscription. |
| `subscriptions.list` | `tableau.api.subscriptions.list` | `read` | List email subscriptions on the site. |
| `subscriptions.update` | `tableau.api.subscriptions.update` | `destructive` | Update email content or the schedule on a subscription. |
| `usage.get` | `tableau.api.usage.get` | `read` | Gets the usage statistics for a Tableau content item, specified by LUID and content type, such as workbook, datasource, or flow. |
| `usage.getMany` | `tableau.api.usage.getMany` | `read` | Gets usage statistics for multiple content items. The batch of can include multiple content types. |
| `users.create` | `tableau.api.users.create` | `destructive` | Add a user to the site and assign a role. |
| `users.delete` | `tableau.api.users.delete` | `destructive` | Remove a user from the signed-in site. |
| `users.get` | `tableau.api.users.get` | `read` | Get the details of a site user. |
| `users.groups.list` | `tableau.api.users.groups.list` | `read` | List groups a site user belongs to. |
| `users.list` | `tableau.api.users.list` | `read` | List users on the signed-in site. |
| `users.update` | `tableau.api.users.update` | `write` | Update a site user's details and role. |
| `views.delete` | `tableau.api.views.delete` | `destructive` | Delete a view from a workbook. |
| `views.downloadCrosstab` | `tableau.api.views.downloadCrosstab` | `read` | Download a view crosstab as an Excel file. |
| `views.downloadCsv` | `tableau.api.views.downloadCsv` | `read` | Download the data displayed in a view as CSV. |
| `views.downloadImage` | `tableau.api.views.downloadImage` | `read` | Download an image of a view. |
| `views.downloadPdf` | `tableau.api.views.downloadPdf` | `read` | Download a PDF of a view. |
| `views.get` | `tableau.api.views.get` | `read` | Get the details of a view. |
| `views.list` | `tableau.api.views.list` | `read` | List views on the signed-in site. |
| `views.listForWorkbook` | `tableau.api.views.listForWorkbook` | `read` | List the views in a workbook. |
| `webhooks.create` | `tableau.api.webhooks.create` | `destructive` | Register a Tableau webhook destination. |
| `webhooks.delete` | `tableau.api.webhooks.delete` | `destructive` | Remove a Tableau webhook subscription. |
| `webhooks.get` | `tableau.api.webhooks.get` | `read` | Get the details of a webhook subscription. |
| `webhooks.list` | `tableau.api.webhooks.list` | `read` | List Tableau webhook subscriptions. |
| `webhooks.test` | `tableau.api.webhooks.test` | `destructive` | Send a test delivery to the registered webhook destination. |
| `webhooks.update` | `tableau.api.webhooks.update` | `destructive` | Update a Tableau webhook destination or event. |
| `workbooks.connections.list` | `tableau.api.workbooks.connections.list` | `read` | List workbook data connections. |
| `workbooks.delete` | `tableau.api.workbooks.delete` | `destructive` | Delete a workbook and its associated views. |
| `workbooks.download` | `tableau.api.workbooks.download` | `read` | Download a workbook and optionally its extracts. |
| `workbooks.downloadPdf` | `tableau.api.workbooks.downloadPdf` | `read` | Download the workbook as a PDF. |
| `workbooks.downloadPowerPoint` | `tableau.api.workbooks.downloadPowerPoint` | `read` | Download the workbook as a PowerPoint presentation. |
| `workbooks.get` | `tableau.api.workbooks.get` | `read` | Get information about a workbook. |
| `workbooks.list` | `tableau.api.workbooks.list` | `read` | List workbooks on the signed-in site. |
| `workbooks.listForUser` | `tableau.api.workbooks.listForUser` | `read` | List workbooks available to a site user. |
| `workbooks.publish` | `tableau.api.workbooks.publish` | `destructive` | Publish a workbook file to a site project. |
| `workbooks.refresh` | `tableau.api.workbooks.refresh` | `write` | Queue a workbook extract refresh. |
| `workbooks.revisions.list` | `tableau.api.workbooks.revisions.list` | `read` | List saved workbook revisions. |
| `workbooks.update` | `tableau.api.workbooks.update` | `write` | Update workbook metadata, owner or project. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tableau

## License

Apache-2.0
