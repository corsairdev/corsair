# @corsair-dev/workiz

Schedule jobs, manage clients, leads, estimates, invoices, inventory and time sheets, and text customers from Workiz.

## Install

```bash
pnpm add @corsair-dev/workiz
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `adGroups.create` | `workiz.api.adGroups.create` | `write` | Creates a new Ad Group and returns the created Ad Group object. |
| `adGroups.disable` | `workiz.api.adGroups.disable` | `write` | Disables an ad group. adGroups.update can turn it on again. |
| `adGroups.get` | `workiz.api.adGroups.get` | `read` | Retrieves a single Ad Group by its ID. |
| `adGroups.list` | `workiz.api.adGroups.list` | `read` | Retrieves a paginated list of Ad Groups. |
| `adGroups.update` | `workiz.api.adGroups.update` | `write` | Updates an existing Ad Group and returns the updated Ad Group. |
| `availability.listConflicts` | `workiz.api.availability.listConflicts` | `read` | Returns the entities (jobs, leads, tasks, events, recurrences, time-offs) that are occupying capacity on the requested date, including fully booked slots. Use this call to investigate why a specific date has reduced or no availability. |
| `availability.listSlots` | `workiz.api.availability.listSlots` | `read` | Returns the list of available booking slots for the account within the requested date range. Only slots that still have open capacity are returned, so a day with no returned slots is fully booked or unavailable. |
| `calls.get` | `workiz.api.calls.get` | `read` | Retrieves a single Call by its ID, including its AI insights, transcript, caller locations, and a temporary link to download the recording. The recording link expires after 15 minutes; request the call again to get a new one. |
| `calls.list` | `workiz.api.calls.list` | `read` | Retrieves a paginated list of Calls, newest first by default. When no date filter is provided, results default to the last 30 days. Pass dateProperty, dateOperator, and date together to override this default. Dates are in the account timezone. |
| `clientNotes.create` | `workiz.api.clientNotes.create` | `write` | Creates a new note for the given client. |
| `clientNotes.delete` | `workiz.api.clientNotes.delete` | `destructive` | Deletes a note belonging to the given client. |
| `clientNotes.get` | `workiz.api.clientNotes.get` | `read` | Returns a single note belonging to the given client. |
| `clientNotes.list` | `workiz.api.clientNotes.list` | `read` | Returns a paginated list of notes for the given client, ordered by creation date descending. |
| `clientNotes.update` | `workiz.api.clientNotes.update` | `write` | Updates the content and/or pinned state of a note belonging to the given client. |
| `clients.addTag` | `workiz.api.clients.addTag` | `write` | Adds a tag to a client. Automations set up in Workiz can run and may message the customer. |
| `clients.create` | `workiz.api.clients.create` | `write` | Creates a client. Give an email or a primaryPhone. Automations set up in Workiz can run and may message the customer. |
| `clients.delete` | `workiz.api.clients.delete` | `destructive` | Deletes a client. Workiz refuses while the client still has jobs, leads, invoices, estimates or other records. |
| `clients.get` | `workiz.api.clients.get` | `read` | Returns a single client including full contact details, service and billing addresses, tags, ad group, notes, additional contacts, and custom field values. |
| `clients.list` | `workiz.api.clients.list` | `read` | Returns a paginated list of clients. Supports full-text search, tag filtering, due-balance filtering, sorting, and date-range filtering. Results are sourced from Elasticsearch and include basic contact and address information. |
| `clients.removeTag` | `workiz.api.clients.removeTag` | `write` | Removes a tag from a client. Removing a tag the client does not have changes nothing. The client's other tags are kept. |
| `clients.update` | `workiz.api.clients.update` | `write` | Updates a client. Only the fields you send change. Use clients.addTag and clients.removeTag for tags. updateOpenJobs also copies the contact details onto open jobs and leads, and onto jobs with an amount due. Automations set up in Workiz can run and may message the customer. |
| `commissions.list` | `workiz.api.commissions.list` | `read` | Retrieves the commissions paid to users per job and Performance Pay rule, for completed jobs with a total above zero. Filter by userId to list the commissions of one user. Requires the Performance Pay add-on. |
| `commissions.listTotals` | `workiz.api.commissions.listTotals` | `read` | Retrieves the Performance Pay totals of each user: the number of jobs, the total commission, and the total and payments of those jobs, for completed jobs with a total above zero. A job is counted once per user even when the user earned several commissions on it. Requires the Performance Pay add-on. |
| `conversations.list` | `workiz.api.conversations.list` | `read` | Retrieves the conversations of the messaging inbox, most recent first. Each conversation is with one contact and shows its latest message. Use the contact ID to read the messages of the conversation or send a new one. Reading never marks a conversation as read. |
| `customFieldGroups.create` | `workiz.api.customFieldGroups.create` | `write` | Creates a new Custom Fields Group and returns the created Custom Fields Group. Requires the Custom Fields add-on. |
| `customFieldGroups.delete` | `workiz.api.customFieldGroups.delete` | `destructive` | Deletes a Custom Fields Group by its ID. Requires the Custom Fields add-on. |
| `customFieldGroups.get` | `workiz.api.customFieldGroups.get` | `read` | Retrieves a single Custom Fields Group by its ID. Requires the Custom Fields add-on. |
| `customFieldGroups.list` | `workiz.api.customFieldGroups.list` | `read` | Retrieves a paginated list of Custom Fields Groups, optionally filtered by entity type. Requires the Custom Fields add-on. |
| `customFieldGroups.update` | `workiz.api.customFieldGroups.update` | `write` | Updates an existing Custom Fields Group and returns the updated Custom Fields Group. Requires the Custom Fields add-on. |
| `customFields.create` | `workiz.api.customFields.create` | `write` | Creates a new Custom Field and returns the created Custom Field. Requires the Custom Fields add-on. |
| `customFields.delete` | `workiz.api.customFields.delete` | `destructive` | Deletes a Custom Field by its ID. Requires the Custom Fields add-on. |
| `customFields.get` | `workiz.api.customFields.get` | `read` | Retrieves a single Custom Field by its ID. Requires the Custom Fields add-on. |
| `customFields.list` | `workiz.api.customFields.list` | `read` | Retrieves a paginated list of Custom Fields, optionally filtered by entity type. Requires the Custom Fields add-on. |
| `customFields.update` | `workiz.api.customFields.update` | `write` | Updates an existing Custom Field and returns the updated object. Requires the Custom Fields add-on. |
| `estimates.addItems` | `workiz.api.estimates.addItems` | `write` | Adds line items, created from inventory items, after the existing line items of an Estimate and returns the line items added, in the order sent. The Estimate totals, tax and discount are recalculated; get the Estimate to read them. |
| `estimates.addPayment` | `workiz.api.estimates.addPayment` | `destructive` | Records a payment on an estimate. No money moves. Automations set up in Workiz can run and may message the customer. |
| `estimates.attachFile` | `workiz.api.estimates.attachFile` | `write` | Uploads a file of up to 24 MB and attaches it to an estimate. |
| `estimates.attachFromLinks` | `workiz.api.estimates.attachFromLinks` | `write` | Attaches up to 5 files from public links. If one can't be downloaded, none are added. Use estimates.attachFile for a file you have. |
| `estimates.create` | `workiz.api.estimates.create` | `write` | Creates an estimate for a client, for one of their jobs or leads if you give jobId. Automations set up in Workiz can run and may message the customer. |
| `estimates.delete` | `workiz.api.estimates.delete` | `destructive` | Deletes an Estimate and its line items. An Estimate with payments cannot be deleted until they are deleted. |
| `estimates.get` | `workiz.api.estimates.get` | `read` | Retrieves a single Estimate by its ID. |
| `estimates.list` | `workiz.api.estimates.list` | `read` | Retrieves a paginated list of Estimates, optionally filtered by date range. |
| `estimates.removeItem` | `workiz.api.estimates.removeItem` | `destructive` | Deletes the line item. The Estimate totals, tax and discount are recalculated as a side effect. |
| `estimates.setStatus` | `workiz.api.estimates.setStatus` | `destructive` | Changes the status of an estimate. Won puts any other won estimate of the job back to Pending, and Approved can decline the others. Automations set up in Workiz can run and may message the customer. |
| `estimates.update` | `workiz.api.estimates.update` | `write` | Updates the name, description, notes or date of an estimate. Use estimates.setStatus for its status. |
| `estimates.updateItem` | `workiz.api.estimates.updateItem` | `write` | Changes the fields sent and returns the updated line item. The Estimate totals, tax and discount are recalculated; get the Estimate to read them. |
| `events.create` | `workiz.api.events.create` | `write` | Creates a new Event and returns the created Event object. |
| `events.delete` | `workiz.api.events.delete` | `destructive` | Deletes an Event by its ID. |
| `events.get` | `workiz.api.events.get` | `read` | Retrieves a single Event by its ID. |
| `events.list` | `workiz.api.events.list` | `read` | Retrieves a paginated list of Events. |
| `events.update` | `workiz.api.events.update` | `write` | Updates an existing Event and returns the updated Event. |
| `franchises.get` | `workiz.api.franchises.get` | `read` | Retrieves a franchise location by its ID. Requires the Franchises add-on. |
| `franchises.list` | `workiz.api.franchises.list` | `read` | Retrieves a paginated list of franchise locations. Requires the Franchises add-on. |
| `inventories.addStock` | `workiz.api.inventories.addStock` | `write` | Adds a quantity of an inventory managed item to the stock held in an Inventory. Requires the Inventory add-on. |
| `inventories.create` | `workiz.api.inventories.create` | `write` | Creates an Inventory, such as a warehouse or a truck, and returns it. Requires the Inventory add-on. |
| `inventories.delete` | `workiz.api.inventories.delete` | `destructive` | Deletes an inventory, such as a truck. Its stock moves to the primary inventory first. |
| `inventories.get` | `workiz.api.inventories.get` | `read` | Retrieves a single Inventory by its ID, with the totals of the stock held there: quantity, cost and sale value. Use the inventory ID with the inventory stock endpoint to see the items held in it and their quantities. Requires the Inventory add-on. |
| `inventories.list` | `workiz.api.inventories.list` | `read` | Retrieves a paginated list of Inventories: the warehouses, trucks and other places where inventory managed items are stocked. Use the returned inventory ID with the inventory stock endpoint to see the items held in it and their quantities. Requires the Inventory add-on. |
| `inventories.listStock` | `workiz.api.inventories.listStock` | `read` | Retrieves a paginated list of the active, inventory managed items stocked in an Inventory, with the quantity held there. Only items with a stock record in the inventory are listed: an item that was never stocked there does not appear, rather than appearing with a quantity of 0. |
| `inventories.moveStock` | `workiz.api.inventories.moveStock` | `write` | Moves a quantity of an item from this Inventory to another one, such as from the warehouse to a truck. Returns the stock left in this inventory. Requires the Inventory add-on. |
| `inventories.removeStock` | `workiz.api.inventories.removeStock` | `write` | Takes a quantity of an item out of an inventory. |
| `inventories.update` | `workiz.api.inventories.update` | `write` | Updates the name or description of an Inventory. Only the fields sent are changed. Requires the Inventory add-on. |
| `invoices.addItems` | `workiz.api.invoices.addItems` | `write` | Adds line items, created from inventory items, after the existing line items of an Invoice and returns the line items added, in the order sent. An invoice shares its line items with its job. The totals are recalculated; get the Invoice to read them. |
| `invoices.addPayment` | `workiz.api.invoices.addPayment` | `destructive` | Records a payment on an invoice. No money moves. The amount due changes. Automations set up in Workiz can run and may message the customer. |
| `invoices.attachFile` | `workiz.api.invoices.attachFile` | `write` | Uploads a file of up to 24 MB and attaches it to an invoice. |
| `invoices.attachFromLinks` | `workiz.api.invoices.attachFromLinks` | `write` | Attaches up to 5 files from public links. If one can't be downloaded, none are added. Use invoices.attachFile for a file you have. |
| `invoices.create` | `workiz.api.invoices.create` | `write` | Creates an invoice for a job, or a separate one for a client. A job has only one invoice. Automations set up in Workiz can run and may message the customer. |
| `invoices.get` | `workiz.api.invoices.get` | `read` | Retrieves a single Invoice by its ID. |
| `invoices.list` | `workiz.api.invoices.list` | `read` | Retrieves a paginated list of Invoices, optionally filtered by date range. |
| `invoices.removeItem` | `workiz.api.invoices.removeItem` | `destructive` | Deletes the line item. Stock it took from an inventory goes back to that inventory, or to the primary inventory when it no longer exists. |
| `invoices.updateItem` | `workiz.api.invoices.updateItem` | `write` | Changes the fields sent and returns the updated line item. The totals are recalculated; get the Invoice to read them. |
| `itemBrands.create` | `workiz.api.itemBrands.create` | `write` | Creates an item brand and returns it. |
| `itemBrands.delete` | `workiz.api.itemBrands.delete` | `destructive` | Deletes an item brand. The items that had it are left without a brand. |
| `itemBrands.get` | `workiz.api.itemBrands.get` | `read` | Retrieves a single item brand by its ID. |
| `itemBrands.list` | `workiz.api.itemBrands.list` | `read` | Retrieves a paginated list of the item brands of the account. A brand can be set on product and equipment items. |
| `itemBrands.update` | `workiz.api.itemBrands.update` | `write` | Updates the name or description of an item brand. Only the fields sent are changed. |
| `itemCategories.get` | `workiz.api.itemCategories.get` | `read` | Retrieves a single item category by its ID. |
| `itemCategories.list` | `workiz.api.itemCategories.list` | `read` | Retrieves a paginated list of the item categories of the account. Categories are a tree: a top level category has a null parentId, and parentId can be used to list the direct children of a category. |
| `itemCustomFields.create` | `workiz.api.itemCustomFields.create` | `write` | Defines a new custom field for the items of the account. Items and line items have no value for it until one is set. |
| `itemCustomFields.delete` | `workiz.api.itemCustomFields.delete` | `destructive` | Deletes the custom field. Items and line items stop showing it, and its ID is no longer accepted in customFields. |
| `itemCustomFields.get` | `workiz.api.itemCustomFields.get` | `read` | Retrieves a custom field defined for the items of the account. |
| `itemCustomFields.list` | `workiz.api.itemCustomFields.list` | `read` | Retrieves the custom fields defined for the items of the account, oldest first. Use their IDs in the customFields of an item or of an estimate line item. |
| `itemCustomFields.update` | `workiz.api.itemCustomFields.update` | `write` | Changes the fields sent: name and visible. The type cannot be changed, as in the web; delete the field and create a new one instead. Values already stored on items and line items are kept. |
| `items.create` | `workiz.api.items.create` | `write` | Creates a price book item and returns it. The type defaults to service and taxable to true. Category, brand and custom field IDs come from the item categories, item brands and item custom fields endpoints. |
| `items.delete` | `workiz.api.items.delete` | `destructive` | Deletes an item. It is no longer listed or offered, but stays on the jobs, estimates and invoices that use it. |
| `items.get` | `workiz.api.items.get` | `read` | Retrieves a single item by its ID. |
| `items.list` | `workiz.api.items.list` | `read` | Retrieves a paginated list of the price book and inventory items of the account. Use categoryId to list the items of a single category, serialId to fetch a specific set of items, and type, active, inventoryManaged and booking to narrow the list further. |
| `items.update` | `workiz.api.items.update` | `write` | Updates a price book item. Only the fields you send change. Workiz refuses a change that would remove stock. items.updateAndClearStock allows it. |
| `items.updateAndClearStock` | `workiz.api.items.updateAndClearStock` | `destructive` | Updates a price book item and removes its stock from every inventory. Workiz needs this to disable an item in stock or to stop tracking it. |
| `jobNotes.create` | `workiz.api.jobNotes.create` | `write` | Adds a note to a job. |
| `jobNotes.delete` | `workiz.api.jobNotes.delete` | `destructive` | Deletes a note of a job. |
| `jobNotes.get` | `workiz.api.jobNotes.get` | `read` | Returns a single note of a job. |
| `jobNotes.list` | `workiz.api.jobNotes.list` | `read` | Returns a paginated list of the notes of a job, newest first. |
| `jobNotes.update` | `workiz.api.jobNotes.update` | `write` | Replaces the content of a note of a job. Its timestamp becomes the time of the update. |
| `jobs.addItems` | `workiz.api.jobs.addItems` | `write` | Adds line items, created from inventory items, after the existing line items of a Job and returns the line items added, in the order sent. The Job totals are recalculated; get the Job to read them. For inventory managed items, the quantity is taken from an inventory. |
| `jobs.addPayment` | `workiz.api.jobs.addPayment` | `destructive` | Records a payment on a job. No money moves. The amount due changes. Automations set up in Workiz can run and may message the customer. |
| `jobs.addTag` | `workiz.api.jobs.addTag` | `write` | Adds a tag to a job. Automations set up in Workiz can run and may message the customer. |
| `jobs.assignTechnician` | `workiz.api.jobs.assignTechnician` | `write` | Assigns a technician to a job. With replace, they take the place of the current one. |
| `jobs.attachFile` | `workiz.api.jobs.attachFile` | `write` | Uploads a file of up to 24 MB and attaches it to a job. |
| `jobs.attachFromLinks` | `workiz.api.jobs.attachFromLinks` | `write` | Attaches up to 5 files from public links. If one can't be downloaded, none are added. Use jobs.attachFile for a file you have. |
| `jobs.create` | `workiz.api.jobs.create` | `write` | Creates a job. With clientInfo.clientId it uses that client. Without it, Workiz looks for a matching client by name, phone, email or address and creates one if there is none. Automations set up in Workiz can run and may message the customer. |
| `jobs.get` | `workiz.api.jobs.get` | `read` | Retrieves a single Job by its ID. |
| `jobs.list` | `workiz.api.jobs.list` | `read` | Retrieves a paginated list of Jobs, optionally filtered by date range. When no date filter is provided, results default to the last 30 days by scheduled date (date). Pass dateProperty, dateOperator, and date together to override this default. |
| `jobs.listTeam` | `workiz.api.jobs.listTeam` | `read` | Retrieves a paginated list of technicians assigned to a job. |
| `jobs.removeItem` | `workiz.api.jobs.removeItem` | `destructive` | Deletes the line item. Stock it took from an inventory goes back to that inventory, or to the primary inventory when it no longer exists. |
| `jobs.removeTag` | `workiz.api.jobs.removeTag` | `write` | Removes a tag from a Job. Removing a tag the job does not have changes nothing. The job's other tags are kept. |
| `jobs.removeTechnician` | `workiz.api.jobs.removeTechnician` | `write` | Removes the specified technician from the job. |
| `jobs.setPrimaryTechnician` | `workiz.api.jobs.setPrimaryTechnician` | `write` | Makes an assigned technician the primary one for a job. |
| `jobs.update` | `workiz.api.jobs.update` | `write` | Updates a job. Only the fields you send change. Use jobs.addTag and jobs.removeTag for tags. Automations set up in Workiz can run and may message the customer. |
| `jobs.updateItem` | `workiz.api.jobs.updateItem` | `write` | Changes the fields sent and returns the updated line item. The Job totals are recalculated; get the Job to read them. |
| `jobSubStatuses.create` | `workiz.api.jobSubStatuses.create` | `write` | Creates a new Job Sub Status and returns the created Job Sub Status object. |
| `jobSubStatuses.delete` | `workiz.api.jobSubStatuses.delete` | `destructive` | Deletes a Job Sub Status by its ID. |
| `jobSubStatuses.get` | `workiz.api.jobSubStatuses.get` | `read` | Retrieves a single Job Sub Status by its ID. |
| `jobSubStatuses.list` | `workiz.api.jobSubStatuses.list` | `read` | Retrieves a paginated list of Job Sub Statuses. |
| `jobSubStatuses.update` | `workiz.api.jobSubStatuses.update` | `write` | Updates an existing Job Sub Status and returns the updated Job Sub Status. |
| `jobTypes.create` | `workiz.api.jobTypes.create` | `write` | Creates a new Job Type and returns the created Job Type object. |
| `jobTypes.disable` | `workiz.api.jobTypes.disable` | `write` | Disables a job type. jobTypes.update can turn it on again. |
| `jobTypes.get` | `workiz.api.jobTypes.get` | `read` | Retrieves a single Job Type by its ID. |
| `jobTypes.list` | `workiz.api.jobTypes.list` | `read` | Retrieves a paginated list of Job Types. |
| `jobTypes.update` | `workiz.api.jobTypes.update` | `write` | Updates an existing Job Type and returns the updated Job Type. |
| `leadNotes.create` | `workiz.api.leadNotes.create` | `write` | Adds a note to a lead. Requires the Leads add-on. |
| `leadNotes.delete` | `workiz.api.leadNotes.delete` | `destructive` | Deletes a note of a lead. Requires the Leads add-on. |
| `leadNotes.get` | `workiz.api.leadNotes.get` | `read` | Returns a single note of a lead. Requires the Leads add-on. |
| `leadNotes.list` | `workiz.api.leadNotes.list` | `read` | Returns a paginated list of the notes of a lead, newest first. Requires the Leads add-on. |
| `leadNotes.update` | `workiz.api.leadNotes.update` | `write` | Replaces the content of a note of a lead. Its timestamp becomes the time of the update. Requires the Leads add-on. |
| `leads.addTag` | `workiz.api.leads.addTag` | `write` | Adds a tag to a lead. Needs the Leads add-on. Automations set up in Workiz can run and may message the customer. |
| `leads.assignTechnician` | `workiz.api.leads.assignTechnician` | `write` | Assigns a technician to a lead. With replace, they take the place of the current one. Needs the Leads add-on. |
| `leads.attachFile` | `workiz.api.leads.attachFile` | `write` | Uploads a file of up to 24 MB and attaches it to a lead. |
| `leads.attachFromLinks` | `workiz.api.leads.attachFromLinks` | `write` | Attaches up to 5 files from public links. If one can't be downloaded, none are added. Use leads.attachFile for a file you have. |
| `leads.convertToJob` | `workiz.api.leads.convertToJob` | `destructive` | Turns a lead into a job. It needs an address, a job type and the fields your account requires. Automations set up in Workiz can run and may message the customer. |
| `leads.create` | `workiz.api.leads.create` | `write` | Creates a lead. Workiz uses the client you give, finds a matching one, or creates one. Needs the Leads add-on. Automations set up in Workiz can run and may message the customer. |
| `leads.get` | `workiz.api.leads.get` | `read` | Retrieves a single Lead by its ID. Requires the Leads add-on. |
| `leads.list` | `workiz.api.leads.list` | `read` | Retrieves a paginated list of Leads, optionally filtered by date range. When no date filter is provided, results default to the last 30 days by scheduled date (date). Pass dateProperty, dateOperator, and date together to override this default. Requires the Leads add-on. |
| `leads.listTeam` | `workiz.api.leads.listTeam` | `read` | Retrieves a paginated list of technicians assigned to a lead. Requires the Leads add-on. |
| `leads.markLost` | `workiz.api.leads.markLost` | `write` | Marks a lead as lost. leads.reactivate brings it back. Automations set up in Workiz can run and may message the customer. |
| `leads.reactivate` | `workiz.api.leads.reactivate` | `write` | Brings a lost lead back. Automations set up in Workiz can run and may message the customer. |
| `leads.removeTag` | `workiz.api.leads.removeTag` | `write` | Removes a tag from a Lead. Removing a tag the lead does not have changes nothing. The lead's other tags are kept. Requires the Leads add-on. |
| `leads.removeTechnician` | `workiz.api.leads.removeTechnician` | `write` | Removes the specified technician from the lead. Requires the Leads add-on. |
| `leads.setPrimaryTechnician` | `workiz.api.leads.setPrimaryTechnician` | `write` | Makes an assigned technician the primary one for a lead. |
| `leads.update` | `workiz.api.leads.update` | `write` | Updates a lead. Only the fields you send change. Needs the Leads add-on. Automations set up in Workiz can run and may message the customer. |
| `leadStatuses.create` | `workiz.api.leadStatuses.create` | `write` | Creates a new Lead Status and returns the created Lead Status. Requires the Leads add-on. |
| `leadStatuses.delete` | `workiz.api.leadStatuses.delete` | `destructive` | Deletes a Lead Status by its name. Requires the Leads add-on. |
| `leadStatuses.list` | `workiz.api.leadStatuses.list` | `read` | Retrieves a list of Lead Statuses. Requires the Leads add-on. |
| `messages.get` | `workiz.api.messages.get` | `read` | Retrieves a single Message of a conversation by its ID, including its delivery status. |
| `messages.list` | `workiz.api.messages.list` | `read` | Retrieves the messages of one conversation, newest first, including SMS and email. Reading never marks the conversation as read. |
| `messages.send` | `workiz.api.messages.send` | `destructive` | Sends a text or an email to a client or team member. A text uses the SMS balance of the account. It can't be unsent. |
| `payments.get` | `workiz.api.payments.get` | `read` | Retrieves a single Payment by its ID. |
| `payments.list` | `workiz.api.payments.list` | `read` | Retrieves a paginated list of Payments, newest first, optionally filtered by date range, client, status or payment type. |
| `search.all` | `workiz.api.search.all` | `read` | Searches clients, jobs, leads, estimates, invoices and other records in one call. |
| `tags.create` | `workiz.api.tags.create` | `write` | Creates a new Tag and returns the created Tag object. |
| `tags.delete` | `workiz.api.tags.delete` | `destructive` | Deletes a Tag by its ID. |
| `tags.list` | `workiz.api.tags.list` | `read` | Retrieves a paginated list of Tags. |
| `tags.update` | `workiz.api.tags.update` | `write` | Updates an existing Tag and returns the updated Tag. |
| `tasks.addTag` | `workiz.api.tasks.addTag` | `write` | Adds a task tag to a Task and returns the updated Task. Adding a tag the Task already has changes nothing. Requires the Tasks add-on. |
| `tasks.create` | `workiz.api.tasks.create` | `write` | Creates a task. Needs the Tasks add-on. Automations set up in Workiz can run and may message the customer. |
| `tasks.delete` | `workiz.api.tasks.delete` | `destructive` | Deletes a Task by its ID. Requires the Tasks add-on. |
| `tasks.get` | `workiz.api.tasks.get` | `read` | Retrieves a single Task by its ID. Requires the Tasks add-on. |
| `tasks.list` | `workiz.api.tasks.list` | `read` | Retrieves a paginated list of Tasks. Requires the Tasks add-on. |
| `tasks.removeTag` | `workiz.api.tasks.removeTag` | `write` | Removes a tag from a Task. Requires the Tasks add-on. |
| `tasks.update` | `workiz.api.tasks.update` | `write` | Updates a task. Only the fields you send change. Use tasks.addTag and tasks.removeTag for tags. Needs the Tasks add-on. Automations set up in Workiz can run and may message the customer. |
| `taxes.create` | `workiz.api.taxes.create` | `write` | Creates an active tax. A tax group (isGroup) is made of other active taxes that are not groups, each optionally limited to one item type, and its rate is the sum of their rates. |
| `taxes.disable` | `workiz.api.taxes.disable` | `destructive` | Disables a tax, so it can no longer be added to jobs or documents. |
| `taxes.get` | `workiz.api.taxes.get` | `read` | Retrieves a single tax by its ID. |
| `taxes.list` | `workiz.api.taxes.list` | `read` | Retrieves a paginated list of the taxes of the account, disabled ones included unless filtered by active. A tax group lists the taxes it is made of in subTaxes. |
| `timeOff.create` | `workiz.api.timeOff.create` | `write` | Creates a new Time Off and returns the created Time Off object. |
| `timeOff.delete` | `workiz.api.timeOff.delete` | `destructive` | Deletes a Time Off by its ID. |
| `timeOff.get` | `workiz.api.timeOff.get` | `read` | Retrieves a single Time Off by its ID. |
| `timeOff.list` | `workiz.api.timeOff.list` | `read` | Retrieves a paginated list of Time Off based on the applied filters and pagination. |
| `timeOff.listUpcoming` | `workiz.api.timeOff.listUpcoming` | `read` | Retrieves a paginated list of future approved time offs based on the current date and pagination. |
| `timeOff.update` | `workiz.api.timeOff.update` | `write` | Updates an existing Time Off and returns the updated Time Off. |
| `timeSheets.create` | `workiz.api.timeSheets.create` | `write` | Creates a new Time Sheet and returns the created Time Sheet object. |
| `timeSheets.delete` | `workiz.api.timeSheets.delete` | `destructive` | Deletes a Time Sheet by its ID. |
| `timeSheets.get` | `workiz.api.timeSheets.get` | `read` | Retrieves a single Time Sheet by its ID. |
| `timeSheets.list` | `workiz.api.timeSheets.list` | `read` | Retrieves a paginated list of Time Sheets based on the applied filters and pagination. |
| `timeSheets.update` | `workiz.api.timeSheets.update` | `write` | Updates an existing Time Sheet and returns the updated Time Sheet. |
| `users.addJobTypes` | `workiz.api.users.addJobTypes` | `write` | Adds Job Types to a User and returns the updated User object. |
| `users.get` | `workiz.api.users.get` | `read` | Retrieves a single User by its ID. |
| `users.list` | `workiz.api.users.list` | `read` | Returns the people in the account, technicians included. |
| `users.removeJobTypes` | `workiz.api.users.removeJobTypes` | `write` | Removes Job Types from a User. |

## Auth

In Workiz, turn on the Developer API in the Feature Center. Then choose your profile icon, Settings, Integrations and Developer, open the v2 tab and copy the API token. API access comes with the Standard plan and above.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/workiz

## License

Apache-2.0
