# @corsair-dev/courier

Send notifications with Courier, manage recipient profiles, lists and tenants, and follow delivery events.

## Install

```bash
pnpm add @corsair-dev/courier
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `audiences.delete` | `courier.api.audiences.delete` | `destructive` | Delete an Audience. |
| `audiences.get` | `courier.api.audiences.get` | `read` | Get an Audience. |
| `audiences.listAudiences` | `courier.api.audiences.listAudiences` | `read` | List all Audiences. |
| `audiences.listMembers` | `courier.api.audiences.listMembers` | `read` | List Audience members. |
| `audiences.update` | `courier.api.audiences.update` | `destructive` | Update an Audience. |
| `auditEvents.get` | `courier.api.auditEvents.get` | `read` | Get an Audit Event. |
| `auditEvents.list` | `courier.api.auditEvents.list` | `read` | List Audit Events. |
| `automations.invokeAdHocAutomation` | `courier.api.automations.invokeAdHocAutomation` | `destructive` | Invoke an ad hoc Automation. |
| `automations.invokeAutomationTemplate` | `courier.api.automations.invokeAutomationTemplate` | `destructive` | Invoke an Automation. |
| `automations.list` | `courier.api.automations.list` | `read` | List Automations. |
| `automations.listRuns` | `courier.api.automations.listRuns` | `read` | List Automation runs. |
| `automations.listRunSteps` | `courier.api.automations.listRunSteps` | `read` | List steps for an Automation run. |
| `brands.create` | `courier.api.brands.create` | `write` | Create a new Brand. |
| `brands.delete` | `courier.api.brands.delete` | `destructive` | Delete a Brand. |
| `brands.get` | `courier.api.brands.get` | `read` | Get a Brand. |
| `brands.list` | `courier.api.brands.list` | `read` | List Brands. |
| `brands.replace` | `courier.api.brands.replace` | `destructive` | Replace a Brand. |
| `broadcasts.archive` | `courier.api.broadcasts.archive` | `destructive` | Archive Broadcast. |
| `broadcasts.cancel` | `courier.api.broadcasts.cancel` | `destructive` | Cancel Broadcast schedule. |
| `broadcasts.create` | `courier.api.broadcasts.create` | `write` | Create Broadcast. |
| `broadcasts.duplicate` | `courier.api.broadcasts.duplicate` | `write` | Duplicate Broadcast. |
| `broadcasts.list` | `courier.api.broadcasts.list` | `read` | List Broadcasts. |
| `broadcasts.putContent` | `courier.api.broadcasts.putContent` | `destructive` | Update Broadcast content. |
| `broadcasts.retrieve` | `courier.api.broadcasts.retrieve` | `read` | Get Broadcast. |
| `broadcasts.retrieveContent` | `courier.api.broadcasts.retrieveContent` | `read` | Get Broadcast content. |
| `broadcasts.schedule` | `courier.api.broadcasts.schedule` | `destructive` | Schedule Broadcast. |
| `broadcasts.send` | `courier.api.broadcasts.send` | `destructive` | Send Broadcast. |
| `broadcasts.update` | `courier.api.broadcasts.update` | `write` | Update Broadcast. |
| `bulk.createJob` | `courier.api.bulk.createJob` | `write` | Create a bulk job. |
| `bulk.getJob` | `courier.api.bulk.getJob` | `read` | Get a job. |
| `bulk.getUsers` | `courier.api.bulk.getUsers` | `read` | Get users. |
| `bulk.ingestUsers` | `courier.api.bulk.ingestUsers` | `destructive` | Add users. |
| `bulk.runJob` | `courier.api.bulk.runJob` | `destructive` | Run a job. |
| `digests.listInstances` | `courier.api.digests.listInstances` | `read` | List digest instances. |
| `digests.release` | `courier.api.digests.release` | `destructive` | Release a digest early. |
| `inbound.track` | `courier.api.inbound.track` | `destructive` | Track an event. |
| `journeys.archive` | `courier.api.journeys.archive` | `destructive` | Archive a Journey. |
| `journeys.archiveTemplate` | `courier.api.journeys.archiveTemplate` | `destructive` | Archive a Journey-scoped Notification Template. |
| `journeys.cancel` | `courier.api.journeys.cancel` | `destructive` | Cancel Journey runs. |
| `journeys.create` | `courier.api.journeys.create` | `write` | Create a Journey. Use journeys.createAndPublish to change live settings. |
| `journeys.createAndPublish` | `courier.api.journeys.createAndPublish` | `destructive` | Create a Journey. Allows changes to enabled, state. |
| `journeys.createTemplate` | `courier.api.journeys.createTemplate` | `write` | Create a Notification Template scoped to a Journey. Use journeys.createTemplateAndPublish to change live settings. |
| `journeys.createTemplateAndPublish` | `courier.api.journeys.createTemplateAndPublish` | `destructive` | Create a Notification Template scoped to a Journey. Allows changes to state. |
| `journeys.get` | `courier.api.journeys.get` | `read` | Fetch a Journey by id. |
| `journeys.getRun` | `courier.api.journeys.getRun` | `read` | Fetch a Journey run. |
| `journeys.getTemplate` | `courier.api.journeys.getTemplate` | `read` | Fetch a Journey-scoped Notification Template by id. |
| `journeys.getTemplateContent` | `courier.api.journeys.getTemplateContent` | `read` | Fetch the content of a Journey-scoped Notification Template. |
| `journeys.invoke` | `courier.api.journeys.invoke` | `destructive` | Invoke a Journey. Reuse retryKey after a timeout to avoid duplicate delivery. |
| `journeys.list` | `courier.api.journeys.list` | `read` | List Journeys. |
| `journeys.listRuns` | `courier.api.journeys.listRuns` | `read` | List Journey runs. |
| `journeys.listRunSteps` | `courier.api.journeys.listRunSteps` | `read` | List steps for a Journey run. |
| `journeys.listTemplates` | `courier.api.journeys.listTemplates` | `read` | List Notification Templates scoped to a Journey. |
| `journeys.listTemplateVersions` | `courier.api.journeys.listTemplateVersions` | `read` | List versions of a Journey-scoped Notification Template. |
| `journeys.listVersions` | `courier.api.journeys.listVersions` | `read` | List versions of a Journey. |
| `journeys.publish` | `courier.api.journeys.publish` | `destructive` | Publish a Journey. |
| `journeys.publishTemplate` | `courier.api.journeys.publishTemplate` | `destructive` | Publish a Journey-scoped Notification Template. |
| `journeys.replace` | `courier.api.journeys.replace` | `destructive` | Replace a Journey. |
| `journeys.replaceTemplate` | `courier.api.journeys.replaceTemplate` | `destructive` | Replace a Journey-scoped Notification Template. |
| `journeys.replaceTemplateContent` | `courier.api.journeys.replaceTemplateContent` | `destructive` | Replace the content of a Journey-scoped Notification Template. This replaces existing translations. |
| `journeys.replaceTemplateLocale` | `courier.api.journeys.replaceTemplateLocale` | `destructive` | Replace a locale of a Journey-scoped Notification Template. |
| `lists.addSubscribers` | `courier.api.lists.addSubscribers` | `destructive` | Add subscribers to a List. |
| `lists.delete` | `courier.api.lists.delete` | `destructive` | Delete a List. |
| `lists.get` | `courier.api.lists.get` | `read` | Get a List. |
| `lists.getSubscribers` | `courier.api.lists.getSubscribers` | `read` | List subscriptions for a List. |
| `lists.list` | `courier.api.lists.list` | `read` | List Lists. |
| `lists.restore` | `courier.api.lists.restore` | `destructive` | Restore a List. |
| `lists.subscribe` | `courier.api.lists.subscribe` | `destructive` | Subscribe a user Profile to a List. |
| `lists.unsubscribe` | `courier.api.lists.unsubscribe` | `destructive` | Unsubscribe a user Profile from a List. |
| `lists.update` | `courier.api.lists.update` | `destructive` | Update a List. |
| `lists.updateSubscribers` | `courier.api.lists.updateSubscribers` | `destructive` | Subscribe users to a List. |
| `messages.archive` | `courier.api.messages.archive` | `write` | Archive message. |
| `messages.cancel` | `courier.api.messages.cancel` | `destructive` | Cancel message. |
| `messages.get` | `courier.api.messages.get` | `read` | Get message. |
| `messages.getContent` | `courier.api.messages.getContent` | `read` | Get message content. |
| `messages.getHistory` | `courier.api.messages.getHistory` | `read` | Get message history. |
| `messages.list` | `courier.api.messages.list` | `read` | List messages. |
| `messages.resend` | `courier.api.messages.resend` | `destructive` | Resend message. |
| `messages.send` | `courier.api.messages.send` | `destructive` | Send a message. Reuse retryKey after a timeout to avoid duplicate delivery. |
| `notifications.archive` | `courier.api.notifications.archive` | `destructive` | Archive Notification Template. |
| `notifications.cancelSubmission` | `courier.api.notifications.cancelSubmission` | `write` | Cancel submission. |
| `notifications.create` | `courier.api.notifications.create` | `write` | Create Notification Template. Use notifications.createAndPublish to change live settings. |
| `notifications.createAndPublish` | `courier.api.notifications.createAndPublish` | `destructive` | Create Notification Template. Allows changes to state. |
| `notifications.createPreview` | `courier.api.notifications.createPreview` | `destructive` | Run a paid notification preview. Requires the metered preview add-on. |
| `notifications.getContent` | `courier.api.notifications.getContent` | `read` | Get Notification Content. |
| `notifications.getMetrics` | `courier.api.notifications.getMetrics` | `read` | Get Notification Template Metrics. |
| `notifications.getPreview` | `courier.api.notifications.getPreview` | `read` | Get Preview Run. |
| `notifications.getSubmissionChecks` | `courier.api.notifications.getSubmissionChecks` | `read` | Get submission checks. |
| `notifications.list` | `courier.api.notifications.list` | `read` | List Notification Templates. |
| `notifications.listPreviews` | `courier.api.notifications.listPreviews` | `read` | List Preview Runs. |
| `notifications.listVersions` | `courier.api.notifications.listVersions` | `read` | List Notification Template Versions. |
| `notifications.publish` | `courier.api.notifications.publish` | `destructive` | Publish Notification Template. |
| `notifications.putContent` | `courier.api.notifications.putContent` | `destructive` | Replace Notification Content. This replaces existing translations. |
| `notifications.putElement` | `courier.api.notifications.putElement` | `write` | Replace Notification Element. Use notifications.putElementAndPublish to change live settings. Replacing an element also replaces its translations. |
| `notifications.putElementAndPublish` | `courier.api.notifications.putElementAndPublish` | `destructive` | Replace Notification Element. Allows changes to state. Replacing an element also replaces its translations. |
| `notifications.putLocale` | `courier.api.notifications.putLocale` | `write` | Replace Notification Locale. Use notifications.putLocaleAndPublish to change live settings. |
| `notifications.putLocaleAndPublish` | `courier.api.notifications.putLocaleAndPublish` | `destructive` | Replace Notification Locale. Allows changes to state. |
| `notifications.replace` | `courier.api.notifications.replace` | `destructive` | Replace Notification Template. |
| `notifications.replaceSubmissionChecks` | `courier.api.notifications.replaceSubmissionChecks` | `destructive` | Replace submission checks. |
| `notifications.retrieve` | `courier.api.notifications.retrieve` | `read` | Get Notification Template. |
| `previews.archiveDeviceSet` | `courier.api.previews.archiveDeviceSet` | `destructive` | Archive Device Set. |
| `previews.createDeviceSet` | `courier.api.previews.createDeviceSet` | `write` | Create Device Set. |
| `previews.listDevices` | `courier.api.previews.listDevices` | `read` | List Preview Devices. |
| `previews.listDeviceSets` | `courier.api.previews.listDeviceSets` | `read` | List Device Sets. |
| `previews.retrieveDeviceSet` | `courier.api.previews.retrieveDeviceSet` | `read` | Get Device Set. |
| `previews.updateDeviceSet` | `courier.api.previews.updateDeviceSet` | `write` | Update Device Set. |
| `profiles.create` | `courier.api.profiles.create` | `destructive` | Merge values into a profile. Joining an audience can start a journey. |
| `profiles.delete` | `courier.api.profiles.delete` | `destructive` | Delete a Profile. |
| `profiles.deleteListSubscription` | `courier.api.profiles.deleteListSubscription` | `destructive` | Delete List subscriptions. |
| `profiles.get` | `courier.api.profiles.get` | `read` | Get a Profile. |
| `profiles.getListSubscriptions` | `courier.api.profiles.getListSubscriptions` | `read` | Get List subscriptions. |
| `profiles.mergeProfile` | `courier.api.profiles.mergeProfile` | `destructive` | Merge values into a profile. Joining an audience can start a journey. |
| `profiles.replace` | `courier.api.profiles.replace` | `destructive` | Replace the entire profile. Omitted fields are deleted. Stored Slack credentials are excluded from reads. Use profiles.mergeProfile to keep them. |
| `profiles.subscribeToList` | `courier.api.profiles.subscribeToList` | `destructive` | Subscribe to one or more Lists. |
| `routingStrategies.archive` | `courier.api.routingStrategies.archive` | `destructive` | Archive Routing Strategy. |
| `routingStrategies.create` | `courier.api.routingStrategies.create` | `write` | Create Routing Strategy. |
| `routingStrategies.list` | `courier.api.routingStrategies.list` | `read` | List Routing Strategies. |
| `routingStrategies.listNotifications` | `courier.api.routingStrategies.listNotifications` | `read` | List notifications for a Routing Strategy. |
| `routingStrategies.replace` | `courier.api.routingStrategies.replace` | `destructive` | Replace Routing Strategy. |
| `routingStrategies.retrieve` | `courier.api.routingStrategies.retrieve` | `read` | Get Routing Strategy. |
| `tenants.createOrReplace` | `courier.api.tenants.createOrReplace` | `destructive` | Create or replace a Tenant. |
| `tenants.createOrReplaceDefaultPreferencesForTopic` | `courier.api.tenants.createOrReplaceDefaultPreferencesForTopic` | `destructive` | Create or replace default Preferences for Topic. |
| `tenants.delete` | `courier.api.tenants.delete` | `destructive` | Delete a Tenant. |
| `tenants.deleteTemplate` | `courier.api.tenants.deleteTemplate` | `destructive` | Delete a Tenant Template. |
| `tenants.get` | `courier.api.tenants.get` | `read` | Get a Tenant. |
| `tenants.getTemplate` | `courier.api.tenants.getTemplate` | `read` | Get a Template in Tenant. |
| `tenants.getTemplateVersion` | `courier.api.tenants.getTemplateVersion` | `read` | Get a Template version. |
| `tenants.list` | `courier.api.tenants.list` | `read` | List Tenants. |
| `tenants.listTemplates` | `courier.api.tenants.listTemplates` | `read` | List Templates in Tenant. |
| `tenants.listUsers` | `courier.api.tenants.listUsers` | `read` | Get users in Tenant. |
| `tenants.publishTemplate` | `courier.api.tenants.publishTemplate` | `destructive` | Publish a Tenant Template. |
| `tenants.removeDefaultPreferencesForTopic` | `courier.api.tenants.removeDefaultPreferencesForTopic` | `destructive` | Remove default Preferences for Topic. |
| `tenants.replaceTemplate` | `courier.api.tenants.replaceTemplate` | `destructive` | Create or update a Tenant Template. |
| `users.addTenant` | `courier.api.users.addTenant` | `destructive` | Add a user to a Tenant. |
| `users.addTenants` | `courier.api.users.addTenants` | `destructive` | Add a user to multiple Tenants. |
| `users.deletePreference` | `courier.api.users.deletePreference` | `destructive` | Delete user Subscription Topic. |
| `users.getPreference` | `courier.api.users.getPreference` | `read` | Get user Subscription Topic. |
| `users.listPreferences` | `courier.api.users.listPreferences` | `read` | Get user's Preferences. The API returns paging.cursor. Support for passing cursor back on this route is unconfirmed. |
| `users.listTenants` | `courier.api.users.listTenants` | `read` | List a user's Tenants. |
| `users.removeAllTenants` | `courier.api.users.removeAllTenants` | `destructive` | Remove a user from all Tenants. |
| `users.removeTenant` | `courier.api.users.removeTenant` | `destructive` | Remove user from a Tenant. |
| `users.replacePreferences` | `courier.api.users.replacePreferences` | `destructive` | Replace user Preferences in bulk. |
| `users.updatePreference` | `courier.api.users.updatePreference` | `write` | Update or create user Preferences for a Subscription Topic. |
| `users.updatePreferences` | `courier.api.users.updatePreferences` | `write` | Update user Preferences in bulk. |
| `workspacePreferences.archive` | `courier.api.workspacePreferences.archive` | `destructive` | Archive a Preference Section. |
| `workspacePreferences.archiveTopic` | `courier.api.workspacePreferences.archiveTopic` | `destructive` | Archive Topic in Section. |
| `workspacePreferences.create` | `courier.api.workspacePreferences.create` | `write` | Create a Preference Section. |
| `workspacePreferences.createTopic` | `courier.api.workspacePreferences.createTopic` | `write` | Create Topic in Section. Use workspacePreferences.createTopicAndPublish to change live settings. |
| `workspacePreferences.createTopicAndPublish` | `courier.api.workspacePreferences.createTopicAndPublish` | `destructive` | Create Topic in Section. Allows changes to schedules, trigger_empty. |
| `workspacePreferences.deleteTopicDigest` | `courier.api.workspacePreferences.deleteTopicDigest` | `destructive` | Delete a topic's digest. |
| `workspacePreferences.getTopic` | `courier.api.workspacePreferences.getTopic` | `read` | Get Topic in Section. |
| `workspacePreferences.list` | `courier.api.workspacePreferences.list` | `read` | List Preference Sections. |
| `workspacePreferences.listLogs` | `courier.api.workspacePreferences.listLogs` | `read` | List preference changes. |
| `workspacePreferences.listTopics` | `courier.api.workspacePreferences.listTopics` | `read` | List Topics in Section. |
| `workspacePreferences.publish` | `courier.api.workspacePreferences.publish` | `destructive` | Publish Preferences page. |
| `workspacePreferences.releaseTopicDigest` | `courier.api.workspacePreferences.releaseTopicDigest` | `destructive` | Release a recipient's digest. |
| `workspacePreferences.replace` | `courier.api.workspacePreferences.replace` | `destructive` | Replace a Preference Section. |
| `workspacePreferences.replaceTopic` | `courier.api.workspacePreferences.replaceTopic` | `destructive` | Replace Topic in Section. |
| `workspacePreferences.retrieve` | `courier.api.workspacePreferences.retrieve` | `read` | Get a Preference Section. |

## Auth

Copy an API key from the intended workspace and environment.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/courier

## License

Apache-2.0
