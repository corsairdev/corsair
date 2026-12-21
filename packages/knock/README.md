# @corsair-dev/knock

Trigger Knock workflows, manage users, objects, preferences and schedules, and inspect message delivery.

## Install

```bash
pnpm add @corsair-dev/knock
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `audiences.addAudienceMembers` | `knock.api.audiences.addAudienceMembers` | `destructive` | Add members. |
| `audiences.listAudienceMembers` | `knock.api.audiences.listAudienceMembers` | `read` | List members. |
| `audiences.removeAudienceMembers` | `knock.api.audiences.removeAudienceMembers` | `destructive` | Remove members. |
| `bulkOperations.getBulkOperation` | `knock.api.bulkOperations.getBulkOperation` | `read` | Get bulk operation. |
| `channels.bulkUpdateMessagesForChannel` | `knock.api.channels.bulkUpdateMessagesForChannel` | `destructive` | Bulk update message statuses for channel. |
| `messages.archiveMessage` | `knock.api.messages.archiveMessage` | `destructive` | Archive message. |
| `messages.batchGetMessageContents` | `knock.api.messages.batchGetMessageContents` | `read` | Batch get message contents. |
| `messages.batchMarkMessagesAsArchived` | `knock.api.messages.batchMarkMessagesAsArchived` | `destructive` | Mark messages as archived. |
| `messages.batchMarkMessagesAsInteracted` | `knock.api.messages.batchMarkMessagesAsInteracted` | `destructive` | Mark messages as interacted. |
| `messages.batchMarkMessagesAsRead` | `knock.api.messages.batchMarkMessagesAsRead` | `destructive` | Mark messages as read. |
| `messages.batchMarkMessagesAsSeen` | `knock.api.messages.batchMarkMessagesAsSeen` | `destructive` | Mark messages as seen. |
| `messages.batchMarkMessagesAsUnarchived` | `knock.api.messages.batchMarkMessagesAsUnarchived` | `destructive` | Mark messages as unarchived. |
| `messages.batchMarkMessagesAsUnread` | `knock.api.messages.batchMarkMessagesAsUnread` | `destructive` | Mark messages as unread. |
| `messages.batchMarkMessagesAsUnseen` | `knock.api.messages.batchMarkMessagesAsUnseen` | `destructive` | Mark messages as unseen. |
| `messages.getMessage` | `knock.api.messages.getMessage` | `read` | Get message. |
| `messages.getMessageContents` | `knock.api.messages.getMessageContents` | `read` | Get message content. |
| `messages.listMessageActivities` | `knock.api.messages.listMessageActivities` | `read` | List activities. |
| `messages.listMessageEvents` | `knock.api.messages.listMessageEvents` | `read` | List events. |
| `messages.listMessages` | `knock.api.messages.listMessages` | `read` | List messages. |
| `messages.markMessageInteracted` | `knock.api.messages.markMessageInteracted` | `destructive` | Mark message as interacted. |
| `messages.markMessageRead` | `knock.api.messages.markMessageRead` | `destructive` | Mark message as read. |
| `messages.markMessageSeen` | `knock.api.messages.markMessageSeen` | `destructive` | Mark message as seen. |
| `messages.markMessageUnread` | `knock.api.messages.markMessageUnread` | `destructive` | Mark message as unread. |
| `messages.markMessageUnreadBatch` | `knock.api.messages.markMessageUnreadBatch` | `destructive` | Mark message as unread. |
| `messages.markMessageUnseen` | `knock.api.messages.markMessageUnseen` | `destructive` | Mark message as unseen. |
| `messages.markMessageUnseenBatch` | `knock.api.messages.markMessageUnseenBatch` | `destructive` | Mark message as unseen. |
| `messages.unarchiveMessage` | `knock.api.messages.unarchiveMessage` | `destructive` | Unarchive message. |
| `messages.unarchiveMessageBatch` | `knock.api.messages.unarchiveMessageBatch` | `destructive` | Unarchive message. |
| `objects.addSubscriptionsForObject` | `knock.api.objects.addSubscriptionsForObject` | `destructive` | Add subscriptions. |
| `objects.bulkAddSubscriptions` | `knock.api.objects.bulkAddSubscriptions` | `destructive` | Bulk add subscriptions. |
| `objects.bulkDeleteObjects` | `knock.api.objects.bulkDeleteObjects` | `destructive` | Bulk delete objects. |
| `objects.bulkDeleteSubscriptions` | `knock.api.objects.bulkDeleteSubscriptions` | `destructive` | Bulk delete subscriptions. |
| `objects.bulkSetObjects` | `knock.api.objects.bulkSetObjects` | `destructive` | Bulk set objects. |
| `objects.deleteObject` | `knock.api.objects.deleteObject` | `destructive` | Delete an object. |
| `objects.deleteObjectPreferenceSet` | `knock.api.objects.deleteObjectPreferenceSet` | `destructive` | Delete object preference set. |
| `objects.deleteSubscriptionsForObject` | `knock.api.objects.deleteSubscriptionsForObject` | `destructive` | Delete subscriptions. |
| `objects.getObject` | `knock.api.objects.getObject` | `read` | Get an object. |
| `objects.getObjectPreferenceSet` | `knock.api.objects.getObjectPreferenceSet` | `read` | Get object preference set. |
| `objects.listMessagesForObject` | `knock.api.objects.listMessagesForObject` | `read` | List messages. |
| `objects.listObjectPreferenceSets` | `knock.api.objects.listObjectPreferenceSets` | `read` | List preference sets. |
| `objects.listObjects` | `knock.api.objects.listObjects` | `read` | List objects in a collection. |
| `objects.listObjectSchedules` | `knock.api.objects.listObjectSchedules` | `read` | List object schedules. |
| `objects.listSubscriptionsForObject` | `knock.api.objects.listSubscriptionsForObject` | `read` | List subscriptions. |
| `objects.setObject` | `knock.api.objects.setObject` | `write` | Set an object. |
| `objects.updateObjectPreferenceSet` | `knock.api.objects.updateObjectPreferenceSet` | `destructive` | Update a preference set. |
| `schedules.bulkCreateSchedules` | `knock.api.schedules.bulkCreateSchedules` | `destructive` | Create schedules in bulk. |
| `schedules.createSchedules` | `knock.api.schedules.createSchedules` | `destructive` | Create schedules. |
| `schedules.deleteSchedules` | `knock.api.schedules.deleteSchedules` | `destructive` | Delete schedules. |
| `schedules.listSchedules` | `knock.api.schedules.listSchedules` | `read` | List schedules. |
| `schedules.updateSchedules` | `knock.api.schedules.updateSchedules` | `destructive` | Update schedules. |
| `tenants.bulkDeleteTenants` | `knock.api.tenants.bulkDeleteTenants` | `destructive` | Bulk delete tenants. |
| `tenants.bulkSetTenants` | `knock.api.tenants.bulkSetTenants` | `destructive` | Bulk set tenants. |
| `tenants.deleteTenant` | `knock.api.tenants.deleteTenant` | `destructive` | Delete a tenant. |
| `tenants.getTenant` | `knock.api.tenants.getTenant` | `read` | Get a tenant. |
| `tenants.listTenants` | `knock.api.tenants.listTenants` | `read` | List tenants. |
| `tenants.setTenant` | `knock.api.tenants.setTenant` | `write` | Set a tenant. |
| `users.bulkDeleteUsers` | `knock.api.users.bulkDeleteUsers` | `destructive` | Bulk delete users. |
| `users.bulkIdentifyUsers` | `knock.api.users.bulkIdentifyUsers` | `destructive` | Bulk identify users. |
| `users.bulkSetUserPreferences` | `knock.api.users.bulkSetUserPreferences` | `destructive` | Bulk set preferences. |
| `users.deleteUser` | `knock.api.users.deleteUser` | `destructive` | Delete user. |
| `users.deleteUserPreferenceSet` | `knock.api.users.deleteUserPreferenceSet` | `destructive` | Delete user preference set. |
| `users.getPreferenceCenterConfig` | `knock.api.users.getPreferenceCenterConfig` | `read` | Get preference center config. |
| `users.getUser` | `knock.api.users.getUser` | `read` | Get user. |
| `users.getUserInAppFeedSettings` | `knock.api.users.getUserInAppFeedSettings` | `read` | Get feed settings. |
| `users.getUserPreferenceSet` | `knock.api.users.getUserPreferenceSet` | `read` | Get user preference set. |
| `users.identifyUser` | `knock.api.users.identifyUser` | `write` | Identify user. |
| `users.listMessagesForUser` | `knock.api.users.listMessagesForUser` | `read` | List user messages. |
| `users.listSubscriptionsForUser` | `knock.api.users.listSubscriptionsForUser` | `read` | List user subscriptions. |
| `users.listUserGuides` | `knock.api.users.listUserGuides` | `read` | List guides. |
| `users.listUserInAppFeedItems` | `knock.api.users.listUserInAppFeedItems` | `read` | List feed items. |
| `users.listUserPreferenceSets` | `knock.api.users.listUserPreferenceSets` | `read` | List user preference sets. |
| `users.listUsers` | `knock.api.users.listUsers` | `read` | List users. |
| `users.listUserSchedules` | `knock.api.users.listUserSchedules` | `read` | List user schedules. |
| `users.markUserGuideAsArchived` | `knock.api.users.markUserGuideAsArchived` | `destructive` | Mark guide as archived. |
| `users.markUserGuideAsArchivedBatch` | `knock.api.users.markUserGuideAsArchivedBatch` | `destructive` | Mark guide as archived. |
| `users.markUserGuideAsInteracted` | `knock.api.users.markUserGuideAsInteracted` | `destructive` | Mark guide as interacted. |
| `users.markUserGuideAsInteractedBatch` | `knock.api.users.markUserGuideAsInteractedBatch` | `destructive` | Mark guide as interacted. |
| `users.markUserGuideAsSeen` | `knock.api.users.markUserGuideAsSeen` | `destructive` | Mark guide as seen. |
| `users.markUserGuideAsSeenBatch` | `knock.api.users.markUserGuideAsSeenBatch` | `destructive` | Mark guide as seen. |
| `users.markUserGuideAsUnarchived` | `knock.api.users.markUserGuideAsUnarchived` | `destructive` | Mark guide as unarchived. |
| `users.mergeUser` | `knock.api.users.mergeUser` | `destructive` | Merge users. |
| `users.resetUserGuideEngagement` | `knock.api.users.resetUserGuideEngagement` | `destructive` | Reset guide engagement. |
| `users.updateUserPreferenceSet` | `knock.api.users.updateUserPreferenceSet` | `destructive` | Update user preference set. |
| `workflowRecipientRuns.getWorkflowRecipientRun` | `knock.api.workflowRecipientRuns.getWorkflowRecipientRun` | `read` | Get a workflow recipient run. |
| `workflowRecipientRuns.listWorkflowRecipientRuns` | `knock.api.workflowRecipientRuns.listWorkflowRecipientRuns` | `read` | List workflow recipient runs. |
| `workflows.cancelWorkflowBatch` | `knock.api.workflows.cancelWorkflowBatch` | `destructive` | Cancel workflow. |
| `workflows.triggerWorkflow` | `knock.api.workflows.triggerWorkflow` | `destructive` | Trigger workflow. |

## Auth

Copy the secret API key for the intended environment from the Knock dashboard.

## Webhooks

Handles 56 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/knock

## License

Apache-2.0
