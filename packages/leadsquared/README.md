# @corsair-dev/leadsquared

Work with leads, activities, opportunities, tasks, lists, accounts and campaigns in LeadSquared, the sales CRM.

## Install

```bash
pnpm add @corsair-dev/leadsquared
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.countDueTasks` | `leadsquared.api.account.countDueTasks` | `read` | Count the tasks that are due in the next 15 minutes. |
| `account.get` | `leadsquared.api.account.get` | `read` | Read which user and organisation the keys belong to, with the hosts of the account. |
| `accounts.addActivity` | `leadsquared.api.accounts.addActivity` | `write` | Record an activity on an account. The automations and webhooks of the account can start on it and message people. |
| `accounts.create` | `leadsquared.api.accounts.create` | `write` | Create an account. CompanyName is needed. The automations and webhooks of the account can start on it and message people. |
| `accounts.delete` | `leadsquared.api.accounts.delete` | `destructive` | Delete an account. with_leads true also deletes all its leads for good, false only takes the leads out of it. |
| `accounts.listActivities` | `leadsquared.api.accounts.listActivities` | `read` | List the activities on an account between two moments. |
| `accounts.search` | `leadsquared.api.accounts.search` | `read` | List and search the accounts of one type. LeadSquared calls the companies behind leads accounts. |
| `accounts.update` | `leadsquared.api.accounts.update` | `write` | Change fields of an account. Fields you leave out stay. The automations and webhooks of the account can start on it and message people. |
| `activities.create` | `leadsquared.api.activities.create` | `write` | Record an activity on a lead or one of its opportunities, such as a visit or a demo. The score of its type is added to the lead. The automations and webhooks of the account can start on it and message people. |
| `activities.createMany` | `leadsquared.api.activities.createMany` | `write` | Record up to 25 activities on one or more leads. Read every row of the reply: ActivityCreated false means that this one was not recorded. RowNumber is its place in your list, from 1. Do not send the whole list again: the others are recorded by then. The automations and webhooks of the account can start on it and message people. |
| `activities.createType` | `leadsquared.api.activities.createType` | `write` | Create an activity type with up to 50 custom fields. Each activity of it adds Score to the lead. |
| `activities.delete` | `leadsquared.api.activities.delete` | `destructive` | Delete one custom activity of a lead. |
| `activities.deleteMany` | `leadsquared.api.activities.deleteMany` | `destructive` | Delete the activities of some types from a lead, between two moments. LeadSquared does it later, so the reply says only that it is queued. |
| `activities.get` | `leadsquared.api.activities.get` | `read` | Read one activity with its custom fields. |
| `activities.getType` | `leadsquared.api.activities.getType` | `read` | Read one activity type with its custom fields. |
| `activities.listAttachments` | `leadsquared.api.activities.listAttachments` | `read` | List the files of an activity. |
| `activities.listByDate` | `leadsquared.api.activities.listByDate` | `read` | List all activities on leads and opportunities between two moments. |
| `activities.listByType` | `leadsquared.api.activities.listByType` | `read` | List the activities of one type, for all leads, between two moments. |
| `activities.listChanges` | `leadsquared.api.activities.listChanges` | `read` | List how activities changed between two moments, with the old and new values. |
| `activities.listForLead` | `leadsquared.api.activities.listForLead` | `read` | List the activities of a lead, or only those of one type. Offset is how many to skip and RowCount how many to return. |
| `activities.listTypes` | `leadsquared.api.activities.listTypes` | `read` | List the activity types of the account with their codes. The other activity operations take these codes. |
| `activities.lock` | `leadsquared.api.activities.lock` | `write` | Lock an activity, so that nobody can change or delete it until activities.unlock. |
| `activities.search` | `leadsquared.api.activities.search` | `read` | Search activities of one type with several conditions. AdvancedSearch is JSON text in the form that the activity page of LeadSquared sends. |
| `activities.unlock` | `leadsquared.api.activities.unlock` | `write` | Unlock an activity, so that people can change it again. |
| `activities.update` | `leadsquared.api.activities.update` | `write` | Change the note or custom fields of an activity. An empty text empties a field. The automations and webhooks of the account can start on it and message people. |
| `emails.createTemplate` | `leadsquared.api.emails.createTemplate` | `write` | Create an email template. It sends nothing. |
| `emails.getTemplate` | `leadsquared.api.emails.getTemplate` | `read` | Read one email template with its text. |
| `emails.listCampaignStats` | `leadsquared.api.emails.listCampaignStats` | `read` | Read the results of the campaigns that were sent between two moments. |
| `emails.listSent` | `leadsquared.api.emails.listSent` | `read` | List the emails that were sent, opened, clicked or bounced between two moments. |
| `emails.sendCampaign` | `leadsquared.api.emails.sendCampaign` | `destructive` | Send an email campaign to everybody in a list, at a set time or at once. Check the size of the list first with lists.countLeads. The API has no way to stop it. One that is planned for later can be cancelled in LeadSquared. |
| `emails.sendToLead` | `leadsquared.api.emails.sendToLead` | `destructive` | Email one lead, at once or at a set time. LeadSquared also sends it to the addresses in the custom email fields of the lead, which can belong to a parent or a guarantor: RecipientEmailFields says which field it goes to. |
| `landingPages.list` | `leadsquared.api.landingPages.list` | `read` | Search the landing pages by name, status or maker. |
| `leads.capture` | `leadsquared.api.leads.capture` | `destructive` | Create a lead, or overwrite the fields of the one that has the same email or phone. SearchBy names another field to match on. The reply says in IsCreated which of the two happened. The automations and webhooks of the account can start on it and message people. |
| `leads.create` | `leadsquared.api.leads.create` | `write` | Create a lead. Email and phone are unique, so LeadSquared refuses a second lead with the same one. LeadType can be set only once. The account can hand new leads to users by itself. The automations and webhooks of the account can start on it and message people. |
| `leads.createField` | `leadsquared.api.leads.createField` | `destructive` | Create a custom field for leads. Its schema name is mx_ and the name with underscores. The API has no way to delete it. |
| `leads.createMany` | `leadsquared.api.leads.createMany` | `write` | Create up to 50 leads. Read every row of the reply: LeadCreated false means that this lead was not created. RowNumber is its place in your list, from 1. Do not send the whole list again: the other leads exist by then. The automations and webhooks of the account can start on it and message people. |
| `leads.delete` | `leadsquared.api.leads.delete` | `destructive` | Delete a lead for good, with all its opportunities, activities, tasks and files. LeadSquared cannot bring it back. It works only after LeadSquared support has switched it on for the account. |
| `leads.get` | `leadsquared.api.leads.get` | `read` | Read one lead with all its fields. An empty list means that there is none with this ID. |
| `leads.getByEmail` | `leadsquared.api.leads.getByEmail` | `read` | Find a lead by email address. |
| `leads.getByPhone` | `leadsquared.api.leads.getByPhone` | `read` | Find a lead by phone number. |
| `leads.getOwner` | `leadsquared.api.leads.getOwner` | `read` | Read who owns a lead. |
| `leads.listByIds` | `leadsquared.api.leads.listByIds` | `read` | Read up to 10,000 leads by their IDs. |
| `leads.listFields` | `leadsquared.api.leads.listFields` | `read` | List the fields that a lead can have, with their schema names, types and choices. All other lead operations take these names. |
| `leads.listModified` | `leadsquared.api.leads.listModified` | `read` | List the leads that were changed between two moments. One call returns 5,000 at most. |
| `leads.listTasks` | `leadsquared.api.leads.listTasks` | `read` | List the tasks of a lead. |
| `leads.markInvalid` | `leadsquared.api.leads.markInvalid` | `destructive` | Mark the email address of a lead as invalid. They get no email any more. |
| `leads.markValid` | `leadsquared.api.leads.markValid` | `destructive` | Mark the email address of a lead as valid again. Campaigns reach them again. |
| `leads.merge` | `leadsquared.api.leads.merge` | `destructive` | Merge one lead into another. The master keeps its field values and gets the history of the other one, which is gone afterwards. It cannot be undone. |
| `leads.quickSearch` | `leadsquared.api.leads.quickSearch` | `read` | Search leads by a word in the fields that quick search covers, such as name, email and phone. |
| `leads.reset` | `leadsquared.api.leads.reset` | `destructive` | Delete activities, tasks, notes or history of a lead for good. It takes only what you name. LeadSquared does it later, so the reply says only that it is queued. |
| `leads.search` | `leadsquared.api.leads.search` | `read` | Search leads by one field, such as everybody created after a day or with a last name. |
| `leads.update` | `leadsquared.api.leads.update` | `write` | Change fields of a lead. Fields you leave out stay. Stage, consent, mailing preferences and object type change with leads.updateSettings. LeadSquared starts no automation, webhook or rule of the account for a change that comes in this way. |
| `leads.updateMany` | `leadsquared.api.leads.updateMany` | `destructive` | Set the same field to the same value on up to 50 leads. It can also be the stage or whether they get messages: allow those only when they agreed. Automations start on it only when LeadSquared support has switched that on for the account. |
| `leads.updateSettings` | `leadsquared.api.leads.updateSettings` | `destructive` | Change the stage of a lead, whether they get emails, calls and texts (DoNotEmail, DoNotCall, MailingPreferences), or their object type. Allow messages only when they agreed. LeadType can be changed only once. LeadSquared starts automations for this change only when you say so with start_automations: a new stage can then send the lead messages. |
| `lists.addLeads` | `leadsquared.api.lists.addLeads` | `write` | Add leads to a static list. A lead that is in it already is not added twice. A campaign that is planned for the list goes to them too, and an automation of the account can start on it, for example one that sends them emails. |
| `lists.countLeads` | `leadsquared.api.lists.countLeads` | `read` | Count the leads in a list. |
| `lists.create` | `leadsquared.api.lists.create` | `write` | Create an empty static list. |
| `lists.empty` | `leadsquared.api.lists.empty` | `destructive` | Take all leads out of a static list. The leads stay in LeadSquared. |
| `lists.hasLead` | `leadsquared.api.lists.hasLead` | `read` | Check whether a lead is in a list. |
| `lists.list` | `leadsquared.api.lists.list` | `read` | List the lead lists, with how many leads each has. |
| `lists.listForLead` | `leadsquared.api.lists.listForLead` | `read` | List the lists that a lead is in. |
| `lists.listLeads` | `leadsquared.api.lists.listLeads` | `read` | List the leads in a list with the fields you choose. |
| `lists.removeLead` | `leadsquared.api.lists.removeLead` | `write` | Take one lead out of a static list. The lead stays in LeadSquared. |
| `notes.create` | `leadsquared.api.notes.create` | `write` | Add a note to a lead. AttachmentName is the address of a file that is online already. |
| `notes.delete` | `leadsquared.api.notes.delete` | `destructive` | Delete a note of a lead. |
| `notes.list` | `leadsquared.api.notes.list` | `read` | List the notes on a lead, or read one of them with Id. |
| `notes.update` | `leadsquared.api.notes.update` | `write` | Change the text or the attachment of a note. |
| `opportunities.capture` | `leadsquared.api.opportunities.capture` | `destructive` | Create an opportunity on a lead. A lead that does not exist is created, and one that does is updated with LeadDetails. When LeadSquared takes it for one that exists, it makes no new one: ConflictedOpportunityId names the old one, which changes with OverwriteFields or UpdateEmptyFields. Status 2 in the reply means that the opportunity was saved and something after it failed. The automations and webhooks of the account can start on it and message people. |
| `opportunities.delete` | `leadsquared.api.opportunities.delete` | `destructive` | Delete an opportunity. It works only for types that allow it. |
| `opportunities.get` | `leadsquared.api.opportunities.get` | `read` | Read one opportunity with its fields. |
| `opportunities.getType` | `leadsquared.api.opportunities.getType` | `read` | Read the fields of one opportunity type. |
| `opportunities.listActivities` | `leadsquared.api.opportunities.listActivities` | `read` | List the activities of an opportunity. |
| `opportunities.listByLeadField` | `leadsquared.api.opportunities.listByLeadField` | `read` | List the opportunities of the lead with this email, phone or other unique field. |
| `opportunities.listForLead` | `leadsquared.api.opportunities.listForLead` | `read` | List the opportunities of a lead. |
| `opportunities.listLists` | `leadsquared.api.opportunities.listLists` | `read` | List the opportunity lists, with how many each has. |
| `opportunities.listTasks` | `leadsquared.api.opportunities.listTasks` | `read` | List the tasks of an opportunity. |
| `opportunities.listTypes` | `leadsquared.api.opportunities.listTypes` | `read` | List the opportunity types with their codes. |
| `opportunities.search` | `leadsquared.api.opportunities.search` | `read` | Search opportunities of one type with several conditions. Only administrators can do this. AdvancedSearch is JSON text in the form that the opportunity page of LeadSquared sends. |
| `opportunities.update` | `leadsquared.api.opportunities.update` | `destructive` | Change fields of an opportunity, also its status, stage and owner. Fields you leave out stay. A new stage or status can start automations that message people. |
| `opportunities.updateMany` | `leadsquared.api.opportunities.updateMany` | `destructive` | Change fields of several opportunities, 25 at most. Read every row of the reply: OpportunityUpdated false means that this one was not changed. RowNumber is its place in your list, from 1. The automations and webhooks of the account can start on it and message people. |
| `products.create` | `leadsquared.api.products.create` | `write` | Create a product. |
| `products.delete` | `leadsquared.api.products.delete` | `destructive` | Delete a product. |
| `products.list` | `leadsquared.api.products.list` | `read` | List the products, and search them by name. |
| `products.update` | `leadsquared.api.products.update` | `write` | Change a product. |
| `sales.cancel` | `leadsquared.api.sales.cancel` | `destructive` | Cancel a recorded sale. |
| `sales.create` | `leadsquared.api.sales.create` | `destructive` | Record a sale to a lead. It charges nobody. With the status Won LeadSquared can make the lead a customer, which can start automations. |
| `sales.get` | `leadsquared.api.sales.get` | `read` | Read one recorded sale. |
| `sales.getSettings` | `leadsquared.api.sales.getSettings` | `read` | Read how sales are set up: currency, custom fields, and whether a sale makes a lead a customer. |
| `sales.listForLead` | `leadsquared.api.sales.listForLead` | `read` | List the sales to a lead. |
| `sales.update` | `leadsquared.api.sales.update` | `destructive` | Change a recorded sale. Send the whole sale: LeadSquared does not say whether fields you leave out stay. |
| `salesGroups.list` | `leadsquared.api.salesGroups.list` | `read` | List the sales groups, or those of one user. |
| `salesGroups.listUsers` | `leadsquared.api.salesGroups.listUsers` | `read` | List the users of a sales group and what they may see and change. |
| `tasks.cancelAppointments` | `leadsquared.api.tasks.cancelAppointments` | `destructive` | Cancel appointments. |
| `tasks.complete` | `leadsquared.api.tasks.complete` | `write` | Mark a task as done. The automations and webhooks of the account can start on it and message people. |
| `tasks.create` | `leadsquared.api.tasks.create` | `write` | Create a task or an appointment for a user, on its own, for a lead or for an opportunity. LeadSquared sends its owner no reminder: tasks.createWithReminder does. An automation of the account can start on a new task of a lead and message people. |
| `tasks.createWithReminder` | `leadsquared.api.tasks.createWithReminder` | `destructive` | Create a task or an appointment, and let LeadSquared email its owner before it is due: Reminder minutes before, or on a day and time before it. An automation of the account can start on a new task of a lead and message people. |
| `tasks.delete` | `leadsquared.api.tasks.delete` | `destructive` | Delete a task. |
| `tasks.get` | `leadsquared.api.tasks.get` | `read` | Read one task. |
| `tasks.list` | `leadsquared.api.tasks.list` | `read` | List the tasks of a user. StatusCode 0 returns the open ones and 1 the completed ones. |
| `tasks.listAppointments` | `leadsquared.api.tasks.listAppointments` | `read` | List the appointments of users in a period of up to 100 days. |
| `tasks.listFreeSlots` | `leadsquared.api.tasks.listFreeSlots` | `read` | List when users are free in a period of up to 100 days. The times are in the zone of each user. |
| `tasks.listTodos` | `leadsquared.api.tasks.listTodos` | `read` | List the to-dos of users in a period of up to 100 days. |
| `tasks.listTypes` | `leadsquared.api.tasks.listTypes` | `read` | List the task types. |
| `tasks.update` | `leadsquared.api.tasks.update` | `destructive` | Change a task. NotifyBy 1100 lets LeadSquared email its owner before it is due, 1000 sends nothing. LeadSquared does not say whether fields you leave out stay, so read it first and send all of them. |
| `teams.list` | `leadsquared.api.teams.list` | `read` | List the teams. |
| `users.activate` | `leadsquared.api.users.activate` | `destructive` | Let a user sign in again. It can take a paid seat. |
| `users.create` | `leadsquared.api.users.create` | `destructive` | Create a user who can sign in to LeadSquared. It can take a paid seat. LeadSquared does not say whether it emails them. A password is left out here: the user sets it in LeadSquared. |
| `users.deactivate` | `leadsquared.api.users.deactivate` | `destructive` | Stop a user from signing in. Their API keys stop too, also the ones of this connection when they are the same user. |
| `users.get` | `leadsquared.api.users.get` | `read` | Read one user with custom fields. |
| `users.getByEmail` | `leadsquared.api.users.getByEmail` | `read` | Find a user by email address. |
| `users.list` | `leadsquared.api.users.list` | `read` | List the users. StatusCode 0 is active, 1 is not. |
| `users.listReports` | `leadsquared.api.users.listReports` | `read` | List the IDs of everybody who reports to a manager. |
| `users.notify` | `leadsquared.api.users.notify` | `destructive` | Email users of the account, by address or by role. A role reaches everybody who has it. |
| `users.search` | `leadsquared.api.users.search` | `read` | Search users with several conditions. |
| `webhooks.create` | `leadsquared.api.webhooks.create` | `destructive` | Send one kind of event to an address from now on, with the data of the lead or opportunity. |
| `webhooks.delete` | `leadsquared.api.webhooks.delete` | `destructive` | Delete a webhook. The tool behind it gets no more events. |
| `webhooks.list` | `leadsquared.api.webhooks.list` | `read` | List the webhooks. Of each address only the host shows, and headers are left out. |
| `webhooks.update` | `leadsquared.api.webhooks.update` | `destructive` | Change a webhook. Send the whole webhook, also its full address and all its headers: webhooks.list hides both, so you need them from elsewhere. Events go to the new address at once. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/leadsquared

## License

Apache-2.0
