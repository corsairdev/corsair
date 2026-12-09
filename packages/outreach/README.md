# @corsair-dev/outreach

Work with Outreach prospects, accounts, sequences, mailings, tasks, calls and opportunities (254 operations).

## Install

```bash
pnpm add @corsair-dev/outreach
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accountNotes.create` | `outreach.api.accountNotes.create` | `write` | Create a New Account Note. Notes related to accounts. |
| `accountNotes.delete` | `outreach.api.accountNotes.delete` | `destructive` | Delete an Existing Account Note by ID. Deleting cannot be undone. |
| `accountNotes.get` | `outreach.api.accountNotes.get` | `read` | Get an Account Note by ID. Notes related to accounts. |
| `accountNotes.list` | `outreach.api.accountNotes.list` | `read` | Get a Collection of Account Notes. Notes related to accounts. |
| `accountNotes.update` | `outreach.api.accountNotes.update` | `write` | Update an Account Note. Only the attributes and relationships sent change. |
| `accounts.create` | `outreach.api.accounts.create` | `write` | Create a New Account. A descriptor of a named company used to categorize prospects within an account-based sales approach. |
| `accounts.delete` | `outreach.api.accounts.delete` | `destructive` | Delete an Existing Account by ID. Deleting cannot be undone. |
| `accounts.get` | `outreach.api.accounts.get` | `read` | Get an Account by ID. A descriptor of a named company used to categorize prospects within an account-based sales approach. |
| `accounts.list` | `outreach.api.accounts.list` | `read` | Get a Collection of Accounts. A descriptor of a named company used to categorize prospects within an account-based sales approach. |
| `accounts.update` | `outreach.api.accounts.update` | `write` | Update an Account. Only the attributes and relationships sent change. |
| `auditLogs.list` | `outreach.api.auditLogs.list` | `read` | Get a Collection of Audit Logs. Audit log events are usually kept for 90 days. Each event names its `eventName` (e.g. `login`, `user_created`, `sequence_updated`); Outreach's API reference lists every event type. |
| `batches.addAccountAssignments` | `outreach.api.batches.addAccountAssignments` | `destructive` | Adds assignments to the accounts targeted by the query parameters (default: ALL) using the {userIds} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.addAccountTags` | `outreach.api.batches.addAccountTags` | `destructive` | Adds tags to the accounts targeted by the query parameters (default: ALL) using the {tags} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.addProspectAssignments` | `outreach.api.batches.addProspectAssignments` | `destructive` | Adds assignments to the prospects targeted by the query parameters (default: ALL) using the {userIds} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.addProspectsToSequence` | `outreach.api.batches.addProspectsToSequence` | `destructive` | Add Prospects To Sequence. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.addProspectTags` | `outreach.api.batches.addProspectTags` | `destructive` | Adds tags to the prospects targeted by the query parameters (default: ALL) using the {tags} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.assignAccountOwner` | `outreach.api.batches.assignAccountOwner` | `destructive` | assign an user with {ownerId} as owner to all the targeted accounts. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.assignProspectAccount` | `outreach.api.batches.assignProspectAccount` | `destructive` | Sets the account to the prospects targeted by the query parameters (default: ALL) using the {accountId} which specifies the account to add to the prospects. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.assignProspectOpportunity` | `outreach.api.batches.assignProspectOpportunity` | `destructive` | Sets the opportunity to the prospects targeted by the query parameters (default: ALL) using the {opportunityId} which specifies the account to add to the prospects. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.assignProspectOwner` | `outreach.api.batches.assignProspectOwner` | `destructive` | assign an user with {ownerId} as owner to all the targeted prospects. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.cancel` | `outreach.api.batches.cancel` | `write` | Action to call to cancel the batch. Cancels a bulk action and stops processing its items. |
| `batches.confirm` | `outreach.api.batches.confirm` | `destructive` | Action to call to confirm the batch. Starts a bulk action that is waiting for confirmation (state `confirming`); pass `actionParams.confirmedCount` (the batch's `confirmCount`) when `confirmedCountRequired` is true. |
| `batches.deleteAccounts` | `outreach.api.batches.deleteAccounts` | `destructive` | Deletes the accounts targeted by the query parameters (default: ALL). Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.deleteCustomObjects` | `outreach.api.batches.deleteCustomObjects` | `destructive` | Action to delete custom objects of type selected by the query parameter {objectName}. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.deleteProspects` | `outreach.api.batches.deleteProspects` | `destructive` | Deletes the prospects targeted by the query parameters (default: ALL). Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.finishProspectSequences` | `outreach.api.batches.finishProspectSequences` | `destructive` | For all prospects targeted by the query parameters (default: ALL), attempt to finish the associated prospect sequence. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.get` | `outreach.api.batches.get` | `read` | Get a Batch by ID. A group of records (Prospect, Account, etc.) in which the same particular action was performed. |
| `batches.list` | `outreach.api.batches.list` | `read` | Get a Collection of Batches. A group of records (Prospect, Account, etc.) in which the same particular action was performed. |
| `batches.modifyAccounts` | `outreach.api.batches.modifyAccounts` | `destructive` | Modifies the accounts targeted by the query parameters (default: ALL) using the {field: value, ...} pairs passed in request body. Alternative request body for a single field modification is also supported: ``` { "data": { "attributes": { "fieldName": "string", "fieldValue": "string", "ids": [0] } }, "type": "string" } ```. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.modifyCustomObjects` | `outreach.api.batches.modifyCustomObjects` | `destructive` | Action to modify custom objects of type selected by the query parameter {objectName}. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.modifyProspects` | `outreach.api.batches.modifyProspects` | `destructive` | Modifies the prospects targeted by the query parameters (default: ALL) using the {field: value, ...} pairs passed in request body Alternative request body for a single field modification is also supported: ``` { "data": { "attributes": { "fieldName": "string", "fieldValue": "string", "ids": [0] } }, "type": "string" } ```. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.pauseProspectSequences` | `outreach.api.batches.pauseProspectSequences` | `destructive` | For all prospects targeted by the query parameters (default: ALL), attempt to pause the associated prospect sequence. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.removeAccountAssignments` | `outreach.api.batches.removeAccountAssignments` | `destructive` | Removes assignments from the accounts targeted by the query parameters (default: ALL) using the {userIds} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.removeAccountTags` | `outreach.api.batches.removeAccountTags` | `destructive` | Removes tags from the accounts targeted by the query parameters (default: ALL) using the {tags} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.removeAllAccountAssignments` | `outreach.api.batches.removeAllAccountAssignments` | `destructive` | Removes all assignments from the accounts targeted by the query parameters (default: ALL). Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.removeAllProspectAssignments` | `outreach.api.batches.removeAllProspectAssignments` | `destructive` | Removes all assignments from the prospects targeted by the query parameters (default: ALL). Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.removeProspectAssignments` | `outreach.api.batches.removeProspectAssignments` | `destructive` | Removes assignments from the prospects targeted by the query parameters (default: ALL) using the {userIds} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batches.removeProspectTags` | `outreach.api.batches.removeProspectTags` | `destructive` | Removes tags from the prospects targeted by the query parameters (default: ALL) using the {tags} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true. |
| `batchItems.get` | `outreach.api.batchItems.get` | `read` | Get a Batch Item by ID. A record associated with a batch in which a particular action was performed. |
| `batchItems.list` | `outreach.api.batchItems.list` | `read` | Get a Collection of Batch Items. A record associated with a batch in which a particular action was performed. |
| `callDispositions.create` | `outreach.api.callDispositions.create` | `write` | Create a New Call Disposition. A ready-made collection of call dispositions that help categorize your call logs. |
| `callDispositions.delete` | `outreach.api.callDispositions.delete` | `destructive` | Delete an Existing Call Disposition by ID. Deleting cannot be undone. |
| `callDispositions.get` | `outreach.api.callDispositions.get` | `read` | Get a Call Disposition by ID. A ready-made collection of call dispositions that help categorize your call logs. |
| `callDispositions.list` | `outreach.api.callDispositions.list` | `read` | Get a Collection of Call Dispositions. A ready-made collection of call dispositions that help categorize your call logs. |
| `callDispositions.update` | `outreach.api.callDispositions.update` | `write` | Update a Call Disposition. Only the attributes and relationships sent change. |
| `callPurposes.create` | `outreach.api.callPurposes.create` | `write` | Create a New Call Purpose. A ready-made collection of call purposes that help categorize your call logs. |
| `callPurposes.delete` | `outreach.api.callPurposes.delete` | `destructive` | Delete an Existing Call Purpose by ID. Deleting cannot be undone. |
| `callPurposes.get` | `outreach.api.callPurposes.get` | `read` | Get a Call Purpose by ID. A ready-made collection of call purposes that help categorize your call logs. |
| `callPurposes.list` | `outreach.api.callPurposes.list` | `read` | Get a Collection of Call Purposes. A ready-made collection of call purposes that help categorize your call logs. |
| `callPurposes.update` | `outreach.api.callPurposes.update` | `write` | Update a Call Purpose. Only the attributes and relationships sent change. |
| `calls.create` | `outreach.api.calls.create` | `write` | Create a New Call. A log of an inbound or outbound call made with a prospect. |
| `calls.delete` | `outreach.api.calls.delete` | `destructive` | Delete an Existing Call by ID. Deleting cannot be undone. |
| `calls.get` | `outreach.api.calls.get` | `read` | Get a Call by ID. A log of an inbound or outbound call made with a prospect. |
| `calls.list` | `outreach.api.calls.list` | `read` | Get a Collection of Calls. A log of an inbound or outbound call made with a prospect. |
| `complianceRequests.create` | `outreach.api.complianceRequests.create` | `destructive` | This is a non-standard case please read [this section](/api/common-patterns/#create-compliance-requests). Deletes a person's personal data from Outreach (GDPR request); it cannot be undone. |
| `complianceRequests.get` | `outreach.api.complianceRequests.get` | `read` | Get a Compliance Request by ID. A regulatory request to delete or export an individual's PII. |
| `complianceRequests.list` | `outreach.api.complianceRequests.list` | `read` | Get a Collection of Compliance Requests. A regulatory request to delete or export an individual's PII. |
| `contentCategories.create` | `outreach.api.contentCategories.create` | `write` | Create a New Content Category. Content can be grouped into content categories to help discoverability. |
| `contentCategories.delete` | `outreach.api.contentCategories.delete` | `destructive` | Delete an Existing Content Category by ID. Deleting cannot be undone. |
| `contentCategories.get` | `outreach.api.contentCategories.get` | `read` | Get a Content Category by ID. Content can be grouped into content categories to help discoverability. |
| `contentCategories.list` | `outreach.api.contentCategories.list` | `read` | Get a Collection of Content Categories. Content can be grouped into content categories to help discoverability. |
| `contentCategories.update` | `outreach.api.contentCategories.update` | `write` | Update a Content Category. Only the attributes and relationships sent change. |
| `contentCategoryMemberships.create` | `outreach.api.contentCategoryMemberships.create` | `write` | Create a New Content Category Membership. A record that maps content (e.g. a sequence) to a content category. |
| `contentCategoryMemberships.delete` | `outreach.api.contentCategoryMemberships.delete` | `destructive` | Delete an Existing Content Category Membership by ID. Deleting cannot be undone. |
| `contentCategoryMemberships.get` | `outreach.api.contentCategoryMemberships.get` | `read` | Get a Content Category Membership by ID. A record that maps content (e.g. a sequence) to a content category. |
| `contentCategoryMemberships.list` | `outreach.api.contentCategoryMemberships.list` | `read` | Get a Collection of Content Category Memberships. A record that maps content (e.g. a sequence) to a content category. |
| `contentCategoryOwnerships.create` | `outreach.api.contentCategoryOwnerships.create` | `write` | Create a New Content Category Ownership. A record that maps content categories to owners. This allows categories to be linked to one or more teams. |
| `contentCategoryOwnerships.delete` | `outreach.api.contentCategoryOwnerships.delete` | `destructive` | Delete an Existing Content Category Ownership by ID. Deleting cannot be undone. |
| `contentCategoryOwnerships.list` | `outreach.api.contentCategoryOwnerships.list` | `read` | Get a Collection of Content Category Ownerships. A record that maps content categories to owners. This allows categories to be linked to one or more teams. |
| `duties.list` | `outreach.api.duties.list` | `read` | Get a Collection of Duties. An Outreach-suggested role or job duty played by a user in their organization. |
| `emailAddresses.create` | `outreach.api.emailAddresses.create` | `write` | Create a New Email Address. A prospect's email address. |
| `emailAddresses.delete` | `outreach.api.emailAddresses.delete` | `destructive` | Delete an Existing Email Address by ID. Deleting cannot be undone. |
| `emailAddresses.get` | `outreach.api.emailAddresses.get` | `read` | Get an Email Address by ID. A prospect's email address. |
| `emailAddresses.list` | `outreach.api.emailAddresses.list` | `read` | Get a Collection of Email Addresses. A prospect's email address. |
| `emailAddresses.update` | `outreach.api.emailAddresses.update` | `write` | Update an Email Address. Only the attributes and relationships sent change. |
| `events.get` | `outreach.api.events.get` | `read` | Get an Event by ID. Application events, capturing details around the initiator, recipient, etc. Each event names its `eventName` (e.g. `login`, `user_created`, `sequence_updated`); Outreach's API reference lists every event type. |
| `events.list` | `outreach.api.events.list` | `read` | Get a Collection of Events. Application events, capturing details around the initiator, recipient, etc. Each event names its `eventName` (e.g. `login`, `user_created`, `sequence_updated`); Outreach's API reference lists every event type. |
| `favorites.create` | `outreach.api.favorites.create` | `write` | Create a New Favorite. A record (Prospect, Account, Sequence, etc.) favorited by a particular user. |
| `favorites.delete` | `outreach.api.favorites.delete` | `destructive` | Delete an Existing Favorite by ID. Deleting cannot be undone. |
| `favorites.get` | `outreach.api.favorites.get` | `read` | Get a Favorite by ID. A record (Prospect, Account, Sequence, etc.) favorited by a particular user. |
| `favorites.list` | `outreach.api.favorites.list` | `read` | Get a Collection of Favorites. A record (Prospect, Account, Sequence, etc.) favorited by a particular user. |
| `imports.bulkUpsert` | `outreach.api.imports.bulkUpsert` | `destructive` | This is the action to sync multiple API v2 objects to Outreach tablesBulk upsert uses a record's `data.id` attribute to determine uniqueness.The provided dupe method will be applied during processing of records that already exist in Outreach. Imports and overwrites people's records in bulk. |
| `imports.generateUploadLink` | `outreach.api.imports.generateUploadLink` | `destructive` | ### Upload Action Generates a link, an URL at which the file should be uploaded, and a storage key, a reference for the upload. Returns a presigned S3 `uploadUrl` with `uploadHeaders` and the `storageKey` to pass to an import action after uploading the CSV there. Answers a presigned upload URL that works for anyone holding it until it expires. |
| `imports.get` | `outreach.api.imports.get` | `read` | Get an Import by ID. An operation that imports data into Outreach. |
| `imports.importAccounts` | `outreach.api.imports.importAccounts` | `destructive` | This is the action to import an uploaded file into account's table. Accounts have `customId` as a unique field. If you upload a file with unique fields that already exist in Outreach database, the dupe method will be applied. Imports and overwrites people's records in bulk. |
| `imports.importProspects` | `outreach.api.imports.importProspects` | `destructive` | This is the action to import an uploaded file into prospect's table Prospects have `externalId` as a unique field. If you upload a file with unique fields that already exist in Outreach database, the dupe method will be applied. Imports and overwrites people's records in bulk. |
| `imports.upsertCustomObjects` | `outreach.api.imports.upsertCustomObjects` | `destructive` | This is the action to upsert records of a custom object. Bulk upsert uses a record's `data.id` attribute to determine uniqueness. The provided dupe method will be applied during processing of records that already exist in Outreach. Imports and overwrites people's records in bulk. |
| `imports.validateUpload` | `outreach.api.imports.validateUpload` | `read` | ### Validate Upload Action Validates the uploaded file. |
| `kaiaRecordings.get` | `outreach.api.kaiaRecordings.get` | `read` | Get a Kaia Recording by ID. |
| `kaiaRecordings.list` | `outreach.api.kaiaRecordings.list` | `read` | Get a Collection of Kaia Recordings. |
| `kaiaVoiceImports.create` | `outreach.api.kaiaVoiceImports.create` | `destructive` | Create a New Kaia Voice Import. Import third party recording. Prerequisite is CreateCall API should be called before. The recording must be a 2-channel (stereo) WAV file — mono audio is not supported. See the `metadata` attribute for how to specify which channel is the seller vs. the buyer. Uploads a call recording (voice data) for Kaia to transcribe. |
| `mailAliases.get` | `outreach.api.mailAliases.get` | `read` | Get a Mail Alias by ID. Alternative email name for a mailbox. |
| `mailAliases.list` | `outreach.api.mailAliases.list` | `read` | Get a Collection of Mail Aliases. Alternative email name for a mailbox. |
| `mailboxes.create` | `outreach.api.mailboxes.create` | `destructive` | Create a New Mailbox. A representation of an email mailbox, used within the application for sending and syncing emails. Takes mailbox credentials (password, smtpPassword, sendgridApiKey). |
| `mailboxes.delete` | `outreach.api.mailboxes.delete` | `destructive` | Delete an Existing Mailbox by ID. Deleting cannot be undone. |
| `mailboxes.get` | `outreach.api.mailboxes.get` | `read` | Get a Mailbox by ID. A representation of an email mailbox, used within the application for sending and syncing emails. |
| `mailboxes.linkEwsMasterAccount` | `outreach.api.mailboxes.linkEwsMasterAccount` | `destructive` | Link mailbox with EWS master account. Links the mailbox to an Exchange master account (access to mail). |
| `mailboxes.list` | `outreach.api.mailboxes.list` | `read` | Get a Collection of Mailboxes. A representation of an email mailbox, used within the application for sending and syncing emails. |
| `mailboxes.testSend` | `outreach.api.mailboxes.testSend` | `destructive` | Test if sending emails works from this mailbox. Sends a test email from the mailbox. |
| `mailboxes.testSync` | `outreach.api.mailboxes.testSync` | `read` | Test if syncing emails works from this mailbox. |
| `mailboxes.unlinkEwsMasterAccount` | `outreach.api.mailboxes.unlinkEwsMasterAccount` | `destructive` | Unlink EWS master account from mailbox. Unlinks the mailbox from its Exchange master account (access to mail). |
| `mailboxes.update` | `outreach.api.mailboxes.update` | `destructive` | Update a Mailbox. Takes mailbox credentials (password, smtpPassword, sendgridApiKey). Only the attributes and relationships sent change. |
| `mailings.create` | `outreach.api.mailings.create` | `destructive` | Create a New Mailing. A representation of a platform-related email. Creating a mailing schedules (or sends) an email to the prospect. |
| `mailings.get` | `outreach.api.mailings.get` | `read` | Get a Mailing by ID. A representation of a platform-related email. |
| `mailings.list` | `outreach.api.mailings.list` | `read` | Get a Collection of Mailings. A representation of a platform-related email. |
| `opportunities.create` | `outreach.api.opportunities.create` | `write` | Create a New Opportunity. An opportunity for a sale or pending deal. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance. |
| `opportunities.delete` | `outreach.api.opportunities.delete` | `destructive` | Delete an Existing Opportunity by ID. Deleting cannot be undone. |
| `opportunities.get` | `outreach.api.opportunities.get` | `read` | Get an Opportunity by ID. An opportunity for a sale or pending deal. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance. |
| `opportunities.list` | `outreach.api.opportunities.list` | `read` | Get a Collection of Opportunities. An opportunity for a sale or pending deal. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance. |
| `opportunities.update` | `outreach.api.opportunities.update` | `write` | Update an Opportunity. Only the attributes and relationships sent change. |
| `opportunityProspectRoles.create` | `outreach.api.opportunityProspectRoles.create` | `write` | Create a New Opportunity Prospect Role. A prospect's role and association with an opportunity. |
| `opportunityProspectRoles.delete` | `outreach.api.opportunityProspectRoles.delete` | `destructive` | Delete an Existing Opportunity Prospect Role by ID. Deleting cannot be undone. |
| `opportunityProspectRoles.get` | `outreach.api.opportunityProspectRoles.get` | `read` | Get an Opportunity Prospect Role by ID. A prospect's role and association with an opportunity. |
| `opportunityProspectRoles.list` | `outreach.api.opportunityProspectRoles.list` | `read` | Get a Collection of Opportunity Prospect Roles. A prospect's role and association with an opportunity. |
| `opportunityProspectRoles.update` | `outreach.api.opportunityProspectRoles.update` | `write` | Update an Opportunity Prospect Role. Only the attributes and relationships sent change. |
| `opportunityStages.create` | `outreach.api.opportunityStages.create` | `write` | Create a New Opportunity Stage. The stage an opportunity is in. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance. |
| `opportunityStages.delete` | `outreach.api.opportunityStages.delete` | `destructive` | Delete an Existing Opportunity Stage by ID. Deleting cannot be undone. |
| `opportunityStages.get` | `outreach.api.opportunityStages.get` | `read` | Get an Opportunity Stage by ID. The stage an opportunity is in. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance. |
| `opportunityStages.list` | `outreach.api.opportunityStages.list` | `read` | Get a Collection of Opportunity Stages. The stage an opportunity is in. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance. |
| `opportunityStages.update` | `outreach.api.opportunityStages.update` | `write` | Update an Opportunity Stage. Only the attributes and relationships sent change. |
| `orgSettings.get` | `outreach.api.orgSettings.get` | `read` | Get an Org Setting by ID. The collection of settings for an Org. |
| `orgSettings.update` | `outreach.api.orgSettings.update` | `destructive` | Update an Org Setting. Changes the org-wide email exclusion lists. Only the attributes and relationships sent change. |
| `personas.create` | `outreach.api.personas.create` | `write` | Create a New Persona. A descriptor of a person, used for categorizing Prospects. |
| `personas.delete` | `outreach.api.personas.delete` | `destructive` | Delete an Existing Persona by ID. Deleting cannot be undone. |
| `personas.get` | `outreach.api.personas.get` | `read` | Get a Persona by ID. A descriptor of a person, used for categorizing Prospects. |
| `personas.list` | `outreach.api.personas.list` | `read` | Get a Collection of Personas. A descriptor of a person, used for categorizing Prospects. |
| `personas.update` | `outreach.api.personas.update` | `write` | Update a Persona. Only the attributes and relationships sent change. |
| `phoneNumbers.create` | `outreach.api.phoneNumbers.create` | `write` | Create a New Phone Number. A prospect's phone number. |
| `phoneNumbers.delete` | `outreach.api.phoneNumbers.delete` | `destructive` | Delete an Existing Phone Number by ID. Deleting cannot be undone. |
| `phoneNumbers.get` | `outreach.api.phoneNumbers.get` | `read` | Get a Phone Number by ID. A prospect's phone number. |
| `phoneNumbers.list` | `outreach.api.phoneNumbers.list` | `read` | Get a Collection of Phone Numbers. A prospect's phone number. |
| `phoneNumbers.update` | `outreach.api.phoneNumbers.update` | `write` | Update a Phone Number. Only the attributes and relationships sent change. |
| `products.create` | `outreach.api.products.create` | `write` | Create a New Product. Contains all the list of products and maintained by the admin. |
| `products.delete` | `outreach.api.products.delete` | `destructive` | Delete an Existing Product by ID. Deleting cannot be undone. |
| `products.get` | `outreach.api.products.get` | `read` | Get a Product by ID. Contains all the list of products and maintained by the admin. |
| `products.list` | `outreach.api.products.list` | `read` | Get a Collection of Products. Contains all the list of products and maintained by the admin. |
| `products.update` | `outreach.api.products.update` | `write` | Update a Product. Only the attributes and relationships sent change. |
| `profiles.create` | `outreach.api.profiles.create` | `destructive` | Create a New Profile. Controls what you can see and do within Outreach. |
| `profiles.delete` | `outreach.api.profiles.delete` | `destructive` | Delete an Existing Profile by ID. Deleting cannot be undone. |
| `profiles.get` | `outreach.api.profiles.get` | `read` | Get a Profile by ID. Controls what you can see and do within Outreach. |
| `profiles.list` | `outreach.api.profiles.list` | `read` | Get a Collection of Profiles. Controls what you can see and do within Outreach. |
| `profiles.update` | `outreach.api.profiles.update` | `destructive` | Update a Profile. Only the attributes and relationships sent change. |
| `prospectNotes.create` | `outreach.api.prospectNotes.create` | `write` | Create a New Prospect Note. Notes related to prospects. |
| `prospectNotes.delete` | `outreach.api.prospectNotes.delete` | `destructive` | Delete an Existing Prospect Note by ID. Deleting cannot be undone. |
| `prospectNotes.get` | `outreach.api.prospectNotes.get` | `read` | Get a Prospect Note by ID. Notes related to prospects. |
| `prospectNotes.list` | `outreach.api.prospectNotes.list` | `read` | Get a Collection of Prospect Notes. Notes related to prospects. |
| `prospectNotes.update` | `outreach.api.prospectNotes.update` | `write` | Update a Prospect Note. Only the attributes and relationships sent change. |
| `prospects.create` | `outreach.api.prospects.create` | `write` | Create a New Prospect. A descriptor of a person. |
| `prospects.delete` | `outreach.api.prospects.delete` | `destructive` | Delete an Existing Prospect by ID. Deleting cannot be undone. |
| `prospects.get` | `outreach.api.prospects.get` | `read` | Get a Prospect by ID. A descriptor of a person. |
| `prospects.list` | `outreach.api.prospects.list` | `read` | Get a Collection of Prospects. A descriptor of a person. |
| `prospects.update` | `outreach.api.prospects.update` | `write` | Update a Prospect. Only the attributes and relationships sent change. |
| `purchases.create` | `outreach.api.purchases.create` | `write` | Create a New Purchase. Contains all the list of products which are related to the accounts. |
| `purchases.delete` | `outreach.api.purchases.delete` | `destructive` | Delete an Existing Purchase by ID. Deleting cannot be undone. |
| `purchases.get` | `outreach.api.purchases.get` | `read` | Get a Purchase by ID. Contains all the list of products which are related to the accounts. |
| `purchases.list` | `outreach.api.purchases.list` | `read` | Get a Collection of Purchases. Contains all the list of products which are related to the accounts. |
| `purchases.update` | `outreach.api.purchases.update` | `write` | Update a Purchase. Only the attributes and relationships sent change. |
| `recipients.create` | `outreach.api.recipients.create` | `write` | Create a New Recipient. Record for a recipient for some communication, such as email. |
| `recipients.delete` | `outreach.api.recipients.delete` | `destructive` | Delete an Existing Recipient by ID. Deleting cannot be undone. |
| `recipients.get` | `outreach.api.recipients.get` | `read` | Get a Recipient by ID. Record for a recipient for some communication, such as email. |
| `recipients.list` | `outreach.api.recipients.list` | `read` | Get a Collection of Recipients. Record for a recipient for some communication, such as email. |
| `recipients.update` | `outreach.api.recipients.update` | `write` | Update a Recipient. Only the attributes and relationships sent change. |
| `roles.create` | `outreach.api.roles.create` | `destructive` | Create a New Role. Where you fall within your organization's structure. |
| `roles.delete` | `outreach.api.roles.delete` | `destructive` | Delete an Existing Role by ID. Deleting cannot be undone. |
| `roles.get` | `outreach.api.roles.get` | `read` | Get a Role by ID. Where you fall within your organization's structure. |
| `roles.list` | `outreach.api.roles.list` | `read` | Get a Collection of Roles. Where you fall within your organization's structure. |
| `roles.update` | `outreach.api.roles.update` | `destructive` | Update a Role. Only the attributes and relationships sent change. |
| `rulesets.create` | `outreach.api.rulesets.create` | `write` | Create a New Ruleset. A reusable set of behaviors to be applied to Sequences. |
| `rulesets.delete` | `outreach.api.rulesets.delete` | `destructive` | Delete an Existing Ruleset by ID. Deleting cannot be undone. |
| `rulesets.get` | `outreach.api.rulesets.get` | `read` | Get a Ruleset by ID. A reusable set of behaviors to be applied to Sequences. |
| `rulesets.list` | `outreach.api.rulesets.list` | `read` | Get a Collection of Rulesets. A reusable set of behaviors to be applied to Sequences. |
| `rulesets.update` | `outreach.api.rulesets.update` | `write` | Update a Ruleset. Only the attributes and relationships sent change. |
| `sequences.activate` | `outreach.api.sequences.activate` | `destructive` | Enables the sequence. Activating a sequence starts sending its steps to every prospect in it. |
| `sequences.create` | `outreach.api.sequences.create` | `write` | Create a New Sequence. Leverage emailing within Sequences to engage each individual persona more effectively, and queue up the right actions at the right time. |
| `sequences.deactivate` | `outreach.api.sequences.deactivate` | `write` | Disables the sequence. |
| `sequences.delete` | `outreach.api.sequences.delete` | `destructive` | Delete an Existing Sequence by ID. Deleting cannot be undone. |
| `sequences.get` | `outreach.api.sequences.get` | `read` | Get a Sequence by ID. Leverage emailing within Sequences to engage each individual persona more effectively, and queue up the right actions at the right time. |
| `sequences.list` | `outreach.api.sequences.list` | `read` | Get a Collection of Sequences. Leverage emailing within Sequences to engage each individual persona more effectively, and queue up the right actions at the right time. |
| `sequences.lock` | `outreach.api.sequences.lock` | `write` | Archives the sequence. |
| `sequences.unlock` | `outreach.api.sequences.unlock` | `write` | Unarchives the sequence. |
| `sequences.update` | `outreach.api.sequences.update` | `write` | Update a Sequence. Only the attributes and relationships sent change. |
| `sequenceStates.create` | `outreach.api.sequenceStates.create` | `destructive` | Create a New Sequence State. A descriptor of a currently sequenced prospect, which includes relationships to its sequence, prospect and user. Adding a prospect to a sequence starts its automated emails and tasks. |
| `sequenceStates.delete` | `outreach.api.sequenceStates.delete` | `destructive` | Delete an Existing Sequence State by ID. Deleting cannot be undone. |
| `sequenceStates.finish` | `outreach.api.sequenceStates.finish` | `write` | Finishes an active sequence state. |
| `sequenceStates.get` | `outreach.api.sequenceStates.get` | `read` | Get a Sequence State by ID. A descriptor of a currently sequenced prospect, which includes relationships to its sequence, prospect and user. |
| `sequenceStates.list` | `outreach.api.sequenceStates.list` | `read` | Get a Collection of Sequence States. A descriptor of a currently sequenced prospect, which includes relationships to its sequence, prospect and user. |
| `sequenceStates.pause` | `outreach.api.sequenceStates.pause` | `write` | Pauses an active sequence state. |
| `sequenceStates.resume` | `outreach.api.sequenceStates.resume` | `destructive` | Resumes a paused sequence state. Resuming a sequence state restarts its automated emails. |
| `sequenceSteps.create` | `outreach.api.sequenceSteps.create` | `write` | Create a New Sequence Step. A descriptor of a single step within an automated sequence. |
| `sequenceSteps.get` | `outreach.api.sequenceSteps.get` | `read` | Get a Sequence Step by ID. A descriptor of a single step within an automated sequence. |
| `sequenceSteps.list` | `outreach.api.sequenceSteps.list` | `read` | Get a Collection of Sequence Steps. A descriptor of a single step within an automated sequence. |
| `sequenceSteps.update` | `outreach.api.sequenceSteps.update` | `write` | Update a Sequence Step. Only the attributes and relationships sent change. |
| `sequenceTemplates.activate` | `outreach.api.sequenceTemplates.activate` | `destructive` | Enable the sequence step associated with it. Activating a sequence template makes it send in the sequences that use it. |
| `sequenceTemplates.create` | `outreach.api.sequenceTemplates.create` | `write` | Create a New Sequence Template. An object used to track which templates are in use by which sequence steps. |
| `sequenceTemplates.deactivate` | `outreach.api.sequenceTemplates.deactivate` | `write` | Disable the sequence step associated with it. |
| `sequenceTemplates.delete` | `outreach.api.sequenceTemplates.delete` | `destructive` | Delete an Existing Sequence Template by ID. Deleting cannot be undone. |
| `sequenceTemplates.get` | `outreach.api.sequenceTemplates.get` | `read` | Get a Sequence Template by ID. An object used to track which templates are in use by which sequence steps. |
| `sequenceTemplates.list` | `outreach.api.sequenceTemplates.list` | `read` | Get a Collection of Sequence Templates. An object used to track which templates are in use by which sequence steps. |
| `sequenceTemplates.update` | `outreach.api.sequenceTemplates.update` | `write` | Update a Sequence Template. Only the attributes and relationships sent change. |
| `snippets.create` | `outreach.api.snippets.create` | `write` | Create a New Snippet. A piece of an email to be reused in multiple messages. |
| `snippets.delete` | `outreach.api.snippets.delete` | `destructive` | Delete an Existing Snippet by ID. Deleting cannot be undone. |
| `snippets.get` | `outreach.api.snippets.get` | `read` | Get a Snippet by ID. A piece of an email to be reused in multiple messages. |
| `snippets.list` | `outreach.api.snippets.list` | `read` | Get a Collection of Snippets. A piece of an email to be reused in multiple messages. |
| `snippets.update` | `outreach.api.snippets.update` | `write` | Update a Snippet. Only the attributes and relationships sent change. |
| `stages.create` | `outreach.api.stages.create` | `write` | Create a New Stage. A descriptor of the point in the process, used for categorizing Prospects. |
| `stages.delete` | `outreach.api.stages.delete` | `destructive` | Delete an Existing Stage by ID. Deleting cannot be undone. |
| `stages.get` | `outreach.api.stages.get` | `read` | Get a Stage by ID. A descriptor of the point in the process, used for categorizing Prospects. |
| `stages.list` | `outreach.api.stages.list` | `read` | Get a Collection of Stages. A descriptor of the point in the process, used for categorizing Prospects. |
| `stages.update` | `outreach.api.stages.update` | `write` | Update a Stage. Only the attributes and relationships sent change. |
| `taskDispositions.create` | `outreach.api.taskDispositions.create` | `write` | Create a New Task Disposition. A collection of task dispositions that help categorize your tasks. |
| `taskDispositions.delete` | `outreach.api.taskDispositions.delete` | `destructive` | Delete an Existing Task Disposition by ID. Deleting cannot be undone. |
| `taskDispositions.get` | `outreach.api.taskDispositions.get` | `read` | Get a Task Disposition by ID. A collection of task dispositions that help categorize your tasks. |
| `taskDispositions.list` | `outreach.api.taskDispositions.list` | `read` | Get a Collection of Task Dispositions. A collection of task dispositions that help categorize your tasks. |
| `taskDispositions.update` | `outreach.api.taskDispositions.update` | `write` | Update a Task Disposition. Only the attributes and relationships sent change. |
| `taskPriorities.get` | `outreach.api.taskPriorities.get` | `read` | Get a Task Priority by ID. A descriptor of importance used for categorizing Tasks. |
| `taskPriorities.list` | `outreach.api.taskPriorities.list` | `read` | Get a Collection of Task Priorities. A descriptor of importance used for categorizing Tasks. |
| `taskPurposes.create` | `outreach.api.taskPurposes.create` | `write` | Create a New Task Purpose. A collection of task purposes that help categorize your tasks. |
| `taskPurposes.delete` | `outreach.api.taskPurposes.delete` | `destructive` | Delete an Existing Task Purpose by ID. Deleting cannot be undone. |
| `taskPurposes.get` | `outreach.api.taskPurposes.get` | `read` | Get a Task Purpose by ID. A collection of task purposes that help categorize your tasks. |
| `taskPurposes.list` | `outreach.api.taskPurposes.list` | `read` | Get a Collection of Task Purposes. A collection of task purposes that help categorize your tasks. |
| `taskPurposes.update` | `outreach.api.taskPurposes.update` | `write` | Update a Task Purpose. Only the attributes and relationships sent change. |
| `tasks.advance` | `outreach.api.tasks.advance` | `destructive` | Advances the sequence state associated with the task to the next step in the sequence. Note that only tasks with task_type of 'sequence_step_call', 'sequence_step_email', 'sequence_step_linkedin_interact_with_post', 'sequence_step_linkedin_other', 'sequence_step_linkedin_send_connection_request', 'sequence_step_linkedin_send_message', 'sequence_step_linkedin_view_profile', 'sequence_step_sms' or 'sequence_step_task' can be advanced. Advancing a task moves the sequence on to its next step, which can send an email. |
| `tasks.create` | `outreach.api.tasks.create` | `write` | Create a New Task. An item that requires action to complete. |
| `tasks.delete` | `outreach.api.tasks.delete` | `destructive` | Delete an Existing Task by ID. Deleting cannot be undone. |
| `tasks.deliver` | `outreach.api.tasks.deliver` | `destructive` | Schedules the mailing associated with the task for delivery, if possible. Delivering a task sends its email or runs its step. |
| `tasks.get` | `outreach.api.tasks.get` | `read` | Get a Task by ID. An item that requires action to complete. |
| `tasks.list` | `outreach.api.tasks.list` | `read` | Get a Collection of Tasks. An item that requires action to complete. |
| `tasks.logMeetInPerson` | `outreach.api.tasks.logMeetInPerson` | `write` | Marks the meet in-person task as complete with specified task disposition and purpose. |
| `tasks.markComplete` | `outreach.api.tasks.markComplete` | `destructive` | Marks the task as complete. Completing a sequence task advances the sequence state, which can send the next email. |
| `tasks.reassignOwner` | `outreach.api.tasks.reassignOwner` | `write` | Reassigns the owner of a task. |
| `tasks.reschedule` | `outreach.api.tasks.reschedule` | `write` | Reschedules a task by setting a new task due time. |
| `tasks.snooze` | `outreach.api.tasks.snooze` | `write` | Sets the 'dueAt' value to be a day later than either now or the existing 'dueAt' value, whichever is later. |
| `tasks.update` | `outreach.api.tasks.update` | `write` | Update a Task. Only the attributes and relationships sent change. |
| `tasks.updateNote` | `outreach.api.tasks.updateNote` | `write` | Updates note of a task. |
| `tasks.updateOpportunityAssociation` | `outreach.api.tasks.updateOpportunityAssociation` | `write` | Updates opportunity association of a task. |
| `teams.create` | `outreach.api.teams.create` | `destructive` | Create a New Team. A descriptor of a group of users. |
| `teams.delete` | `outreach.api.teams.delete` | `destructive` | Delete an Existing Team by ID. Deleting cannot be undone. |
| `teams.get` | `outreach.api.teams.get` | `read` | Get a Team by ID. A descriptor of a group of users. |
| `teams.list` | `outreach.api.teams.list` | `read` | Get a Collection of Teams. A descriptor of a group of users. |
| `teams.update` | `outreach.api.teams.update` | `destructive` | Update a Team. Only the attributes and relationships sent change. |
| `templates.create` | `outreach.api.templates.create` | `write` | Create a New Template. A reusable template for building emails. |
| `templates.delete` | `outreach.api.templates.delete` | `destructive` | Delete an Existing Template by ID. Deleting cannot be undone. |
| `templates.get` | `outreach.api.templates.get` | `read` | Get a Template by ID. A reusable template for building emails. |
| `templates.list` | `outreach.api.templates.list` | `read` | Get a Collection of Templates. A reusable template for building emails. |
| `templates.update` | `outreach.api.templates.update` | `write` | Update a Template. Only the attributes and relationships sent change. |
| `users.create` | `outreach.api.users.create` | `destructive` | Create a New User. The individual that uses the application. See https://developers.outreach.io/api/common-patterns/#invite-new-users for more information on inviting new users. Creating a user invites them to Outreach by email. |
| `users.get` | `outreach.api.users.get` | `read` | Get a User by ID. The individual that uses the application. See https://developers.outreach.io/api/common-patterns/#invite-new-users for more information on inviting new users. |
| `users.list` | `outreach.api.users.list` | `read` | Get a Collection of Users. The individual that uses the application. See https://developers.outreach.io/api/common-patterns/#invite-new-users for more information on inviting new users. |
| `users.update` | `outreach.api.users.update` | `destructive` | Update a User. Changes a user, including their email, role, profile and locked state. Only the attributes and relationships sent change. |
| `webhooks.create` | `outreach.api.webhooks.create` | `destructive` | Create a New Webhook. A configurable notification that submits external JSON-API-formatted HTTP requests whenever resources are modified. Sends Outreach events to the given URL. |
| `webhooks.delete` | `outreach.api.webhooks.delete` | `destructive` | Delete an Existing Webhook by ID. Deleting cannot be undone. |
| `webhooks.get` | `outreach.api.webhooks.get` | `read` | Get a Webhook by ID. A configurable notification that submits external JSON-API-formatted HTTP requests whenever resources are modified. |
| `webhooks.list` | `outreach.api.webhooks.list` | `read` | Get a Collection of Webhooks. A configurable notification that submits external JSON-API-formatted HTTP requests whenever resources are modified. |
| `webhooks.update` | `outreach.api.webhooks.update` | `destructive` | Update a Webhook. Changes where and which Outreach events are sent. Only the attributes and relationships sent change. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 42 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/outreach

## License

Apache-2.0
