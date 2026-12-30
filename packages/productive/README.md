# @corsair-dev/productive

Run an agency in Productive: projects, tasks, time, budgets, invoices, people, resource planning and reports.

## Install

```bash
pnpm add @corsair-dev/productive
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `absenceTypes.get` | `productive.api.absenceTypes.get` | `read` | Get a kind of absence. |
| `absenceTypes.list` | `productive.api.absenceTypes.list` | `read` | List the kinds of absence, such as vacation and sick leave. |
| `activities.get` | `productive.api.activities.get` | `read` | Get an activity. |
| `activities.list` | `productive.api.activities.list` | `read` | List what people did, newest first: changes, comments and emails. |
| `approvals.approve` | `productive.api.approvals.approve` | `destructive` | Approve a request as the user of this token. It can let time, expenses or bookings go through. |
| `approvals.get` | `productive.api.approvals.get` | `read` | Get an approval request. |
| `approvals.list` | `productive.api.approvals.list` | `read` | List what waits for approval, and who decides. |
| `approvals.reject` | `productive.api.approvals.reject` | `destructive` | Refuse a request as the user of this token. |
| `attachments.get` | `productive.api.attachments.get` | `read` | Get one file with its link. |
| `attachments.list` | `productive.api.attachments.list` | `read` | List files attached to tasks, comments, invoices and other records. |
| `attachments.remove` | `productive.api.attachments.remove` | `destructive` | Delete a file. |
| `automaticInvoicingRules.create` | `productive.api.automaticInvoicingRules.create` | `destructive` | Let Productive create invoices for a budget by itself. |
| `automaticInvoicingRules.get` | `productive.api.automaticInvoicingRules.get` | `read` | Get an automatic invoicing rule. |
| `automaticInvoicingRules.list` | `productive.api.automaticInvoicingRules.list` | `read` | List automatic invoicing rules. |
| `automaticInvoicingRules.remove` | `productive.api.automaticInvoicingRules.remove` | `destructive` | Delete an automatic invoicing rule. |
| `automaticInvoicingRules.update` | `productive.api.automaticInvoicingRules.update` | `destructive` | Change when Productive creates invoices for a budget by itself. |
| `bankAccounts.get` | `productive.api.bankAccounts.get` | `read` | Get a bank account. |
| `bankAccounts.list` | `productive.api.bankAccounts.list` | `read` | List the bank accounts of the organization that invoices name. |
| `bills.create` | `productive.api.bills.create` | `write` | Add a supplier bill. |
| `bills.get` | `productive.api.bills.get` | `read` | Get a supplier bill. |
| `bills.list` | `productive.api.bills.list` | `read` | List supplier bills. |
| `bills.remove` | `productive.api.bills.remove` | `destructive` | Delete a supplier bill. |
| `bills.update` | `productive.api.bills.update` | `write` | Change a supplier bill. Only the fields you send change. |
| `bookings.create` | `productive.api.bookings.create` | `write` | Plan a person on a service, or plan time off with an event. time and total_time are in minutes. Time off can need approval. |
| `bookings.get` | `productive.api.bookings.get` | `read` | Get a booking. |
| `bookings.list` | `productive.api.bookings.list` | `read` | List planned work and time off by person, project or date. |
| `bookings.remove` | `productive.api.bookings.remove` | `destructive` | Delete a booking. |
| `bookings.update` | `productive.api.bookings.update` | `write` | Change a booking. |
| `comments.addReaction` | `productive.api.comments.addReaction` | `destructive` | React to a comment with an emoji. Everyone who sees the comment sees it. |
| `comments.create` | `productive.api.comments.create` | `destructive` | Publish a comment. Followers are told about it, and clients with access can read it. Use comments.createDraft to only prepare one. |
| `comments.createDraft` | `productive.api.comments.createDraft` | `write` | Prepare a comment that only you see until it is published. |
| `comments.get` | `productive.api.comments.get` | `read` | Get a comment. |
| `comments.list` | `productive.api.comments.list` | `read` | List comments on tasks, deals, invoices, companies and other records. |
| `comments.pin` | `productive.api.comments.pin` | `destructive` | Pin a comment for everyone who can see it. |
| `comments.remove` | `productive.api.comments.remove` | `destructive` | Delete a comment. |
| `comments.removeReaction` | `productive.api.comments.removeReaction` | `write` | Take back your reaction to a comment. |
| `comments.unpin` | `productive.api.comments.unpin` | `destructive` | Unpin a comment for everyone who can see it. |
| `comments.update` | `productive.api.comments.update` | `destructive` | Change a comment. People who can see it read the new text. |
| `companies.archive` | `productive.api.companies.archive` | `write` | Archive a company. |
| `companies.create` | `productive.api.companies.create` | `write` | Add a client company. For its billing details, use companies.updateBilling afterwards. |
| `companies.get` | `productive.api.companies.get` | `read` | Get a company. |
| `companies.list` | `productive.api.companies.list` | `read` | List client companies by name, tag or status. |
| `companies.restore` | `productive.api.companies.restore` | `write` | Bring back an archived company. |
| `companies.update` | `productive.api.companies.update` | `write` | Change the name, code, domains, tags or custom fields of a company. For billing, use companies.updateBilling. |
| `companies.updateBilling` | `productive.api.companies.updateBilling` | `destructive` | Change how a company is billed: its billing name, VAT number, currency, payment terms and defaults for new invoices. |
| `contactEntries.create` | `productive.api.contactEntries.create` | `write` | Add an email, phone number, website or address. For billing details, use contactEntries.updateBilling afterwards. |
| `contactEntries.get` | `productive.api.contactEntries.get` | `read` | Get a contact detail. |
| `contactEntries.list` | `productive.api.contactEntries.list` | `read` | List emails, phone numbers and addresses of companies and people. |
| `contactEntries.remove` | `productive.api.contactEntries.remove` | `destructive` | Delete a contact detail. |
| `contactEntries.update` | `productive.api.contactEntries.update` | `write` | Change a contact detail. Only the fields you send change. |
| `contactEntries.updateBilling` | `productive.api.contactEntries.updateBilling` | `destructive` | Change the billing email, billing address or VAT number of a contact detail. Invoices go there. |
| `customFieldOptions.archive` | `productive.api.customFieldOptions.archive` | `destructive` | Archive an option of a custom field. The API can't bring it back. |
| `customFieldOptions.create` | `productive.api.customFieldOptions.create` | `write` | Add a custom field option. |
| `customFieldOptions.get` | `productive.api.customFieldOptions.get` | `read` | Get a custom field option. |
| `customFieldOptions.list` | `productive.api.customFieldOptions.list` | `read` | List custom field options. |
| `customFieldOptions.update` | `productive.api.customFieldOptions.update` | `write` | Change a custom field option. Only the fields you send change. |
| `customFields.archive` | `productive.api.customFields.archive` | `destructive` | Archive a custom field. It disappears from records, and the API can't bring it back. |
| `customFields.create` | `productive.api.customFields.create` | `write` | Add a custom field. |
| `customFields.get` | `productive.api.customFields.get` | `read` | Get a custom field. |
| `customFields.list` | `productive.api.customFields.list` | `read` | List custom fields. Values on a record are keyed by the ID of the field. |
| `customFields.update` | `productive.api.customFields.update` | `write` | Change a custom field. Only the fields you send change. |
| `deals.close` | `productive.api.deals.close` | `destructive` | Close a deal, or mark a budget as delivered. People can no longer log time on it, and destroy_future_bookings cancels its bookings. |
| `deals.copy` | `productive.api.deals.copy` | `write` | Copy a deal or budget. |
| `deals.create` | `productive.api.deals.create` | `write` | Add a deal, or a budget with budget true. The organization's automations may message people or clients. |
| `deals.createBudgetFromDeal` | `productive.api.deals.createBudgetFromDeal` | `destructive` | Turn a won deal into a budget. It can move time, expenses and bookings, and copy who has access. |
| `deals.get` | `productive.api.deals.get` | `read` | Get one deal or budget. |
| `deals.list` | `productive.api.deals.list` | `read` | List deals and budgets. Filter type 1 for deals and 2 for budgets. |
| `deals.open` | `productive.api.deals.open` | `destructive` | Open a closed deal or budget again. People can log time on it. |
| `deals.remove` | `productive.api.deals.remove` | `destructive` | Delete a deal or budget with its services. |
| `deals.setClientAccess` | `productive.api.deals.setClientAccess` | `destructive` | Choose whether client contacts can open a budget and see its numbers. |
| `deals.update` | `productive.api.deals.update` | `write` | Change a deal or budget: name, stage, dates, people, probability or tags. The organization's automations may message people or clients. |
| `deals.updateFinancials` | `productive.api.deals.updateFinancials` | `destructive` | Change the currency, tax rate, invoicing state or how billable time is rounded on a deal or budget. It changes what the client is billed. |
| `dealStatuses.create` | `productive.api.dealStatuses.create` | `write` | Add a pipeline stage. |
| `dealStatuses.get` | `productive.api.dealStatuses.get` | `read` | Get a pipeline stage. |
| `dealStatuses.list` | `productive.api.dealStatuses.list` | `read` | List pipeline stages. |
| `dealStatuses.update` | `productive.api.dealStatuses.update` | `destructive` | Change a pipeline stage. It changes what people can log on every deal in it. |
| `discussions.create` | `productive.api.discussions.create` | `write` | Add a discussion. |
| `discussions.get` | `productive.api.discussions.get` | `read` | Get a discussion. |
| `discussions.list` | `productive.api.discussions.list` | `read` | List discussions in docs. |
| `discussions.remove` | `productive.api.discussions.remove` | `destructive` | Delete a discussion. |
| `discussions.reopen` | `productive.api.discussions.reopen` | `write` | Open a discussion again. |
| `discussions.resolve` | `productive.api.discussions.resolve` | `write` | Close a discussion. |
| `discussions.update` | `productive.api.discussions.update` | `write` | Change a discussion. Only the fields you send change. |
| `docs.appendHtml` | `productive.api.docs.appendHtml` | `destructive` | Add HTML to the end of a doc. If the doc is published, anyone with the link sees it. |
| `docs.appendMarkdown` | `productive.api.docs.appendMarkdown` | `destructive` | Add Markdown text to the end of a doc. If the doc is published, anyone with the link sees it. |
| `docs.copy` | `productive.api.docs.copy` | `destructive` | Copy a doc with the docs under it. The copy of a doc under another one stays next to it, so when that doc is published, anyone with the link can read the copy. |
| `docs.create` | `productive.api.docs.create` | `write` | Write a new doc in Markdown, in a project or on its own. To put it under another doc, use docs.createUnder. |
| `docs.createUnder` | `productive.api.docs.createUnder` | `destructive` | Write a doc in Markdown under another doc. Who can open that doc can open this one, and when it is published, anyone with the link can. |
| `docs.get` | `productive.api.docs.get` | `read` | Get one doc with its text in Productive's own format. |
| `docs.list` | `productive.api.docs.list` | `read` | List docs by project, parent, author or text. |
| `docs.move` | `productive.api.docs.move` | `destructive` | Move a doc under another one. It loses its own members and its project, and people who can open the new place can open it. When that is published, anyone with the link can. |
| `docs.publish` | `productive.api.docs.publish` | `destructive` | Put a doc on a public web address that anyone with the link can read. |
| `docs.remove` | `productive.api.docs.remove` | `destructive` | Delete a doc with the docs under it. |
| `docs.replaceHtml` | `productive.api.docs.replaceHtml` | `destructive` | Replace the whole text of a doc with HTML. The old text is gone from the doc, so read it first. |
| `docs.replaceMarkdown` | `productive.api.docs.replaceMarkdown` | `destructive` | Replace the whole text of a doc with Markdown. The old text is gone from the doc, so read it first. |
| `docs.unpublish` | `productive.api.docs.unpublish` | `destructive` | Take a doc off its public web address. |
| `documentTypes.get` | `productive.api.documentTypes.get` | `read` | Get a document template. |
| `documentTypes.list` | `productive.api.documentTypes.list` | `read` | List document templates. |
| `entitlements.create` | `productive.api.entitlements.create` | `destructive` | Add a time off allowance. |
| `entitlements.get` | `productive.api.entitlements.get` | `read` | Get a time off allowance. |
| `entitlements.list` | `productive.api.entitlements.list` | `read` | List how much time off people have and used. |
| `entitlements.remove` | `productive.api.entitlements.remove` | `destructive` | Delete a time off allowance. |
| `entitlements.update` | `productive.api.entitlements.update` | `destructive` | Change a time off allowance. Only the fields you send change. |
| `exchangeRates.list` | `productive.api.exchangeRates.list` | `read` | List exchange rates. |
| `expenses.approve` | `productive.api.expenses.approve` | `destructive` | Approve an expense. It can then be paid back and billed. |
| `expenses.create` | `productive.api.expenses.create` | `write` | Record an expense on a service of a budget. amount is a whole number, and Productive counts money in cents elsewhere, so read one with expenses.get to be sure. |
| `expenses.get` | `productive.api.expenses.get` | `read` | Get an expense. |
| `expenses.list` | `productive.api.expenses.list` | `read` | List expenses by person, budget, vendor, date or state. |
| `expenses.reject` | `productive.api.expenses.reject` | `destructive` | Refuse an expense. The person sees your reason. |
| `expenses.remove` | `productive.api.expenses.remove` | `destructive` | Delete an expense. |
| `expenses.unapprove` | `productive.api.expenses.unapprove` | `destructive` | Take back the approval of an expense. |
| `expenses.unreject` | `productive.api.expenses.unreject` | `destructive` | Take back the refusal of an expense. |
| `expenses.update` | `productive.api.expenses.update` | `write` | Change the name, date, description, person, vendor or service of an expense. For amounts, markup and payment, use expenses.updateAmounts. |
| `expenses.updateAmounts` | `productive.api.expenses.updateAmounts` | `destructive` | Change what an expense costs, what the client is billed for it, its tax, or whether it is paid. |
| `folders.archive` | `productive.api.folders.archive` | `write` | Archive a folder with its task lists. |
| `folders.create` | `productive.api.folders.create` | `write` | Add a folder. |
| `folders.get` | `productive.api.folders.get` | `read` | Get a folder. |
| `folders.list` | `productive.api.folders.list` | `read` | List the folders, also called boards, of a project. |
| `folders.move` | `productive.api.folders.move` | `destructive` | Move a folder with its task lists and tasks to another project. People who are not members there are removed as assignees and followers. map says which status becomes which when the workflow differs. |
| `folders.reposition` | `productive.api.folders.reposition` | `write` | Move a folder between two others. |
| `folders.restore` | `productive.api.folders.restore` | `write` | Bring back an archived folder with its task lists. Clients see it again if it is not hidden. |
| `folders.setVisibility` | `productive.api.folders.setVisibility` | `destructive` | Hide a folder from clients or show it. hidden false shows the folder and everything in it to clients who have access to the project. |
| `folders.update` | `productive.api.folders.update` | `write` | Rename a folder or change its place in the order. For whether clients see it, use folders.setVisibility. To move it, use folders.move. |
| `holidayCalendars.get` | `productive.api.holidayCalendars.get` | `read` | Get a holiday calendar. |
| `holidayCalendars.list` | `productive.api.holidayCalendars.list` | `read` | List holiday calendars. |
| `holidays.create` | `productive.api.holidays.create` | `write` | Add a public holiday. |
| `holidays.get` | `productive.api.holidays.get` | `read` | Get a public holiday. |
| `holidays.list` | `productive.api.holidays.list` | `read` | List public holidays. |
| `holidays.remove` | `productive.api.holidays.remove` | `destructive` | Delete a public holiday. |
| `holidays.update` | `productive.api.holidays.update` | `write` | Change a public holiday. Only the fields you send change. |
| `invoiceAttributions.create` | `productive.api.invoiceAttributions.create` | `destructive` | Add an invoice attribution. |
| `invoiceAttributions.get` | `productive.api.invoiceAttributions.get` | `read` | Get an invoice attribution. |
| `invoiceAttributions.list` | `productive.api.invoiceAttributions.list` | `read` | List how invoice amounts are split over budgets. |
| `invoiceAttributions.remove` | `productive.api.invoiceAttributions.remove` | `destructive` | Delete an invoice attribution. |
| `invoiceAttributions.update` | `productive.api.invoiceAttributions.update` | `destructive` | Change an invoice attribution. Only the fields you send change. |
| `invoices.copy` | `productive.api.invoices.copy` | `write` | Copy an invoice as a new draft. |
| `invoices.create` | `productive.api.invoices.create` | `write` | Start a draft invoice. Add lines with lineItems.create, then use invoices.finalize and invoices.send. |
| `invoices.createCreditNote` | `productive.api.invoices.createCreditNote` | `destructive` | Make a credit note for an invoice. |
| `invoices.finalize` | `productive.api.invoices.finalize` | `destructive` | Finish a draft invoice. It gets its number and becomes a legal document. |
| `invoices.get` | `productive.api.invoices.get` | `read` | Get an invoice. |
| `invoices.list` | `productive.api.invoices.list` | `read` | List invoices by client, state, date or amount due. |
| `invoices.remove` | `productive.api.invoices.remove` | `destructive` | Delete an invoice. |
| `invoices.send` | `productive.api.invoices.send` | `destructive` | Email an invoice to a client. to, cc and bcc take email addresses. |
| `invoices.update` | `productive.api.invoices.update` | `destructive` | Change an invoice. Dates, tax and bank details change what the client owes and where they pay. The currency is set when the invoice is made. |
| `jobRoles.get` | `productive.api.jobRoles.get` | `read` | Get a job role. |
| `jobRoles.list` | `productive.api.jobRoles.list` | `read` | List job roles. |
| `lineItems.create` | `productive.api.lineItems.create` | `destructive` | Add a line to an invoice. It changes the total. |
| `lineItems.get` | `productive.api.lineItems.get` | `read` | Get an invoice line. |
| `lineItems.list` | `productive.api.lineItems.list` | `read` | List invoice lines. |
| `lineItems.remove` | `productive.api.lineItems.remove` | `destructive` | Delete a line of an invoice. It changes the total. |
| `lineItems.update` | `productive.api.lineItems.update` | `destructive` | Change a line of an invoice. It changes the total. |
| `lostReasons.create` | `productive.api.lostReasons.create` | `write` | Add a lost reason. |
| `lostReasons.get` | `productive.api.lostReasons.get` | `read` | Get a lost reason. |
| `lostReasons.list` | `productive.api.lostReasons.list` | `read` | List lost reasons. |
| `lostReasons.update` | `productive.api.lostReasons.update` | `write` | Change a lost reason. Only the fields you send change. |
| `memberships.create` | `productive.api.memberships.create` | `destructive` | Give a person or team access to a project, deal, doc, dashboard or survey. |
| `memberships.get` | `productive.api.memberships.get` | `read` | Get an access right. |
| `memberships.list` | `productive.api.memberships.list` | `read` | List who has access to projects, deals, docs, dashboards and surveys. |
| `memberships.remove` | `productive.api.memberships.remove` | `destructive` | Take away an access right. |
| `memberships.update` | `productive.api.memberships.update` | `destructive` | Change the level of an access right. |
| `milestones.create` | `productive.api.milestones.create` | `write` | Add a project milestone. |
| `milestones.get` | `productive.api.milestones.get` | `read` | Get a project milestone. |
| `milestones.list` | `productive.api.milestones.list` | `read` | List project milestones. |
| `milestones.remove` | `productive.api.milestones.remove` | `destructive` | Delete a project milestone. |
| `milestones.update` | `productive.api.milestones.update` | `write` | Change a project milestone. Only the fields you send change. project_id moves it to another project. |
| `notifications.get` | `productive.api.notifications.get` | `read` | Get a notification. |
| `notifications.list` | `productive.api.notifications.list` | `read` | List notifications of the user of this token. |
| `notifications.markRead` | `productive.api.notifications.markRead` | `write` | Mark a notification as read. |
| `notifications.markUnread` | `productive.api.notifications.markUnread` | `write` | Mark a notification as unread. |
| `organizationMemberships.get` | `productive.api.organizationMemberships.get` | `read` | Get an organization membership. |
| `organizationMemberships.list` | `productive.api.organizationMemberships.list` | `read` | List the organizations of the user of this token. |
| `organizations.get` | `productive.api.organizations.get` | `read` | Get an organization with its settings. |
| `organizations.list` | `productive.api.organizations.list` | `read` | List organizations. |
| `paymentReminders.create` | `productive.api.paymentReminders.create` | `destructive` | Plan an email that reminds a client to pay an invoice. |
| `paymentReminders.get` | `productive.api.paymentReminders.get` | `read` | Get a payment reminder. |
| `paymentReminders.list` | `productive.api.paymentReminders.list` | `read` | List emails that remind clients to pay. |
| `paymentReminders.remove` | `productive.api.paymentReminders.remove` | `destructive` | Delete a payment reminder. |
| `paymentReminders.update` | `productive.api.paymentReminders.update` | `destructive` | Change an email that reminds a client to pay. |
| `paymentReminderSequences.get` | `productive.api.paymentReminderSequences.get` | `read` | Get a payment reminder plan. |
| `paymentReminderSequences.list` | `productive.api.paymentReminderSequences.list` | `read` | List payment reminder plans. |
| `payments.create` | `productive.api.payments.create` | `destructive` | Record a payment on an invoice. No money moves, but the invoice counts as paid by that amount. |
| `payments.get` | `productive.api.payments.get` | `read` | Get a payment. |
| `payments.list` | `productive.api.payments.list` | `read` | List payments on invoices. |
| `payments.remove` | `productive.api.payments.remove` | `destructive` | Delete a payment. |
| `payments.update` | `productive.api.payments.update` | `destructive` | Change a payment. Only the fields you send change. |
| `people.activate` | `productive.api.people.activate` | `destructive` | Give a person their access back. |
| `people.archive` | `productive.api.people.archive` | `destructive` | Archive a person. They can no longer sign in. |
| `people.create` | `productive.api.people.create` | `write` | Add a contact or a placeholder. It gives no access. people.invite does that, and people.updateEmail sets the email. |
| `people.deactivate` | `productive.api.people.deactivate` | `destructive` | Take away the access of a person. |
| `people.get` | `productive.api.people.get` | `read` | Get a person. |
| `people.invite` | `productive.api.people.invite` | `destructive` | Invite a person by email to become a user. They get access and can take a paid seat. |
| `people.list` | `productive.api.people.list` | `read` | List people: colleagues, client contacts and placeholders. |
| `people.resendInvitation` | `productive.api.people.resendInvitation` | `destructive` | Send an invitation again by email. |
| `people.restore` | `productive.api.people.restore` | `destructive` | Bring back an archived person. |
| `people.update` | `productive.api.people.update` | `write` | Change a person. Only the fields you send change. |
| `people.updateAccess` | `productive.api.people.updateAccess` | `destructive` | Change what a person may do: their role, company, seat and time tracking rules. A role decides what they can see and change. company_id can turn a colleague into a client contact or back. The time_unlocked fields let them change time that is locked. |
| `people.updateEmail` | `productive.api.people.updateEmail` | `destructive` | Change the email of a person. Someone who is a user signs in with it. |
| `pipelines.create` | `productive.api.pipelines.create` | `write` | Add a sales pipeline. |
| `pipelines.get` | `productive.api.pipelines.get` | `read` | Get a sales pipeline. |
| `pipelines.list` | `productive.api.pipelines.list` | `read` | List sales pipelines. |
| `pipelines.update` | `productive.api.pipelines.update` | `write` | Change a sales pipeline. Only the fields you send change. |
| `prices.create` | `productive.api.prices.create` | `write` | Add a price. |
| `prices.get` | `productive.api.prices.get` | `read` | Get a price. |
| `prices.list` | `productive.api.prices.list` | `read` | List the prices on rate cards. |
| `prices.remove` | `productive.api.prices.remove` | `destructive` | Delete a price. |
| `prices.update` | `productive.api.prices.update` | `destructive` | Change a price on a rate card. New services take it. |
| `projects.archive` | `productive.api.projects.archive` | `destructive` | Archive a project. It also pauses its recurring budgets, marks its open budgets as delivered and removes its future bookings. Tasks and logged time stay. |
| `projects.changeWorkflow` | `productive.api.projects.changeWorkflow` | `destructive` | Move a project to another workflow. map says which old status becomes which new one, and every task changes with it. |
| `projects.copy` | `productive.api.projects.copy` | `destructive` | Copy a project or make one from a template. With copy_memberships, the same people get access, so check who they are first. |
| `projects.create` | `productive.api.projects.create` | `write` | Add a project. project_type_id 1 is internal and 2 is for a client. |
| `projects.get` | `productive.api.projects.get` | `read` | Get a project. |
| `projects.list` | `productive.api.projects.list` | `read` | List projects by client, manager, status or dates. |
| `projects.remove` | `productive.api.projects.remove` | `destructive` | Delete a project with everything in it. projects.archive keeps it. |
| `projects.restore` | `productive.api.projects.restore` | `write` | Bring back an archived project. Productive does not say that bookings and budgets come back with it. |
| `projects.subscribe` | `productive.api.projects.subscribe` | `write` | Follow a project as the user of this token. |
| `projects.unsubscribe` | `productive.api.projects.unsubscribe` | `write` | Stop following a project as the user of this token. |
| `projects.update` | `productive.api.projects.update` | `write` | Change a project. Only the fields you send change. |
| `proposals.approve` | `productive.api.proposals.approve` | `destructive` | Approve a proposal inside your organization. |
| `proposals.create` | `productive.api.proposals.create` | `write` | Add a proposal. |
| `proposals.get` | `productive.api.proposals.get` | `read` | Get a proposal. |
| `proposals.list` | `productive.api.proposals.list` | `read` | List proposals for deals. |
| `proposals.publish` | `productive.api.proposals.publish` | `destructive` | Turn the public link of a proposal on or off. |
| `proposals.reject` | `productive.api.proposals.reject` | `destructive` | Refuse a proposal inside your organization. |
| `proposals.remove` | `productive.api.proposals.remove` | `destructive` | Delete a proposal. |
| `proposals.send` | `productive.api.proposals.send` | `destructive` | Email a proposal to a client. |
| `proposals.update` | `productive.api.proposals.update` | `destructive` | Change a proposal. Someone who has the link reads the new version. |
| `purchaseOrders.create` | `productive.api.purchaseOrders.create` | `write` | Add a purchase order. |
| `purchaseOrders.get` | `productive.api.purchaseOrders.get` | `read` | Get a purchase order. |
| `purchaseOrders.list` | `productive.api.purchaseOrders.list` | `read` | List purchase orders. |
| `purchaseOrders.remove` | `productive.api.purchaseOrders.remove` | `destructive` | Delete a purchase order. |
| `purchaseOrders.send` | `productive.api.purchaseOrders.send` | `destructive` | Email a purchase order to a vendor. |
| `purchaseOrders.update` | `productive.api.purchaseOrders.update` | `destructive` | Change a purchase order. The vendor may already have it. |
| `rateCards.archive` | `productive.api.rateCards.archive` | `write` | Archive a rate card. |
| `rateCards.create` | `productive.api.rateCards.create` | `write` | Add a rate card. |
| `rateCards.get` | `productive.api.rateCards.get` | `read` | Get a rate card. |
| `rateCards.list` | `productive.api.rateCards.list` | `read` | List rate cards. |
| `rateCards.remove` | `productive.api.rateCards.remove` | `destructive` | Delete a rate card. |
| `rateCards.restore` | `productive.api.rateCards.restore` | `write` | Bring back an archived rate card. |
| `rateCards.update` | `productive.api.rateCards.update` | `write` | Change a rate card. Only the fields you send change. |
| `reports.automation` | `productive.api.reports.automation` | `read` | Report on automation runs. Group and filter it to keep it small. |
| `reports.balancingHour` | `productive.api.reports.balancingHour` | `read` | Report on overtime balances. Group and filter it to keep it small. |
| `reports.bill` | `productive.api.reports.bill` | `read` | Report on bills. Group and filter it to keep it small. |
| `reports.booking` | `productive.api.reports.booking` | `read` | Report on bookings. Group and filter it to keep it small. |
| `reports.budget` | `productive.api.reports.budget` | `read` | Report on budgets: spent, left, revenue, cost and profit. Group and filter it to keep it small. |
| `reports.company` | `productive.api.reports.company` | `read` | Report on companies. Group and filter it to keep it small. |
| `reports.deal` | `productive.api.reports.deal` | `read` | Report on deals. Group and filter it to keep it small. |
| `reports.dealFunnel` | `productive.api.reports.dealFunnel` | `read` | Report on how deals move through the pipeline. Group and filter it to keep it small. |
| `reports.entitlement` | `productive.api.reports.entitlement` | `read` | Report on time off allowances. Group and filter it to keep it small. |
| `reports.expense` | `productive.api.reports.expense` | `read` | Report on expenses. Group and filter it to keep it small. |
| `reports.expenseLineItem` | `productive.api.reports.expenseLineItem` | `read` | Report on expense line items. Group and filter it to keep it small. |
| `reports.financialItem` | `productive.api.reports.financialItem` | `read` | Report on revenue, cost and profit from every source. Group and filter it to keep it small. |
| `reports.invoice` | `productive.api.reports.invoice` | `read` | Report on invoices. Group and filter it to keep it small. |
| `reports.lineItem` | `productive.api.reports.lineItem` | `read` | Report on invoice lines. Group and filter it to keep it small. |
| `reports.page` | `productive.api.reports.page` | `read` | Report on docs. Group and filter it to keep it small. |
| `reports.payment` | `productive.api.reports.payment` | `read` | Report on payments. Group and filter it to keep it small. |
| `reports.payrollItem` | `productive.api.reports.payrollItem` | `read` | Report on payroll. Group and filter it to keep it small. |
| `reports.person` | `productive.api.reports.person` | `read` | Report on people: roles, cost and capacity. Group and filter it to keep it small. |
| `reports.price` | `productive.api.reports.price` | `read` | Report on rate card prices. Group and filter it to keep it small. |
| `reports.project` | `productive.api.reports.project` | `read` | Report on projects. Group and filter it to keep it small. |
| `reports.projectMilestone` | `productive.api.reports.projectMilestone` | `read` | Report on milestones. Group and filter it to keep it small. |
| `reports.proposal` | `productive.api.reports.proposal` | `read` | Report on proposals. Group and filter it to keep it small. |
| `reports.purchaseOrder` | `productive.api.reports.purchaseOrder` | `read` | Report on purchase orders. Group and filter it to keep it small. |
| `reports.resourceRequest` | `productive.api.reports.resourceRequest` | `read` | Report on resource requests. Group and filter it to keep it small. |
| `reports.salary` | `productive.api.reports.salary` | `read` | Report on salaries. Group and filter it to keep it small. |
| `reports.service` | `productive.api.reports.service` | `read` | Report on services. Group and filter it to keep it small. |
| `reports.survey` | `productive.api.reports.survey` | `read` | Report on survey answers. Group and filter it to keep it small. |
| `reports.task` | `productive.api.reports.task` | `read` | Report on tasks. Group and filter it to keep it small. |
| `reports.time` | `productive.api.reports.time` | `read` | Report on time: worked, billable, planned and available, with cost and revenue. Group and filter it to keep it small. |
| `reports.timeEntry` | `productive.api.reports.timeEntry` | `read` | Report on time entries. Group and filter it to keep it small. |
| `reports.timesheet` | `productive.api.reports.timesheet` | `read` | Report on timesheets. Group and filter it to keep it small. |
| `resourceRequests.cancel` | `productive.api.resourceRequests.cancel` | `destructive` | Cancel a resource request. |
| `resourceRequests.create` | `productive.api.resourceRequests.create` | `write` | Add a resource request. |
| `resourceRequests.get` | `productive.api.resourceRequests.get` | `read` | Get a resource request. |
| `resourceRequests.list` | `productive.api.resourceRequests.list` | `read` | List requests for people on projects. |
| `resourceRequests.reject` | `productive.api.resourceRequests.reject` | `destructive` | Refuse a resource request. |
| `resourceRequests.remove` | `productive.api.resourceRequests.remove` | `destructive` | Delete a resource request. |
| `resourceRequests.resolve` | `productive.api.resourceRequests.resolve` | `destructive` | Answer a resource request with bookings. It plans those people. |
| `resourceRequests.update` | `productive.api.resourceRequests.update` | `write` | Change a resource request. Only the fields you send change. |
| `roles.get` | `productive.api.roles.get` | `read` | Get a permission role. |
| `roles.list` | `productive.api.roles.list` | `read` | List permission roles. |
| `salaries.create` | `productive.api.salaries.create` | `destructive` | Add the salary and working hours of a person. |
| `salaries.get` | `productive.api.salaries.get` | `read` | Get a salary. |
| `salaries.list` | `productive.api.salaries.list` | `read` | List salaries and working hours of people. |
| `salaries.remove` | `productive.api.salaries.remove` | `destructive` | Delete a salary. |
| `salaries.update` | `productive.api.salaries.update` | `destructive` | Change the salary or working hours of a person. |
| `sections.create` | `productive.api.sections.create` | `write` | Add a budget section. |
| `sections.get` | `productive.api.sections.get` | `read` | Get a budget section. |
| `sections.list` | `productive.api.sections.list` | `read` | List budget sections. |
| `sections.remove` | `productive.api.sections.remove` | `destructive` | Delete a budget section. |
| `sections.update` | `productive.api.sections.update` | `write` | Change a budget section. Only the fields you send change. |
| `serviceAssignments.create` | `productive.api.serviceAssignments.create` | `write` | Let a person log time on a service. |
| `serviceAssignments.get` | `productive.api.serviceAssignments.get` | `read` | Get a service assignment. |
| `serviceAssignments.list` | `productive.api.serviceAssignments.list` | `read` | List who may log time on which service. |
| `serviceAssignments.remove` | `productive.api.serviceAssignments.remove` | `destructive` | Stop a person from logging time on a service. |
| `services.create` | `productive.api.services.create` | `write` | Add a service to a deal or budget. |
| `services.get` | `productive.api.services.get` | `read` | Get a service. |
| `services.list` | `productive.api.services.list` | `read` | List services, the lines of deals and budgets that people log time on. |
| `services.move` | `productive.api.services.move` | `destructive` | Move a service with its expenses to another deal or budget. |
| `services.remove` | `productive.api.services.remove` | `destructive` | Delete a service from a deal or budget. |
| `services.update` | `productive.api.services.update` | `destructive` | Change a service. Its price, billing and limits change what the client is billed. |
| `serviceTypes.archive` | `productive.api.serviceTypes.archive` | `write` | Archive a service type. |
| `serviceTypes.create` | `productive.api.serviceTypes.create` | `write` | Add a service type. |
| `serviceTypes.get` | `productive.api.serviceTypes.get` | `read` | Get a service type. |
| `serviceTypes.list` | `productive.api.serviceTypes.list` | `read` | List service types. |
| `serviceTypes.restore` | `productive.api.serviceTypes.restore` | `write` | Bring back an archived service type. |
| `serviceTypes.update` | `productive.api.serviceTypes.update` | `write` | Change a service type. Only the fields you send change. |
| `subsidiaries.get` | `productive.api.subsidiaries.get` | `read` | Get a subsidiary. |
| `subsidiaries.list` | `productive.api.subsidiaries.list` | `read` | List subsidiaries. |
| `surveyFields.get` | `productive.api.surveyFields.get` | `read` | Get a survey question. |
| `surveyFields.list` | `productive.api.surveyFields.list` | `read` | List survey questions. |
| `surveyResponses.get` | `productive.api.surveyResponses.get` | `read` | Get a survey response. |
| `surveyResponses.list` | `productive.api.surveyResponses.list` | `read` | List the answers to surveys. |
| `surveys.create` | `productive.api.surveys.create` | `write` | Add a survey. |
| `surveys.get` | `productive.api.surveys.get` | `read` | Get a survey. |
| `surveys.list` | `productive.api.surveys.list` | `read` | List surveys and forms. |
| `surveys.remove` | `productive.api.surveys.remove` | `destructive` | Delete a survey. |
| `surveys.update` | `productive.api.surveys.update` | `write` | Change a survey. Only the fields you send change. |
| `surveys.updateAccess` | `productive.api.surveys.updateAccess` | `destructive` | Change who can answer a survey, and whether answers show a name. |
| `tags.get` | `productive.api.tags.get` | `read` | Get a tag. |
| `tags.list` | `productive.api.tags.list` | `read` | List tags. |
| `taskDependencies.create` | `productive.api.taskDependencies.create` | `write` | Link two tasks, so one waits for the other. |
| `taskDependencies.get` | `productive.api.taskDependencies.get` | `read` | Get a task dependency. |
| `taskDependencies.list` | `productive.api.taskDependencies.list` | `read` | List task dependencies. |
| `taskDependencies.remove` | `productive.api.taskDependencies.remove` | `destructive` | Delete a task dependency. |
| `taskDependencies.update` | `productive.api.taskDependencies.update` | `write` | Change a task dependency. Only the fields you send change. |
| `taskLists.archive` | `productive.api.taskLists.archive` | `write` | Archive a task list. |
| `taskLists.copy` | `productive.api.taskLists.copy` | `write` | Copy a task list with its tasks. Clients who see the folder can see the copy. |
| `taskLists.create` | `productive.api.taskLists.create` | `write` | Add a task list. |
| `taskLists.get` | `productive.api.taskLists.get` | `read` | Get a task list. |
| `taskLists.list` | `productive.api.taskLists.list` | `read` | List the task lists of a project or folder. |
| `taskLists.move` | `productive.api.taskLists.move` | `destructive` | Move a task list with its tasks to another folder. Clients who see that folder can see them. In another project, people who are not members there are removed as assignees and followers. map says which status becomes which when the workflow differs. |
| `taskLists.reposition` | `productive.api.taskLists.reposition` | `write` | Move a task list between two others. |
| `taskLists.restore` | `productive.api.taskLists.restore` | `write` | Bring back an archived task list. |
| `taskLists.update` | `productive.api.taskLists.update` | `write` | Rename a task list or change its place in the order. To move it to another folder, use taskLists.move. |
| `tasks.copy` | `productive.api.tasks.copy` | `write` | Copy a task or make one from a template. private says whether only project members can see the copy. Clients who see its place can see the others. |
| `tasks.create` | `productive.api.tasks.create` | `write` | Add a task to a project. Take task_list_id from taskLists.list and workflow_status_id from workflowStatuses.list. A new task can be seen by clients who have access to the project. The organization's automations may message people or clients. |
| `tasks.get` | `productive.api.tasks.get` | `read` | Get a task. |
| `tasks.list` | `productive.api.tasks.list` | `read` | List tasks by project, assignee, status, due date, tags or text. |
| `tasks.move` | `productive.api.tasks.move` | `destructive` | Move a task to another task list, project or parent task. A project with another workflow needs one of its statuses in workflow_status_id. Clients who see the new place can see the task there, unless it is private. |
| `tasks.moveDependent` | `productive.api.tasks.moveDependent` | `destructive` | Move the dates of a task and of all tasks that wait for it by a number of days. |
| `tasks.remove` | `productive.api.tasks.remove` | `destructive` | Delete a task. |
| `tasks.reposition` | `productive.api.tasks.reposition` | `write` | Move a task between two others in its list. With subtask true, it moves among its sister tasks. |
| `tasks.setPrivacy` | `productive.api.tasks.setPrivacy` | `destructive` | Choose whether only project members can see a task. false can show it to clients who have access to the project. |
| `tasks.update` | `productive.api.tasks.update` | `write` | Change a task: title, dates, status, assignee, estimate or tags. The organization's automations may message people or clients. To move it, use tasks.move. To show or hide it from clients, use tasks.setPrivacy. |
| `taxRates.archive` | `productive.api.taxRates.archive` | `write` | Archive a tax rate. |
| `taxRates.create` | `productive.api.taxRates.create` | `write` | Add a tax rate. |
| `taxRates.get` | `productive.api.taxRates.get` | `read` | Get a tax rate. |
| `taxRates.list` | `productive.api.taxRates.list` | `read` | List tax rates. |
| `taxRates.restore` | `productive.api.taxRates.restore` | `write` | Bring back an archived tax rate. |
| `taxRates.update` | `productive.api.taxRates.update` | `destructive` | Change a tax rate. Only the fields you send change. |
| `teamMemberships.create` | `productive.api.teamMemberships.create` | `destructive` | Put a person in a team. They get the access the team has. |
| `teamMemberships.get` | `productive.api.teamMemberships.get` | `read` | Get a team membership. |
| `teamMemberships.list` | `productive.api.teamMemberships.list` | `read` | List team memberships. |
| `teamMemberships.remove` | `productive.api.teamMemberships.remove` | `destructive` | Take a person out of a team. |
| `teams.create` | `productive.api.teams.create` | `write` | Add a team. |
| `teams.get` | `productive.api.teams.get` | `read` | Get a team. |
| `teams.list` | `productive.api.teams.list` | `read` | List teams. |
| `teams.remove` | `productive.api.teams.remove` | `destructive` | Delete a team. |
| `teams.update` | `productive.api.teams.update` | `write` | Change a team. Only the fields you send change. |
| `timeEntries.approve` | `productive.api.timeEntries.approve` | `destructive` | Approve a time entry. Approved time counts for billing and pay. |
| `timeEntries.create` | `productive.api.timeEntries.create` | `write` | Log time, in minutes, for a person on a service. |
| `timeEntries.get` | `productive.api.timeEntries.get` | `read` | Get a time entry. |
| `timeEntries.list` | `productive.api.timeEntries.list` | `read` | List logged time by person, project, service or date. |
| `timeEntries.reject` | `productive.api.timeEntries.reject` | `destructive` | Refuse a time entry. The person sees your reason. |
| `timeEntries.remove` | `productive.api.timeEntries.remove` | `destructive` | Delete a time entry. |
| `timeEntries.start` | `productive.api.timeEntries.start` | `write` | Start a timer on a time entry. |
| `timeEntries.stop` | `productive.api.timeEntries.stop` | `write` | Stop the timer on a time entry. |
| `timeEntries.unapprove` | `productive.api.timeEntries.unapprove` | `destructive` | Take back the approval of a time entry. |
| `timeEntries.unreject` | `productive.api.timeEntries.unreject` | `destructive` | Take back the refusal of a time entry. |
| `timeEntries.update` | `productive.api.timeEntries.update` | `write` | Change a time entry. Only the fields you send change. |
| `timers.create` | `productive.api.timers.create` | `write` | Start a timer on a service or on a time entry. |
| `timers.get` | `productive.api.timers.get` | `read` | Get a timer. |
| `timers.list` | `productive.api.timers.list` | `read` | List timers. |
| `timers.stop` | `productive.api.timers.stop` | `write` | Stop a timer. |
| `timesheets.create` | `productive.api.timesheets.create` | `write` | Submit the timesheet of a person for a day. |
| `timesheets.get` | `productive.api.timesheets.get` | `read` | Get a timesheet. |
| `timesheets.list` | `productive.api.timesheets.list` | `read` | List timesheets. |
| `timesheets.remove` | `productive.api.timesheets.remove` | `destructive` | Withdraw a submitted timesheet. |
| `todos.create` | `productive.api.todos.create` | `write` | Add a to-do. |
| `todos.get` | `productive.api.todos.get` | `read` | Get a to-do. |
| `todos.list` | `productive.api.todos.list` | `read` | List to-dos on tasks and deals. |
| `todos.remove` | `productive.api.todos.remove` | `destructive` | Delete a to-do. |
| `todos.update` | `productive.api.todos.update` | `write` | Change a to-do. Only the fields you send change. |
| `webhookLogs.list` | `productive.api.webhookLogs.list` | `read` | List webhook deliveries that failed, and test deliveries. |
| `webhooks.activate` | `productive.api.webhooks.activate` | `destructive` | Turn a webhook on again. |
| `webhooks.create` | `productive.api.webhooks.create` | `destructive` | Send one kind of event to an address. The reply holds signature_token, the signing secret, once. Needs the Ultimate plan. |
| `webhooks.deactivate` | `productive.api.webhooks.deactivate` | `destructive` | Turn a webhook off. |
| `webhooks.get` | `productive.api.webhooks.get` | `read` | Get one webhook. The signing secret and header values are left out. |
| `webhooks.list` | `productive.api.webhooks.list` | `read` | List webhooks. Signing secrets and header values are left out. |
| `webhooks.remove` | `productive.api.webhooks.remove` | `destructive` | Delete a webhook. |
| `webhooks.update` | `productive.api.webhooks.update` | `destructive` | Change where a webhook sends events, or which event. |
| `workflows.archive` | `productive.api.workflows.archive` | `write` | Archive a workflow. |
| `workflows.create` | `productive.api.workflows.create` | `write` | Add a workflow. |
| `workflows.get` | `productive.api.workflows.get` | `read` | Get a workflow. |
| `workflows.list` | `productive.api.workflows.list` | `read` | List workflows, the sets of statuses that projects use. |
| `workflows.restore` | `productive.api.workflows.restore` | `write` | Bring back an archived workflow. |
| `workflows.update` | `productive.api.workflows.update` | `write` | Change a workflow. Only the fields you send change. |
| `workflowStatuses.create` | `productive.api.workflowStatuses.create` | `write` | Add a task status. |
| `workflowStatuses.get` | `productive.api.workflowStatuses.get` | `read` | Get a task status. |
| `workflowStatuses.list` | `productive.api.workflowStatuses.list` | `read` | List task statuses with the workflow and category of each. |
| `workflowStatuses.remove` | `productive.api.workflowStatuses.remove` | `destructive` | Delete a task status. |
| `workflowStatuses.update` | `productive.api.workflowStatuses.update` | `destructive` | Change a task status. A new category opens or closes every task that has it. |

## Auth

In Productive, open Settings, then API integrations, and click Generate new token. The organization ID is the number after app.productive.io/ in the address bar.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/productive

## License

Apache-2.0
