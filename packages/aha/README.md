# @corsair-dev/aha

Manage Aha! features, ideas, epics, roadmaps, releases, and related records.

## Install

```bash
pnpm add @corsair-dev/aha
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getCurrent` | `aha.api.account.getCurrent` | `read` | Get the current user profile. |
| `accountBackups.create` | `aha.api.accountBackups.create` | `write` | Create an account backup. |
| `accountBackups.download` | `aha.api.accountBackups.download` | `read` | Download an account backup. |
| `accountBackups.get` | `aha.api.accountBackups.get` | `read` | Get a specific account backup. |
| `accountBackups.list` | `aha.api.accountBackups.list` | `read` | List account backups. |
| `annotations.get` | `aha.api.annotations.get` | `read` | Get annotation (GET /api/v3/annotations/{id}). |
| `annotations.list` | `aha.api.annotations.list` | `read` | List annotations (GET /api/v3/annotations). |
| `applications.get` | `aha.api.applications.get` | `read` | Get application (GET /api/v3/applications/{id}). |
| `applications.list` | `aha.api.applications.list` | `read` | List applications (GET /api/v3/applications). |
| `attachments.delete` | `aha.api.attachments.delete` | `destructive` | Delete an attachment. |
| `audits.get` | `aha.api.audits.get` | `read` | Retrieve record history with a user field change. |
| `automationActions.create` | `aha.api.automationActions.create` | `write` | Create automation action. |
| `automationActions.delete` | `aha.api.automationActions.delete` | `destructive` | Delete automation action. |
| `automationActions.get` | `aha.api.automationActions.get` | `read` | Get automation action. |
| `automationActions.list` | `aha.api.automationActions.list` | `read` | List automation actions. |
| `automationActions.update` | `aha.api.automationActions.update` | `write` | Update automation action. |
| `automationActions.updateWithPut` | `aha.api.automationActions.updateWithPut` | `write` | Update automation action. |
| `automations.automationLogs.list` | `aha.api.automations.automationLogs.list` | `read` | List automation logs. |
| `automations.create` | `aha.api.automations.create` | `write` | Create automation (POST /api/v3/automations). |
| `automations.delete` | `aha.api.automations.delete` | `destructive` | Delete automation (DELETE /api/v3/automations/{id}). |
| `automations.get` | `aha.api.automations.get` | `read` | Get automation (GET /api/v3/automations/{id}). |
| `automations.list` | `aha.api.automations.list` | `read` | List automations (GET /api/v3/automations). |
| `automations.update` | `aha.api.automations.update` | `write` | Update automation (PATCH /api/v3/automations/{id}). |
| `automations.updateWithPut` | `aha.api.automations.updateWithPut` | `write` | Update automation (PUT /api/v3/automations/{id}). |
| `bookmarks.customPivots.list` | `aha.api.bookmarks.customPivots.list` | `read` | Get the list view of a saved report. |
| `businessModelComponents.get` | `aha.api.businessModelComponents.get` | `read` | Get business model component. |
| `businessModelComponents.list` | `aha.api.businessModelComponents.list` | `read` | List business model components. |
| `capacityInvestments.estimateValues.create` | `aha.api.capacityInvestments.estimateValues.create` | `write` | Create estimate values for a capacity investment. |
| `capacityInvestments.estimateValues.list` | `aha.api.capacityInvestments.estimateValues.list` | `read` | List estimate values for a capacity investment. |
| `capacityInvestments.get` | `aha.api.capacityInvestments.get` | `read` | Get a capacity investment. |
| `capacityInvestments.updateWithPut` | `aha.api.capacityInvestments.updateWithPut` | `write` | Update a capacity investment. |
| `capacityScenarios.get` | `aha.api.capacityScenarios.get` | `read` | Get a capacity scenario. |
| `capacityScenarios.list` | `aha.api.capacityScenarios.list` | `read` | List capacity scenarios. |
| `comments.attachments.create` | `aha.api.comments.attachments.create` | `destructive` | Create an attachment on a comment. |
| `comments.create` | `aha.api.comments.create` | `destructive` | Create comment (POST /api/v3/comments). |
| `comments.delete` | `aha.api.comments.delete` | `destructive` | Delete comment (DELETE /api/v3/comments/{id}). |
| `comments.get` | `aha.api.comments.get` | `read` | Get comment (GET /api/v3/comments/{id}). |
| `comments.list` | `aha.api.comments.list` | `read` | List comments (GET /api/v3/comments). |
| `comments.update` | `aha.api.comments.update` | `write` | Update comment (PATCH /api/v3/comments/{id}). |
| `comments.updateWithPut` | `aha.api.comments.updateWithPut` | `write` | Update comment (PUT /api/v3/comments/{id}). |
| `competitors.create` | `aha.api.competitors.create` | `write` | Create competitor (POST /api/v3/competitors). |
| `competitors.delete` | `aha.api.competitors.delete` | `destructive` | Delete competitor (DELETE /api/v3/competitors/{id}). |
| `competitors.get` | `aha.api.competitors.get` | `read` | Get competitor (GET /api/v3/competitors/{id}). |
| `competitors.list` | `aha.api.competitors.list` | `read` | List competitors (GET /api/v3/competitors). |
| `competitors.update` | `aha.api.competitors.update` | `write` | Update competitor (PATCH /api/v3/competitors/{id}). |
| `competitors.updateWithPut` | `aha.api.competitors.updateWithPut` | `write` | Update competitor (PUT /api/v3/competitors/{id}). |
| `creativeBriefs.get` | `aha.api.creativeBriefs.get` | `read` | Get a specific creative_brief. |
| `customFieldDefinitions.create` | `aha.api.customFieldDefinitions.create` | `write` | Create custom field definition. |
| `customFieldDefinitions.customFieldOptions.create` | `aha.api.customFieldDefinitions.customFieldOptions.create` | `write` | Create a custom field option. |
| `customFieldDefinitions.customFieldOptions.delete` | `aha.api.customFieldDefinitions.customFieldOptions.delete` | `destructive` | Delete a custom field option. |
| `customFieldDefinitions.customFieldOptions.list` | `aha.api.customFieldDefinitions.customFieldOptions.list` | `read` | List all custom field options. |
| `customFieldDefinitions.customFieldOptions.updateWithPut` | `aha.api.customFieldDefinitions.customFieldOptions.updateWithPut` | `write` | Update a custom field option. |
| `customFieldDefinitions.delete` | `aha.api.customFieldDefinitions.delete` | `destructive` | Delete custom field definition. |
| `customFieldDefinitions.get` | `aha.api.customFieldDefinitions.get` | `read` | Get custom field definition. |
| `customFieldDefinitions.list` | `aha.api.customFieldDefinitions.list` | `read` | List custom field definitions. |
| `customFieldDefinitions.options.list` | `aha.api.customFieldDefinitions.options.list` | `read` | List options for a custom field. |
| `customFieldDefinitions.update` | `aha.api.customFieldDefinitions.update` | `write` | Update custom field definition. |
| `customFieldDefinitions.updateWithPut` | `aha.api.customFieldDefinitions.updateWithPut` | `write` | Update custom field definition. |
| `customFieldOptions.create` | `aha.api.customFieldOptions.create` | `write` | Create custom field option. |
| `customFieldOptions.delete` | `aha.api.customFieldOptions.delete` | `destructive` | Delete custom field option. |
| `customFieldOptions.get` | `aha.api.customFieldOptions.get` | `read` | Get custom field option. |
| `customFieldOptions.list` | `aha.api.customFieldOptions.list` | `read` | List custom field options. |
| `customFieldOptions.update` | `aha.api.customFieldOptions.update` | `write` | Update custom field option. |
| `customFieldOptions.updateWithPut` | `aha.api.customFieldOptions.updateWithPut` | `write` | Update custom field option. |
| `customFields.attachments.create` | `aha.api.customFields.attachments.create` | `write` | Create an attachment on a custom note field. |
| `customFieldValues.attachments.create` | `aha.api.customFieldValues.attachments.create` | `write` | Create an attachment on a custom attachment field. |
| `customObjectRecords.delete` | `aha.api.customObjectRecords.delete` | `destructive` | Delete a custom table record. |
| `customObjectRecords.get` | `aha.api.customObjectRecords.get` | `read` | Get a specific custom table record. |
| `customObjectRecords.updateWithPut` | `aha.api.customObjectRecords.updateWithPut` | `write` | Link custom table records to another custom table record. |
| `customTables.create` | `aha.api.customTables.create` | `write` | Create custom table. |
| `customTables.delete` | `aha.api.customTables.delete` | `destructive` | Delete custom table. |
| `customTables.get` | `aha.api.customTables.get` | `read` | Get custom table (GET /api/v3/custom_tables/{id}). |
| `customTables.list` | `aha.api.customTables.list` | `read` | List custom tables (GET /api/v3/custom_tables). |
| `customTables.records.create` | `aha.api.customTables.records.create` | `write` | Create custom table record. |
| `customTables.records.delete` | `aha.api.customTables.records.delete` | `destructive` | Delete custom table record. |
| `customTables.records.get` | `aha.api.customTables.records.get` | `read` | Get custom table record. |
| `customTables.records.list` | `aha.api.customTables.records.list` | `read` | List custom table records. |
| `customTables.records.update` | `aha.api.customTables.records.update` | `write` | Update custom table record. |
| `customTables.records.updateWithPut` | `aha.api.customTables.records.updateWithPut` | `write` | Update custom table record. |
| `customTables.update` | `aha.api.customTables.update` | `write` | Update custom table. |
| `customTables.updateWithPut` | `aha.api.customTables.updateWithPut` | `write` | Update custom table. |
| `deletions.list` | `aha.api.deletions.list` | `read` | List contents of recycle bin. |
| `deletions.restore` | `aha.api.deletions.restore` | `write` | restore a specific record. |
| `discoveryGroups.create` | `aha.api.discoveryGroups.create` | `write` | Create a group (POST /api/v1/discovery_groups). |
| `discoveryGroups.delete` | `aha.api.discoveryGroups.delete` | `destructive` | Delete group (DELETE /api/v1/discovery_groups/{id}). |
| `discoveryGroups.get` | `aha.api.discoveryGroups.get` | `read` | Get a specific group. |
| `discoveryGroups.list` | `aha.api.discoveryGroups.list` | `read` | List discovery groups. |
| `discoveryGroups.updateWithPut` | `aha.api.discoveryGroups.updateWithPut` | `write` | Update group (PUT /api/v1/discovery_groups/{id}). |
| `discoveryInterviews.create` | `aha.api.discoveryInterviews.create` | `write` | Create discovery interview. |
| `discoveryInterviews.delete` | `aha.api.discoveryInterviews.delete` | `destructive` | Delete discovery interview. |
| `discoveryInterviews.get` | `aha.api.discoveryInterviews.get` | `read` | Get discovery interview. |
| `discoveryInterviews.list` | `aha.api.discoveryInterviews.list` | `read` | List discovery interviews. |
| `discoveryInterviews.update` | `aha.api.discoveryInterviews.update` | `write` | Update discovery interview. |
| `discoveryInterviews.updateWithPut` | `aha.api.discoveryInterviews.updateWithPut` | `write` | Update discovery interview. |
| `discoveryStudies.create` | `aha.api.discoveryStudies.create` | `write` | Create discovery study. |
| `discoveryStudies.delete` | `aha.api.discoveryStudies.delete` | `destructive` | Delete discovery study. |
| `discoveryStudies.get` | `aha.api.discoveryStudies.get` | `read` | Get discovery study. |
| `discoveryStudies.list` | `aha.api.discoveryStudies.list` | `read` | List discovery studies. |
| `discoveryStudies.update` | `aha.api.discoveryStudies.update` | `write` | Update discovery study. |
| `discoveryStudies.updateWithPut` | `aha.api.discoveryStudies.updateWithPut` | `write` | Update discovery study. |
| `documents.get` | `aha.api.documents.get` | `read` | Get document (GET /api/v3/documents/{id}). |
| `documents.list` | `aha.api.documents.list` | `read` | List documents (GET /api/v3/documents). |
| `epics.capacityInvestments.create` | `aha.api.epics.capacityInvestments.create` | `destructive` | Create a capacity investment on an epic. |
| `epics.capacityInvestments.list` | `aha.api.epics.capacityInvestments.list` | `read` | List capacity investments for an epic. |
| `epics.comments.create` | `aha.api.epics.comments.create` | `destructive` | Create a comment on an epic. |
| `epics.comments.list` | `aha.api.epics.comments.list` | `read` | List comments on an epic. |
| `epics.create` | `aha.api.epics.create` | `destructive` | Create epic (POST /api/v3/epics). |
| `epics.delete` | `aha.api.epics.delete` | `destructive` | Delete epic (DELETE /api/v3/epics/{id}). |
| `epics.features.list` | `aha.api.epics.features.list` | `read` | List features in an epic. |
| `epics.fieldsValue.list` | `aha.api.epics.fieldsValue.list` | `read` | List epics with an associated integration field value. |
| `epics.get` | `aha.api.epics.get` | `read` | Get epic (GET /api/v3/epics/{id}). |
| `epics.integrationsFields.create` | `aha.api.epics.integrationsFields.create` | `destructive` | Create an integration field for a epic by integration ID. |
| `epics.list` | `aha.api.epics.list` | `read` | List epics (GET /api/v3/epics). |
| `epics.tasks.list` | `aha.api.epics.tasks.list` | `read` | List to-dos associated with an epic. |
| `epics.update` | `aha.api.epics.update` | `write` | Update epic (PATCH /api/v3/epics/{id}). |
| `epics.updateWithPut` | `aha.api.epics.updateWithPut` | `write` | Update epic (PUT /api/v3/epics/{id}). |
| `epics.workflowStatusTimes.create` | `aha.api.epics.workflowStatusTimes.create` | `destructive` | Create a workflow status time for an epic. |
| `epics.workflowStatusTimes.list` | `aha.api.epics.workflowStatusTimes.list` | `read` | List workflow status times for an epic. |
| `estimateValues.delete` | `aha.api.estimateValues.delete` | `destructive` | Delete an estimate value. |
| `estimateValues.updateWithPut` | `aha.api.estimateValues.updateWithPut` | `write` | Update an estimate value. |
| `features.capacityInvestments.create` | `aha.api.features.capacityInvestments.create` | `destructive` | Create a capacity investment on a feature. |
| `features.capacityInvestments.list` | `aha.api.features.capacityInvestments.list` | `read` | List capacity investments for a feature. |
| `features.comments.create` | `aha.api.features.comments.create` | `destructive` | Create a comment on a feature. |
| `features.comments.list` | `aha.api.features.comments.list` | `read` | List comments on a feature. |
| `features.convertToEpic` | `aha.api.features.convertToEpic` | `destructive` | Convert a feature to an epic. |
| `features.create` | `aha.api.features.create` | `destructive` | Create feature (POST /api/v3/features). |
| `features.delete` | `aha.api.features.delete` | `destructive` | Delete feature (DELETE /api/v3/features/{id}). |
| `features.fieldsValue.list` | `aha.api.features.fieldsValue.list` | `read` | List features with an associated integration field value. |
| `features.get` | `aha.api.features.get` | `read` | Get feature (GET /api/v3/features/{id}). |
| `features.integrationsFields.create` | `aha.api.features.integrationsFields.create` | `destructive` | Create an integration field for a feature by integration ID. |
| `features.integrationsFields.get` | `aha.api.features.integrationsFields.get` | `read` | Get a specific integration field value. |
| `features.list` | `aha.api.features.list` | `read` | List features (GET /api/v3/features). |
| `features.recordLinks.list` | `aha.api.features.recordLinks.list` | `read` | List record links for a feature. |
| `features.requirements.create` | `aha.api.features.requirements.create` | `destructive` | Create a requirement. |
| `features.requirements.get` | `aha.api.features.requirements.get` | `read` | Get requirements updated after a certain time. |
| `features.tasks.list` | `aha.api.features.tasks.list` | `read` | List to-dos associated with a feature. |
| `features.timeTrackingEvents.create` | `aha.api.features.timeTrackingEvents.create` | `destructive` | Create a time tracking event for a feature with remaining estimate. |
| `features.update` | `aha.api.features.update` | `write` | Update feature (PATCH /api/v3/features/{id}). |
| `features.updateWithPut` | `aha.api.features.updateWithPut` | `write` | Update feature (PUT /api/v3/features/{id}). |
| `features.workflowStatusTimes.create` | `aha.api.features.workflowStatusTimes.create` | `destructive` | Create a workflow status time for a feature. |
| `features.workflowStatusTimes.list` | `aha.api.features.workflowStatusTimes.list` | `read` | List workflow status times for a feature. |
| `goals.comments.create` | `aha.api.goals.comments.create` | `destructive` | Create a comment on a goal. |
| `goals.comments.list` | `aha.api.goals.comments.list` | `read` | List comments on a goal. |
| `goals.create` | `aha.api.goals.create` | `destructive` | Create goal (POST /api/v3/goals). |
| `goals.delete` | `aha.api.goals.delete` | `destructive` | Delete goal (DELETE /api/v3/goals/{id}). |
| `goals.epics.list` | `aha.api.goals.epics.list` | `read` | List epics associated with a goal. |
| `goals.features.list` | `aha.api.goals.features.list` | `read` | List features associated with a goal. |
| `goals.get` | `aha.api.goals.get` | `read` | Get goal (GET /api/v3/goals/{id}). |
| `goals.initiatives.list` | `aha.api.goals.initiatives.list` | `read` | List initiatives associated with a goal. |
| `goals.keyResults.create` | `aha.api.goals.keyResults.create` | `destructive` | Create a key result. |
| `goals.keyResults.list` | `aha.api.goals.keyResults.list` | `read` | List key results for a goal. |
| `goals.list` | `aha.api.goals.list` | `read` | List goals (GET /api/v3/goals). |
| `goals.releases.list` | `aha.api.goals.releases.list` | `read` | List releases associated with a goal. |
| `goals.update` | `aha.api.goals.update` | `write` | Update goal (PATCH /api/v3/goals/{id}). |
| `goals.updateWithPut` | `aha.api.goals.updateWithPut` | `write` | Update goal (PUT /api/v3/goals/{id}). |
| `historicalAudits.create` | `aha.api.historicalAudits.create` | `write` | Create an audit search. |
| `historicalAudits.get` | `aha.api.historicalAudits.get` | `read` | Read the contents of the historical index. |
| `ideaCategories.create` | `aha.api.ideaCategories.create` | `write` | Create idea category. |
| `ideaCategories.delete` | `aha.api.ideaCategories.delete` | `destructive` | Delete idea category. |
| `ideaCategories.get` | `aha.api.ideaCategories.get` | `read` | Get idea category (GET /api/v3/idea_categories/{id}). |
| `ideaCategories.list` | `aha.api.ideaCategories.list` | `read` | List idea categories. |
| `ideaCategories.update` | `aha.api.ideaCategories.update` | `write` | Update idea category. |
| `ideaCategories.updateWithPut` | `aha.api.ideaCategories.updateWithPut` | `write` | Update idea category. |
| `ideaComments.attachments.create` | `aha.api.ideaComments.attachments.create` | `write` | Create an attachment on an idea comment. |
| `ideaComments.updateWithPut` | `aha.api.ideaComments.updateWithPut` | `write` | Mark an idea comment as spam. |
| `ideaEndorsements.create` | `aha.api.ideaEndorsements.create` | `write` | Create proxy vote (POST /api/v3/idea_endorsements). |
| `ideaEndorsements.delete` | `aha.api.ideaEndorsements.delete` | `destructive` | Delete proxy vote (DELETE /api/v3/idea_endorsements/{id}). |
| `ideaEndorsements.fieldsValue.list` | `aha.api.ideaEndorsements.fieldsValue.list` | `read` | List idea votes with an associated integration field value. |
| `ideaEndorsements.get` | `aha.api.ideaEndorsements.get` | `read` | Get proxy vote (GET /api/v3/idea_endorsements/{id}). |
| `ideaEndorsements.integrationsFields.create` | `aha.api.ideaEndorsements.integrationsFields.create` | `write` | Create an integration field for an idea vote. |
| `ideaEndorsements.list` | `aha.api.ideaEndorsements.list` | `read` | List proxy votes (GET /api/v3/idea_endorsements). |
| `ideaEndorsements.update` | `aha.api.ideaEndorsements.update` | `write` | Update proxy vote (PATCH /api/v3/idea_endorsements/{id}). |
| `ideaEndorsements.updateWithPut` | `aha.api.ideaEndorsements.updateWithPut` | `write` | Update proxy vote (PUT /api/v3/idea_endorsements/{id}). |
| `ideaOrganizations.create` | `aha.api.ideaOrganizations.create` | `write` | Create idea organization. |
| `ideaOrganizations.delete` | `aha.api.ideaOrganizations.delete` | `destructive` | Delete idea organization. |
| `ideaOrganizations.endorsements.list` | `aha.api.ideaOrganizations.endorsements.list` | `read` | List votes for an organization. |
| `ideaOrganizations.get` | `aha.api.ideaOrganizations.get` | `read` | Get idea organization. |
| `ideaOrganizations.list` | `aha.api.ideaOrganizations.list` | `read` | List idea organizations. |
| `ideaOrganizations.update` | `aha.api.ideaOrganizations.update` | `write` | Update idea organization. |
| `ideaOrganizations.updateWithPut` | `aha.api.ideaOrganizations.updateWithPut` | `write` | Update idea organization. |
| `ideaPortals.create` | `aha.api.ideaPortals.create` | `write` | Create idea portal (POST /api/v3/idea_portals). |
| `ideaPortals.delete` | `aha.api.ideaPortals.delete` | `destructive` | Delete idea portal (DELETE /api/v3/idea_portals/{id}). |
| `ideaPortals.get` | `aha.api.ideaPortals.get` | `read` | Get idea portal (GET /api/v3/idea_portals/{id}). |
| `ideaPortals.list` | `aha.api.ideaPortals.list` | `read` | List idea portals (GET /api/v3/idea_portals). |
| `ideaPortals.portalUsers.create` | `aha.api.ideaPortals.portalUsers.create` | `write` | Create a portal user. |
| `ideaPortals.portalUsers.delete` | `aha.api.ideaPortals.portalUsers.delete` | `destructive` | Delete a portal user. |
| `ideaPortals.portalUsers.get` | `aha.api.ideaPortals.portalUsers.get` | `read` | Get a specific portal user. |
| `ideaPortals.portalUsers.list` | `aha.api.ideaPortals.portalUsers.list` | `read` | List portal users for a specific idea user. |
| `ideaPortals.portalUsers.updateWithPut` | `aha.api.ideaPortals.portalUsers.updateWithPut` | `write` | Unsubscribe portal user from all communications. |
| `ideaPortals.portalUsersPortalUserSubscriptions.create` | `aha.api.ideaPortals.portalUsersPortalUserSubscriptions.create` | `write` | Set a portal user's preferences to specific categories. |
| `ideaPortals.portalUsersPortalUserSubscriptions.list` | `aha.api.ideaPortals.portalUsersPortalUserSubscriptions.list` | `read` | List a portal user's preferences for the portal summary email. |
| `ideaPortals.portalUsersPortalUserSubscriptionsSubscribeToAll.create` | `aha.api.ideaPortals.portalUsersPortalUserSubscriptionsSubscribeToAll.create` | `write` | Subscribe a portal user to updates from all projects and categories. |
| `ideaPortals.update` | `aha.api.ideaPortals.update` | `write` | Update idea portal (PATCH /api/v3/idea_portals/{id}). |
| `ideaPortals.updateWithPut` | `aha.api.ideaPortals.updateWithPut` | `write` | Update idea portal (PUT /api/v3/idea_portals/{id}). |
| `ideas.comments.create` | `aha.api.ideas.comments.create` | `destructive` | Create an internal comment for an idea. |
| `ideas.comments.list` | `aha.api.ideas.comments.list` | `read` | List comments on an idea. |
| `ideas.delete` | `aha.api.ideas.delete` | `destructive` | Delete an idea (DELETE /api/v1/ideas/{id}). |
| `ideas.endorsements.create` | `aha.api.ideas.endorsements.create` | `destructive` | Create a proxy vote. |
| `ideas.endorsements.delete` | `aha.api.ideas.endorsements.delete` | `destructive` | Delete an idea vote. |
| `ideas.endorsements.getByIdeaIdLegacy` | `aha.api.ideas.endorsements.getByIdeaIdLegacy` | `read` | Get all related idea organizations for votes associated with an idea. |
| `ideas.endorsements.getByIdLegacy` | `aha.api.ideas.endorsements.getByIdLegacy` | `read` | Get a specific vote for an idea. |
| `ideas.endorsements.list` | `aha.api.ideas.endorsements.list` | `read` | List votes for an account. |
| `ideas.endorsements.updateWithPut` | `aha.api.ideas.endorsements.updateWithPut` | `write` | Update an idea vote. |
| `ideas.fieldsValue.list` | `aha.api.ideas.fieldsValue.list` | `read` | List ideas with an associated integration field value. |
| `ideas.get` | `aha.api.ideas.get` | `read` | Get idea (GET /api/v3/ideas/{id}). |
| `ideas.ideaComments.create` | `aha.api.ideas.ideaComments.create` | `destructive` | Create an idea comment created by an Aha! user (specified by id). |
| `ideas.ideaComments.delete` | `aha.api.ideas.ideaComments.delete` | `destructive` | Delete an idea comment. |
| `ideas.ideaComments.list` | `aha.api.ideas.ideaComments.list` | `read` | List idea comments for an idea. |
| `ideas.integrationsFields.create` | `aha.api.ideas.integrationsFields.create` | `destructive` | Create an integration field for an idea by integration ID. |
| `ideas.list` | `aha.api.ideas.list` | `read` | List ideas (GET /api/v3/ideas). |
| `ideas.promote.updateWithPut` | `aha.api.ideas.promote.updateWithPut` | `destructive` | Promote an idea (PUT /api/v1/ideas/{id}/promote). |
| `ideas.related.list` | `aha.api.ideas.related.list` | `read` | List ideas related to a particular term. |
| `ideas.subscriptions.create` | `aha.api.ideas.subscriptions.create` | `destructive` | Create an idea subscription. |
| `ideas.subscriptions.delete` | `aha.api.ideas.subscriptions.delete` | `destructive` | Delete an idea subscription. |
| `ideas.subscriptions.get` | `aha.api.ideas.subscriptions.get` | `read` | Get a specific subscription for an idea. |
| `ideas.subscriptions.list` | `aha.api.ideas.subscriptions.list` | `read` | List subscriptions for an idea. |
| `ideas.tasks.list` | `aha.api.ideas.tasks.list` | `read` | List to-dos associated with an idea. |
| `ideas.updateWithPut` | `aha.api.ideas.updateWithPut` | `write` | Create a custom table record link associated with an idea. |
| `ideas.workflowStatusTimes.create` | `aha.api.ideas.workflowStatusTimes.create` | `destructive` | Create a workflow status time for an idea. |
| `ideas.workflowStatusTimes.list` | `aha.api.ideas.workflowStatusTimes.list` | `read` | List workflow status times for an idea. |
| `ideaThemes.create` | `aha.api.ideaThemes.create` | `write` | Create an idea theme. |
| `ideaThemes.delete` | `aha.api.ideaThemes.delete` | `destructive` | Delete an idea theme. |
| `ideaThemes.get` | `aha.api.ideaThemes.get` | `read` | Get a specific idea theme. |
| `ideaThemes.list` | `aha.api.ideaThemes.list` | `read` | List idea themes (GET /api/v1/idea_themes). |
| `ideaThemes.updateWithPut` | `aha.api.ideaThemes.updateWithPut` | `write` | Update an idea theme. |
| `ideaUsers.create` | `aha.api.ideaUsers.create` | `write` | Create a idea user (POST /api/v1/idea_users). |
| `ideaUsers.delete` | `aha.api.ideaUsers.delete` | `destructive` | Delete an idea user. |
| `ideaUsers.get` | `aha.api.ideaUsers.get` | `read` | Get idea user (GET /api/v3/idea_users/{id}). |
| `ideaUsers.integrationsFields.create` | `aha.api.ideaUsers.integrationsFields.create` | `write` | Create an integration field for an idea user. |
| `ideaUsers.list` | `aha.api.ideaUsers.list` | `read` | List idea users (GET /api/v3/idea_users). |
| `ideaUsers.updateWithPut` | `aha.api.ideaUsers.updateWithPut` | `write` | Remove an idea user's discovery_groups. |
| `identityProviders.get` | `aha.api.identityProviders.get` | `read` | Get a specific identity provider. |
| `identityProviders.list` | `aha.api.identityProviders.list` | `read` | List active identity providers that can be used for SSO. |
| `initiatives.capacityInvestments.create` | `aha.api.initiatives.capacityInvestments.create` | `destructive` | Create a capacity investment on an initiative. |
| `initiatives.capacityInvestments.list` | `aha.api.initiatives.capacityInvestments.list` | `read` | List capacity investments for an initiative. |
| `initiatives.comments.create` | `aha.api.initiatives.comments.create` | `destructive` | Create a comment on an initiative. |
| `initiatives.comments.list` | `aha.api.initiatives.comments.list` | `read` | List comments on an initiative. |
| `initiatives.create` | `aha.api.initiatives.create` | `destructive` | Create initiative (POST /api/v3/initiatives). |
| `initiatives.delete` | `aha.api.initiatives.delete` | `destructive` | Delete initiative (DELETE /api/v3/initiatives/{id}). |
| `initiatives.epics.list` | `aha.api.initiatives.epics.list` | `read` | List epics associated with an initiative. |
| `initiatives.features.list` | `aha.api.initiatives.features.list` | `read` | List features associated with an initiative. |
| `initiatives.fieldsValue.list` | `aha.api.initiatives.fieldsValue.list` | `read` | List initiatives with an associated integration field value. |
| `initiatives.get` | `aha.api.initiatives.get` | `read` | Get initiative (GET /api/v3/initiatives/{id}). |
| `initiatives.goals.list` | `aha.api.initiatives.goals.list` | `read` | List goals associated with an initiative. |
| `initiatives.list` | `aha.api.initiatives.list` | `read` | List initiatives (GET /api/v3/initiatives). |
| `initiatives.releases.list` | `aha.api.initiatives.releases.list` | `read` | List releases associated with an initiative. |
| `initiatives.timeTrackingEvents.create` | `aha.api.initiatives.timeTrackingEvents.create` | `destructive` | Create a time tracking event for an initiative. |
| `initiatives.update` | `aha.api.initiatives.update` | `write` | Update initiative (PATCH /api/v3/initiatives/{id}). |
| `initiatives.updateWithPut` | `aha.api.initiatives.updateWithPut` | `write` | Update initiative (PUT /api/v3/initiatives/{id}). |
| `initiatives.workflowStatusTimes.create` | `aha.api.initiatives.workflowStatusTimes.create` | `destructive` | Create a workflow status time for an initiative. |
| `initiatives.workflowStatusTimes.list` | `aha.api.initiatives.workflowStatusTimes.list` | `read` | List workflow status times for an initiative. |
| `integrationChangeJobs.get` | `aha.api.integrationChangeJobs.get` | `read` | Get a successfully completed job. |
| `integrationChanges.create` | `aha.api.integrationChanges.create` | `destructive` | Send a record to an integration. |
| `integrationFields.delete` | `aha.api.integrationFields.delete` | `destructive` | Delete an integration field. |
| `integrations.create` | `aha.api.integrations.create` | `write` | Create an integration for an account. |
| `integrations.fieldsValue.list` | `aha.api.integrations.fieldsValue.list` | `read` | List records with an associated integration field value. |
| `integrations.list` | `aha.api.integrations.list` | `read` | List integrations for an account. |
| `iterations.create` | `aha.api.iterations.create` | `write` | Create iteration (POST /api/v3/iterations). |
| `iterations.delete` | `aha.api.iterations.delete` | `destructive` | Delete iteration (DELETE /api/v3/iterations/{id}). |
| `iterations.get` | `aha.api.iterations.get` | `read` | Get iteration (GET /api/v3/iterations/{id}). |
| `iterations.list` | `aha.api.iterations.list` | `read` | List iterations (GET /api/v3/iterations). |
| `iterations.update` | `aha.api.iterations.update` | `write` | Update iteration (PATCH /api/v3/iterations/{id}). |
| `iterations.updateWithPut` | `aha.api.iterations.updateWithPut` | `write` | Update iteration (PUT /api/v3/iterations/{id}). |
| `keyResults.create` | `aha.api.keyResults.create` | `write` | Create key result (POST /api/v3/key_results). |
| `keyResults.delete` | `aha.api.keyResults.delete` | `destructive` | Delete key result (DELETE /api/v3/key_results/{id}). |
| `keyResults.get` | `aha.api.keyResults.get` | `read` | Get key result (GET /api/v3/key_results/{id}). |
| `keyResults.list` | `aha.api.keyResults.list` | `read` | List key results (GET /api/v3/key_results). |
| `keyResults.update` | `aha.api.keyResults.update` | `write` | Update key result (PATCH /api/v3/key_results/{id}). |
| `keyResults.updateWithPut` | `aha.api.keyResults.updateWithPut` | `write` | Update key result (PUT /api/v3/key_results/{id}). |
| `keyResults.workflowStatusTimes.create` | `aha.api.keyResults.workflowStatusTimes.create` | `write` | Create a workflow status time for a key result. |
| `keyResults.workflowStatusTimes.list` | `aha.api.keyResults.workflowStatusTimes.list` | `read` | List workflow status times for a key result. |
| `knowledgeBases.get` | `aha.api.knowledgeBases.get` | `read` | Get a specific knowledge base. |
| `knowledgeBases.pages.get` | `aha.api.knowledgeBases.pages.get` | `read` | Get a specific published document. |
| `knowledgeBases.pages.list` | `aha.api.knowledgeBases.pages.list` | `read` | List published documents for a knowledge base. |
| `masterFeatures.workflowStatusTimes.create` | `aha.api.masterFeatures.workflowStatusTimes.create` | `write` | Create a workflow status time for a master feature. |
| `masterFeatures.workflowStatusTimes.list` | `aha.api.masterFeatures.workflowStatusTimes.list` | `read` | List workflow status times for a master feature. |
| `me.assigned.get` | `aha.api.me.assigned.get` | `read` | Handle invalid record type filter. |
| `me.tasks.list` | `aha.api.me.tasks.list` | `read` | List pending tasks assigned to the current user. |
| `notes.attachments.create` | `aha.api.notes.attachments.create` | `destructive` | Create an attachment on a record description. |
| `pages.comments.create` | `aha.api.pages.comments.create` | `destructive` | Create a comment on a note. |
| `pages.comments.list` | `aha.api.pages.comments.list` | `read` | List comments on a note. |
| `pages.delete` | `aha.api.pages.delete` | `destructive` | Delete a note (DELETE /api/v1/pages/{id}). |
| `pages.get` | `aha.api.pages.get` | `read` | Get a specific note. |
| `pages.publish.create` | `aha.api.pages.publish.create` | `destructive` | Publish a note to knowledge bases. |
| `pages.unpublish.create` | `aha.api.pages.unpublish.create` | `destructive` | Unpublish a note from knowledge bases. |
| `pages.updateWithPut` | `aha.api.pages.updateWithPut` | `write` | Update a note (PUT /api/v1/pages/{id}). |
| `pages.workflowStatusTimes.create` | `aha.api.pages.workflowStatusTimes.create` | `write` | Create a workflow status time for a page. |
| `pages.workflowStatusTimes.list` | `aha.api.pages.workflowStatusTimes.list` | `read` | List workflow status times for a page. |
| `paidSeatGroups.list` | `aha.api.paidSeatGroups.list` | `read` | List the administered paid seat groups. |
| `paidSeatGroups.modifyUser.create` | `aha.api.paidSeatGroups.modifyUser.create` | `write` | Adds the user to the paid seat group. |
| `paidSeatGroups.updateWithPut` | `aha.api.paidSeatGroups.updateWithPut` | `write` | Updates the paid seat group. |
| `personas.create` | `aha.api.personas.create` | `write` | Create persona (POST /api/v3/personas). |
| `personas.delete` | `aha.api.personas.delete` | `destructive` | Delete persona (DELETE /api/v3/personas/{id}). |
| `personas.get` | `aha.api.personas.get` | `read` | Get persona (GET /api/v3/personas/{id}). |
| `personas.list` | `aha.api.personas.list` | `read` | List personas (GET /api/v3/personas). |
| `personas.update` | `aha.api.personas.update` | `write` | Update persona (PATCH /api/v3/personas/{id}). |
| `personas.updateWithPut` | `aha.api.personas.updateWithPut` | `write` | Update persona (PUT /api/v3/personas/{id}). |
| `portalComments.create` | `aha.api.portalComments.create` | `destructive` | Create portal comment. |
| `portalComments.delete` | `aha.api.portalComments.delete` | `destructive` | Delete portal comment. |
| `portalComments.get` | `aha.api.portalComments.get` | `read` | Get portal comment (GET /api/v3/portal_comments/{id}). |
| `portalComments.list` | `aha.api.portalComments.list` | `read` | List portal comments. |
| `portalComments.update` | `aha.api.portalComments.update` | `write` | Update portal comment. |
| `portalComments.updateWithPut` | `aha.api.portalComments.updateWithPut` | `write` | Update portal comment. |
| `portalUsers.get` | `aha.api.portalUsers.get` | `read` | Get portal user (GET /api/v3/portal_users/{id}). |
| `portalUsers.list` | `aha.api.portalUsers.list` | `read` | List portal users (GET /api/v3/portal_users). |
| `products.capacityInvestments.list` | `aha.api.products.capacityInvestments.list` | `read` | List capacity investments for a product. |
| `products.comments.list` | `aha.api.products.comments.list` | `read` | List comments in a product. |
| `products.competitors.create` | `aha.api.products.competitors.create` | `destructive` | Create a competitor. |
| `products.competitors.delete` | `aha.api.products.competitors.delete` | `destructive` | Delete a competitor. |
| `products.competitors.list` | `aha.api.products.competitors.list` | `read` | List competitors in a product. |
| `products.competitors.updateWithPut` | `aha.api.products.competitors.updateWithPut` | `write` | Update a competitor. |
| `products.create` | `aha.api.products.create` | `destructive` | Create a product (POST /api/v1/products). |
| `products.creativeBriefs.create` | `aha.api.products.creativeBriefs.create` | `destructive` | Create a creative brief. |
| `products.creativeBriefs.delete` | `aha.api.products.creativeBriefs.delete` | `destructive` | Delete a creative brief. |
| `products.creativeBriefs.list` | `aha.api.products.creativeBriefs.list` | `read` | List creative briefs in a product. |
| `products.creativeBriefs.updateWithPut` | `aha.api.products.creativeBriefs.updateWithPut` | `write` | Update a creative brief. |
| `products.customObjectsRecords.create` | `aha.api.products.customObjectsRecords.create` | `destructive` | Create a custom table record. |
| `products.customObjectsRecords.list` | `aha.api.products.customObjectsRecords.list` | `read` | List records in a custom table for a product. |
| `products.epics.create` | `aha.api.products.epics.create` | `destructive` | Create an epic in the default release. |
| `products.epics.list` | `aha.api.products.epics.list` | `read` | List epics in a product. |
| `products.features.list` | `aha.api.products.features.list` | `read` | List features in a product. |
| `products.get` | `aha.api.products.get` | `read` | Get a product with its applied workspace template. |
| `products.goals.create` | `aha.api.products.goals.create` | `destructive` | Create a goal (POST /api/v1/products/{product_id}/goals). |
| `products.goals.delete` | `aha.api.products.goals.delete` | `destructive` | Delete a goal (DELETE /api/v1/products/{product_id}/goals/{id}). |
| `products.goals.list` | `aha.api.products.goals.list` | `read` | List goals in a product. |
| `products.goals.updateWithPut` | `aha.api.products.goals.updateWithPut` | `write` | Update a goal (PUT /api/v1/products/{product_id}/goals/{id}). |
| `products.ideaCategories.create` | `aha.api.products.ideaCategories.create` | `destructive` | Create a nested idea category. |
| `products.ideaCategories.list` | `aha.api.products.ideaCategories.list` | `read` | List idea categories in a product. |
| `products.ideaPortals.create` | `aha.api.products.ideaPortals.create` | `destructive` | Add idea portals to a product. |
| `products.ideaPortals.list` | `aha.api.products.ideaPortals.list` | `read` | List idea portals in a product. |
| `products.ideaPortals.updateWithPut` | `aha.api.products.ideaPortals.updateWithPut` | `write` | Replace the idea portals linked to a product. |
| `products.ideas.create` | `aha.api.products.ideas.create` | `destructive` | Create an idea (POST /api/v1/products/{product_id}/ideas). |
| `products.ideas.list` | `aha.api.products.ideas.list` | `read` | List ideas for a product. |
| `products.initiatives.create` | `aha.api.products.initiatives.create` | `destructive` | Create an initiative. |
| `products.initiatives.delete` | `aha.api.products.initiatives.delete` | `destructive` | Delete an initiative. |
| `products.initiatives.list` | `aha.api.products.initiatives.list` | `read` | List initiatives in a product. |
| `products.initiatives.updateWithPut` | `aha.api.products.initiatives.updateWithPut` | `write` | Update an initiative. |
| `products.integrations.create` | `aha.api.products.integrations.create` | `destructive` | Create an integration based on a template for a product. |
| `products.integrations.get` | `aha.api.products.integrations.get` | `read` | Get a specific integration. |
| `products.integrations.list` | `aha.api.products.integrations.list` | `read` | List integrations for a product. |
| `products.integrations.updateWithPut` | `aha.api.products.integrations.updateWithPut` | `write` | Enable integration (PUT /api/v1/products/{product_id}/integrations/{integration_id}). |
| `products.list` | `aha.api.products.list` | `read` | List products (including Aha! Develop teams in the account). |
| `products.pages.create` | `aha.api.products.pages.create` | `destructive` | Create a note (POST /api/v1/products/{product_id}/pages). |
| `products.pages.list` | `aha.api.products.pages.list` | `read` | List notes for a product. |
| `products.personas.create` | `aha.api.products.personas.create` | `destructive` | Create a persona (POST /api/v1/products/{product_id}/personas). |
| `products.personas.delete` | `aha.api.products.personas.delete` | `destructive` | Delete a persona (DELETE /api/v1/products/{product_id}/personas/{id}). |
| `products.personas.list` | `aha.api.products.personas.list` | `read` | List personas in a product. |
| `products.personas.updateWithPut` | `aha.api.products.personas.updateWithPut` | `write` | Update a persona (PUT /api/v1/products/{product_id}/personas/{id}). |
| `products.releases.create` | `aha.api.products.releases.create` | `destructive` | Create a parking lot release. |
| `products.releases.delete` | `aha.api.products.releases.delete` | `destructive` | Delete a release (DELETE /api/v1/products/{product_id}/releases/{id}). |
| `products.releases.list` | `aha.api.products.releases.list` | `read` | List releases in a product. |
| `products.releases.updateWithPut` | `aha.api.products.releases.updateWithPut` | `write` | Add a release to a roll up release. |
| `products.rollUpReleases.create` | `aha.api.products.rollUpReleases.create` | `destructive` | Create a project with a roll up release. |
| `products.rollUpReleases.list` | `aha.api.products.rollUpReleases.list` | `read` | List roll up releases in a product. |
| `products.tasks.list` | `aha.api.products.tasks.list` | `read` | List to-dos associated with a product. |
| `products.teams.create` | `aha.api.products.teams.create` | `destructive` | Create a team associated with a product. |
| `products.teams.list` | `aha.api.products.teams.list` | `read` | List teams in a product. |
| `products.updateWithPut` | `aha.api.products.updateWithPut` | `write` | Create a custom table record link associated with a product. |
| `products.users.create` | `aha.api.products.users.create` | `destructive` | Create a contributor user. |
| `products.users.list` | `aha.api.products.users.list` | `read` | List users associated with a product. |
| `products.workflows.list` | `aha.api.products.workflows.list` | `read` | List workflows (GET /api/v1/products/{product_id}/workflows). |
| `programIncrements.get` | `aha.api.programIncrements.get` | `read` | Get program increment. |
| `programIncrements.list` | `aha.api.programIncrements.list` | `read` | List program increments. |
| `projects.create` | `aha.api.projects.create` | `write` | Create workspace (POST /api/v3/projects). |
| `projects.get` | `aha.api.projects.get` | `read` | Get workspace (GET /api/v3/projects/{id}). |
| `projects.list` | `aha.api.projects.list` | `read` | List workspaces (GET /api/v3/projects). |
| `projects.update` | `aha.api.projects.update` | `write` | Update workspace (PATCH /api/v3/projects/{id}). |
| `projects.updateWithPut` | `aha.api.projects.updateWithPut` | `write` | Update workspace (PUT /api/v3/projects/{id}). |
| `recordLinks.delete` | `aha.api.recordLinks.delete` | `destructive` | Delete a record link. |
| `recordLinks.get` | `aha.api.recordLinks.get` | `read` | Get a specific record link. |
| `recordType.recordLinks.create` | `aha.api.recordType.recordLinks.create` | `write` | Create a record link for a epic. |
| `releasePhases.comments.create` | `aha.api.releasePhases.comments.create` | `destructive` | Create a comment on a release phase. |
| `releasePhases.comments.list` | `aha.api.releasePhases.comments.list` | `read` | List comments on a release phase. |
| `releasePhases.create` | `aha.api.releasePhases.create` | `destructive` | Create release phase. |
| `releasePhases.delete` | `aha.api.releasePhases.delete` | `destructive` | Delete release phase. |
| `releasePhases.get` | `aha.api.releasePhases.get` | `read` | Get release phase (GET /api/v3/release_phases/{id}). |
| `releasePhases.list` | `aha.api.releasePhases.list` | `read` | List release phases. |
| `releasePhases.update` | `aha.api.releasePhases.update` | `write` | Update release phase. |
| `releasePhases.updateWithPut` | `aha.api.releasePhases.updateWithPut` | `write` | Update release phase. |
| `releases.comments.create` | `aha.api.releases.comments.create` | `destructive` | Create a comment on a release. |
| `releases.comments.list` | `aha.api.releases.comments.list` | `read` | List comments on a release. |
| `releases.create` | `aha.api.releases.create` | `destructive` | Create release (POST /api/v3/releases). |
| `releases.delete` | `aha.api.releases.delete` | `destructive` | Delete release (DELETE /api/v3/releases/{id}). |
| `releases.duplicate.create` | `aha.api.releases.duplicate.create` | `destructive` | Duplicate a release. |
| `releases.epics.create` | `aha.api.releases.epics.create` | `destructive` | Create an epic (POST /api/v1/releases/{release_id}/epics). |
| `releases.epics.list` | `aha.api.releases.epics.list` | `read` | List epics in a release. |
| `releases.features.create` | `aha.api.releases.features.create` | `destructive` | Create a feature (POST /api/v1/releases/{release_id}/features). |
| `releases.features.list` | `aha.api.releases.features.list` | `read` | List features in a release. |
| `releases.fieldsValue.list` | `aha.api.releases.fieldsValue.list` | `read` | List releases with an associated integration field value. |
| `releases.get` | `aha.api.releases.get` | `read` | Get release (GET /api/v3/releases/{id}). |
| `releases.list` | `aha.api.releases.list` | `read` | List releases (GET /api/v3/releases). |
| `releases.releasePhases.list` | `aha.api.releases.releasePhases.list` | `read` | List release phases for a release. |
| `releases.releases.list` | `aha.api.releases.releases.list` | `read` | List releases under a roll-up release. |
| `releases.tasks.list` | `aha.api.releases.tasks.list` | `read` | List to-dos associated with a release. |
| `releases.update` | `aha.api.releases.update` | `write` | Update release (PATCH /api/v3/releases/{id}). |
| `releases.updateWithPut` | `aha.api.releases.updateWithPut` | `write` | Update release (PUT /api/v3/releases/{id}). |
| `releases.workflowStatusTimes.create` | `aha.api.releases.workflowStatusTimes.create` | `destructive` | Create a workflow status time for a release. |
| `releases.workflowStatusTimes.list` | `aha.api.releases.workflowStatusTimes.list` | `read` | List workflow status times for a release. |
| `requirements.comments.create` | `aha.api.requirements.comments.create` | `destructive` | Create a comment on a requirement. |
| `requirements.comments.list` | `aha.api.requirements.comments.list` | `read` | List comments on a requirement. |
| `requirements.convertToFeature` | `aha.api.requirements.convertToFeature` | `destructive` | Convert a requirement to a feature. |
| `requirements.create` | `aha.api.requirements.create` | `destructive` | Create requirement (POST /api/v3/requirements). |
| `requirements.delete` | `aha.api.requirements.delete` | `destructive` | Delete requirement (DELETE /api/v3/requirements/{id}). |
| `requirements.fieldsValue.list` | `aha.api.requirements.fieldsValue.list` | `read` | List requirements with an associated integration field value. |
| `requirements.get` | `aha.api.requirements.get` | `read` | Get requirement (GET /api/v3/requirements/{id}). |
| `requirements.list` | `aha.api.requirements.list` | `read` | List requirements (GET /api/v3/requirements). |
| `requirements.tasks.list` | `aha.api.requirements.tasks.list` | `read` | List to-dos associated with a requirement. |
| `requirements.timeTrackingEvents.create` | `aha.api.requirements.timeTrackingEvents.create` | `destructive` | Create a time tracking event for a requirement. |
| `requirements.update` | `aha.api.requirements.update` | `write` | Update requirement (PATCH /api/v3/requirements/{id}). |
| `requirements.updateWithPut` | `aha.api.requirements.updateWithPut` | `write` | Update requirement (PUT /api/v3/requirements/{id}). |
| `requirements.workflowStatusTimes.create` | `aha.api.requirements.workflowStatusTimes.create` | `destructive` | Create a workflow status time for a requirement. |
| `requirements.workflowStatusTimes.list` | `aha.api.requirements.workflowStatusTimes.list` | `read` | List workflow status times for a requirement. |
| `rollUpReleases.get` | `aha.api.rollUpReleases.get` | `read` | Get a specific roll up release. |
| `rollUpReleases.updateWithPut` | `aha.api.rollUpReleases.updateWithPut` | `write` | Add a project to a roll up release. |
| `schedulableChanges.create` | `aha.api.schedulableChanges.create` | `write` | Create a schedulable change. |
| `schedulableChanges.delete` | `aha.api.schedulableChanges.delete` | `destructive` | Delete a schedulable change. |
| `schedulableChanges.list` | `aha.api.schedulableChanges.list` | `read` | List schedulable changes. |
| `schedulableChanges.updateTeamMemberships.updateWithPut` | `aha.api.schedulableChanges.updateTeamMemberships.updateWithPut` | `write` | Update a scheduled change's team memberships. |
| `schedulableChanges.updateWithPut` | `aha.api.schedulableChanges.updateWithPut` | `write` | Update a schedulable change. |
| `schedules.list` | `aha.api.schedules.list` | `read` | List schedules (GET /api/v1/schedules). |
| `screenDefinitions.get` | `aha.api.screenDefinitions.get` | `read` | Get a custom layout by ID. |
| `screenDefinitions.list` | `aha.api.screenDefinitions.list` | `read` | List all custom layouts. |
| `strategyModels.get` | `aha.api.strategyModels.get` | `read` | Get strategic model. |
| `strategyModels.list` | `aha.api.strategyModels.list` | `read` | List strategic models. |
| `strategyPositions.get` | `aha.api.strategyPositions.get` | `read` | Get positioning (GET /api/v3/strategy_positions/{id}). |
| `strategyPositions.list` | `aha.api.strategyPositions.list` | `read` | List positioning (GET /api/v3/strategy_positions). |
| `strategyVisionComponents.get` | `aha.api.strategyVisionComponents.get` | `read` | Get strategy vision component. |
| `strategyVisionComponents.list` | `aha.api.strategyVisionComponents.list` | `read` | List strategy vision components. |
| `strategyVisions.get` | `aha.api.strategyVisions.get` | `read` | Get strategy vision. |
| `strategyVisions.list` | `aha.api.strategyVisions.list` | `read` | List strategy visions. |
| `tags.create` | `aha.api.tags.create` | `write` | Create tag (POST /api/v3/tags). |
| `tags.delete` | `aha.api.tags.delete` | `destructive` | Delete tag (DELETE /api/v3/tags/{id}). |
| `tags.get` | `aha.api.tags.get` | `read` | Get tag (GET /api/v3/tags/{id}). |
| `tags.list` | `aha.api.tags.list` | `read` | List tags (GET /api/v3/tags). |
| `tags.update` | `aha.api.tags.update` | `write` | Update tag (PATCH /api/v3/tags/{id}). |
| `tags.updateWithPut` | `aha.api.tags.updateWithPut` | `write` | Update tag (PUT /api/v3/tags/{id}). |
| `tasks.attachments.create` | `aha.api.tasks.attachments.create` | `destructive` | Create an attachment on a to-do. |
| `tasks.comments.create` | `aha.api.tasks.comments.create` | `destructive` | Create a comment on a to-do. |
| `tasks.comments.list` | `aha.api.tasks.comments.list` | `read` | List comments on a to-do. |
| `tasks.create` | `aha.api.tasks.create` | `destructive` | Create task (POST /api/v3/tasks). |
| `tasks.delete` | `aha.api.tasks.delete` | `destructive` | Delete task (DELETE /api/v3/tasks/{id}). |
| `tasks.get` | `aha.api.tasks.get` | `read` | Get task (GET /api/v3/tasks/{id}). |
| `tasks.list` | `aha.api.tasks.list` | `read` | List tasks (GET /api/v3/tasks). |
| `tasks.update` | `aha.api.tasks.update` | `write` | Update task (PATCH /api/v3/tasks/{id}). |
| `tasks.updateWithPut` | `aha.api.tasks.updateWithPut` | `write` | Update task (PUT /api/v3/tasks/{id}). |
| `teamMembers.create` | `aha.api.teamMembers.create` | `write` | Create a virtual user. |
| `teamMembers.delete` | `aha.api.teamMembers.delete` | `destructive` | Delete a virtual team member. |
| `teamMembers.list` | `aha.api.teamMembers.list` | `read` | List virtual team members. |
| `teams.create` | `aha.api.teams.create` | `write` | Create a team (POST /api/v1/teams). |
| `teams.delete` | `aha.api.teams.delete` | `destructive` | Delete a team (DELETE /api/v1/teams/{id}). |
| `teams.get` | `aha.api.teams.get` | `read` | Get a specific team. |
| `teams.list` | `aha.api.teams.list` | `read` | List teams (GET /api/v1/teams). |
| `teams.teamMemberships.create` | `aha.api.teams.teamMemberships.create` | `write` | Add user to a team (POST /api/v1/teams/{team_id}/team_memberships). |
| `teams.teamMemberships.delete` | `aha.api.teams.teamMemberships.delete` | `destructive` | Remove a user from a team. |
| `teams.teamMemberships.list` | `aha.api.teams.teamMemberships.list` | `read` | List team memberships for a team. |
| `teams.updateWithPut` | `aha.api.teams.updateWithPut` | `write` | Automatically calculate team's member count. |
| `timeTrackingEvents.delete` | `aha.api.timeTrackingEvents.delete` | `destructive` | Delete a time tracking event. |
| `usage.assistantUsers.list` | `aha.api.usage.assistantUsers.list` | `read` | List assistant users within a time window. |
| `users.get` | `aha.api.users.get` | `read` | Get user (GET /api/v3/users/{id}). |
| `users.list` | `aha.api.users.list` | `read` | List users (GET /api/v1/users). |
| `users.productRoles.create` | `aha.api.users.productRoles.create` | `destructive` | Update a user's product roles. |
| `users.productRoles.delete` | `aha.api.users.productRoles.delete` | `destructive` | Delete a user's product role. |
| `users.productRoles.list` | `aha.api.users.productRoles.list` | `read` | List a user's product roles. |
| `users.tasks.list` | `aha.api.users.tasks.list` | `read` | List to-dos assigned to a user. |
| `users.updateWithPut` | `aha.api.users.updateWithPut` | `write` | Update a user (PUT /api/v1/users/{id}). |
| `users.userRoles.create` | `aha.api.users.userRoles.create` | `destructive` | Update a user's custom roles. |
| `users.userRoles.delete` | `aha.api.users.userRoles.delete` | `destructive` | Delete a user's custom role. |
| `users.userRoles.list` | `aha.api.users.userRoles.list` | `read` | List a user's custom roles. |
| `workflows.get` | `aha.api.workflows.get` | `read` | Get a specific workflow. |
| `workflowStatusTimes.delete` | `aha.api.workflowStatusTimes.delete` | `destructive` | Delete a workflow status time. |
| `workflowStatusTimes.get` | `aha.api.workflowStatusTimes.get` | `read` | Get workflow status time. |
| `workflowStatusTimes.list` | `aha.api.workflowStatusTimes.list` | `read` | List workflow status times. |
| `workflowStatusTimes.updateWithPut` | `aha.api.workflowStatusTimes.updateWithPut` | `write` | Update a workflow status time. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/aha

## License

Apache-2.0
