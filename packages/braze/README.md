# @corsair-dev/braze

Manage Braze users, campaigns, messages, catalogs, and exports across 142 operations.

## Install

```bash
pnpm add @corsair-dev/braze
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appGroup.createSdkAuthKey` | `braze.api.appGroup.createSdkAuthKey` | `destructive` | Create SDK Authentication key. |
| `appGroup.deleteSdkAuthKey` | `braze.api.appGroup.deleteSdkAuthKey` | `destructive` | Delete SDK Authentication key. |
| `appGroup.listSdkAuthKeys` | `braze.api.appGroup.listSdkAuthKeys` | `read` | List SDK Authentication keys. |
| `appGroup.setPrimarySdkAuthKey` | `braze.api.appGroup.setPrimarySdkAuthKey` | `destructive` | Set primary SDK Authentication key. |
| `apps.updatePushCredential` | `braze.api.apps.updatePushCredential` | `destructive` | Update push credentials. |
| `campaigns.deleteTriggerSchedule` | `braze.api.campaigns.deleteTriggerSchedule` | `destructive` | Delete scheduled API-triggered campaigns. |
| `campaigns.duplicate` | `braze.api.campaigns.duplicate` | `write` | Duplicate campaigns using the API. |
| `campaigns.get` | `braze.api.campaigns.get` | `read` | Export campaign details. |
| `campaigns.getTranslationsSource` | `braze.api.campaigns.getTranslationsSource` | `read` | View default source values for a campaign's translation tags. |
| `campaigns.list` | `braze.api.campaigns.list` | `read` | Export campaigns list. |
| `campaigns.listDataSeries` | `braze.api.campaigns.listDataSeries` | `read` | Export campaign analytics. |
| `campaigns.listTranslations` | `braze.api.campaigns.listTranslations` | `read` | View all translations for a campaign. |
| `campaigns.replaceTranslations` | `braze.api.campaigns.replaceTranslations` | `write` | Update translation in a campaign. |
| `campaigns.schedule` | `braze.api.campaigns.schedule` | `destructive` | Schedule API-triggered campaigns. |
| `campaigns.sendTrigger` | `braze.api.campaigns.sendTrigger` | `destructive` | Send campaign messages using API-triggered delivery. |
| `campaigns.updateTriggerSchedule` | `braze.api.campaigns.updateTriggerSchedule` | `destructive` | Update scheduled API-triggered campaigns. |
| `canvases.deleteTriggerSchedule` | `braze.api.canvases.deleteTriggerSchedule` | `destructive` | Delete scheduled API-triggered Canvases. |
| `canvases.duplicate` | `braze.api.canvases.duplicate` | `write` | Duplicate Canvases using the API. |
| `canvases.get` | `braze.api.canvases.get` | `read` | Export Canvas details. |
| `canvases.getDataSummary` | `braze.api.canvases.getDataSummary` | `read` | Export Canvas data summary analytics. |
| `canvases.getTranslationsSource` | `braze.api.canvases.getTranslationsSource` | `read` | View default source values for a canvas's translation tags. |
| `canvases.list` | `braze.api.canvases.list` | `read` | Export Canvas list in Braze. |
| `canvases.listDataSeries` | `braze.api.canvases.listDataSeries` | `read` | Export Canvas data series analytics. |
| `canvases.listTranslations` | `braze.api.canvases.listTranslations` | `read` | View translation for a Canvas. |
| `canvases.replaceTranslations` | `braze.api.canvases.replaceTranslations` | `write` | Update translation in a Canvas. |
| `canvases.schedule` | `braze.api.canvases.schedule` | `destructive` | Schedule API-triggered Canvases. |
| `canvases.sendTrigger` | `braze.api.canvases.sendTrigger` | `destructive` | Send Canvas messages using API-triggered delivery. |
| `canvases.updateTriggerSchedule` | `braze.api.canvases.updateTriggerSchedule` | `destructive` | Update scheduled API-triggered Canvases. |
| `catalogItems.create` | `braze.api.catalogItems.create` | `write` | Create catalog item in Braze. |
| `catalogItems.createMany` | `braze.api.catalogItems.createMany` | `write` | Create multiple catalog items. |
| `catalogItems.delete` | `braze.api.catalogItems.delete` | `destructive` | Delete a catalog item. |
| `catalogItems.deleteMany` | `braze.api.catalogItems.deleteMany` | `destructive` | Delete multiple catalog items. |
| `catalogItems.get` | `braze.api.catalogItems.get` | `read` | List catalog item details. |
| `catalogItems.list` | `braze.api.catalogItems.list` | `read` | List multiple catalog item details. |
| `catalogItems.replace` | `braze.api.catalogItems.replace` | `write` | Replace catalog item. |
| `catalogItems.replaceMany` | `braze.api.catalogItems.replaceMany` | `write` | Replace catalog items. |
| `catalogItems.update` | `braze.api.catalogItems.update` | `write` | Edit catalog item in Braze. |
| `catalogItems.updateMany` | `braze.api.catalogItems.updateMany` | `write` | Edit multiple catalog items. |
| `catalogs.create` | `braze.api.catalogs.create` | `write` | Create catalog in Braze. |
| `catalogs.createFields` | `braze.api.catalogs.createFields` | `write` | Create catalog fields. |
| `catalogs.createSelections` | `braze.api.catalogs.createSelections` | `write` | Create catalog selection. |
| `catalogs.delete` | `braze.api.catalogs.delete` | `destructive` | Delete catalog in Braze. |
| `catalogs.deleteField` | `braze.api.catalogs.deleteField` | `destructive` | Delete catalog field. |
| `catalogs.deleteSelection` | `braze.api.catalogs.deleteSelection` | `destructive` | Delete catalog selection. |
| `catalogs.list` | `braze.api.catalogs.list` | `read` | List catalogs in Braze. |
| `cdi.listIntegrations` | `braze.api.cdi.listIntegrations` | `read` | List integrations in Braze. |
| `cdi.listJobSyncStatuses` | `braze.api.cdi.listJobSyncStatuses` | `read` | List job sync status. |
| `cdi.sync` | `braze.api.cdi.sync` | `destructive` | Trigger a sync in Braze. |
| `contentBlocks.create` | `braze.api.contentBlocks.create` | `write` | Create a Content Block. |
| `contentBlocks.get` | `braze.api.contentBlocks.get` | `read` | Get Content Block information. |
| `contentBlocks.getTranslationsSource` | `braze.api.contentBlocks.getTranslationsSource` | `read` | View default source values for a Content Block's translation tags. |
| `contentBlocks.list` | `braze.api.contentBlocks.list` | `read` | List available Content Blocks. |
| `contentBlocks.listTranslations` | `braze.api.contentBlocks.listTranslations` | `read` | View all translations for a Content Block. |
| `contentBlocks.replaceTranslations` | `braze.api.contentBlocks.replaceTranslations` | `write` | Update translation in a Content Block. |
| `contentBlocks.update` | `braze.api.contentBlocks.update` | `write` | Update a Content Block. |
| `customAttributes.list` | `braze.api.customAttributes.list` | `read` | Export custom attributes. |
| `dataObjects.create` | `braze.api.dataObjects.create` | `write` | Create data object in Braze. |
| `dataObjects.createObjectRelationships` | `braze.api.dataObjects.createObjectRelationships` | `write` | Create object relationship. |
| `dataObjects.delete` | `braze.api.dataObjects.delete` | `destructive` | Delete data object in Braze. |
| `dataObjects.deleteMany` | `braze.api.dataObjects.deleteMany` | `destructive` | Delete data objects in bulk. |
| `dataObjects.deleteObjectRelationships` | `braze.api.dataObjects.deleteObjectRelationships` | `destructive` | Delete object relationship. |
| `dataObjects.deleteObjectRelationshipsByType` | `braze.api.dataObjects.deleteObjectRelationshipsByType` | `destructive` | Delete object relationships in bulk. |
| `dataObjects.deleteUserRelationshipsByType` | `braze.api.dataObjects.deleteUserRelationshipsByType` | `destructive` | Delete user relationships in bulk. |
| `dataObjects.get` | `braze.api.dataObjects.get` | `read` | Get data object in Braze. |
| `dataObjects.getType` | `braze.api.dataObjects.getType` | `read` | Get data object type. |
| `dataObjects.linkUsers` | `braze.api.dataObjects.linkUsers` | `write` | Create user relationship. |
| `dataObjects.list` | `braze.api.dataObjects.list` | `read` | List data objects in Braze. |
| `dataObjects.listObjectRelationships` | `braze.api.dataObjects.listObjectRelationships` | `read` | List object relationships. |
| `dataObjects.listObjectRelationshipTypes` | `braze.api.dataObjects.listObjectRelationshipTypes` | `read` | List object relationship types. |
| `dataObjects.listTypes` | `braze.api.dataObjects.listTypes` | `read` | List data object types. |
| `dataObjects.listUserRelationships` | `braze.api.dataObjects.listUserRelationships` | `read` | List user relationships. |
| `dataObjects.listUserRelationshipTypes` | `braze.api.dataObjects.listUserRelationshipTypes` | `read` | List user relationship types. |
| `dataObjects.replace` | `braze.api.dataObjects.replace` | `write` | Replace data object in Braze. |
| `dataObjects.replaceMany` | `braze.api.dataObjects.replaceMany` | `write` | Create or replace data objects in bulk. |
| `dataObjects.replaceObjectRelationships` | `braze.api.dataObjects.replaceObjectRelationships` | `write` | Replace object relationship. |
| `dataObjects.replaceObjectRelationshipsByType` | `braze.api.dataObjects.replaceObjectRelationshipsByType` | `write` | Create or replace object relationships in bulk. |
| `dataObjects.replaceUserRelationshipsByType` | `braze.api.dataObjects.replaceUserRelationshipsByType` | `write` | Create or replace user relationships in bulk. |
| `dataObjects.replaceUsers` | `braze.api.dataObjects.replaceUsers` | `write` | Replace user relationship. |
| `dataObjects.unlinkUsers` | `braze.api.dataObjects.unlinkUsers` | `destructive` | Delete user relationship. |
| `dataObjects.update` | `braze.api.dataObjects.update` | `write` | Update data object in Braze. |
| `dataObjects.updateObjectRelationships` | `braze.api.dataObjects.updateObjectRelationships` | `write` | Update object relationship. |
| `dataObjects.updateUsers` | `braze.api.dataObjects.updateUsers` | `write` | Update user relationship. |
| `email.block` | `braze.api.email.block` | `destructive` | Blocklist emails in Braze. |
| `email.listHardBounces` | `braze.api.email.listHardBounces` | `read` | Query hard bounced emails. |
| `email.listUnsubscribes` | `braze.api.email.listUnsubscribes` | `read` | Query list of unsubscribed email addresses. |
| `email.removeBounce` | `braze.api.email.removeBounce` | `destructive` | Remove hard bounced emails. |
| `email.removeSpamReport` | `braze.api.email.removeSpamReport` | `destructive` | Remove email addresses from spam list. |
| `email.updateStatus` | `braze.api.email.updateStatus` | `destructive` | Change email subscription status. |
| `events.list` | `braze.api.events.list` | `read` | Export custom events list. |
| `events.listDataSeries` | `braze.api.events.listDataSeries` | `read` | Export custom events analytics. |
| `events.listDetails` | `braze.api.events.listDetails` | `read` | Export custom events. |
| `kpi.listDauDataSeries` | `braze.api.kpi.listDauDataSeries` | `read` | Export daily active users by date. |
| `kpi.listMauDataSeries` | `braze.api.kpi.listMauDataSeries` | `read` | Export monthly active users for last 30 days. |
| `kpi.listNewUsersDataSeries` | `braze.api.kpi.listNewUsersDataSeries` | `read` | Export daily new users by date. |
| `kpi.listUninstallsDataSeries` | `braze.api.kpi.listUninstallsDataSeries` | `read` | Export KPIs for daily app uninstalls by date. |
| `messages.deleteSchedule` | `braze.api.messages.deleteSchedule` | `destructive` | Delete scheduled messages. |
| `messages.listScheduledBroadcasts` | `braze.api.messages.listScheduledBroadcasts` | `read` | List upcoming scheduled campaigns and Canvases. |
| `messages.schedule` | `braze.api.messages.schedule` | `destructive` | Create scheduled messages. |
| `messages.send` | `braze.api.messages.send` | `destructive` | Send messages immediately using the API only. |
| `messages.updateSchedule` | `braze.api.messages.updateSchedule` | `destructive` | Update scheduled messages. |
| `preferenceCenter.create` | `braze.api.preferenceCenter.create` | `write` | Create preference center. |
| `preferenceCenter.get` | `braze.api.preferenceCenter.get` | `read` | View details for preference center. |
| `preferenceCenter.getUserUrl` | `braze.api.preferenceCenter.getUserUrl` | `read` | Generate preference center URL. |
| `preferenceCenter.list` | `braze.api.preferenceCenter.list` | `read` | List preference centers. |
| `preferenceCenter.replace` | `braze.api.preferenceCenter.replace` | `write` | Update preference center. |
| `purchases.listProducts` | `braze.api.purchases.listProducts` | `read` | Return a paginated list of product IDs that have been recorded by your app. |
| `purchases.listQuantitySeries` | `braze.api.purchases.listQuantitySeries` | `read` | Export number of purchases. |
| `purchases.listRevenueSeries` | `braze.api.purchases.listRevenueSeries` | `read` | Export revenue data by time. |
| `segments.get` | `braze.api.segments.get` | `read` | Export segment details. |
| `segments.list` | `braze.api.segments.list` | `read` | Export segment list in Braze. |
| `segments.listDataSeries` | `braze.api.segments.listDataSeries` | `read` | Export segment analytics. |
| `sends.createId` | `braze.api.sends.createId` | `destructive` | Create send IDs in Braze. |
| `sends.listDataSeries` | `braze.api.sends.listDataSeries` | `read` | Export send analytics. |
| `sessions.listDataSeries` | `braze.api.sessions.listDataSeries` | `read` | Export app session by time. |
| `sms.listInvalidPhoneNumbers` | `braze.api.sms.listInvalidPhoneNumbers` | `read` | Query invalid phone numbers. |
| `sms.removeInvalidPhoneNumbers` | `braze.api.sms.removeInvalidPhoneNumbers` | `destructive` | Remove invalid phone numbers. |
| `subscription.getStatus` | `braze.api.subscription.getStatus` | `read` | List user's subscription group status. |
| `subscription.getUserStatus` | `braze.api.subscription.getUserStatus` | `read` | List user's subscription groups. |
| `subscription.updateStatus` | `braze.api.subscription.updateStatus` | `destructive` | Update user's subscription group status. |
| `subscription.updateStatusByIdentifier` | `braze.api.subscription.updateStatusByIdentifier` | `destructive` | Update user's subscription group status (V2). |
| `templates.createEmail` | `braze.api.templates.createEmail` | `write` | Create email template. |
| `templates.getEmail` | `braze.api.templates.getEmail` | `read` | See email template information. |
| `templates.getEmailTranslation` | `braze.api.templates.getEmailTranslation` | `read` | View a specific translation and locale for email template endpoint. |
| `templates.getEmailTranslationsSource` | `braze.api.templates.getEmailTranslationsSource` | `read` | View the source translations for an email template. |
| `templates.getWebhookTranslationSource` | `braze.api.templates.getWebhookTranslationSource` | `read` | View source translations for a webhook template. |
| `templates.listEmail` | `braze.api.templates.listEmail` | `read` | List available email templates. |
| `templates.listEmailTranslations` | `braze.api.templates.listEmailTranslations` | `read` | View all translations and locales for an email template. |
| `templates.listWebhookTranslations` | `braze.api.templates.listWebhookTranslations` | `read` | View translations for a webhook template. |
| `templates.replaceEmailTranslations` | `braze.api.templates.replaceEmailTranslations` | `write` | Update translations for an email template. |
| `templates.replaceWebhookTranslations` | `braze.api.templates.replaceWebhookTranslations` | `write` | Update translations for a webhook template. |
| `templates.updateEmail` | `braze.api.templates.updateEmail` | `write` | Update existing email templates. |
| `transactional.send` | `braze.api.transactional.send` | `destructive` | Send transactional emails using API-triggered delivery. |
| `users.cancelSegmentExport` | `braze.api.users.cancelSegmentExport` | `destructive` | Cancel exports by segment. |
| `users.createAliases` | `braze.api.users.createAliases` | `write` | Create new user alias. |
| `users.deleteMany` | `braze.api.users.deleteMany` | `destructive` | Delete users in Braze. |
| `users.exportGlobalControlGroup` | `braze.api.users.exportGlobalControlGroup` | `read` | Export user profile by Global Control Group. |
| `users.exportIds` | `braze.api.users.exportIds` | `read` | Export user profile by identifier. |
| `users.exportSegment` | `braze.api.users.exportSegment` | `read` | Export user profile by segment. |
| `users.identify` | `braze.api.users.identify` | `destructive` | ## Case sensitivity The `alias_name` field is case-sensitive. |
| `users.merge` | `braze.api.users.merge` | `destructive` | Merge users in Braze. |
| `users.removeExternalIds` | `braze.api.users.removeExternalIds` | `destructive` | Remove external ID in Braze. |
| `users.renameExternalIds` | `braze.api.users.renameExternalIds` | `destructive` | ## How renaming works When you call this endpoint, it assigns a new primary `external_id` to a user profile while simultaneously converting the previous primary `external_id` into a deprecated external ID. |
| `users.track` | `braze.api.users.track` | `destructive` | Create and update users. |
| `users.trackMany` | `braze.api.users.trackMany` | `destructive` | Create and update users (bulk). |
| `users.trackSync` | `braze.api.users.trackSync` | `destructive` | Create and update users (synchronous). |
| `users.updateAliases` | `braze.api.users.updateAliases` | `write` | Update user alias in Braze. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/braze

## License

Apache-2.0
