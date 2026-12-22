# @corsair-dev/knock

Trigger Knock workflows, manage users, objects, preferences and schedules, and inspect message delivery.

## Install

```bash
pnpm add @corsair-dev/knock
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `audiences.addMembers` | `knock.api.audiences.addMembers` | `write` | Add members. |
| `audiences.listMembers` | `knock.api.audiences.listMembers` | `write` | List members. |
| `audiences.removeMembers` | `knock.api.audiences.removeMembers` | `destructive` | Remove members. |
| `bulkOperations.getBulkOperation` | `knock.api.bulkOperations.getBulkOperation` | `read` | Get bulk operation. |
| `channels.bulkUpdateMessagesForChannel` | `knock.api.channels.bulkUpdateMessagesForChannel` | `destructive` | Bulk update message statuses for channel. |
| `messages.archive` | `knock.api.messages.archive` | `write` | Archive message. |
| `messages.batchGetContents` | `knock.api.messages.batchGetContents` | `read` | Batch get message contents. |
| `messages.get` | `knock.api.messages.get` | `read` | Get message. |
| `messages.getContents` | `knock.api.messages.getContents` | `read` | Get message content. |
| `messages.list` | `knock.api.messages.list` | `read` | List messages. |
| `messages.listActivities` | `knock.api.messages.listActivities` | `read` | List activities. |
| `messages.listEvents` | `knock.api.messages.listEvents` | `read` | List events. |
| `messages.markArchivedBatch` | `knock.api.messages.markArchivedBatch` | `write` | Mark messages as archived. |
| `messages.markInteracted` | `knock.api.messages.markInteracted` | `write` | Mark message as interacted. |
| `messages.markInteractedBatch` | `knock.api.messages.markInteractedBatch` | `write` | Mark messages as interacted. |
| `messages.markRead` | `knock.api.messages.markRead` | `write` | Mark message as read. |
| `messages.markReadBatch` | `knock.api.messages.markReadBatch` | `write` | Mark messages as read. |
| `messages.markSeen` | `knock.api.messages.markSeen` | `write` | Mark message as seen. |
| `messages.markSeenBatch` | `knock.api.messages.markSeenBatch` | `write` | Mark messages as seen. |
| `messages.markUnarchivedBatch` | `knock.api.messages.markUnarchivedBatch` | `write` | Mark messages as unarchived. |
| `messages.markUnread` | `knock.api.messages.markUnread` | `write` | Mark message as unread. |
| `messages.markUnreadBatch` | `knock.api.messages.markUnreadBatch` | `write` | Mark messages as unread. |
| `messages.markUnreadViaDelete` | `knock.api.messages.markUnreadViaDelete` | `write` | Mark message as unread. |
| `messages.markUnseen` | `knock.api.messages.markUnseen` | `write` | Mark message as unseen. |
| `messages.markUnseenBatch` | `knock.api.messages.markUnseenBatch` | `write` | Mark messages as unseen. |
| `messages.markUnseenViaDelete` | `knock.api.messages.markUnseenViaDelete` | `write` | Mark message as unseen. |
| `messages.unarchive` | `knock.api.messages.unarchive` | `write` | Unarchive message. |
| `messages.unarchiveViaDelete` | `knock.api.messages.unarchiveViaDelete` | `write` | Unarchive message. |
| `objects.addSubscriptions` | `knock.api.objects.addSubscriptions` | `destructive` | Add subscriptions. |
| `objects.bulkAddSubscriptions` | `knock.api.objects.bulkAddSubscriptions` | `destructive` | Bulk add subscriptions. |
| `objects.bulkDelete` | `knock.api.objects.bulkDelete` | `destructive` | Bulk delete objects. |
| `objects.bulkDeleteSubscriptions` | `knock.api.objects.bulkDeleteSubscriptions` | `destructive` | Bulk delete subscriptions. |
| `objects.bulkSet` | `knock.api.objects.bulkSet` | `write` | Bulk set objects. |
| `objects.delete` | `knock.api.objects.delete` | `destructive` | Delete an object. |
| `objects.deletePreferenceSet` | `knock.api.objects.deletePreferenceSet` | `destructive` | Delete object preference set. |
| `objects.deleteSubscriptions` | `knock.api.objects.deleteSubscriptions` | `destructive` | Delete subscriptions. |
| `objects.get` | `knock.api.objects.get` | `read` | Get an object. |
| `objects.getPreferenceSet` | `knock.api.objects.getPreferenceSet` | `read` | Get object preference set. |
| `objects.list` | `knock.api.objects.list` | `read` | List objects in a collection. |
| `objects.listMessages` | `knock.api.objects.listMessages` | `read` | List messages. |
| `objects.listPreferenceSets` | `knock.api.objects.listPreferenceSets` | `read` | List preference sets. |
| `objects.listSchedules` | `knock.api.objects.listSchedules` | `read` | List object schedules. |
| `objects.listSubscriptions` | `knock.api.objects.listSubscriptions` | `read` | List subscriptions. |
| `objects.set` | `knock.api.objects.set` | `write` | Set an object. |
| `objects.updatePreferenceSet` | `knock.api.objects.updatePreferenceSet` | `write` | Update a preference set. |
| `schedules.bulkCreate` | `knock.api.schedules.bulkCreate` | `destructive` | Create schedules in bulk. |
| `schedules.create` | `knock.api.schedules.create` | `destructive` | Create schedules. |
| `schedules.delete` | `knock.api.schedules.delete` | `destructive` | Delete schedules. |
| `schedules.list` | `knock.api.schedules.list` | `read` | List schedules. |
| `schedules.update` | `knock.api.schedules.update` | `destructive` | Update schedules. |
| `tenants.bulkDelete` | `knock.api.tenants.bulkDelete` | `destructive` | Bulk delete tenants. |
| `tenants.bulkSet` | `knock.api.tenants.bulkSet` | `write` | Bulk set tenants. |
| `tenants.delete` | `knock.api.tenants.delete` | `destructive` | Delete a tenant. |
| `tenants.get` | `knock.api.tenants.get` | `read` | Get a tenant. |
| `tenants.list` | `knock.api.tenants.list` | `read` | List tenants. |
| `tenants.set` | `knock.api.tenants.set` | `write` | Set a tenant. |
| `users.bulkDelete` | `knock.api.users.bulkDelete` | `destructive` | Bulk delete users. |
| `users.bulkIdentify` | `knock.api.users.bulkIdentify` | `write` | Bulk identify users. |
| `users.bulkSetPreferences` | `knock.api.users.bulkSetPreferences` | `destructive` | Bulk set preferences. |
| `users.delete` | `knock.api.users.delete` | `destructive` | Delete user. |
| `users.deletePreferenceSet` | `knock.api.users.deletePreferenceSet` | `destructive` | Delete user preference set. |
| `users.get` | `knock.api.users.get` | `read` | Get user. |
| `users.getInAppFeedSettings` | `knock.api.users.getInAppFeedSettings` | `read` | Get feed settings. |
| `users.getPreferenceCenterConfig` | `knock.api.users.getPreferenceCenterConfig` | `read` | Get preference center config. |
| `users.getPreferenceSet` | `knock.api.users.getPreferenceSet` | `read` | Get user preference set. |
| `users.identify` | `knock.api.users.identify` | `write` | Identify user. |
| `users.list` | `knock.api.users.list` | `read` | List users. |
| `users.listGuides` | `knock.api.users.listGuides` | `read` | List guides. |
| `users.listInAppFeedItems` | `knock.api.users.listInAppFeedItems` | `read` | List feed items. |
| `users.listMessages` | `knock.api.users.listMessages` | `read` | List user messages. |
| `users.listPreferenceSets` | `knock.api.users.listPreferenceSets` | `read` | List user preference sets. |
| `users.listSchedules` | `knock.api.users.listSchedules` | `read` | List user schedules. |
| `users.listSubscriptions` | `knock.api.users.listSubscriptions` | `read` | List user subscriptions. |
| `users.markGuideArchived` | `knock.api.users.markGuideArchived` | `write` | Mark guide as archived. |
| `users.markGuideArchivedBatch` | `knock.api.users.markGuideArchivedBatch` | `write` | Mark guide as archived. |
| `users.markGuideInteracted` | `knock.api.users.markGuideInteracted` | `write` | Mark guide as interacted. |
| `users.markGuideInteractedBatch` | `knock.api.users.markGuideInteractedBatch` | `write` | Mark guide as interacted. |
| `users.markGuideSeen` | `knock.api.users.markGuideSeen` | `write` | Mark guide as seen. |
| `users.markGuideSeenBatch` | `knock.api.users.markGuideSeenBatch` | `write` | Mark guide as seen. |
| `users.markGuideUnarchived` | `knock.api.users.markGuideUnarchived` | `write` | Mark guide as unarchived. |
| `users.merge` | `knock.api.users.merge` | `destructive` | Merge users. |
| `users.resetGuideEngagement` | `knock.api.users.resetGuideEngagement` | `destructive` | Reset guide engagement. |
| `users.updatePreferenceSet` | `knock.api.users.updatePreferenceSet` | `write` | Update user preference set. |
| `workflowRecipientRuns.get` | `knock.api.workflowRecipientRuns.get` | `read` | Get a workflow recipient run. |
| `workflowRecipientRuns.list` | `knock.api.workflowRecipientRuns.list` | `read` | List workflow recipient runs. |
| `workflows.cancel` | `knock.api.workflows.cancel` | `destructive` | Cancel workflow. |
| `workflows.trigger` | `knock.api.workflows.trigger` | `destructive` | Trigger workflow. |

## Auth

Copy the secret API key for the intended environment from the Knock dashboard.

## Webhooks

Handles 56 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/knock

## License

Apache-2.0
