# @corsair-dev/fergus

Run a trade business in Fergus: jobs with their phases and quotes, customers, sites, contacts, enquiries, the calendar, tasks, time entries, stock, price books, invoices, notes and files.

## Install

```bash
pnpm add @corsair-dev/fergus
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `fergus.api.account.get` | `read` | Get the person behind this sign-in. |
| `account.getCompany` | `fergus.api.account.getCompany` | `read` | Get the company. |
| `attachments.delete` | `fergus.api.attachments.delete` | `destructive` | Delete a file. |
| `attachments.download` | `fergus.api.attachments.download` | `read` | Download a file. |
| `attachments.list` | `fergus.api.attachments.list` | `read` | List the files on a customer, job, site, enquiry, phase, form or certificate. The files of a job include those of its phases, forms and certificates. |
| `attachments.upload` | `fergus.api.attachments.upload` | `write` | Add a file, up to 20 MB, to a customer, job, site, enquiry or phase. |
| `calendarEvents.create` | `fergus.api.calendarEvents.create` | `write` | Plan an event for people: for a phase of a job, a quote, an estimate or something else. frequency repeats it. |
| `calendarEvents.delete` | `fergus.api.calendarEvents.delete` | `destructive` | Delete a calendar event. For a repeating event say with deleteAllRecurring whether later ones go too, for a group event with deleteAllGrouped. |
| `calendarEvents.get` | `fergus.api.calendarEvents.get` | `read` | Get one calendar event. |
| `calendarEvents.list` | `fergus.api.calendarEvents.list` | `read` | List calendar events. |
| `calendarEvents.update` | `fergus.api.calendarEvents.update` | `destructive` | Change a calendar event. Send userId or linkedUserIds again, or nobody has the event any more. Send frequency too: NEVER for an event that does not repeat, and for one that does its frequency, interval and end again, as recurring details with an rRule show them, or it can stop repeating. For a repeating event say with updateAllRecurring whether later ones change too, for a group event with updateAllGrouped. |
| `contacts.create` | `fergus.api.contacts.create` | `write` | Create a contact for a customer or a site. It needs an email or another way to reach them. isMain or isBilling takes that role from the contact who had it. isMain is for sites: the main contact of a customer is set with customers.replace. |
| `contacts.get` | `fergus.api.contacts.get` | `read` | Get one contact. |
| `contacts.list` | `fergus.api.contacts.list` | `read` | List or search the contacts of customers and sites. |
| `contacts.replace` | `fergus.api.contacts.replace` | `destructive` | Change a contact. Say for isMain and isBilling what they are now, because Fergus takes the role away when they are missing. contactItems replaces all contact details that are there. Send an item with its id to keep its place. Send every value you want to keep, because Fergus does not say what happens to those left out. Leave out what a read shows as null. For the main contact of a customer use customers.replace. |
| `customers.create` | `fergus.api.customers.create` | `write` | Create a customer with a main contact. |
| `customers.delete` | `fergus.api.customers.delete` | `destructive` | Delete a customer. |
| `customers.get` | `fergus.api.customers.get` | `read` | Get one customer. |
| `customers.list` | `fergus.api.customers.list` | `read` | List or search customers. |
| `customers.replace` | `fergus.api.customers.replace` | `destructive` | Change a customer: name, main contact and addresses. Send every value you want to keep, because Fergus does not say what happens to those left out. Leave out what a read shows as null. |
| `customFields.archive` | `fergus.api.customFields.archive` | `write` | Hide a custom field with its values. customFields.restore brings them back. It works only with a personal access token. |
| `customFields.create` | `fergus.api.customFields.create` | `write` | Create a custom field. It works only with a personal access token. |
| `customFields.list` | `fergus.api.customFields.list` | `read` | List the custom fields of a kind of record. It works only with a personal access token. |
| `customFields.replace` | `fergus.api.customFields.replace` | `destructive` | Replace the label, required flag, options and limits of a custom field. Send all of them: options and validation as customFields.list shows them, or null to remove them. It works only with a personal access token. |
| `customFields.restore` | `fergus.api.customFields.restore` | `write` | Bring back an archived custom field with its values. It works only with a personal access token. |
| `customFieldValues.get` | `fergus.api.customFieldValues.get` | `read` | Get the custom field values of a record. It works only with a personal access token. |
| `customFieldValues.getMany` | `fergus.api.customFieldValues.getMany` | `read` | Get the custom field values of up to 100 records. It works only with a personal access token. |
| `customFieldValues.remove` | `fergus.api.customFieldValues.remove` | `destructive` | Remove one custom field value from a record. It works only with a personal access token. |
| `customFieldValues.set` | `fergus.api.customFieldValues.set` | `write` | Set one custom field value of a record. It works only with a personal access token. |
| `customFieldValues.setMany` | `fergus.api.customFieldValues.setMany` | `destructive` | Set or remove custom field values on up to 100 records. All are saved or none. null removes a value. It works only with a personal access token. |
| `enquiries.create` | `fergus.api.enquiries.create` | `write` | Record an enquiry from a possible customer. |
| `enquiries.get` | `fergus.api.enquiries.get` | `read` | Get one enquiry. |
| `enquiries.list` | `fergus.api.enquiries.list` | `read` | List or search enquiries. |
| `favourites.get` | `fergus.api.favourites.get` | `read` | Get one favourite section with its lines. |
| `favourites.list` | `fergus.api.favourites.list` | `read` | List favourite sections, the building blocks of quotes. |
| `invoices.get` | `fergus.api.invoices.get` | `read` | Get one customer invoice with its sections. |
| `invoices.list` | `fergus.api.invoices.list` | `read` | List customer invoices. |
| `jobs.archive` | `fergus.api.jobs.archive` | `destructive` | Archive a job. Its past and future calendar entries are removed. |
| `jobs.create` | `fergus.api.jobs.create` | `write` | Create a job. It gets a number at once and needs a title, description, customerId and siteId. With isDraft true a type and title are enough, and jobs.finalise makes it a real job later. With parentJobId it is a variation of that job: it needs jobType too, and takes what else you leave out from that job. |
| `jobs.finalise` | `fergus.api.jobs.finalise` | `destructive` | Turn a draft into an active job. It gets its number and shows up in the job list. It cannot become a draft again. |
| `jobs.get` | `fergus.api.jobs.get` | `read` | Get one job. |
| `jobs.getFinancialSummary` | `fergus.api.jobs.getFinancialSummary` | `read` | Get the costs, charges and margin of a job. |
| `jobs.hold` | `fergus.api.jobs.hold` | `write` | Put a job on hold until a day. jobs.resume ends it. |
| `jobs.list` | `fergus.api.jobs.list` | `read` | List jobs, or filter them by number, status, type, customer or site. |
| `jobs.resume` | `fergus.api.jobs.resume` | `write` | Resume a job that was on hold. |
| `jobs.updateDraft` | `fergus.api.jobs.updateDraft` | `write` | Change a draft job. Only drafts can be changed here. |
| `notes.create` | `fergus.api.notes.create` | `write` | Add a note to a job, phase, customer, site, quote, invoice, task or enquiry. |
| `notes.list` | `fergus.api.notes.list` | `read` | List the notes on a kind of record, or on one record. |
| `notes.update` | `fergus.api.notes.update` | `write` | Change the text of a note, or pin it. |
| `phases.create` | `fergus.api.phases.create` | `write` | Add a phase to a job. |
| `phases.get` | `fergus.api.phases.get` | `read` | Get one phase of a job. |
| `phases.getFinancialSummary` | `fergus.api.phases.getFinancialSummary` | `read` | Get the costs, charges and margin of a phase. |
| `phases.list` | `fergus.api.phases.list` | `read` | List the phases of a job. |
| `phases.markReadyForInvoice` | `fergus.api.phases.markReadyForInvoice` | `write` | Mark a phase as ready to invoice. phases.reopen takes that back. |
| `phases.reopen` | `fergus.api.phases.reopen` | `destructive` | Reopen a phase that was ready to invoice or invoiced, so that work on it can go on. |
| `phases.update` | `fergus.api.phases.update` | `write` | Change the title and description of a phase. Both are needed. |
| `phases.void` | `fergus.api.phases.void` | `destructive` | Void a phase of a job. |
| `pricebooks.get` | `fergus.api.pricebooks.get` | `read` | Get one price book. |
| `pricebooks.getItem` | `fergus.api.pricebooks.getItem` | `read` | Get one item of a price book, with its price in a pricing tier. |
| `pricebooks.list` | `fergus.api.pricebooks.list` | `read` | List price books. |
| `pricebooks.listItems` | `fergus.api.pricebooks.listItems` | `read` | List the items of a price book. |
| `pricebooks.search` | `fergus.api.pricebooks.search` | `read` | Search the items of all price books, or of the suppliers you name with allSuppliers false. |
| `pricingTiers.get` | `fergus.api.pricingTiers.get` | `read` | Get one pricing tier. |
| `pricingTiers.list` | `fergus.api.pricingTiers.list` | `read` | List pricing tiers. |
| `quotes.accept` | `fergus.api.quotes.accept` | `destructive` | Accept a quote for a customer. With customerAccepted true Fergus also sends the customer a confirmation. Use it only for a decision the customer made. The reply is null when Fergus accepts it without details. |
| `quotes.create` | `fergus.api.quotes.create` | `write` | Make a draft quote for a job of type Quote or Estimate. quotes.publish shows it to the customer. A line with priceBookLineItemId takes its name, price and cost from the price book. discountRate is a fraction: 0.1 is 10 % off, and 1 gives the line away. |
| `quotes.decline` | `fergus.api.quotes.decline` | `destructive` | Decline a quote for a customer. |
| `quotes.get` | `fergus.api.quotes.get` | `read` | Get one quote with its sections and lines. |
| `quotes.getTotals` | `fergus.api.quotes.getTotals` | `read` | Get the totals of a quote, with the optional sections you name. |
| `quotes.list` | `fergus.api.quotes.list` | `read` | List the quotes of all jobs. |
| `quotes.listForJob` | `fergus.api.quotes.listForJob` | `read` | List the quotes of a job with their lines. |
| `quotes.markAsSent` | `fergus.api.quotes.markAsSent` | `destructive` | Mark a quote as sent, or with isSent false as not sent. |
| `quotes.publish` | `fergus.api.quotes.publish` | `destructive` | Publish a quote. It is no longer a draft, and the customer can see it. |
| `quotes.updateDraft` | `fergus.api.quotes.updateDraft` | `destructive` | Replace the content of a draft quote. Send every section, because the sections you send take the place of those there. Every section, inner ones too, needs sectionLineItemMultiplier: quotes.get does not show it, and Fergus uses 1 when it is missing, so a section that counts three times would drop to one. Ask the person when you do not know it, and check quotes.getTotals before and after. It uses 1 for a missing itemQuantity and 0 for a missing itemCost. A line with priceBookLineItemId takes its name, price and cost from the price book. discountRate is a fraction: 0.1 is 10 % off, and 1 gives the line away. |
| `quotes.void` | `fergus.api.quotes.void` | `destructive` | Void a quote. |
| `sites.archive` | `fergus.api.sites.archive` | `write` | Archive a site. sites.restore brings it back. |
| `sites.create` | `fergus.api.sites.create` | `write` | Create a site with a contact and an address. |
| `sites.get` | `fergus.api.sites.get` | `read` | Get one site. |
| `sites.list` | `fergus.api.sites.list` | `read` | List or search sites, the places where work is done. |
| `sites.restore` | `fergus.api.sites.restore` | `write` | Bring an archived site back. |
| `sites.update` | `fergus.api.sites.update` | `write` | Change the name or address of a site. siteAddress is always needed; sites.get shows it as physicalAddress. Send the whole address, because Fergus does not say whether parts of it are kept. Leave out what a read shows as null. This call cannot set coordinates. |
| `stock.add` | `fergus.api.stock.add` | `write` | Add material to a phase. With priceBookLineItemId only itemQuantity is needed and allowed; without it give itemDescription, itemPrice, itemCost and itemQuantity. |
| `stock.list` | `fergus.api.stock.list` | `read` | List the stock on hand of all phases. |
| `stock.listForPhase` | `fergus.api.stock.listForPhase` | `read` | List the stock on hand of a phase. |
| `stock.listUsed` | `fergus.api.stock.listUsed` | `read` | List the materials that were invoiced to customers. |
| `stock.remove` | `fergus.api.stock.remove` | `destructive` | Remove material from a phase. |
| `stock.update` | `fergus.api.stock.update` | `write` | Change material on a phase. |
| `tasks.complete` | `fergus.api.tasks.complete` | `write` | Complete a task. |
| `tasks.create` | `fergus.api.tasks.create` | `write` | Create a task, for a job or on its own. |
| `tasks.delete` | `fergus.api.tasks.delete` | `destructive` | Delete a task. |
| `tasks.get` | `fergus.api.tasks.get` | `read` | Get one task. |
| `tasks.list` | `fergus.api.tasks.list` | `read` | List tasks. |
| `tasks.reopen` | `fergus.api.tasks.reopen` | `write` | Reopen a completed task. |
| `tasks.setAssignees` | `fergus.api.tasks.setAssignees` | `destructive` | Set the people of a task. Send everyone who should have it. |
| `tasks.update` | `fergus.api.tasks.update` | `write` | Change the text or due date of a task. For the people on it use tasks.setAssignees. |
| `timeEntries.list` | `fergus.api.timeEntries.list` | `read` | List time entries by person, job, phase or period. |
| `users.get` | `fergus.api.users.get` | `read` | Get one person. |
| `users.list` | `fergus.api.users.list` | `read` | List or search the people of the company. |
| `users.setContactItems` | `fergus.api.users.setContactItems` | `destructive` | Set the phone numbers and other contact details of a person. contactItems replaces all contact details that are there. Send an item with its id to keep its place. |
| `users.setRates` | `fergus.api.users.setRates` | `destructive` | Set the pay rate or the charge-out rate of a person. It changes what their hours cost on jobs. |
| `users.update` | `fergus.api.users.update` | `write` | Change the name or address of a person. Send the whole address, because Fergus does not say whether parts of it are kept. Leave out what a read shows as null. |

## Auth

In Fergus, create a personal access token in the product settings. A token works for 365 days and does what its owner may do.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fergus

## License

Apache-2.0
