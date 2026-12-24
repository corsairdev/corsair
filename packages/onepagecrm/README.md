# @corsair-dev/onepagecrm

Work through next actions, contacts, companies, deals, notes, calls and meetings in OnePageCRM.

## Install

```bash
pnpm add @corsair-dev/onepagecrm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getSettings` | `onepagecrm.api.account.getSettings` | `read` | Returns the settings of the account: lead sources, statuses, tags, deal stages, and the date format of the user. |
| `account.listCountries` | `onepagecrm.api.account.listCountries` | `read` | Returns the country names and codes OnePageCRM accepts. |
| `actions.complete` | `onepagecrm.api.actions.complete` | `write` | Marks an action as done. actions.reopen undoes it. |
| `actions.create` | `onepagecrm.api.actions.create` | `write` | Creates an action for a contact. contact_id and text are required. status is asap, date, date_time, waiting or queued. |
| `actions.delete` | `onepagecrm.api.actions.delete` | `destructive` | Deletes an action. actions.restore brings it back for a limited time. |
| `actions.get` | `onepagecrm.api.actions.get` | `read` | Returns one action, including its computed weight — higher means more urgent. |
| `actions.list` | `onepagecrm.api.actions.list` | `read` | Returns actions in Action Stream order: ASAP first, then dated actions by due date (overdue first), then waiting-for, then queued actions without a date, then completed. |
| `actions.makeNextAction` | `onepagecrm.api.actions.makeNextAction` | `write` | Makes a queued action the next action. It needs a contact without one, otherwise use actions.swapWithNextAction. |
| `actions.reopen` | `onepagecrm.api.actions.reopen` | `write` | Opens a completed action again. |
| `actions.restore` | `onepagecrm.api.actions.restore` | `write` | Brings back a deleted action. It works for 1 to 60 days, depending on the plan. |
| `actions.swapWithNextAction` | `onepagecrm.api.actions.swapWithNextAction` | `write` | Resolves a date conflict between a next action and a dated queued action by swapping them. The swap needs a next action of status date, date_time or waiting, and a queued action of status queued_with_date. |
| `actions.unassign` | `onepagecrm.api.actions.unassign` | `write` | Gives an action back to you. |
| `actions.unlinkFromCalendar` | `onepagecrm.api.actions.unlinkFromCalendar` | `write` | Detaches an action from the outside event it follows, so it becomes an ordinary action. |
| `actions.update` | `onepagecrm.api.actions.update` | `write` | Updates an action. Only the fields you send change. Use actions.complete to finish it. |
| `actionStream.list` | `onepagecrm.api.actionStream.list` | `read` | Returns your contacts in the order their next action is due. |
| `actionStream.listForTeam` | `onepagecrm.api.actionStream.listForTeam` | `read` | Returns the contacts of the whole team, or of one user, in the order their next action is due. |
| `attachments.addLink` | `onepagecrm.api.attachments.addLink` | `write` | Attaches a link to a Google Drive, Dropbox or Evernote file to a note, call, meeting or deal. attachments.upload adds a file itself. |
| `attachments.delete` | `onepagecrm.api.attachments.delete` | `destructive` | Deletes an attachment from the note, call, meeting or deal it was uploaded to. The file stops being returned by the API immediately; the stored copy is retained rather than purged straight away. |
| `attachments.pin` | `onepagecrm.api.attachments.pin` | `write` | Pins an attachment so it surfaces on the profile of the contact it belongs to, rather than only on the note, call, meeting or deal it was uploaded to. Pinned files are listed by GET /contacts/{contact_id}/pinned_attachments. |
| `attachments.rename` | `onepagecrm.api.attachments.rename` | `write` | Renames an attachment. |
| `attachments.unpin` | `onepagecrm.api.attachments.unpin` | `write` | Unpins an attachment, so it no longer surfaces on its contact's profile and appears only against the note, call, meeting or deal it was uploaded to. The file itself is not deleted. |
| `attachments.upload` | `onepagecrm.api.attachments.upload` | `write` | Uploads a file of up to 10 MB and attaches it to a note, call, meeting or deal. |
| `calls.create` | `onepagecrm.api.calls.create` | `write` | Logs a call on a contact. No call is made and nobody is told. |
| `calls.createAndNotify` | `onepagecrm.api.calls.createAndNotify` | `destructive` | Logs a call on a contact and tells the teammates in user_ids_to_notify. |
| `calls.delete` | `onepagecrm.api.calls.delete` | `destructive` | Deletes a logged call permanently — the API has no undo, unlike the web app. Its attachments go with it, it leaves the contact's timeline, and the author's call targets are recalculated. |
| `calls.get` | `onepagecrm.api.calls.get` | `read` | Returns one logged call — its text, author, result, call time, phone number, the contact it belongs to, and any attachments. Any user who can see the call's contact can read it, not just its author. |
| `calls.list` | `onepagecrm.api.calls.list` | `read` | Returns calls logged against your contacts, including the result of each. |
| `calls.listResults` | `onepagecrm.api.calls.listResults` | `read` | Returns the possible results of a call and how often each was used. |
| `calls.update` | `onepagecrm.api.calls.update` | `write` | Updates a logged call. Only the fields you send change. |
| `companies.deleteLogo` | `onepagecrm.api.companies.deleteLogo` | `destructive` | Deletes logo in the given company. When successfully deleted the photo_url field value is null in the company. |
| `companies.get` | `onepagecrm.api.companies.get` | `read` | Returns one company with its shared details and roll-ups. Company size is the count of its non-deleted contacts. |
| `companies.linkContact` | `onepagecrm.api.companies.linkContact` | `write` | Link a contact to a specific company. |
| `companies.list` | `onepagecrm.api.companies.list` | `read` | Returns the account's companies, sorted by name. The contact filters (status_id, tag, lead_source or lead_source_id, owner_id, team, starred, filter_id and search) work as on GET /contacts and return only the companies with at least one matching contact. |
| `companies.listLinkedContacts` | `onepagecrm.api.companies.listLinkedContacts` | `read` | Returns contacts from other companies that have been linked to this company's own contacts. Each entry carries linked_with, listing which of this company's contacts it is linked to. Paging and sorting only — no filters. |
| `companies.listPinnedFiles` | `onepagecrm.api.companies.listPinnedFiles` | `read` | The list of attachments is collected from the attachments pinned to all the contacts in this company. The list of attachments is sorted based on "pinned_at" field, i.e. most recent attachments come first, the list of attachments is paginated. |
| `companies.setLogo` | `onepagecrm.api.companies.setLogo` | `write` | Sets the logo of a company. The old logo is removed. |
| `companies.stopStatusSync` | `onepagecrm.api.companies.stopStatusSync` | `write` | Stops keeping the statuses of a company the same. Contacts keep the status they have. |
| `companies.syncStatus` | `onepagecrm.api.companies.syncStatus` | `destructive` | Gives every contact of a company the same status and keeps them the same from then on. |
| `companies.unlinkContact` | `onepagecrm.api.companies.unlinkContact` | `write` | Unlinks a contact who works elsewhere from a company. |
| `companies.update` | `onepagecrm.api.companies.update` | `write` | Update a specific company. |
| `companyFields.create` | `onepagecrm.api.companyFields.create` | `write` | Creates a custom field for companies. Only admins can. |
| `companyFields.delete` | `onepagecrm.api.companyFields.delete` | `destructive` | Deletes a custom field for companies with the values stored in it. Only admins can. |
| `companyFields.get` | `onepagecrm.api.companyFields.get` | `read` | Returns one company custom field by ID, including its type and — for select_box and multiple_choice fields — the choices available. Company fields are numbered separately from contact and deal fields. |
| `companyFields.list` | `onepagecrm.api.companyFields.list` | `read` | Returns the custom fields defined for companies on your account — id, name, type, position and, for select_box and multiple_choice fields, their choices. These are separate from contact custom fields and deal fields. |
| `companyFields.replaceChoices` | `onepagecrm.api.companyFields.replaceChoices` | `destructive` | Replaces the choices of a custom field. A choice you leave out is removed. Only admins can. |
| `companyFields.update` | `onepagecrm.api.companyFields.update` | `write` | Updates a custom field for companies. Only admins can. Use companyFields.replaceChoices for its choices. |
| `contactFields.create` | `onepagecrm.api.contactFields.create` | `write` | Creates a custom field for contacts. Only admins can. |
| `contactFields.delete` | `onepagecrm.api.contactFields.delete` | `destructive` | Deletes a custom field for contacts with the values stored in it. Only admins can. |
| `contactFields.get` | `onepagecrm.api.contactFields.get` | `read` | Returns one contact custom field by ID, including its type and — for select_box and multiple_choice fields — the list of choices available. Anniversary fields also carry reminder_days. |
| `contactFields.list` | `onepagecrm.api.contactFields.list` | `read` | Returns the custom fields defined for contacts on your account — id, name, type, position and, for select_box and multiple_choice fields, their choices. Filter by type, and sort by position (the default), created_at or modified_at. |
| `contactFields.replaceChoices` | `onepagecrm.api.contactFields.replaceChoices` | `destructive` | Replaces the choices of a custom field. A choice you leave out is removed. Only admins can. |
| `contactFields.update` | `onepagecrm.api.contactFields.update` | `write` | Updates a custom field for contacts. Only admins can. Use contactFields.replaceChoices for its choices. |
| `contacts.addTag` | `onepagecrm.api.contacts.addTag` | `write` | Adds the tag to the contact. Tag names match the account's existing tags case-insensitively. |
| `contacts.closeSalesCycle` | `onepagecrm.api.contacts.closeSalesCycle` | `write` | Closes the sales cycle of a contact you are no longer selling to. contacts.reopenSalesCycle opens it again. |
| `contacts.create` | `onepagecrm.api.contacts.create` | `write` | Creates a contact. Give last_name or company_name. A company_name that is new creates that company. next_action_name adds the first next action. |
| `contacts.delete` | `onepagecrm.api.contacts.delete` | `destructive` | Deletes a contact. contacts.restore brings it back for a limited time. |
| `contacts.deleteMany` | `onepagecrm.api.contacts.deleteMany` | `destructive` | Deletes several contacts at once. |
| `contacts.deletePhoto` | `onepagecrm.api.contacts.deletePhoto` | `destructive` | Removes a contact's photo and returns the updated contact, whose photo_url is then empty. No placeholder or default avatar is substituted by the API. |
| `contacts.forceCloseSalesCycle` | `onepagecrm.api.contacts.forceCloseSalesCycle` | `destructive` | Deletes every action of a contact, then closes the sales cycle. |
| `contacts.get` | `onepagecrm.api.contacts.get` | `read` | Returns one contact — names, company link, status, tags, communication lists (phones, emails, urls, addresses) and custom fields. |
| `contacts.list` | `onepagecrm.api.contacts.list` | `read` | Returns the contacts you can access, sorted by name. |
| `contacts.listAll` | `onepagecrm.api.contacts.listAll` | `read` | Returns the first 100 of all your contacts by name, for accounts with more than 10,000. Continue with contacts.listAllAfter. |
| `contacts.listAllAfter` | `onepagecrm.api.contacts.listAllAfter` | `read` | Returns the next 100 contacts after the last id of the previous reply. |
| `contacts.listPinnedFiles` | `onepagecrm.api.contacts.listPinnedFiles` | `read` | The list of pinned attachments is sorted based on "pinned_at" field, i.e. most recent attachments come first, the list of attachments is paginated. |
| `contacts.moveOutOfCompany` | `onepagecrm.api.contacts.moveOutOfCompany` | `destructive` | Takes a contact out of their company, and into another one if you name it. Moving the last contact out deletes the old company with its phone and address. |
| `contacts.removeTag` | `onepagecrm.api.contacts.removeTag` | `write` | Removes the tag from the contact. |
| `contacts.reopenSalesCycle` | `onepagecrm.api.contacts.reopenSalesCycle` | `write` | Reopens a closed sales cycle for the contact, for the calling user. |
| `contacts.restore` | `onepagecrm.api.contacts.restore` | `write` | Brings back a deleted contact. It works for 1 to 60 days, depending on the plan. |
| `contacts.saveToGoogleContacts` | `onepagecrm.api.contacts.saveToGoogleContacts` | `write` | Copies a contact to your Google Contacts. OnePageCRM must be connected to Google first. |
| `contacts.setOwner` | `onepagecrm.api.contacts.setOwner` | `write` | Changes the owner of a contact. |
| `contacts.setPhoto` | `onepagecrm.api.contacts.setPhoto` | `write` | Sets the photo of a contact. OnePageCRM crops it to a square. |
| `contacts.setStatus` | `onepagecrm.api.contacts.setStatus` | `write` | Sets the contact's status. The status must be one of the account's configured statuses. |
| `contacts.star` | `onepagecrm.api.contacts.star` | `write` | Stars a contact, for you only. |
| `contacts.unstar` | `onepagecrm.api.contacts.unstar` | `write` | Removes your star from a contact. |
| `contacts.update` | `onepagecrm.api.contacts.update` | `write` | Updates a contact. Only the fields you send change. A list, such as emails or tags, is replaced as a whole. |
| `dealFields.create` | `onepagecrm.api.dealFields.create` | `write` | Creates a custom field for deals. Only admins can. |
| `dealFields.delete` | `onepagecrm.api.dealFields.delete` | `destructive` | Deletes a custom field for deals with the values stored in it. Only admins can. |
| `dealFields.get` | `onepagecrm.api.dealFields.get` | `read` | Returns one deal custom field by ID, including its type and — for select_box and multiple_choice fields — the choices available. Unlike contact custom fields, deal fields cannot be of type anniversary. |
| `dealFields.list` | `onepagecrm.api.dealFields.list` | `read` | Returns the custom fields defined for deals on your account — id, name, type, position and, for select_box and multiple_choice fields, their choices. Deal fields are separate from contact and company custom fields. |
| `dealFields.replaceChoices` | `onepagecrm.api.dealFields.replaceChoices` | `destructive` | Replaces the choices of a custom field. A choice you leave out is removed. Only admins can. |
| `dealFields.update` | `onepagecrm.api.dealFields.update` | `write` | Updates a custom field for deals. Only admins can. Use dealFields.replaceChoices for its choices. |
| `deals.create` | `onepagecrm.api.deals.create` | `write` | Creates a deal for a contact. contact_id and name are required. amount is per month, and months multiplies it. |
| `deals.delete` | `onepagecrm.api.deals.delete` | `destructive` | Deletes a deal. It can only be brought back in the app. |
| `deals.get` | `onepagecrm.api.deals.get` | `read` | Returns one deal, including its stage, financial fields and any deal items. |
| `deals.list` | `onepagecrm.api.deals.list` | `read` | Returns the account's deals. Each deal belongs to one primary contact and moves through your pipeline as pending, then won or lost. |
| `deals.update` | `onepagecrm.api.deals.update` | `write` | Updates a deal. Only the fields you send change. |
| `filters.list` | `onepagecrm.api.filters.list` | `read` | Returns the account's saved contact filters, each with its name and the conditions that define it — the filter definitions themselves, not the contacts they match. To get matching contacts, use GET /contacts/filters/{filter_id}. |
| `filters.run` | `onepagecrm.api.filters.run` | `read` | Returns the contacts that match a saved filter, with the filter itself. |
| `leadSources.create` | `onepagecrm.api.leadSources.create` | `write` | Creates a lead source. text is required and limited to 40 characters; the id is server-generated. Admin only. Adding one re-sorts the list, which is kept in alphabetical order. |
| `leadSources.delete` | `onepagecrm.api.leadSources.delete` | `destructive` | Deletes a lead source. Contacts that had it are left without one. |
| `leadSources.get` | `onepagecrm.api.leadSources.get` | `read` | Returns one lead source with its contact counts. The path id is the source's system_id — the value contacts carry in their lead_source field — which is separate from the record's internal id. Built-in sources use short slugs like advertisement; ones you create get an ObjectId-style id. |
| `leadSources.list` | `onepagecrm.api.leadSources.list` | `read` | Returns the account's lead sources with per-user and total contact counts, in alphabetical order. Each id is the source's system_id — the value contacts reference in their lead_source field. |
| `leadSources.update` | `onepagecrm.api.leadSources.update` | `write` | Updates a lead source's text (max 40 characters). Admin only. text is the only field; it is required unless you pass partial=true, which leaves the current value unchanged when omitted. The list is re-sorted alphabetically afterwards. |
| `meetings.create` | `onepagecrm.api.meetings.create` | `write` | Logs a meeting on a contact. Nobody is invited or told. |
| `meetings.createAndNotify` | `onepagecrm.api.meetings.createAndNotify` | `destructive` | Logs a meeting on a contact and tells the teammates in user_ids_to_notify. |
| `meetings.delete` | `onepagecrm.api.meetings.delete` | `destructive` | Deletes a meeting permanently — the API has no undo, unlike the web app. Its attachments go with it, it leaves the contact's timeline, and the author's meeting targets are recalculated. |
| `meetings.get` | `onepagecrm.api.meetings.get` | `read` | Returns one meeting — its text, author, meeting time, place, the contact it belongs to, and any attachments. Any user who can see the meeting's contact can read it, not just its author. |
| `meetings.list` | `onepagecrm.api.meetings.list` | `read` | Returns meetings logged against your contacts. |
| `meetings.update` | `onepagecrm.api.meetings.update` | `write` | Updates a logged meeting. Only the fields you send change. |
| `notes.create` | `onepagecrm.api.notes.create` | `write` | Logs a note on a contact. Nobody is told. |
| `notes.createAndNotify` | `onepagecrm.api.notes.createAndNotify` | `destructive` | Logs a note on a contact and tells the teammates in user_ids_to_notify. |
| `notes.delete` | `onepagecrm.api.notes.delete` | `destructive` | Deletes a note permanently — the API has no undo, unlike deleting from the web app. Its attachments are removed with it and the note disappears from the contact's timeline. Any user who can see the contact can delete it. |
| `notes.get` | `onepagecrm.api.notes.get` | `read` | Returns one note — its text, author, date, the contact it belongs to, any attachments, and the linked deal if there is one. Any user who can see the note's contact can read it, not just its author. |
| `notes.list` | `onepagecrm.api.notes.list` | `read` | Returns notes logged against your contacts. A note can also be linked to a deal. |
| `notes.update` | `onepagecrm.api.notes.update` | `write` | Updates a note. Only the fields you send change. |
| `notifications.get` | `onepagecrm.api.notifications.get` | `read` | Returns one of your notifications by ID. The type field identifies what it is about — for example an assigned action, a note, call, meeting, email or contact assignment — and read shows whether it has been seen. Notifications are removed once 100 newer ones have been generated for you. |
| `notifications.list` | `onepagecrm.api.notifications.list` | `read` | Returns all notifications (except emails and links) for the given user. |
| `notifications.markAllRead` | `onepagecrm.api.notifications.markAllRead` | `write` | Marks all your notifications as read. |
| `notifications.markRead` | `onepagecrm.api.notifications.markRead` | `write` | Marks given notification as read. |
| `pipelines.get` | `onepagecrm.api.pipelines.get` | `read` | Returns one pipeline with its ordered stages. Each stage has a numeric stage position and a label; a pipeline holds between one and nine stages. default reflects whether it is your own default pipeline. |
| `pipelines.list` | `onepagecrm.api.pipelines.list` | `read` | Returns the account's deal pipelines, each with its ordered stages. default marks the pipeline that is default for you specifically, and stages carry a numeric position and a label. |
| `predefinedActionGroups.create` | `onepagecrm.api.predefinedActionGroups.create` | `write` | Creates a predefined action group. text is required and action_ids must list at least two existing, currently ungrouped predefined actions. Names longer than 127 characters are truncated on save. |
| `predefinedActionGroups.delete` | `onepagecrm.api.predefinedActionGroups.delete` | `destructive` | Deletes a predefined action group. The action templates it contained are kept and simply become ungrouped — deleting a group never deletes its actions. |
| `predefinedActionGroups.get` | `onepagecrm.api.predefinedActionGroups.get` | `read` | Returns one predefined action group, including action_ids — the templates that currently belong to it, resolved live. Passing a plain predefined action's ID here returns not-found. |
| `predefinedActionGroups.list` | `onepagecrm.api.predefinedActionGroups.list` | `read` | Returns the account's predefined action groups. A group bundles two or more predefined action templates so they can all be applied to a contact in one request, each with its own due date. |
| `predefinedActionGroups.update` | `onepagecrm.api.predefinedActionGroups.update` | `write` | Updates a group of predefined actions. action_ids replaces the whole group. |
| `predefinedActions.create` | `onepagecrm.api.predefinedActions.create` | `write` | Creates a predefined action template. text (max 140 characters) and days are required; text can embed placeholders like [first name] that are substituted when the action is applied to a contact. |
| `predefinedActions.delete` | `onepagecrm.api.predefinedActions.delete` | `destructive` | Deletes a predefined action template. Actions already created from it on contacts are untouched. If this leaves its group with fewer than two members, the group is dissolved automatically. |
| `predefinedActions.get` | `onepagecrm.api.predefinedActions.get` | `read` | Returns one predefined action template, including its text, days offset and the action_group_id of the group it belongs to. Passing a group's ID here returns not-found — use the predefined action groups endpoint for those. |
| `predefinedActions.list` | `onepagecrm.api.predefinedActions.list` | `read` | Returns the account's predefined actions — reusable next-action templates, each with the text to apply and a days offset used to calculate the due date. Actions that belong to a group are included, and carry that group's action_group_id. |
| `predefinedActions.update` | `onepagecrm.api.predefinedActions.update` | `write` | Updates a predefined action template's text (max 140 characters), days offset or position — but not its group membership, which is silently ignored if you send action_group_id. Use the groups endpoint to move an action between groups. |
| `predefinedItemGroups.create` | `onepagecrm.api.predefinedItemGroups.create` | `write` | Creates a predefined item group. name is required and must be unique on the account, and items_ids lists the predefined items to bundle (up to 200). The group's cost and price are derived from its members. |
| `predefinedItemGroups.delete` | `onepagecrm.api.predefinedItemGroups.delete` | `destructive` | Deletes a predefined item group. The predefined items it bundled are not deleted — only the grouping is removed. |
| `predefinedItemGroups.get` | `onepagecrm.api.predefinedItemGroups.get` | `read` | Returns one predefined item group with the items it bundles. Its cost and price are the totals of its member items, and subcount is the number of item IDs the group holds. |
| `predefinedItemGroups.list` | `onepagecrm.api.predefinedItemGroups.list` | `read` | Returns the account's predefined item groups. A group bundles predefined items under one name, and its cost and price are the sums of its members. Pass include_items to embed the items themselves. |
| `predefinedItems.create` | `onepagecrm.api.predefinedItems.create` | `write` | Creates a predefined item. name is required and must be unique on the account; description, cost and price are optional. Requires the deal items permission. Accounts are capped at 1000 predefined items. |
| `predefinedItems.delete` | `onepagecrm.api.predefinedItems.delete` | `destructive` | Deletes a predefined item. Requires the deal items permission. Line items already added to deals keep their own copy of the name, cost and price, so existing deals are unaffected. |
| `predefinedItems.get` | `onepagecrm.api.predefinedItems.get` | `read` | Returns one predefined item — a reusable product or service with its name, description, cost and price, used as a template for deal line items. |
| `predefinedItems.list` | `onepagecrm.api.predefinedItems.list` | `read` | Returns the account's predefined items — reusable products or services with a name, description, cost and price that can be dropped onto a deal as line items. Search by name, and page through with page and per_page. |
| `predefinedItems.update` | `onepagecrm.api.predefinedItems.update` | `write` | Updates a predefined item. Requires the deal items permission. Pass partial=true to leave omitted fields untouched; without it, an omitted description, cost or price is reset to its default. |
| `relationships.create` | `onepagecrm.api.relationships.create` | `write` | Links this contact to another. related_contacts must hold exactly two entries — one of them this contact — each with the variant_id for its end. No reverse record is created; the relationship is a single document covering both. A contact can hold at most one relationship with any given other contact. |
| `relationships.delete` | `onepagecrm.api.relationships.delete` | `destructive` | Deletes a relationship between two contacts. Repeat the same request with undo=true to restore it. |
| `relationships.get` | `onepagecrm.api.relationships.get` | `read` | Returns one relationship for this contact, naming both parties and the variant label at each end. The contact in the path must be one of the two parties, otherwise the request is rejected as invalid. |
| `relationships.list` | `onepagecrm.api.relationships.list` | `read` | Returns the relationships this contact is part of. Each one is a single record naming both contacts, with the variant label that applies to each end. Filter by relationship_type_id or narrow to a specific pair. |
| `relationships.replace` | `onepagecrm.api.relationships.replace` | `write` | Replaces a relationship. Send the type and both contacts. |
| `relationships.restore` | `onepagecrm.api.relationships.restore` | `write` | Brings back a deleted relationship. It works for 1 to 60 days, depending on the plan. |
| `relationshipTypes.create` | `onepagecrm.api.relationshipTypes.create` | `write` | Creates a relationship type from a variants list: one variant name makes a symmetrical type (Partner/Partner), two make a directional one (Manager/Reports to). Whether a type is symmetrical is derived from that count, not set directly. |
| `relationshipTypes.delete` | `onepagecrm.api.relationshipTypes.delete` | `destructive` | Deletes a relationship type and every relationship that uses it. |
| `relationshipTypes.get` | `onepagecrm.api.relationshipTypes.get` | `read` | Returns one relationship type with its variants. A single variant means the type is symmetrical and both contacts get the same label; two variants mean each end of the relationship gets a different one. |
| `relationshipTypes.list` | `onepagecrm.api.relationshipTypes.list` | `read` | Returns the relationship types defined on your account, each with its variants — the labels used for the two ends of a relationship. A type with one variant is symmetrical (Partner/Partner); one with two is directional (Manager/Reports to). |
| `relationshipTypes.rename` | `onepagecrm.api.relationshipTypes.rename` | `write` | Renames a relationship type's variants: send the full set of existing variant ids with new names. Variants cannot be added or removed, and a type cannot switch between symmetrical and directional. |
| `statuses.create` | `onepagecrm.api.statuses.create` | `write` | Creates a contact status. text (max 20 characters) and color are required, description (max 33) is optional. Admin only. color must be one of the allowed palette values; the system id is server-assigned. |
| `statuses.delete` | `onepagecrm.api.statuses.delete` | `destructive` | Deletes a contact status. Contacts that had it go back to lead. |
| `statuses.get` | `onepagecrm.api.statuses.get` | `read` | Returns one contact status with its counts. The path id is the status's own ObjectId, not the short system id in the status field — note this differs from lead sources, which are addressed by system id. |
| `statuses.list` | `onepagecrm.api.statuses.list` | `read` | Returns the account's contact statuses with per-user and total counts, in their configured order. The status field carries the system id (lead, custom1…) that contacts reference. |
| `statuses.update` | `onepagecrm.api.statuses.update` | `write` | Updates a contact status. Admin only. text and color are required on every request unless you pass partial=true, and description is cleared if you omit it on a non-partial update. |
| `users.get` | `onepagecrm.api.users.get` | `read` | Returns one user on your account by ID, including their name, email, photo, role and account rights. bcc_email and google_contacts_email are only included when the ID is your own. |
| `users.list` | `onepagecrm.api.users.list` | `read` | Returns every user on your account — name, email, photo, role and account rights. Your own record also includes bcc_email and google_contacts_email. The full team is returned, unpaginated. |
| `users.update` | `onepagecrm.api.users.update` | `write` | Updates the name or company of a user. Admins can update anyone. |
| `webhookSubscriptions.delete` | `onepagecrm.api.webhookSubscriptions.delete` | `destructive` | Deletes a webhook subscription. OnePageCRM stops posting events to its endpoint. |
| `webhookSubscriptions.get` | `onepagecrm.api.webhookSubscriptions.get` | `read` | Returns a webhook without its secret. |
| `webhookSubscriptions.list` | `onepagecrm.api.webhookSubscriptions.list` | `read` | Lists the webhooks of the account. Their secrets are left out. |

## Auth

In OnePageCRM, open the API page at app.onepagecrm.com/app/api, choose the Configuration tab, and copy the user ID and the API key.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/onepagecrm

## License

Apache-2.0
