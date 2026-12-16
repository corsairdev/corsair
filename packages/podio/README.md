# @corsair-dev/podio

Work with Podio apps, items, tasks, comments, conversations, files, spaces and organizations (420 operations).

## Install

```bash
pnpm add @corsair-dev/podio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actions.get` | `podio.api.actions.get` | `read` | Get action. Returns the action with the given id. |
| `appMarket.getShare` | `podio.api.appMarket.getShare` | `read` | Get share. Returns the shared app from the app market with the given id. It will also return all comments and fivestar ratings of the app. |
| `appMarket.getShareByReference` | `podio.api.appMarket.getShareByReference` | `read` | Get share by reference. Returns the shares of the given object. The active users shares will be first followed by other users shares. Besides that the shares will be sorted descending by when they were shared. |
| `appMarket.install` | `podio.api.appMarket.install` | `write` | Install share. Installs the share with the given id on the space. |
| `appMarket.listCategories` | `podio.api.appMarket.listCategories` | `read` | Get categories. Returns the categories available in the system. Rate limit: Limit A (250 calls an hour). |
| `appMarket.listOrgsWithPrivateShares` | `podio.api.appMarket.listOrgsWithPrivateShares` | `read` | Get orgs with private shares. Returns all the orgs, that the user is member of, and that has shared private apps. |
| `appMarket.listOwnShares` | `podio.api.appMarket.listOwnShares` | `read` | Get own shares. Returns all the apps that the active user has shared. |
| `appMarket.listRecommendedShares` | `podio.api.appMarket.listRecommendedShares` | `read` | Get recommended shares. Returns the recommended apps in the app market for the given "area". Current areas are: "web" and "mobile". Rate limit: Limit A (250 calls an hour). |
| `appMarket.listSharesByAuthor` | `podio.api.appMarket.listSharesByAuthor` | `read` | Get shares by author. Returns all the apps in the app market created by the given user in the given language. |
| `appMarket.listSharesByCategory` | `podio.api.appMarket.listSharesByCategory` | `read` | Get shares by category. Returns the apps in the app market in the given category and language. Rate limit: Limit A (250 calls an hour). |
| `appMarket.listTopShares` | `podio.api.appMarket.listTopShares` | `read` | Get top shares. Returns the top apps in the app market in the given language. |
| `appMarket.share` | `podio.api.appMarket.share` | `destructive` | Share app. Shares the app or pack in the app market. It publishes the app to the Podio App Market. It makes something reachable outside the workspace. |
| `appMarket.unshare` | `podio.api.appMarket.unshare` | `destructive` | Unshare app. Unshares the given app from the app market. It takes the app off the Podio App Market. |
| `appMarket.updateShare` | `podio.api.appMarket.updateShare` | `destructive` | Update share. Updates the share with changes to abstract, description, etc. It changes an app published to the Podio App Market. It makes something reachable outside the workspace. |
| `apps.activate` | `podio.api.apps.activate` | `write` | Activate app. Activates a deactivated app. This puts the app back in the app navigator and allows insertion of new items. |
| `apps.addField` | `podio.api.apps.addField` | `destructive` | Add new app field. Adds a new field to an app. It changes how every future item in the app is handled. |
| `apps.create` | `podio.api.apps.create` | `write` | Add new app. Creates a new app on a space. |
| `apps.deactivate` | `podio.api.apps.deactivate` | `destructive` | Deactivate app. Deactivates the app with the given id. This removes the app from the app navigator, and disables insertion of new items. It hides the app and its items from everyone in the space. |
| `apps.delete` | `podio.api.apps.delete` | `destructive` | Delete app. Deletes the app with the given id. This will delete all items, widgets, filters and shares on the app. This operation is not reversible. Podio's API has no way to restore it. |
| `apps.deleteField` | `podio.api.apps.deleteField` | `destructive` | Delete app field. Deletes a field on an app. When deleting a field any new items and updates to existing items will not have this field present. For existing items, the field will still be presented when viewing the item. Podio's API has no way to restore it. |
| `apps.get` | `podio.api.apps.get` | `read` | Get app. Gets the definition of an app and can include configuration and fields. This method will always return the latest revision of the app definition. Works with app authentication. |
| `apps.getByLabels` | `podio.api.apps.getByLabels` | `read` | Get app by org label, space label and app label. Returns app based on the provided org_label, space_label and app_label. Works with app authentication. |
| `apps.getByUrlLabel` | `podio.api.apps.getByUrlLabel` | `read` | Get app on space by URL label. Returns the app on the given space with the given URL label. |
| `apps.getDependencies` | `podio.api.apps.getDependencies` | `read` | Get app dependencies. Returns the apps that the given app depends on. Works with app authentication. |
| `apps.getField` | `podio.api.apps.getField` | `read` | Get app field. Returns a single field from an app. |
| `apps.getInverseDependencies` | `podio.api.apps.getInverseDependencies` | `read` | Get app inverse dependencies. Returns the apps that depend on the given app_id. The input is an app id, and the output is a list of all apps in all workspaces with a field that references the given app. Works with app authentication. |
| `apps.getSpaceDependencies` | `podio.api.apps.getSpaceDependencies` | `read` | Get space app dependencies. Returns all the active apps on the space along with their dependencies. The dependencies are only one level deep. |
| `apps.install` | `podio.api.apps.install` | `write` | Install app. Installs the app with the given id on the space. |
| `apps.list` | `podio.api.apps.list` | `read` | Get all apps. Returns all the apps for the active user. |
| `apps.listBySpace` | `podio.api.apps.listBySpace` | `read` | Get apps by space. Returns all the apps on the space that are visible. The apps are sorted by any custom ordering and else by name. |
| `apps.listFeatures` | `podio.api.apps.listFeatures` | `read` | Get features. Returns the features that the given apps and optionally space includes. |
| `apps.listTop` | `podio.api.apps.listTop` | `read` | Get top apps. Returns the top apps for the active user. This is the apps that the user have interacted with the most. |
| `apps.listTopForOrg` | `podio.api.apps.listTopForOrg` | `read` | Get top apps for organization. Returns the top apps for the user inside the given organization. |
| `apps.searchIcons` | `podio.api.apps.searchIcons` | `read` | Get icon suggestions. |
| `apps.update` | `podio.api.apps.update` | `destructive` | Update app. Updates an app. The update can contain an new configuration for the app, addition of new fields as well as updates to the configuration of existing fields. Fields not included will not be deleted. To delete a field use the "delete field" operation. When adding/updating/deleting apps and fields, it can be simpler to only update the app config here and add/update/remove fields using the field/`field_id` sub resource. It changes how every future item in the app is handled. Its `fields_to_delete` deletes fields, and with `delete_values` their values on every item. |
| `apps.updateDescription` | `podio.api.apps.updateDescription` | `write` | Update app description. Updates the app with a new description. |
| `apps.updateField` | `podio.api.apps.updateField` | `destructive` | Update an app field. Updates the configuration of an app field. The type of the field cannot be updated, only the configuration. It changes how every future item in the app is handled. |
| `apps.updateOrder` | `podio.api.apps.updateOrder` | `write` | Update app order. Updates the order of the apps on the space. It should post all the apps from the space in the order required. |
| `apps.updateUsage` | `podio.api.apps.updateUsage` | `write` | Update app usage instructions. Updates the usage instructions for the app. |
| `apps.updateV2` | `podio.api.apps.updateV2` | `destructive` | Update app v2. Updates an app. The update can contain an new configuration for the app, addition of new fields as well as updates to the configuration of existing fields. Fields not included will not be deleted. To delete a field use the "delete field" operation. When adding/updating/deleting apps and fields, it can be simpler to only update the app config here and add/update/remove fields using the field/`field_id` sub resource. It changes how every future item in the app is handled. Its `fields_to_delete` deletes fields, and with `delete_values` their values on every item. |
| `batches.get` | `podio.api.batches.get` | `read` | Get batch. Returns the batch with the given id. |
| `batches.list` | `podio.api.batches.list` | `read` | Get batches. Returns the batches created by the user. The batches are sorted descending by date of creation. |
| `batches.listRunning` | `podio.api.batches.listRunning` | `read` | Get running batches. Returns the currently running batches on the given reference. The reference can either be a space or an app. The plugin can either be "app_import", "app_export", "space_contact_import" or "app_content". |
| `calendar.filterApp` | `podio.api.calendar.filterApp` | `read` | Filter app calendar. Returns the calendar for the given app filtered using the item filters. |
| `calendar.getApp` | `podio.api.calendar.getApp` | `read` | Get app calendar. Returns the items and tasks that are related to the given app. Works with app authentication. |
| `calendar.getAppIcal` | `podio.api.calendar.getAppIcal` | `read` | Get app calendar as iCal. Returns the app calendar in the iCal format 90 days into the future. The `token` in the URI refers to the user's calendar_code (the code in the user's iCal feed link). This plugin's answers leave `calendar_code` out of users.getStatus, since the code opens the feed without a sign-in, so the caller supplies it. |
| `calendar.getExport` | `podio.api.calendar.getExport` | `read` | Get global export. Returns the calendar export set up for the linked account: which external calendar Podio syncs to and what it sends. |
| `calendar.getExportByReference` | `podio.api.calendar.getExportByReference` | `read` | Get export by ref. Returns the current export for the current linked account and ref. |
| `calendar.getGlobal` | `podio.api.calendar.getGlobal` | `read` | Get global calendar. Returns all items that the user have access to and all tasks that are assigned to the user. The items and tasks can be filtered by a list of space ids, but tasks without a reference will always be returned. |
| `calendar.getGlobalIcal` | `podio.api.calendar.getGlobalIcal` | `read` | Get global calendar as iCal. Returns the user's global calendar in the iCal format 90 days into the future. The `token` in the URI refers to the user's calendar_code (the code in the user's iCal feed link). This plugin's answers leave `calendar_code` out of users.getStatus, since the code opens the feed without a sign-in, so the caller supplies it. |
| `calendar.getItemFieldIcal` | `podio.api.calendar.getItemFieldIcal` | `read` | Get item field calendar as iCal. Returns the calendar for the given date field of the given item in the iCal format. |
| `calendar.getLinkedAccount` | `podio.api.calendar.getLinkedAccount` | `read` | Get linked account calendar. Returns the events in the primary calendar of the linked account in the given interval. |
| `calendar.getPersonalSummary` | `podio.api.calendar.getPersonalSummary` | `read` | Get calendar summary for personal. Returns the calendar summary for personal tasks and personal spaces and sub-orgs. |
| `calendar.getSpace` | `podio.api.calendar.getSpace` | `read` | Get space calendar. Returns all items and tasks that the user have access to in the given space. Tasks with reference to other spaces are not returned or tasks with no reference. |
| `calendar.getSpaceIcal` | `podio.api.calendar.getSpaceIcal` | `read` | Get space calendar as iCal. Returns the space calendar in the iCal format 90 days into the future. The `token` in the URI refers to the user's calendar_code (the code in the user's iCal feed link). This plugin's answers leave `calendar_code` out of users.getStatus, since the code opens the feed without a sign-in, so the caller supplies it. |
| `calendar.getSpaceSummary` | `podio.api.calendar.getSpaceSummary` | `read` | Get calendar summary for space. Returns the calendar summary for the given space for the active user. |
| `calendar.getSummary` | `podio.api.calendar.getSummary` | `read` | Get calendar summary. Returns the calendar summary for the active user. |
| `calendar.getTaskIcal` | `podio.api.calendar.getTaskIcal` | `read` | Get task calendar as iCal. Returns the calendar for the given task in the iCal format. |
| `calendar.listExports` | `podio.api.calendar.listExports` | `read` | Get global exports. Returns the exports configured for the global calendar. |
| `calendar.listExportsByReference` | `podio.api.calendar.listExportsByReference` | `read` | Get exports by reference. Returns the calendar exports for the given reference. Valid reference types are "app" and "space". |
| `calendar.moveExternalEvent` | `podio.api.calendar.moveExternalEvent` | `write` | Move external calendar event. Move event in external calendar linked by linked_account. |
| `calendar.updateEvent` | `podio.api.calendar.updateEvent` | `write` | Update calendar event. Update the calendar event with the given UID with a new start and end time. All dates and times should be given in the users local timezone. |
| `calendar.updateExternalEventDuration` | `podio.api.calendar.updateExternalEventDuration` | `write` | Update external calendar event duration. Change duration of external event. |
| `comments.create` | `podio.api.comments.create` | `destructive` | Add comment to object. Adds a new comment to the object of the given type and id, f.ex. item 1. It posts where other people see it, and Podio notifies them. Works with app authentication. |
| `comments.delete` | `podio.api.comments.delete` | `destructive` | Delete a comment. Deletes a comment made by a user. This can be used to retract a comment that was made and which the user regrets. Podio's API has no way to restore it. Works with app authentication. |
| `comments.get` | `podio.api.comments.get` | `read` | Get a comment. Returns the contents of a comment. It is not possible to see where the comment was made, only the comment itself. Works with app authentication. |
| `comments.list` | `podio.api.comments.list` | `read` | Get comments on object. Used to retrieve the comments that have been made on an object of the given type and with the given id. It returns a list of the comments sorted in ascending order by time created. Works with app authentication. |
| `comments.listRevisions` | `podio.api.comments.listRevisions` | `read` | Get comment revisions. Returns all the revisions on the given comment, including the current revision. Revisions are returned with the oldest first. |
| `comments.update` | `podio.api.comments.update` | `write` | Update a comment. Updates an already created comment. This should only be used to correct spelling and grammatical mistakes in the comment. Works with app authentication. |
| `contacts.createSpaceContact` | `podio.api.contacts.createSpaceContact` | `write` | Create space contact. Creates a new space contact for use by everyone on the space. Works with app authentication. |
| `contacts.delete` | `podio.api.contacts.delete` | `destructive` | Delete contact(s). Deletes the contact(s) with the given id(s). It is currently only allowed to delete contacts of type "space". Podio's API has no way to restore it. Works with app authentication. |
| `contacts.get` | `podio.api.contacts.get` | `read` | Get contact(s). Returns all the contact details about the contact(s) with the given profile id(s). Profile ids can be separated by comma. |
| `contacts.getLinkedAccountContact` | `podio.api.contacts.getLinkedAccountContact` | `read` | Get linked account contact. Loads the contact from the given linked account with the given external id. The linked account must support the "contacts" capability. |
| `contacts.getSpaceTotals` | `podio.api.contacts.getSpaceTotals` | `read` | Get space contact totals. Returns the total number of contacts on the space. |
| `contacts.getTotals` | `podio.api.contacts.getTotals` | `read` | Get contact totals. Returns the total number of contacts for the active user. |
| `contacts.getTotalsV3` | `podio.api.contacts.getTotalsV3` | `read` | Get contact totals (v3). Returns the total number of contacts for the active user. |
| `contacts.getUser` | `podio.api.contacts.getUser` | `read` | Get user contact. Returns the contact with the given user id. |
| `contacts.getUserField` | `podio.api.contacts.getUserField` | `read` | Get user contact field. Returns the value of a contact with the specific field. For the possible keys to use, see the area. |
| `contacts.getVcard` | `podio.api.contacts.getVcard` | `read` | Get vCard. Returns the vCard for the given contact. |
| `contacts.list` | `podio.api.contacts.list` | `read` | Get contacts. Used to get a list of contacts for the user. |
| `contacts.listByApp` | `podio.api.contacts.listByApp` | `read` | Get space contacts on app. Returns all the space contacts referenced by the given app. Works with app authentication. |
| `contacts.listByOrg` | `podio.api.contacts.listByOrg` | `read` | Get organization contacts. Returns all the profiles of the users contacts on the given organization. For the details of the possible return values, see the area. |
| `contacts.listBySpace` | `podio.api.contacts.listBySpace` | `read` | Get space contacts. Returns all the profiles of the users contacts on the given space. For the details of the possible return values, see the area. |
| `contacts.listLinkedAccountContacts` | `podio.api.contacts.listLinkedAccountContacts` | `read` | Get linked account contacts. Loads the contacts from the given linked account. The linked account must support the "contacts" capability. |
| `contacts.listSkills` | `podio.api.contacts.listSkills` | `read` | Get skills. Returns the skills of related contacts, ordered by most frequently used. |
| `contacts.update` | `podio.api.contacts.update` | `write` | Update contact. Updates the contact with the given profile id. It is currently only possible to update contacts of type "space". Works with app authentication. |
| `contacts.updateField` | `podio.api.contacts.updateField` | `write` | Update contact field. Updates the given field on the given contact. Updates are currently only allowed from contacts of type "space". Works with app authentication. |
| `conversations.addParticipants` | `podio.api.conversations.addParticipants` | `destructive` | Add participants. Adds new participants to the conversation. It posts where other people see it, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users). |
| `conversations.addParticipantsV2` | `podio.api.conversations.addParticipantsV2` | `destructive` | Add participants V2. Adds new participants to the conversation. It posts where other people see it, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users). |
| `conversations.countFlagged` | `podio.api.conversations.countFlagged` | `read` | Get flagged conversation counts. Returns the number of conversations with the given flag. |
| `conversations.create` | `podio.api.conversations.create` | `destructive` | Create conversation. Creates a new conversation with a list of users. Once a conversation is started, the participants cannot (yet) be changed. It posts where other people see it, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users). |
| `conversations.createOnObject` | `podio.api.conversations.createOnObject` | `destructive` | Create conversation on object. Creates a new conversation on the given object. Works similarly to the create notification method in other regards. It posts where other people see it, and Podio notifies them. |
| `conversations.createV2` | `podio.api.conversations.createV2` | `destructive` | Create conversation v2. Creates a new conversation with a list of users. Once a conversation is started, the participants cannot (yet) be changed. It posts where other people see it, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users). |
| `conversations.get` | `podio.api.conversations.get` | `read` | Get conversation. Gets the conversation including participants with the the given id. Only participants in the conversation is allowed to view the conversation. |
| `conversations.getDirect` | `podio.api.conversations.getDirect` | `read` | Get existing direct conversation. Returns the existing direct conversation with the user. If none exists a 404 will be returned. |
| `conversations.getEvent` | `podio.api.conversations.getEvent` | `read` | Get conversation event. Returns data about the given event. |
| `conversations.leave` | `podio.api.conversations.leave` | `destructive` | Leave conversation. Leave the given conversation. You lose the conversation until someone adds you back. |
| `conversations.list` | `podio.api.conversations.list` | `read` | Get conversations. Returns all the users conversations ordered by time of the last event. |
| `conversations.listEvents` | `podio.api.conversations.listEvents` | `read` | Get conversation events. Returns the events on the conversation. |
| `conversations.listFlagged` | `podio.api.conversations.listFlagged` | `read` | Get flagged conversations. Returns the conversations with the given flag. |
| `conversations.listOnObject` | `podio.api.conversations.listOnObject` | `read` | Get conversations on object. Returns a list of all the conversations on the object that the active user is part of. |
| `conversations.markAllRead` | `podio.api.conversations.markAllRead` | `write` | Mark all conversations as read. Marks all the users conversations as read. |
| `conversations.markRead` | `podio.api.conversations.markRead` | `write` | Mark conversation as read. Mark the conversation as read. |
| `conversations.markUnread` | `podio.api.conversations.markUnread` | `write` | Mark conversation as unread. Mark the conversation as unread. |
| `conversations.reply` | `podio.api.conversations.reply` | `destructive` | Reply to conversation. Creates a reply to the conversation. It posts where other people see it, and Podio notifies them. |
| `conversations.replyV2` | `podio.api.conversations.replyV2` | `destructive` | Reply to conversation V2. Creates a reply to the conversation. Returns the conversation event this generates. It posts where other people see it, and Podio notifies them. |
| `conversations.search` | `podio.api.conversations.search` | `read` | Search conversations. Returns the users conversations that match the given text ordered by time of the last event. By default it searches the conversation subject and messages. Passing a query parameter of participants=true searches the participants names/emails instead. |
| `conversations.star` | `podio.api.conversations.star` | `write` | Star conversation. Star the given conversation. If the conversation is already starred, nothing will happen. |
| `conversations.unstar` | `podio.api.conversations.unstar` | `write` | Unstar conversation. Removes the star from the conversation. |
| `devices.installApp` | `podio.api.devices.installApp` | `write` | Install app on mobile device. Pushes the app to the active users mobile phone(s). |
| `email.exportContactForReference` | `podio.api.email.exportContactForReference` | `write` | Export email contact for reference to linked account. Exports the email contact for the given reference and name to the linked account given in the body. |
| `email.exportGlobalContact` | `podio.api.email.exportGlobalContact` | `write` | Export global email contact to linked account. Exports the email contact for the given name to the linked account given in the body. |
| `email.getAppConfig` | `podio.api.email.getAppConfig` | `read` | Get app email configuration. Returns the current email configuration for the given app. |
| `email.getContactForReference` | `podio.api.email.getContactForReference` | `read` | Get email contact for reference. Return the email contact for the given reference and name. |
| `email.getContactForReferenceVcard` | `podio.api.email.getContactForReferenceVcard` | `read` | Get email contact for reference as vcard. Return the email contact for the given reference and name. |
| `email.getGlobalContact` | `podio.api.email.getGlobalContact` | `read` | Get global contact. Returns the email contact for the given name. |
| `email.getGlobalContactVcard` | `podio.api.email.getGlobalContactVcard` | `read` | Get global email contact as vcard. Returns the email contact as a vcard for the given name. |
| `email.getGroups` | `podio.api.email.getGroups` | `read` | Get groups. Returns the subscription status for all the email groups. |
| `email.updateAppConfig` | `podio.api.email.updateAppConfig` | `destructive` | Update app email configuration. Updates the app email configuration. It changes what happens to every email sent to the app. |
| `email.updateGroups` | `podio.api.email.updateGroups` | `write` | Update groups. Updates the email groups the user is subscribed to. |
| `embeds.create` | `podio.api.embeds.create` | `write` | Add an embed. Grabs metadata and returns metadata for the given url such as title, description and thumbnails. Works with app authentication. |
| `files.attach` | `podio.api.files.attach` | `write` | Attach file. Attaches the uploaded file to the given object. Valid objects are "status", "item", "comment", "space", or "task". Works with app authentication. |
| `files.copy` | `podio.api.files.copy` | `write` | Copy file. Copies the file, which makes it available for attaching to another object. The external_id of the new file will be "file_`old_file_id`", f.ex. "file_1234". Works with app authentication. |
| `files.delete` | `podio.api.files.delete` | `destructive` | Delete file. Deletes the file with the given id. Podio's API has no way to restore it. Works with app authentication. |
| `files.download` | `podio.api.files.download` | `read` | Download file. Downloads a file's contents from files.podio.com (the file's `link`), with the access token. Works with app authentication. |
| `files.get` | `podio.api.files.get` | `read` | Get file. Returns the file with the given id. Works with app authentication. |
| `files.list` | `podio.api.files.list` | `read` | Get files. Returns a list of all files matching the given filters and sorted by the specified attribute. |
| `files.listByApp` | `podio.api.files.listByApp` | `read` | Get files on app. Returns all the files related to the items in the application. This includes files both on the item itself and in comments on the item. Works with app authentication. |
| `files.listBySpace` | `podio.api.files.listBySpace` | `read` | Get files on space. Returns all the files on the space order by the file name. |
| `files.listLatestBySpace` | `podio.api.files.listLatestBySpace` | `read` | Get latest files on space. Returns the latest files on the space order descending by the date the file was uploaded. |
| `files.listLinkedAccount` | `podio.api.files.listLinkedAccount` | `read` | Get linked account files. Returns a list of all linked account files and folders associated with the given linked_account_id. |
| `files.replace` | `podio.api.files.replace` | `destructive` | Replace file. Marks the current file as an replacement for the old file. Only files with type of "attachment" can be replaced. It replaces the file everywhere it is attached. Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `files.update` | `podio.api.files.update` | `write` | Update file. Used to update the description of the file. Works with app authentication. |
| `files.upload` | `podio.api.files.upload` | `write` | Upload file. Uploads a new file. After upload the file can either be attached directly to a file using the attach operation, used to replace an existing file using the replace operation or used as file id when posting a new object. We use multipart/form-data for the request format, since most uploaded files are binary. Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `files.uploadLinkedAccount` | `podio.api.files.uploadLinkedAccount` | `write` | Upload linked account file. Uploads a linked account file for the given linked_account_id. After upload the file can either be attached directly to a file using the attach operation, used to replace an existing file using the replace operation or used as file id when posting a new object. |
| `flows.create` | `podio.api.flows.create` | `destructive` | Add new flow. Creates a new flow on the given reference. Only valid reference is "app". It adds an automation that runs on every matching item (it can create items or tasks and send messages). |
| `flows.delete` | `podio.api.flows.delete` | `destructive` | Delete flow. Delete the flow with the given id. Podio's API has no way to restore it. |
| `flows.get` | `podio.api.flows.get` | `read` | Get flow by id. Returns the flow with the given id. |
| `flows.getContext` | `podio.api.flows.getContext` | `read` | Get flow context. Returns the possible attributes on the given flow. |
| `flows.list` | `podio.api.flows.list` | `read` | Get flows. Get all the flows on the given ref. |
| `flows.listAttributes` | `podio.api.flows.listAttributes` | `read` | Get possible attributes. Get's the possible attributes to use as variables for a given effect attribute. |
| `flows.listEffectAttributes` | `podio.api.flows.listEffectAttributes` | `read` | Get effect attributes. Get's the effect attributes for the effect. |
| `flows.update` | `podio.api.flows.update` | `destructive` | Update flow. Updates the flow. The type cannot be changed. It changes an automation that runs on every matching item. |
| `forms.activate` | `podio.api.forms.activate` | `destructive` | Activate form. Enables the form with the given id. Only disabled forms can be enabled, which makes it once again possible to create items in the app using the form. It turns on a webform that anyone on its domains can submit. It makes something reachable outside the workspace. |
| `forms.create` | `podio.api.forms.create` | `destructive` | Create form. Creates a new form on the app. It creates a webform that anyone on the listed domains can submit. It makes something reachable outside the workspace. |
| `forms.deactivate` | `podio.api.forms.deactivate` | `write` | Deactivate form. Disables the form with given id. This makes it impossible to create new items using the form. Instead, a message about the form being disabled is shown. |
| `forms.delete` | `podio.api.forms.delete` | `destructive` | Delete form. Deletes the form with the given id. Podio's API has no way to restore it. |
| `forms.get` | `podio.api.forms.get` | `read` | Get form. Returns the form with the given id. Works with app authentication. |
| `forms.list` | `podio.api.forms.list` | `read` | Get forms. Returns all the active forms on the given app. Works with app authentication. |
| `forms.update` | `podio.api.forms.update` | `destructive` | Update form. Updates the form with new settings, domains, fields, etc. It changes a webform that anyone on its domains can submit. It makes something reachable outside the workspace. |
| `friends.remove` | `podio.api.friends.remove` | `destructive` | Remove friend(s). Remove from friend(s) the user(s) with the given user id(s). If more than one, user ids are comma separated. It removes the people from your contacts. |
| `grants.count` | `podio.api.grants.count` | `read` | Count grants on object. Returns the count of grants on the given object. |
| `grants.create` | `podio.api.grants.create` | `destructive` | Create grant. Create a grant on the given object to the given users. It shares the object with the listed people and sends them your message. It can invite people by email (contact identifiers of type `mail` invite non-Podio users). |
| `grants.getOwn` | `podio.api.grants.getOwn` | `read` | Get own grant information. Return the grant information for the active user, if any. |
| `grants.list` | `podio.api.grants.list` | `read` | Get grants on object. Returns the grants on the given object. |
| `grants.listOwnOnOrg` | `podio.api.grants.listOwnOnOrg` | `read` | Get own grants on org. Returns all the grants for the current user on the given organization. |
| `grants.listToUserOnSpace` | `podio.api.grants.listToUserOnSpace` | `read` | Get grants to user on space. Returns all the grants for the user on the given space. |
| `grants.remove` | `podio.api.grants.remove` | `destructive` | Remove grant. Removes the grant from the given user on the given object. It takes away the person's access to the object. |
| `grants.removeAll` | `podio.api.grants.removeAll` | `destructive` | Remove all grants. Removes all grants on the object with the given type and id. It takes away everyone's access to the object. Podio's API has no way to restore it. |
| `grants.update` | `podio.api.grants.update` | `destructive` | Update grant. Updates the grant with a new access level. App sharing updates are not allowed in this API. It changes what a person can do with a shared object. |
| `hooks.create` | `podio.api.hooks.create` | `destructive` | Create hook. Create a new hook on the given object. See the area for details. Once verified, it sends the app's or space's events (ids) to the URL you give. Works with app authentication. |
| `hooks.delete` | `podio.api.hooks.delete` | `destructive` | Delete hook. Deletes the hook with the given id. Podio's API has no way to restore it. |
| `hooks.list` | `podio.api.hooks.list` | `read` | Get hooks. Returns the hooks on the object. Works with app authentication. |
| `hooks.requestVerification` | `podio.api.hooks.requestVerification` | `write` | Request hook verification. Request the hook to be validated. This will cause the hook to send a request to the URL with the parameter "type" set to "hook.verify" and "code" set to the verification code. The endpoint must then call the validate method with the code to complete the verification. Works with app authentication. |
| `hooks.validateVerification` | `podio.api.hooks.validateVerification` | `destructive` | Validate hook verification. Validates the hook using the code received from the verify call. On successful validation the hook will become active. It turns the hook on: Podio starts calling its URL with events. |
| `importer.getInfo` | `podio.api.importer.getInfo` | `read` | Get info. Returns the import information about the given file. |
| `importer.importItems` | `podio.api.importer.importItems` | `destructive` | Import app items. Imports the file into the given app. It creates (or updates) an item for every row of the file. Rate limit: Limit A (250 calls an hour). |
| `importer.importSpaceContacts` | `podio.api.importer.importSpaceContacts` | `destructive` | Import space contacts. Imports the given file into the space contacts on the given space. It creates a space contact for every row of the file. Rate limit: Limit A (250 calls an hour). |
| `importer.preview` | `podio.api.importer.preview` | `read` | Get preview. Returns a preview for the given row. |
| `integrations.create` | `podio.api.integrations.create` | `destructive` | Create integration. Creates a new integration on the app. It starts syncing items into the app from an outside source. |
| `integrations.delete` | `podio.api.integrations.delete` | `destructive` | Delete integration. Deletes the integration from the given app. Podio's API has no way to restore it. |
| `integrations.get` | `podio.api.integrations.get` | `read` | Get integration. Returns the integration with the given id. |
| `integrations.listFields` | `podio.api.integrations.listFields` | `read` | Get available fields. Returns the fields available from the configuration. |
| `integrations.update` | `podio.api.integrations.update` | `destructive` | Update integration. Updates the configuration of the integration. The configuration depends on the type of integration. It changes how items are synced into the app from an outside source. |
| `integrations.updateMapping` | `podio.api.integrations.updateMapping` | `destructive` | Update integration mapping. Updates the mapping between the fields of the app and the fields available from the integration. It changes how every synced record maps to app fields. |
| `items.calculate` | `podio.api.items.calculate` | `read` | Calculate. Performs a calculation on the given app. The calculation is made up of 4 parts; aggreation, formula, grouping and filtering, and each part will be documented below. Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `items.clone` | `podio.api.items.clone` | `write` | Clone item. Clones the given item creating a new item with identical values in the same app. |
| `items.count` | `podio.api.items.count` | `read` | Get item count. Returns the number of items on app matching a given saved view or set of filter(s). Works with app authentication. |
| `items.create` | `podio.api.items.create` | `write` | Add new item. Adds a new item to the given app. Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `items.delete` | `podio.api.items.delete` | `destructive` | Delete item. Deletes an item and removes it from all views. The item can no longer be retrieved. Podio's API has no way to restore it. Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `items.deleteMany` | `podio.api.items.deleteMany` | `destructive` | Bulk delete items. Deletes items from a given app based in bulk and removes them from all views. The data can no longer be retrieved. It deletes every item the ids, view or filters match, and removes them from all views. Podio's API has no way to restore it. Rate limit: Limit A (250 calls an hour). |
| `items.deleteReference` | `podio.api.items.deleteReference` | `destructive` | Delete item reference. Removes the reference from the item if any. It removes the item from the object it was attached to. Works with app authentication. |
| `items.export` | `podio.api.items.export` | `write` | Export items. Creates a batch for exporting the items. Valid exporters are currently "xls" and "xlsx". Rate limit: Limit A (250 calls an hour). |
| `items.exportXlsx` | `podio.api.items.exportXlsx` | `read` | Get items as Xlsx. Returns the items in the Xlsx format. Rate limit: Limit A (250 calls an hour). |
| `items.filter` | `podio.api.items.filter` | `read` | Filter items. Filters the items and returns the matching items. Full details of the filtering options available can be found in the "Views" area. Rate limit: Limit A (250 calls an hour). |
| `items.filterByView` | `podio.api.items.filterByView` | `read` | Filter items by view. Retrieves the items in the app based on the given view. Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `items.findReferenceable` | `podio.api.items.findReferenceable` | `read` | Find referenceable items. Used to find possible items for a given application field. It searches the relevant apps for items matching the given text. Works with app authentication. |
| `items.get` | `podio.api.items.get` | `read` | Get item. Returns the item with the specified id. Works with app authentication. |
| `items.getAppValues` | `podio.api.items.getAppValues` | `read` | Get app values. Used to get the distinct values for all items in an app. Will return a list of the distinct item creators, as well as a list of the possible values for fields of type "state", "member", "app", "number", "calculation", "progress" and "question". Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `items.getByAppItemId` | `podio.api.items.getByAppItemId` | `read` | Get item by app_item_id. Returns the full item by its app_item_id, which is a unique ID for items per app. Works with app authentication. |
| `items.getByExternalId` | `podio.api.items.getByExternalId` | `read` | Get item by external id. Retrieve an app item with the given external_id. Note: It is the responsibility of the client to ensure that external ids are unique within a given app. If this is not the case and there are more than one items with the same external_id, this operation returns just one of them. Works with app authentication. |
| `items.getClone` | `podio.api.items.getClone` | `read` | Get item clone. Return all the values cloned for an item. The values are not saved, but can be used as values for creating a new item. |
| `items.getFieldRange` | `podio.api.items.getFieldRange` | `read` | Get field ranges. Returns the range for the given field. Only valid for fields of type "number", "calculation" and "money". |
| `items.getFieldValues` | `podio.api.items.getFieldValues` | `read` | Get item field values. Returns the values for a specified field on an item. Works with app authentication. |
| `items.getFieldValuesV2` | `podio.api.items.getFieldValuesV2` | `read` | Get item field values v2. Return the values for the given field on the given item. The field can be given either as the id of the field or the external id of the field. |
| `items.getMeetingUrl` | `podio.api.items.getMeetingUrl` | `read` | Get meeting URL. Gets the URL to join the given meeting. If the user is the organizer of the meeting, the meeting will be started and the URL will log in the user automatically. |
| `items.getRecalcStatus` | `podio.api.items.getRecalcStatus` | `read` | Get recalc status for field. Returns the recalc status for the requested calculation field in the item. |
| `items.getReferencePreview` | `podio.api.items.getReferencePreview` | `read` | Get item preview for field reference. Returns a preview of the item for referencing on the given field. Works with app authentication. |
| `items.getRevision` | `podio.api.items.getRevision` | `read` | Get item revision. Returns the data about the specific revision on an item. Works with app authentication. |
| `items.getRevisionDiff` | `podio.api.items.getRevisionDiff` | `read` | Get item revision difference. Returns the difference in fields values between the two revisions. Works with app authentication. |
| `items.getTopFieldValues` | `podio.api.items.getTopFieldValues` | `read` | Get top values for field. Returns the top possible values for the given field. This is currently only valid for fields of type "app". Works with app authentication. |
| `items.getValues` | `podio.api.items.getValues` | `read` | Get item values. Returns all the values for an item, with the additional data provided by the get item operation. Works with app authentication. |
| `items.getValuesV2` | `podio.api.items.getValuesV2` | `read` | Get item values v2. Returns the field values on the given item. |
| `items.listReferences` | `podio.api.items.listReferences` | `read` | Get item references. Returns up to thousand items that have a reference to the given item. The references are grouped by app. Both the apps and the items are sorted by title. Works with app authentication. |
| `items.listReferencesByField` | `podio.api.items.listReferencesByField` | `read` | Get references to item by field. Returns all the references to the item from the given field. |
| `items.listRevisions` | `podio.api.items.listRevisions` | `read` | Get item revisions. Returns all the revisions that have been made to an item (up to a maximum of the last 30 revisions). Works with app authentication. |
| `items.rearrange` | `podio.api.items.rearrange` | `write` | Rearrange item. Update the item's values and/or its (internal) priority. Mostly intended for moving the item card in the card view. Works with app authentication. |
| `items.revertRevision` | `podio.api.items.revertRevision` | `destructive` | Revert item revision. Reverts the change done in the given revision. This restores the changes done between the given revision and the previous revision, overwriting any changes done on the same fields after the revision. It undoes a revision's changes on the item's current values. Works with app authentication. |
| `items.revertToRevision` | `podio.api.items.revertToRevision` | `destructive` | Revert to revision. Reverts the item to the values in the given revision. This will undo any changes made after the given revision. It overwrites the item's current values with an earlier revision's. Works with app authentication. |
| `items.setParticipation` | `podio.api.items.setParticipation` | `write` | Set participation. Updates the participation status for the active user on the item. |
| `items.update` | `podio.api.items.update` | `write` | Update item. Update an already existing item. Values will only be updated for fields included. To delete all values for a field supply an empty array as values for that field. When revision is specified in the body, the update method will check that the changes will no conflict with changes made since that revision. If a conflict is detected, HTTP status code 409 is returned. Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `items.updateFieldValues` | `podio.api.items.updateFieldValues` | `write` | Update item field values. Update the item values for a specific field. The identifier for the field can either be the field_id or the external_id for the field. Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `items.updateValues` | `podio.api.items.updateValues` | `write` | Update item values. Updates all the values for an item. Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `layouts.delete` | `podio.api.layouts.delete` | `destructive` | Delete custom layout. Delete custom badge. Regenerates and returns the default badge. Podio's API has no way to restore it. Works with app authentication. |
| `layouts.get` | `podio.api.layouts.get` | `read` | Get layout. Returns the definition of badge layout. Works with app authentication. |
| `layouts.getDefault` | `podio.api.layouts.getDefault` | `read` | Get default layout. Returns the definition of a default badge layout. Works with app authentication. |
| `layouts.getItemBadge` | `podio.api.layouts.getItemBadge` | `read` | Get badge of the item. |
| `layouts.update` | `podio.api.layouts.update` | `destructive` | Update layout. It changes how every item in the app is shown. Works with app authentication. |
| `linkedAccounts.list` | `podio.api.linkedAccounts.list` | `read` | Get Linked Accounts. Get all linked accounts for the currently logged in user. |
| `notifications.countNew` | `podio.api.notifications.countNew` | `read` | Get inbox new count. Returns the number of unread notifications for the active user. |
| `notifications.get` | `podio.api.notifications.get` | `read` | Get notification. Retrieves a single notification grouped similarly to the get notifications operation. |
| `notifications.getSettings` | `podio.api.notifications.getSettings` | `read` | Get notification settings. Returns the notification settings for the active user. |
| `notifications.list` | `podio.api.notifications.list` | `read` | Get notifications. Returns a list of notifications based on the query parameters. The notifications will be grouped based on their context. |
| `notifications.markAllViewed` | `podio.api.notifications.markAllViewed` | `write` | Mark all notifications as viewed. Marks all the users notifications as viewed. |
| `notifications.markUnviewed` | `podio.api.notifications.markUnviewed` | `write` | Mark notification as unviewed. Mark the notification as unviewed. This will move the notification from the viewed archive to the inbox. |
| `notifications.markUnviewedByReference` | `podio.api.notifications.markUnviewedByReference` | `write` | Mark notifications as unviewed by ref. Marks all notifications on the given object as unviewed. |
| `notifications.markViewed` | `podio.api.notifications.markViewed` | `write` | Mark notification as viewed. Mark the notification as viewed. This will move the notification from the inbox to the viewed archive. |
| `notifications.markViewedByReference` | `podio.api.notifications.markViewedByReference` | `write` | Mark notifications as viewed by ref. Marks all notifications on the given object as viewed. |
| `notifications.star` | `podio.api.notifications.star` | `write` | Star notification. Star the given notification to move it to the star list. |
| `notifications.unstar` | `podio.api.notifications.unstar` | `write` | Un-star notification. Removes the star on the notification. |
| `notifications.updateSettings` | `podio.api.notifications.updateSettings` | `write` | Update notification settings. Updates the notification settings for the user. |
| `oauth.getScope` | `podio.api.oauth.getScope` | `read` | Get scope. Returns the scope of the client, i.e. what references the client has access to and with what permissions (read/write/delete/all). Works with app authentication. |
| `orgs.create` | `podio.api.orgs.create` | `write` | Add new organization. Creates a new organization. This call is blocked for ShareFile organisation. |
| `orgs.createAppStoreProfile` | `podio.api.orgs.createAppStoreProfile` | `destructive` | Create organization app store profile. Creates an app store profile for the organization if it doesn't already exist. It creates the organization's public App Market profile. It makes something reachable outside the workspace. |
| `orgs.deleteAppStoreProfile` | `podio.api.orgs.deleteAppStoreProfile` | `destructive` | Delete organization app store profile. Deletes the organizations app store profile. Podio's API has no way to restore it. |
| `orgs.deleteMemberRole` | `podio.api.orgs.deleteMemberRole` | `destructive` | Delete organization member role. Removes the role from the given user on the given organization. It removes the person's admin role in the organization. |
| `orgs.endMembership` | `podio.api.orgs.endMembership` | `destructive` | End organization membership. Ends the users membership of all spaces in the organization. In workspaces in the organization where the user is the last admin, other users will be promoted to admins. Workspaces where the user is the only member will be deleted. It removes the person from the organization and every space in it. |
| `orgs.get` | `podio.api.orgs.get` | `read` | Get organization. Gets the organization with the given id. |
| `orgs.getAppStoreProfile` | `podio.api.orgs.getAppStoreProfile` | `read` | Get organization app store profile. Gets the appstore profile of an organization, if any. |
| `orgs.getByUrl` | `podio.api.orgs.getByUrl` | `read` | Get organization by URL. Returns the organization with the given full URL. The URL does not have to be truncated to the root, it can be to any resource on the URL. |
| `orgs.getLoginReport` | `podio.api.orgs.getLoginReport` | `read` | Get organization login report. Returns the login report for the organization. This reports list the total number of users and the total number of active users per week. |
| `orgs.getMember` | `podio.api.orgs.getMember` | `read` | Get organization member. Returns the member data for the given user in the given organization. |
| `orgs.getSpaceByUrl` | `podio.api.orgs.getSpaceByUrl` | `read` | Get space by org and URL. Return the space with the given URL on the space. To get the space related to http://company.podio.com/intranet, first lookup the organization on "company" and then the space using this function using the URL "intranet". |
| `orgs.list` | `podio.api.orgs.list` | `read` | Get organizations. Returns a list of all the organizations and spaces the user is member of. |
| `orgs.listAdminOrgsByEmail` | `podio.api.orgs.listAdminOrgsByEmail` | `read` | Get Admin Orgs by Email. Get Orgs For which given email is an admin along with free orgs where email is part of. |
| `orgs.listAdmins` | `podio.api.orgs.listAdmins` | `read` | Get organization admins. Returns the administrators of the organization. |
| `orgs.listAllSpaces` | `podio.api.orgs.listAllSpaces` | `read` | Get all spaces on organization. Returns all workspaces in an organization, when the admin viewing this information is not a member of a workspace, the name will not be returned. |
| `orgs.listMembers` | `podio.api.orgs.listMembers` | `read` | Get organization members. Returns the members, both invited and active, of the given organization. This method is only available for organization administrators. For users only invited, only very limited information will be returned for the user and profile. |
| `orgs.listMemberSpaceMemberships` | `podio.api.orgs.listMemberSpaceMemberships` | `read` | Get space memberships for org member. Returns all space memberships the specified org member has in this organization. If the org admin requesting this information is not a member of any of these workspaces, sensitive information like name and url will not be exposed. |
| `orgs.listShared` | `podio.api.orgs.listShared` | `read` | Get shared organizations. Returns the organizations and spaces that the logged in user shares with the specified user. The organizations and spaces will be returned sorted by name. |
| `orgs.listSpaces` | `podio.api.orgs.listSpaces` | `read` | Get spaces on organization. Returns all the spaces for the organization. |
| `orgs.searchMembers` | `podio.api.orgs.searchMembers` | `read` | Search organization members. Searches organization members by name. |
| `orgs.update` | `podio.api.orgs.update` | `destructive` | Update organization. Updates an organization with new name and logo. Note that the URL of the organization will not change even though the name changes. It changes the organization for every member. |
| `orgs.updateAppStoreProfile` | `podio.api.orgs.updateAppStoreProfile` | `destructive` | Update organization app store profile. Updates the appstore profile of the organization. It changes the organization's public App Market profile. It makes something reachable outside the workspace. |
| `questions.answer` | `podio.api.questions.answer` | `destructive` | Answer question. Answers the question for the given object. The object type can be either "status" or "comment". It posts where other people see it, and Podio notifies them. |
| `questions.create` | `podio.api.questions.create` | `destructive` | Create question. Creates a new question on the given object. Supported object types are "status" and "comment". It posts where other people see it, and Podio notifies them. |
| `questions.listAnswers` | `podio.api.questions.listAnswers` | `read` | Get answers. Returns all the answers for the given question on the given object. |
| `ratings.add` | `podio.api.ratings.add` | `write` | Add rating. Add a new rating of the user to the object. The rating can be one of many different types. For more details see the area. Ratings can be changed by posting a new rating, and deleted by doing a DELETE. |
| `ratings.get` | `podio.api.ratings.get` | `read` | Get rating. Returns the rating value for the given rating type, object and user. Works with app authentication. |
| `ratings.getLikeCount` | `podio.api.ratings.getLikeCount` | `read` | Get like count. Get the number of users who liked the given object. |
| `ratings.getOwn` | `podio.api.ratings.getOwn` | `read` | Get rating own. Returns the active users rating value for the given rating type and object. |
| `ratings.list` | `podio.api.ratings.list` | `read` | Get ratings. Get the rating average (for fivestar) and totals for the given rating type on the specified object. Works with app authentication. |
| `ratings.listAll` | `podio.api.ratings.listAll` | `read` | Get all ratings. Returns all the ratings for the given object. It will only return the ratings that are enabled for the object. Works with app authentication. |
| `ratings.listLikedBy` | `podio.api.ratings.listLikedBy` | `read` | Get who liked an object. Get a list of profiles of everyone that liked the given object. Works with app authentication. |
| `ratings.remove` | `podio.api.ratings.remove` | `write` | Remove rating. Removes a previous rating of the given type by the user of the specified object. |
| `recurrences.delete` | `podio.api.recurrences.delete` | `destructive` | Delete recurrence. Deletes the recurrence. It stops the repeats. |
| `recurrences.get` | `podio.api.recurrences.get` | `read` | Get recurrence. Returns the recurrence for the given object. |
| `recurrences.set` | `podio.api.recurrences.set` | `write` | Create or update recurrence. Creates or updates recurrence on the object. |
| `references.countAccessibleBy` | `podio.api.references.countAccessibleBy` | `read` | Count user profiles with access to object. Returns the number of other users with access to the given object. |
| `references.get` | `podio.api.references.get` | `read` | Get reference. Returns information about the reference. |
| `references.listAccessibleBy` | `podio.api.references.listAccessibleBy` | `read` | Get user profiles with access to object. Returns user profiles who have access to an object, either because they have been explicitly granted access to it or because they are members of the object's workspace. |
| `references.resolveUrl` | `podio.api.references.resolveUrl` | `read` | Resolve URL. Resolves the url given in the parameter to a reference. If the URL could not be resolved, status code 404 will be returned. If the user does not have access to the URL, status code 403 will be returned. |
| `references.search` | `podio.api.references.search` | `read` | Search references. Search for references for use in various contexts. |
| `reminders.delete` | `podio.api.reminders.delete` | `write` | Delete Reminder. Deletes the reminder, if any, on the given object. |
| `reminders.get` | `podio.api.reminders.get` | `read` | Get reminder. Returns the reminder for the given object. |
| `reminders.set` | `podio.api.reminders.set` | `write` | Create or update reminder. Creates or updates the reminder on a object. |
| `reminders.snooze` | `podio.api.reminders.snooze` | `write` | Snooze Reminder. Snoozes the reminder for 10 minutes. |
| `search.byAppInSpace` | `podio.api.search.byAppInSpace` | `read` | Search by app in space. Searches in all items, files, and tasks in the app and space. Rate limit: Limit A (250 calls an hour). |
| `search.global` | `podio.api.search.global` | `read` | Search globally. Searches in all items, statuses, profiles, files, meetings and non-private tasks. The objects will be returned sorted descending by the time the object was created. Rate limit: Limit A (250 calls an hour). |
| `search.globalV2` | `podio.api.search.globalV2` | `read` | Search globally v2. Searches in all conversations, profiles, statuses, items, files, and tasks. The objects will be returned sorted descending by the time the object had any update. Rate limit: Limit A (250 calls an hour). |
| `search.inApp` | `podio.api.search.inApp` | `read` | Search in app. Searches in all items and tasks in the app. Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `search.inAppV2` | `podio.api.search.inAppV2` | `read` | Search in application v2. Searches in all items, files, and tasks in the application. The objects will be returned sorted descending by the time the object had any update. Rate limit: Limit A (250 calls an hour). |
| `search.inOrg` | `podio.api.search.inOrg` | `read` | Search in organization. Searches in all items, statuses and non-private tasks in the organization. Rate limit: Limit A (250 calls an hour). |
| `search.inOrgV2` | `podio.api.search.inOrgV2` | `read` | Search in organization v2. Searches in all items, statuses, files, profiles, apps and non-private tasks in the organization. The objects will be returned sorted descending by the time the object had any update. Rate limit: Limit A (250 calls an hour). |
| `search.inSpace` | `podio.api.search.inSpace` | `read` | Search in space. Searches in all items, statuses and non-private tasks in the space. The objects will be returned sorted descending by the time the object had any update. Rate limit: Limit A (250 calls an hour). |
| `search.inSpaceV2` | `podio.api.search.inSpaceV2` | `read` | Search in space v2. Searches in all items, statuses, files, profiles, apps and tasks in the space. The objects will be returned sorted descending by the time the object had any update. Rate limit: Limit A (250 calls an hour). |
| `spaceMembers.acceptRequest` | `podio.api.spaceMembers.acceptRequest` | `destructive` | Accept space membership request. Accept a request from another user to be added to the space. It gives other people access. |
| `spaceMembers.add` | `podio.api.spaceMembers.add` | `destructive` | Add member to space. Adds a list of users (either through user_id or email) to the space. If the user limit is reached, status code 403 will be returned. It invites people to the space by user, profile or email, with your message. It gives other people access. |
| `spaceMembers.countByType` | `podio.api.spaceMembers.countByType` | `read` | Get count of internal of external members on space. Returns the total number of internal and external space members on the space. |
| `spaceMembers.end` | `podio.api.spaceMembers.end` | `destructive` | End space memberships. Ends all the users membership on the space, can also be called for members in state invited. It removes the people from the space. |
| `spaceMembers.get` | `podio.api.spaceMembers.get` | `read` | Get space membership. Used to get the details of an active users membership of a space. |
| `spaceMembers.getV2` | `podio.api.spaceMembers.getV2` | `read` | Get space member. Returns the membership details for the given user on the given space. |
| `spaceMembers.join` | `podio.api.spaceMembers.join` | `write` | Join space. Joins the open space with the given id. |
| `spaceMembers.list` | `podio.api.spaceMembers.list` | `read` | Get members of space. Returns the active members of the given space. |
| `spaceMembers.listByRole` | `podio.api.spaceMembers.listByRole` | `read` | Get space members by role. Returns the space members with the specified role. |
| `spaceMembers.listV2` | `podio.api.spaceMembers.listV2` | `read` | Get space members v2. Returns the members of the given space. |
| `spaceMembers.request` | `podio.api.spaceMembers.request` | `destructive` | Request space membership. Request access to a space you don't have access to. All admins of this space will get notified and can accept or ignore it. It sends a membership request to the space admins. |
| `spaceMembers.update` | `podio.api.spaceMembers.update` | `destructive` | Update space memberships. Updates the space memberships with another role. It changes members' roles (what they can see and do). |
| `spaces.archive` | `podio.api.spaces.archive` | `destructive` | Archive space. Archives the workspace. This hides it from navigation, but doesn't do anything other than that. It archives the space for every member (spaces.restore brings it back). |
| `spaces.create` | `podio.api.spaces.create` | `write` | Create space. Add a new space to an organization. |
| `spaces.delete` | `podio.api.spaces.delete` | `destructive` | Delete space. Deletes the space with the given id. This will also end all memberships of the space and cancel any space invites still outstanding. Podio's API has no way to restore it. |
| `spaces.get` | `podio.api.spaces.get` | `read` | Get space. Get the space with the given id. |
| `spaces.getAvailableSeats` | `podio.api.spaces.getAvailableSeats` | `read` | Get available seats. Returns the available seats. A null value means there is an unlimited number of available seats. |
| `spaces.getByOrgAndUrlLabel` | `podio.api.spaces.getByOrgAndUrlLabel` | `read` | Get space by org and URL label. Returns the space in the given org with the given URL label. |
| `spaces.getByUrl` | `podio.api.spaces.getByUrl` | `read` | Get space by URL. Returns the space and organization with the given full URL. |
| `spaces.listAvailable` | `podio.api.spaces.listAvailable` | `read` | Get available spaces. Returns the available spaces for the given organization. This is spaces that are open and available for the user to join. |
| `spaces.listByOrg` | `podio.api.spaces.listByOrg` | `read` | Get list of organization workspaces. Returns the workspaces in the organization that are accesible for the active user. |
| `spaces.listTop` | `podio.api.spaces.listTop` | `read` | Get top spaces. Returns the top spaces for the user. |
| `spaces.restore` | `podio.api.spaces.restore` | `write` | Restore space. Restores an archived workspace. This unhides it from navigation, but doesn't do anything other than that. |
| `spaces.update` | `podio.api.spaces.update` | `destructive` | Update space. Updates the space with the given id. It changes the space (privacy, posting rights) for every member. |
| `statuses.create` | `podio.api.statuses.create` | `destructive` | Add new status message. Creates a new status message for a user on a specific space. A status update is simply a short text message that the user wishes to share with the rest of the space. It posts where other people see it, and Podio notifies them. Rate limit: Limit A (250 calls an hour). |
| `statuses.delete` | `podio.api.statuses.delete` | `destructive` | Delete a status message. This is used to delete a status message. This is normally only done if the user regrets his status update. After deletion the status message will no longer be viewable by anyone. Podio's API has no way to restore it. Rate limit: Limit A (250 calls an hour). |
| `statuses.get` | `podio.api.statuses.get` | `read` | Get status message. Retrieves a status message by its id. The id of the status message is usually gotten from the stream. |
| `statuses.update` | `podio.api.statuses.update` | `write` | Update a status message. This will update an existing status message. This will normally only be used to correct spelling and grammatical mistakes. Rate limit: Limit A (250 calls an hour). |
| `stream.filterApp` | `podio.api.stream.filterApp` | `read` | Filter app stream. Returns the stream for the given app filtered using the item filters. |
| `stream.getApp` | `podio.api.stream.getApp` | `read` | Get app stream. Returns the stream for the given app. This includes items from the app and tasks on the app. |
| `stream.getAppV3` | `podio.api.stream.getAppV3` | `read` | Get application stream v3. Get stream for an application. |
| `stream.getGlobal` | `podio.api.stream.getGlobal` | `read` | Get global stream. Returns the global stream. The types of objects in the stream can be either "item", "status", "task", "action", "file" or "item_transaction". |
| `stream.getGlobalV3` | `podio.api.stream.getGlobalV3` | `read` | Get global stream v3. Get global stream - version 3. |
| `stream.getObject` | `podio.api.stream.getObject` | `read` | Get stream object. Returns an object of type "item", "status" or "task" as a stream object. This is useful when a new status has been posted and should be rendered directly in the stream without reloading the entire stream. |
| `stream.getObjectEventGroup` | `podio.api.stream.getObjectEventGroup` | `read` | Get object event group by event_id. Return group in which event with event_id is in Extra parameter in GET: - event_types - same as in https://podio.com/podio/api/apps/api-operations/items/701. |
| `stream.getObjectEventGroupByReference` | `podio.api.stream.getObjectEventGroupByReference` | `read` | Get object event group by data reference. Return the activity group for the given ref and data ref. |
| `stream.getObjectV3` | `podio.api.stream.getObjectV3` | `read` | Get stream object v3. Get stream view of an object - version 3. |
| `stream.getOrg` | `podio.api.stream.getOrg` | `read` | Get organization stream. Returns the activity stream for the given organization. |
| `stream.getOrgV3` | `podio.api.stream.getOrgV3` | `read` | Get org stream v3. Get stream for an organization - version 3. |
| `stream.getSpace` | `podio.api.stream.getSpace` | `read` | Get space stream. Returns the activity stream for the space. |
| `stream.getSpaceV3` | `podio.api.stream.getSpaceV3` | `read` | Get space stream v3. Get stream for a space - version 3. |
| `stream.getUser` | `podio.api.stream.getUser` | `read` | Get user stream. Returns the stream for the given user. This returns all objects the active user has access to sorted by the given user last touched the object. |
| `stream.getUserV3` | `podio.api.stream.getUserV3` | `read` | Get user stream v3. Get stream for an user - version 3. |
| `stream.listObjectEventGroups` | `podio.api.stream.listObjectEventGroups` | `read` | Get object event groups. Get grouped events for the given reference. The groups are returned in descending order, with the most recent group in the top. |
| `subscriptions.get` | `podio.api.subscriptions.get` | `read` | Get subscription by id. Returns the subscription with the given id. |
| `subscriptions.getByReference` | `podio.api.subscriptions.getByReference` | `read` | Get subscription by reference. Get the subscription for the given object. |
| `subscriptions.listInactive` | `podio.api.subscriptions.listInactive` | `read` | Get inactive subscriptions. Returns the subscriptions to spaces and apps, where the user have not been active recently. |
| `subscriptions.subscribe` | `podio.api.subscriptions.subscribe` | `write` | Subscribes the user to the given object. Based on the object type, the user will receive notifications when actions are performed on the object. See the area for more details. |
| `subscriptions.unsubscribe` | `podio.api.subscriptions.unsubscribe` | `write` | Unsubscribe by id. Stops the subscription with the given id. |
| `subscriptions.unsubscribeByReference` | `podio.api.subscriptions.unsubscribeByReference` | `write` | Unsubscribe by reference. Unsubscribe from getting notifications on actions on the given object. |
| `tags.create` | `podio.api.tags.create` | `write` | Create tags. Adds additional tags to the object. If a tag with the same text is already present, the tag will be ignored. Existing tags on the object are preserved. Works with app authentication. |
| `tags.listByApp` | `podio.api.tags.listByApp` | `read` | Get tags on app. Returns the tags on the given app. This includes only items. The tags are first limited ordered by their frequency of use, and then returned sorted alphabetically. Works with app authentication. |
| `tags.listByOrg` | `podio.api.tags.listByOrg` | `read` | Get tags on organization. Returns the tags on the given org. This includes both items and statuses on all spaces in the organization that the user is part of. The tags are first limited ordered by their frequency of use, and then returned sorted alphabetically. |
| `tags.listBySpace` | `podio.api.tags.listBySpace` | `read` | Get tags on space. Returns the tags on the given space. This includes both items and statuses. The tags are first limited ordered by their frequency of use, and then returned sorted alphabetically. |
| `tags.listTopByApp` | `podio.api.tags.listTopByApp` | `read` | Get tags on app top. Returns the top tags on the app. Works with app authentication. |
| `tags.remove` | `podio.api.tags.remove` | `write` | Remove tag. Removes a single tag from an object. Works with app authentication. |
| `tags.searchApp` | `podio.api.tags.searchApp` | `read` | Get objects on app with tag. Returns the objects that are tagged with the given text on the app. The objects are returned sorted descending by the time the tag was added. Works with app authentication. |
| `tags.searchOrg` | `podio.api.tags.searchOrg` | `read` | Get objects on organization with tag. Returns the objects that are tagged with the given text on the organization. The objects are returned sorted descending by the time the tag was added. |
| `tags.searchSpace` | `podio.api.tags.searchSpace` | `read` | Get objects on space with tag. Returns the objects that are tagged with the given text on the space. The objects are returned sorted descending by the time the tag was added. |
| `tags.update` | `podio.api.tags.update` | `write` | Update tags. Updates the tags on the given object. Existing tags on the object will be overwritten. Use Create Tags operation to preserve existing tags. Works with app authentication. |
| `tasks.assign` | `podio.api.tasks.assign` | `destructive` | Assign task. Assigns the task to another user. This makes the user responsible for the task and its completion. Podio notifies the new responsible person. |
| `tasks.complete` | `podio.api.tasks.complete` | `write` | Complete task. Mark the given task as completed. Works with app authentication. |
| `tasks.countByReference` | `podio.api.tasks.countByReference` | `read` | Get task count. Returns the total open tasks for the user on the reference. |
| `tasks.create` | `podio.api.tasks.create` | `destructive` | Create task. Creates a new task. It assigns the task to the people named as responsible, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users). Rate limit: Limit A (250 calls an hour). |
| `tasks.createLabel` | `podio.api.tasks.createLabel` | `write` | Create label. Creates a new personal label for the user. |
| `tasks.createWithReference` | `podio.api.tasks.createWithReference` | `destructive` | Create task with reference. Creates a new task with a reference to the given object. The valid types of objects are "item", "status", "app", "space" and "conversation". It assigns the task to the people named as responsible, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users). Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `tasks.delete` | `podio.api.tasks.delete` | `destructive` | Delete task. Deletes the task with the given id. Podio's API has no way to restore it. Works with app authentication. |
| `tasks.deleteLabel` | `podio.api.tasks.deleteLabel` | `destructive` | Delete label. Deletes the label with the given id. This will remove the label from all tasks. Podio's API has no way to restore it. |
| `tasks.get` | `podio.api.tasks.get` | `read` | Get task. Returns the task with the given id. |
| `tasks.getOrgSummary` | `podio.api.tasks.getOrgSummary` | `read` | Get task summary for organization. Returns the task summary for the organization for the active user. |
| `tasks.getPersonalSummary` | `podio.api.tasks.getPersonalSummary` | `read` | Get task summary for personal. Returns the tasks summary for personal tasks and tasks on personal spaces and sub-orgs. |
| `tasks.getReferenceSummary` | `podio.api.tasks.getReferenceSummary` | `read` | Get task summary for reference. Returns the task summary for the given object. |
| `tasks.getSpaceSummary` | `podio.api.tasks.getSpaceSummary` | `read` | Get task summary for space. Returns the task summary for the given space for the active user. |
| `tasks.getSummary` | `podio.api.tasks.getSummary` | `read` | Get task summary. Returns the task summary for the active user. |
| `tasks.getTotals` | `podio.api.tasks.getTotals` | `read` | Get task totals v2. Get the totals for the users active tasks. |
| `tasks.getTotalsByTime` | `podio.api.tasks.getTotalsByTime` | `read` | Get task totals by time. Returns the total number of tasks for the given time. The valid values for time are: "overdue", "due", "today" and "all". |
| `tasks.incomplete` | `podio.api.tasks.incomplete` | `write` | Incomplete task. Mark the completed task as no longer being completed. Works with app authentication. |
| `tasks.list` | `podio.api.tasks.list` | `read` | Get tasks. Returns a list of all tasks matching all given filters and grouped by the specified group. Rate limit: Limit A (250 calls an hour). |
| `tasks.listByReference` | `podio.api.tasks.listByReference` | `read` | Get tasks with reference. Gets a list of tasks with a reference to the given object. This will return both active and completed tasks. The reference will not be set on the individual tasks. |
| `tasks.listLabels` | `podio.api.tasks.listLabels` | `read` | Get labels. Returns the users task labels. |
| `tasks.rank` | `podio.api.tasks.rank` | `write` | Rank task. Ranks the task in comparision to one or two other tasks. |
| `tasks.removeReference` | `podio.api.tasks.removeReference` | `destructive` | Remove task reference. Deletes the reference on the task. It removes the task from the object it was attached to. |
| `tasks.update` | `podio.api.tasks.update` | `destructive` | Update task. Updates the task with the given attributes. Any attributes not specified will remain unchanged. It can reassign the task (`responsible`), and Podio notifies the new responsible person. |
| `tasks.updateDescription` | `podio.api.tasks.updateDescription` | `write` | Update task description. Updates the description of the task. Works with app authentication. |
| `tasks.updateDue` | `podio.api.tasks.updateDue` | `write` | Update task due on. Updates the due on property on the task. Works with app authentication. |
| `tasks.updateLabel` | `podio.api.tasks.updateLabel` | `write` | Update label. Updates the label with the given id. |
| `tasks.updateLabels` | `podio.api.tasks.updateLabels` | `write` | Update task labels. Updates the task with new labels. Works with app authentication. |
| `tasks.updatePrivate` | `podio.api.tasks.updatePrivate` | `write` | Update task private. Update the private flag on the given task. Works with app authentication. |
| `tasks.updateReference` | `podio.api.tasks.updateReference` | `write` | Update task reference. Attached this task to an object. If the task is already attached to an object, it will be detached from that object and reattached on the new object. Works with app authentication. |
| `tasks.updateText` | `podio.api.tasks.updateText` | `write` | Update task text. Updates the text of the task. Works with app authentication. |
| `users.deleteProperty` | `podio.api.users.deleteProperty` | `destructive` | Delete user property. Deletes the property for the active user with the given name. The property is specific to the auth client used. Podio's API has no way to restore it. |
| `users.get` | `podio.api.users.get` | `read` | Get user. Gets the active user. |
| `users.getNotificationSetting` | `podio.api.users.getNotificationSetting` | `read` | Get notification setting. Get's the setting for the given client type and notification type. |
| `users.getNotificationSettings` | `podio.api.users.getNotificationSettings` | `read` | Get notification settings. Get's the setting for the given client type. |
| `users.getProfile` | `podio.api.users.getProfile` | `read` | Get profile. Returns the profile of the active user. |
| `users.getProfileField` | `podio.api.users.getProfileField` | `read` | Get profile field. Returns the field of the profile for the given key from the active user. For a list of valid keys and their possible values, see the contact area. |
| `users.getProperty` | `podio.api.users.getProperty` | `read` | Get user property. Returns the value of the property for the active user with the given name. The property is specific to the auth client used. |
| `users.getStatus` | `podio.api.users.getStatus` | `read` | Get user status. Returns the current status for the user. This includes the user data, profile data and notification data. |
| `users.setProperties` | `podio.api.users.setProperties` | `write` | Set user properties. Sets the values of one or more properties for the active user. The properties are specific to the auth client used. |
| `users.setProperty` | `podio.api.users.setProperty` | `write` | Set user property. Sets the value of the property for the active user with the given name. The property is specific to the auth client used. |
| `users.updateNotificationSetting` | `podio.api.users.updateNotificationSetting` | `write` | Update notification setting. Updates the setting for the given client type and notification type. |
| `users.updateNotificationSettings` | `podio.api.users.updateNotificationSettings` | `write` | Update notification settings. Updates the setting for the given client type. |
| `users.updateProfile` | `podio.api.users.updateProfile` | `write` | Update profile. Updates the fields of an existing profile. Fields not specified will not be updated. To delete a field set the value of the field to null. |
| `users.updateProfileField` | `podio.api.users.updateProfileField` | `write` | Update profile field. Updates the specific field on the user. |
| `views.create` | `podio.api.views.create` | `write` | Create view. Creates a new view on the given app. |
| `views.delete` | `podio.api.views.delete` | `destructive` | Delete view. Deletes the given view. Podio's API has no way to restore it. |
| `views.get` | `podio.api.views.get` | `read` | Get view. Returns the definition for the given view. The view can be either a view id, a standard view or "last" for the last view used. Works with app authentication. |
| `views.list` | `podio.api.views.list` | `read` | Get views. Returns the views on the given app. Works with app authentication. |
| `views.makeDefault` | `podio.api.views.makeDefault` | `destructive` | Make default. Makes the view with the given id the default view for the app. The view must be of type "saved" and must be active. In addition the user most have right to update the app. It changes the default view for everyone who opens the app. |
| `views.update` | `podio.api.views.update` | `write` | Update view. Updates the given view. |
| `views.updateLast` | `podio.api.views.updateLast` | `write` | Update last view. Updates the last view for the active user. |
| `votings.create` | `podio.api.votings.create` | `write` | Create voting in application. Create voting of kind specified in request body to application Return created voting representation. |
| `votings.createAnswer` | `podio.api.votings.createAnswer` | `write` | Create answer in Voting. Create answer in application voting. |
| `votings.delete` | `podio.api.votings.delete` | `destructive` | Delete voting object. Delete specified Voting. Podio's API has no way to restore it. |
| `votings.deleteAnswer` | `podio.api.votings.deleteAnswer` | `destructive` | Delete answer in Voting. Podio's API has no way to restore it. |
| `votings.get` | `podio.api.votings.get` | `read` | Get voting. Return one voting object. |
| `votings.getItemResult` | `podio.api.votings.getItemResult` | `read` | Get result of voting on an item. Also see https://podio.com/podio/api/apps/api-operations/items/739. |
| `votings.list` | `podio.api.votings.list` | `read` | Get app votings. Resturn application Votings in user-defined order. |
| `votings.listItemResults` | `podio.api.votings.listItemResults` | `read` | Get results of all application's votings on an item. Get result of voting on an item. Votings are returned are dictionary/hash which keys are voting_ids Also see https://podio.com/podio/api/apps/api-operations/items/737. |
| `votings.listVoters` | `podio.api.votings.listVoters` | `read` | Get list of users with votes. Return profiles of user that has voted in specified way (by parameter value). Can specify limit and offset. Without "value" parameter users that has voted in any way will be returned. |
| `votings.reorder` | `podio.api.votings.reorder` | `write` | Change order of Votings in Application. Set voting order in scope of application. |
| `votings.reorderAnswers` | `podio.api.votings.reorderAnswers` | `write` | Change order of answers presentation in possible voting. |
| `votings.unvote` | `podio.api.votings.unvote` | `write` | Unset user vote on an item in voting. Delete user vote on an item in concrete voting object. |
| `votings.update` | `podio.api.votings.update` | `write` | Update voting object. Update voting question with question specified in POST in Voting. |
| `votings.updateAnswer` | `podio.api.votings.updateAnswer` | `write` | Update answer in Voting. Changes text of Answer in Voting. |
| `votings.updateMany` | `podio.api.votings.updateMany` | `destructive` | Batch update votings. Update app voting with new voting's provided in body. Allows for CRUD operation in one batch. It replaces the app's whole voting list: votings left out are deleted with their votes. Podio's API has no way to restore it. |
| `votings.vote` | `podio.api.votings.vote` | `write` | Vote on an item. Sends `rating` for a rating or fivestar voting, or `answer_id` for an answer voting. |
| `widgets.clone` | `podio.api.widgets.clone` | `write` | Clone widget. Clones the widget to a new position. The widget will be placed at the bottom of existing widgets. |
| `widgets.create` | `podio.api.widgets.create` | `write` | Create widget. Create a new widget on the given reference. Supported references are organizations, spaces, apps and users. Not all widgets types can references all of the reference types, e.g. a widget of type "apps" can only reference a user. |
| `widgets.delete` | `podio.api.widgets.delete` | `destructive` | Delete widget. Deletes the given widget. Podio's API has no way to restore it. |
| `widgets.get` | `podio.api.widgets.get` | `read` | Get widget. Returns the widget with the given id. Works with app authentication. |
| `widgets.list` | `podio.api.widgets.list` | `read` | Get widgets. Returns the widgets on the given reference for display. This includes the current data to be shown in the widgets. Rate limit: Limit A (250 calls an hour). Works with app authentication. |
| `widgets.update` | `podio.api.widgets.update` | `write` | Update widget. Updates a widget with a new title and configuration. |
| `widgets.updateOrder` | `podio.api.widgets.updateOrder` | `write` | Update widget order. Updates the order of the widgets on a reference. The ids of the widgets should be put in the new requested order. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/podio

## License

Apache-2.0
