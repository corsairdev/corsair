# @corsair-dev/lessannoyingcrm

Keep contacts, companies, pipelines, tasks, events, notes, groups and files up to date in Less Annoying CRM.

## Install

```bash
pnpm add @corsair-dev/lessannoyingcrm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calendars.list` | `lessannoyingcrm.api.calendars.list` | `read` | Returns all of a user's calendars. |
| `contacts.create` | `lessannoyingcrm.api.contacts.create` | `write` | Creates a contact or a company. A Company Name that is new creates that company too. Add your custom fields by name. |
| `contacts.delete` | `lessannoyingcrm.api.contacts.delete` | `destructive` | Deletes a contact or company. |
| `contacts.get` | `lessannoyingcrm.api.contacts.get` | `read` | Retrieves a contact or company record. |
| `contacts.getMany` | `lessannoyingcrm.api.contacts.getMany` | `read` | Returns several contacts by their ids. |
| `contacts.search` | `lessannoyingcrm.api.contacts.search` | `read` | Searches contacts and companies. With no search terms it returns them all. AdvancedFilters narrows by group, name, date and other fields. |
| `contacts.update` | `lessannoyingcrm.api.contacts.update` | `write` | Updates a contact or company. A field you leave out stays as it is, and null empties it. A list, such as Email, is replaced as a whole. |
| `customFields.create` | `lessannoyingcrm.api.customFields.create` | `write` | Creates a new custom field. Only account administrators can create custom contact fields. |
| `customFields.delete` | `lessannoyingcrm.api.customFields.delete` | `destructive` | Deletes a custom field. For a section, SectionDeletesFields deletes the fields inside it too. |
| `customFields.get` | `lessannoyingcrm.api.customFields.get` | `read` | Returns a custom field on your account. |
| `customFields.list` | `lessannoyingcrm.api.customFields.list` | `read` | Returns a list of all the custom fields on your account. |
| `customFields.replaceOptions` | `lessannoyingcrm.api.customFields.replaceOptions` | `destructive` | Replaces the choices of a dropdown or checkbox field. A choice you leave out is deleted, so read them with customFields.get first. |
| `customFields.update` | `lessannoyingcrm.api.customFields.update` | `write` | Changes the settings of a custom field. Use customFields.replaceOptions for the choices of a dropdown or checkbox. |
| `emails.delete` | `lessannoyingcrm.api.emails.delete` | `destructive` | Deletes an email from a contact's profile. |
| `emails.get` | `lessannoyingcrm.api.emails.get` | `read` | Gets a single email. |
| `emails.list` | `lessannoyingcrm.api.emails.list` | `read` | Gets a list of all emails logged in your CRM. |
| `emails.listForContact` | `lessannoyingcrm.api.emails.listForContact` | `read` | Returns all emails attached to a contact. |
| `emails.log` | `lessannoyingcrm.api.emails.log` | `write` | Saves an email that was already sent or received to the history of contacts. Nothing is sent. |
| `events.create` | `lessannoyingcrm.api.events.create` | `write` | Creates an event on your calendar or one you may edit. |
| `events.delete` | `lessannoyingcrm.api.events.delete` | `destructive` | Deletes an event from your calendar, as well as the calendars of any other attending user. If you want to remove yourself from an event, use EditEvent instead. |
| `events.get` | `lessannoyingcrm.api.events.get` | `read` | Gets a single event from the calendar based on the Id of the event. |
| `events.list` | `lessannoyingcrm.api.events.list` | `read` | Gets all events between a date range; will return all visible events by default, but can be filtered by calendar, contact, or user. |
| `events.listForContact` | `lessannoyingcrm.api.events.listForContact` | `read` | Returns all events for a contact. |
| `events.update` | `lessannoyingcrm.api.events.update` | `write` | Updates an existing event. |
| `files.download` | `lessannoyingcrm.api.files.download` | `read` | Downloads a file of up to 50 MB. |
| `files.get` | `lessannoyingcrm.api.files.get` | `read` | Returns the details of a file and a link that works for 5 minutes. files.download returns the file itself. |
| `files.listForContact` | `lessannoyingcrm.api.files.listForContact` | `read` | Returns all files attached to a contact. |
| `files.upload` | `lessannoyingcrm.api.files.upload` | `write` | Uploads a file of up to 50 MB and attaches it to a contact. |
| `groups.addContact` | `lessannoyingcrm.api.groups.addContact` | `write` | Adds a contact to a group, by GroupId or GroupName. |
| `groups.create` | `lessannoyingcrm.api.groups.create` | `write` | Creates a group. It is private unless Sharing says otherwise, up to everyone in the account. |
| `groups.delete` | `lessannoyingcrm.api.groups.delete` | `destructive` | Deletes an existing group. |
| `groups.get` | `lessannoyingcrm.api.groups.get` | `read` | Gets information about an individual group. |
| `groups.list` | `lessannoyingcrm.api.groups.list` | `read` | Gets a list of all your groups. |
| `groups.listContacts` | `lessannoyingcrm.api.groups.listContacts` | `read` | Gets all of the contacts that are members of a specific group |
| `groups.listForContact` | `lessannoyingcrm.api.groups.listForContact` | `read` | Gets all of the groups a contact is a member of. |
| `groups.removeContact` | `lessannoyingcrm.api.groups.removeContact` | `write` | Removes a contact from a group. The contact stays. |
| `groups.share` | `lessannoyingcrm.api.groups.share` | `destructive` | Changes who can see a group. |
| `groups.update` | `lessannoyingcrm.api.groups.update` | `write` | Renames a group or changes its color. Use groups.share for who can see it. |
| `notes.create` | `lessannoyingcrm.api.notes.create` | `write` | Attaches a new note to a contact or company in the CRM. |
| `notes.delete` | `lessannoyingcrm.api.notes.delete` | `destructive` | Deletes a note from a contact's profile. |
| `notes.get` | `lessannoyingcrm.api.notes.get` | `read` | Gets a single note. |
| `notes.list` | `lessannoyingcrm.api.notes.list` | `read` | Gets a list of all notes entered in the CRM. |
| `notes.listForContact` | `lessannoyingcrm.api.notes.listForContact` | `read` | Returns all notes for a contact. |
| `notes.update` | `lessannoyingcrm.api.notes.update` | `write` | Edits an existing note. |
| `pipelineItems.create` | `lessannoyingcrm.api.pipelineItems.create` | `write` | Adds a contact to a pipeline without running the automation of the status. |
| `pipelineItems.createAndRunAutomation` | `lessannoyingcrm.api.pipelineItems.createAndRunAutomation` | `destructive` | Adds a contact to a pipeline and runs the automation of the status. |
| `pipelineItems.delete` | `lessannoyingcrm.api.pipelineItems.delete` | `destructive` | Deletes an existing pipeline item. |
| `pipelineItems.deleteMany` | `lessannoyingcrm.api.pipelineItems.deleteMany` | `destructive` | Deletes several items of one pipeline. The reply says how many were deleted and skipped. |
| `pipelineItems.get` | `lessannoyingcrm.api.pipelineItems.get` | `read` | Retrieves a single pipeline item based on the Id of the pipeline item. |
| `pipelineItems.listForContact` | `lessannoyingcrm.api.pipelineItems.listForContact` | `read` | Returns the pipeline items of a contact, grouped by pipeline. |
| `pipelineItems.search` | `lessannoyingcrm.api.pipelineItems.search` | `read` | Searches the items of one pipeline. |
| `pipelineItems.update` | `lessannoyingcrm.api.pipelineItems.update` | `write` | Changes the status or note of a pipeline item without running the automation of the status. |
| `pipelineItems.updateAndRunAutomation` | `lessannoyingcrm.api.pipelineItems.updateAndRunAutomation` | `destructive` | Changes the status of a pipeline item and runs the automation of the new status. |
| `pipelines.create` | `lessannoyingcrm.api.pipelines.create` | `write` | Creates a pipeline. Permissions says who can see it, up to everyone in the account. |
| `pipelines.delete` | `lessannoyingcrm.api.pipelines.delete` | `destructive` | Deletes a pipeline. |
| `pipelines.get` | `lessannoyingcrm.api.pipelines.get` | `read` | Returns the information about a single pipeline. |
| `pipelines.list` | `lessannoyingcrm.api.pipelines.list` | `read` | Returns all of the pipelines for the account. |
| `pipelines.share` | `lessannoyingcrm.api.pipelines.share` | `destructive` | Changes who can see a pipeline. |
| `pipelines.update` | `lessannoyingcrm.api.pipelines.update` | `write` | Renames a pipeline or changes its icon. Use pipelines.share for who can see it. |
| `pipelineStatuses.create` | `lessannoyingcrm.api.pipelineStatuses.create` | `write` | Creates a status on an existing pipeline. |
| `pipelineStatuses.delete` | `lessannoyingcrm.api.pipelineStatuses.delete` | `destructive` | Deletes a single pipeline status on a pipeline. |
| `pipelineStatuses.list` | `lessannoyingcrm.api.pipelineStatuses.list` | `read` | Returns all of the pipeline statuses for a single pipeline or all pipelines on a user's account. |
| `pipelineStatuses.update` | `lessannoyingcrm.api.pipelineStatuses.update` | `write` | Changes a status of a pipeline. The items in it keep it. |
| `relationships.create` | `lessannoyingcrm.api.relationships.create` | `write` | Creates a new relationship between two contacts or companies. |
| `relationships.delete` | `lessannoyingcrm.api.relationships.delete` | `destructive` | Deletes an existing relationship. |
| `relationships.get` | `lessannoyingcrm.api.relationships.get` | `read` | Gets information about a single relationship. |
| `relationships.listForContact` | `lessannoyingcrm.api.relationships.listForContact` | `read` | Returns all of the relationships for a specific contact. |
| `relationships.update` | `lessannoyingcrm.api.relationships.update` | `write` | Edits an existing relationship. You cannot change which contacts or companies are involved in the relationship, so if you need to do that, you should delete the existing relationship and create a new one. |
| `tasks.create` | `lessannoyingcrm.api.tasks.create` | `write` | Creates a new task which will show up on the task list once it's due. |
| `tasks.delete` | `lessannoyingcrm.api.tasks.delete` | `destructive` | Deletes a task. |
| `tasks.get` | `lessannoyingcrm.api.tasks.get` | `read` | Retrieves a single task based on the Id of the task. |
| `tasks.list` | `lessannoyingcrm.api.tasks.list` | `read` | Returns the tasks between two dates. |
| `tasks.listForContact` | `lessannoyingcrm.api.tasks.listForContact` | `read` | Returns all tasks for a contact. |
| `tasks.update` | `lessannoyingcrm.api.tasks.update` | `write` | Updates a task. IsComplete marks it done or open again. |
| `teams.create` | `lessannoyingcrm.api.teams.create` | `destructive` | Creates a team. Its members can see what is shared with the team. |
| `teams.delete` | `lessannoyingcrm.api.teams.delete` | `destructive` | Deletes a team. Its members lose what was shared through it. |
| `teams.get` | `lessannoyingcrm.api.teams.get` | `read` | Gets a specified team |
| `teams.list` | `lessannoyingcrm.api.teams.list` | `read` | Gets all teams on an account if called by an admin, only gets a user's teams otherwise. |
| `teams.update` | `lessannoyingcrm.api.teams.update` | `destructive` | Renames a team or replaces its members, which changes what they can see. |
| `users.current` | `lessannoyingcrm.api.users.current` | `read` | Returns the connected user. |
| `users.list` | `lessannoyingcrm.api.users.list` | `read` | Returns all of the users you have access to see. Admins have access to see all users. Everyone else can only see users if they have access to see their calendars or contacts. Additionally, all users can see the info for admins on the account so that they know who to go to for help. |
| `webhookSubscriptions.create` | `lessannoyingcrm.api.webhookSubscriptions.create` | `destructive` | Sends events to an HTTPS address. That address must answer the setup call that carries the signing key. |
| `webhookSubscriptions.delete` | `lessannoyingcrm.api.webhookSubscriptions.delete` | `destructive` | Stops sending events to an address. |
| `webhookSubscriptions.get` | `lessannoyingcrm.api.webhookSubscriptions.get` | `read` | Returns information about a specific webhook on your account. |
| `webhookSubscriptions.list` | `lessannoyingcrm.api.webhookSubscriptions.list` | `read` | Returns information about all webhooks on your account. |

## Auth

In Less Annoying CRM, open Settings, then Programmer API, and create an API key. Choose what the key may do: read, create, edit or delete. Copy it right away, because it is shown once.

## Webhooks

Handles 13 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/lessannoyingcrm

## License

Apache-2.0
