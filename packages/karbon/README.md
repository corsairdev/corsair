# @corsair-dev/karbon

Run an accounting firm in Karbon: clients, work items, budgets, time, invoices, payments, notes and files.

## Install

```bash
pnpm add @corsair-dev/karbon
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `businessCards.get` | `karbon.api.businessCards.get` | `read` | Get one business card: the emails, phone numbers, addresses and links of a client. |
| `businessCards.replace` | `karbon.api.businessCards.replace` | `destructive` | Replace a business card. Read it first and send back everything you want to keep, with the AddressKey and PhoneNumberKey of each address and number: the ones you leave out are removed. |
| `clientGroups.create` | `karbon.api.clientGroups.create` | `write` | Add a client group and its members. |
| `clientGroups.get` | `karbon.api.clientGroups.get` | `read` | Get one client group. Expand BusinessCard for emails, phone numbers and addresses. |
| `clientGroups.getByIdentifier` | `karbon.api.clientGroups.getByIdentifier` | `read` | Get one client group by the identifier your firm gave it. |
| `clientGroups.list` | `karbon.api.clientGroups.list` | `read` | List client groups by name, or when they last changed. Pass @odata.nextLink back as nextLink for the next page. |
| `clientGroups.listFiles` | `karbon.api.clientGroups.listFiles` | `read` | List the files on a client group, newest first. Download one with files.download and its FileContextKey. Pass @odata.nextLink back as nextLink for the next page. |
| `clientGroups.rename` | `karbon.api.clientGroups.rename` | `write` | Change the name of a client group. |
| `clientGroups.replace` | `karbon.api.clientGroups.replace` | `destructive` | Replace the details of a client group, its members and its business card. Read it first with expand BusinessCard and send back everything you want to keep, because what you leave out may be cleared. Its client team, accounting details and who can see it can not be sent here, and Karbon does not say whether they stay. |
| `connectedFolders.connect` | `karbon.api.connectedFolders.connect` | `destructive` | Connect a SharePoint, OneDrive or Google Drive folder to a client, work item or schedule. The firm then works with the files in it. Karbon first disconnects a folder that is already there. If the new one then fails, none is connected, so check with connectedFolders.get. Karbon turns this on when you ask for it. |
| `connectedFolders.disconnect` | `karbon.api.connectedFolders.disconnect` | `destructive` | Disconnect the folder from a client, work item or schedule. The folder and its files stay where they are. Karbon answers the same when nothing was connected or the key doesn't exist. |
| `connectedFolders.get` | `karbon.api.connectedFolders.get` | `read` | Get the SharePoint, OneDrive or Google Drive folder connected to a client, work item or schedule. Karbon turns this on when you ask for it. |
| `contacts.create` | `karbon.api.contacts.create` | `write` | Add a contact (a Person in Karbon), visible to the whole firm. To create one that only the client team can see, use contacts.createRestricted. Search first: Karbon documents no check for duplicates. |
| `contacts.createRestricted` | `karbon.api.contacts.createRestricted` | `destructive` | Add a contact and set who in the firm can see it. Private and Hidden need extra permission on the API application. |
| `contacts.get` | `karbon.api.contacts.get` | `read` | Get one contact (a Person in Karbon). Expand BusinessCards for emails, phone numbers and addresses. |
| `contacts.getByIdentifier` | `karbon.api.contacts.getByIdentifier` | `read` | Get one contact (a Person in Karbon) by the identifier your firm gave it. |
| `contacts.list` | `karbon.api.contacts.list` | `read` | List contacts (People in Karbon) by name, email, type, or when they last changed. Pass @odata.nextLink back as nextLink for the next page. |
| `contacts.listFiles` | `karbon.api.contacts.listFiles` | `read` | List the files on a contact (a Person in Karbon), newest first. Download one with files.download and its FileContextKey. Pass @odata.nextLink back as nextLink for the next page. |
| `contacts.replace` | `karbon.api.contacts.replace` | `destructive` | Replace the details of a contact, including owner, type, accounting details, business cards and client team. Read the record with every section first and send back all you want to keep: Karbon can remove business cards, addresses and phone numbers you leave out of a list you send, with any client requests tied to them. A card you keep needs its BusinessCardKey, EntityType and EntityKey, or it can be removed too. Leave out BusinessCards altogether to keep them as they are. An empty RegistrationNumber deletes that number. |
| `contacts.setRestrictionLevel` | `karbon.api.contacts.setRestrictionLevel` | `destructive` | Change who in the firm can see and manage a contact. Private and Hidden need extra permission on the API application. |
| `contacts.update` | `karbon.api.contacts.update` | `write` | Change the name, preferred name, salutation or suffix of a contact. Only the fields you send change. For anything else, use contacts.replace, or businessCards.replace for contact details. |
| `customFields.create` | `karbon.api.customFields.create` | `write` | Add a custom field for contacts, organizations or both. It can't be edited later, only deleted. |
| `customFields.getValues` | `karbon.api.customFields.getValues` | `read` | Get the custom field values of a contact or organization. |
| `customFields.list` | `karbon.api.customFields.list` | `read` | List the custom fields of the account with their type, options and key. |
| `customFields.remove` | `karbon.api.customFields.remove` | `destructive` | Delete a custom field and its values on every client, for good. |
| `customFields.replaceValues` | `karbon.api.customFields.replaceValues` | `destructive` | Replace all custom field values of a contact or organization. Read them with customFields.getValues first and send the full set, because every field you leave out is cleared. |
| `estimates.get` | `karbon.api.estimates.get` | `read` | Get one budget line of a work item. |
| `estimates.list` | `karbon.api.estimates.list` | `read` | List the budget of a work item: planned and actual minutes, hourly rate and amount for each person and task type. |
| `estimates.setHourlyRate` | `karbon.api.estimates.setHourlyRate` | `destructive` | Change the hourly rate of a budget line, which changes what the work is worth. Karbon can give the line a new key, which this returns. |
| `estimates.update` | `karbon.api.estimates.update` | `write` | Change the planned minutes or the planned amount of a budget line. An account tracks one of the two, and Karbon refuses the other. Keys that start with 0- are logged time without an estimate and can't be changed. Returns the key to use from now on. |
| `expenses.create` | `karbon.api.expenses.create` | `destructive` | Record an expense on a work item, contact or organization. The billable part goes on the client's next invoice. The API can't list, change or delete expenses. |
| `files.download` | `karbon.api.files.download` | `read` | Download a file by its FileContextKey. |
| `files.downloadByUrl` | `karbon.api.files.downloadByUrl` | `read` | Download a file or an invoice PDF from the link another call returned. The link works for 15 minutes. |
| `files.get` | `karbon.api.files.get` | `read` | Get the details of one file. |
| `files.list` | `karbon.api.files.list` | `read` | List the files on a client, work item or other record, with their total. Without top it returns all of them. |
| `files.update` | `karbon.api.files.update` | `destructive` | Move a work item file to another folder, or archive or restore a file. A file moved out of a client portal folder can't be moved back. Archiving hides a shared file from the client, and restoring shows it again. |
| `files.upload` | `karbon.api.files.upload` | `write` | Upload a file to a client or work item. |
| `invoices.get` | `karbon.api.invoices.get` | `read` | Get one invoice. Expand LineItems, Payments or Data (the work and expenses it bills). InvoiceMagicLink lets anyone who has it pay the invoice. To save the PDF, pass InvoicePdfUrl to files.downloadByUrl. |
| `invoices.list` | `karbon.api.invoices.list` | `read` | List invoices with their status, dates, totals and client. Pass @odata.nextLink back as nextLink for the next page. |
| `notes.create` | `karbon.api.notes.create` | `write` | Add a note to work items or clients, written as one of the firm's users. It can be assigned to a user with a due date. |
| `notes.get` | `karbon.api.notes.get` | `read` | Get one note with its comments. The key comes from a note event, because Karbon has no list of notes. |
| `notes.getComment` | `karbon.api.notes.getComment` | `read` | Get one comment. The key comes from notes.get or a comment event. |
| `organizations.create` | `karbon.api.organizations.create` | `write` | Add an organization, visible to the whole firm. To create one that only the client team can see, use organizations.createRestricted. Search first: Karbon documents no check for duplicates. |
| `organizations.createRestricted` | `karbon.api.organizations.createRestricted` | `destructive` | Add an organization and set who in the firm can see it. Private and Hidden need extra permission on the API application. |
| `organizations.get` | `karbon.api.organizations.get` | `read` | Get one organization. Expand BusinessCards for emails, phone numbers and addresses. |
| `organizations.getByIdentifier` | `karbon.api.organizations.getByIdentifier` | `read` | Get one organization by the identifier your firm gave it. |
| `organizations.list` | `karbon.api.organizations.list` | `read` | List organizations by name, email, type, or when they last changed. Pass @odata.nextLink back as nextLink for the next page. |
| `organizations.listFiles` | `karbon.api.organizations.listFiles` | `read` | List the files on an organization, newest first. Download one with files.download and its FileContextKey. Pass @odata.nextLink back as nextLink for the next page. |
| `organizations.rename` | `karbon.api.organizations.rename` | `write` | Change the name of an organization. For anything else, use organizations.replace, or businessCards.replace for contact details. |
| `organizations.replace` | `karbon.api.organizations.replace` | `destructive` | Replace the details of an organization, including owner, type, accounting details, business cards and client team. Read the record with every section first and send back all you want to keep: Karbon can remove business cards, addresses and phone numbers you leave out of a list you send, with any client requests tied to them. A card you keep needs its BusinessCardKey, EntityType and EntityKey, or it can be removed too. Leave out BusinessCards altogether to keep them as they are. An empty RegistrationNumber deletes that number. |
| `organizations.setRestrictionLevel` | `karbon.api.organizations.setRestrictionLevel` | `destructive` | Change who in the firm can see and manage an organization. Private and Hidden need extra permission on the API application. |
| `payments.createManual` | `karbon.api.payments.createManual` | `destructive` | Record a payment you received outside Karbon against an invoice. No money moves, but the invoice counts as paid by that amount. |
| `payments.get` | `karbon.api.payments.get` | `read` | Get one payment. |
| `payments.list` | `karbon.api.payments.list` | `read` | List payments with their method, amount and unused credit. Pass @odata.nextLink back as nextLink for the next page. |
| `payments.removeManual` | `karbon.api.payments.removeManual` | `destructive` | Delete a manual payment without a trace. To keep a record of it, use payments.reverseManual. |
| `payments.reverseManual` | `karbon.api.payments.reverseManual` | `destructive` | Reverse a manual payment. Both records stay in the list, and the invoice is owed again. |
| `roles.list` | `karbon.api.roles.list` | `read` | List the roles that people can hold on work items. Pass @odata.nextLink back as nextLink for the next page. |
| `segments.get` | `karbon.api.segments.get` | `read` | Get one shared client segment. This is a Karbon preview that you have to request. |
| `segments.list` | `karbon.api.segments.list` | `read` | List shared client segments. This is a Karbon preview that you have to request. |
| `segments.listMembers` | `karbon.api.segments.listMembers` | `read` | List the keys of the contacts and organizations in a segment. Pass @odata.nextLink back as nextLink for the next page. |
| `teams.addMembers` | `karbon.api.teams.addMembers` | `destructive` | Add users to a team, which can give them access to its clients. People already on the team are skipped. Nobody is added if one key is wrong. |
| `teams.get` | `karbon.api.teams.get` | `read` | Get one team with its members. |
| `teams.list` | `karbon.api.teams.list` | `read` | List teams. Pass @odata.nextLink back as nextLink for the next page. |
| `teams.removeMember` | `karbon.api.teams.removeMember` | `destructive` | Remove a user from a team, which can end their access to its clients. |
| `tenantSettings.get` | `karbon.api.tenantSettings.get` | `read` | Get the work types, work statuses, contact types, service types and filing deadlines this account uses, with their keys. |
| `timeEntries.get` | `karbon.api.timeEntries.get` | `read` | Get one logged time entry. |
| `timeEntries.list` | `karbon.api.timeEntries.list` | `read` | List logged time, one entry for each person, day and task. Pass @odata.nextLink back as nextLink for the next page. |
| `users.create` | `karbon.api.users.create` | `destructive` | Add a user to the Karbon account. It gives them access and can add a paid seat. New users join through an invitation. |
| `users.get` | `karbon.api.users.get` | `read` | Get one user with their title, billing rate, capacity, permissions, roles and teams. |
| `users.list` | `karbon.api.users.list` | `read` | List the people in the firm. Pass @odata.nextLink back as nextLink for the next page. |
| `webhookSubscriptions.create` | `karbon.api.webhookSubscriptions.create` | `destructive` | Send events of one type, or of several with WebhookTypes, to an address. An API application can have one webhook for each type and one for several types. |
| `webhookSubscriptions.get` | `karbon.api.webhookSubscriptions.get` | `read` | Get the webhook of one type. Karbon answers 404 when there is none, or when it stopped it after ten failed deliveries. |
| `webhookSubscriptions.remove` | `karbon.api.webhookSubscriptions.remove` | `destructive` | Delete the webhook of one type, so its events stop. |
| `webhookSubscriptions.setTypes` | `karbon.api.webhookSubscriptions.setTypes` | `destructive` | Replace the list of types that the webhook for several types covers. |
| `workItems.create` | `karbon.api.workItems.create` | `write` | Add a work item for a client. To start from a template, use workItems.createFromTemplate. Set fees and roles afterwards with workItems.setFees and workItems.setRoles. The account's automations may message the client. |
| `workItems.createFromTemplate` | `karbon.api.workItems.createFromTemplate` | `destructive` | Add a work item from a template, with its tasks, fees and roles. A template can hold client tasks that are scheduled to go to the recipient by email. Check HasScheduledClientTaskGroups in workTemplates.get first. The account's automations may message the client. |
| `workItems.get` | `karbon.api.workItems.get` | `read` | Get one work item with its client, assignee, dates, status, fees and roles. |
| `workItems.list` | `karbon.api.workItems.list` | `read` | List work items by client, assignee, status, type, template, schedule or start date. Pass @odata.nextLink back as nextLink for the next page. |
| `workItems.listFiles` | `karbon.api.workItems.listFiles` | `read` | List the files on a work item, newest first. Download one with files.download and its FileContextKey. Pass @odata.nextLink back as nextLink for the next page. |
| `workItems.listFolders` | `karbon.api.workItems.listFolders` | `read` | List the folders of a work item. Use a folder's Path to upload into it or to filter its files. Empty when the account doesn't use folders. |
| `workItems.replace` | `karbon.api.workItems.replace` | `destructive` | Replace a work item. Any field you leave out is cleared, so read it first and send everything back. workItems.update is safer for most edits. A due date or deadline that follows a filing deadline can lose that link. Karbon drops a SecondaryStatus that does not fit the work type without an error, so read the work item again. The account's automations may message the client. |
| `workItems.setFees` | `karbon.api.workItems.setFees` | `destructive` | Change how a work item is billed. It replaces the fee settings as a whole. Karbon refuses it with 422 when an engagement or an approved recurring invoice sets the fee. |
| `workItems.setRoles` | `karbon.api.workItems.setRoles` | `destructive` | Set who holds each role on a work item. The list replaces the roles already there, so send all of them. Time estimates of a role move to its new user. |
| `workItems.update` | `karbon.api.workItems.update` | `write` | Change the title, description, dates, assignee, type or status of a work item. Only the fields you send change, but PrimaryStatus sent alone clears the secondary status. The account's automations may message the client. |
| `workSchedules.create` | `karbon.api.workSchedules.create` | `destructive` | Repeat a work item on a schedule. Karbon then keeps creating work items by itself until the end date. The account's automations may message the client. |
| `workSchedules.get` | `karbon.api.workSchedules.get` | `read` | Get a repeating work schedule. A work item names its schedule in WorkScheduleKey. |
| `workSchedules.replace` | `karbon.api.workSchedules.replace` | `destructive` | Replace the settings of a work schedule. Read it first and send everything back. How often it repeats, its start date and the work item it came from can't change. It can remove work items that no longer fit, but not invoiced ones. |
| `workSchedules.update` | `karbon.api.workSchedules.update` | `destructive` | Set when a work schedule ends, or who gets its work. null for ScheduleEndDate lets it run on. A new assignee takes over every unfinished work item in the series. |
| `workTemplates.get` | `karbon.api.workTemplates.get` | `read` | Get one work template. |
| `workTemplates.list` | `karbon.api.workTemplates.list` | `read` | List work templates with their tasks and how often they were used. Pass @odata.nextLink back as nextLink for the next page. |

## Auth

In Karbon, open Settings, then Connected Apps, then API Applications. Create an application and copy both values: the Application ID (the token in the Authorization header, 36 characters) and the Access Key (starts with eyJ). API access comes with the Business and Enterprise plans.

## Webhooks

Handles 10 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/karbon

## License

Apache-2.0
