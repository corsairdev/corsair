# @corsair-dev/jobtread

Manage construction jobs, customers, estimates, invoices, schedules, daily logs, time entries and files in JobTread.

## Install

```bash
pnpm add @corsair-dev/jobtread
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `access.create` | `jobtread.api.access.create` | `destructive` | Gives a person or role access to a job, document or other record. notify tells them. |
| `access.delete` | `jobtread.api.access.delete` | `destructive` | Takes away access to a record. |
| `access.list` | `jobtread.api.access.list` | `read` | Lists access entries of a job, a customer or vendor, a document or a location. |
| `access.sendNotification` | `jobtread.api.access.sendNotification` | `destructive` | Notifies a person about a record they have access to. |
| `account.current` | `jobtread.api.account.current` | `read` | Returns the connected user, when the grant key expires, and the organizations it can reach. |
| `accounts.create` | `jobtread.api.accounts.create` | `write` | Creates a customer or vendor without notifying the team. Automations set up in JobTread can run and may message the customer. |
| `accounts.createAndNotify` | `jobtread.api.accounts.createAndNotify` | `destructive` | Creates a customer or vendor and notifies the team. Automations set up in JobTread can run and may message the customer. |
| `accounts.delete` | `jobtread.api.accounts.delete` | `destructive` | Deletes a customer or vendor with its record in JobTread. |
| `accounts.get` | `jobtread.api.accounts.get` | `read` | Returns a customer or vendor by id. |
| `accounts.list` | `jobtread.api.accounts.list` | `read` | Lists customers and vendors of an organization. |
| `accounts.update` | `jobtread.api.accounts.update` | `write` | Updates a customer or vendor without notifying the team. Only the fields you send change. Automations set up in JobTread can run and may message the customer. |
| `comments.create` | `jobtread.api.comments.create` | `destructive` | Posts a comment on a job, task, document or other record. The visibility settings decide whether customers and vendors see it, and the people in assignees are notified. Automations set up in JobTread can run and may message the customer. |
| `comments.createInternal` | `jobtread.api.comments.createInternal` | `write` | Posts a comment that only the internal team can see. Nobody is assigned. Automations set up in JobTread can run and may message the customer. |
| `comments.delete` | `jobtread.api.comments.delete` | `destructive` | Deletes a comment, with its replies unless preserveChildren is true. |
| `comments.get` | `jobtread.api.comments.get` | `read` | Returns a comment by id. |
| `comments.list` | `jobtread.api.comments.list` | `read` | Lists comments of an organization, a job, a customer or vendor, a document or a task. |
| `comments.markUnread` | `jobtread.api.comments.markUnread` | `write` | Marks a comment as unread for you. |
| `comments.update` | `jobtread.api.comments.update` | `destructive` | Edits a comment or who can see it. Automations set up in JobTread can run and may message the customer. |
| `contacts.create` | `jobtread.api.contacts.create` | `write` | Creates a contact. Automations set up in JobTread can run and may message the customer. |
| `contacts.delete` | `jobtread.api.contacts.delete` | `destructive` | Deletes a contact. This cannot be undone here. |
| `contacts.get` | `jobtread.api.contacts.get` | `read` | Returns a contact by id. |
| `contacts.list` | `jobtread.api.contacts.list` | `read` | Lists contacts of an organization or a customer or vendor. |
| `contacts.update` | `jobtread.api.contacts.update` | `write` | Updates a contact. Only the fields you send change. Automations set up in JobTread can run and may message the customer. |
| `costCodes.addMapping` | `jobtread.api.costCodes.addMapping` | `write` | Maps an outside name to a cost code, so imports match it. |
| `costCodes.create` | `jobtread.api.costCodes.create` | `write` | Creates a cost code. |
| `costCodes.delete` | `jobtread.api.costCodes.delete` | `destructive` | Deletes a cost code, or merges it into the one in mergeWithCostCodeId. |
| `costCodes.get` | `jobtread.api.costCodes.get` | `read` | Returns a cost code by id. |
| `costCodes.list` | `jobtread.api.costCodes.list` | `read` | Lists cost codes of an organization. |
| `costCodes.listMappings` | `jobtread.api.costCodes.listMappings` | `read` | Lists cost code mappings of an organization. |
| `costCodes.removeMapping` | `jobtread.api.costCodes.removeMapping` | `write` | Removes an outside name from a cost code. |
| `costCodes.update` | `jobtread.api.costCodes.update` | `write` | Updates a cost code. Only the fields you send change. |
| `costGroups.create` | `jobtread.api.costGroups.create` | `write` | Creates a cost group in the catalog, a job budget or a document. |
| `costGroups.delete` | `jobtread.api.costGroups.delete` | `destructive` | Deletes a cost group. This cannot be undone here. |
| `costGroups.get` | `jobtread.api.costGroups.get` | `read` | Returns a cost group by id. |
| `costGroups.list` | `jobtread.api.costGroups.list` | `read` | Lists cost groups of an organization, a job or a document. |
| `costGroups.replaceItems` | `jobtread.api.costGroups.replaceItems` | `destructive` | Replaces every line of a cost group. Lines you leave out are removed. |
| `costGroups.update` | `jobtread.api.costGroups.update` | `write` | Updates a cost group. Only the fields you send change. |
| `costItems.create` | `jobtread.api.costItems.create` | `write` | Creates a cost item in the catalog (organizationId), a job budget (jobId), a document (documentId) or a group (costGroupId). |
| `costItems.delete` | `jobtread.api.costItems.delete` | `destructive` | Deletes a cost item. This cannot be undone here. |
| `costItems.get` | `jobtread.api.costItems.get` | `read` | Returns a cost item by id. |
| `costItems.list` | `jobtread.api.costItems.list` | `read` | Lists cost items of an organization, a job or a document. |
| `costItems.update` | `jobtread.api.costItems.update` | `write` | Updates a cost item. Only the fields you send change. |
| `costTypes.addMapping` | `jobtread.api.costTypes.addMapping` | `write` | Maps an outside name to a cost type, so imports match it. |
| `costTypes.create` | `jobtread.api.costTypes.create` | `write` | Creates a cost type. |
| `costTypes.delete` | `jobtread.api.costTypes.delete` | `destructive` | Deletes a cost type, or merges it into the one in mergeWithCostTypeId. |
| `costTypes.get` | `jobtread.api.costTypes.get` | `read` | Returns a cost type by id. |
| `costTypes.list` | `jobtread.api.costTypes.list` | `read` | Lists cost types of an organization. |
| `costTypes.listMappings` | `jobtread.api.costTypes.listMappings` | `read` | Lists cost type mappings of an organization. |
| `costTypes.removeMapping` | `jobtread.api.costTypes.removeMapping` | `write` | Removes an outside name from a cost type. |
| `costTypes.update` | `jobtread.api.costTypes.update` | `write` | Updates a cost type. Only the fields you send change. |
| `customFields.addMapping` | `jobtread.api.customFields.addMapping` | `write` | Maps an outside name to a custom field, so imports match it. |
| `customFields.create` | `jobtread.api.customFields.create` | `write` | Creates a custom field. |
| `customFields.delete` | `jobtread.api.customFields.delete` | `destructive` | Deletes a custom field with every value stored in it. |
| `customFields.get` | `jobtread.api.customFields.get` | `read` | Returns a custom field by id. |
| `customFields.list` | `jobtread.api.customFields.list` | `read` | Lists custom fields of an organization. |
| `customFields.listMappings` | `jobtread.api.customFields.listMappings` | `read` | Lists custom field mappings of an organization. |
| `customFields.listValues` | `jobtread.api.customFields.listValues` | `read` | Lists custom field values of a job, a customer or vendor, a location or a contact. |
| `customFields.removeMapping` | `jobtread.api.customFields.removeMapping` | `write` | Removes an outside name from a custom field. |
| `customFields.update` | `jobtread.api.customFields.update` | `write` | Updates a custom field. Only the fields you send change. |
| `dailyLogs.create` | `jobtread.api.dailyLogs.create` | `write` | Creates a daily log for a job without notifying anyone. Automations set up in JobTread can run and may message the customer. |
| `dailyLogs.createAndNotify` | `jobtread.api.dailyLogs.createAndNotify` | `destructive` | Creates a daily log and notifies the people named in it. Automations set up in JobTread can run and may message the customer. |
| `dailyLogs.delete` | `jobtread.api.dailyLogs.delete` | `destructive` | Deletes a daily log. This cannot be undone here. |
| `dailyLogs.get` | `jobtread.api.dailyLogs.get` | `read` | Returns a daily log by id. |
| `dailyLogs.list` | `jobtread.api.dailyLogs.list` | `read` | Lists daily logs of an organization, a job or a user. |
| `dailyLogs.update` | `jobtread.api.dailyLogs.update` | `write` | Updates a daily log. Only the fields you send change. Automations set up in JobTread can run and may message the customer. |
| `dashboards.create` | `jobtread.api.dashboards.create` | `write` | Creates a dashboard. visibleToRoleIds says which roles can see it. |
| `dashboards.delete` | `jobtread.api.dashboards.delete` | `destructive` | Deletes a dashboard. This cannot be undone here. |
| `dashboards.get` | `jobtread.api.dashboards.get` | `read` | Returns a dashboard by id. |
| `dashboards.list` | `jobtread.api.dashboards.list` | `read` | Lists dashboards of an organization. |
| `dashboards.update` | `jobtread.api.dashboards.update` | `destructive` | Updates a dashboard. tiles replaces every tile. |
| `dataViews.create` | `jobtread.api.dataViews.create` | `write` | Creates a data view. |
| `dataViews.delete` | `jobtread.api.dataViews.delete` | `destructive` | Deletes a data view. This cannot be undone here. |
| `dataViews.get` | `jobtread.api.dataViews.get` | `read` | Returns a data view by id. |
| `dataViews.list` | `jobtread.api.dataViews.list` | `read` | Lists data views of an organization. |
| `dataViews.update` | `jobtread.api.dataViews.update` | `write` | Updates a data view. Only the fields you send change. |
| `documentPayments.create` | `jobtread.api.documentPayments.create` | `destructive` | Applies part of a recorded payment to a document. Automations set up in JobTread can run and may message the customer. |
| `documentPayments.delete` | `jobtread.api.documentPayments.delete` | `destructive` | Removes a payment from a document. |
| `documentPayments.get` | `jobtread.api.documentPayments.get` | `read` | Returns a document payment by id. |
| `documentPayments.list` | `jobtread.api.documentPayments.list` | `read` | Lists document payments of an organization or a document. |
| `documentPayments.update` | `jobtread.api.documentPayments.update` | `destructive` | Changes how much of a payment is applied to a document. Automations set up in JobTread can run and may message the customer. |
| `documentRecipients.create` | `jobtread.api.documentRecipients.create` | `destructive` | Adds a recipient to a document, who can then open it. Automations set up in JobTread can run and may message the customer. |
| `documentRecipients.delete` | `jobtread.api.documentRecipients.delete` | `destructive` | Removes a recipient from a document. With deleteAce they also lose access to it. |
| `documentRecipients.get` | `jobtread.api.documentRecipients.get` | `read` | Returns a document recipient by id. |
| `documentRecipients.list` | `jobtread.api.documentRecipients.list` | `read` | Lists document recipients of a document. |
| `documentRecipients.update` | `jobtread.api.documentRecipients.update` | `destructive` | Updates a document recipient. The signature fields sign the document in their name. Automations set up in JobTread can run and may message the customer. |
| `documents.addReference` | `jobtread.api.documents.addReference` | `write` | Links a time entry or another document to a document. |
| `documents.create` | `jobtread.api.documents.create` | `write` | Creates a draft estimate, invoice, bill, order or bid request. Nothing is sent until documents.send. Use documents.update for a scheduled document that sends itself. Automations set up in JobTread can run and may message the customer. |
| `documents.delete` | `jobtread.api.documents.delete` | `destructive` | Deletes an estimate, invoice, bill or order. |
| `documents.get` | `jobtread.api.documents.get` | `read` | Returns an estimate, invoice, bill or order. |
| `documents.list` | `jobtread.api.documents.list` | `read` | Lists estimates, invoices, bills and orders of an organization, a job, a customer or vendor or a task. |
| `documents.removeReference` | `jobtread.api.documents.removeReference` | `write` | Removes a link between a document and a time entry or another document. |
| `documents.send` | `jobtread.api.documents.send` | `destructive` | Emails a document to one of its recipients. |
| `documents.update` | `jobtread.api.documents.update` | `destructive` | Updates an estimate, invoice, bill or order. Setting status approves, denies or issues it, lineItems replaces every line, and notify tells the team. Automations set up in JobTread can run and may message the customer. |
| `documentTemplates.create` | `jobtread.api.documentTemplates.create` | `write` | Creates a document template. |
| `documentTemplates.delete` | `jobtread.api.documentTemplates.delete` | `destructive` | Deletes a document template. This cannot be undone here. |
| `documentTemplates.get` | `jobtread.api.documentTemplates.get` | `read` | Returns a document template by id. |
| `documentTemplates.list` | `jobtread.api.documentTemplates.list` | `read` | Lists document templates of an organization. |
| `documentTemplates.update` | `jobtread.api.documentTemplates.update` | `write` | Updates a document template. Only the fields you send change. |
| `events.get` | `jobtread.api.events.get` | `read` | Returns one entry of the activity history. |
| `events.list` | `jobtread.api.events.list` | `read` | Lists the activity history of an organization, a job or a document. |
| `files.create` | `jobtread.api.files.create` | `write` | Attaches a finished upload, or a copy of an existing file, to a job, task, customer or other record. files.upload does both steps for a new file. Automations set up in JobTread can run and may message the customer. |
| `files.delete` | `jobtread.api.files.delete` | `destructive` | Deletes a file. This cannot be undone here. |
| `files.download` | `jobtread.api.files.download` | `read` | Downloads a file of up to 25 MB. |
| `files.get` | `jobtread.api.files.get` | `read` | Returns a file by id. |
| `files.update` | `jobtread.api.files.update` | `write` | Updates a file. Only the fields you send change. Automations set up in JobTread can run and may message the customer. |
| `files.upload` | `jobtread.api.files.upload` | `write` | Uploads a file of up to 25 MB and attaches it to a job, task, customer or other record. |
| `fileTags.create` | `jobtread.api.fileTags.create` | `write` | Creates a file tag. |
| `fileTags.delete` | `jobtread.api.fileTags.delete` | `destructive` | Deletes a file tag. This cannot be undone here. |
| `fileTags.get` | `jobtread.api.fileTags.get` | `read` | Returns a file tag by id. |
| `fileTags.list` | `jobtread.api.fileTags.list` | `read` | Lists file tags of an organization. |
| `fileTags.update` | `jobtread.api.fileTags.update` | `write` | Updates a file tag. Only the fields you send change. |
| `formFields.list` | `jobtread.api.formFields.list` | `read` | Lists form fields of a form. |
| `formReviewerAssignments.list` | `jobtread.api.formReviewerAssignments.list` | `read` | Lists form reviewer assignments of a form. |
| `forms.create` | `jobtread.api.forms.create` | `write` | Creates a form that the given roles can fill in. |
| `forms.delete` | `jobtread.api.forms.delete` | `destructive` | Deletes a form. This cannot be undone here. |
| `forms.get` | `jobtread.api.forms.get` | `read` | Returns a form by id. |
| `forms.list` | `jobtread.api.forms.list` | `read` | Lists forms of an organization. |
| `forms.setRoles` | `jobtread.api.forms.setRoles` | `destructive` | Changes which roles may fill in a form or review what was sent. |
| `forms.update` | `jobtread.api.forms.update` | `write` | Updates a form. Only the fields you send change. Use forms.setRoles for who may fill it in or review it. |
| `formSubmissions.create` | `jobtread.api.formSubmissions.create` | `write` | Fills in a form. Automations set up in JobTread can run and may message the customer. |
| `formSubmissions.delete` | `jobtread.api.formSubmissions.delete` | `destructive` | Deletes a form submission. This cannot be undone here. |
| `formSubmissions.get` | `jobtread.api.formSubmissions.get` | `read` | Returns a form submission by id. |
| `formSubmissions.list` | `jobtread.api.formSubmissions.list` | `read` | Lists form submissions of an organization or a form. |
| `formSubmissions.request` | `jobtread.api.formSubmissions.request` | `destructive` | Asks a person to fill in a form. They are notified. Automations set up in JobTread can run and may message the customer. |
| `formSubmissions.update` | `jobtread.api.formSubmissions.update` | `write` | Updates a form submission. Only the fields you send change. Automations set up in JobTread can run and may message the customer. |
| `formSubmitterAssignments.list` | `jobtread.api.formSubmitterAssignments.list` | `read` | Lists form submitter assignments of a form. |
| `help.get` | `jobtread.api.help.get` | `read` | Returns one JobTread help article as text. |
| `help.search` | `jobtread.api.help.search` | `read` | Searches the JobTread help articles. |
| `jobs.create` | `jobtread.api.jobs.create` | `write` | Creates a job at a location. For a new customer, create the customer, then the location, then the job. Leave costs and tasks out, or copy them from another job. The schedule starts unpublished. jobs.setSchedulePublished shows it to customers and vendors. Automations set up in JobTread can run and may message the customer. |
| `jobs.delete` | `jobtread.api.jobs.delete` | `destructive` | Deletes a job with its budget, schedule and files. |
| `jobs.deleteArea` | `jobtread.api.jobs.deleteArea` | `destructive` | Deletes an area of a job. Budget lines in it move to the replacement area you give. |
| `jobs.get` | `jobtread.api.jobs.get` | `read` | Returns a job. Ask for documents, tasks or totals through fields. |
| `jobs.list` | `jobtread.api.jobs.list` | `read` | Lists jobs of an organization, a customer or vendor or a location. |
| `jobs.renameArea` | `jobtread.api.jobs.renameArea` | `write` | Renames an area of a job. |
| `jobs.renameFolder` | `jobtread.api.jobs.renameFolder` | `write` | Renames a file folder of a job. |
| `jobs.replaceBudget` | `jobtread.api.jobs.replaceBudget` | `destructive` | Replaces the whole budget of a job. Lines you leave out are removed. Automations set up in JobTread can run and may message the customer. |
| `jobs.setSchedulePublished` | `jobtread.api.jobs.setSchedulePublished` | `destructive` | Publishes or hides the job schedule. A published schedule is visible to customers and vendors on the job. Automations set up in JobTread can run and may message the customer. |
| `jobs.update` | `jobtread.api.jobs.update` | `write` | Updates a job. Only the fields you send change. Use jobs.replaceBudget for the budget and jobs.setSchedulePublished for the schedule. Automations set up in JobTread can run and may message the customer. |
| `jobs.updateContactVisibility` | `jobtread.api.jobs.updateContactVisibility` | `destructive` | Changes whether customers and vendors can see a contact of the job. |
| `locations.create` | `jobtread.api.locations.create` | `write` | Adds a job site address to a customer or vendor. A job needs one. Automations set up in JobTread can run and may message the customer. |
| `locations.delete` | `jobtread.api.locations.delete` | `destructive` | Deletes a location. This cannot be undone here. |
| `locations.get` | `jobtread.api.locations.get` | `read` | Returns a location by id. |
| `locations.list` | `jobtread.api.locations.list` | `read` | Lists locations of an organization, a customer or vendor or a contact. |
| `locations.update` | `jobtread.api.locations.update` | `write` | Updates a location. Only the fields you send change. Automations set up in JobTread can run and may message the customer. |
| `members.get` | `jobtread.api.members.get` | `read` | Returns a team member by id. |
| `members.list` | `jobtread.api.members.list` | `read` | Lists team members of an organization or a user. |
| `members.update` | `jobtread.api.members.update` | `destructive` | Changes a team member: their role, hourly rate and default views. |
| `organizations.get` | `jobtread.api.organizations.get` | `read` | Returns an organization with its settings. |
| `payments.closeNegativePayable` | `jobtread.api.payments.closeNegativePayable` | `destructive` | Closes a payable with a negative balance as a credit or a refund. |
| `payments.create` | `jobtread.api.payments.create` | `destructive` | Records a payment that was made or received. No money moves. attemptAutoMatch applies it to an open document. Automations set up in JobTread can run and may message the customer. |
| `payments.delete` | `jobtread.api.payments.delete` | `destructive` | Deletes a recorded payment. |
| `payments.get` | `jobtread.api.payments.get` | `read` | Returns a payment by id. |
| `payments.list` | `jobtread.api.payments.list` | `read` | Lists payments of an organization. |
| `payments.update` | `jobtread.api.payments.update` | `destructive` | Updates a recorded payment. Automations set up in JobTread can run and may message the customer. |
| `pdfs.create` | `jobtread.api.pdfs.create` | `write` | Creates a PDF of a document, budget, daily logs, selections, specifications, tasks or form submission, and returns a link to it. |
| `plans.create` | `jobtread.api.plans.create` | `write` | Creates a plan. |
| `plans.delete` | `jobtread.api.plans.delete` | `destructive` | Deletes a plan. This cannot be undone here. |
| `plans.get` | `jobtread.api.plans.get` | `read` | Returns a plan by id. |
| `plans.list` | `jobtread.api.plans.list` | `read` | Lists plans of a job. |
| `plans.update` | `jobtread.api.plans.update` | `write` | Updates a plan. Only the fields you send change. |
| `planTasks.create` | `jobtread.api.planTasks.create` | `write` | Pins a task to a spot on a plan. |
| `planTasks.delete` | `jobtread.api.planTasks.delete` | `destructive` | Removes a pinned task from a plan. The task stays. |
| `planTasks.list` | `jobtread.api.planTasks.list` | `read` | Lists plan tasks of a task or a plan. |
| `planTasks.update` | `jobtread.api.planTasks.update` | `write` | Moves a pinned task on a plan. |
| `queries.read` | `jobtread.api.queries.read` | `read` | Runs any read query in the JobTread query language, for reports, totals and nested records. It refuses calls that change data. The schema is at https://app.jobtread.com/docs. |
| `roles.create` | `jobtread.api.roles.create` | `destructive` | Creates a role with its permissions. |
| `roles.delete` | `jobtread.api.roles.delete` | `destructive` | Deletes a role. This cannot be undone here. |
| `roles.get` | `jobtread.api.roles.get` | `read` | Returns a role by id. |
| `roles.list` | `jobtread.api.roles.list` | `read` | Lists roles of an organization. |
| `roles.update` | `jobtread.api.roles.update` | `destructive` | Changes a role and its permissions for everyone who has it. |
| `selections.create` | `jobtread.api.selections.create` | `destructive` | Lets a person make selections on a job. |
| `selections.delete` | `jobtread.api.selections.delete` | `destructive` | Deletes a selection assignment. This cannot be undone here. |
| `selections.list` | `jobtread.api.selections.list` | `read` | Lists selection assignments of a job. |
| `selections.update` | `jobtread.api.selections.update` | `destructive` | Updates a selection assignment. Only the fields you send change. |
| `taskAssignments.get` | `jobtread.api.taskAssignments.get` | `read` | Returns a task assignment by id. |
| `taskAssignments.list` | `jobtread.api.taskAssignments.list` | `read` | Lists task assignments of a task. |
| `taskAssignments.update` | `jobtread.api.taskAssignments.update` | `write` | Accepts or declines a task assignment. |
| `tasks.create` | `jobtread.api.tasks.create` | `write` | Creates a schedule task or to-do without notifying anyone. Give targetType and targetId to put it on a job. Automations set up in JobTread can run and may message the customer. |
| `tasks.createAndNotify` | `jobtread.api.tasks.createAndNotify` | `destructive` | Creates a task and notifies the people assigned, who can be customers or vendors. Automations set up in JobTread can run and may message the customer. |
| `tasks.createFromBudget` | `jobtread.api.tasks.createFromBudget` | `write` | Creates schedule tasks from the budget of a job. Automations set up in JobTread can run and may message the customer. |
| `tasks.delete` | `jobtread.api.tasks.delete` | `destructive` | Deletes a task. With deleteRecurringTasks, the later tasks of the series go too. |
| `tasks.get` | `jobtread.api.tasks.get` | `read` | Returns a task by id. |
| `tasks.list` | `jobtread.api.tasks.list` | `read` | Lists schedule tasks and to-dos of an organization, a job or a customer or vendor. |
| `tasks.notifyAssignees` | `jobtread.api.tasks.notifyAssignees` | `destructive` | Notifies the chosen team members about their tasks on a job. |
| `tasks.replaceSubtasks` | `jobtread.api.tasks.replaceSubtasks` | `destructive` | Replaces the checklist of a task. Items you leave out are removed. Automations set up in JobTread can run and may message the customer. |
| `tasks.update` | `jobtread.api.tasks.update` | `write` | Updates a task without notifying anyone. Tasks that depend on it move too, unless updateDependentTasks is false. Automations set up in JobTread can run and may message the customer. |
| `tasks.updateAndNotify` | `jobtread.api.tasks.updateAndNotify` | `destructive` | Updates a task and notifies the people assigned, who can be customers or vendors. Automations set up in JobTread can run and may message the customer. |
| `taskTemplates.copyToTarget` | `jobtread.api.taskTemplates.copyToTarget` | `write` | Copies the tasks of a template to a job, customer or organization without notifying anyone. Automations set up in JobTread can run and may message the customer. |
| `taskTemplates.copyToTargetAndNotify` | `jobtread.api.taskTemplates.copyToTargetAndNotify` | `destructive` | Copies the tasks of a template to a job, customer or organization and notifies the people assigned. grantAccess also lets them see it. Automations set up in JobTread can run and may message the customer. |
| `taskTemplates.create` | `jobtread.api.taskTemplates.create` | `write` | Creates a schedule or to-do template, empty or copied from a job or another template. |
| `taskTemplates.delete` | `jobtread.api.taskTemplates.delete` | `destructive` | Deletes a task template. This cannot be undone here. |
| `taskTemplates.get` | `jobtread.api.taskTemplates.get` | `read` | Returns a task template by id. |
| `taskTemplates.list` | `jobtread.api.taskTemplates.list` | `read` | Lists task templates of an organization. |
| `taskTemplates.update` | `jobtread.api.taskTemplates.update` | `write` | Updates a task template. Only the fields you send change. |
| `taskTypes.addMapping` | `jobtread.api.taskTypes.addMapping` | `write` | Maps an outside name to a task type, so imports match it. |
| `taskTypes.create` | `jobtread.api.taskTypes.create` | `write` | Creates a task type. |
| `taskTypes.delete` | `jobtread.api.taskTypes.delete` | `destructive` | Deletes a task type. This cannot be undone here. |
| `taskTypes.get` | `jobtread.api.taskTypes.get` | `read` | Returns a task type by id. |
| `taskTypes.list` | `jobtread.api.taskTypes.list` | `read` | Lists task types of an organization. |
| `taskTypes.listMappings` | `jobtread.api.taskTypes.listMappings` | `read` | Lists task type mappings of an organization. |
| `taskTypes.removeMapping` | `jobtread.api.taskTypes.removeMapping` | `write` | Removes an outside name from a task type. |
| `taskTypes.update` | `jobtread.api.taskTypes.update` | `write` | Updates a task type. Only the fields you send change. |
| `timeEntries.create` | `jobtread.api.timeEntries.create` | `write` | Records a time entry. Leave endedAt out to start a running clock. Automations set up in JobTread can run and may message the customer. |
| `timeEntries.delete` | `jobtread.api.timeEntries.delete` | `destructive` | Deletes a time entry. This cannot be undone here. |
| `timeEntries.get` | `jobtread.api.timeEntries.get` | `read` | Returns a time entry by id. |
| `timeEntries.list` | `jobtread.api.timeEntries.list` | `read` | Lists time entries of an organization, a job or a user. |
| `timeEntries.update` | `jobtread.api.timeEntries.update` | `write` | Updates a time entry. endNow stops a running clock. Automations set up in JobTread can run and may message the customer. |
| `units.addMapping` | `jobtread.api.units.addMapping` | `write` | Maps an outside name to a unit, so imports match it. |
| `units.create` | `jobtread.api.units.create` | `write` | Creates a unit. |
| `units.delete` | `jobtread.api.units.delete` | `destructive` | Deletes a unit, or merges it into the one in mergeWithUnitId. |
| `units.get` | `jobtread.api.units.get` | `read` | Returns a unit by id. |
| `units.list` | `jobtread.api.units.list` | `read` | Lists units of an organization. |
| `units.listMappings` | `jobtread.api.units.listMappings` | `read` | Lists unit mappings of an organization. |
| `units.removeMapping` | `jobtread.api.units.removeMapping` | `write` | Removes an outside name from a unit. |
| `units.update` | `jobtread.api.units.update` | `write` | Updates a unit. Only the fields you send change. |
| `userCertifications.list` | `jobtread.api.userCertifications.list` | `read` | Lists user certifications of a user. |
| `users.get` | `jobtread.api.users.get` | `read` | Returns a user by id. |
| `webForms.createForCustomers` | `jobtread.api.webForms.createForCustomers` | `destructive` | Publishes a web form where anyone with the link can sign up as a customer. |
| `webForms.createForVendors` | `jobtread.api.webForms.createForVendors` | `destructive` | Publishes a web form where anyone with the link can sign up as a vendor. |
| `webForms.delete` | `jobtread.api.webForms.delete` | `destructive` | Deletes a public web form. This cannot be undone here. |
| `webForms.get` | `jobtread.api.webForms.get` | `read` | Returns a public web form by id. |
| `webForms.list` | `jobtread.api.webForms.list` | `read` | Lists public web forms of an organization. |
| `webForms.update` | `jobtread.api.webForms.update` | `destructive` | Changes a public web form. |
| `webhooks.create` | `jobtread.api.webhooks.create` | `destructive` | Sends the chosen events to a URL from now on. |
| `webhooks.delete` | `jobtread.api.webhooks.delete` | `destructive` | Stops sending events to a URL. |
| `webhooks.get` | `jobtread.api.webhooks.get` | `read` | Returns a webhook by id. |
| `webhooks.list` | `jobtread.api.webhooks.list` | `read` | Lists webhooks of an organization. |
| `workflowRuns.cancel` | `jobtread.api.workflowRuns.cancel` | `destructive` | Cancels a run of an automation. |
| `workflowRuns.create` | `jobtread.api.workflowRuns.create` | `destructive` | Runs an automation now or at a set time. |
| `workflowRuns.get` | `jobtread.api.workflowRuns.get` | `read` | Returns a workflow run by id. |
| `workflowRuns.list` | `jobtread.api.workflowRuns.list` | `read` | Lists workflow runs of an organization. |
| `workflowRuns.rerun` | `jobtread.api.workflowRuns.rerun` | `destructive` | Runs an automation again with the same input. |
| `workflows.create` | `jobtread.api.workflows.create` | `destructive` | Creates an automation. With isActive it starts at once. |
| `workflows.delete` | `jobtread.api.workflows.delete` | `destructive` | Deletes a workflow. This cannot be undone here. |
| `workflows.get` | `jobtread.api.workflows.get` | `read` | Returns a workflow by id. |
| `workflows.list` | `jobtread.api.workflows.list` | `read` | Lists workflows of an organization. |
| `workflows.update` | `jobtread.api.workflows.update` | `destructive` | Changes an automation or turns it on or off. |

## Auth

In JobTread, open your profile, choose API Grants, and create a grant. Copy the grant key right away, because JobTread shows it once. A key stops working after three months without use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jobtread

## License

Apache-2.0
