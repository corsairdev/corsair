# @corsair-dev/doublehq

Run a bookkeeping practice in Double (formerly Keeper): clients, month-end closes, tasks, client questions, files, contacts, tax organizers, financial reports, metrics and time.

## Install

```bash
pnpm add @corsair-dev/doublehq
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activity.count` | `doublehq.api.activity.count` | `read` | Count the entries of the activity log. |
| `activity.list` | `doublehq.api.activity.list` | `read` | List who did what in the practice. |
| `branches.list` | `doublehq.api.branches.list` | `read` | List the branches of the practice. |
| `clients.count` | `doublehq.api.clients.count` | `read` | Count clients. Archived ones are included unless status is active. |
| `clients.countSummaries` | `doublehq.api.clients.countSummaries` | `read` | Count the clients in clients.listSummaries. |
| `clients.create` | `doublehq.api.clients.create` | `destructive` | Create a client. userIds decides who can see it. The templates you name are applied at once, signature requests among them, and without closing templates the default one is. A template can also hold questions, which clients may see in their portal: hasClientQuestionArea in taskTemplates.list tells. |
| `clients.get` | `doublehq.api.clients.get` | `read` | Get one client. |
| `clients.getAssignments` | `doublehq.api.clients.getAssignments` | `read` | Get who prepares, reviews and manages a client. |
| `clients.getDetails` | `doublehq.api.clients.getDetails` | `read` | Get the details page of a client, as HTML. |
| `clients.list` | `doublehq.api.clients.list` | `read` | List clients, or find them by name or status. Archived ones are included unless status is active. |
| `clients.listAttachments` | `doublehq.api.clients.listAttachments` | `read` | List the attachments of a client. |
| `clients.listContacts` | `doublehq.api.clients.listContacts` | `read` | List the contacts of a client. |
| `clients.listSummaries` | `doublehq.api.clients.listSummaries` | `read` | List clients with their custom columns and open questions. |
| `clients.replaceDetails` | `doublehq.api.clients.replaceDetails` | `destructive` | Replace the details page of a client with new HTML. Read it with clients.getDetails first, since the old text is gone. An empty text clears the page. |
| `closes.count` | `doublehq.api.closes.count` | `read` | Count month-end closes. |
| `closes.create` | `doublehq.api.closes.create` | `write` | Open a close for a client. Without monthDate it is the next period of the client. People of the practice can get emails about its status and sign-offs. |
| `closes.list` | `doublehq.api.closes.list` | `read` | List month-end closes with their status, people, due date and progress. |
| `closes.listForClient` | `doublehq.api.closes.listForClient` | `read` | List the closes of one client, or find one by year and month. |
| `comments.count` | `doublehq.api.comments.count` | `read` | Count comments. |
| `comments.list` | `doublehq.api.comments.list` | `read` | List comments on tasks and clients. |
| `contacts.create` | `doublehq.api.contacts.create` | `destructive` | Create a contact with an account for the client portal. clientIds and the access fields decide what they can see. |
| `contacts.get` | `doublehq.api.contacts.get` | `read` | Get one contact. |
| `contacts.list` | `doublehq.api.contacts.list` | `read` | List contacts, or find one by email or phone number. |
| `contacts.rename` | `doublehq.api.contacts.rename` | `write` | Change the first or last name of a contact. |
| `contacts.setAccess` | `doublehq.api.contacts.setAccess` | `destructive` | Change what a contact can see, their phone number or two-step sign-in. clientIds takes the place of the clients there, and a client that is left out no longer sends its emails to them. An empty clientIds takes all clients away. |
| `customTasks.count` | `doublehq.api.customTasks.count` | `read` | Count tasks that belong to no close. |
| `customTasks.create` | `doublehq.api.customTasks.create` | `write` | Create a task for a client, or for the practice without clientId. |
| `customTasks.get` | `doublehq.api.customTasks.get` | `read` | Get one task that belongs to no close. |
| `customTasks.list` | `doublehq.api.customTasks.list` | `read` | List tasks that belong to no close. |
| `customTasks.update` | `doublehq.api.customTasks.update` | `write` | Assign a task, or change its due date or status. Completing a repeating task creates the next one. People of the practice can get emails about the new status. |
| `emails.count` | `doublehq.api.emails.count` | `read` | Count the emails with clients. |
| `emails.list` | `doublehq.api.emails.list` | `read` | List the emails with clients. |
| `files.count` | `doublehq.api.files.count` | `read` | Count the files and folders in a folder of a client. |
| `files.createFolder` | `doublehq.api.files.createFolder` | `write` | Create a folder for a client. Without parentId it goes in the main folder. |
| `files.list` | `doublehq.api.files.list` | `read` | List the files and folders in a folder of a client, or search them. |
| `files.listWithLinks` | `doublehq.api.files.listWithLinks` | `read` | List the files of a client by folder, with addresses to download them. |
| `files.move` | `doublehq.api.files.move` | `destructive` | Move a file or folder to another folder. In a folder that shows in the client portal the client sees it. |
| `files.rename` | `doublehq.api.files.rename` | `write` | Rename a file or folder. |
| `files.trash` | `doublehq.api.files.trash` | `destructive` | Move a file, or a folder with everything in it, to the trash. It can be restored in Double. |
| `files.upload` | `doublehq.api.files.upload` | `destructive` | Add a file, up to 100 MB, to a client. In a folder that shows in the client portal the client sees it: clientPortalVisibility in files.list tells. Double scans the file first, and failedFiles in the reply names one it refused. |
| `metrics.arrangeVisuals` | `doublehq.api.metrics.arrangeVisuals` | `write` | Arrange the charts in rows. Every chart has to be there exactly once, two in a row at most, or three when all are cards. |
| `metrics.createTab` | `doublehq.api.metrics.createTab` | `write` | Create a tab on the Metrics page. A report tab needs queryParams, a CUSTOM tab takes none. |
| `metrics.createVariable` | `doublehq.api.metrics.createVariable` | `write` | Create a variable on a custom tab, from numbers or a formula. |
| `metrics.createVisual` | `doublehq.api.metrics.createVisual` | `write` | Create a chart on the Metrics page. A cardChart takes one variable and no dateRange. |
| `metrics.deleteTab` | `doublehq.api.metrics.deleteTab` | `destructive` | Delete a tab with its variables. deleteReferencedVisuals true also deletes the charts that use them; without it Double refuses when there are any. |
| `metrics.deleteVariable` | `doublehq.api.metrics.deleteVariable` | `destructive` | Delete a variable that no formula or chart uses. |
| `metrics.deleteVisual` | `doublehq.api.metrics.deleteVisual` | `destructive` | Delete a chart. |
| `metrics.listTabs` | `doublehq.api.metrics.listTabs` | `read` | List the tabs of the Metrics page of a client. |
| `metrics.listVariables` | `doublehq.api.metrics.listVariables` | `read` | List the variables of the tabs of a client. |
| `metrics.listVisuals` | `doublehq.api.metrics.listVisuals` | `read` | List the charts on the Metrics page of a client. |
| `metrics.renameTab` | `doublehq.api.metrics.renameTab` | `write` | Rename a tab. Formulas and charts that use it follow. |
| `metrics.updateVariable` | `doublehq.api.metrics.updateVariable` | `write` | Change a variable on a custom tab. Months you leave out keep their value, and a new name is changed in every formula. |
| `metrics.updateVisual` | `doublehq.api.metrics.updateVisual` | `write` | Change a chart. What you leave out stays, but a chart that becomes a cardChart loses its dateRange. |
| `notes.create` | `doublehq.api.notes.create` | `write` | Create a note for a client, or for the practice without clientId. |
| `notes.get` | `doublehq.api.notes.get` | `read` | Get one note. |
| `organizers.applyTemplate` | `doublehq.api.organizers.applyTemplate` | `write` | Create a draft tax organizer from a template for up to 10 clients. failed in the reply names clients it did not work for. |
| `organizers.applyTemplateAndPublish` | `doublehq.api.organizers.applyTemplateAndPublish` | `destructive` | Create a tax organizer from a template for up to 10 clients and publish it. Each client is notified at once. failed in the reply names clients it did not work for; do not send the others again. |
| `organizers.complete` | `doublehq.api.organizers.complete` | `destructive` | Mark a published tax organizer as complete for the client. |
| `organizers.count` | `doublehq.api.organizers.count` | `read` | Count tax organizers. |
| `organizers.create` | `doublehq.api.organizers.create` | `write` | Create an empty tax organizer for a client, as a draft. |
| `organizers.get` | `doublehq.api.organizers.get` | `read` | Get one tax organizer with its slides and logic. pdf also gives an address to download it. |
| `organizers.getResponses` | `doublehq.api.organizers.getResponses` | `read` | Get what the client answered in a tax organizer. |
| `organizers.list` | `doublehq.api.organizers.list` | `read` | List tax organizers, page by page. |
| `organizers.listTemplates` | `doublehq.api.organizers.listTemplates` | `read` | List the templates of tax organizers. |
| `organizers.rename` | `doublehq.api.organizers.rename` | `write` | Rename a tax organizer. |
| `organizers.replaceContent` | `doublehq.api.organizers.replaceContent` | `destructive` | Replace the slides or the logic of a draft tax organizer. Read it with organizers.get, change that and send all of it: a slide you leave out is deleted, which needs confirmDeletions true. The order you send is the order shown, a slide without an id is new, and an empty list deletes every slide. Only drafts can be changed. |
| `organizers.setVisibility` | `doublehq.api.organizers.setVisibility` | `destructive` | Choose which roles of the practice can see a tax organizer and its answers. |
| `organizers.updateResponses` | `doublehq.api.organizers.updateResponses` | `destructive` | Write answers in a tax organizer for the client. null clears an answer. All are checked first, so a refused call writes nothing. |
| `posts.create` | `doublehq.api.posts.create` | `destructive` | Post a question in the client portal. The client can see it at once. userToContactQuestion asks the client and needs sentByUserId, contactToUserQuestion records a question of the client and needs sentByContactId. Double sends no email for the question itself, but reminds the client by email or text while it is unanswered when reminders are on. Without assignedToContactIds all contacts of the client see it, or none until it is assigned when the practice uses assignable questions. |
| `posts.get` | `doublehq.api.posts.get` | `read` | Get one question with its messages. |
| `posts.list` | `doublehq.api.posts.list` | `read` | List the questions to and from clients in the portal. |
| `projects.count` | `doublehq.api.projects.count` | `read` | Count yearly projects. |
| `projects.list` | `doublehq.api.projects.list` | `read` | List yearly projects, such as tax returns, with their status and people. |
| `properties.countColumns` | `doublehq.api.properties.countColumns` | `read` | Count the custom columns. |
| `properties.countForClient` | `doublehq.api.properties.countForClient` | `read` | Count the custom column values of a client. |
| `properties.countForColumn` | `doublehq.api.properties.countForColumn` | `read` | Count the values of one custom column. |
| `properties.create` | `doublehq.api.properties.create` | `write` | Set a custom column of a client that has no value yet. |
| `properties.delete` | `doublehq.api.properties.delete` | `destructive` | Delete the value of a custom column of a client. |
| `properties.listColumns` | `doublehq.api.properties.listColumns` | `read` | List the custom columns clients can have. |
| `properties.listForClient` | `doublehq.api.properties.listForClient` | `read` | List the custom column values of a client. |
| `properties.listForColumn` | `doublehq.api.properties.listForColumn` | `read` | List the values of one custom column for all clients. |
| `properties.update` | `doublehq.api.properties.update` | `write` | Change the value of a custom column of a client. |
| `reports.getBalanceSheet` | `doublehq.api.reports.getBalanceSheet` | `read` | Get the balance sheet of a client. Once in 5 minutes for each client. |
| `reports.getCashFlow` | `doublehq.api.reports.getCashFlow` | `read` | Get the cash flow statement of a client. Once in 5 minutes for each client. |
| `reports.getProfitAndLoss` | `doublehq.api.reports.getProfitAndLoss` | `read` | Get the profit and loss report of a client. Once in 5 minutes for each client. |
| `sections.list` | `doublehq.api.sections.list` | `read` | List the sections tasks are grouped in, with the types customTasks.create takes. |
| `tasks.count` | `doublehq.api.tasks.count` | `read` | Count the tasks of closes. |
| `tasks.get` | `doublehq.api.tasks.get` | `read` | Get one task of a close. |
| `tasks.list` | `doublehq.api.tasks.list` | `read` | List the tasks of closes, or find them by client, close or person. |
| `tasks.update` | `doublehq.api.tasks.update` | `write` | Assign a task of a close, or change its day of the month or its text. |
| `taskTemplates.apply` | `doublehq.api.taskTemplates.apply` | `destructive` | Apply a task template to clients. Each gets its tasks, and nothing here takes them back. A template can also hold questions, which clients may see in their portal: hasClientQuestionArea in taskTemplates.list tells. A task of the client with exactly the same name is changed to the due date, person and text of the template. |
| `taskTemplates.list` | `doublehq.api.taskTemplates.list` | `read` | List task templates. |
| `timers.count` | `doublehq.api.timers.count` | `read` | Count time entries. |
| `timers.list` | `doublehq.api.timers.list` | `read` | List the time people recorded. |
| `users.count` | `doublehq.api.users.count` | `read` | Count the people of the practice. |
| `users.delete` | `doublehq.api.users.delete` | `destructive` | Delete a user of the practice. Their tasks stay assigned to them. Double advises to remove a connected personal inbox first. |
| `users.get` | `doublehq.api.users.get` | `read` | Get one person. |
| `users.grantBranch` | `doublehq.api.users.grantBranch` | `destructive` | Let a person see a branch. |
| `users.invite` | `doublehq.api.users.invite` | `destructive` | Create a user of the practice. Double emails them an invitation at once. A practiceAdmin sees every client. |
| `users.list` | `doublehq.api.users.list` | `read` | List the people of the practice. |
| `users.listBranches` | `doublehq.api.users.listBranches` | `read` | List the branches a person can see. |
| `users.rename` | `doublehq.api.users.rename` | `write` | Change the name of a person. |
| `users.revokeBranch` | `doublehq.api.users.revokeBranch` | `destructive` | Take a branch away from a person. |
| `users.setAccess` | `doublehq.api.users.setAccess` | `destructive` | Change the role of a person, the clients they see, tax access, phone number or two-step sign-in. selectedAccounts takes the place of the clients there. practiceAdmin gives access to every client. |
| `users.setEmailAccess` | `doublehq.api.users.setEmailAccess` | `destructive` | Choose whether a person can read the inbox of the practice and the emails with clients. |
| `users.setPersonalInbox` | `doublehq.api.users.setPersonalInbox` | `destructive` | Turn the personal inbox of a person on or off. |
| `webhooks.count` | `doublehq.api.webhooks.count` | `read` | Count webhooks. |
| `webhooks.create` | `doublehq.api.webhooks.create` | `destructive` | Send one kind of change to an address. |
| `webhooks.delete` | `doublehq.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets nothing more. |
| `webhooks.list` | `doublehq.api.webhooks.list` | `read` | List webhooks. Of each address only the server is shown. |

## Auth

In Double, open Practice Settings, then Practice Management, then General, and choose Create API key. Only a super admin can do this. Copy the client ID and client secret at once: Double shows them only then.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/doublehq

## License

Apache-2.0
