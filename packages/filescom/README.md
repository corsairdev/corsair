# @corsair-dev/filescom

Manage Files.com files, folders, sharing, users, automation, and sites.

## Install

```bash
pnpm add @corsair-dev/filescom
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actionLogs.list` | `filescom.api.actionLogs.list` | `read` | List Action Logs (GET /api/rest/v1/action_logs). |
| `actionNotificationExportResults.list` | `filescom.api.actionNotificationExportResults.list` | `read` | List Action Notification Export Results. |
| `actionNotificationExports.create` | `filescom.api.actionNotificationExports.create` | `write` | Create Action Notification Export. |
| `actionNotificationExports.get` | `filescom.api.actionNotificationExports.get` | `read` | Show Action Notification Export. |
| `aiAssistantPersonalities.create` | `filescom.api.aiAssistantPersonalities.create` | `write` | Create Ai Assistant Personality. |
| `aiAssistantPersonalities.delete` | `filescom.api.aiAssistantPersonalities.delete` | `destructive` | Delete Ai Assistant Personality. |
| `aiAssistantPersonalities.get` | `filescom.api.aiAssistantPersonalities.get` | `read` | Show Ai Assistant Personality. |
| `aiAssistantPersonalities.list` | `filescom.api.aiAssistantPersonalities.list` | `read` | List Ai Assistant Personalities. |
| `aiAssistantPersonalities.update` | `filescom.api.aiAssistantPersonalities.update` | `write` | Update Ai Assistant Personality. |
| `aiTasks.create` | `filescom.api.aiTasks.create` | `write` | Create Ai Task (POST /api/rest/v1/ai_tasks). |
| `aiTasks.delete` | `filescom.api.aiTasks.delete` | `destructive` | Delete Ai Task (DELETE /api/rest/v1/ai_tasks/{id}). |
| `aiTasks.get` | `filescom.api.aiTasks.get` | `read` | Show Ai Task (GET /api/rest/v1/ai_tasks/{id}). |
| `aiTasks.list` | `filescom.api.aiTasks.list` | `read` | List Ai Tasks (GET /api/rest/v1/ai_tasks). |
| `aiTasks.manualRun` | `filescom.api.aiTasks.manualRun` | `destructive` | Manually Run AI Task. |
| `aiTasks.update` | `filescom.api.aiTasks.update` | `write` | Update Ai Task (PATCH /api/rest/v1/ai_tasks/{id}). |
| `apiKeys.create` | `filescom.api.apiKeys.create` | `destructive` | Create API Key (POST /api/rest/v1/api_keys). |
| `apiKeys.delete` | `filescom.api.apiKeys.delete` | `destructive` | Delete API Key (DELETE /api/rest/v1/api_keys/{id}). |
| `apiKeys.deleteCurrent` | `filescom.api.apiKeys.deleteCurrent` | `destructive` | Delete current API key. (Requires current API connection to be using an API key.). |
| `apiKeys.get` | `filescom.api.apiKeys.get` | `read` | Show API Key (GET /api/rest/v1/api_keys/{id}). |
| `apiKeys.getCurrent` | `filescom.api.apiKeys.getCurrent` | `read` | Show information about current API key. (Requires current API connection to be using an API key.). |
| `apiKeys.list` | `filescom.api.apiKeys.list` | `read` | List API Keys (GET /api/rest/v1/api_keys). |
| `apiKeys.update` | `filescom.api.apiKeys.update` | `destructive` | Update API Key (PATCH /api/rest/v1/api_keys/{id}). |
| `apiKeys.updateCurrent` | `filescom.api.apiKeys.updateCurrent` | `destructive` | Update current API key. (Requires current API connection to be using an API key.). |
| `apiRequestLogs.list` | `filescom.api.apiRequestLogs.list` | `read` | List API Request Logs. |
| `applicationConnections.create` | `filescom.api.applicationConnections.create` | `write` | Create Application Connection. |
| `applicationConnections.delete` | `filescom.api.applicationConnections.delete` | `destructive` | Delete Application Connection. |
| `applicationConnections.get` | `filescom.api.applicationConnections.get` | `read` | Show Application Connection. |
| `applicationConnections.list` | `filescom.api.applicationConnections.list` | `read` | List Application Connections. |
| `applicationConnections.update` | `filescom.api.applicationConnections.update` | `write` | Update Application Connection. |
| `apps.list` | `filescom.api.apps.list` | `read` | List Apps (GET /api/rest/v1/apps). |
| `as2IncomingMessages.get` | `filescom.api.as2IncomingMessages.get` | `read` | Show AS2 Incoming Message. |
| `as2IncomingMessages.list` | `filescom.api.as2IncomingMessages.list` | `read` | List AS2 Incoming Messages. |
| `as2IncomingMessages.replay.create` | `filescom.api.as2IncomingMessages.replay.create` | `write` | Replay AS2 Incoming Message. |
| `as2OutgoingMessages.list` | `filescom.api.as2OutgoingMessages.list` | `read` | List AS2 Outgoing Messages. |
| `as2Partners.create` | `filescom.api.as2Partners.create` | `write` | Create AS2 Partner (POST /api/rest/v1/as2_partners). |
| `as2Partners.delete` | `filescom.api.as2Partners.delete` | `destructive` | Delete AS2 Partner (DELETE /api/rest/v1/as2_partners/{id}). |
| `as2Partners.get` | `filescom.api.as2Partners.get` | `read` | Show AS2 Partner (GET /api/rest/v1/as2_partners/{id}). |
| `as2Partners.list` | `filescom.api.as2Partners.list` | `read` | List AS2 Partners (GET /api/rest/v1/as2_partners). |
| `as2Partners.update` | `filescom.api.as2Partners.update` | `write` | Update AS2 Partner (PATCH /api/rest/v1/as2_partners/{id}). |
| `as2Stations.create` | `filescom.api.as2Stations.create` | `write` | Create AS2 Station (POST /api/rest/v1/as2_stations). |
| `as2Stations.delete` | `filescom.api.as2Stations.delete` | `destructive` | Delete AS2 Station (DELETE /api/rest/v1/as2_stations/{id}). |
| `as2Stations.get` | `filescom.api.as2Stations.get` | `read` | Show AS2 Station (GET /api/rest/v1/as2_stations/{id}). |
| `as2Stations.list` | `filescom.api.as2Stations.list` | `read` | List AS2 Stations (GET /api/rest/v1/as2_stations). |
| `as2Stations.update` | `filescom.api.as2Stations.update` | `write` | Update AS2 Station (PATCH /api/rest/v1/as2_stations/{id}). |
| `automationLogs.list` | `filescom.api.automationLogs.list` | `read` | List Automation Logs. |
| `automationRuns.cancel.create` | `filescom.api.automationRuns.cancel.create` | `destructive` | Cancel Automation Run. |
| `automationRuns.get` | `filescom.api.automationRuns.get` | `read` | Show Automation Run. |
| `automationRuns.list` | `filescom.api.automationRuns.list` | `read` | List Automation Runs. |
| `automationRuns.node.get` | `filescom.api.automationRuns.node.get` | `read` | Show Automation Run Node. |
| `automationRuns.rerun.create` | `filescom.api.automationRuns.rerun.create` | `write` | Re-run Automation from Node. |
| `automations.applicationActions.list` | `filescom.api.automations.applicationActions.list` | `read` | List actions available for an Automation application. |
| `automations.applications.list` | `filescom.api.automations.applications.list` | `read` | List applications available in the Automation builder. |
| `automations.authoringSchema.get` | `filescom.api.automations.authoringSchema.get` | `read` | Show the Automation v2 authoring schema and active node catalog. |
| `automations.create` | `filescom.api.automations.create` | `write` | Create Automation (POST /api/rest/v1/automations). |
| `automations.delete` | `filescom.api.automations.delete` | `destructive` | Delete Automation (DELETE /api/rest/v1/automations/{id}). |
| `automations.get` | `filescom.api.automations.get` | `read` | Show Automation (GET /api/rest/v1/automations/{id}). |
| `automations.list` | `filescom.api.automations.list` | `read` | List Automations (GET /api/rest/v1/automations). |
| `automations.manualRun` | `filescom.api.automations.manualRun` | `destructive` | Manually Run Automation. |
| `automations.update` | `filescom.api.automations.update` | `write` | Update Automation (PATCH /api/rest/v1/automations/{id}). |
| `automations.upgrade.create` | `filescom.api.automations.upgrade.create` | `write` | Upgrade a legacy Automation to Automation v2. |
| `automationVersions.get` | `filescom.api.automationVersions.get` | `read` | Show Automation Version. |
| `automationVersions.list` | `filescom.api.automationVersions.list` | `read` | List Automation Versions. |
| `automationVersions.restore.create` | `filescom.api.automationVersions.restore.create` | `write` | Restore an Automation v2 definition as a new current version. |
| `bandwidthSnapshots.list` | `filescom.api.bandwidthSnapshots.list` | `read` | List Bandwidth Snapshots. |
| `behaviors.create` | `filescom.api.behaviors.create` | `write` | Create Behavior (POST /api/rest/v1/behaviors). |
| `behaviors.delete` | `filescom.api.behaviors.delete` | `destructive` | Delete Behavior (DELETE /api/rest/v1/behaviors/{id}). |
| `behaviors.folders.list` | `filescom.api.behaviors.folders.list` | `read` | List Behaviors by Path. |
| `behaviors.get` | `filescom.api.behaviors.get` | `read` | Show Behavior (GET /api/rest/v1/behaviors/{id}). |
| `behaviors.list` | `filescom.api.behaviors.list` | `read` | List Behaviors (GET /api/rest/v1/behaviors). |
| `behaviors.update` | `filescom.api.behaviors.update` | `write` | Update Behavior (PATCH /api/rest/v1/behaviors/{id}). |
| `behaviors.webhookTest.create` | `filescom.api.behaviors.webhookTest.create` | `destructive` | Test Webhook (POST /api/rest/v1/behaviors/webhook/test). |
| `bundleActions.list` | `filescom.api.bundleActions.list` | `read` | List Bundle Actions. |
| `bundleDownloads.list` | `filescom.api.bundleDownloads.list` | `read` | List Share Link Downloads. |
| `bundleNotifications.create` | `filescom.api.bundleNotifications.create` | `write` | Create Share Link Notification. |
| `bundleNotifications.delete` | `filescom.api.bundleNotifications.delete` | `destructive` | Delete Share Link Notification. |
| `bundleNotifications.get` | `filescom.api.bundleNotifications.get` | `read` | Show Share Link Notification. |
| `bundleNotifications.list` | `filescom.api.bundleNotifications.list` | `read` | List Share Link Notifications. |
| `bundleNotifications.update` | `filescom.api.bundleNotifications.update` | `write` | Update Share Link Notification. |
| `bundleRecipients.create` | `filescom.api.bundleRecipients.create` | `write` | Create Share Link Recipient. |
| `bundleRecipients.list` | `filescom.api.bundleRecipients.list` | `read` | List Share Link Recipients. |
| `bundleRegistrations.list` | `filescom.api.bundleRegistrations.list` | `read` | List Share Link Registrations. |
| `bundles.create` | `filescom.api.bundles.create` | `write` | Create Share Link (POST /api/rest/v1/bundles). |
| `bundles.delete` | `filescom.api.bundles.delete` | `destructive` | Delete Share Link (DELETE /api/rest/v1/bundles/{id}). |
| `bundles.get` | `filescom.api.bundles.get` | `read` | Show Share Link (GET /api/rest/v1/bundles/{id}). |
| `bundles.list` | `filescom.api.bundles.list` | `read` | List Share Links (GET /api/rest/v1/bundles). |
| `bundles.paths.update` | `filescom.api.bundles.paths.update` | `write` | Update Bundle Path (PATCH /api/rest/v1/bundles/{id}/paths/{path}). |
| `bundles.share.create` | `filescom.api.bundles.share.create` | `destructive` | Send email(s) with a link to bundle. |
| `bundles.update` | `filescom.api.bundles.update` | `write` | Update Share Link (PATCH /api/rest/v1/bundles/{id}). |
| `certificates.activate.create` | `filescom.api.certificates.activate.create` | `write` | Activate SSL Certificate. |
| `certificates.create` | `filescom.api.certificates.create` | `write` | Create CSR or import existing SSL Certificate. |
| `certificates.deactivate.create` | `filescom.api.certificates.deactivate.create` | `write` | Deactivate SSL Certificate. |
| `certificates.delete` | `filescom.api.certificates.delete` | `destructive` | Delete Certificate (DELETE /api/rest/v1/certificates/{id}). |
| `certificates.get` | `filescom.api.certificates.get` | `read` | Show Certificate (GET /api/rest/v1/certificates/{id}). |
| `certificates.list` | `filescom.api.certificates.list` | `read` | List Certificates (GET /api/rest/v1/certificates). |
| `certificates.replaceWithFilesCertificate.create` | `filescom.api.certificates.replaceWithFilesCertificate.create` | `write` | Replace this active custom SSL Certificate for the Primary Custom Domain with a Files.com SSL Certificate. The Primary Custom Domain's CNAME record must point at the Site's subdomain. The Files.com certificate is issued and activated in the background. |
| `certificates.update` | `filescom.api.certificates.update` | `write` | Update Certificate (PATCH /api/rest/v1/certificates/{id}). |
| `chatSessions.get` | `filescom.api.chatSessions.get` | `read` | Show Chat Session (GET /api/rest/v1/chat_sessions/{id}). |
| `chatSessions.list` | `filescom.api.chatSessions.list` | `read` | List Chat Sessions (GET /api/rest/v1/chat_sessions). |
| `childSiteManagementPolicies.create` | `filescom.api.childSiteManagementPolicies.create` | `write` | Create Child Site Management Policy. |
| `childSiteManagementPolicies.delete` | `filescom.api.childSiteManagementPolicies.delete` | `destructive` | Delete Child Site Management Policy. |
| `childSiteManagementPolicies.get` | `filescom.api.childSiteManagementPolicies.get` | `read` | Show Child Site Management Policy. |
| `childSiteManagementPolicies.list` | `filescom.api.childSiteManagementPolicies.list` | `read` | List Child Site Management Policies. On a Child Site, returns only the policy covering that site. Its value contains managed setting names with null values. |
| `childSiteManagementPolicies.update` | `filescom.api.childSiteManagementPolicies.update` | `write` | Update Child Site Management Policy. |
| `clickwraps.create` | `filescom.api.clickwraps.create` | `write` | Create Clickwrap (POST /api/rest/v1/clickwraps). |
| `clickwraps.delete` | `filescom.api.clickwraps.delete` | `destructive` | Delete Clickwrap (DELETE /api/rest/v1/clickwraps/{id}). |
| `clickwraps.get` | `filescom.api.clickwraps.get` | `read` | Show Clickwrap (GET /api/rest/v1/clickwraps/{id}). |
| `clickwraps.list` | `filescom.api.clickwraps.list` | `read` | List Clickwraps (GET /api/rest/v1/clickwraps). |
| `clickwraps.update` | `filescom.api.clickwraps.update` | `write` | Update Clickwrap (PATCH /api/rest/v1/clickwraps/{id}). |
| `customDomains.allocateIps.create` | `filescom.api.customDomains.allocateIps.create` | `write` | Allocate dedicated IP addresses to this Custom Domain. |
| `customDomains.create` | `filescom.api.customDomains.create` | `write` | Create Custom Domain. |
| `customDomains.delete` | `filescom.api.customDomains.delete` | `destructive` | Delete Custom Domain. |
| `customDomains.get` | `filescom.api.customDomains.get` | `read` | Show Custom Domain (GET /api/rest/v1/custom_domains/{id}). |
| `customDomains.list` | `filescom.api.customDomains.list` | `read` | List Custom Domains. |
| `customDomains.update` | `filescom.api.customDomains.update` | `write` | Update Custom Domain. |
| `databaseDestinations.create` | `filescom.api.databaseDestinations.create` | `write` | Create Database Destination. |
| `databaseDestinations.delete` | `filescom.api.databaseDestinations.delete` | `destructive` | Delete Database Destination. |
| `databaseDestinations.get` | `filescom.api.databaseDestinations.get` | `read` | Show Database Destination. |
| `databaseDestinations.list` | `filescom.api.databaseDestinations.list` | `read` | List Database Destinations. |
| `databaseDestinations.update` | `filescom.api.databaseDestinations.update` | `write` | Update Database Destination. |
| `desktopConfigurationProfiles.create` | `filescom.api.desktopConfigurationProfiles.create` | `write` | Create Desktop Configuration Profile. |
| `desktopConfigurationProfiles.delete` | `filescom.api.desktopConfigurationProfiles.delete` | `destructive` | Delete Desktop Configuration Profile. |
| `desktopConfigurationProfiles.get` | `filescom.api.desktopConfigurationProfiles.get` | `read` | Show Desktop Configuration Profile. |
| `desktopConfigurationProfiles.list` | `filescom.api.desktopConfigurationProfiles.list` | `read` | List Desktop Configuration Profiles. |
| `desktopConfigurationProfiles.update` | `filescom.api.desktopConfigurationProfiles.update` | `write` | Update Desktop Configuration Profile. |
| `dnsRecords.get` | `filescom.api.dnsRecords.get` | `read` | Show Site DNS Configuration. |
| `emailIncomingMessages.list` | `filescom.api.emailIncomingMessages.list` | `read` | List Email Incoming Messages. |
| `emailLogs.list` | `filescom.api.emailLogs.list` | `read` | List Email Logs (GET /api/rest/v1/email_logs). |
| `eventChannels.create` | `filescom.api.eventChannels.create` | `write` | Create Event Channel. |
| `eventChannels.delete` | `filescom.api.eventChannels.delete` | `destructive` | Delete Event Channel. |
| `eventChannels.get` | `filescom.api.eventChannels.get` | `read` | Show Event Channel (GET /api/rest/v1/event_channels/{id}). |
| `eventChannels.list` | `filescom.api.eventChannels.list` | `read` | List Event Channels. |
| `eventChannels.update` | `filescom.api.eventChannels.update` | `write` | Update Event Channel. |
| `eventDeliveryAttempts.get` | `filescom.api.eventDeliveryAttempts.get` | `read` | Show Event Delivery Attempt. |
| `eventDeliveryAttempts.list` | `filescom.api.eventDeliveryAttempts.list` | `read` | List Event Delivery Attempts. |
| `eventRecords.get` | `filescom.api.eventRecords.get` | `read` | Show Event Record (GET /api/rest/v1/event_records/{id}). |
| `eventRecords.list` | `filescom.api.eventRecords.list` | `read` | List Event Records (GET /api/rest/v1/event_records). |
| `eventSubscriptions.create` | `filescom.api.eventSubscriptions.create` | `write` | Create Event Subscription. |
| `eventSubscriptions.delete` | `filescom.api.eventSubscriptions.delete` | `destructive` | Delete Event Subscription. |
| `eventSubscriptions.get` | `filescom.api.eventSubscriptions.get` | `read` | Show Event Subscription. |
| `eventSubscriptions.list` | `filescom.api.eventSubscriptions.list` | `read` | List Event Subscriptions. |
| `eventSubscriptions.update` | `filescom.api.eventSubscriptions.update` | `write` | Update Event Subscription. |
| `eventTargets.create` | `filescom.api.eventTargets.create` | `write` | Create Event Target. |
| `eventTargets.delete` | `filescom.api.eventTargets.delete` | `destructive` | Delete Event Target. |
| `eventTargets.get` | `filescom.api.eventTargets.get` | `read` | Show Event Target (GET /api/rest/v1/event_targets/{id}). |
| `eventTargets.list` | `filescom.api.eventTargets.list` | `read` | List Event Targets (GET /api/rest/v1/event_targets). |
| `eventTargets.update` | `filescom.api.eventTargets.update` | `write` | Update Event Target. |
| `exavaultApiRequestLogs.list` | `filescom.api.exavaultApiRequestLogs.list` | `read` | List Exavault API Request Logs. |
| `expectationEvaluations.get` | `filescom.api.expectationEvaluations.get` | `read` | Show Expectation Evaluation. |
| `expectationEvaluations.list` | `filescom.api.expectationEvaluations.list` | `read` | List Expectation Evaluations. |
| `expectationIncidents.acknowledge.create` | `filescom.api.expectationIncidents.acknowledge.create` | `write` | Acknowledge an expectation incident. |
| `expectationIncidents.get` | `filescom.api.expectationIncidents.get` | `read` | Show Expectation Incident. |
| `expectationIncidents.list` | `filescom.api.expectationIncidents.list` | `read` | List Expectation Incidents. |
| `expectationIncidents.resolve.create` | `filescom.api.expectationIncidents.resolve.create` | `write` | Resolve an expectation incident. |
| `expectationIncidents.snooze.create` | `filescom.api.expectationIncidents.snooze.create` | `write` | Snooze an expectation incident until a specified time. |
| `expectations.create` | `filescom.api.expectations.create` | `write` | Create Expectation (POST /api/rest/v1/expectations). |
| `expectations.delete` | `filescom.api.expectations.delete` | `destructive` | Delete Expectation (DELETE /api/rest/v1/expectations/{id}). |
| `expectations.get` | `filescom.api.expectations.get` | `read` | Show Expectation (GET /api/rest/v1/expectations/{id}). |
| `expectations.list` | `filescom.api.expectations.list` | `read` | List Expectations (GET /api/rest/v1/expectations). |
| `expectations.triggerEvaluation` | `filescom.api.expectations.triggerEvaluation` | `write` | Manually open an Expectation window. |
| `expectations.update` | `filescom.api.expectations.update` | `write` | Update Expectation (PATCH /api/rest/v1/expectations/{id}). |
| `externalEvents.create` | `filescom.api.externalEvents.create` | `write` | Create External Event. |
| `externalEvents.get` | `filescom.api.externalEvents.get` | `read` | Show External Event. |
| `externalEvents.list` | `filescom.api.externalEvents.list` | `read` | List External Events. |
| `fileActions.beginUpload` | `filescom.api.fileActions.beginUpload` | `write` | Begin File Upload (POST /api/rest/v1/file_actions/begin_upload/{path}). |
| `fileActions.copy.create` | `filescom.api.fileActions.copy.create` | `write` | Copy File/Folder (POST /api/rest/v1/file_actions/copy/{path}). |
| `fileActions.delete.create` | `filescom.api.fileActions.delete.create` | `destructive` | Delete File/Folder and return its File Action. A pending or processing deletion continues in the background after this returns; check its File Migration for completion. Waiting for the File Migration does not cancel the deletion. |
| `fileActions.gpgDecrypt.create` | `filescom.api.fileActions.gpgDecrypt.create` | `destructive` | Decrypt a GPG-encrypted file and save it to a destination path. |
| `fileActions.gpgEncrypt.create` | `filescom.api.fileActions.gpgEncrypt.create` | `destructive` | Encrypt a file with GPG and save it to a destination path. |
| `fileActions.metadata.get` | `filescom.api.fileActions.metadata.get` | `read` | Find File/Folder by Path. |
| `fileActions.move.create` | `filescom.api.fileActions.move.create` | `write` | Move File/Folder (POST /api/rest/v1/file_actions/move/{path}). |
| `fileActions.transform.create` | `filescom.api.fileActions.transform.create` | `write` | Transform a file and save the output to a destination path. |
| `fileActions.unzip.create` | `filescom.api.fileActions.unzip.create` | `write` | Extract a ZIP file to a destination folder. |
| `fileActions.zip.create` | `filescom.api.fileActions.zip.create` | `write` | Create a ZIP from one or more paths and save it to a destination path. |
| `fileActions.zipList` | `filescom.api.fileActions.zipList` | `read` | List the contents of a ZIP file. |
| `fileCommentReactions.create` | `filescom.api.fileCommentReactions.create` | `write` | Create File Comment Reaction. |
| `fileCommentReactions.delete` | `filescom.api.fileCommentReactions.delete` | `destructive` | Delete File Comment Reaction. |
| `fileComments.create` | `filescom.api.fileComments.create` | `write` | Create File Comment. |
| `fileComments.delete` | `filescom.api.fileComments.delete` | `destructive` | Delete File Comment. |
| `fileComments.files.list` | `filescom.api.fileComments.files.list` | `read` | List File Comments by Path. |
| `fileComments.update` | `filescom.api.fileComments.update` | `write` | Update File Comment. |
| `fileMigrationLogs.list` | `filescom.api.fileMigrationLogs.list` | `read` | List File Migration Logs. |
| `fileMigrations.get` | `filescom.api.fileMigrations.get` | `read` | Show File Migration. |
| `files.delete` | `filescom.api.files.delete` | `destructive` | Delete File/Folder (DELETE /api/rest/v1/files/{path}). |
| `files.getDownload` | `filescom.api.files.getDownload` | `read` | Download File (GET /api/rest/v1/files/{path}). |
| `files.updateMetadata` | `filescom.api.files.updateMetadata` | `write` | Update File/Folder Metadata. |
| `files.upload` | `filescom.api.files.upload` | `write` | Upload File (POST /api/rest/v1/files/{path}). |
| `folders.create` | `filescom.api.folders.create` | `write` | Create Folder (POST /api/rest/v1/folders/{path}). |
| `folders.list` | `filescom.api.folders.list` | `read` | List Folders by Path. |
| `formFieldSets.create` | `filescom.api.formFieldSets.create` | `write` | Create Form Field Set. |
| `formFieldSets.delete` | `filescom.api.formFieldSets.delete` | `destructive` | Delete Form Field Set. |
| `formFieldSets.get` | `filescom.api.formFieldSets.get` | `read` | Show Form Field Set. |
| `formFieldSets.list` | `filescom.api.formFieldSets.list` | `read` | List Form Field Sets. |
| `formFieldSets.update` | `filescom.api.formFieldSets.update` | `write` | Update Form Field Set. |
| `ftpActionLogs.list` | `filescom.api.ftpActionLogs.list` | `read` | List FTP Action Logs. |
| `gpgKeys.create` | `filescom.api.gpgKeys.create` | `destructive` | Create GPG Key (POST /api/rest/v1/gpg_keys). |
| `gpgKeys.delete` | `filescom.api.gpgKeys.delete` | `destructive` | Delete GPG Key (DELETE /api/rest/v1/gpg_keys/{id}). |
| `gpgKeys.get` | `filescom.api.gpgKeys.get` | `read` | Show GPG Key (GET /api/rest/v1/gpg_keys/{id}). |
| `gpgKeys.list` | `filescom.api.gpgKeys.list` | `read` | List GPG Keys (GET /api/rest/v1/gpg_keys). |
| `gpgKeys.update` | `filescom.api.gpgKeys.update` | `destructive` | Update GPG Key (PATCH /api/rest/v1/gpg_keys/{id}). |
| `groups.create` | `filescom.api.groups.create` | `write` | Create Group (POST /api/rest/v1/groups). |
| `groups.delete` | `filescom.api.groups.delete` | `destructive` | Delete Group (DELETE /api/rest/v1/groups/{id}). |
| `groups.get` | `filescom.api.groups.get` | `read` | Show Group (GET /api/rest/v1/groups/{id}). |
| `groups.list` | `filescom.api.groups.list` | `read` | List Groups (GET /api/rest/v1/groups). |
| `groups.update` | `filescom.api.groups.update` | `write` | Update Group (PATCH /api/rest/v1/groups/{id}). |
| `groupUsers.create` | `filescom.api.groupUsers.create` | `write` | Create Group User (POST /api/rest/v1/group_users). |
| `groupUsers.delete` | `filescom.api.groupUsers.delete` | `destructive` | Delete Group User (DELETE /api/rest/v1/group_users/{id}). |
| `groupUsers.list` | `filescom.api.groupUsers.list` | `read` | List Group Users (GET /api/rest/v1/group_users). |
| `groupUsers.update` | `filescom.api.groupUsers.update` | `write` | Update Group User (PATCH /api/rest/v1/group_users/{id}). |
| `history.files.list` | `filescom.api.history.files.list` | `read` | List history for specific file. |
| `history.folders.list` | `filescom.api.history.folders.list` | `read` | List history for specific folder. |
| `history.list` | `filescom.api.history.list` | `read` | List site full action history. |
| `history.login.list` | `filescom.api.history.login.list` | `read` | List site login history. |
| `history.users.list` | `filescom.api.history.users.list` | `read` | List history for specific user. |
| `historyExportResults.list` | `filescom.api.historyExportResults.list` | `read` | List History Export Results. |
| `historyExports.create` | `filescom.api.historyExports.create` | `write` | Create History Export. |
| `historyExports.get` | `filescom.api.historyExports.get` | `read` | Show History Export. |
| `holidayCalendars.create` | `filescom.api.holidayCalendars.create` | `write` | Create Holiday Calendar. |
| `holidayCalendars.delete` | `filescom.api.holidayCalendars.delete` | `destructive` | Delete Holiday Calendar. |
| `holidayCalendars.get` | `filescom.api.holidayCalendars.get` | `read` | Show Holiday Calendar. |
| `holidayCalendars.list` | `filescom.api.holidayCalendars.list` | `read` | List Holiday Calendars. |
| `holidayCalendars.update` | `filescom.api.holidayCalendars.update` | `write` | Update Holiday Calendar. |
| `holidayRegions.supported.list` | `filescom.api.holidayRegions.supported.list` | `read` | List all possible holiday regions. |
| `inboundS3Logs.list` | `filescom.api.inboundS3Logs.list` | `read` | List Inbound S3 Logs. |
| `inboxRecipients.create` | `filescom.api.inboxRecipients.create` | `write` | Create Inbox Recipient. |
| `inboxRecipients.list` | `filescom.api.inboxRecipients.list` | `read` | List Inbox Recipients. |
| `inboxRegistrations.list` | `filescom.api.inboxRegistrations.list` | `read` | List Inbox Registrations. |
| `inboxUploads.list` | `filescom.api.inboxUploads.list` | `read` | List Inbox Uploads (GET /api/rest/v1/inbox_uploads). |
| `integrationCentricProfiles.create` | `filescom.api.integrationCentricProfiles.create` | `write` | Create Integration Centric Profile. |
| `integrationCentricProfiles.delete` | `filescom.api.integrationCentricProfiles.delete` | `destructive` | Delete Integration Centric Profile. |
| `integrationCentricProfiles.get` | `filescom.api.integrationCentricProfiles.get` | `read` | Show Integration Centric Profile. |
| `integrationCentricProfiles.list` | `filescom.api.integrationCentricProfiles.list` | `read` | List Integration Centric Profiles. |
| `integrationCentricProfiles.update` | `filescom.api.integrationCentricProfiles.update` | `write` | Update Integration Centric Profile. |
| `invoices.get` | `filescom.api.invoices.get` | `read` | Show Invoice (GET /api/rest/v1/invoices/{id}). |
| `invoices.list` | `filescom.api.invoices.list` | `read` | List Invoices (GET /api/rest/v1/invoices). |
| `ipAddresses.exavaultReserved.list` | `filescom.api.ipAddresses.exavaultReserved.list` | `read` | List all possible public ExaVault IP addresses. |
| `ipAddresses.list` | `filescom.api.ipAddresses.list` | `read` | List IP Addresses associated with the current site. |
| `ipAddresses.reserved.list` | `filescom.api.ipAddresses.reserved.list` | `read` | List all possible public IP addresses. |
| `ipAddresses.smartfileReserved.list` | `filescom.api.ipAddresses.smartfileReserved.list` | `read` | List all possible public SmartFile IP addresses. |
| `keyLifecycleRules.create` | `filescom.api.keyLifecycleRules.create` | `write` | Create Key Lifecycle Rule. |
| `keyLifecycleRules.delete` | `filescom.api.keyLifecycleRules.delete` | `destructive` | Delete Key Lifecycle Rule. |
| `keyLifecycleRules.get` | `filescom.api.keyLifecycleRules.get` | `read` | Show Key Lifecycle Rule. |
| `keyLifecycleRules.list` | `filescom.api.keyLifecycleRules.list` | `read` | List Key Lifecycle Rules. |
| `keyLifecycleRules.update` | `filescom.api.keyLifecycleRules.update` | `write` | Update Key Lifecycle Rule. |
| `locks.create` | `filescom.api.locks.create` | `write` | Create Lock (POST /api/rest/v1/locks/{path}). |
| `locks.delete` | `filescom.api.locks.delete` | `destructive` | Delete Lock (DELETE /api/rest/v1/locks/{path}). |
| `locks.list` | `filescom.api.locks.list` | `read` | List Locks by Path (GET /api/rest/v1/locks/{path}). |
| `metadataCategories.create` | `filescom.api.metadataCategories.create` | `write` | Create Metadata Category. |
| `metadataCategories.delete` | `filescom.api.metadataCategories.delete` | `destructive` | Delete Metadata Category. |
| `metadataCategories.get` | `filescom.api.metadataCategories.get` | `read` | Show Metadata Category. |
| `metadataCategories.list` | `filescom.api.metadataCategories.list` | `read` | List Metadata Categories. |
| `metadataCategories.listByPath.list` | `filescom.api.metadataCategories.listByPath.list` | `read` | List Metadata Categories by Path. |
| `metadataCategories.update` | `filescom.api.metadataCategories.update` | `write` | Update Metadata Category. |
| `notifications.create` | `filescom.api.notifications.create` | `destructive` | Create Notification. |
| `notifications.delete` | `filescom.api.notifications.delete` | `destructive` | Delete Notification. |
| `notifications.get` | `filescom.api.notifications.get` | `read` | Show Notification (GET /api/rest/v1/notifications/{id}). |
| `notifications.list` | `filescom.api.notifications.list` | `read` | List Notifications (GET /api/rest/v1/notifications). |
| `notifications.update` | `filescom.api.notifications.update` | `destructive` | Update Notification. |
| `outboundConnectionLogs.list` | `filescom.api.outboundConnectionLogs.list` | `read` | List Outbound Connection Logs. |
| `partnerChannels.create` | `filescom.api.partnerChannels.create` | `write` | Create Partner Channel. |
| `partnerChannels.delete` | `filescom.api.partnerChannels.delete` | `destructive` | Delete Partner Channel. |
| `partnerChannels.get` | `filescom.api.partnerChannels.get` | `read` | Show Partner Channel. |
| `partnerChannels.list` | `filescom.api.partnerChannels.list` | `read` | List Partner Channels. |
| `partnerChannels.update` | `filescom.api.partnerChannels.update` | `write` | Update Partner Channel. |
| `partnerChannelTemplates.create` | `filescom.api.partnerChannelTemplates.create` | `write` | Create Partner Channel Template. |
| `partnerChannelTemplates.delete` | `filescom.api.partnerChannelTemplates.delete` | `destructive` | Delete Partner Channel Template. |
| `partnerChannelTemplates.get` | `filescom.api.partnerChannelTemplates.get` | `read` | Show Partner Channel Template. |
| `partnerChannelTemplates.list` | `filescom.api.partnerChannelTemplates.list` | `read` | List Partner Channel Templates. |
| `partnerChannelTemplates.update` | `filescom.api.partnerChannelTemplates.update` | `write` | Update Partner Channel Template. |
| `partners.create` | `filescom.api.partners.create` | `write` | Create Partner (POST /api/rest/v1/partners). |
| `partners.delete` | `filescom.api.partners.delete` | `destructive` | Delete Partner (DELETE /api/rest/v1/partners/{id}). |
| `partners.get` | `filescom.api.partners.get` | `read` | Show Partner (GET /api/rest/v1/partners/{id}). |
| `partners.list` | `filescom.api.partners.list` | `read` | List Partners (GET /api/rest/v1/partners). |
| `partners.update` | `filescom.api.partners.update` | `write` | Update Partner (PATCH /api/rest/v1/partners/{id}). |
| `partnerSiteRequests.approve.create` | `filescom.api.partnerSiteRequests.approve.create` | `write` | Approve partner site request. |
| `partnerSiteRequests.create` | `filescom.api.partnerSiteRequests.create` | `write` | Create Partner Site Request. |
| `partnerSiteRequests.delete` | `filescom.api.partnerSiteRequests.delete` | `destructive` | Delete Partner Site Request. |
| `partnerSiteRequests.findByPairingKey.get` | `filescom.api.partnerSiteRequests.findByPairingKey.get` | `read` | Find partner site request by pairing key. |
| `partnerSiteRequests.list` | `filescom.api.partnerSiteRequests.list` | `read` | List Partner Site Requests. |
| `partnerSiteRequests.reject.create` | `filescom.api.partnerSiteRequests.reject.create` | `write` | Reject partner site request. |
| `partnerSites.delete` | `filescom.api.partnerSites.delete` | `destructive` | Delete Partner Site. |
| `payments.get` | `filescom.api.payments.get` | `read` | Show Payment (GET /api/rest/v1/payments/{id}). |
| `payments.list` | `filescom.api.payments.list` | `read` | List Payments (GET /api/rest/v1/payments). |
| `pendingWorkEvents.get` | `filescom.api.pendingWorkEvents.get` | `read` | Show Pending Work Event. |
| `pendingWorkEvents.list` | `filescom.api.pendingWorkEvents.list` | `read` | List Pending Work Events. |
| `permissions.create` | `filescom.api.permissions.create` | `write` | Create Permission (POST /api/rest/v1/permissions). |
| `permissions.delete` | `filescom.api.permissions.delete` | `destructive` | Delete Permission (DELETE /api/rest/v1/permissions/{id}). |
| `permissions.list` | `filescom.api.permissions.list` | `read` | List Permissions (GET /api/rest/v1/permissions). |
| `publicHostingRequestLogs.list` | `filescom.api.publicHostingRequestLogs.list` | `read` | List Public Hosting Request Logs. |
| `publicKeys.create` | `filescom.api.publicKeys.create` | `destructive` | Create Public Key (POST /api/rest/v1/public_keys). |
| `publicKeys.delete` | `filescom.api.publicKeys.delete` | `destructive` | Delete Public Key (DELETE /api/rest/v1/public_keys/{id}). |
| `publicKeys.get` | `filescom.api.publicKeys.get` | `read` | Show Public Key (GET /api/rest/v1/public_keys/{id}). |
| `publicKeys.list` | `filescom.api.publicKeys.list` | `read` | List Public Keys (GET /api/rest/v1/public_keys). |
| `publicKeys.update` | `filescom.api.publicKeys.update` | `destructive` | Update Public Key (PATCH /api/rest/v1/public_keys/{id}). |
| `remoteBandwidthSnapshots.list` | `filescom.api.remoteBandwidthSnapshots.list` | `read` | List Remote Bandwidth Snapshots. |
| `remoteMountBackends.create` | `filescom.api.remoteMountBackends.create` | `write` | Create Remote Mount Backend. |
| `remoteMountBackends.delete` | `filescom.api.remoteMountBackends.delete` | `destructive` | Delete Remote Mount Backend. |
| `remoteMountBackends.get` | `filescom.api.remoteMountBackends.get` | `read` | Show Remote Mount Backend. |
| `remoteMountBackends.list` | `filescom.api.remoteMountBackends.list` | `read` | List Remote Mount Backends. |
| `remoteMountBackends.resetStatus` | `filescom.api.remoteMountBackends.resetStatus` | `destructive` | Reset backend status to healthy. |
| `remoteMountBackends.update` | `filescom.api.remoteMountBackends.update` | `write` | Update Remote Mount Backend. |
| `remoteServerCredentials.create` | `filescom.api.remoteServerCredentials.create` | `write` | Create Remote Server Credential. |
| `remoteServerCredentials.delete` | `filescom.api.remoteServerCredentials.delete` | `destructive` | Delete Remote Server Credential. |
| `remoteServerCredentials.get` | `filescom.api.remoteServerCredentials.get` | `read` | Show Remote Server Credential. |
| `remoteServerCredentials.list` | `filescom.api.remoteServerCredentials.list` | `read` | List Remote Server Credentials. |
| `remoteServerCredentials.update` | `filescom.api.remoteServerCredentials.update` | `write` | Update Remote Server Credential. |
| `remoteServers.agentNodes.list` | `filescom.api.remoteServers.agentNodes.list` | `read` | List Files.com Agent nodes. |
| `remoteServers.agentPushUpdate.create` | `filescom.api.remoteServers.agentPushUpdate.create` | `write` | Push update to Files Agent. |
| `remoteServers.configurationFile.get` | `filescom.api.remoteServers.configurationFile.get` | `read` | Download configuration file (required for some Remote Server integrations, such as the Files.com Agent). |
| `remoteServers.create` | `filescom.api.remoteServers.create` | `write` | Create Remote Server. |
| `remoteServers.delete` | `filescom.api.remoteServers.delete` | `destructive` | Delete Remote Server. |
| `remoteServers.get` | `filescom.api.remoteServers.get` | `read` | Show Remote Server (GET /api/rest/v1/remote_servers/{id}). |
| `remoteServers.list` | `filescom.api.remoteServers.list` | `read` | List Remote Servers. |
| `remoteServers.update` | `filescom.api.remoteServers.update` | `write` | Update Remote Server. |
| `requests.create` | `filescom.api.requests.create` | `write` | Create Request (POST /api/rest/v1/requests). |
| `requests.delete` | `filescom.api.requests.delete` | `destructive` | Delete Request (DELETE /api/rest/v1/requests/{id}). |
| `requests.folders.list` | `filescom.api.requests.folders.list` | `read` | List Requests (GET /api/rest/v1/requests/folders/{path}). |
| `requests.list` | `filescom.api.requests.list` | `read` | List Requests (GET /api/rest/v1/requests). |
| `restores.create` | `filescom.api.restores.create` | `write` | Create Restore (POST /api/rest/v1/restores). |
| `restores.list` | `filescom.api.restores.list` | `read` | List Restores (GET /api/rest/v1/restores). |
| `scheduledExports.create` | `filescom.api.scheduledExports.create` | `write` | Create Scheduled Export. |
| `scheduledExports.delete` | `filescom.api.scheduledExports.delete` | `destructive` | Delete Scheduled Export. |
| `scheduledExports.get` | `filescom.api.scheduledExports.get` | `read` | Show Scheduled Export. |
| `scheduledExports.list` | `filescom.api.scheduledExports.list` | `read` | List Scheduled Exports. |
| `scheduledExports.update` | `filescom.api.scheduledExports.update` | `write` | Update Scheduled Export. |
| `schedules.create` | `filescom.api.schedules.create` | `write` | Create Schedule (POST /api/rest/v1/schedules). |
| `schedules.delete` | `filescom.api.schedules.delete` | `destructive` | Delete Schedule (DELETE /api/rest/v1/schedules/{id}). |
| `schedules.get` | `filescom.api.schedules.get` | `read` | Show Schedule (GET /api/rest/v1/schedules/{id}). |
| `schedules.list` | `filescom.api.schedules.list` | `read` | List Schedules (GET /api/rest/v1/schedules). |
| `schedules.update` | `filescom.api.schedules.update` | `write` | Update Schedule (PATCH /api/rest/v1/schedules/{id}). |
| `scimLogs.get` | `filescom.api.scimLogs.get` | `read` | Show Scim Log (GET /api/rest/v1/scim_logs/{id}). |
| `scimLogs.list` | `filescom.api.scimLogs.list` | `read` | List Scim Logs (GET /api/rest/v1/scim_logs). |
| `secrets.create` | `filescom.api.secrets.create` | `write` | Create Secret (POST /api/rest/v1/secrets). |
| `secrets.delete` | `filescom.api.secrets.delete` | `destructive` | Delete Secret (DELETE /api/rest/v1/secrets/{id}). |
| `secrets.get` | `filescom.api.secrets.get` | `read` | Show Secret (GET /api/rest/v1/secrets/{id}). |
| `secrets.list` | `filescom.api.secrets.list` | `read` | List Secrets (GET /api/rest/v1/secrets). |
| `secrets.update` | `filescom.api.secrets.update` | `write` | Update Secret (PATCH /api/rest/v1/secrets/{id}). |
| `settingsChanges.list` | `filescom.api.settingsChanges.list` | `read` | List Settings Changes. |
| `sftpActionLogs.list` | `filescom.api.sftpActionLogs.list` | `read` | List SFTP Action Logs. |
| `sftpHostKeys.create` | `filescom.api.sftpHostKeys.create` | `write` | Create SFTP Host Key. |
| `sftpHostKeys.delete` | `filescom.api.sftpHostKeys.delete` | `destructive` | Delete SFTP Host Key. |
| `sftpHostKeys.get` | `filescom.api.sftpHostKeys.get` | `read` | Show SFTP Host Key (GET /api/rest/v1/sftp_host_keys/{id}). |
| `sftpHostKeys.list` | `filescom.api.sftpHostKeys.list` | `read` | List SFTP Host Keys. |
| `sftpHostKeys.update` | `filescom.api.sftpHostKeys.update` | `write` | Update SFTP Host Key. |
| `sharedWorkflows.get` | `filescom.api.sharedWorkflows.get` | `read` | Show Shared Workflow. |
| `sharedWorkflows.list` | `filescom.api.sharedWorkflows.list` | `read` | List Shared Workflows. |
| `sharedWorkflows.runs.get` | `filescom.api.sharedWorkflows.runs.get` | `read` | Show a Shared Workflow run started by the recipient. |
| `sharedWorkflows.runWorkflow.create` | `filescom.api.sharedWorkflows.runWorkflow.create` | `write` | Run a Shared Workflow. |
| `shareGroups.create` | `filescom.api.shareGroups.create` | `write` | Create Share Group (POST /api/rest/v1/share_groups). |
| `shareGroups.delete` | `filescom.api.shareGroups.delete` | `destructive` | Delete Share Group (DELETE /api/rest/v1/share_groups/{id}). |
| `shareGroups.get` | `filescom.api.shareGroups.get` | `read` | Show Share Group (GET /api/rest/v1/share_groups/{id}). |
| `shareGroups.list` | `filescom.api.shareGroups.list` | `read` | List Share Groups (GET /api/rest/v1/share_groups). |
| `shareGroups.update` | `filescom.api.shareGroups.update` | `write` | Update Share Group (PATCH /api/rest/v1/share_groups/{id}). |
| `siemHttpDestinationEvents.get` | `filescom.api.siemHttpDestinationEvents.get` | `read` | Show SIEM HTTP Destination Event. |
| `siemHttpDestinationEvents.list` | `filescom.api.siemHttpDestinationEvents.list` | `read` | List SIEM HTTP Destination Events. |
| `siemHttpDestinations.create` | `filescom.api.siemHttpDestinations.create` | `write` | Create SIEM HTTP Destination. |
| `siemHttpDestinations.delete` | `filescom.api.siemHttpDestinations.delete` | `destructive` | Delete SIEM HTTP Destination. |
| `siemHttpDestinations.get` | `filescom.api.siemHttpDestinations.get` | `read` | Show SIEM HTTP Destination. |
| `siemHttpDestinations.list` | `filescom.api.siemHttpDestinations.list` | `read` | List SIEM HTTP Destinations. |
| `siemHttpDestinations.sendTestEntry` | `filescom.api.siemHttpDestinations.sendTestEntry` | `destructive` | send_test_entry SIEM HTTP Destination. |
| `siemHttpDestinations.update` | `filescom.api.siemHttpDestinations.update` | `write` | Update SIEM HTTP Destination. |
| `site.extendAutomationMigrationWindow.create` | `filescom.api.site.extendAutomationMigrationWindow.create` | `write` | Extend the Automations conversion window by up to six weeks beyond its originally announced end date. |
| `site.get` | `filescom.api.site.get` | `read` | Show Site Settings (GET /api/rest/v1/site). |
| `site.update` | `filescom.api.site.update` | `destructive` | Update Site Settings. |
| `site.usage.get` | `filescom.api.site.usage.get` | `read` | Get the most recent usage snapshot (usage data for billing purposes) for a Site. |
| `siteSubdomainRedirects.delete` | `filescom.api.siteSubdomainRedirects.delete` | `destructive` | Delete Site Subdomain Redirect. |
| `siteSubdomainRedirects.get` | `filescom.api.siteSubdomainRedirects.get` | `read` | Show Site Subdomain Redirect. |
| `siteSubdomainRedirects.list` | `filescom.api.siteSubdomainRedirects.list` | `read` | List Site Subdomain Redirects. |
| `snapshots.create` | `filescom.api.snapshots.create` | `write` | Create Snapshot (POST /api/rest/v1/snapshots). |
| `snapshots.delete` | `filescom.api.snapshots.delete` | `destructive` | Delete Snapshot (DELETE /api/rest/v1/snapshots/{id}). |
| `snapshots.finalize.create` | `filescom.api.snapshots.finalize.create` | `write` | Finalize Snapshot (POST /api/rest/v1/snapshots/{id}/finalize). |
| `snapshots.get` | `filescom.api.snapshots.get` | `read` | Show Snapshot (GET /api/rest/v1/snapshots/{id}). |
| `snapshots.list` | `filescom.api.snapshots.list` | `read` | List Snapshots (GET /api/rest/v1/snapshots). |
| `snapshots.update` | `filescom.api.snapshots.update` | `write` | Update Snapshot (PATCH /api/rest/v1/snapshots/{id}). |
| `ssoEvents.get` | `filescom.api.ssoEvents.get` | `read` | Show SSO Event (GET /api/rest/v1/sso_events/{id}). |
| `ssoEvents.list` | `filescom.api.ssoEvents.list` | `read` | List SSO Events (GET /api/rest/v1/sso_events). |
| `ssoStrategies.get` | `filescom.api.ssoStrategies.get` | `read` | Show SSO Strategy (GET /api/rest/v1/sso_strategies/{id}). |
| `ssoStrategies.list` | `filescom.api.ssoStrategies.list` | `read` | List SSO Strategies. |
| `ssoStrategies.sync.create` | `filescom.api.ssoStrategies.sync.create` | `write` | Synchronize provisioning data with the SSO remote server. |
| `styles.delete` | `filescom.api.styles.delete` | `destructive` | Delete Style (DELETE /api/rest/v1/styles/{path}). |
| `styles.get` | `filescom.api.styles.get` | `read` | Show Style (GET /api/rest/v1/styles/{path}). |
| `styles.update` | `filescom.api.styles.update` | `write` | Update Style (PATCH /api/rest/v1/styles/{path}). |
| `syncLogs.list` | `filescom.api.syncLogs.list` | `read` | List Sync Logs (GET /api/rest/v1/sync_logs). |
| `syncRuns.get` | `filescom.api.syncRuns.get` | `read` | Show Sync Run (GET /api/rest/v1/sync_runs/{id}). |
| `syncRuns.list` | `filescom.api.syncRuns.list` | `read` | List Sync Runs (GET /api/rest/v1/sync_runs). |
| `syncs.create` | `filescom.api.syncs.create` | `write` | Create Sync (POST /api/rest/v1/syncs). |
| `syncs.delete` | `filescom.api.syncs.delete` | `destructive` | Delete Sync (DELETE /api/rest/v1/syncs/{id}). |
| `syncs.dryRun.create` | `filescom.api.syncs.dryRun.create` | `write` | Dry Run Sync (POST /api/rest/v1/syncs/{id}/dry_run). |
| `syncs.get` | `filescom.api.syncs.get` | `read` | Show Sync (GET /api/rest/v1/syncs/{id}). |
| `syncs.list` | `filescom.api.syncs.list` | `read` | List Syncs (GET /api/rest/v1/syncs). |
| `syncs.manualRun` | `filescom.api.syncs.manualRun` | `destructive` | Manually Run Sync (POST /api/rest/v1/syncs/{id}/manual_run). |
| `syncs.update` | `filescom.api.syncs.update` | `write` | Update Sync (PATCH /api/rest/v1/syncs/{id}). |
| `usageDailySnapshots.list` | `filescom.api.usageDailySnapshots.list` | `read` | List Usage Daily Snapshots. |
| `usageSnapshots.list` | `filescom.api.usageSnapshots.list` | `read` | List Usage Snapshots. |
| `userAdditionalEmailRecipients.create` | `filescom.api.userAdditionalEmailRecipients.create` | `write` | Create User Additional Email Recipient. |
| `userAdditionalEmailRecipients.delete` | `filescom.api.userAdditionalEmailRecipients.delete` | `destructive` | Delete User Additional Email Recipient. |
| `userAdditionalEmailRecipients.get` | `filescom.api.userAdditionalEmailRecipients.get` | `read` | Show User Additional Email Recipient. |
| `userAdditionalEmailRecipients.list` | `filescom.api.userAdditionalEmailRecipients.list` | `read` | List User Additional Email Recipients. |
| `userAdditionalEmailRecipients.update` | `filescom.api.userAdditionalEmailRecipients.update` | `write` | Update User Additional Email Recipient. |
| `userCipherUses.list` | `filescom.api.userCipherUses.list` | `read` | List User Cipher Uses. |
| `userLifecycleRules.create` | `filescom.api.userLifecycleRules.create` | `write` | Create User Lifecycle Rule. |
| `userLifecycleRules.delete` | `filescom.api.userLifecycleRules.delete` | `destructive` | Delete User Lifecycle Rule. |
| `userLifecycleRules.get` | `filescom.api.userLifecycleRules.get` | `read` | Show User Lifecycle Rule. |
| `userLifecycleRules.list` | `filescom.api.userLifecycleRules.list` | `read` | List User Lifecycle Rules. |
| `userLifecycleRules.update` | `filescom.api.userLifecycleRules.update` | `write` | Update User Lifecycle Rule. |
| `userRequests.create` | `filescom.api.userRequests.create` | `write` | Create User Request. |
| `userRequests.delete` | `filescom.api.userRequests.delete` | `destructive` | Delete User Request. |
| `userRequests.get` | `filescom.api.userRequests.get` | `read` | Show User Request (GET /api/rest/v1/user_requests/{id}). |
| `userRequests.list` | `filescom.api.userRequests.list` | `read` | List User Requests (GET /api/rest/v1/user_requests). |
| `users.create` | `filescom.api.users.create` | `destructive` | Create User (POST /api/rest/v1/users). |
| `users.delete` | `filescom.api.users.delete` | `destructive` | Delete User (DELETE /api/rest/v1/users/{id}). |
| `users.get` | `filescom.api.users.get` | `read` | Show User (GET /api/rest/v1/users/{id}). |
| `users.list` | `filescom.api.users.list` | `read` | List Users (GET /api/rest/v1/users). |
| `users.resendWelcomeEmail` | `filescom.api.users.resendWelcomeEmail` | `destructive` | Resend user welcome email. |
| `users.resetTwoFactor` | `filescom.api.users.resetTwoFactor` | `destructive` | Trigger 2FA Reset process for user who has lost access to their existing 2FA methods. |
| `users.unlock.create` | `filescom.api.users.unlock.create` | `write` | Unlock user who has been locked out due to failed logins. |
| `users.update` | `filescom.api.users.update` | `destructive` | Update User (PATCH /api/rest/v1/users/{id}). |
| `userSecurityEvents.get` | `filescom.api.userSecurityEvents.get` | `read` | Show User Security Event. |
| `userSecurityEvents.list` | `filescom.api.userSecurityEvents.list` | `read` | List User Security Events. |
| `userSftpClientUses.list` | `filescom.api.userSftpClientUses.list` | `read` | List User SFTP Client Uses. |
| `webDavActionLogs.list` | `filescom.api.webDavActionLogs.list` | `read` | List WebDAV Action Logs. |
| `webhookTests.create` | `filescom.api.webhookTests.create` | `write` | Create Webhook Test. |
| `workspaces.create` | `filescom.api.workspaces.create` | `write` | Create Workspace (POST /api/rest/v1/workspaces). |
| `workspaces.delete` | `filescom.api.workspaces.delete` | `destructive` | Delete Workspace (DELETE /api/rest/v1/workspaces/{id}). |
| `workspaces.get` | `filescom.api.workspaces.get` | `read` | Show Workspace (GET /api/rest/v1/workspaces/{id}). |
| `workspaces.list` | `filescom.api.workspaces.list` | `read` | List Workspaces (GET /api/rest/v1/workspaces). |
| `workspaces.update` | `filescom.api.workspaces.update` | `write` | Update Workspace (PATCH /api/rest/v1/workspaces/{id}). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/filescom

## License

Apache-2.0
