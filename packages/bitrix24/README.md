# @corsair-dev/bitrix24

Find and update CRM records, schedule events, manage tasks and Drive files, send chat messages and log calls in Bitrix24 Cloud.

## Install

```bash
pnpm add @corsair-dev/bitrix24
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.complete` | `bitrix24.api.activities.complete` | `write` | Completes an activity by ID, regardless of the CRM items it is bound to. A repeated call for a completed activity changes nothing and also returns true. |
| `activities.delete` | `bitrix24.api.activities.delete` | `destructive` | Deletes an activity by ID, regardless of the CRM items it is bound to. If the Recycle Bin is enabled in the CRM settings, the activity is moved to the Recycle Bin. |
| `activities.get` | `bitrix24.api.activities.get` | `read` | Returns an activity by ID, regardless of the CRM items it is bound to. |
| `activities.list` | `bitrix24.api.activities.list` | `read` | Returns activities of the entire Bitrix24 with filtering, sorting, and pagination. The list includes only the activities the user can see: those whose primary item — the ownerTypeId and ownerId fields — the user can view, or those the user is responsible for. |
| `activities.reopen` | `bitrix24.api.activities.reopen` | `write` | Reopens a completed activity by ID, regardless of the CRM items it is bound to. A repeated call for an open activity changes nothing and also returns true. |
| `activityBindings.bind` | `bitrix24.api.activityBindings.bind` | `write` | Binds an activity to one more CRM item and returns all activity bindings. The activity appears in the item card. If the activity is already bound to the item, the method changes nothing and returns the current bindings. |
| `activityBindings.list` | `bitrix24.api.activityBindings.list` | `read` | Returns the CRM items the activity is bound to. The method returns all bindings at once, except bindings to items you cannot view. |
| `activityBindings.move` | `bitrix24.api.activityBindings.move` | `write` | Moves an activity binding from one CRM item to another and returns the activity bindings after the move. This way you can change the item of an activity with a single binding, which cannot be removed with activityBindings.unbind. |
| `activityBindings.unbind` | `bitrix24.api.activityBindings.unbind` | `write` | Removes an activity binding to a CRM item and returns the remaining bindings. If the activity is not bound to the item, the method changes nothing and returns the current bindings. The last binding cannot be removed: an activity always has at least one item. |
| `activityCalls.get` | `bitrix24.api.activityCalls.get` | `read` | Returns a telephony call bound to a CRM item: direction, duration, outcome, call recording, comment, client rating, line, and number. The method does not return activities of other kinds, such as meetings and tasks. |
| `activityCalls.list` | `bitrix24.api.activityCalls.list` | `read` | Returns telephony calls bound to a single CRM item, with direction, duration, outcome, recording, and number. The list includes only calls: the method skips activities of other kinds, and they do not take up space on the page. |
| `activityCounters.list` | `bitrix24.api.activityCounters.list` | `read` | Returns the activity counters of the current user — the same ones the panel above the item list shows: how many inbound, planned, and other activities the user has. Counters let your app show how many activities are waiting for the user without going through the activities themselves. |
| `addresses.create` | `bitrix24.api.addresses.create` | `write` | Adds an address to a contact or company and returns the address ID. The address is stored in an owner's requisite: if there are no requisites, CRM creates a requisite to store the address. |
| `addresses.delete` | `bitrix24.api.addresses.delete` | `destructive` | Deletes a contact, company, or lead address. For a contact or company, the method deletes the address by its ID, and for a lead, it deletes the lead address by the lead ID. The requisite in which a contact or company address was stored remains after the address is deleted. |
| `addresses.get` | `bitrix24.api.addresses.get` | `read` | Returns a contact, company, or lead address. For a contact or company, the method retrieves the address by its ID, and for a lead, by the lead ID. |
| `addresses.list` | `bitrix24.api.addresses.list` | `read` | Returns the addresses of all contacts, companies, and leads in Bitrix24. The method is intended for exporting addresses: it does not check permissions for each owner, so only a Bitrix24 administrator can call it. CRM administrator permission is not enough for this method. |
| `addresses.update` | `bitrix24.api.addresses.update` | `write` | Updates the fields of a contact or company address. The method changes only the passed fields, and the others are retained. |
| `attachedFiles.get` | `bitrix24.api.attachedFiles.get` | `read` | Returns information about the attached file. |
| `automatedCalls.listVoices` | `bitrix24.api.automatedCalls.listVoices` | `read` | Returns a list of available voices for text-to-speech synthesis. |
| `automatedCalls.startWithSound` | `bitrix24.api.automatedCalls.startWithSound` | `destructive` | Initiates an auto-call and plays an MP3 file from a URL. This places a real call that can cost money. |
| `automatedCalls.startWithText` | `bitrix24.api.automatedCalls.startWithText` | `destructive` | Initiates an auto-call and plays the specified text to the recipient using speech synthesis. This places a real call that can cost money. |
| `availability.get` | `bitrix24.api.availability.get` | `read` | Retrieves the availability of users from the list. |
| `bankDetails.list` | `bitrix24.api.bankDetails.list` | `read` | Retrieves the bank details of all requisites of one contact or one company. Each bank detail contains requisiteId, the requisite it belongs to. |
| `calendarResources.create` | `bitrix24.api.calendarResources.create` | `write` | Adds a resource, something that clients book, such as a car or a specialist's office. The method only creates the resource. To let clients book it, select the resource in the settings of the CRM field of type resourcebooking in the lead or deal detail form. |
| `calendarResources.delete` | `bitrix24.api.calendarResources.delete` | `destructive` | Deletes a resource together with all its bookings. A deleted resource and its bookings cannot be restored. |
| `calendarResources.list` | `bitrix24.api.calendarResources.list` | `read` | Retrieves a list of all resources in Bitrix24. Resources deleted with calendarResources.delete are not included in the list. The method has no filtering, sorting, or pagination: it returns all resources in a single response and ignores the start parameter. |
| `calendarResources.update` | `bitrix24.api.calendarResources.update` | `destructive` | Changes the resource name. Every call also resets who has access: all employees can then edit the resource. |
| `calendars.create` | `bitrix24.api.calendars.create` | `destructive` | Adds a new calendar. The method does not check whether the user from ownerId exists or whether the caller has rights to their calendar. The access setting shares the calendar with other people. |
| `calendars.delete` | `bitrix24.api.calendars.delete` | `destructive` | Deletes a calendar along with all its events. A deleted calendar and its events cannot be restored. |
| `calendars.list` | `bitrix24.api.calendars.list` | `read` | Retrieves a list of calendars of the specified type and owner to which the user has the right to view event time. The method has no pagination. |
| `calendars.update` | `bitrix24.api.calendars.update` | `destructive` | Updates the calendar: it changes only the parameters that are passed. The method replaces the access object entirely. The calendar is identified only by the id parameter: the type and the owner are taken from the saved calendar, and the method checks rights by them. The access setting replaces who can see the calendar. |
| `calendarSettings.get` | `bitrix24.api.calendarSettings.get` | `read` | Retrieves the main calendar settings: the company's working hours, weekends and holidays, link templates, and meeting room parameters. Only an administrator of the Bitrix24 account can modify the main settings, in the interface. |
| `calendarSettings.getForUser` | `bitrix24.api.calendarSettings.getForUser` | `read` | Retrieves user calendar settings. |
| `calendarSettings.setForUser` | `bitrix24.api.calendarSettings.setForUser` | `write` | Sets user calendar settings for the current user. |
| `callbacks.start` | `bitrix24.api.callbacks.start` | `destructive` | Initiates a callback between an employee and a client. This places real calls that can cost money. |
| `callFollowupFields.list` | `bitrix24.api.callFollowupFields.list` | `read` | Returns a description of each Follow-up field, such as its name and type. |
| `callFollowups.get` | `bitrix24.api.callFollowups.get` | `read` | Returns the AI follow-up of one call: transcription, overview, summary and action items. Take callId from callFollowups.list. |
| `callFollowups.list` | `bitrix24.api.callFollowups.list` | `read` | Returns a list of follow-up calls for the specified period. A Follow-up is the AI-generated summary of a call, such as the meeting topic and the action items that came out of it. The list includes Bitrix24 calls and Bitrix24 Sync calls. |
| `callHistory.list` | `bitrix24.api.callHistory.list` | `read` | Returns a list of calls from telephony statistics. |
| `calls.attachTranscription` | `bitrix24.api.calls.attachTranscription` | `write` | Adds a transcription of the conversation to a completed call. |
| `calls.findCustomer` | `bitrix24.api.calls.findCustomer` | `read` | Returns CRM entities based on the client's phone number and the details of the responsible employee. For leads, the method returns only an active lead available to the current user. |
| `calls.finish` | `bitrix24.api.calls.finish` | `write` | Ends an external call, saves it in the statistics, and logs it in the CRM activity. |
| `calls.hide` | `bitrix24.api.calls.hide` | `write` | Hides the call card for a user or a list of users. |
| `calls.register` | `bitrix24.api.calls.register` | `write` | Registers an external call in Bitrix24. To create a CRM activity for the call, you must also call calls.finish. It can open a call card for the employee and create a lead. |
| `calls.show` | `bitrix24.api.calls.show` | `write` | Displays the call card to a user or a list of users. The card opens on their screen. |
| `chatDepartments.get` | `bitrix24.api.chatDepartments.get` | `read` | Retrieves data about departments by their ID identifiers. |
| `chatDepartments.listColleagues` | `bitrix24.api.chatDepartments.listColleagues` | `read` | Retrieves the list of colleagues for the current user. For a manager, the method will return a list of subordinates and all supervisors. |
| `chatDepartments.listEmployees` | `bitrix24.api.chatDepartments.listEmployees` | `read` | Retrieves a list of employees from the specified departments. |
| `chatDepartments.listManagers` | `bitrix24.api.chatDepartments.listManagers` | `read` | Retrieves a list of managers for the specified departments. |
| `chatDepartments.search` | `bitrix24.api.chatDepartments.search` | `read` | Performs a search for departments by their full name. |
| `chatProfiles.get` | `bitrix24.api.chatProfiles.get` | `read` | Retrieves data about the current user or a user by ID. |
| `chatProfiles.list` | `bitrix24.api.chatProfiles.list` | `read` | Returns data about users based on a list of identifiers — the entire list in a single call, without pagination. If the current user is an extranet user, the method will return data only for users from their extranet groups. User identifiers outside these groups will be skipped without error. |
| `chatProfiles.search` | `bitrix24.api.chatProfiles.search` | `read` | Allows you to search for users by first name, last name, job title, and department. |
| `chats.create` | `bitrix24.api.chats.create` | `destructive` | Creates a new chat. The people in USERS are added and see the chat. |
| `chats.get` | `bitrix24.api.chats.get` | `read` | Retrieves the chat ID. |
| `chats.getUnreadCounts` | `bitrix24.api.chats.getUnreadCounts` | `read` | Retrieves the counters for unread messages and notifications for the current user. |
| `chats.leave` | `bitrix24.api.chats.leave` | `destructive` | Removes the current user from the chat. |
| `chats.listSearchHistory` | `bitrix24.api.chats.listSearchHistory` | `read` | Returns a list of dialogs from the history of the last search. |
| `chats.mute` | `bitrix24.api.chats.mute` | `write` | Disables or enables notifications in the specified chat. |
| `chats.search` | `bitrix24.api.chats.search` | `read` | Performs a search for chats that the current user has access to. The search is conducted based on the title, first name, and last name of chat participants. Results are sorted in descending order of identifiers. |
| `chats.setOwner` | `bitrix24.api.chats.setOwner` | `destructive` | Changes the owner of the chat. |
| `chats.updateColor` | `bitrix24.api.chats.updateColor` | `write` | Updates the chat color for the mobile application. |
| `chats.updateTitle` | `bitrix24.api.chats.updateTitle` | `write` | Updates the chat title. |
| `chatUsers.create` | `bitrix24.api.chatUsers.create` | `destructive` | Adds users to a chat. |
| `chatUsers.delete` | `bitrix24.api.chatUsers.delete` | `destructive` | Excludes a participant from the chat. This removes data. |
| `chatUsers.list` | `bitrix24.api.chatUsers.list` | `read` | Returns a list of chat participant IDs. |
| `checklistItems.complete` | `bitrix24.api.checklistItems.complete` | `write` | Marks a checklist item as completed. The system sets the IS_COMPLETE field to Y and fills in the TOGGLED_BY and TOGGLED_DATE fields — who changed the item status and when. A repeated call for an already completed item does not change the data. |
| `checklistItems.create` | `bitrix24.api.checklistItems.create` | `write` | Adds a new checklist item to a task. You can check permissions for adding an item using checklistItems.isActionAllowed. People in MEMBERS are added to the task as participants or observers. |
| `checklistItems.delete` | `bitrix24.api.checklistItems.delete` | `destructive` | Removes a checklist item together with all its subitems. If you delete the root item with PARENT_ID = 0, the entire checklist is deleted. |
| `checklistItems.deleteAll` | `bitrix24.api.checklistItems.deleteAll` | `destructive` | Deletes all checklists of a task together with all their items, item participants, and files. |
| `checklistItems.get` | `bitrix24.api.checklistItems.get` | `read` | Retrieves the description of a checklist item by its identifier. |
| `checklistItems.isActionAllowed` | `bitrix24.api.checklistItems.isActionAllowed` | `read` | Checks whether an action is permitted for a checklist item in a task. Permissions are checked for the user on whose behalf the request is made: the webhook owner or the user for whom the application token was issued. |
| `checklistItems.list` | `bitrix24.api.checklistItems.list` | `read` | Retrieves a list of checklist items in a task. Items of all checklists and nesting levels are returned as a single flat list without pagination: the start parameter is ignored, and the response has no next or total fields. |
| `checklistItems.moveAfter` | `bitrix24.api.checklistItems.moveAfter` | `write` | Moves the checklist item ITEMID to a position after the item AFTERITEMID. Both items must belong to the same task TASKID. The items can be in different sublists, but after the move, ITEMID will receive the same PARENT_ID as AFTERITEMID. |
| `checklistItems.renew` | `bitrix24.api.checklistItems.renew` | `write` | Marks a completed checklist item as incomplete. The system sets the IS_COMPLETE field to N and fills in the TOGGLED_BY and TOGGLED_DATE fields — who changed the item status and when. A repeated call for an already incomplete item does not change the data. |
| `checklistItems.update` | `bitrix24.api.checklistItems.update` | `write` | Modifies an existing checklist item. You can check the permissions to modify the item using checklistItems.isActionAllowed. People in MEMBERS are added to the task as participants or observers. |
| `childTemplates.create` | `bitrix24.api.childTemplates.create` | `write` | Links templates to a parent template as child templates. |
| `childTemplates.delete` | `bitrix24.api.childTemplates.delete` | `write` | Unlinks templates from their parent templates; the templates themselves are not deleted. |
| `childTemplates.getIds` | `bitrix24.api.childTemplates.getIds` | `read` | Returns the identifiers of child templates for each passed template. |
| `childTemplates.list` | `bitrix24.api.childTemplates.list` | `read` | Returns the child templates of a template with pagination. |
| `childTemplates.listByIds` | `bitrix24.api.childTemplates.listByIds` | `read` | Returns templates by their identifiers together with the identifiers of their child templates. |
| `clientDetails.get` | `bitrix24.api.clientDetails.get` | `read` | Returns the client requisite and bank details selected in a CRM item: a deal, estimate, invoice, CRM document, or SPA item. These requisites are inserted into the item documents. |
| `clientDetails.set` | `bitrix24.api.clientDetails.set` | `write` | Selects the client requisite and bank details in a CRM item and returns the selected pair. The client is the company or contacts linked to the item. |
| `contacts.setPrimaryCompany` | `bitrix24.api.contacts.setPrimaryCompany` | `write` | Makes one of the companies already linked to a contact the primary company. |
| `customFieldOptions.create` | `bitrix24.api.customFieldOptions.create` | `write` | Adds an option to a custom list field and returns the option description. A list field stores a set of options from which the user selects a value, for example, the priorities "High", "Medium", and "Low". |
| `customFieldOptions.delete` | `bitrix24.api.customFieldOptions.delete` | `destructive` | Deletes an option from a custom list field. In items where this option was selected, the field keeps the ID of the deleted option. |
| `customFieldOptions.get` | `bitrix24.api.customFieldOptions.get` | `read` | Returns an option of a custom list field by ID. |
| `customFieldOptions.list` | `bitrix24.api.customFieldOptions.list` | `read` | Returns the options of a single custom list field. A list field stores a set of options from which the user selects a value, for example, the priorities "High", "Medium", and "Low". |
| `customFieldOptions.update` | `bitrix24.api.customFieldOptions.update` | `write` | Updates an option of a custom list field and returns the option description. |
| `customFields.create` | `bitrix24.api.customFields.create` | `write` | Creates a custom field for a CRM object type, for example, "Contract number", and returns its description. |
| `customFields.delete` | `bitrix24.api.customFields.delete` | `destructive` | Deletes a custom field of a CRM object type. |
| `customFields.get` | `bitrix24.api.customFields.get` | `read` | Returns the description of a custom field: its type, settings, and labels. |
| `customFields.list` | `bitrix24.api.customFields.list` | `read` | Returns the custom fields of an object type with their settings. |
| `customFields.update` | `bitrix24.api.customFields.update` | `write` | Updates the settings of a custom field and returns its description. |
| `dailyPlan.list` | `bitrix24.api.dailyPlan.list` | `read` | Retrieves task identifiers from the "Daily Plan" of the user on whose behalf the request is executed. To retrieve task data, use tasks.get. |
| `deals.convert` | `bitrix24.api.deals.convert` | `destructive` | Creates an invoice or estimate based on a deal and returns the ID and link of the created document. |
| `dialogMessages.list` | `bitrix24.api.dialogMessages.list` | `read` | Returns chat messages, including system messages. |
| `dialogMessages.search` | `bitrix24.api.dialogMessages.search` | `read` | Searches for messages in a chat by text and date. |
| `dialogs.get` | `bitrix24.api.dialogs.get` | `read` | Retrieves information about a chat. |
| `dialogs.read` | `bitrix24.api.dialogs.read` | `write` | Marks chat messages as read up to and including the specified one. The method marks messages as read only for the user on whose behalf it is called. |
| `dialogs.readAll` | `bitrix24.api.dialogs.readAll` | `write` | Marks all chats and notifications of the current user as read and removes the "unread" labels from chats. |
| `dialogs.showTyping` | `bitrix24.api.dialogs.showTyping` | `write` | Sends a "User is typing" indicator to the chat. |
| `dialogs.unread` | `bitrix24.api.dialogs.unread` | `write` | Marks chat messages as unread, starting from the specified one. |
| `dialogUsers.list` | `bitrix24.api.dialogUsers.list` | `read` | Returns detailed information about the participants in the dialog with pagination support. |
| `duplicates.merge` | `bitrix24.api.duplicates.merge` | `destructive` | Merges several CRM items of the same type into one. You choose the primary item yourself: it remains in CRM and receives the data of the other items, and the method deletes the other items. |
| `emails.get` | `bitrix24.api.emails.get` | `read` | Retrieves a CRM email by ID: its subject, direction, sender, recipients, text, and the CRM items it is bound to. You do not need to specify the object type the email is bound to. The method works only with emails: activities with providerId equal to CRM_EMAIL. |
| `emails.getThread` | `bitrix24.api.emails.getThread` | `read` | Retrieves the CRM email thread that includes the specified email. Each email in the thread contains the same fields and text as in emails.get. |
| `emails.list` | `bitrix24.api.emails.list` | `read` | Retrieves emails bound to a single CRM item: their subject, direction, sender, recipients, and, on request, email text. The <type> segment in the method name specifies the object type; the ownerId filter condition specifies the item. |
| `emails.reply` | `bitrix24.api.emails.reply` | `destructive` | Sends a reply to a CRM email and retains it as a new email in the same thread with the same CRM item bindings. Sends the email to the recipients immediately and returns the new email in the same format as emails.get. |
| `emails.send` | `bitrix24.api.emails.send` | `destructive` | Sends an email from a CRM item and retains it as an activity of that item. |
| `emailTemplateFields.list` | `bitrix24.api.emailTemplateFields.list` | `read` | Returns the list of available CRM email template fields. |
| `emailTemplates.get` | `bitrix24.api.emailTemplates.get` | `read` | Returns a CRM email template by its id. |
| `emailTemplates.list` | `bitrix24.api.emailTemplates.list` | `read` | Returns the CRM email templates that the user can use in emails sent from items of the specified type. |
| `estimates.convert` | `bitrix24.api.estimates.convert` | `destructive` | Creates a deal based on an estimate and returns the deal ID. |
| `estimateStages.create` | `bitrix24.api.estimateStages.create` | `write` | Adds a stage for estimates. Estimates share one set of stages, so no categoryId is needed. |
| `estimateStages.delete` | `bitrix24.api.estimateStages.delete` | `destructive` | Deletes an estimate stage. Only a stage without estimates can be deleted. |
| `estimateStages.get` | `bitrix24.api.estimateStages.get` | `read` | Returns one estimate stage by ID. |
| `estimateStages.list` | `bitrix24.api.estimateStages.list` | `read` | Returns the estimate stages in order. Estimates share one set of stages. |
| `estimateStages.replace` | `bitrix24.api.estimateStages.replace` | `destructive` | Replaces the whole set of in-progress estimate stages. Stages left out are removed. |
| `estimateStages.update` | `bitrix24.api.estimateStages.update` | `write` | Updates an estimate stage and returns its fields. |
| `events.create` | `bitrix24.api.events.create` | `write` | Adds an event to a calendar without inviting anyone. Use events.createWithAttendees to invite people. Give from or from_ts, and to or to_ts. section is only needed when auto_detect_section is N. |
| `events.createWithAttendees` | `bitrix24.api.events.createWithAttendees` | `destructive` | Adds an event and invites the people in attendees. Give from or from_ts, and to or to_ts. section is only needed when auto_detect_section is N. |
| `events.delete` | `bitrix24.api.events.delete` | `destructive` | Deletes an event. |
| `events.get` | `bitrix24.api.events.get` | `read` | Retrieves information about a calendar event by its identifier. |
| `events.list` | `bitrix24.api.events.list` | `read` | Retrieves a list of calendar events. |
| `events.listUpcoming` | `bitrix24.api.events.listUpcoming` | `read` | Retrieves a list of upcoming events. |
| `events.update` | `bitrix24.api.events.update` | `destructive` | Updates an existing event. Attendees may be notified. |
| `exceptionFields.list` | `bitrix24.api.exceptionFields.list` | `read` | Returns descriptions of the CRM exceptions list entry fields: the type, whether the field is required, and whether it can be used for filtering and sorting. |
| `exceptions.create` | `bitrix24.api.exceptions.create` | `destructive` | Adds a phone number or email address to the CRM exceptions list. CRM then ignores contact from it. |
| `exceptions.delete` | `bitrix24.api.exceptions.delete` | `destructive` | Deletes a phone number or email address from the CRM exceptions list. |
| `exceptions.excludeEntity` | `bitrix24.api.exceptions.excludeEntity` | `destructive` | Adds the phone numbers and email addresses of a lead, deal, contact, company, or estimate to the CRM exceptions list. CRM then ignores contact from them. |
| `exceptions.list` | `bitrix24.api.exceptions.list` | `read` | Returns phone numbers and email addresses from the CRM exceptions list. You can select entries by type, by part of the phone number, address, or comment, and by the date they were added. |
| `favoriteTasks.create` | `bitrix24.api.favoriteTasks.create` | `write` | Adds a task to the current user's Favorites. |
| `favoriteTasks.remove` | `bitrix24.api.favoriteTasks.remove` | `write` | Removes a task from the current user's Favorites. |
| `fields.list` | `bitrix24.api.fields.list` | `read` | Returns a list of available fields of a CRM object type with their attributes: whether a field can be edited, used for filtering, and used for sorting. |
| `files.copyTo` | `bitrix24.api.files.copyTo` | `write` | Copies a file to the specified folder. If the target folder already contains a file with the same name, the method returns the DISK_OBJ_22000 error and does not create a copy. |
| `files.delete` | `bitrix24.api.files.delete` | `destructive` | Permanently deletes a file. If you want to move the file to the trash, use files.trash. |
| `files.download` | `bitrix24.api.files.download` | `read` | Downloads a Drive file of up to 25 MB. For a file attached to a task or comment, get its OBJECT_ID from attachedFiles.get first. |
| `files.get` | `bitrix24.api.files.get` | `read` | Returns data about a file. If the user has no permissions for the Drive folder, the method checks the file attachments. The file is returned if the user can see at least one object it is attached to, such as a task or a chat message. |
| `files.listVersions` | `bitrix24.api.files.listVersions` | `read` | Returns a list of file versions. Versions are returned in descending order of creation date. |
| `files.moveTo` | `bitrix24.api.files.moveTo` | `write` | Moves a file to the specified folder. |
| `files.rename` | `bitrix24.api.files.rename` | `write` | Renames a file. |
| `files.restore` | `bitrix24.api.files.restore` | `write` | Restores a file from the trash. |
| `files.restoreFromVersion` | `bitrix24.api.files.restoreFromVersion` | `destructive` | Restores a file from a specific version. The contents of the selected version are saved as a new current version of the file. The version history is preserved. In the response, the GLOBAL_CONTENT_VERSION field shows the file content revision number and increases after the restore. |
| `files.search` | `bitrix24.api.files.search` | `read` | Finds files and folders on Drive by a text query. The search works through an index that covers the names of files and folders, and for documents it also covers the text inside the file. The method does not find objects in the trash. |
| `files.trash` | `bitrix24.api.files.trash` | `destructive` | Moves a file to the trash. Calling the method again for a file that is already in the trash succeeds and does not create a new deletion record. How long the file remains in the trash depends on the Bitrix24 settings. |
| `files.upload` | `bitrix24.api.files.upload` | `write` | Uploads a file of up to 25 MB to a Drive folder. Find the folder with folders.listChildren or storage.listChildren. |
| `files.uploadToStorage` | `bitrix24.api.files.uploadToStorage` | `write` | Uploads a file of up to 25 MB to the top level of a storage. Find it with storage.list. |
| `files.uploadVersion` | `bitrix24.api.files.uploadVersion` | `write` | Uploads a new version of a file. Earlier versions stay in the history. |
| `fileVersions.get` | `bitrix24.api.fileVersions.get` | `read` | Returns the version of a file. |
| `folders.copyTo` | `bitrix24.api.folders.copyTo` | `write` | Copies a folder and its contents to the specified folder. Nested files and folders without read or download permission are skipped along with their contents; the rest are copied. The response does not report skipped objects. The response contains only the new root folder object of the copy. |
| `folders.create` | `bitrix24.api.folders.create` | `write` | Creates a subfolder. It takes the access of the folder it is in. Use folders.shareToUser to give someone access. |
| `folders.createInStorage` | `bitrix24.api.folders.createInStorage` | `write` | Creates a folder in the root of the storage. It takes the access of the folder it is in. Use folders.shareToUser to give someone access. |
| `folders.delete` | `bitrix24.api.folders.delete` | `destructive` | Permanently deletes a folder and all its contents. If you want to move the folder to the trash, use folders.trash. |
| `folders.get` | `bitrix24.api.folders.get` | `read` | Returns data about a folder. |
| `folders.listAccessLevels` | `bitrix24.api.folders.listAccessLevels` | `read` | Returns a list of available access levels. Use the obtained access level identifiers to set permissions on files during their upload. |
| `folders.listChildren` | `bitrix24.api.folders.listChildren` | `read` | Returns a list of files and folders located in the folder. |
| `folders.moveTo` | `bitrix24.api.folders.moveTo` | `write` | Moves a folder and all its contents to the specified folder. |
| `folders.rename` | `bitrix24.api.folders.rename` | `write` | Renames a folder. |
| `folders.restore` | `bitrix24.api.folders.restore` | `write` | Restores a folder from the trash. |
| `folders.shareToUser` | `bitrix24.api.folders.shareToUser` | `destructive` | Assigns access permissions to a folder. |
| `folders.trash` | `bitrix24.api.folders.trash` | `destructive` | Moves a folder to the trash. |
| `history.list` | `bitrix24.api.history.list` | `read` | Returns records about changes to the fields of CRM items — the same records as on the "History" tab of the item card. |
| `itemActivities.list` | `bitrix24.api.itemActivities.list` | `read` | Returns activities bound to a single CRM item. The list includes activities with any binding to the item, and each activity is returned with all its bindings. Document and call list activities are not included in the list. |
| `items.addFieldValue` | `bitrix24.api.items.addFieldValue` | `write` | Adds a single value to a multiple field of a CRM item and keeps the values already in the field. The items.update writes a multiple field as a whole: to add a value, you need to pass the entire new list. |
| `items.copy` | `bitrix24.api.items.copy` | `write` | Creates a copy of a CRM item and returns the ID of the copy. CRM automation rules can run. Use items.share for who can see it. |
| `items.count` | `bitrix24.api.items.count` | `read` | Returns the number of CRM items that match a filter. For leads, deals, estimates, invoices, and SPAs, the method also calculates the total amount of items in the accounting currency, and for deals, the average amount as well. |
| `items.create` | `bitrix24.api.items.create` | `write` | Creates a CRM item and returns its ID. CRM automation rules can run and may contact the client. Use items.share for who can see it. |
| `items.delete` | `bitrix24.api.items.delete` | `destructive` | Deletes a CRM item by ID. |
| `items.deleteFieldValue` | `bitrix24.api.items.deleteFieldValue` | `destructive` | Removes a single value from a multiple field of a CRM item. The other values of the field are kept. |
| `items.get` | `bitrix24.api.items.get` | `read` | Returns the fields of a CRM item by ID. |
| `items.list` | `bitrix24.api.items.list` | `read` | Returns a list of CRM items with filtering, sorting, and pagination. The list includes only the items the user can view. The method skips items the user has no access to without returning an error. |
| `items.setPrimaryContact` | `bitrix24.api.items.setPrimaryContact` | `write` | Makes one of the contacts already linked to a CRM item the primary contact. The primary contact is the one whose ID the item returns in the contactId field. All linked contacts are listed in the contactsId field. |
| `items.share` | `bitrix24.api.items.share` | `destructive` | Changes who can see a CRM record: opened makes it available to all users, and observersId replaces its observers. |
| `items.update` | `bitrix24.api.items.update` | `write` | Updates the fields of an existing CRM item. Only the fields you send change. Moving to another stage can run automation rules that contact the client. Read the record again to confirm. Use items.share for who can see it. |
| `leadAddresses.set` | `bitrix24.api.leadAddresses.set` | `write` | Sets a lead address. A lead has one address without a type or a separate ID, so the method both creates and updates it. The method changes only the passed fields, and the others are retained. A lead address is returned by addresses.get and deleted by addresses.delete. |
| `leads.convert` | `bitrix24.api.leads.convert` | `destructive` | Converts a lead: creates a deal, contact, or company from it, or binds an existing contact and company. The method works the same way as conversion in the lead card and returns the created and bound items. stageId is CONVERTED, stageSemanticId is S. |
| `leads.disable` | `bitrix24.api.leads.disable` | `destructive` | Switches CRM to the simple mode without leads and returns the new mode. |
| `leads.enable` | `bitrix24.api.leads.enable` | `destructive` | Switches CRM to the classic mode with leads and returns the new mode. |
| `leads.isEnabled` | `bitrix24.api.leads.isEnabled` | `read` | Reports which mode CRM works in: the classic mode with leads or the simple mode without leads. |
| `lines.create` | `bitrix24.api.lines.create` | `write` | Adds an external line. |
| `lines.delete` | `bitrix24.api.lines.delete` | `destructive` | Removes an external line. |
| `lines.getDefaultOutgoing` | `bitrix24.api.lines.getDefaultOutgoing` | `read` | Returns the identifier of the current default outgoing line. |
| `lines.list` | `bitrix24.api.lines.list` | `read` | Returns a list of external lines. |
| `lines.listOutgoing` | `bitrix24.api.lines.listOutgoing` | `read` | Returns a list of available outgoing lines. The response keys are LINE_ID values for lines.setDefaultOutgoing and for the FROM_LINE parameter of call methods. |
| `lines.setDefaultOutgoing` | `bitrix24.api.lines.setDefaultOutgoing` | `destructive` | Sets the default outgoing line. Everyone calls out from this number. |
| `lines.update` | `bitrix24.api.lines.update` | `write` | Modifies the parameters of an external line. |
| `meetingStatus.get` | `bitrix24.api.meetingStatus.get` | `read` | Retrieves the participation status of the current user in the event. |
| `meetingStatus.set` | `bitrix24.api.meetingStatus.set` | `destructive` | Sets the participation status in an event for the current user. |
| `messages.delete` | `bitrix24.api.messages.delete` | `destructive` | Removes a message. |
| `messages.like` | `bitrix24.api.messages.like` | `write` | Sets or removes the "Like" mark for a message. |
| `messages.runBotCommand` | `bitrix24.api.messages.runBotCommand` | `destructive` | Sends a command to a chat bot on behalf of the current user in the context of a message, the same way as clicking a keyboard button with the COMMAND parameter. |
| `messages.send` | `bitrix24.api.messages.send` | `destructive` | Sends a message to a chat. People in the chat receive it at once. |
| `messages.share` | `bitrix24.api.messages.share` | `destructive` | Creates a chat, a task, a feed post, or a calendar event from a message. For example, you can turn a colleague's request in a chat into a task right away. |
| `messages.update` | `bitrix24.api.messages.update` | `destructive` | Modifies the text and parameters of an already sent message. |
| `myCompanies.getBasics` | `bitrix24.api.myCompanies.getBasics` | `read` | Returns the basic data of my company by ID: the name, phone numbers, email addresses, requisites, and bank details. |
| `myCompanies.getDefault` | `bitrix24.api.myCompanies.getDefault` | `read` | Returns the ID of the default my company. CRM uses it as the seller in invoices and documents when no company is selected. If no default my company is set, or the assigned company is no longer in the "My companies" list, the method returns the first my company in ascending order of id. |
| `myCompanies.listBasics` | `bitrix24.api.myCompanies.listBasics` | `read` | Returns a list of my companies with their basic data: the name, phone numbers, email addresses, requisites, and bank details. |
| `myCompanies.setDefault` | `bitrix24.api.myCompanies.setDefault` | `destructive` | Makes the my company with the specified id the default one. CRM uses the default company as the seller in invoices and documents when no company is selected. A repeated call with a my company that is already the default one succeeds and changes nothing. |
| `myCompanyDetails.get` | `bitrix24.api.myCompanyDetails.get` | `read` | Returns the requisite and bank details of my company, the seller, selected in a deal or invoice. These requisites are inserted into the item documents. |
| `myCompanyDetails.set` | `bitrix24.api.myCompanyDetails.set` | `write` | Selects my company requisite and bank details in a deal or invoice and returns the selected pair. Only a requisite of the my company specified in the myCompanyId field of the item can be selected. |
| `notifications.answer` | `bitrix24.api.notifications.answer` | `destructive` | Sends a text quick response to a notification of the current user. |
| `notifications.confirm` | `bitrix24.api.notifications.confirm` | `destructive` | Clicks a button in a notification of the current user and deletes that notification. The button can approve or reject a request. |
| `notifications.delete` | `bitrix24.api.notifications.delete` | `destructive` | Removes a notification by ID or by tags TAG and SUB_TAG. |
| `notifications.list` | `bitrix24.api.notifications.list` | `read` | Returns the current user's notifications page by page. |
| `notifications.listTypes` | `bitrix24.api.notifications.listTypes` | `read` | Returns the notification types of the Bitrix24 account, grouped by module. |
| `notifications.markAllRead` | `bitrix24.api.notifications.markAllRead` | `write` | Marks all notifications of the current user as read. |
| `notifications.markListRead` | `bitrix24.api.notifications.markListRead` | `write` | Marks a list of notifications as read or unread. |
| `notifications.search` | `bitrix24.api.notifications.search` | `read` | Searches the current user's notifications by text, type, date, and author. |
| `notifications.sendPersonal` | `bitrix24.api.notifications.sendPersonal` | `destructive` | Sends a personal notification on behalf of the current user. |
| `notifications.sendSystem` | `bitrix24.api.notifications.sendSystem` | `destructive` | Sends a system notification to a user. |
| `notifications.setRead` | `bitrix24.api.notifications.setRead` | `write` | Marks the current user's notifications as read or unread. Without ONLY_CURRENT set to Y, every later notification changes too. ID 0 changes them all: to read, or to unread when ACTION is N. |
| `openChannelChats.get` | `bitrix24.api.openChannelChats.get` | `read` | Returns an Open Channel chat bound to a CRM item: direction, Open Channel, channel, session, chat, and client rating. The method does not return activities of other kinds, such as calls and meetings. |
| `openChannelChats.list` | `bitrix24.api.openChannelChats.list` | `read` | Returns Open Channel chats bound to a single CRM item, with the Open Channel, channel, session, chat, and client rating. The list includes only Open Channel chats: the method skips activities of other kinds, and they do not take up space on the page. |
| `permissionFields.list` | `bitrix24.api.permissionFields.list` | `read` | Returns a list of the response fields of permissions.get, which returns the current user's permissions for a CRM item. |
| `permissions.get` | `bitrix24.api.permissions.get` | `read` | Returns the current user's permissions for a CRM item: whether the user can update and delete the item and which stages they can move it to. |
| `phoneUsers.activate` | `bitrix24.api.phoneUsers.activate` | `destructive` | Sets a flag indicating the presence of a SIP device for an employee. |
| `phoneUsers.deactivate` | `bitrix24.api.phoneUsers.deactivate` | `destructive` | Clears the employee's SIP device indicator. |
| `pipelines.create` | `bitrix24.api.pipelines.create` | `write` | Creates a pipeline for a CRM object type and returns its ID. |
| `pipelines.delete` | `bitrix24.api.pipelines.delete` | `destructive` | Deletes a pipeline together with its stages. Only an empty pipeline can be deleted. First move the items to another pipeline with items.update or delete them with items.delete. |
| `pipelines.get` | `bitrix24.api.pipelines.get` | `read` | Returns the fields of a single pipeline by its ID. |
| `pipelines.list` | `bitrix24.api.pipelines.list` | `read` | Returns the pipelines of a CRM object type. The list includes only the pipelines whose items the user can read. The method skips other pipelines without an error. |
| `pipelines.update` | `bitrix24.api.pipelines.update` | `write` | Updates the name, order, and default flag of an existing pipeline. |
| `presence.endAway` | `bitrix24.api.presence.endAway` | `write` | Disables the automatic "Away" status for the current user. |
| `presence.get` | `bitrix24.api.presence.get` | `read` | Returns the status of the current user. |
| `presence.set` | `bitrix24.api.presence.set` | `write` | Sets the current user's status. The call also clears the "Away" status if it was enabled by presence.startAway. |
| `presence.startAway` | `bitrix24.api.presence.startAway` | `write` | Enables the automatic status "Away" for the current user. |
| `products.create` | `bitrix24.api.products.create` | `write` | Adds one product item to a CRM item and returns its ID. The item amount is recalculated from the product items unless it was set manually. |
| `products.delete` | `bitrix24.api.products.delete` | `destructive` | Deletes a product item from a CRM item. The item amount is recalculated from the remaining product items unless it was set manually. |
| `products.get` | `bitrix24.api.products.get` | `read` | Returns a product item by ID. |
| `products.getAvailableForPayment` | `bitrix24.api.products.getAvailableForPayment` | `read` | Returns the product items of a CRM item that are not yet included in payments. In the quantity field, the method returns the quantity remaining to be paid rather than the product item quantity. |
| `products.list` | `bitrix24.api.products.list` | `read` | Returns the product items of one CRM item. |
| `products.replace` | `bitrix24.api.products.replace` | `destructive` | Replaces the entire set of product items of a CRM item with the passed set and returns the product items the item ends up with. Product items that are not in the set are deleted. An empty set deletes all product items of the item. |
| `products.update` | `bitrix24.api.products.update` | `write` | Updates the fields of a product item and returns the product item after the write. The method changes only the passed fields, and the product item ID stays the same. |
| `recentChats.hide` | `bitrix24.api.recentChats.hide` | `write` | Removes a dialog from the list of recent chats for the current user. You can retrieve the list of recent chats using recentChats.listRecent. |
| `recentChats.list` | `bitrix24.api.recentChats.list` | `read` | Retrieves a list of the user's recent conversations with pagination support. |
| `recentChats.listRecent` | `bitrix24.api.recentChats.listRecent` | `read` | Retrieves a list of the user's recent chats. The method returns chats updated in the last 30 days as a single array, without pagination. To refresh a list you have already loaded, pass LAST_SYNC_DATE: the method returns only the changes since that date, but no older than 7 days. |
| `recentChats.pin` | `bitrix24.api.recentChats.pin` | `write` | Pins or unpins a conversation at the top of the user's chat list. |
| `recentChats.unread` | `bitrix24.api.recentChats.unread` | `write` | Sets or removes the "unread" label on a chat — in the interface, this is "Mark to read later". |
| `recurringItems.create` | `bitrix24.api.recurringItems.create` | `destructive` | Creates a recurring item template and returns its ID. Bitrix24 automatically creates deals, invoices, or SPA items on the template schedule. A template is created active: the schedule starts working immediately. Bitrix24 then creates new deals or invoices on the schedule and can email them to clients. |
| `recurringItems.delete` | `bitrix24.api.recurringItems.delete` | `destructive` | Deletes a recurring item template. Items already created from the template remain. To only stop the schedule and retain the template, pass isActive: false to recurringItems.update. |
| `recurringItems.expose` | `bitrix24.api.recurringItems.expose` | `destructive` | Immediately creates one item from a recurring item template, without waiting for the schedule, and returns the ID of the new item. The method also works for a paused template. Each call creates a new item and increments the template's createdCount counter. |
| `recurringItems.get` | `bitrix24.api.recurringItems.get` | `read` | Returns a recurring item template by ID: the item fields, the schedule, the settings for new items, and the schedule status. |
| `recurringItems.list` | `bitrix24.api.recurringItems.list` | `read` | Returns recurring item templates of a single object type with filtering, sorting, and pagination. Only templates are included in the list. Items created from templates are returned by items.list. |
| `recurringItems.update` | `bitrix24.api.recurringItems.update` | `destructive` | Updates a recurring item template: the item fields, the schedule, and the settings for new items. With isActive, the method pauses and resumes the schedule. Bitrix24 then creates new deals or invoices on the schedule and can email them to clients. |
| `recycleBin.list` | `bitrix24.api.recycleBin.list` | `read` | Returns CRM Recycle Bin records about deleted deals, leads, contacts, companies, and SPA items. |
| `recycleBin.restore` | `bitrix24.api.recycleBin.restore` | `write` | Restores a deleted CRM item from the Recycle Bin by the Recycle Bin record ID. |
| `recycleBinFields.list` | `bitrix24.api.recycleBinFields.list` | `read` | Returns a list of available CRM Recycle Bin record fields. |
| `repeatSaleSegmentFields.list` | `bitrix24.api.repeatSaleSegmentFields.list` | `read` | Returns the list of available repeat sales segment fields. |
| `repeatSaleSegments.list` | `bitrix24.api.repeatSaleSegments.list` | `read` | Returns the segments of CRM repeat sales scripts. |
| `requiredFields.clear` | `bitrix24.api.requiredFields.clear` | `write` | Removes the field requirement in a pipeline: after the call, the requirement mode is none. |
| `requiredFields.get` | `bitrix24.api.requiredFields.get` | `read` | Returns the field requirement configuration: the mode and the stages at which the field is required. |
| `requiredFields.set` | `bitrix24.api.requiredFields.set` | `write` | Makes a field required in the entire pipeline or at selected stages and returns the new configuration. For example, if the "Contract number" field is required at the "Approval" stage, an item cannot be moved to this stage in the card while the field is empty. |
| `requisiteAddresses.create` | `bitrix24.api.requisiteAddresses.create` | `write` | Adds an address to a requisite of a contact or company and returns the pair of requisiteId and typeId that identifies the address in other methods. |
| `requisiteAddresses.delete` | `bitrix24.api.requisiteAddresses.delete` | `destructive` | Deletes the requisite address of the specified type. The requisite and its other addresses remain. |
| `requisiteAddresses.get` | `bitrix24.api.requisiteAddresses.get` | `read` | Retrieves the requisite address of the specified type. |
| `requisiteAddresses.list` | `bitrix24.api.requisiteAddresses.list` | `read` | Retrieves the addresses of one requisite of a contact or company. |
| `requisiteAddresses.update` | `bitrix24.api.requisiteAddresses.update` | `write` | Updates the fields of a requisite address. The method changes only the fields you pass. |
| `requisiteBankDetails.create` | `bitrix24.api.requisiteBankDetails.create` | `write` | Adds a bank detail — a bank account, a bank code, a bank — to a requisite of a contact or company. The method returns the created bank detail. |
| `requisiteBankDetails.delete` | `bitrix24.api.requisiteBankDetails.delete` | `destructive` | Deletes a bank detail. The requisite it belonged to remains. |
| `requisiteBankDetails.get` | `bitrix24.api.requisiteBankDetails.get` | `read` | Retrieves a bank detail by ID. |
| `requisiteBankDetails.list` | `bitrix24.api.requisiteBankDetails.list` | `read` | Retrieves the bank details of one requisite of a contact or company. The bank details of all requisites of a contact or company are returned by bankDetails.list. |
| `requisiteBankDetails.update` | `bitrix24.api.requisiteBankDetails.update` | `write` | Updates the fields of a bank detail and returns it after saving. The method changes only the fields you pass. |
| `requisites.create` | `bitrix24.api.requisites.create` | `write` | Adds a requisite to a contact or company and returns its ID. |
| `requisites.delete` | `bitrix24.api.requisites.delete` | `destructive` | Deletes a requisite of a contact or company together with its addresses and bank details. If the requisite was selected in a deal, invoice, or another item, the selection is cleared: clientDetails.get returns requisiteId: null. |
| `requisites.get` | `bitrix24.api.requisites.get` | `read` | Returns a requisite of a contact or company by ID, optionally with its addresses and bank details. |
| `requisites.list` | `bitrix24.api.requisites.list` | `read` | Returns the requisites of one contact or one company. |
| `requisites.update` | `bitrix24.api.requisites.update` | `write` | Updates the fields of a contact or company requisite. The method changes only the passed fields. |
| `requisiteTemplates.get` | `bitrix24.api.requisiteTemplates.get` | `read` | Returns a requisite template by ID together with its fields. The fields show what can be filled in for a requisite with this template. The owner type in the method name affects only the isDefault flag. |
| `requisiteTemplates.list` | `bitrix24.api.requisiteTemplates.list` | `read` | Returns all active requisite templates together with their fields. The template ID is passed in presetId when creating a requisite. The owner type in the method name affects only the isDefault flag. |
| `resourceBookings.list` | `bitrix24.api.resourceBookings.list` | `read` | Retrieves resource bookings. |
| `settingFields.list` | `bitrix24.api.settingFields.list` | `read` | Returns the list of available CRM setting fields. |
| `settings.get` | `bitrix24.api.settings.get` | `read` | Returns a CRM setting by its id identifier: the current value and the schema of allowed values. |
| `settings.list` | `bitrix24.api.settings.list` | `read` | Returns the CRM settings available to the user, with their current values and a schema of allowed values. |
| `settings.set` | `bitrix24.api.settings.set` | `destructive` | Updates the value of a single CRM setting and returns the setting with the new value. |
| `smartProcesses.create` | `bitrix24.api.smartProcesses.create` | `write` | Creates an SPA type and returns its entityTypeId. Its pipelines are not opened to everyone. smartProcesses.update can change that for new ones. |
| `smartProcesses.delete` | `bitrix24.api.smartProcesses.delete` | `destructive` | Deletes an SPA type by its entityTypeId. |
| `smartProcesses.get` | `bitrix24.api.smartProcesses.get` | `read` | Returns the settings of an SPA type by its entityTypeId. |
| `smartProcesses.list` | `bitrix24.api.smartProcesses.list` | `read` | Returns SPA types with filtering, sorting, and pagination. |
| `smartProcesses.update` | `bitrix24.api.smartProcesses.update` | `destructive` | Updates the settings of an SPA type by its entityTypeId. Fields you turn off disappear from every item of this type. |
| `smartProcessFields.list` | `bitrix24.api.smartProcessFields.list` | `read` | Returns descriptions of SPA type fields: the data type and flags showing whether a field can be passed when writing, filtered by, and sorted by. |
| `smsFields.list` | `bitrix24.api.smsFields.list` | `read` | Returns the list of SMS fields of a CRM item with their flags: which fields are required when sending and saving, which can be passed, and which can be used for filtering and sorting. |
| `smsMessages.create` | `bitrix24.api.smsMessages.create` | `write` | Saves as an activity of a CRM item an SMS that has already been sent by other means, for example, through an external messaging service. The method itself does not send the message. |
| `smsMessages.get` | `bitrix24.api.smsMessages.get` | `read` | Returns an SMS bound to a CRM item: the text, recipient number, channel, sender, and delivery status. |
| `smsMessages.getSendConfig` | `bitrix24.api.smsMessages.getSendConfig` | `read` | Returns the SMS channels with their sender numbers, the recipients with phone numbers, and the channel used by default. |
| `smsMessages.list` | `bitrix24.api.smsMessages.list` | `read` | Returns SMS messages bound to a single CRM item, with the text, recipient number, channel, and delivery status. |
| `smsMessages.send` | `bitrix24.api.smsMessages.send` | `destructive` | Sends an SMS to a client from a CRM item and saves it as an activity of that item. Sends the message through the selected channel immediately and returns it in the same format as smsMessages.get. |
| `stageHistory.list` | `bitrix24.api.stageHistory.list` | `read` | Returns transitions of CRM items through stages and pipelines: each record contains the new stage and the stage from which the item moved. |
| `stages.create` | `bitrix24.api.stages.create` | `write` | Adds a stage to a pipeline and returns its fields together with the ID. |
| `stages.delete` | `bitrix24.api.stages.delete` | `destructive` | Deletes a stage from a pipeline. Only a stage that has no items can be deleted. If the stage has items, move them to another stage: specify it in the stageId field with items.update. Or delete the items with items.delete. |
| `stages.get` | `bitrix24.api.stages.get` | `read` | Returns the fields of a single pipeline stage by its ID. |
| `stages.list` | `bitrix24.api.stages.list` | `read` | Returns the stages of a single pipeline in their order. |
| `stages.replace` | `bitrix24.api.stages.replace` | `destructive` | Replaces the whole set of in-progress stages of a pipeline. Stages left out are removed. |
| `stages.update` | `bitrix24.api.stages.update` | `write` | Updates the name, color, description, group, or position of a stage in a pipeline. |
| `storage.get` | `bitrix24.api.storage.get` | `read` | Returns storage data. |
| `storage.list` | `bitrix24.api.storage.list` | `read` | Returns a list of available storages. |
| `storage.listChildren` | `bitrix24.api.storage.listChildren` | `read` | Returns a list of files and folders located in the root of the storage. |
| `storage.listTypes` | `bitrix24.api.storage.listTypes` | `read` | Returns a list of storage types. |
| `syncCallFollowupFields.list` | `bitrix24.api.syncCallFollowupFields.list` | `read` | Returns a list of available Bitrix24 Sync call Follow-up fields. For each field, the method returns a description, such as its name and type. |
| `syncCallFollowups.get` | `bitrix24.api.syncCallFollowups.get` | `read` | Returns the AI follow-up of one Bitrix24 Sync call: transcription, overview, summary and action items. Take callId from syncCallFollowups.list. |
| `syncCallFollowups.list` | `bitrix24.api.syncCallFollowups.list` | `read` | Returns a list of Bitrix24 Sync call Follow-ups for the specified period. A regular user receives Follow-ups of the calls they spoke in or whose chat they belong to. |
| `taskDependencies.create` | `bitrix24.api.taskDependencies.create` | `write` | Creates a dependency between two tasks in the Gantt chart: the taskIdTo task becomes dependent on the taskIdFrom task. |
| `taskDependencies.delete` | `bitrix24.api.taskDependencies.delete` | `destructive` | Deletes a dependency between two tasks in the Gantt chart. The tasks themselves are not changed. |
| `taskFields.get` | `bitrix24.api.taskFields.get` | `read` | Returns the description of a task field by name. |
| `taskFields.list` | `bitrix24.api.taskFields.list` | `read` | Returns a list of available task fields. |
| `taskFlowMembers.list` | `bitrix24.api.taskFlowMembers.list` | `read` | Returns the employees of the flow team. |
| `taskFlows.activate` | `bitrix24.api.taskFlows.activate` | `destructive` | Switches a flow to the opposite state: an enabled flow is disabled, and a disabled flow is enabled. You cannot set a specific state. A disabled flow does not assign assignees to new tasks. |
| `taskFlows.create` | `bitrix24.api.taskFlows.create` | `write` | Creates a flow. A flow belongs to a group, and a new group is created when groupId is left out. taskCreators says who may add tasks, up to everyone in the company, and the notify settings send messages to the performer or the flow administrator. |
| `taskFlows.delete` | `bitrix24.api.taskFlows.delete` | `destructive` | Deletes a flow by its identifier. Deletion is irreversible: the flow is not moved to the Recycle Bin. The flow's tasks remain in the flow group with the same assignees, but their flowId field becomes empty. The method does not delete the flow group. |
| `taskFlows.get` | `bitrix24.api.taskFlows.get` | `read` | Returns flow data by its identifier. |
| `taskFlows.nameExists` | `bitrix24.api.taskFlows.nameExists` | `read` | Checks whether Bitrix24 already has a flow with this name. A flow name must be unique, so check it before creating or renaming a flow. The method is case-insensitive: it treats Sales flow and sales flow as the same name. |
| `taskFlows.pin` | `bitrix24.api.taskFlows.pin` | `write` | Pins a flow in the list of flows or unpins a flow that is already pinned. Only the user who called the method sees the pin: the list does not change for others. |
| `taskFlows.update` | `bitrix24.api.taskFlows.update` | `destructive` | Modifies the flow. |
| `taskGanttLinks.list` | `bitrix24.api.taskGanttLinks.list` | `read` | Returns a list of outgoing Gantt links for a task. Start-Start, Start-Finish, Finish-Start, or Finish-Finish. The method does not create or delete links. To create links, use taskDependencies.create. |
| `taskHistory.list` | `bitrix24.api.taskHistory.list` | `read` | Retrieves the history of changes for a task: who changed which field and when, with the values before and after the change. |
| `taskMessageFields.list` | `bitrix24.api.taskMessageFields.list` | `read` | Returns a list of available fields for a task chat message. |
| `taskMessages.send` | `bitrix24.api.taskMessages.send` | `destructive` | Sends a new message to the task chat. |
| `taskResults.addFromChatMessage` | `bitrix24.api.taskResults.addFromChatMessage` | `write` | Creates a result from a message in the task chat. If the result author is not a task participant, for example, an administrator, Bitrix24 adds them to the observers. Calling the method again with the same messageId creates another result. |
| `taskResults.addFromComment` | `bitrix24.api.taskResults.addFromComment` | `write` | Pins a comment as the result of task execution. A user can pin only their own comment as a result. An administrator can pin any user's comment and becomes the author of the result. |
| `taskResults.create` | `bitrix24.api.taskResults.create` | `write` | Adds a result to a task. If the result author is not a task participant, for example, an administrator, Bitrix24 adds them to the observers. |
| `taskResults.delete` | `bitrix24.api.taskResults.delete` | `destructive` | Deletes the task result. |
| `taskResults.deleteFromComment` | `bitrix24.api.taskResults.deleteFromComment` | `destructive` | Unpins a comment as the result of a task. A user can only unpin their own comment. This removes data. |
| `taskResults.list` | `bitrix24.api.taskResults.list` | `read` | Returns a list of task results. |
| `taskResults.update` | `bitrix24.api.taskResults.update` | `write` | Updates the text of the task result. |
| `tasks.approve` | `bitrix24.api.tasks.approve` | `write` | Accepts the finished work on a task under control and changes the status to Completed. |
| `tasks.attachFiles` | `bitrix24.api.tasks.attachFiles` | `write` | Adds files from Drive to a task. The user must have read access to the file or higher. |
| `tasks.complete` | `bitrix24.api.tasks.complete` | `write` | Completes a task: it moves the task to the Completed or Awaiting Control status. |
| `tasks.create` | `bitrix24.api.tasks.create` | `write` | Adds a new task. The people named in the task are notified. |
| `tasks.defer` | `bitrix24.api.tasks.defer` | `write` | Changes the task status to Deferred. |
| `tasks.delegate` | `bitrix24.api.tasks.delegate` | `write` | Changes the responsible person and delegates the task to another user. You can check the right to delegate a task using the check access to task method. The new assignee is notified. |
| `tasks.delete` | `bitrix24.api.tasks.delete` | `destructive` | Deletes a task by its identifier. |
| `tasks.disapprove` | `bitrix24.api.tasks.disapprove` | `write` | Returns a task under control to the assignee for revision. |
| `tasks.get` | `bitrix24.api.tasks.get` | `read` | Returns information about a task by its identifier. Access to the data depends on permissions: - Administrators can see all tasks, - Managers can see their employees' tasks, - Others can only see tasks available to them. |
| `tasks.getCounts` | `bitrix24.api.tasks.getCounts` | `read` | Retrieves task counter values for the specified user. |
| `tasks.getPermissions` | `bitrix24.api.tasks.getPermissions` | `read` | Returns which actions on a task are available to the user, such as viewing, editing, completing, or delegating. The method checks the permissions of the user on whose behalf it is called: the webhook owner or the application user. |
| `tasks.getPermissionsForUsers` | `bitrix24.api.tasks.getPermissionsForUsers` | `read` | Returns the task actions available to each of the specified users. |
| `tasks.list` | `bitrix24.api.tasks.list` | `read` | Returns a list of tasks based on the specified conditions. Access to the data depends on permissions: - An administrator sees all tasks - A manager sees the tasks of their employees - Others see only the tasks available to them. |
| `tasks.mute` | `bitrix24.api.tasks.mute` | `write` | Turns on "Mute" mode in the task for the current user: notifications about task events stop arriving. To turn the mode off, use tasks.unmute. |
| `tasks.pause` | `bitrix24.api.tasks.pause` | `write` | Stops the execution of the task and changes its status to Waiting for Execution. |
| `tasks.pin` | `bitrix24.api.tasks.pin` | `write` | Pins a task in the current user's general task list. |
| `tasks.renew` | `bitrix24.api.tasks.renew` | `write` | Returns a completed or deferred task to the Waiting for Execution status. |
| `tasks.start` | `bitrix24.api.tasks.start` | `write` | Moves the task to the In Progress status. |
| `tasks.startWatch` | `bitrix24.api.tasks.startWatch` | `write` | Adds the current user to the task auditors. To stop watching, use tasks.stopWatch. |
| `tasks.stopWatch` | `bitrix24.api.tasks.stopWatch` | `write` | Removes the current user from the task auditors. To start watching, use tasks.startWatch. |
| `tasks.unmute` | `bitrix24.api.tasks.unmute` | `write` | Turns off "Mute" mode in the task for the current user: notifications about task events arrive again. To turn the mode on, use tasks.mute. |
| `tasks.unpin` | `bitrix24.api.tasks.unpin` | `write` | Unpins a task in the current user's general task list. |
| `tasks.update` | `bitrix24.api.tasks.update` | `write` | Updates a task. The people named in the task are notified. |
| `taskStages.canMoveTask` | `bitrix24.api.taskStages.canMoveTask` | `read` | Checks whether the current user can move tasks in the specified object. |
| `taskStages.create` | `bitrix24.api.taskStages.create` | `write` | Adds a Kanban or "My Planner" stage. |
| `taskStages.delete` | `bitrix24.api.taskStages.delete` | `destructive` | Deletes a Kanban or "My Planner" stage. Only an empty stage without a system type can be deleted. First move the tasks out of the stage with taskStages.moveTask. |
| `taskStages.list` | `bitrix24.api.taskStages.list` | `read` | Retrieves Kanban stages or "My Planner" stages. If there are no stages yet, the method first creates the default stages. |
| `taskStages.moveTask` | `bitrix24.api.taskStages.moveTask` | `write` | Moves a task to another stage and can place it before or after another task. The method determines the Kanban by the stageId stage: if the stage belongs to a group, the task is moved in the group's Kanban; if it belongs to "My Planner", the task is moved in "My Planner". |
| `taskStages.update` | `bitrix24.api.taskStages.update` | `write` | Changes the name, color, or position of a Kanban or "My Planner" stage. To move a stage, pass in AFTER_ID the ID of the stage after which it should be placed. |
| `taskTemplateChecklistFiles.attach` | `bitrix24.api.taskTemplateChecklistFiles.attach` | `write` | Attaches files that are already on Drive to a task template checklist item. |
| `taskTemplateChecklistFiles.detach` | `bitrix24.api.taskTemplateChecklistFiles.detach` | `destructive` | Detaches attachments from a task template checklist item. |
| `taskTemplateChecklistItems.collapse` | `bitrix24.api.taskTemplateChecklistItems.collapse` | `write` | Collapses the nested items of a template checklist item for the current user. |
| `taskTemplateChecklistItems.complete` | `bitrix24.api.taskTemplateChecklistItems.complete` | `write` | Marks a single task template checklist item as completed. |
| `taskTemplateChecklistItems.create` | `bitrix24.api.taskTemplateChecklistItems.create` | `write` | Adds a single item to a task template checklist. |
| `taskTemplateChecklistItems.delete` | `bitrix24.api.taskTemplateChecklistItems.delete` | `destructive` | Deletes a task template checklist item together with all its nested items. |
| `taskTemplateChecklistItems.expand` | `bitrix24.api.taskTemplateChecklistItems.expand` | `write` | Expands the nested items of a template checklist item for the current user. |
| `taskTemplateChecklistItems.move` | `bitrix24.api.taskTemplateChecklistItems.move` | `write` | Moves a template checklist item under the specified parent to the specified position. |
| `taskTemplateChecklistItems.renew` | `bitrix24.api.taskTemplateChecklistItems.renew` | `write` | Clears the completion mark from a single task template checklist item. |
| `taskTemplateChecklistItems.update` | `bitrix24.api.taskTemplateChecklistItems.update` | `write` | Updates a task template checklist item. |
| `taskTemplateChecklists.complete` | `bitrix24.api.taskTemplateChecklists.complete` | `write` | Marks all items of a task template checklist as completed. |
| `taskTemplateChecklists.get` | `bitrix24.api.taskTemplateChecklists.get` | `read` | Returns all items of a task template checklist as a single list. |
| `taskTemplateChecklists.renew` | `bitrix24.api.taskTemplateChecklists.renew` | `write` | Clears the completion mark from all items of a task template checklist. |
| `taskTemplateChecklists.save` | `bitrix24.api.taskTemplateChecklists.save` | `destructive` | Replaces a task template checklist with the passed set of items. |
| `taskTemplateFiles.attach` | `bitrix24.api.taskTemplateFiles.attach` | `write` | Attaches Drive files to a task template. |
| `taskTemplateFiles.detach` | `bitrix24.api.taskTemplateFiles.detach` | `destructive` | Detaches files from a task template by attachment IDs. |
| `taskTemplateFiles.list` | `bitrix24.api.taskTemplateFiles.list` | `read` | Returns files attached to a task template. |
| `taskTemplateHistory.count` | `bitrix24.api.taskTemplateHistory.count` | `read` | Returns the number of records in the task template recurrence history. |
| `taskTemplateHistory.list` | `bitrix24.api.taskTemplateHistory.list` | `read` | Returns the template recurrence history: records of scheduled task creation. |
| `taskTemplates.copy` | `bitrix24.api.taskTemplates.copy` | `destructive` | Creates a copy of a task template and returns it as saved. The copy keeps the access permissions of the template. If the template is recurring, the copy starts creating tasks on the schedule too. |
| `taskTemplates.create` | `bitrix24.api.taskTemplates.create` | `destructive` | Creates a task template and returns it as saved. Setting replicate starts creating tasks on a schedule. |
| `taskTemplates.delete` | `bitrix24.api.taskTemplates.delete` | `destructive` | Deletes a task template. |
| `taskTemplates.get` | `bitrix24.api.taskTemplates.get` | `read` | Returns a task template by its ID. |
| `taskTemplates.getPermissions` | `bitrix24.api.taskTemplates.getPermissions` | `read` | Returns which actions with a task template are available to the user. |
| `taskTemplates.list` | `bitrix24.api.taskTemplates.list` | `read` | Returns a list of task templates available to the current user. |
| `taskTemplates.listCrmItems` | `bitrix24.api.taskTemplates.listCrmItems` | `read` | Returns CRM items linked to a task template. |
| `taskTemplates.saveFormDefaults` | `bitrix24.api.taskTemplates.saveFormDefaults` | `write` | Saves default values for the task template creation form. |
| `taskTemplates.setRecurrence` | `bitrix24.api.taskTemplates.setRecurrence` | `destructive` | Enables or disables scheduled task creation from a template. |
| `taskTemplates.update` | `bitrix24.api.taskTemplates.update` | `destructive` | Updates the passed fields of a task template. Setting replicate starts creating tasks on a schedule. |
| `taskTemplateTasks.create` | `bitrix24.api.taskTemplateTasks.create` | `write` | Creates a task from a template and returns it. The people named in the tasks are notified. |
| `taskTemplateTasks.get` | `bitrix24.api.taskTemplateTasks.get` | `read` | Returns a task draft filled in from a template without creating a task. |
| `templateRelatedTasks.create` | `bitrix24.api.templateRelatedTasks.create` | `write` | Links tasks to a template as related tasks. |
| `templateRelatedTasks.delete` | `bitrix24.api.templateRelatedTasks.delete` | `write` | Unlinks related tasks from a template; the tasks themselves are not deleted. |
| `templateRelatedTasks.list` | `bitrix24.api.templateRelatedTasks.list` | `read` | Returns the tasks related to a template with pagination. |
| `templateRelatedTasks.listByIds` | `bitrix24.api.templateRelatedTasks.listByIds` | `read` | Returns only those of the passed tasks that are related to the template and available to the user. |
| `timeEntries.create` | `bitrix24.api.timeEntries.create` | `write` | Adds elapsed time to a task. The identifier of the added record is returned. |
| `timeEntries.delete` | `bitrix24.api.timeEntries.delete` | `destructive` | Deletes a time entry. |
| `timeEntries.get` | `bitrix24.api.timeEntries.get` | `read` | Returns a time entry by its ID. |
| `timeEntries.isActionAllowed` | `bitrix24.api.timeEntries.isActionAllowed` | `read` | Checks whether an action is permitted for a record: creation, update, and deletion. |
| `timeEntries.list` | `bitrix24.api.timeEntries.list` | `read` | Returns a list of time tracking records for a task. |
| `timeEntries.update` | `bitrix24.api.timeEntries.update` | `write` | Updates the parameters of the specified time entry. |
| `timelineComments.create` | `bitrix24.api.timelineComments.create` | `write` | Adds a comment to the timeline of a CRM item. Only colleagues see it. |
| `timelineComments.get` | `bitrix24.api.timelineComments.get` | `read` | Returns one timeline comment. |
| `timelineComments.list` | `bitrix24.api.timelineComments.list` | `read` | Returns the timeline comments of a CRM item. |
| `todos.create` | `bitrix24.api.todos.create` | `write` | Creates a universal To-do activity in a CRM item and returns the created activity with all fields. A To-do activity is the same activity a user creates in the item card timeline: subject, description, deadline, reminders, color, clients, address, link, and calendar event. It invites nobody to its calendar event. Use events.createWithAttendees for that. |
| `todos.get` | `bitrix24.api.todos.get` | `read` | Returns a universal To-do activity by ID: the activity fields, color, reminders, clients, address, link, and calendar event. The method finds only a To-do activity bound to an item of this object type. |
| `todos.list` | `bitrix24.api.todos.list` | `read` | Returns To-do activities of a single CRM item. The list includes only To-do activities: the method skips activities of other kinds, and they do not take up space on the page. All activities of the item are returned by itemActivities.list. |
| `todos.update` | `bitrix24.api.todos.update` | `write` | Updates an uncompleted To-do activity and returns it. It invites nobody to its calendar event. Use events.createWithAttendees for that. |
| `users.checkAccess` | `bitrix24.api.users.checkAccess` | `read` | Checks if the current user has at least one of the access codes passed in the ACCESS parameter. |
| `users.current` | `bitrix24.api.users.current` | `read` | Get information about the current user. |
| `users.invite` | `bitrix24.api.users.invite` | `destructive` | Invites a user to Bitrix24 and sends an invitation to EMAIL. For an employee, pass the department in UF_DEPARTMENT; for an external extranet user, pass EXTRANET and SONET_GROUP_ID. Bitrix24 emails the invitation. |
| `users.isAdmin` | `bitrix24.api.users.isAdmin` | `read` | Checks whether the current user is a Bitrix24 administrator. |
| `users.list` | `bitrix24.api.users.list` | `read` | Returns a list of users with filtering, sorting, and pagination. |
| `users.listFields` | `bitrix24.api.users.listFields` | `read` | Returns the codes and names of user profile fields: standard fields and custom fields with the UF_USR_ prefix. |
| `users.profile` | `bitrix24.api.users.profile` | `read` | Retrieves basic information about the current user. For a webhook call, this is the user who created the webhook. With an OAuth token, this is the user for whom the token was issued. When an application is opened, Bitrix24 passes AUTH_ID and DOMAIN to it in a POST request. |
| `users.search` | `bitrix24.api.users.search` | `read` | Searches users by first name, last name, middle name, department or job title. Filters go in FILTER, in capitals. |
| `users.update` | `bitrix24.api.users.update` | `destructive` | Updates user data. It can deactivate the user (ACTIVE) or change their sign-in email. |

## Auth

In Bitrix24 Cloud, open Developer resources, choose Other, then Inbound webhook. Pick the permissions, save, and copy the whole webhook URL. Anyone who has this URL can use your account, so treat it like a password. It needs a Vibe+ plan or the 15-day trial.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bitrix24

## License

Apache-2.0
