# @corsair-dev/salesmsg

Manage Salesmsg contacts, conversations, inboxes, text messages, broadcasts and analytics.

## Install

```bash
pnpm add @corsair-dev/salesmsg
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.getAnalyticsCalling` | `salesmsg.api.analytics.getAnalyticsCalling` | `read` | REQUIRED SCOPES ['analytics:read'] Retrieve statistics and charts for inbound and outbound calls within the specified time range. |
| `analytics.queryAnalyticsCreditsUsageDetails` | `salesmsg.api.analytics.queryAnalyticsCreditsUsageDetails` | `read` | REQUIRED SCOPES ['analytics:read']. |
| `attachments.createByAttachment` | `salesmsg.api.attachments.createByAttachment` | `destructive` | REQUIRED SCOPES ['attachments:write'] Update an attachment. |
| `attachments.createConvert` | `salesmsg.api.attachments.createConvert` | `destructive` | REQUIRED SCOPES ['attachments:write'] Convert attachment file. |
| `attachments.createDownload` | `salesmsg.api.attachments.createDownload` | `destructive` | REQUIRED SCOPES ['attachments:write'] Download selected attachments. |
| `attachments.createDownloadLink` | `salesmsg.api.attachments.createDownloadLink` | `destructive` | REQUIRED SCOPES ['attachments:write'] Download selected attachments by link. |
| `attachments.createUpload` | `salesmsg.api.attachments.createUpload` | `destructive` | REQUIRED SCOPES ['attachments:write'] Upload attachment. |
| `attachments.deleteAttachments` | `salesmsg.api.attachments.deleteAttachments` | `destructive` | REQUIRED SCOPES ['attachments:write'] Delete selected attachments. |
| `attachments.getPreview` | `salesmsg.api.attachments.getPreview` | `read` | REQUIRED SCOPES ['attachments:read'] Get preview file. |
| `attachments.getRecently` | `salesmsg.api.attachments.getRecently` | `read` | REQUIRED SCOPES ['attachments:read'] Get Recently attachments. |
| `attachments.getUploadInfo` | `salesmsg.api.attachments.getUploadInfo` | `read` | REQUIRED SCOPES ['attachments:read'] Get attachments size-limits. |
| `attachments.listList` | `salesmsg.api.attachments.listList` | `read` | REQUIRED SCOPES ['attachments:read'] Get all attachments with pagination and filtering options. |
| `attachments.searchSearch` | `salesmsg.api.attachments.searchSearch` | `read` | REQUIRED SCOPES ['attachments:read'] Search attachments. |
| `billing.getAutoRecharge` | `salesmsg.api.billing.getAutoRecharge` | `read` | REQUIRED SCOPES ['billing:read'] Get auto recharge configuration for the authenticated user. |
| `broadcasts.createBroadcasts` | `salesmsg.api.broadcasts.createBroadcasts` | `destructive` | REQUIRED SCOPES ['broadcasts:write'] Create broadcast. |
| `broadcasts.createFields` | `salesmsg.api.broadcasts.createFields` | `destructive` | REQUIRED SCOPES ['broadcasts:write'] Update broadcast fields settings. |
| `broadcasts.createTest` | `salesmsg.api.broadcasts.createTest` | `destructive` | REQUIRED SCOPES ['broadcasts:write'] Broadcast test. |
| `broadcasts.deleteById` | `salesmsg.api.broadcasts.deleteById` | `destructive` | REQUIRED SCOPES ['broadcasts:write'] Delete broadcast. |
| `broadcasts.getById` | `salesmsg.api.broadcasts.getById` | `read` | REQUIRED SCOPES ['broadcasts:read'] Get broadcast. |
| `broadcasts.getContactsByBroadcast` | `salesmsg.api.broadcasts.getContactsByBroadcast` | `read` | REQUIRED SCOPES ['broadcasts:read'] Get contacts broadcasts. |
| `broadcasts.getContactsByBroadcastExport` | `salesmsg.api.broadcasts.getContactsByBroadcastExport` | `read` | REQUIRED SCOPES ['broadcasts:read'] Export broadcast contacts. |
| `broadcasts.getFailedByBroadcastId` | `salesmsg.api.broadcasts.getFailedByBroadcastId` | `read` | REQUIRED SCOPES ['broadcasts:read'] Get failed broadcasts. |
| `broadcasts.getSchedule` | `salesmsg.api.broadcasts.getSchedule` | `read` | REQUIRED SCOPES ['broadcasts:read'] Get broadcast by start and finish date. |
| `broadcasts.listBroadcasts` | `salesmsg.api.broadcasts.listBroadcasts` | `read` | REQUIRED SCOPES ['broadcasts:read'] Get all broadcasts. |
| `broadcasts.queryAll` | `salesmsg.api.broadcasts.queryAll` | `read` | REQUIRED SCOPES ['broadcasts:write'] Get all broadcasts. |
| `broadcasts.queryCountEstimatedCredits` | `salesmsg.api.broadcasts.queryCountEstimatedCredits` | `read` | REQUIRED SCOPES ['broadcasts:write']. |
| `broadcasts.updateByBroadcastByStatus` | `salesmsg.api.broadcasts.updateByBroadcastByStatus` | `destructive` | REQUIRED SCOPES ['broadcasts:write'] Change status of a broadcast. |
| `broadcasts.updateByBroadcastId` | `salesmsg.api.broadcasts.updateByBroadcastId` | `destructive` | REQUIRED SCOPES ['broadcasts:write'] Update broadcast. |
| `broadcastsRecurring.deleteRecurringByTemplateBroadcastDelete` | `salesmsg.api.broadcastsRecurring.deleteRecurringByTemplateBroadcastDelete` | `destructive` | REQUIRED SCOPES ['broadcasts-recurring:write'] Delete recurring template. |
| `broadcastsRecurring.updateRecurringByBroadcastStopAllFuture` | `salesmsg.api.broadcastsRecurring.updateRecurringByBroadcastStopAllFuture` | `destructive` | REQUIRED SCOPES ['broadcasts-recurring:write'] Stop all future recurring broadcasts. |
| `broadcastsRecurring.updateRecurringByTemplateBroadcastActive` | `salesmsg.api.broadcastsRecurring.updateRecurringByTemplateBroadcastActive` | `destructive` | REQUIRED SCOPES ['broadcasts-recurring:write'] Activate recurring template. |
| `broadcastsRecurring.updateRecurringByTemplateBroadcastFinish` | `salesmsg.api.broadcastsRecurring.updateRecurringByTemplateBroadcastFinish` | `destructive` | REQUIRED SCOPES ['broadcasts-recurring:write'] Finish recurring template. |
| `broadcastsRecurring.updateRecurringByTemplateBroadcastInactive` | `salesmsg.api.broadcastsRecurring.updateRecurringByTemplateBroadcastInactive` | `destructive` | REQUIRED SCOPES ['broadcasts-recurring:write'] Inactivate recurring template. |
| `broadcastsRecurring.updateRecurringByTemplateBroadcastRename` | `salesmsg.api.broadcastsRecurring.updateRecurringByTemplateBroadcastRename` | `destructive` | REQUIRED SCOPES ['broadcasts-recurring:write'] Rename recurring template. |
| `callHistory.getCallHistory` | `salesmsg.api.callHistory.getCallHistory` | `read` | REQUIRED SCOPES ['call-history:read'] Get call history list. |
| `callHistory.getStatistics` | `salesmsg.api.callHistory.getStatistics` | `read` | REQUIRED SCOPES ['call-history:read'] Get call history statistics. |
| `contactImport.createImportFinishByContactImport` | `salesmsg.api.contactImport.createImportFinishByContactImport` | `destructive` | REQUIRED SCOPES ['contact-imports:write'] Finish a contact import process. |
| `contactImport.createImportList` | `salesmsg.api.contactImport.createImportList` | `destructive` | REQUIRED SCOPES ['contact-imports:write'] Update contacts imports. |
| `contactImport.createImportRequestReviewByContactImport` | `salesmsg.api.contactImport.createImportRequestReviewByContactImport` | `destructive` | REQUIRED SCOPES ['contact-imports:write'] Request review for a contact import. |
| `contactImport.createImportStartByContactImport` | `salesmsg.api.contactImport.createImportStartByContactImport` | `destructive` | REQUIRED SCOPES ['contact-imports:write'] Start a contact import process. |
| `contactImport.createImportUpload` | `salesmsg.api.contactImport.createImportUpload` | `destructive` | REQUIRED SCOPES ['contact-imports:write'] Upload file with contacts. See example and file format here: https://help.salesmessage.com/en/articles/3192286-import-your-contacts. |
| `contactImport.deleteImportByContactImport` | `salesmsg.api.contactImport.deleteImportByContactImport` | `destructive` | REQUIRED SCOPES ['contact-imports:write'] Delete contacts import. |
| `contactImport.getImportProgressByContactImport` | `salesmsg.api.contactImport.getImportProgressByContactImport` | `read` | REQUIRED SCOPES ['contact-imports:read'] Get contact contacts import progress. |
| `contactImport.getImportStatus` | `salesmsg.api.contactImport.getImportStatus` | `read` | REQUIRED SCOPES ['contact-imports:read'] Get contacts import status. |
| `contactImport.listImport` | `salesmsg.api.contactImport.listImport` | `read` | REQUIRED SCOPES ['contact-imports:read'] Get list of contact imports. |
| `contacts.create` | `salesmsg.api.contacts.create` | `write` | REQUIRED SCOPES ['contacts:write'] This endpoint is used to create a new contact. The new contact will be assigned a unique id which can be used to look it up later. Additionally, you can configure integration with a 3rd party application to perform a one-time sync of new contacts from an external system into yours. For instance, you can easily integrate with HubSpot, ActiveCampaign, Pipedrive, etc. |
| `contacts.createBlockByContact` | `salesmsg.api.contacts.createBlockByContact` | `destructive` | REQUIRED SCOPES ['contacts:write'] The request blocks an existing contact with a given id from the contact list. |
| `contacts.createByContactLink` | `salesmsg.api.contacts.createByContactLink` | `destructive` | REQUIRED SCOPES ['contacts:write', 'integrations:write']. |
| `contacts.createByContactTags` | `salesmsg.api.contacts.createByContactTags` | `write` | REQUIRED SCOPES ['contacts:write'] This API request attaches a tag or multiple tags provided by tag ids to contacts with given ids. |
| `contacts.createFields` | `salesmsg.api.contacts.createFields` | `destructive` | REQUIRED SCOPES ['contacts:write'] Set the list of contact fields to display on Contacts page for current user. |
| `contacts.createMergeDuplicateResolve` | `salesmsg.api.contacts.createMergeDuplicateResolve` | `destructive` | REQUIRED SCOPES ['contacts:write']. |
| `contacts.createNoteByContactCreate` | `salesmsg.api.contacts.createNoteByContactCreate` | `write` | REQUIRED SCOPES ['contacts:write'] This request enables you to create a string containing a note for a contact indicated by the contact id. The note will be attached to the corresponding section. |
| `contacts.createOptInRequestByConversation` | `salesmsg.api.contacts.createOptInRequestByConversation` | `destructive` | REQUIRED SCOPES ['contacts:write'] This endpoint enables an opt-in request feature within your application in the settings. As soon as the feature becomes enabled by the user, this will require every contact to confirm their phone number in order to start a conversation with the user. This endpoint will make it possibe to make a similar request from the conversation window through the `Send confirmation` button. |
| `contacts.createTags` | `salesmsg.api.contacts.createTags` | `write` | REQUIRED SCOPES ['contacts:write'] Add tags to contact. |
| `contacts.createUnblockByContact` | `salesmsg.api.contacts.createUnblockByContact` | `destructive` | REQUIRED SCOPES ['contacts:write'] The request allows for unblocking a contact by the blocked contact id and adds it back to the contact list. |
| `contacts.delete` | `salesmsg.api.contacts.delete` | `destructive` | REQUIRED SCOPES ['contacts:write'] This endpoint deletes one or more existing contacts from a user’s contact block. If a contact with the same id interacts with the current user again, the contact will be added back into the user’s interface. |
| `contacts.deleteContacts` | `salesmsg.api.contacts.deleteContacts` | `destructive` | REQUIRED SCOPES ['contacts:write'] Delete contacts. |
| `contacts.deleteNoteByNote` | `salesmsg.api.contacts.deleteNoteByNote` | `destructive` | REQUIRED SCOPES ['contacts:write'] This request enables you to permanently remove an existing note indicated by the id of the note. |
| `contacts.deleteTagsRemove` | `salesmsg.api.contacts.deleteTagsRemove` | `destructive` | REQUIRED SCOPES ['contacts:write'] This endpoint allows for removing tag array in bulk. Tags with the given tag ids get erased from contacts with given ids. |
| `contacts.filter` | `salesmsg.api.contacts.filter` | `read` | REQUIRED SCOPES ['contacts:write']. |
| `contacts.get` | `salesmsg.api.contacts.get` | `read` | REQUIRED SCOPES ['contacts:read'] The Get contact by id endpoint returns all the information and all fields for a contact by its id for a given account. Additionally, the endpoint can be used to get the id of a contact. |
| `contacts.getByContactConversationHistoryMessages` | `salesmsg.api.contacts.getByContactConversationHistoryMessages` | `read` | REQUIRED SCOPES ['contacts:read']. |
| `contacts.getByContactConversations` | `salesmsg.api.contacts.getByContactConversations` | `read` | REQUIRED SCOPES ['contacts:read'] Get conversation by contact. |
| `contacts.getCustomFieldsByContact` | `salesmsg.api.contacts.getCustomFieldsByContact` | `read` | REQUIRED SCOPES ['contacts:read'] This request fetches properties of all the fields of a particular contact matching the required id, including custom fields. The endpoint offers the mechanism of creating and adding any custom field, such as city, to the system. Each contact has four fields by defaut: First name Last name Email Phone number. |
| `contacts.getExport` | `salesmsg.api.contacts.getExport` | `read` | REQUIRED SCOPES ['contacts:read'] Exports the account's contacts to a CSV file. Under 1000 contacts the file is built right away and url holds the download link. From 1000 contacts the export is queued: url is null and queued is true. In both cases the link is also emailed to the user. |
| `contacts.getFilters` | `salesmsg.api.contacts.getFilters` | `read` | REQUIRED SCOPES ['contacts:read'] This request returnes a list of filters that belong to the Contacts section by default and are used there for search. |
| `contacts.getFiltersOptInStatuses` | `salesmsg.api.contacts.getFiltersOptInStatuses` | `read` | REQUIRED SCOPES ['contacts:read'] Get Opt-In statuses for filter. |
| `contacts.getFiltersRegions` | `salesmsg.api.contacts.getFiltersRegions` | `read` | REQUIRED SCOPES ['contacts:read'] This request returnes a list of default states that are used for filtering and search in the Contacts section. |
| `contacts.getFiltersTimeZones` | `salesmsg.api.contacts.getFiltersTimeZones` | `read` | REQUIRED SCOPES ['contacts:read'] This request returnes a list of world time zones that are used for filtering and search in the Contacts section. |
| `contacts.getMergeAllCount` | `salesmsg.api.contacts.getMergeAllCount` | `read` | REQUIRED SCOPES ['contacts:read']. |
| `contacts.getMergeDuplicatePair` | `salesmsg.api.contacts.getMergeDuplicatePair` | `read` | REQUIRED SCOPES ['contacts:read']. |
| `contacts.getTagsByTag` | `salesmsg.api.contacts.getTagsByTag` | `read` | REQUIRED SCOPES ['contacts:read'] Get paginated contacts which have provided tag. |
| `contacts.list` | `salesmsg.api.contacts.list` | `read` | REQUIRED SCOPES ['contacts:write']. |
| `contacts.listMergeDuplicate` | `salesmsg.api.contacts.listMergeDuplicate` | `read` | REQUIRED SCOPES ['contacts:read']. |
| `contacts.listMergeUnlinked` | `salesmsg.api.contacts.listMergeUnlinked` | `read` | REQUIRED SCOPES ['contacts:read']. |
| `contacts.patchByContactFields` | `salesmsg.api.contacts.patchByContactFields` | `write` | REQUIRED SCOPES ['contacts:write']. |
| `contacts.patchNoteByNote` | `salesmsg.api.contacts.patchNoteByNote` | `destructive` | REQUIRED SCOPES ['contacts:write'] This request enables you to change the value of an existing note’s property with any text provided. The update is applied to the note with a given note id. |
| `contacts.queryBulkCheck` | `salesmsg.api.contacts.queryBulkCheck` | `read` | REQUIRED SCOPES ['contacts:write']. |
| `contacts.queryByIds` | `salesmsg.api.contacts.queryByIds` | `read` | REQUIRED SCOPES ['contacts:write']. |
| `contacts.queryFiltersCount` | `salesmsg.api.contacts.queryFiltersCount` | `read` | REQUIRED SCOPES ['contacts:write'] Fetches the exact count of contacts in a filtered contact package. |
| `contacts.queryFiltersSkippedCount` | `salesmsg.api.contacts.queryFiltersSkippedCount` | `read` | REQUIRED SCOPES ['contacts:write'] Fetches the exact count of contacts in a filtered contact package. |
| `contacts.queryLookupStatistics` | `salesmsg.api.contacts.queryLookupStatistics` | `read` | REQUIRED SCOPES ['contacts:write']. |
| `contacts.queryTagCount` | `salesmsg.api.contacts.queryTagCount` | `read` | REQUIRED SCOPES ['contacts:write']. |
| `contacts.queryValidateNumber` | `salesmsg.api.contacts.queryValidateNumber` | `read` | REQUIRED SCOPES ['contacts:write']. |
| `contacts.queryValidation` | `salesmsg.api.contacts.queryValidation` | `read` | REQUIRED SCOPES ['contacts:write']. |
| `contacts.searchSearch` | `salesmsg.api.contacts.searchSearch` | `read` | REQUIRED SCOPES ['contacts:read'] Use this request to retrieve the contacts matching a term to search for provided in the query parameters. In addition, you are allowed to specify the maximum number of messages that you want returned from this call. |
| `contacts.update` | `salesmsg.api.contacts.update` | `write` | REQUIRED SCOPES ['contacts:write'] This endpoint is used to update an existing contact within the system. It updates the properties specified in the request. In case you've been updating contact records in an external database, the endpoint will help sync those updates to your system. You can use the update contact endpoint to complete the sync and avoid making manual updates. |
| `contacts.updateAttributes` | `salesmsg.api.contacts.updateAttributes` | `destructive` | REQUIRED SCOPES ['contacts:write'] Through this API request, you are able to change the values set within the attributes of the contact. Attributes that can be changed include: photo URL, phone number, country, country calling code, national number, and typeted number. |
| `contacts.updateBulk` | `salesmsg.api.contacts.updateBulk` | `destructive` | REQUIRED SCOPES ['contacts:write'] Bulk to contact. |
| `contacts.updateByContactCustomFields` | `salesmsg.api.contacts.updateByContactCustomFields` | `destructive` | REQUIRED SCOPES ['contacts:write'] This request allows for updating properties of each custom field separately by contact id and a particular field’s key. As a result, the endpoint returns a contact’s fields already updated. So as we call all the custom fields again, we will see this custom field updated. *Note.* For Custom field of the date type, the format is `YYYY-MM-DD`. |
| `contacts.updateOptInByContact` | `salesmsg.api.contacts.updateOptInByContact` | `destructive` | REQUIRED SCOPES ['contacts:write'] An opt-in contact means a contact being enabled for reaching out. In case a contact is currently opt-out, i.e. disabled, this request makes this contact available for communication. As a result, the current user becomes allowed to send messages to the contact, which is also reflected with a note on the current user’s side bar. |
| `contacts.updateOptOut` | `salesmsg.api.contacts.updateOptOut` | `destructive` | REQUIRED SCOPES ['contacts:write'] Make contact opt-out. |
| `contacts.updateOptOutBulk` | `salesmsg.api.contacts.updateOptOutBulk` | `destructive` | REQUIRED SCOPES ['contacts:write'] Bulk opt-out to contact. |
| `contacts.updateOptOutByContact` | `salesmsg.api.contacts.updateOptOutByContact` | `destructive` | REQUIRED SCOPES ['contacts:write'] An opt-out contact means a contact being disabled for reaching out. In case a contact is currently opt-in, i.e. enabled, this request makes this contact unavailable for communication. As a result, the current user cannot send messages to the contact from the application, which is also reflected with the following note on the current user’s side bar: `This contact has been opted-out and will not receive messages from local and tall-free numbers.` At the same time, the contact themselves can write to the user. |
| `conversations.createByConversationReassign` | `salesmsg.api.conversations.createByConversationReassign` | `destructive` | REQUIRED SCOPES ['conversations:write'] Allows you to assign a conversation to a specific user who is the right person to provide a response. Blank `User ID` field sets a conversation to `Unassigned`. |
| `conversations.createByConversationSwitch` | `salesmsg.api.conversations.createByConversationSwitch` | `destructive` | REQUIRED SCOPES ['conversations:write'] Switch conversation. |
| `conversations.createFavorite` | `salesmsg.api.conversations.createFavorite` | `destructive` | REQUIRED SCOPES ['conversations:write']. |
| `conversations.deleteBatchClose` | `salesmsg.api.conversations.deleteBatchClose` | `destructive` | REQUIRED SCOPES ['conversations:write'] Close all failed conversations. |
| `conversations.get` | `salesmsg.api.conversations.get` | `read` | REQUIRED SCOPES ['conversations:read'] Returns detailed information about a particular existing conversation by a given conversation id. Information box includes: Information about contact Information about owner (conversation creator) The user the conversation is assigned to Latest message details, including content Conversation status Last seen date Conversation creation date Latest message date Team name. |
| `conversations.getByConversationExport` | `salesmsg.api.conversations.getByConversationExport` | `read` | REQUIRED SCOPES ['conversations:read']. |
| `conversations.getDowngradeStatistic` | `salesmsg.api.conversations.getDowngradeStatistic` | `read` | REQUIRED SCOPES ['conversations:read']. |
| `conversations.getFindByContacts` | `salesmsg.api.conversations.getFindByContacts` | `read` | REQUIRED SCOPES ['conversations:read']. |
| `conversations.list` | `salesmsg.api.conversations.list` | `read` | REQUIRED SCOPES ['conversations:read'] Retrieves the list of all the conversations of a specific contact id. List can be limited. Returned conversations can be initially ordered: By filter By time of the last event By query Excluding conversation by id Every conversation in the list returns with a specific contact id, owner, and recent message. |
| `conversations.listFiltersList` | `salesmsg.api.conversations.listFiltersList` | `read` | REQUIRED SCOPES ['conversations:read']. |
| `conversations.listOrdersList` | `salesmsg.api.conversations.listOrdersList` | `read` | REQUIRED SCOPES ['conversations:read']. |
| `conversations.patchByConversationMessagesMarkRead` | `salesmsg.api.conversations.patchByConversationMessagesMarkRead` | `destructive` | REQUIRED SCOPES ['conversations:write']. |
| `conversations.queryTeamsNumber` | `salesmsg.api.conversations.queryTeamsNumber` | `read` | REQUIRED SCOPES ['conversations:write'] Get By Contact Conversation Related Number. |
| `conversations.searchSearch` | `salesmsg.api.conversations.searchSearch` | `read` | REQUIRED SCOPES ['conversations:read'] Returns active conversations filtered by contacts and teams, with pagination. |
| `conversations.start` | `salesmsg.api.conversations.start` | `destructive` | REQUIRED SCOPES ['conversations:write'] Starts a conversation with a specific contact. When the first message is sent to or received from a contact, a new conversation is created automatically. In case a contact id is given, the endpoint returns a new conversation with them. In case team id is provided, the endpoint returns a new conversation in a shared inbox. |
| `conversations.updateBatchQueueClose` | `salesmsg.api.conversations.updateBatchQueueClose` | `destructive` | REQUIRED SCOPES ['conversations:write'] Close conversations for the given team/inbox. |
| `conversations.updateBatchQueueFavorite` | `salesmsg.api.conversations.updateBatchQueueFavorite` | `destructive` | REQUIRED SCOPES ['conversations:write'] make favorite conversations for the given team/inbox. |
| `conversations.updateBatchQueueNeedResponse` | `salesmsg.api.conversations.updateBatchQueueNeedResponse` | `destructive` | REQUIRED SCOPES ['conversations:write'] Bulk mark/unmark conversations as Needs Response. |
| `conversations.updateBatchQueueOpen` | `salesmsg.api.conversations.updateBatchQueueOpen` | `destructive` | REQUIRED SCOPES ['conversations:write'] make open conversations for the given team/inbox. |
| `conversations.updateBatchQueueRead` | `salesmsg.api.conversations.updateBatchQueueRead` | `destructive` | REQUIRED SCOPES ['conversations:write'] read conversations for the given team/inbox. |
| `conversations.updateBatchQueueReassign` | `salesmsg.api.conversations.updateBatchQueueReassign` | `destructive` | REQUIRED SCOPES ['conversations:write']. |
| `conversations.updateBatchQueueUnread` | `salesmsg.api.conversations.updateBatchQueueUnread` | `destructive` | REQUIRED SCOPES ['conversations:write'] make unread conversations for the given team/inbox. |
| `conversations.updateByConversation` | `salesmsg.api.conversations.updateByConversation` | `destructive` | REQUIRED SCOPES ['conversations:write'] Update conversation. |
| `conversations.updateByConversationClose` | `salesmsg.api.conversations.updateByConversationClose` | `destructive` | REQUIRED SCOPES ['conversations:write'] This endpoint closes the conversation for all the participants of the current Team. The conversation with all the messages will still be visible within the Closed Conversations tab. The `closed_at` field becomes set with current time. Together, this endpoint allows for reopening the conversation.Thus, it returns the closed conversation including the contact, owner, and recent message. |
| `conversations.updateByConversationNeedResponse` | `salesmsg.api.conversations.updateByConversationNeedResponse` | `destructive` | REQUIRED SCOPES ['conversations:write'] This endpoint changes the status of Needs Response in a given conversation. |
| `conversations.updateByConversationOpen` | `salesmsg.api.conversations.updateByConversationOpen` | `destructive` | REQUIRED SCOPES ['conversations:write']. |
| `conversations.updateByConversationRead` | `salesmsg.api.conversations.updateByConversationRead` | `destructive` | REQUIRED SCOPES [‘conversations:write’] This endpoint changes the status of incoming messages in a given conversation to read by the current user. If you’ve read a message, the endpoint sets the `last_read_at` field with current time and the message becomes grouped with all the other read messages. |
| `conversations.updateByConversationUnread` | `salesmsg.api.conversations.updateByConversationUnread` | `destructive` | REQUIRED SCOPES ['conversations:write'] If you read a message, but want to take some time before addressing it, the message can be marked as unread. This endpoint changes the status of messages in a given conversation to unread by the current user. Marking a message as unread displays the bold dot mark on the conversation in the conversation sidebar. The message becomes grouped with all the other unread messages as the last_read_at field is set as empty. |
| `conversions.createConversions` | `salesmsg.api.conversions.createConversions` | `destructive` | REQUIRED SCOPES ['conversions:write'] Create conversion. |
| `conversions.listConversions` | `salesmsg.api.conversions.listConversions` | `read` | REQUIRED SCOPES ['conversions:read'] Get list conversions. |
| `customFields.createField` | `salesmsg.api.customFields.createField` | `write` | REQUIRED SCOPES ['custom-fields:write'] In addition to the 4 fields available by default (First name, Last name, Phone Number, Email address), this API endpoint allows for creating and adding a new custom field to the ones that already exist. As a result, each user in the system can now narrow down the search among their contacts and individualize messages. To create a new custom field for your contacts, you have two things to select: Field Name which is a recognizable title for your custom property (i.e `Birthday`) and Field Type. The values that are allowed for Field Types include: Text URL Date Number As a result, inside the conversation window, on the user contact card, there’s new data available for view. You can choose whethe to show custom information on the user contact card or not. |
| `customFields.deleteFieldByCustomField` | `salesmsg.api.customFields.deleteFieldByCustomField` | `destructive` | REQUIRED SCOPES ['custom-fields:write'] Through this API endpoint, any custom field subresource can easily be removed from all the contacts to which it was applied. The request deletes a custom field by id with the corresponding values. Deleting a custom field will also delete all of the values across all contact cards that have been set for that custom field. |
| `customFields.getByCustomField` | `salesmsg.api.customFields.getByCustomField` | `read` | REQUIRED SCOPES ['custom-fields:read'] This API request retrieves information for a single specific custom field. Getting one specific custom field will require you to input unique id of the custom field. As a result, you view the name of the field and all its unique properties. |
| `customFields.getFields` | `salesmsg.api.customFields.getFields` | `read` | REQUIRED SCOPES ['custom-fields:read'] This API request returns the entire collection of custom fields that are available for use in a user`s account. The response will contain the names and values of all the custom fields. Choose the number of results per page that you wish to view. I addition, the endpoint allows for setting a search filter by field name. |
| `customFields.getTypes` | `salesmsg.api.customFields.getTypes` | `read` | REQUIRED SCOPES ['custom-fields:read'] Get available custom field types. |
| `customFields.updateFieldByCustomField` | `salesmsg.api.customFields.updateFieldByCustomField` | `write` | REQUIRED SCOPES ['custom-fields:write'] This API request allows for modifying data for a specific custom field by id specified in path. Properties that you can update are the name of a specific custom field and value type of a specific custom field (text, URL, date, number). Additionally, you can update the feature that shows or does not show specific custom fields in сonversations. |
| `followUp.createFollowup` | `salesmsg.api.followUp.createFollowup` | `write` | REQUIRED SCOPES ['follow-ups:write'] Update foolow up text. |
| `groups.createCreateIntegrationGroup` | `salesmsg.api.groups.createCreateIntegrationGroup` | `destructive` | REQUIRED SCOPES ['groups:write'] Creates a new integration group and attaches all users of the organization to it. |
| `groups.createGroups` | `salesmsg.api.groups.createGroups` | `destructive` | REQUIRED SCOPES ['groups:write'] Creates a new group with specified details and member associations. |
| `groups.deleteByGroupId` | `salesmsg.api.groups.deleteByGroupId` | `destructive` | REQUIRED SCOPES ['groups:write'] Delete a specific group. |
| `groups.deleteClientMappingByOrganization` | `salesmsg.api.groups.deleteClientMappingByOrganization` | `destructive` | REQUIRED SCOPES ['groups:write'] Remove client team mapping. |
| `groups.getImportIntegrationTeams` | `salesmsg.api.groups.getImportIntegrationTeams` | `destructive` | REQUIRED SCOPES ['groups:read'] Imports integration teams from HubSpot. |
| `groups.getIntegrationTeams` | `salesmsg.api.groups.getIntegrationTeams` | `read` | REQUIRED SCOPES ['groups:read'] Get groups integrations teams. |
| `groups.getRefreshIntegrationTeamContactsByGroup` | `salesmsg.api.groups.getRefreshIntegrationTeamContactsByGroup` | `destructive` | REQUIRED SCOPES ['groups:read'] Refresh integration team contacts. |
| `groups.listGroups` | `salesmsg.api.groups.listGroups` | `read` | REQUIRED SCOPES ['groups:read'] Retrieve a list of groups based on query parameters. |
| `groups.updateMapClientByOrganization` | `salesmsg.api.groups.updateMapClientByOrganization` | `destructive` | REQUIRED SCOPES ['groups:write'] Map client to teams. |
| `groups.updateUpdate` | `salesmsg.api.groups.updateUpdate` | `destructive` | REQUIRED SCOPES ['groups:write'] Update details of a specific group. |
| `keywords.createKeywords` | `salesmsg.api.keywords.createKeywords` | `write` | REQUIRED SCOPES ['keywords:write'] Create keyword. |
| `keywords.deleteByKeyword` | `salesmsg.api.keywords.deleteByKeyword` | `destructive` | REQUIRED SCOPES ['keywords:write'] Delete keyword. |
| `keywords.deleteKeywords` | `salesmsg.api.keywords.deleteKeywords` | `destructive` | REQUIRED SCOPES ['keywords:write'] Delete bulk keywords. |
| `keywords.getByKeyword` | `salesmsg.api.keywords.getByKeyword` | `read` | REQUIRED SCOPES ['keywords:read'] Get keyword by ID. |
| `keywords.getByKeywordContacts` | `salesmsg.api.keywords.getByKeywordContacts` | `read` | REQUIRED SCOPES ['keywords:read'] Get keyword contacts. |
| `keywords.getByKeywordStats` | `salesmsg.api.keywords.getByKeywordStats` | `read` | REQUIRED SCOPES ['keywords:read'] Get keyword stats. |
| `keywords.getMandated` | `salesmsg.api.keywords.getMandated` | `read` | REQUIRED SCOPES ['keywords:read'] Get mandated keywords. |
| `keywords.searchKeywords` | `salesmsg.api.keywords.searchKeywords` | `read` | REQUIRED SCOPES ['keywords:read'] Search keywords. |
| `keywords.updateByKeyword` | `salesmsg.api.keywords.updateByKeyword` | `write` | REQUIRED SCOPES ['keywords:write'] Update keyword. |
| `keywords.updateSubscribeToggleByKeywordByContact` | `salesmsg.api.keywords.updateSubscribeToggleByKeywordByContact` | `write` | REQUIRED SCOPES ['keywords:write'] Delete bulk keywords. |
| `keywords.updateToggleByKeyword` | `salesmsg.api.keywords.updateToggleByKeyword` | `write` | REQUIRED SCOPES ['keywords:write'] Toggle keyword. |
| `messages.createByMessageMediaRetry` | `salesmsg.api.messages.createByMessageMediaRetry` | `destructive` | REQUIRED SCOPES ['messages:write'] Retry to send media. |
| `messages.createByMessageMentionsByTaggingUserActivate` | `salesmsg.api.messages.createByMessageMentionsByTaggingUserActivate` | `destructive` | REQUIRED SCOPES ['messages:write'] Activate mentioned users. |
| `messages.createByMessageMentionsByTaggingUserCancel` | `salesmsg.api.messages.createByMessageMentionsByTaggingUserCancel` | `destructive` | REQUIRED SCOPES ['messages:write'] Mentioned user got it. |
| `messages.createByMessageMentionsByTaggingUserGotIt` | `salesmsg.api.messages.createByMessageMentionsByTaggingUserGotIt` | `destructive` | REQUIRED SCOPES ['messages:write'] Deactivate mentioned users. |
| `messages.createByMessageRetry` | `salesmsg.api.messages.createByMessageRetry` | `destructive` | REQUIRED SCOPES ['messages:write'] Retry to send the message. |
| `messages.createByMessageTranscriptManual` | `salesmsg.api.messages.createByMessageTranscriptManual` | `destructive` | REQUIRED SCOPES ['messages:write']. |
| `messages.createByMessageTranscriptRetry` | `salesmsg.api.messages.createByMessageTranscriptRetry` | `destructive` | REQUIRED SCOPES ['messages:write']. |
| `messages.createCheck` | `salesmsg.api.messages.createCheck` | `destructive` | REQUIRED SCOPES ['messages:read']. |
| `messages.createFilesUpload` | `salesmsg.api.messages.createFilesUpload` | `destructive` | REQUIRED SCOPES [‘messages:write’] This endpoint allows for uploading files by public API for the contact. The types of messages available for the contacts include texts, images, url links, files, vcards, .pdf and more. Additionally, there’s an ability to include up to five image files, attachments, hyperlinks to book appointments, send gifs, and emojis just like regular texting. Any uploaded file turners into a short hyperlink which leads to the original file to view the attachment. |
| `messages.createForward` | `salesmsg.api.messages.createForward` | `destructive` | REQUIRED SCOPES ['messages:write']. |
| `messages.createMessages` | `salesmsg.api.messages.createMessages` | `destructive` | REQUIRED SCOPES [‘messages:write’] Using the given endpoint, you can send async SMS message via API by phone number. As a result, instead of team’s id and conversation’s id, it is allowed to indicate the user’s phone number in order to send them a message. |
| `messages.createMessagesByConversation` | `salesmsg.api.messages.createMessagesByConversation` | `destructive` | REQUIRED SCOPES ['messages:write'] Send async SMS message via API. This API endpoint allows for sending an SMS by conversation that belongs to an authenticated account. Messages are sent on behalf of a user, may include attachments. Actual links included in text messages will be sent as clickable hyperlinks. |
| `messages.createShortUrls` | `salesmsg.api.messages.createShortUrls` | `destructive` | REQUIRED SCOPES ['messages:write'] Creates a new short link for one URL on the organization's short domain, to put into a message. Every call creates a new link, also for a URL shortened before. |
| `messages.deleteByMessage` | `salesmsg.api.messages.deleteByMessage` | `destructive` | REQUIRED SCOPES ['messages:write'] Delete scheduled message by id. |
| `messages.deleteDraft` | `salesmsg.api.messages.deleteDraft` | `destructive` | REQUIRED SCOPES ['messages:write']. |
| `messages.getByConversationScheduledCount` | `salesmsg.api.messages.getByConversationScheduledCount` | `read` | REQUIRED SCOPES ['messages:read'] Count Scheduled Message By Conversation. |
| `messages.getByMessageMediaDownload` | `salesmsg.api.messages.getByMessageMediaDownload` | `read` | REQUIRED SCOPES ['messages:read'] Download message media. |
| `messages.getByMessageTranscript` | `salesmsg.api.messages.getByMessageTranscript` | `read` | REQUIRED SCOPES ['messages:read']. |
| `messages.getContacts` | `salesmsg.api.messages.getContacts` | `read` | REQUIRED SCOPES ['messages:read'] Returns an array of messages found by Contact ID and Inbox ID. If multiple Contact IDs are provided, this endpoint will search for group conversations with these IDs. |
| `messages.getContactsByContactTeamsByTeam` | `salesmsg.api.messages.getContactsByContactTeamsByTeam` | `read` | REQUIRED SCOPES ['messages:read']. |
| `messages.getConversation` | `salesmsg.api.messages.getConversation` | `read` | REQUIRED SCOPES ['messages:read'] This API endpoint returns a paginated list of current user conversations including the latest messages. Will return most recent messages first. The request is used to fetch thread message information by `conversation_id`. |
| `messages.getDraftByConversationId` | `salesmsg.api.messages.getDraftByConversationId` | `read` | REQUIRED SCOPES ['messages:read']. |
| `messages.getLastOutbound` | `salesmsg.api.messages.getLastOutbound` | `read` | REQUIRED SCOPES ['messages:read']. |
| `messages.getScheduled` | `salesmsg.api.messages.getScheduled` | `read` | REQUIRED SCOPES ['messages:read'] Get scheduled message by id. |
| `messages.listByConversation` | `salesmsg.api.messages.listByConversation` | `read` | REQUIRED SCOPES ['messages:read']. |
| `messages.listDraft` | `salesmsg.api.messages.listDraft` | `read` | REQUIRED SCOPES ['messages:read']. |
| `messages.sendByConversation` | `salesmsg.api.messages.sendByConversation` | `destructive` | REQUIRED SCOPES ['messages:write'] Send SMS message via API. This API endpoint allows for sending an SMS by conversation that belongs to an authenticated account. Messages are sent on behalf of a user, may include attachments. Actual links included in text messages will be sent as clickable hyperlinks. |
| `messages.sendByNumber` | `salesmsg.api.messages.sendByNumber` | `destructive` | REQUIRED SCOPES [‘messages:write’] Using the given endpoint, you can send an SMS message via API by phone number. As a result, instead of team’s id and conversation’s id, it is allowed to indicate the user’s phone number in order to send them a message. |
| `messages.updateByMessage` | `salesmsg.api.messages.updateByMessage` | `destructive` | REQUIRED SCOPES ['messages:write']. |
| `numbers.createAssignInboxByTeam` | `salesmsg.api.numbers.createAssignInboxByTeam` | `destructive` | REQUIRED SCOPES ['numbers:write'] Assign numbers to the inbox. |
| `numbers.createByNumberAssignInboxByTeam` | `salesmsg.api.numbers.createByNumberAssignInboxByTeam` | `destructive` | REQUIRED SCOPES ['numbers:write'] Assign the number to the inbox. |
| `numbers.createByNumberCallForwarding` | `salesmsg.api.numbers.createByNumberCallForwarding` | `destructive` | REQUIRED SCOPES ['numbers:write'] Set call forwarding. |
| `numbers.createByNumberUnassignFromInbox` | `salesmsg.api.numbers.createByNumberUnassignFromInbox` | `destructive` | REQUIRED SCOPES ['numbers:write'] Unassign the number from the inbox. |
| `numbers.createNumbers` | `salesmsg.api.numbers.createNumbers` | `destructive` | REQUIRED SCOPES ['numbers:write'] Create number. |
| `numbers.createPft` | `salesmsg.api.numbers.createPft` | `destructive` | REQUIRED SCOPES ['numbers:write'] Save PFT number. |
| `numbers.createUnassignedCreate` | `salesmsg.api.numbers.createUnassignedCreate` | `destructive` | REQUIRED SCOPES ['numbers:write'] Create unassigned numbers. |
| `numbers.deleteByNumberRelease` | `salesmsg.api.numbers.deleteByNumberRelease` | `destructive` | REQUIRED SCOPES ['numbers:write'] Release the number. |
| `numbers.getLookup` | `salesmsg.api.numbers.getLookup` | `read` | REQUIRED SCOPES ['numbers:read'] Lookup a phone number using the lookup tool. |
| `numbers.getShortcodes` | `salesmsg.api.numbers.getShortcodes` | `read` | REQUIRED SCOPES ['numbers:read'] Get shortcodes. |
| `numbers.getVendors` | `salesmsg.api.numbers.getVendors` | `read` | REQUIRED SCOPES ['numbers:read'] Get numbers vendors. |
| `numbers.listVendorsIntegration` | `salesmsg.api.numbers.listVendorsIntegration` | `read` | REQUIRED SCOPES ['numbers:read'] List number vendors. |
| `numbers.querySearch` | `salesmsg.api.numbers.querySearch` | `read` | REQUIRED SCOPES ['numbers:write'] Search numbers. |
| `numbers.searchGetFromPool` | `salesmsg.api.numbers.searchGetFromPool` | `read` | REQUIRED SCOPES ['numbers:read'] Search for unused numbers in the number pool. |
| `numbersLandline.createLandlineCreate` | `salesmsg.api.numbersLandline.createLandlineCreate` | `destructive` | REQUIRED SCOPES ['numbers-landline:write'] Create landline number. |
| `numbersLandline.createLandlineDocumentCreate` | `salesmsg.api.numbersLandline.createLandlineDocumentCreate` | `destructive` | REQUIRED SCOPES ['numbers-landline:write'] Create landline document. |
| `numbersLandline.createLandlineInboxUpdate` | `salesmsg.api.numbersLandline.createLandlineInboxUpdate` | `destructive` | REQUIRED SCOPES ['numbers-landline:write'] Update inbox. |
| `numbersLandline.createLandlineTeamCreate` | `salesmsg.api.numbersLandline.createLandlineTeamCreate` | `destructive` | REQUIRED SCOPES ['numbers-landline:write'] Create inbox. |
| `numbersLandline.createLandlineVerifyRequest` | `salesmsg.api.numbersLandline.createLandlineVerifyRequest` | `destructive` | REQUIRED SCOPES ['numbers-landline:write'] Request landline verification. |
| `numbersLandline.deleteLandlineDelete` | `salesmsg.api.numbersLandline.deleteLandlineDelete` | `destructive` | REQUIRED SCOPES ['numbers-landline:write'] Delete landline. |
| `numbersLandline.getLandlineFetch` | `salesmsg.api.numbersLandline.getLandlineFetch` | `read` | REQUIRED SCOPES ['numbers-landline:read'] Get landline numbers. |
| `offHours.createBusinessHours` | `salesmsg.api.offHours.createBusinessHours` | `write` | REQUIRED SCOPES ['off-hours:write'] Update business hours. |
| `optInDataFiles.queryOptInDataOptInDataFilesValidate` | `salesmsg.api.optInDataFiles.queryOptInDataOptInDataFilesValidate` | `read` | REQUIRED SCOPES ['opt-in-data-files:write'] Validate Opt-In Data File. |
| `organizations.createAutoCloseDays` | `salesmsg.api.organizations.createAutoCloseDays` | `destructive` | REQUIRED SCOPES ['organizations:write'] Updates organization's auto close days. |
| `organizations.createAutoCloseSetting` | `salesmsg.api.organizations.createAutoCloseSetting` | `destructive` | REQUIRED SCOPES ['organizations:write'] Updates organization's auto close setting. |
| `organizations.createAutoCloseUnsubscribe` | `salesmsg.api.organizations.createAutoCloseUnsubscribe` | `destructive` | REQUIRED SCOPES ['organizations:write'] Updates organization's auto close unsubscribe setting. |
| `organizations.createCallSettingsByTitle` | `salesmsg.api.organizations.createCallSettingsByTitle` | `destructive` | REQUIRED SCOPES ['organizations:write'] Save call settings. |
| `organizations.createCallStatus` | `salesmsg.api.organizations.createCallStatus` | `destructive` | REQUIRED SCOPES ['organizations:write'] Updates organization's calling status. |
| `organizations.createConversationHistorySettings` | `salesmsg.api.organizations.createConversationHistorySettings` | `destructive` | REQUIRED SCOPES ['organizations:write'] Update conversation history settings for the organization. |
| `organizations.createMembersLogout` | `salesmsg.api.organizations.createMembersLogout` | `destructive` | REQUIRED SCOPES ['organizations:write'] Logout organization members. |
| `organizations.createPhoneCheckerDisable` | `salesmsg.api.organizations.createPhoneCheckerDisable` | `destructive` | REQUIRED SCOPES ['organizations:write'] Disable phone checker. |
| `organizations.createPhoneCheckerEnable` | `salesmsg.api.organizations.createPhoneCheckerEnable` | `destructive` | REQUIRED SCOPES ['organizations:write'] Enable phone checker. |
| `organizations.createProfile` | `salesmsg.api.organizations.createProfile` | `destructive` | REQUIRED SCOPES ['organizations:write'] Update organization profile. |
| `organizations.createSegmentsCreate` | `salesmsg.api.organizations.createSegmentsCreate` | `destructive` | REQUIRED SCOPES ['organizations:write'] Create filter. |
| `organizations.createSetFallbackInboxByTeam` | `salesmsg.api.organizations.createSetFallbackInboxByTeam` | `destructive` | REQUIRED SCOPES ['organizations:write'] Update organization's fallback inbox. |
| `organizations.createUpdateMessagingCanadaOnly` | `salesmsg.api.organizations.createUpdateMessagingCanadaOnly` | `destructive` | REQUIRED SCOPES ['organizations:write'] Update messaging Canada-only setting for the organization. |
| `organizations.deleteFallbackInbox` | `salesmsg.api.organizations.deleteFallbackInbox` | `destructive` | REQUIRED SCOPES ['organizations:write'] Delete fallback inbox. |
| `organizations.deleteMembersByMember` | `salesmsg.api.organizations.deleteMembersByMember` | `destructive` | REQUIRED SCOPES ['organizations:write'] Delete the member. |
| `organizations.deleteSegmentsByOrganizationFilterDelete` | `salesmsg.api.organizations.deleteSegmentsByOrganizationFilterDelete` | `destructive` | REQUIRED SCOPES ['organizations:write'] Delete the filter. |
| `organizations.getAnalytics` | `salesmsg.api.organizations.getAnalytics` | `read` | REQUIRED SCOPES ['organizations:read'] Get organization analytics. |
| `organizations.getCallSettings` | `salesmsg.api.organizations.getCallSettings` | `read` | REQUIRED SCOPES ['organizations:read'] Get call settings. |
| `organizations.getCurrent` | `salesmsg.api.organizations.getCurrent` | `read` | REQUIRED SCOPES ['organizations:read'] Get Current Organization. |
| `organizations.getMembers` | `salesmsg.api.organizations.getMembers` | `read` | REQUIRED SCOPES ['organizations:read'] Get members. |
| `organizations.getNumber` | `salesmsg.api.organizations.getNumber` | `read` | REQUIRED SCOPES ['organizations:read'] Get Number. |
| `organizations.getOrganizationAnalytics` | `salesmsg.api.organizations.getOrganizationAnalytics` | `read` | REQUIRED SCOPES ['organizations:read'] Get organization analytics. |
| `organizations.getSettings` | `salesmsg.api.organizations.getSettings` | `read` | REQUIRED SCOPES ['organizations:read'] Get organization's settings. |
| `organizations.getSubscription` | `salesmsg.api.organizations.getSubscription` | `read` | REQUIRED SCOPES ['organizations:read'] Get Subscription. |
| `organizations.listCallQueueParticipantsByTeam` | `salesmsg.api.organizations.listCallQueueParticipantsByTeam` | `read` | REQUIRED SCOPES ['organizations:read'] Get list of call queue participants. |
| `organizations.listCallQueueParticipantsByTeamAcrossTeams` | `salesmsg.api.organizations.listCallQueueParticipantsByTeamAcrossTeams` | `read` | REQUIRED SCOPES ['organizations:read'] Get list of call queue participants Lists participants across available teams. |
| `organizations.listMultiorganizationsList` | `salesmsg.api.organizations.listMultiorganizationsList` | `read` | REQUIRED SCOPES ['organizations:read'] Get list of organizations for a profile. |
| `organizations.patchSettings` | `salesmsg.api.organizations.patchSettings` | `destructive` | REQUIRED SCOPES ['organizations:write'] Update organization's settings. |
| `organizations.searchSegmentsSearch` | `salesmsg.api.organizations.searchSegmentsSearch` | `read` | REQUIRED SCOPES ['organizations:read'] Search segments. |
| `organizations.updateDoubleOptIn` | `salesmsg.api.organizations.updateDoubleOptIn` | `destructive` | REQUIRED SCOPES ['organizations:write'] Updates an organization's double opt in setting. |
| `organizations.updateMembersByMember` | `salesmsg.api.organizations.updateMembersByMember` | `destructive` | REQUIRED SCOPES ['organizations:write'] Update the member. |
| `organizations.updateSegmentsByOrganizationFilterUpdate` | `salesmsg.api.organizations.updateSegmentsByOrganizationFilterUpdate` | `destructive` | REQUIRED SCOPES ['organizations:write'] Update the filter. |
| `organizationsInvitations.createInvites` | `salesmsg.api.organizationsInvitations.createInvites` | `destructive` | REQUIRED SCOPES ['organizations-invitations:write'] Create organization's invite. |
| `organizationsInvitations.createInvitesByInvitation` | `salesmsg.api.organizationsInvitations.createInvitesByInvitation` | `destructive` | REQUIRED SCOPES ['organizations-invitations:write'] Update the invitation. |
| `organizationsInvitations.createInvitesByInvitationResend` | `salesmsg.api.organizationsInvitations.createInvitesByInvitationResend` | `destructive` | REQUIRED SCOPES ['organizations-invitations:write'] Resend the invitation. |
| `organizationsInvitations.deleteInvitesByInvitation` | `salesmsg.api.organizationsInvitations.deleteInvitesByInvitation` | `destructive` | REQUIRED SCOPES ['organizations-invitations:write'] Delete the invitation. |
| `organizationsInvitations.getInvites` | `salesmsg.api.organizationsInvitations.getInvites` | `read` | REQUIRED SCOPES ['organizations-invitations:read'] Get organization's invites. |
| `organizationsInvitations.getInvitesByInvitation` | `salesmsg.api.organizationsInvitations.getInvitesByInvitation` | `read` | REQUIRED SCOPES ['organizations-invitations:read'] Get details of a specific invitation. |
| `savedReplies.create` | `salesmsg.api.savedReplies.create` | `write` | REQUIRED SCOPES ['saved-replies:write'] You can use this API endpoint to create a saved reply. The properties that you need to put into your request include: Contact id with which the new saved reply should be mapped The content URL for media for the saved reply if needed. Set public key to either true or false (if the key is set to false, the saved reply is private and only visible to the user who created it. If the key is set to true, the saved reply will be visible to all users across the system) Title string for the saved reply. |
| `savedReplies.delete` | `salesmsg.api.savedReplies.delete` | `destructive` | REQUIRED SCOPES ['saved-replies:write'] You can use this API endpoint to delete a saved reply by its id. As a result, through the request, any identified saved reply with its corresponding properties will automatically be removed. |
| `savedReplies.get` | `salesmsg.api.savedReplies.get` | `read` | REQUIRED SCOPES ['saved-replies:read'] You can use this API endpoint to get a single saved reply by the saved reply id. As a result of this API request, a saved reply is obtained from the list of all available saved replies. |
| `savedReplies.list` | `salesmsg.api.savedReplies.list` | `read` | REQUIRED SCOPES ['saved-replies:read'] You can use this API endpoint to get the list of the available saved replies. The request returnes a JSON array of saved replies. In addition, it is allowed to: Specify the number of saved replies to fetch per page Specify the page number Set the limit of saved replies to be fetched per page (if the limit is not set, the default limit will be considered) Filter by title and text of saved replies. |
| `savedReplies.patchByCannedMessageFavorite` | `salesmsg.api.savedReplies.patchByCannedMessageFavorite` | `write` | REQUIRED SCOPES ['saved-replies:write'] You can use this API endpoint to toggle favorite for reply. |
| `savedReplies.searchSearch` | `salesmsg.api.savedReplies.searchSearch` | `read` | REQUIRED SCOPES ['saved-replies:read'] This API endpoint enables you to search for saved replies matching a query. The search is based on the сontact id. In order to easily find the saved reply you need, it is allowed to specify the number of results per page and filter saved replies by title. The request returns a list of saved replies containing a specific search term. |
| `savedReplies.update` | `salesmsg.api.savedReplies.update` | `write` | REQUIRED SCOPES ['saved-replies:write'] Through this API request you are allowed to update a saved reply. The endpoint updates the specified saved reply by setting the values of the properties. Properties that can be modified for saved replies include: Contact id with which the saved reply is mapped Content URLs for media Public key switcher (to choose whether to make the saved reply private or visible to all the users) Any parameters not provided will be left unchanged. |
| `tags.createContactByContactCreate` | `salesmsg.api.tags.createContactByContactCreate` | `write` | REQUIRED SCOPES ['tags:write'] Create tag for contact. |
| `tags.createTags` | `salesmsg.api.tags.createTags` | `write` | REQUIRED SCOPES ['tags:write'] Through this API endpoint, you can create and add a new tag label in the repository to the ones that already exist. As a result, each user in the system can now narrow down the search among their contacts and individualize messages. On creating, up to 15 characters are allowed for each tag label. |
| `tags.deleteByTag` | `salesmsg.api.tags.deleteByTag` | `destructive` | REQUIRED SCOPES ['tags:write'] This API endpoint deletes a tag of a repository. As a result, through this API endpoint, any identified tag will automatically be removed from all the contacts who had it applied to them. The request deletes a tag by id with the corresponding values. |
| `tags.deleteContactByContactByTag` | `salesmsg.api.tags.deleteContactByContactByTag` | `destructive` | REQUIRED SCOPES ['tags:write'] Remove tag from contact. |
| `tags.deleteTags` | `salesmsg.api.tags.deleteTags` | `destructive` | REQUIRED SCOPES ['tags:write'] Bulk delete tags. |
| `tags.getByTag` | `salesmsg.api.tags.getByTag` | `read` | REQUIRED SCOPES ['tags:read'] Get tag. |
| `tags.getTags` | `salesmsg.api.tags.getTags` | `read` | REQUIRED SCOPES ['tags:read'] This API endpoint returns all tags that are currently used within the system. Tags can be sorted by name, label, etc. Additionally, you are allowed to choose a sorting order and the number of results per page, up to 100. |
| `tags.listPaginated` | `salesmsg.api.tags.listPaginated` | `read` | REQUIRED SCOPES ['tags:read'] This API endpoint returns all tags that are currently used within the system. Tags can be sorted by name, label, etc. Additionally, you are allowed to choose a sorting order and the number of results per page, up to 100. |
| `tags.searchSearch` | `salesmsg.api.tags.searchSearch` | `read` | REQUIRED SCOPES ['tags:read'] Search tags. |
| `tags.updateByTag` | `salesmsg.api.tags.updateByTag` | `write` | REQUIRED SCOPES ['tags:write'] This API request allows for modifying data for a specific tag by tag id. You can update tag label with any text up to 15 characters. The endpoint updates a tag based on the data properties provided in the request body. |
| `tags.updateContactByContactByTag` | `salesmsg.api.tags.updateContactByContactByTag` | `write` | REQUIRED SCOPES ['tags:write'] Add tag for contact. |
| `teams.createByTeam` | `salesmsg.api.teams.createByTeam` | `destructive` | REQUIRED SCOPES ['teams:write'] Update team. |
| `teams.createByTeamAssigmentSettings` | `salesmsg.api.teams.createByTeamAssigmentSettings` | `destructive` | REQUIRED SCOPES ['teams:write'] Update assignment settings for a team. |
| `teams.createByTeamCallSettingsAudio` | `salesmsg.api.teams.createByTeamCallSettingsAudio` | `destructive` | REQUIRED SCOPES ['teams:write'] Create a new call setting audio. |
| `teams.createByTeamCallSettingsByTitle` | `salesmsg.api.teams.createByTeamCallSettingsByTitle` | `destructive` | REQUIRED SCOPES ['teams:write'] Save call settings. |
| `teams.createByTeamConversationHistorySettings` | `salesmsg.api.teams.createByTeamConversationHistorySettings` | `destructive` | REQUIRED SCOPES ['teams:write'] Update conversation history settings for a team. |
| `teams.createByTeamMakeDefault` | `salesmsg.api.teams.createByTeamMakeDefault` | `destructive` | REQUIRED SCOPES ['teams:write'] Make default for current user. |
| `teams.createByTeamMakeDefaultForByMember` | `salesmsg.api.teams.createByTeamMakeDefaultForByMember` | `destructive` | REQUIRED SCOPES ['teams:write'] Make default for member. |
| `teams.createByTeamMembers` | `salesmsg.api.teams.createByTeamMembers` | `destructive` | REQUIRED SCOPES ['teams:write'] This request adds a user object as a team member to a particular team by user id. Additionally, the API is used to define team member roles in the team. |
| `teams.createByTeamMute` | `salesmsg.api.teams.createByTeamMute` | `destructive` | REQUIRED SCOPES ['teams:write'] Mute or unmute a team for the authenticated user. |
| `teams.createByTeamNumbers` | `salesmsg.api.teams.createByTeamNumbers` | `destructive` | REQUIRED SCOPES ['teams:write'] Add a new number to a team. |
| `teams.createByTeamRoundRobinUsers` | `salesmsg.api.teams.createByTeamRoundRobinUsers` | `destructive` | REQUIRED SCOPES ['teams:write'] Update round robin users for a team. |
| `teams.createFavorite` | `salesmsg.api.teams.createFavorite` | `destructive` | REQUIRED SCOPES ['teams:write'] Mark or unmark an inbox as favorite. |
| `teams.createGroupsByTeamsGroupAddTeams` | `salesmsg.api.teams.createGroupsByTeamsGroupAddTeams` | `destructive` | REQUIRED SCOPES ['teams:write'] Add teams to team group. |
| `teams.createGroupsCreate` | `salesmsg.api.teams.createGroupsCreate` | `destructive` | REQUIRED SCOPES ['teams:write'] Create team group. |
| `teams.createGroupsMoveTeam` | `salesmsg.api.teams.createGroupsMoveTeam` | `destructive` | REQUIRED SCOPES ['teams:write'] Move team. |
| `teams.createSort` | `salesmsg.api.teams.createSort` | `destructive` | REQUIRED SCOPES ['teams:write'] Update user's team sort preferences. |
| `teams.createTeams` | `salesmsg.api.teams.createTeams` | `destructive` | REQUIRED SCOPES ['teams:write'] Create team. |
| `teams.createUnassigned` | `salesmsg.api.teams.createUnassigned` | `destructive` | REQUIRED SCOPES ['teams:write'] Create team (unassigned). |
| `teams.deleteByTeam` | `salesmsg.api.teams.deleteByTeam` | `destructive` | REQUIRED SCOPES ['teams:write'] Delete team. |
| `teams.deleteByTeamMembersByMember` | `salesmsg.api.teams.deleteByTeamMembersByMember` | `destructive` | REQUIRED SCOPES [‘teams:write’] This request removes information about a particular team member, specified by a member’s id, from the team, specified by team id. The result is – the user no more can see the team they were a part of. |
| `teams.deleteGroupsByTeamsGroup` | `salesmsg.api.teams.deleteGroupsByTeamsGroup` | `destructive` | REQUIRED SCOPES ['teams:write'] Delete team group. |
| `teams.deleteGroupsByTeamsGroupRemoveTeamByTeam` | `salesmsg.api.teams.deleteGroupsByTeamsGroupRemoveTeamByTeam` | `destructive` | REQUIRED SCOPES ['teams:write'] Remove team from team group. |
| `teams.getByTeam` | `salesmsg.api.teams.getByTeam` | `read` | REQUIRED SCOPES ['teams:read'] Get team. |
| `teams.getByTeamAssigmentSettings` | `salesmsg.api.teams.getByTeamAssigmentSettings` | `read` | REQUIRED SCOPES ['teams:read'] Get assignment settings for a team. |
| `teams.getByTeamAssigmentSettingsHubspotFields` | `salesmsg.api.teams.getByTeamAssigmentSettingsHubspotFields` | `read` | REQUIRED SCOPES ['teams:read'] Get HubSpot contact fields for assignment. |
| `teams.getByTeamCallSettings` | `salesmsg.api.teams.getByTeamCallSettings` | `read` | REQUIRED SCOPES ['teams:read'] Get call settings. |
| `teams.getByTeamDefaultAssignee` | `salesmsg.api.teams.getByTeamDefaultAssignee` | `read` | REQUIRED SCOPES ['teams:read'] Show default assignee. |
| `teams.getByTeamMembers` | `salesmsg.api.teams.getByTeamMembers` | `read` | REQUIRED SCOPES ['teams:read'] Returnes a list of all the members within a particular team. This API endpoint also allows for filtering team members before fetching by user's first name or last name. |
| `teams.getByTeamNumbers` | `salesmsg.api.teams.getByTeamNumbers` | `read` | REQUIRED SCOPES ['teams:read'] Get team numbers. |
| `teams.getByTeamQueueByCallSid` | `salesmsg.api.teams.getByTeamQueueByCallSid` | `read` | REQUIRED SCOPES ['teams:read'] Get a call queue participant and initiate a call. |
| `teams.getByTeamRoundRobinUsers` | `salesmsg.api.teams.getByTeamRoundRobinUsers` | `read` | REQUIRED SCOPES ['teams:read'] Get round robin users and status for a team. |
| `teams.getGroupsByTeamsGroup` | `salesmsg.api.teams.getGroupsByTeamsGroup` | `read` | REQUIRED SCOPES ['teams:read'] Get teams groups. |
| `teams.getGroupsList` | `salesmsg.api.teams.getGroupsList` | `read` | REQUIRED SCOPES ['teams:read'] Get team groups. |
| `teams.getGroupsPersonal` | `salesmsg.api.teams.getGroupsPersonal` | `read` | REQUIRED SCOPES ['teams:read'] Get personal team groups. |
| `teams.getPersonal` | `salesmsg.api.teams.getPersonal` | `read` | REQUIRED SCOPES ['teams:read'] Get personal teams (inboxes). |
| `teams.getSort` | `salesmsg.api.teams.getSort` | `read` | REQUIRED SCOPES ['teams:read'] Get user's team sort preferences. |
| `teams.getSorted` | `salesmsg.api.teams.getSorted` | `read` | REQUIRED SCOPES ['teams:read'] Get sorted teams (inboxes). |
| `teams.getTeams` | `salesmsg.api.teams.getTeams` | `read` | REQUIRED SCOPES ['teams:read'] Allows for obtaining information about teams. The API endpoint returns a list of all the teams with their properties and metadata, such as Team id, Organization, Owner, User names, Team initiation date, and the others. Find them below. |
| `teams.listAll` | `salesmsg.api.teams.listAll` | `read` | REQUIRED SCOPES ['teams:read'] Get all teams (inboxes). |
| `teams.searchByTeamMembersSearch` | `salesmsg.api.teams.searchByTeamMembersSearch` | `read` | REQUIRED SCOPES ['teams:read'] This API endpoint allows for searching team members (excluding current user) by First name Last name Their email Their number This request fetches and returns a specific list for members that match the specified query terms. |
| `teams.searchSearch` | `salesmsg.api.teams.searchSearch` | `read` | REQUIRED SCOPES ['teams:read'] Search teams. |
| `teams.updateByTeamCallSettings` | `salesmsg.api.teams.updateByTeamCallSettings` | `destructive` | REQUIRED SCOPES ['teams:write'] Toggle call-settings. |
| `teams.updateByTeamChangeOwner` | `salesmsg.api.teams.updateByTeamChangeOwner` | `destructive` | REQUIRED SCOPES ['teams:write'] Change owner. |
| `teams.updateByTeamColorCoding` | `salesmsg.api.teams.updateByTeamColorCoding` | `destructive` | REQUIRED SCOPES ['teams:write'] Toggle color-coding. |
| `teams.updateByTeamDefaultAssignee` | `salesmsg.api.teams.updateByTeamDefaultAssignee` | `destructive` | REQUIRED SCOPES ['teams:write'] Update default assignee. |
| `teams.updateByTeamGeoMatch` | `salesmsg.api.teams.updateByTeamGeoMatch` | `destructive` | REQUIRED SCOPES ['teams:write'] Toggle geo-match. |
| `teams.updateByTeamHubspot` | `salesmsg.api.teams.updateByTeamHubspot` | `destructive` | REQUIRED SCOPES ['teams:write'] Toggle hubspot. |
| `teams.updateByTeamRoundRobin` | `salesmsg.api.teams.updateByTeamRoundRobin` | `destructive` | REQUIRED SCOPES ['teams:write'] Toggle team round robin. |
| `teams.updateGroupsByTeamsGroup` | `salesmsg.api.teams.updateGroupsByTeamsGroup` | `destructive` | REQUIRED SCOPES ['teams:write'] Update team group. |
| `teams.updateUpdateEmailsToSms` | `salesmsg.api.teams.updateUpdateEmailsToSms` | `destructive` | REQUIRED SCOPES ['teams:write'] Update email to SMS settings for multiple teams. |
| `triggers.createTest` | `salesmsg.api.triggers.createTest` | `destructive` | REQUIRED SCOPES ['triggers:write'] Send Test Trigger. |
| `triggers.createTriggers` | `salesmsg.api.triggers.createTriggers` | `destructive` | REQUIRED SCOPES ['triggers:write'] Create trigger. |
| `triggers.deleteByTrigger` | `salesmsg.api.triggers.deleteByTrigger` | `destructive` | REQUIRED SCOPES ['triggers:write'] Delete trigger. |
| `triggers.deleteTriggers` | `salesmsg.api.triggers.deleteTriggers` | `destructive` | REQUIRED SCOPES ['triggers:write'] Bulk delete triggers. |
| `triggers.getByTrigger` | `salesmsg.api.triggers.getByTrigger` | `read` | REQUIRED SCOPES ['triggers:read'] Get trigger. |
| `triggers.getContactsByTrigger` | `salesmsg.api.triggers.getContactsByTrigger` | `read` | REQUIRED SCOPES ['triggers:read'] Get trigger contacts. |
| `triggers.getContactsByTriggerExport` | `salesmsg.api.triggers.getContactsByTriggerExport` | `read` | REQUIRED SCOPES ['triggers:read'] Export trigger contacts. |
| `triggers.listTriggers` | `salesmsg.api.triggers.listTriggers` | `read` | REQUIRED SCOPES ['triggers:read'] Get all triggers. |
| `triggers.searchSearch` | `salesmsg.api.triggers.searchSearch` | `read` | REQUIRED SCOPES ['triggers:read'] Search trigger. |
| `triggers.updateByTrigger` | `salesmsg.api.triggers.updateByTrigger` | `destructive` | REQUIRED SCOPES ['triggers:write'] Updatetrigger. |
| `triggers.updateToggleByTrigger` | `salesmsg.api.triggers.updateToggleByTrigger` | `destructive` | REQUIRED SCOPES ['triggers:write'] Toggle trigger. |
| `users.createAssignInboxRequest` | `salesmsg.api.users.createAssignInboxRequest` | `destructive` | REQUIRED SCOPES ['users:write'] Update user assign inbox request. |
| `users.createAwayStatus` | `salesmsg.api.users.createAwayStatus` | `destructive` | REQUIRED SCOPES ['users:write'] Update user's away status. |
| `users.createFeedback` | `salesmsg.api.users.createFeedback` | `destructive` | REQUIRED SCOPES ['users:write'] Submit user feedback. |
| `users.createMessageSignature` | `salesmsg.api.users.createMessageSignature` | `destructive` | REQUIRED SCOPES ['users:write'] Create or update a message signature. |
| `users.createProfile` | `salesmsg.api.users.createProfile` | `destructive` | REQUIRED SCOPES [‘users:write’] This API endpoint enables you to update the current user’s specific personal information in the system. Each contact (user) has 4 fields which can be updated by default: First name Last name Email Phone number These fields of a user’s profile document with JSON objects are replaced by data that’s included in the request. New keys and their values are added to the profile document. |
| `users.createToggleRecordAutomatically` | `salesmsg.api.users.createToggleRecordAutomatically` | `destructive` | REQUIRED SCOPES ['users:write'] Update users toggle record automatically. |
| `users.createUiSettingsSync` | `salesmsg.api.users.createUiSettingsSync` | `destructive` | REQUIRED SCOPES ['users:write'] Sync User's UI Settings: Create OR Update. |
| `users.getAccessRequests` | `salesmsg.api.users.getAccessRequests` | `read` | REQUIRED SCOPES ['users:read'] Get user access requests. |
| `users.getAssignInboxRequest` | `salesmsg.api.users.getAssignInboxRequest` | `read` | REQUIRED SCOPES ['users:read'] Get users assign inbox request. |
| `users.getBusinessHours` | `salesmsg.api.users.getBusinessHours` | `read` | REQUIRED SCOPES ['users:read'] Get business hours. |
| `users.getByUser` | `salesmsg.api.users.getByUser` | `read` | REQUIRED SCOPES ['users:read'] Get user by ID. |
| `users.getConfig` | `salesmsg.api.users.getConfig` | `read` | REQUIRED SCOPES ['users:read']. |
| `users.getIntegration` | `salesmsg.api.users.getIntegration` | `read` | REQUIRED SCOPES ['users:read'] Get integration. |
| `users.getMe` | `salesmsg.api.users.getMe` | `read` | REQUIRED SCOPES ['users:read'] Returns information about the user who is currently authenticated in the system and wants to view the data about their account. In the case of a client-side authenticated OAuth application, this will be the user who authorized the application. After sending the request, the current user can view thier: First name Last name Email Business hour Configs Number, etc. |
| `users.getMessageSignature` | `salesmsg.api.users.getMessageSignature` | `read` | REQUIRED SCOPES ['users:read'] Get user's message signature. |
| `users.getPermissions` | `salesmsg.api.users.getPermissions` | `read` | REQUIRED SCOPES ['users:read'] Get permissions. |
| `users.getProfile` | `salesmsg.api.users.getProfile` | `read` | REQUIRED SCOPES ['users:read'] Get profile details. |
| `users.getSettings` | `salesmsg.api.users.getSettings` | `read` | REQUIRED SCOPES ['users:read'] Get settings. |
| `users.getUiSettingsByType` | `salesmsg.api.users.getUiSettingsByType` | `read` | REQUIRED SCOPES ['users:read'] Get user's UI settings for the provided type. |
| `users.getUser` | `salesmsg.api.users.getUser` | `read` | REQUIRED SCOPES ['users:read'] Get current user. |
| `users.getUsers` | `salesmsg.api.users.getUsers` | `read` | REQUIRED SCOPES ['users:read'] Get users. |
| `users.listRoles` | `salesmsg.api.users.listRoles` | `read` | REQUIRED SCOPES ['users:read'] List roles with permissions for the user's organization. |
| `users.listUiSettings` | `salesmsg.api.users.listUiSettings` | `read` | REQUIRED SCOPES ['users:read'] Get list of user's UI settings. |
| `users.patchSettings` | `salesmsg.api.users.patchSettings` | `destructive` | REQUIRED SCOPES [‘users:write’] Each user in the system has personal feature settings related to choosing a convenient UI for the interaction within a conversation. This API endpoint allows for setting a flag for a specific feature setting, such as send a message by a click of the ‘Send’ button or the ‘Enter’ button on the keyboard. Through this API request, the user can save such personal settings and preferences. |
| `users.patchSettingsMultiple` | `salesmsg.api.users.patchSettingsMultiple` | `destructive` | REQUIRED SCOPES ['users:write'] Update multiple user settings. |
| `users.searchSearch` | `salesmsg.api.users.searchSearch` | `read` | REQUIRED SCOPES ['users:read'] Search members in current organization. |
| `users.updateTeam` | `salesmsg.api.users.updateTeam` | `destructive` | REQUIRED SCOPES ['users:write'] The API endpoint helps to update team id and choose another message inbox which will be used for the conversations by default. This becomes needed in case the user wants to switch between teams (inboxes) that they wish to receive messages and notifications from. If the users skip updating their team, messages will be sent and received within the currently active team. |
| `voice.createIvrGreetingByTeam` | `salesmsg.api.voice.createIvrGreetingByTeam` | `destructive` | REQUIRED SCOPES ['voice:write'] Create a new IVR greeting for a specific team. |
| `voice.createIvrSettingsByTeam` | `salesmsg.api.voice.createIvrSettingsByTeam` | `destructive` | REQUIRED SCOPES ['voice:write'] Update or create IVR (Interactive Voice Response) settings for a specific team. |
| `voice.createVoicemailDropsUpload` | `salesmsg.api.voice.createVoicemailDropsUpload` | `destructive` | REQUIRED SCOPES ['voice:write'] Upload voicemail drop file. |
| `voice.createVoicemailGreetingUploadByTeam` | `salesmsg.api.voice.createVoicemailGreetingUploadByTeam` | `destructive` | REQUIRED SCOPES ['voice:write'] Upload a voicemail greeting. |
| `voice.createVoicemailSettingsByTeam` | `salesmsg.api.voice.createVoicemailSettingsByTeam` | `destructive` | REQUIRED SCOPES ['voice:write'] Listen to voice recording. |
| `voice.deleteIvrGreetingByGreeting` | `salesmsg.api.voice.deleteIvrGreetingByGreeting` | `destructive` | REQUIRED SCOPES ['voice:write'] Delete an existing IVR greeting for a specific team. |
| `voice.deleteVoicemailDropsDeleteByVoicemailDrop` | `salesmsg.api.voice.deleteVoicemailDropsDeleteByVoicemailDrop` | `destructive` | REQUIRED SCOPES ['voice:write'] Delete voicemail drop audiofile. |
| `voice.deleteVoicemailGreetingDeleteByGreeting` | `salesmsg.api.voice.deleteVoicemailGreetingDeleteByGreeting` | `destructive` | REQUIRED SCOPES ['voice:write'] Delete a voicemail greeting. |
| `voice.getIvrGreetingSynthesize` | `salesmsg.api.voice.getIvrGreetingSynthesize` | `read` | REQUIRED SCOPES ['voice:read'] Synthesize a greeting message to speech. |
| `voice.getVoicemailGreetingSynthesize` | `salesmsg.api.voice.getVoicemailGreetingSynthesize` | `read` | REQUIRED SCOPES ['voice:read'] Synthesize a greeting message to speech. |
| `voice.listVoicemailDrops` | `salesmsg.api.voice.listVoicemailDrops` | `read` | REQUIRED SCOPES ['voice:read'] Get list of voicemail drop audiofiles. |
| `voice.updateIvrGreetingByGreeting` | `salesmsg.api.voice.updateIvrGreetingByGreeting` | `destructive` | REQUIRED SCOPES ['voice:write'] Update an existing IVR greeting for a specific team. |
| `voice.updateVoicemailDropsUpdateByVoicemailDrop` | `salesmsg.api.voice.updateVoicemailDropsUpdateByVoicemailDrop` | `destructive` | REQUIRED SCOPES ['voice:write'] Update voicemail drop name. |
| `voice.updateVoicemailGreetingUpdateByGreeting` | `salesmsg.api.voice.updateVoicemailGreetingUpdateByGreeting` | `destructive` | REQUIRED SCOPES ['voice:write'] Update voicemail greeting name. |
| `websiteChat.createChats` | `salesmsg.api.websiteChat.createChats` | `destructive` | REQUIRED SCOPES ['website-chat:write'] Create or update website chat. |
| `websiteChat.createStatus` | `salesmsg.api.websiteChat.createStatus` | `destructive` | REQUIRED SCOPES ['website-chat:write'] Update website chat status. |
| `websiteChat.getChats` | `salesmsg.api.websiteChat.getChats` | `read` | REQUIRED SCOPES ['website-chat:read'] Get website chat. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/salesmsg

## License

Apache-2.0
