# @corsair-dev/looker

Query data and manage dashboards, folders, Looks, schedules, and LookML in Looker.

## Install

```bash
pnpm add @corsair-dev/looker
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.create` | `looker.api.agents.create` | `write` | Create Agent (POST /agents). |
| `agents.delete` | `looker.api.agents.delete` | `destructive` | Delete Agent (DELETE /agents). |
| `agents.get` | `looker.api.agents.get` | `read` | Get Agent (GET /agents/{agent_id}). |
| `agents.lookml.get` | `looker.api.agents.lookml.get` | `read` | Get LookML of a UDD Agent. |
| `agents.search` | `looker.api.agents.search` | `read` | Search Agents (GET /agents/search). |
| `agents.update` | `looker.api.agents.update` | `write` | Update Agent (PATCH /agents/{agent_id}). |
| `alertNotifications.list` | `looker.api.alertNotifications.list` | `read` | Alert Notifications (GET /alert_notifications). |
| `alertNotifications.update` | `looker.api.alertNotifications.update` | `destructive` | Read a Notification (PATCH /alert_notifications/{alert_notification_id}). |
| `alerts.create` | `looker.api.alerts.create` | `destructive` | Create an alert (POST /alerts). |
| `alerts.delete` | `looker.api.alerts.delete` | `destructive` | Delete an alert (DELETE /alerts/{alert_id}). |
| `alerts.enqueue` | `looker.api.alerts.enqueue` | `destructive` | Enqueue an alert (POST /alerts/{alert_id}/enqueue). |
| `alerts.follow` | `looker.api.alerts.follow` | `destructive` | Follow an alert (POST /alerts/{alert_id}/follow). |
| `alerts.get` | `looker.api.alerts.get` | `read` | Get an alert (GET /alerts/{alert_id}). |
| `alerts.search` | `looker.api.alerts.search` | `read` | Search Alerts (GET /alerts/search). |
| `alerts.unfollow` | `looker.api.alerts.unfollow` | `destructive` | Unfollow an alert (DELETE /alerts/{alert_id}/follow). |
| `alerts.updateAlert` | `looker.api.alerts.updateAlert` | `destructive` | Update an alert (PUT /alerts/{alert_id}). |
| `alerts.updateAlertField` | `looker.api.alerts.updateAlertField` | `destructive` | Update select fields on an alert. |
| `apiSpec.get` | `looker.api.apiSpec.get` | `read` | Get an API specification. |
| `artifact.delete` | `looker.api.artifact.delete` | `destructive` | Delete one or more artifacts. |
| `artifact.list` | `looker.api.artifact.list` | `read` | Get one or more artifacts. |
| `artifact.namespaces.list` | `looker.api.artifact.namespaces.list` | `read` | Get namespaces and counts. |
| `artifact.purge.deleteAll` | `looker.api.artifact.purge.deleteAll` | `destructive` | Purge artifacts (DELETE /artifact/{namespace}/purge). |
| `artifact.search` | `looker.api.artifact.search` | `read` | Search artifacts (GET /artifact/{namespace}/search). |
| `artifact.usage.get` | `looker.api.artifact.usage.get` | `read` | Artifact store usage. |
| `artifact.value.get` | `looker.api.artifact.value.get` | `read` | Get an artifact value. |
| `artifacts.update` | `looker.api.artifacts.update` | `write` | Create or update artifacts. |
| `boardItems.create` | `looker.api.boardItems.create` | `write` | Create Board Item (POST /board_items). |
| `boardItems.delete` | `looker.api.boardItems.delete` | `destructive` | Delete Board Item (DELETE /board_items/{board_item_id}). |
| `boardItems.get` | `looker.api.boardItems.get` | `read` | Get Board Item (GET /board_items/{board_item_id}). |
| `boardItems.list` | `looker.api.boardItems.list` | `read` | Get All Board Items (GET /board_items). |
| `boardItems.update` | `looker.api.boardItems.update` | `write` | Update Board Item (PATCH /board_items/{board_item_id}). |
| `boards.create` | `looker.api.boards.create` | `write` | Create Board (POST /boards). |
| `boards.delete` | `looker.api.boards.delete` | `destructive` | Delete Board (DELETE /boards/{board_id}). |
| `boards.get` | `looker.api.boards.get` | `read` | Get Board (GET /boards/{board_id}). |
| `boards.list` | `looker.api.boards.list` | `read` | Get All Boards (GET /boards). |
| `boards.search` | `looker.api.boards.search` | `read` | Search Boards (GET /boards/search). |
| `boards.update` | `looker.api.boards.update` | `write` | Update Board (PATCH /boards/{board_id}). |
| `boardSections.create` | `looker.api.boardSections.create` | `write` | Create Board section. |
| `boardSections.delete` | `looker.api.boardSections.delete` | `destructive` | Delete Board section. |
| `boardSections.get` | `looker.api.boardSections.get` | `read` | Get Board section (GET /board_sections/{board_section_id}). |
| `boardSections.list` | `looker.api.boardSections.list` | `read` | Get All Board sections. |
| `boardSections.update` | `looker.api.boardSections.update` | `write` | Update Board section. |
| `cloudStorage.get` | `looker.api.cloudStorage.get` | `read` | Get Cloud Storage (GET /cloud_storage). |
| `cloudStorage.update` | `looker.api.cloudStorage.update` | `write` | Update Cloud Storage. |
| `colorCollections.active.get` | `looker.api.colorCollections.active.get` | `read` | Get Active Color Collections. |
| `colorCollections.create` | `looker.api.colorCollections.create` | `write` | Create ColorCollection. |
| `colorCollections.custom.list` | `looker.api.colorCollections.custom.list` | `read` | Get all Custom Color Collections. |
| `colorCollections.default.get` | `looker.api.colorCollections.default.get` | `read` | Get Default Color Collection. |
| `colorCollections.default.update` | `looker.api.colorCollections.default.update` | `write` | Set Default Color Collection. |
| `colorCollections.delete` | `looker.api.colorCollections.delete` | `destructive` | Delete ColorCollection. |
| `colorCollections.get` | `looker.api.colorCollections.get` | `read` | Get Color Collection by ID. |
| `colorCollections.list` | `looker.api.colorCollections.list` | `read` | Get all Color Collections. |
| `colorCollections.standard.list` | `looker.api.colorCollections.standard.list` | `read` | Get all Standard Color Collections. |
| `colorCollections.update` | `looker.api.colorCollections.update` | `write` | Update Custom Color collection. |
| `connections.columns.list` | `looker.api.connections.columns.list` | `read` | Get columns for a connection. |
| `connections.connectionOverride.delete` | `looker.api.connections.connectionOverride.delete` | `destructive` | Delete Connection Override. |
| `connections.costEstimate.create` | `looker.api.connections.costEstimate.create` | `read` | Estimate costs for a connection. |
| `connections.create` | `looker.api.connections.create` | `write` | Create Connection (POST /connections). |
| `connections.databases.list` | `looker.api.connections.databases.list` | `read` | List accessible databases to this connection. |
| `connections.delete` | `looker.api.connections.delete` | `destructive` | Delete Connection (DELETE /connections/{connection_name}). |
| `connections.features.get` | `looker.api.connections.features.get` | `read` | Metadata features supported by this connection. |
| `connections.get` | `looker.api.connections.get` | `read` | Get Connection (GET /connections/{connection_name}). |
| `connections.list` | `looker.api.connections.list` | `read` | Get All Connections (GET /connections). |
| `connections.schemas.list` | `looker.api.connections.schemas.list` | `read` | Get schemas for a connection. |
| `connections.searchColumns.list` | `looker.api.connections.searchColumns.list` | `read` | Search a connection for columns. |
| `connections.tables.list` | `looker.api.connections.tables.list` | `read` | Get tables for a connection. |
| `connections.test.updateTestConnection` | `looker.api.connections.test.updateTestConnection` | `write` | Test Connection (PUT /connections/{connection_name}/test). |
| `connections.test.updateTestConnectionConfig` | `looker.api.connections.test.updateTestConnectionConfig` | `write` | Test Connection Configuration. |
| `connections.update` | `looker.api.connections.update` | `write` | Update Connection (PATCH /connections/{connection_name}). |
| `content.search` | `looker.api.content.search` | `read` | Search Content (GET /content/{terms}). |
| `contentFavorite.create` | `looker.api.contentFavorite.create` | `write` | Create Favorite Content. |
| `contentFavorite.delete` | `looker.api.contentFavorite.delete` | `destructive` | Delete Favorite Content. |
| `contentFavorite.get` | `looker.api.contentFavorite.get` | `read` | Get Favorite Content. |
| `contentFavorite.search` | `looker.api.contentFavorite.search` | `read` | Search Favorite Contents. |
| `contentMetadata.get` | `looker.api.contentMetadata.get` | `read` | Get Content Metadata. |
| `contentMetadata.list` | `looker.api.contentMetadata.list` | `read` | Get All Content Metadatas. |
| `contentMetadata.update` | `looker.api.contentMetadata.update` | `write` | Update Content Metadata. |
| `contentMetadataAccess.create` | `looker.api.contentMetadataAccess.create` | `write` | Create Content Metadata Access. |
| `contentMetadataAccess.delete` | `looker.api.contentMetadataAccess.delete` | `destructive` | Delete Content Metadata Access. |
| `contentMetadataAccess.list` | `looker.api.contentMetadataAccess.list` | `read` | Get All Content Metadata Accesses. |
| `contentMetadataAccess.update` | `looker.api.contentMetadataAccess.update` | `write` | Update Content Metadata Access. |
| `contentSummary.list` | `looker.api.contentSummary.list` | `read` | Search Content Summaries. |
| `contentThumbnail.get` | `looker.api.contentThumbnail.get` | `read` | Get Content Thumbnail. |
| `contentValidation.get` | `looker.api.contentValidation.get` | `read` | Validate Content (GET /content_validation). |
| `contentView.search` | `looker.api.contentView.search` | `read` | Search Content Views. |
| `conversationalAnalytics.chat.create` | `looker.api.conversationalAnalytics.chat.create` | `write` | Chat (POST /conversational_analytics/chat). |
| `conversations.create` | `looker.api.conversations.create` | `write` | Create Conversation (POST /conversations). |
| `conversations.delete` | `looker.api.conversations.delete` | `destructive` | Delete Conversation (DELETE /conversations). |
| `conversations.get` | `looker.api.conversations.get` | `read` | Get Conversation (GET /conversations/{conversation_id}). |
| `conversations.messages.create` | `looker.api.conversations.messages.create` | `write` | Create Conversation Message. |
| `conversations.messages.delete` | `looker.api.conversations.messages.delete` | `destructive` | Delete Conversation Message. |
| `conversations.messages.get` | `looker.api.conversations.messages.get` | `read` | Get Conversation Message. |
| `conversations.messages.list` | `looker.api.conversations.messages.list` | `read` | Get All Conversation Messages. |
| `conversations.messages.update` | `looker.api.conversations.messages.update` | `write` | Update Conversation Message. |
| `conversations.messagesResponses.list` | `looker.api.conversations.messagesResponses.list` | `read` | Get Agent Responses for User Message. |
| `conversations.search` | `looker.api.conversations.search` | `read` | Search Conversations. |
| `conversations.update` | `looker.api.conversations.update` | `write` | Update Conversation (PATCH /conversations/{conversation_id}). |
| `credentialsEmail.search` | `looker.api.credentialsEmail.search` | `destructive` | Search CredentialsEmail. |
| `customWelcomeEmailTest.update` | `looker.api.customWelcomeEmailTest.update` | `destructive` | Send a test welcome email to the currently logged in user with the supplied content. |
| `dashboardElements.create` | `looker.api.dashboardElements.create` | `write` | Create DashboardElement. |
| `dashboardElements.delete` | `looker.api.dashboardElements.delete` | `destructive` | Delete DashboardElement. |
| `dashboardElements.get` | `looker.api.dashboardElements.get` | `read` | Get DashboardElement. |
| `dashboardElements.search` | `looker.api.dashboardElements.search` | `read` | Search Dashboard Elements. |
| `dashboardElements.update` | `looker.api.dashboardElements.update` | `write` | Update DashboardElement. |
| `dashboardFilters.create` | `looker.api.dashboardFilters.create` | `write` | Create Dashboard Filter. |
| `dashboardFilters.delete` | `looker.api.dashboardFilters.delete` | `destructive` | Delete Dashboard Filter. |
| `dashboardFilters.get` | `looker.api.dashboardFilters.get` | `read` | Get Dashboard Filter. |
| `dashboardFilters.update` | `looker.api.dashboardFilters.update` | `write` | Update Dashboard Filter. |
| `dashboardFilterState.bookmark.delete` | `looker.api.dashboardFilterState.bookmark.delete` | `destructive` | Delete Dashboard Filter State Bookmark. |
| `dashboardFilterState.create` | `looker.api.dashboardFilterState.create` | `write` | Create Dashboard Filter State. |
| `dashboardFilterState.get` | `looker.api.dashboardFilterState.get` | `read` | Get Dashboard Filter State. |
| `dashboardLayoutComponents.get` | `looker.api.dashboardLayoutComponents.get` | `read` | Get DashboardLayoutComponent. |
| `dashboardLayoutComponents.update` | `looker.api.dashboardLayoutComponents.update` | `write` | Update DashboardLayoutComponent. |
| `dashboardLayouts.create` | `looker.api.dashboardLayouts.create` | `write` | Create DashboardLayout. |
| `dashboardLayouts.dashboardLayoutComponents.list` | `looker.api.dashboardLayouts.dashboardLayoutComponents.list` | `read` | Get All DashboardLayoutComponents. |
| `dashboardLayouts.delete` | `looker.api.dashboardLayouts.delete` | `destructive` | Delete DashboardLayout. |
| `dashboardLayouts.get` | `looker.api.dashboardLayouts.get` | `read` | Get DashboardLayout (GET /dashboard_layouts/{dashboard_layout_id}). |
| `dashboardLayouts.update` | `looker.api.dashboardLayouts.update` | `write` | Update DashboardLayout. |
| `dashboards.aggregateTableLookml.get` | `looker.api.dashboards.aggregateTableLookml.get` | `read` | Get Aggregate Table LookML for a dashboard. |
| `dashboards.certification.update` | `looker.api.dashboards.certification.update` | `write` | Update Dashboard Certification. |
| `dashboards.copy` | `looker.api.dashboards.copy` | `write` | Copy Dashboard (POST /dashboards/{dashboard_id}/copy). |
| `dashboards.create` | `looker.api.dashboards.create` | `write` | Create Dashboard (POST /dashboards). |
| `dashboards.dashboardElements.list` | `looker.api.dashboards.dashboardElements.list` | `read` | Get All DashboardElements. |
| `dashboards.dashboardFilters.list` | `looker.api.dashboards.dashboardFilters.list` | `read` | Get All Dashboard Filters. |
| `dashboards.dashboardLayouts.list` | `looker.api.dashboards.dashboardLayouts.list` | `read` | Get All DashboardLayouts. |
| `dashboards.delete` | `looker.api.dashboards.delete` | `destructive` | Delete Dashboard (DELETE /dashboards/{dashboard_id}). |
| `dashboards.fromLookml.create` | `looker.api.dashboards.fromLookml.create` | `write` | Create Dashboard from LookML. |
| `dashboards.get` | `looker.api.dashboards.get` | `read` | Get Dashboard (GET /dashboards/{dashboard_id}). |
| `dashboards.images.get` | `looker.api.dashboards.images.get` | `read` | Get Dashboard Image (GET /dashboards/{dashboard_id}/images/{image_slug}). |
| `dashboards.import` | `looker.api.dashboards.import` | `write` | Import LookML Dashboard. |
| `dashboards.list` | `looker.api.dashboards.list` | `read` | Get All Dashboards (GET /dashboards). |
| `dashboards.lookml.get` | `looker.api.dashboards.lookml.get` | `read` | Get lookml of a UDD (GET /dashboards/lookml/{dashboard_id}). |
| `dashboards.lookml.import` | `looker.api.dashboards.lookml.import` | `write` | Import Dashboard from LookML. |
| `dashboards.lookml.search` | `looker.api.dashboards.lookml.search` | `read` | Search LookML Dashboards. |
| `dashboards.lookmlCertification.update` | `looker.api.dashboards.lookmlCertification.update` | `write` | Update LookML Dashboard Certification. |
| `dashboards.move` | `looker.api.dashboards.move` | `write` | Move Dashboard (PATCH /dashboards/{dashboard_id}/move). |
| `dashboards.search` | `looker.api.dashboards.search` | `read` | Search Dashboards (GET /dashboards/search). |
| `dashboards.sync.update` | `looker.api.dashboards.sync.update` | `write` | Sync LookML Dashboard. |
| `dashboards.update` | `looker.api.dashboards.update` | `write` | Update Dashboard (PATCH /dashboards/{dashboard_id}). |
| `dataActions.create` | `looker.api.dataActions.create` | `write` | Send a Data Action (POST /data_actions). |
| `dataActions.form.create` | `looker.api.dataActions.form.create` | `write` | Fetch Remote Data Action Form. |
| `datagroups.get` | `looker.api.datagroups.get` | `read` | Get Datagroup (GET /datagroups/{datagroup_id}). |
| `datagroups.list` | `looker.api.datagroups.list` | `read` | Get All Datagroups (GET /datagroups). |
| `datagroups.update` | `looker.api.datagroups.update` | `write` | Update Datagroup (PATCH /datagroups/{datagroup_id}). |
| `derivedTable.graphModel.get` | `looker.api.derivedTable.graphModel.get` | `read` | Get Derived Table graph for model. |
| `derivedTable.graphView.get` | `looker.api.derivedTable.graphView.get` | `read` | Get subgraph of derived table and dependencies. |
| `derivedTable.start.get` | `looker.api.derivedTable.start.get` | `read` | Start a PDT materialization. |
| `derivedTable.status.get` | `looker.api.derivedTable.status.get` | `read` | Check status of a PDT materialization. |
| `derivedTable.stop.get` | `looker.api.derivedTable.stop.get` | `read` | Stop a PDT materialization. |
| `dialectInfo.list` | `looker.api.dialectInfo.list` | `read` | Get All Dialect Infos. |
| `digestEmailsEnabled.get` | `looker.api.digestEmailsEnabled.get` | `read` | Get Digest_emails (GET /digest_emails_enabled). |
| `digestEmailsEnabled.update` | `looker.api.digestEmailsEnabled.update` | `write` | Update Digest_emails. |
| `digestEmailSend.create` | `looker.api.digestEmailSend.create` | `destructive` | Deliver digest email contents. |
| `embed.cookielessSession.delete` | `looker.api.embed.cookielessSession.delete` | `destructive` | Delete cookieless embed session. |
| `embed.cookielessSessionAcquire.create` | `looker.api.embed.cookielessSessionAcquire.create` | `write` | Create Acquire cookieless embed session. |
| `embed.cookielessSessionGenerateTokens.update` | `looker.api.embed.cookielessSessionGenerateTokens.update` | `destructive` | Generate tokens for cookieless embed session. |
| `embed.sso.validate` | `looker.api.embed.sso.validate` | `read` | Get Embed URL Validation. |
| `embed.ssoUrl.create` | `looker.api.embed.ssoUrl.create` | `write` | Create Signed Embed Url. |
| `embed.tokenUrlMe.create` | `looker.api.embed.tokenUrlMe.create` | `destructive` | Create Embed URL (POST /embed/token_url/me). |
| `embedConfig.secrets.create` | `looker.api.embedConfig.secrets.create` | `destructive` | Create Embed Secret (POST /embed_config/secrets). |
| `embedConfig.secrets.delete` | `looker.api.embedConfig.secrets.delete` | `destructive` | Delete Embed Secret (DELETE /embed_config/secrets/{embed_secret_id}). |
| `externalOauthApplications.create` | `looker.api.externalOauthApplications.create` | `write` | Create External OAuth Application. |
| `externalOauthApplications.delete` | `looker.api.externalOauthApplications.delete` | `destructive` | Delete External OAuth Application. |
| `externalOauthApplications.list` | `looker.api.externalOauthApplications.list` | `read` | Get All External OAuth Applications. |
| `externalOauthApplications.update` | `looker.api.externalOauthApplications.update` | `write` | Update External OAuth Application. |
| `externalOauthApplications.userState.create` | `looker.api.externalOauthApplications.userState.create` | `write` | Create Create OAuth user state. |
| `fetchAndParseSamlIdpMetadata.create` | `looker.api.fetchAndParseSamlIdpMetadata.create` | `write` | Parse SAML IdP Url (POST /fetch_and_parse_saml_idp_metadata). |
| `folders.ancestors.list` | `looker.api.folders.ancestors.list` | `read` | Get Folder Ancestors. |
| `folders.children.list` | `looker.api.folders.children.list` | `read` | Get Folder Children (GET /folders/{folder_id}/children). |
| `folders.children.search` | `looker.api.folders.children.search` | `read` | Search Folder Children. |
| `folders.create` | `looker.api.folders.create` | `write` | Create Folder (POST /folders). |
| `folders.dashboards.list` | `looker.api.folders.dashboards.list` | `read` | Get Folder Dashboards. |
| `folders.delete` | `looker.api.folders.delete` | `destructive` | Delete Folder (DELETE /folders/{folder_id}). |
| `folders.get` | `looker.api.folders.get` | `read` | Get Folder (GET /folders/{folder_id}). |
| `folders.list` | `looker.api.folders.list` | `read` | Get All Folders (GET /folders). |
| `folders.looks.list` | `looker.api.folders.looks.list` | `read` | Get Folder Looks (GET /folders/{folder_id}/looks). |
| `folders.parent.get` | `looker.api.folders.parent.get` | `read` | Get Folder Parent (GET /folders/{folder_id}/parent). |
| `folders.search` | `looker.api.folders.search` | `read` | Search Folders (GET /folders/search). |
| `folders.update` | `looker.api.folders.update` | `write` | Update Folder (PATCH /folders/{folder_id}). |
| `goldenQueries.create` | `looker.api.goldenQueries.create` | `write` | Create Golden Query (POST /golden_queries). |
| `goldenQueries.delete` | `looker.api.goldenQueries.delete` | `destructive` | Delete Golden Query (DELETE /golden_queries/{golden_query_id}). |
| `goldenQueries.update` | `looker.api.goldenQueries.update` | `write` | Update Golden Query (PATCH /golden_queries/{golden_query_id}). |
| `groups.attributeValues.delete` | `looker.api.groups.attributeValues.delete` | `destructive` | Delete User Attribute Group Value. |
| `groups.attributeValues.update` | `looker.api.groups.attributeValues.update` | `write` | Set User Attribute Group Value. |
| `groups.create` | `looker.api.groups.create` | `write` | Create Group (POST /groups). |
| `groups.delete` | `looker.api.groups.delete` | `destructive` | Delete Group (DELETE /groups/{group_id}). |
| `groups.get` | `looker.api.groups.get` | `read` | Get Group (GET /groups/{group_id}). |
| `groups.groups.create` | `looker.api.groups.groups.create` | `write` | Add a Group to Group. |
| `groups.groups.delete` | `looker.api.groups.groups.delete` | `destructive` | Deletes a Group from Group. |
| `groups.groups.list` | `looker.api.groups.groups.list` | `read` | Get All Groups in Group. |
| `groups.list` | `looker.api.groups.list` | `read` | Get All Groups (GET /groups). |
| `groups.search` | `looker.api.groups.search` | `read` | Search Groups (GET /groups/search). |
| `groups.searchWithHierarchy.search` | `looker.api.groups.searchWithHierarchy.search` | `read` | Search Groups with Hierarchy. |
| `groups.searchWithRoles.search` | `looker.api.groups.searchWithRoles.search` | `read` | Search Groups with Roles. |
| `groups.update` | `looker.api.groups.update` | `write` | Update Group (PATCH /groups/{group_id}). |
| `groups.users.create` | `looker.api.groups.users.create` | `write` | Add a User to Group (POST /groups/{group_id}/users). |
| `groups.users.delete` | `looker.api.groups.users.delete` | `destructive` | Remove a User from Group. |
| `groups.users.list` | `looker.api.groups.users.list` | `read` | Get All Users in Group. |
| `integrationHubs.acceptLegalAgreement.create` | `looker.api.integrationHubs.acceptLegalAgreement.create` | `write` | Accept Integration Hub Legal Agreement. |
| `integrationHubs.create` | `looker.api.integrationHubs.create` | `write` | Create Integration Hub. |
| `integrationHubs.delete` | `looker.api.integrationHubs.delete` | `destructive` | Delete Integration Hub. |
| `integrationHubs.get` | `looker.api.integrationHubs.get` | `read` | Get Integration Hub (GET /integration_hubs/{integration_hub_id}). |
| `integrationHubs.health.get` | `looker.api.integrationHubs.health.get` | `read` | Check the health of Integration Hub. |
| `integrationHubs.list` | `looker.api.integrationHubs.list` | `read` | Get All Integration Hubs. |
| `integrationHubs.update` | `looker.api.integrationHubs.update` | `write` | Update Integration Hub. |
| `integrations.form.create` | `looker.api.integrations.form.create` | `write` | Fetch Remote Integration Form. |
| `integrations.get` | `looker.api.integrations.get` | `read` | Get Integration (GET /integrations/{integration_id}). |
| `integrations.list` | `looker.api.integrations.list` | `read` | Get All Integrations. |
| `integrations.test.create` | `looker.api.integrations.test.create` | `write` | Test integration (POST /integrations/{integration_id}/test). |
| `integrations.update` | `looker.api.integrations.update` | `write` | Update Integration (PATCH /integrations/{integration_id}). |
| `internal.kdaAnalyze.run` | `looker.api.internal.kdaAnalyze.run` | `write` | Analyze Key Drivers (POST /internal/kda/analyze). |
| `internalHelpResources.update` | `looker.api.internalHelpResources.update` | `write` | Update internal help resources configuration. |
| `internalHelpResourcesContent.get` | `looker.api.internalHelpResourcesContent.get` | `read` | Get Internal Help Resources Content. |
| `internalHelpResourcesContent.update` | `looker.api.internalHelpResourcesContent.update` | `write` | Update internal help resources content. |
| `internalHelpResourcesEnabled.get` | `looker.api.internalHelpResourcesEnabled.get` | `read` | Get Internal Help Resources. |
| `ldapConfig.get` | `looker.api.ldapConfig.get` | `read` | Get LDAP Configuration. |
| `ldapConfig.testAuth.update` | `looker.api.ldapConfig.testAuth.update` | `write` | Test LDAP Auth (PUT /ldap_config/test_auth). |
| `ldapConfig.testConnection.update` | `looker.api.ldapConfig.testConnection.update` | `write` | Test LDAP Connection. |
| `ldapConfig.testUserAuth.update` | `looker.api.ldapConfig.testUserAuth.update` | `write` | Test LDAP User Auth (PUT /ldap_config/test_user_auth). |
| `ldapConfig.testUserInfo.update` | `looker.api.ldapConfig.testUserInfo.update` | `write` | Test LDAP User Info (PUT /ldap_config/test_user_info). |
| `ldapConfig.update` | `looker.api.ldapConfig.update` | `write` | Update LDAP Configuration. |
| `legacyFeatures.get` | `looker.api.legacyFeatures.get` | `read` | Get Legacy Feature (GET /legacy_features/{legacy_feature_id}). |
| `legacyFeatures.list` | `looker.api.legacyFeatures.list` | `read` | Get All Legacy Features. |
| `legacyFeatures.update` | `looker.api.legacyFeatures.update` | `write` | Update Legacy Feature. |
| `locales.list` | `looker.api.locales.list` | `read` | Get All Locales (GET /locales). |
| `login.create` | `looker.api.login.create` | `destructive` | Login user (POST /login/{user_id}). |
| `lookmlModels.create` | `looker.api.lookmlModels.create` | `write` | Create LookML Model (POST /lookml_models). |
| `lookmlModels.delete` | `looker.api.lookmlModels.delete` | `destructive` | Delete LookML Model (DELETE /lookml_models/{lookml_model_name}). |
| `lookmlModels.explores.get` | `looker.api.lookmlModels.explores.get` | `read` | Get LookML Model Explore. |
| `lookmlModels.get` | `looker.api.lookmlModels.get` | `read` | Get LookML Model (GET /lookml_models/{lookml_model_name}). |
| `lookmlModels.list` | `looker.api.lookmlModels.list` | `read` | Get All LookML Models. |
| `lookmlModels.update` | `looker.api.lookmlModels.update` | `write` | Update LookML Model (PATCH /lookml_models/{lookml_model_name}). |
| `looks.certification.update` | `looker.api.looks.certification.update` | `write` | Update Look Certification. |
| `looks.copy` | `looker.api.looks.copy` | `write` | Copy Look (POST /looks/{look_id}/copy). |
| `looks.create` | `looker.api.looks.create` | `write` | Create Look (POST /looks). |
| `looks.delete` | `looker.api.looks.delete` | `destructive` | Delete Look (DELETE /looks/{look_id}). |
| `looks.get` | `looker.api.looks.get` | `read` | Get Look (GET /looks/{look_id}). |
| `looks.list` | `looker.api.looks.list` | `read` | Get All Looks (GET /looks). |
| `looks.move` | `looker.api.looks.move` | `write` | Move Look (PATCH /looks/{look_id}/move). |
| `looks.run` | `looker.api.looks.run` | `read` | Run Look (GET /looks/{look_id}/run/{result_format}). |
| `looks.search` | `looker.api.looks.search` | `read` | Search Looks (GET /looks/search). |
| `looks.update` | `looker.api.looks.update` | `write` | Update Look (PATCH /looks/{look_id}). |
| `mergeQueries.create` | `looker.api.mergeQueries.create` | `write` | Create Merge Query (POST /merge_queries). |
| `mergeQueries.get` | `looker.api.mergeQueries.get` | `read` | Get Merge Query (GET /merge_queries/{merge_query_id}). |
| `mobile.device.create` | `looker.api.mobile.device.create` | `write` | Register Mobile Device. |
| `mobile.device.delete` | `looker.api.mobile.device.delete` | `destructive` | Deregister Mobile Device. |
| `mobile.device.update` | `looker.api.mobile.device.update` | `write` | Update Mobile Device Registration. |
| `mobile.settings.get` | `looker.api.mobile.settings.get` | `read` | Get Mobile_Settings (GET /mobile/settings). |
| `models.get` | `looker.api.models.get` | `read` | Get a single model (GET /models/{model_name}). |
| `models.viewsFieldsSuggestions.get` | `looker.api.models.viewsFieldsSuggestions.get` | `read` | Model field name suggestions. |
| `modelSets.create` | `looker.api.modelSets.create` | `write` | Create Model Set (POST /model_sets). |
| `modelSets.delete` | `looker.api.modelSets.delete` | `destructive` | Delete Model Set (DELETE /model_sets/{model_set_id}). |
| `modelSets.get` | `looker.api.modelSets.get` | `read` | Get Model Set (GET /model_sets/{model_set_id}). |
| `modelSets.list` | `looker.api.modelSets.list` | `read` | Get All Model Sets (GET /model_sets). |
| `modelSets.search` | `looker.api.modelSets.search` | `read` | Search Model Sets (GET /model_sets/search). |
| `modelSets.update` | `looker.api.modelSets.update` | `write` | Update Model Set (PATCH /model_sets/{model_set_id}). |
| `oauthClientApps.create` | `looker.api.oauthClientApps.create` | `write` | Register OAuth App (POST /oauth_client_apps/{client_guid}). |
| `oauthClientApps.delete` | `looker.api.oauthClientApps.delete` | `destructive` | Delete OAuth Client App. |
| `oauthClientApps.get` | `looker.api.oauthClientApps.get` | `read` | Get OAuth Client App. |
| `oauthClientApps.list` | `looker.api.oauthClientApps.list` | `read` | Get All OAuth Client Apps. |
| `oauthClientApps.tokens.delete` | `looker.api.oauthClientApps.tokens.delete` | `destructive` | Invalidate Tokens (DELETE /oauth_client_apps/{client_guid}/tokens). |
| `oauthClientApps.update` | `looker.api.oauthClientApps.update` | `write` | Update OAuth App (PATCH /oauth_client_apps/{client_guid}). |
| `oauthClientApps.users.create` | `looker.api.oauthClientApps.users.create` | `write` | Activate OAuth App User. |
| `oauthClientApps.users.delete` | `looker.api.oauthClientApps.users.delete` | `destructive` | Deactivate OAuth App User. |
| `oidcConfig.get` | `looker.api.oidcConfig.get` | `read` | Get OIDC Configuration. |
| `oidcConfig.update` | `looker.api.oidcConfig.update` | `write` | Update OIDC Configuration. |
| `oidcTestConfigs.create` | `looker.api.oidcTestConfigs.create` | `write` | Create OIDC Test Configuration. |
| `oidcTestConfigs.delete` | `looker.api.oidcTestConfigs.delete` | `destructive` | Delete OIDC Test Configuration. |
| `oidcTestConfigs.get` | `looker.api.oidcTestConfigs.get` | `read` | Get OIDC Test Configuration. |
| `parseSamlIdpMetadata.create` | `looker.api.parseSamlIdpMetadata.create` | `write` | Parse SAML IdP XML (POST /parse_saml_idp_metadata). |
| `passwordConfig.forcePasswordResetAtNextLoginForAllUsers.update` | `looker.api.passwordConfig.forcePasswordResetAtNextLoginForAllUsers.update` | `destructive` | Force password reset. |
| `passwordConfig.get` | `looker.api.passwordConfig.get` | `read` | Get Password Config (GET /password_config). |
| `passwordConfig.update` | `looker.api.passwordConfig.update` | `write` | Update Password Config. |
| `permissions.list` | `looker.api.permissions.list` | `read` | Get All Permissions (GET /permissions). |
| `permissionSets.create` | `looker.api.permissionSets.create` | `write` | Create Permission Set. |
| `permissionSets.delete` | `looker.api.permissionSets.delete` | `destructive` | Delete Permission Set. |
| `permissionSets.get` | `looker.api.permissionSets.get` | `read` | Get Permission Set (GET /permission_sets/{permission_set_id}). |
| `permissionSets.list` | `looker.api.permissionSets.list` | `read` | Get All Permission Sets. |
| `permissionSets.search` | `looker.api.permissionSets.search` | `read` | Search Permission Sets. |
| `permissionSets.update` | `looker.api.permissionSets.update` | `write` | Update Permission Set. |
| `primaryHomepageSections.list` | `looker.api.primaryHomepageSections.list` | `read` | Get All Primary homepage sections. |
| `projects.asyncDeployRefToProduction.create` | `looker.api.projects.asyncDeployRefToProduction.create` | `destructive` | Asynchronously Deploy Remote Branch or Ref to Production. |
| `projects.continuousIntegrationRuns.cancel` | `looker.api.projects.continuousIntegrationRuns.cancel` | `destructive` | Cancel a Continuous Integration run. |
| `projects.continuousIntegrationRuns.create` | `looker.api.projects.continuousIntegrationRuns.create` | `write` | Create and queue a Continuous Integration run. |
| `projects.continuousIntegrationRuns.get` | `looker.api.projects.continuousIntegrationRuns.get` | `read` | Get a Continuous Integration run. |
| `projects.continuousIntegrationRuns.search` | `looker.api.projects.continuousIntegrationRuns.search` | `read` | Search Continuous Integration runs. |
| `projects.continuousIntegrationRunsDuplicate.create` | `looker.api.projects.continuousIntegrationRunsDuplicate.create` | `write` | Duplicate and queue a Continuous Integration run. |
| `projects.continuousIntegrationSuites.create` | `looker.api.projects.continuousIntegrationSuites.create` | `write` | Create a Continuous Integration Suite for Project. |
| `projects.continuousIntegrationSuites.delete` | `looker.api.projects.continuousIntegrationSuites.delete` | `destructive` | Delete Continuous Integration suite. |
| `projects.continuousIntegrationSuites.get` | `looker.api.projects.continuousIntegrationSuites.get` | `read` | Fetch Continuous Integration Suite for Project. |
| `projects.continuousIntegrationSuites.list` | `looker.api.projects.continuousIntegrationSuites.list` | `read` | Fetch Multiple Continuous Integration Suites for Project. |
| `projects.continuousIntegrationSuites.update` | `looker.api.projects.continuousIntegrationSuites.update` | `write` | Update a Continuous Integration suite. |
| `projects.create` | `looker.api.projects.create` | `write` | Create Project (POST /projects). |
| `projects.credential.delete` | `looker.api.projects.credential.delete` | `destructive` | Delete Repository Credential. |
| `projects.credential.update` | `looker.api.projects.credential.update` | `destructive` | Create Repository Credential. |
| `projects.credentials.list` | `looker.api.projects.credentials.list` | `destructive` | Get All Repository Credentials. |
| `projects.currentWorkspace.get` | `looker.api.projects.currentWorkspace.get` | `read` | Get Project Workspace. |
| `projects.deployRefToProduction.deploy` | `looker.api.projects.deployRefToProduction.deploy` | `destructive` | Deploy Remote Branch or Ref to Production. |
| `projects.deployStatus.get` | `looker.api.projects.deployStatus.get` | `read` | Check Async Deploy Status. |
| `projects.deployToProduction.deploy` | `looker.api.projects.deployToProduction.deploy` | `destructive` | Deploy To Production. |
| `projects.files.list` | `looker.api.projects.files.list` | `read` | Get All Project Files. |
| `projects.filesFile.get` | `looker.api.projects.filesFile.get` | `read` | Get Project File (GET /projects/{project_id}/files/file). |
| `projects.get` | `looker.api.projects.get` | `read` | Get Project (GET /projects/{project_id}). |
| `projects.getValidation` | `looker.api.projects.getValidation` | `read` | Cached Project Validation Results. |
| `projects.gitBranch.create` | `looker.api.projects.gitBranch.create` | `destructive` | Checkout New Git Branch. |
| `projects.gitBranch.delete` | `looker.api.projects.gitBranch.delete` | `destructive` | Delete a Git Branch (DELETE /projects/{project_id}/git_branch/{branch_name}). |
| `projects.gitBranch.getFindGitBranch` | `looker.api.projects.gitBranch.getFindGitBranch` | `read` | Find a Git Branch (GET /projects/{project_id}/git_branch/{branch_name}). |
| `projects.gitBranch.getGitBranch` | `looker.api.projects.gitBranch.getGitBranch` | `read` | Get Active Git Branch. |
| `projects.gitBranch.update` | `looker.api.projects.gitBranch.update` | `destructive` | Update Project Git Branch. |
| `projects.gitBranches.list` | `looker.api.projects.gitBranches.list` | `read` | Get All Git Branches. |
| `projects.gitConnectionTests.list` | `looker.api.projects.gitConnectionTests.list` | `read` | Get All Git Connection Tests. |
| `projects.gitConnectionTests.run` | `looker.api.projects.gitConnectionTests.run` | `read` | Run Git Connection Test. |
| `projects.gitDeployKey.create` | `looker.api.projects.gitDeployKey.create` | `destructive` | Create Deploy Key (POST /projects/{project_id}/git/deploy_key). |
| `projects.gitDeployKey.get` | `looker.api.projects.gitDeployKey.get` | `read` | Git Deploy Key (GET /projects/{project_id}/git/deploy_key). |
| `projects.list` | `looker.api.projects.list` | `read` | Get All Projects (GET /projects). |
| `projects.lookmlTests.list` | `looker.api.projects.lookmlTests.list` | `read` | Get All LookML Tests. |
| `projects.lookmlTests.run` | `looker.api.projects.lookmlTests.run` | `read` | Run LookML Test (GET /projects/{project_id}/lookml_tests/run). |
| `projects.manifest.get` | `looker.api.projects.manifest.get` | `read` | Get Manifest (GET /projects/{project_id}/manifest). |
| `projects.manifestLockAll.create` | `looker.api.projects.manifestLockAll.create` | `write` | Lock All (POST /projects/{project_id}/manifest/lock_all). |
| `projects.pullFromProduction.create` | `looker.api.projects.pullFromProduction.create` | `write` | Pull from Production. |
| `projects.pullFromRemote.create` | `looker.api.projects.pullFromRemote.create` | `write` | Pull from Remote (POST /projects/{project_id}/pull_from_remote). |
| `projects.resetToProduction.reset` | `looker.api.projects.resetToProduction.reset` | `destructive` | Reset To Production (POST /projects/{project_id}/reset_to_production). |
| `projects.resetToRemote.reset` | `looker.api.projects.resetToRemote.reset` | `destructive` | Reset To Remote (POST /projects/{project_id}/reset_to_remote). |
| `projects.tag.create` | `looker.api.projects.tag.create` | `write` | Tag Ref (POST /projects/{project_id}/tag). |
| `projects.update` | `looker.api.projects.update` | `write` | Update Project (PATCH /projects/{project_id}). |
| `projects.validate` | `looker.api.projects.validate` | `write` | Validate Project (POST /projects/{project_id}/validate). |
| `publicEgressIpAddresses.get` | `looker.api.publicEgressIpAddresses.get` | `read` | Public Egress IP Addresses. |
| `queries.create` | `looker.api.queries.create` | `write` | Create Query (POST /queries). |
| `queries.get` | `looker.api.queries.get` | `read` | Get Query (GET /queries/{query_id}). |
| `queries.modelsViews.run` | `looker.api.queries.modelsViews.run` | `read` | Run Url Encoded Query. |
| `queries.runInlineQuery` | `looker.api.queries.runInlineQuery` | `write` | Run Inline Query (POST /queries/run/{result_format}). |
| `queries.runQuery` | `looker.api.queries.runQuery` | `read` | Run Query (GET /queries/{query_id}/run/{result_format}). |
| `queries.slug.get` | `looker.api.queries.slug.get` | `read` | Get Query for Slug (GET /queries/slug/{slug}). |
| `queryTasks.create` | `looker.api.queryTasks.create` | `write` | Run Query Async (POST /query_tasks). |
| `queryTasks.get` | `looker.api.queryTasks.get` | `read` | Get Async Query Info. |
| `queryTasks.multiResults.get` | `looker.api.queryTasks.multiResults.get` | `read` | Get Multiple Async Query Results. |
| `queryTasks.results.get` | `looker.api.queryTasks.results.get` | `read` | Get Async Query Results. |
| `renderTasks.dashboardElements.create` | `looker.api.renderTasks.dashboardElements.create` | `write` | Create Dashboard Element Render Task. |
| `renderTasks.dashboards.create` | `looker.api.renderTasks.dashboards.create` | `write` | Create Dashboard Render Task. |
| `renderTasks.get` | `looker.api.renderTasks.get` | `read` | Get Render Task (GET /render_tasks/{render_task_id}). |
| `renderTasks.looks.create` | `looker.api.renderTasks.looks.create` | `write` | Create Look Render Task. |
| `renderTasks.queries.create` | `looker.api.renderTasks.queries.create` | `write` | Create Query Render Task. |
| `renderTasks.results.get` | `looker.api.renderTasks.results.get` | `read` | Render Task Results (GET /render_tasks/{render_task_id}/results). |
| `reports.search` | `looker.api.reports.search` | `read` | Search Reports (GET /reports/search). |
| `roles.create` | `looker.api.roles.create` | `write` | Create Role (POST /roles). |
| `roles.delete` | `looker.api.roles.delete` | `destructive` | Delete Role (DELETE /roles/{role_id}). |
| `roles.get` | `looker.api.roles.get` | `read` | Get Role (GET /roles/{role_id}). |
| `roles.groups.list` | `looker.api.roles.groups.list` | `read` | Get Role Groups (GET /roles/{role_id}/groups). |
| `roles.groups.update` | `looker.api.roles.groups.update` | `write` | Update Role Groups (PUT /roles/{role_id}/groups). |
| `roles.list` | `looker.api.roles.list` | `read` | Get All Roles (GET /roles). |
| `roles.search` | `looker.api.roles.search` | `read` | Search Roles (GET /roles/search). |
| `roles.searchWithUserCount.search` | `looker.api.roles.searchWithUserCount.search` | `read` | Search Roles with User Count. |
| `roles.update` | `looker.api.roles.update` | `write` | Update Role (PATCH /roles/{role_id}). |
| `roles.users.list` | `looker.api.roles.users.list` | `read` | Get Role Users (GET /roles/{role_id}/users). |
| `roles.users.update` | `looker.api.roles.users.update` | `write` | Update Role Users (PUT /roles/{role_id}/users). |
| `runningQueries.delete` | `looker.api.runningQueries.delete` | `destructive` | Kill Running Query (DELETE /running_queries/{query_task_id}). |
| `runningQueries.list` | `looker.api.runningQueries.list` | `read` | Get All Running Queries. |
| `samlConfig.get` | `looker.api.samlConfig.get` | `read` | Get SAML Configuration. |
| `samlConfig.update` | `looker.api.samlConfig.update` | `write` | Update SAML Configuration. |
| `samlTestConfigs.create` | `looker.api.samlTestConfigs.create` | `write` | Create SAML Test Configuration. |
| `samlTestConfigs.delete` | `looker.api.samlTestConfigs.delete` | `destructive` | Delete SAML Test Configuration. |
| `samlTestConfigs.get` | `looker.api.samlTestConfigs.get` | `read` | Get SAML Test Configuration. |
| `scheduledPlans.create` | `looker.api.scheduledPlans.create` | `destructive` | Create Scheduled Plan. |
| `scheduledPlans.dashboard.get` | `looker.api.scheduledPlans.dashboard.get` | `read` | Scheduled Plans for Dashboard. |
| `scheduledPlans.delete` | `looker.api.scheduledPlans.delete` | `destructive` | Delete Scheduled Plan. |
| `scheduledPlans.get` | `looker.api.scheduledPlans.get` | `read` | Get Scheduled Plan (GET /scheduled_plans/{scheduled_plan_id}). |
| `scheduledPlans.list` | `looker.api.scheduledPlans.list` | `read` | Get All Scheduled Plans. |
| `scheduledPlans.look.get` | `looker.api.scheduledPlans.look.get` | `read` | Scheduled Plans for Look. |
| `scheduledPlans.lookmlDashboard.get` | `looker.api.scheduledPlans.lookmlDashboard.get` | `read` | Scheduled Plans for LookML Dashboard. |
| `scheduledPlans.runOnce.createScheduledPlanRunOnce` | `looker.api.scheduledPlans.runOnce.createScheduledPlanRunOnce` | `destructive` | Run Scheduled Plan Once. |
| `scheduledPlans.runOnce.createScheduledPlanRunOnceById` | `looker.api.scheduledPlans.runOnce.createScheduledPlanRunOnceById` | `destructive` | Run Scheduled Plan Once by Id. |
| `scheduledPlans.search` | `looker.api.scheduledPlans.search` | `read` | Search Scheduled Plans. |
| `scheduledPlans.space.get` | `looker.api.scheduledPlans.space.get` | `read` | Scheduled Plans for Space. |
| `scheduledPlans.update` | `looker.api.scheduledPlans.update` | `destructive` | Update Scheduled Plan. |
| `selfServiceModels.allowedConnections.list` | `looker.api.selfServiceModels.allowedConnections.list` | `read` | Get self service allowed connections. |
| `selfServiceModels.certification.update` | `looker.api.selfServiceModels.certification.update` | `write` | Update certification for a Self Service Explore. |
| `selfServiceModels.lookml.get` | `looker.api.selfServiceModels.lookml.get` | `read` | Get Self Service LookML. |
| `selfServiceModels.upload.create` | `looker.api.selfServiceModels.upload.create` | `write` | Upload self serve model data. |
| `session.get` | `looker.api.session.get` | `read` | Get Auth (GET /session). |
| `session.update` | `looker.api.session.update` | `write` | Update Auth (PATCH /session). |
| `sessionConfig.get` | `looker.api.sessionConfig.get` | `read` | Get Session Config (GET /session_config). |
| `sessionConfig.update` | `looker.api.sessionConfig.update` | `write` | Update Session Config. |
| `setting.get` | `looker.api.setting.get` | `read` | Get Setting (GET /setting). |
| `setting.update` | `looker.api.setting.update` | `destructive` | Set Setting (PATCH /setting). |
| `smtpSettings.create` | `looker.api.smtpSettings.create` | `write` | Set SMTP Setting (POST /smtp_settings). |
| `smtpStatus.get` | `looker.api.smtpStatus.get` | `read` | Get SMTP Status (GET /smtp_status). |
| `sqlInterfaceQueries.create` | `looker.api.sqlInterfaceQueries.create` | `write` | Create SQL Interface Query. |
| `sqlInterfaceQueries.metadata.get` | `looker.api.sqlInterfaceQueries.metadata.get` | `read` | Get SQL Interface Query Metadata. |
| `sqlInterfaceQueries.run` | `looker.api.sqlInterfaceQueries.run` | `destructive` | Run SQL Interface Query. |
| `sqlQueries.create` | `looker.api.sqlQueries.create` | `write` | Create SQL Runner Query. |
| `sqlQueries.get` | `looker.api.sqlQueries.get` | `read` | Get SQL Runner Query. |
| `sqlQueries.run` | `looker.api.sqlQueries.run` | `destructive` | Run SQL Runner Query. |
| `sshPublicKey.get` | `looker.api.sshPublicKey.get` | `read` | Get SSH Public Key (GET /ssh_public_key). |
| `sshServer.delete` | `looker.api.sshServer.delete` | `destructive` | Delete SSH Server (DELETE /ssh_server/{ssh_server_id}). |
| `sshServer.get` | `looker.api.sshServer.get` | `read` | Get SSH Server (GET /ssh_server/{ssh_server_id}). |
| `sshServer.test.get` | `looker.api.sshServer.test.get` | `read` | Test SSH Server (GET /ssh_server/{ssh_server_id}/test). |
| `sshServer.update` | `looker.api.sshServer.update` | `destructive` | Update SSH Server (PATCH /ssh_server/{ssh_server_id}). |
| `sshServers.create` | `looker.api.sshServers.create` | `destructive` | Create SSH Server (POST /ssh_servers). |
| `sshServers.list` | `looker.api.sshServers.list` | `read` | Get All SSH Servers (GET /ssh_servers). |
| `sshTunnel.delete` | `looker.api.sshTunnel.delete` | `destructive` | Delete SSH Tunnel (DELETE /ssh_tunnel/{ssh_tunnel_id}). |
| `sshTunnel.get` | `looker.api.sshTunnel.get` | `read` | Get SSH Tunnel (GET /ssh_tunnel/{ssh_tunnel_id}). |
| `sshTunnel.test.get` | `looker.api.sshTunnel.test.get` | `read` | Test SSH Tunnel (GET /ssh_tunnel/{ssh_tunnel_id}/test). |
| `sshTunnel.update` | `looker.api.sshTunnel.update` | `destructive` | Update SSH Tunnel (PATCH /ssh_tunnel/{ssh_tunnel_id}). |
| `sshTunnels.create` | `looker.api.sshTunnels.create` | `destructive` | Create SSH Tunnel (POST /ssh_tunnels). |
| `sshTunnels.list` | `looker.api.sshTunnels.list` | `read` | Get All SSH Tunnels (GET /ssh_tunnels). |
| `supportAccess.allowlist.create` | `looker.api.supportAccess.allowlist.create` | `write` | Add Support Access Allowlist Users. |
| `supportAccess.allowlist.delete` | `looker.api.supportAccess.allowlist.delete` | `destructive` | Delete Support Access Allowlist Entry. |
| `supportAccess.allowlist.list` | `looker.api.supportAccess.allowlist.list` | `read` | Get Support Access Allowlist Users. |
| `supportAccess.disable.update` | `looker.api.supportAccess.disable.update` | `write` | Disable Support Access. |
| `supportAccess.enable.update` | `looker.api.supportAccess.enable.update` | `write` | Enable Support Access. |
| `supportAccess.status.get` | `looker.api.supportAccess.status.get` | `read` | Support Access Status. |
| `themes.active.list` | `looker.api.themes.active.list` | `read` | Get Active Themes (GET /themes/active). |
| `themes.create` | `looker.api.themes.create` | `write` | Create Theme (POST /themes). |
| `themes.defaultTheme.get` | `looker.api.themes.defaultTheme.get` | `read` | Get Default Theme (with type). |
| `themes.defaultTheme.update` | `looker.api.themes.defaultTheme.update` | `write` | Set Default Theme (with type). |
| `themes.delete` | `looker.api.themes.delete` | `destructive` | Delete Theme (DELETE /themes/{theme_id}). |
| `themes.get` | `looker.api.themes.get` | `read` | Get Theme (GET /themes/{theme_id}). |
| `themes.list` | `looker.api.themes.list` | `read` | Get All Themes (GET /themes). |
| `themes.search` | `looker.api.themes.search` | `read` | Search Themes (GET /themes/search). |
| `themes.themeOrDefault.get` | `looker.api.themes.themeOrDefault.get` | `read` | Get Theme or Default. |
| `themes.update` | `looker.api.themes.update` | `write` | Update Theme (PATCH /themes/{theme_id}). |
| `themes.validate` | `looker.api.themes.validate` | `write` | Validate Theme (POST /themes/validate). |
| `timezones.list` | `looker.api.timezones.list` | `read` | Get All Timezones (GET /timezones). |
| `userAttributes.create` | `looker.api.userAttributes.create` | `write` | Create User Attribute. |
| `userAttributes.delete` | `looker.api.userAttributes.delete` | `destructive` | Delete User Attribute. |
| `userAttributes.get` | `looker.api.userAttributes.get` | `read` | Get User Attribute (GET /user_attributes/{user_attribute_id}). |
| `userAttributes.groupValues.create` | `looker.api.userAttributes.groupValues.create` | `write` | Set User Attribute Group Values. |
| `userAttributes.groupValues.list` | `looker.api.userAttributes.groupValues.list` | `read` | Get User Attribute Group Values. |
| `userAttributes.list` | `looker.api.userAttributes.list` | `read` | Get All User Attributes. |
| `userAttributes.update` | `looker.api.userAttributes.update` | `write` | Update User Attribute. |
| `userDbConnections.delete` | `looker.api.userDbConnections.delete` | `destructive` | Delete User DB Connection. |
| `userDbConnections.list` | `looker.api.userDbConnections.list` | `read` | Get All User DB Connections. |
| `userDbConnections.update` | `looker.api.userDbConnections.update` | `write` | Update User DB Connection. |
| `userLoginLockout.delete` | `looker.api.userLoginLockout.delete` | `destructive` | Delete User Login Lockout. |
| `userLoginLockouts.list` | `looker.api.userLoginLockouts.list` | `read` | Get All User Login Lockouts. |
| `userLoginLockouts.search` | `looker.api.userLoginLockouts.search` | `read` | Search User Login Lockouts. |
| `users.attributeValues.delete` | `looker.api.users.attributeValues.delete` | `destructive` | Delete User Attribute User Value. |
| `users.attributeValues.list` | `looker.api.users.attributeValues.list` | `read` | Get User Attribute Values. |
| `users.attributeValues.update` | `looker.api.users.attributeValues.update` | `write` | Set User Attribute User Value. |
| `users.create` | `looker.api.users.create` | `write` | Create User (POST /users). |
| `users.credential.get` | `looker.api.users.credential.get` | `read` | Get User by Credential Id. |
| `users.credentialsApi3.create` | `looker.api.users.credentialsApi3.create` | `destructive` | Create API Credential. |
| `users.credentialsApi3.delete` | `looker.api.users.credentialsApi3.delete` | `destructive` | Delete API Credential. |
| `users.credentialsApi3.get` | `looker.api.users.credentialsApi3.get` | `destructive` | Get API Credential (GET /users/{user_id}/credentials_api3/{credentials_api3_id}). |
| `users.credentialsApi3.list` | `looker.api.users.credentialsApi3.list` | `destructive` | Get All API Credentials. |
| `users.credentialsApi3.update` | `looker.api.users.credentialsApi3.update` | `destructive` | Update API Credential. |
| `users.credentialsEmail.create` | `looker.api.users.credentialsEmail.create` | `destructive` | Create Email/Password Credential. |
| `users.credentialsEmail.delete` | `looker.api.users.credentialsEmail.delete` | `destructive` | Delete Email/Password Credential. |
| `users.credentialsEmail.get` | `looker.api.users.credentialsEmail.get` | `destructive` | Get Email/Password Credential. |
| `users.credentialsEmail.update` | `looker.api.users.credentialsEmail.update` | `destructive` | Update Email/Password Credential. |
| `users.credentialsEmailPasswordReset.create` | `looker.api.users.credentialsEmailPasswordReset.create` | `destructive` | Create Password Reset Token. |
| `users.credentialsEmailSendPasswordReset.create` | `looker.api.users.credentialsEmailSendPasswordReset.create` | `destructive` | Send Password Reset Token. |
| `users.credentialsEmbed.delete` | `looker.api.users.credentialsEmbed.delete` | `destructive` | Delete Embedding Credential. |
| `users.credentialsEmbed.get` | `looker.api.users.credentialsEmbed.get` | `destructive` | Get Embedding Credential. |
| `users.credentialsEmbed.list` | `looker.api.users.credentialsEmbed.list` | `destructive` | Get All Embedding Credentials. |
| `users.credentialsGoogle.delete` | `looker.api.users.credentialsGoogle.delete` | `destructive` | Delete Google Auth Credential. |
| `users.credentialsGoogle.get` | `looker.api.users.credentialsGoogle.get` | `destructive` | Get Google Auth Credential. |
| `users.credentialsLdap.delete` | `looker.api.users.credentialsLdap.delete` | `destructive` | Delete LDAP Credential. |
| `users.credentialsLdap.get` | `looker.api.users.credentialsLdap.get` | `destructive` | Get LDAP Credential (GET /users/{user_id}/credentials_ldap). |
| `users.credentialsLookerOpenid.delete` | `looker.api.users.credentialsLookerOpenid.delete` | `destructive` | Delete Looker OpenId Credential. |
| `users.credentialsLookerOpenid.get` | `looker.api.users.credentialsLookerOpenid.get` | `destructive` | Get Looker OpenId Credential. |
| `users.credentialsOidc.delete` | `looker.api.users.credentialsOidc.delete` | `destructive` | Delete OIDC Auth Credential. |
| `users.credentialsOidc.get` | `looker.api.users.credentialsOidc.get` | `destructive` | Get OIDC Auth Credential. |
| `users.credentialsSaml.delete` | `looker.api.users.credentialsSaml.delete` | `destructive` | Delete Saml Auth Credential. |
| `users.credentialsSaml.get` | `looker.api.users.credentialsSaml.get` | `destructive` | Get Saml Auth Credential. |
| `users.credentialsTotp.create` | `looker.api.users.credentialsTotp.create` | `destructive` | Create Two-Factor Credential. |
| `users.credentialsTotp.delete` | `looker.api.users.credentialsTotp.delete` | `destructive` | Delete Two-Factor Credential. |
| `users.credentialsTotp.get` | `looker.api.users.credentialsTotp.get` | `destructive` | Get Two-Factor Credential. |
| `users.delete` | `looker.api.users.delete` | `destructive` | Delete User (DELETE /users/{user_id}). |
| `users.embedUser.create` | `looker.api.users.embedUser.create` | `write` | Create an embed user from an external user ID. |
| `users.get` | `looker.api.users.get` | `read` | Get User by Id (GET /users/{user_id}). |
| `users.list` | `looker.api.users.list` | `read` | Get All Users (GET /users). |
| `users.me` | `looker.api.users.me` | `read` | Get Current User (GET /user). |
| `users.roles.list` | `looker.api.users.roles.list` | `read` | Get User Roles (GET /users/{user_id}/roles). |
| `users.roles.update` | `looker.api.users.roles.update` | `write` | Set User Roles (PUT /users/{user_id}/roles). |
| `users.search` | `looker.api.users.search` | `read` | Search Users (GET /users/search). |
| `users.searchNames.search` | `looker.api.users.searchNames.search` | `read` | Search User Names (GET /users/search/names/{pattern}). |
| `users.serviceAccounts.create` | `looker.api.users.serviceAccounts.create` | `write` | Create Service Account. |
| `users.serviceAccounts.delete` | `looker.api.users.serviceAccounts.delete` | `destructive` | Delete Service Account. |
| `users.serviceAccounts.update` | `looker.api.users.serviceAccounts.update` | `write` | Update Service Account. |
| `users.sessions.delete` | `looker.api.users.sessions.delete` | `destructive` | Delete Web Login Session. |
| `users.sessions.get` | `looker.api.users.sessions.get` | `read` | Get Web Login Session. |
| `users.sessions.list` | `looker.api.users.sessions.list` | `read` | Get All Web Login Sessions. |
| `users.update` | `looker.api.users.update` | `write` | Update User (PATCH /users/{user_id}). |
| `users.updateEmails.create` | `looker.api.users.updateEmails.create` | `write` | Wipeout User Emails (POST /users/{user_id}/update_emails). |
| `versions.get` | `looker.api.versions.get` | `read` | Get ApiVersion (GET /versions). |
| `workforceConfig.get` | `looker.api.workforceConfig.get` | `read` | Get Workforce Configuration. |
| `workforceConfig.update` | `looker.api.workforceConfig.update` | `write` | Update Workforce Configuration. |
| `workforceTestConfigs.create` | `looker.api.workforceTestConfigs.create` | `write` | Create Workforce Test Configuration. |
| `workforceTestConfigs.delete` | `looker.api.workforceTestConfigs.delete` | `destructive` | Delete Workforce Test Configuration. |
| `workforceTestConfigs.get` | `looker.api.workforceTestConfigs.get` | `read` | Get Workforce Test Configuration. |
| `workspaces.get` | `looker.api.workspaces.get` | `read` | Get Workspace (GET /workspaces/{workspace_id}). |
| `workspaces.list` | `looker.api.workspaces.list` | `read` | Get All Workspaces (GET /workspaces). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/looker

## License

Apache-2.0
