# @corsair-dev/fieldpulse

Manage customers, jobs, estimates, invoices, projects, purchase orders, time sheets and maintenance agreements in FieldPulse.

## Install

```bash
pnpm add @corsair-dev/fieldpulse
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getApiVersion` | `fieldpulse.api.account.getApiVersion` | `read` | Returns the version of the FieldPulse API. |
| `assetCategories.create` | `fieldpulse.api.assetCategories.create` | `write` | Creates an asset category. |
| `assetCategories.delete` | `fieldpulse.api.assetCategories.delete` | `destructive` | Deletes an asset category. |
| `assetCategories.get` | `fieldpulse.api.assetCategories.get` | `read` | Returns an asset category by id. |
| `assetCategories.list` | `fieldpulse.api.assetCategories.list` | `read` | Lists asset categories. |
| `assetCategories.update` | `fieldpulse.api.assetCategories.update` | `write` | Updates an asset category. |
| `assets.create` | `fieldpulse.api.assets.create` | `write` | Creates an asset. |
| `assets.delete` | `fieldpulse.api.assets.delete` | `destructive` | Deletes an asset. |
| `assets.get` | `fieldpulse.api.assets.get` | `read` | Returns an asset by id. |
| `assets.list` | `fieldpulse.api.assets.list` | `read` | Lists assets. |
| `assets.update` | `fieldpulse.api.assets.update` | `write` | Updates an asset. |
| `comments.create` | `fieldpulse.api.comments.create` | `write` | Adds a comment to a job, customer or another record. |
| `comments.delete` | `fieldpulse.api.comments.delete` | `destructive` | Deletes a comment. |
| `comments.get` | `fieldpulse.api.comments.get` | `read` | Returns a comment by id. |
| `comments.list` | `fieldpulse.api.comments.list` | `read` | Lists comments. |
| `comments.update` | `fieldpulse.api.comments.update` | `write` | Updates a comment. |
| `companyProfiles.get` | `fieldpulse.api.companyProfiles.get` | `read` | Returns a company profile by id. |
| `companyProfiles.list` | `fieldpulse.api.companyProfiles.list` | `read` | Lists company profiles. |
| `contracts.get` | `fieldpulse.api.contracts.get` | `read` | Returns a contract by id. |
| `contracts.list` | `fieldpulse.api.contracts.list` | `read` | Lists contracts. |
| `customerContacts.create` | `fieldpulse.api.customerContacts.create` | `write` | Creates a customer contact. |
| `customerContacts.delete` | `fieldpulse.api.customerContacts.delete` | `destructive` | Deletes a customer contact. |
| `customerContacts.get` | `fieldpulse.api.customerContacts.get` | `read` | Returns a customer contact by id. |
| `customerContacts.list` | `fieldpulse.api.customerContacts.list` | `read` | Lists customer contacts. |
| `customerContacts.update` | `fieldpulse.api.customerContacts.update` | `write` | Updates a customer contact. |
| `customers.create` | `fieldpulse.api.customers.create` | `write` | Creates a customer. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `customers.delete` | `fieldpulse.api.customers.delete` | `destructive` | Deletes a customer. |
| `customers.get` | `fieldpulse.api.customers.get` | `read` | Returns a customer by id. |
| `customers.list` | `fieldpulse.api.customers.list` | `read` | Lists customers. |
| `customers.update` | `fieldpulse.api.customers.update` | `write` | Updates a customer. |
| `customFields.create` | `fieldpulse.api.customFields.create` | `write` | Creates a custom field. |
| `customFields.delete` | `fieldpulse.api.customFields.delete` | `destructive` | Deletes a custom field with the values stored in it. |
| `customFields.get` | `fieldpulse.api.customFields.get` | `read` | Returns a custom field by id. |
| `customFields.list` | `fieldpulse.api.customFields.list` | `read` | Lists custom fields. |
| `customFields.update` | `fieldpulse.api.customFields.update` | `write` | Updates a custom field. |
| `estimates.create` | `fieldpulse.api.estimates.create` | `write` | Creates an estimate. Send tax_rate and a status. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `estimates.delete` | `fieldpulse.api.estimates.delete` | `destructive` | Deletes an estimate. |
| `estimates.get` | `fieldpulse.api.estimates.get` | `read` | Returns an estimate by id. |
| `estimates.list` | `fieldpulse.api.estimates.list` | `read` | Lists estimates. |
| `estimates.listQuickBooksClasses` | `fieldpulse.api.estimates.listQuickBooksClasses` | `read` | Lists the QuickBooks classes that estimates can use. |
| `estimates.listStatuses` | `fieldpulse.api.estimates.listStatuses` | `read` | Lists the custom statuses of estimates, with the ids to use as status_id. |
| `estimates.listStatusWorkflows` | `fieldpulse.api.estimates.listStatusWorkflows` | `read` | Lists the status workflows of estimates, with the ids to use as status_workflow_id. |
| `estimates.update` | `fieldpulse.api.estimates.update` | `write` | Updates the details of an estimate. tax_rate is required, so send it even if it stays the same. Use estimates.updateLinesAndStatus for its lines and status. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `estimates.updateAndEmail` | `fieldpulse.api.estimates.updateAndEmail` | `destructive` | Updates an estimate and emails it to the address in emaildata. |
| `estimates.updateLinesAndStatus` | `fieldpulse.api.estimates.updateLinesAndStatus` | `destructive` | Updates an estimate with its lines and status. A list of lines replaces the ones it has. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `invoices.create` | `fieldpulse.api.invoices.create` | `write` | Creates an invoice. Send tax_rate, a customer or job, and a status. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `invoices.delete` | `fieldpulse.api.invoices.delete` | `destructive` | Deletes an invoice. |
| `invoices.get` | `fieldpulse.api.invoices.get` | `read` | Returns an invoice by id. |
| `invoices.list` | `fieldpulse.api.invoices.list` | `read` | Lists invoices. |
| `invoices.listQuickBooksClasses` | `fieldpulse.api.invoices.listQuickBooksClasses` | `read` | Lists the QuickBooks classes that invoices can use. |
| `invoices.listStatuses` | `fieldpulse.api.invoices.listStatuses` | `read` | Lists the custom statuses of invoices, with the ids to use as status_id. |
| `invoices.listStatusWorkflows` | `fieldpulse.api.invoices.listStatusWorkflows` | `read` | Lists the status workflows of invoices, with the ids to use as status_workflow_id. |
| `invoices.update` | `fieldpulse.api.invoices.update` | `write` | Updates the details of an invoice. tax_rate is required, so send it even if it stays the same. Use invoices.updateLinesAndStatus for its lines, payments and status. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `invoices.updateAndEmail` | `fieldpulse.api.invoices.updateAndEmail` | `destructive` | Updates an invoice and emails it to the address in emaildata. |
| `invoices.updateLinePrices` | `fieldpulse.api.invoices.updateLinePrices` | `destructive` | Changes the cost and price of components on the lines of an invoice. The invoice total changes with them. |
| `invoices.updateLinesAndStatus` | `fieldpulse.api.invoices.updateLinesAndStatus` | `destructive` | Updates an invoice with its lines, payments and status. A list of lines replaces the ones it has. status 4 marks it paid and 6 voids it. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `items.create` | `fieldpulse.api.items.create` | `write` | Creates a price list item. |
| `items.get` | `fieldpulse.api.items.get` | `read` | Returns a price list item by id. |
| `items.list` | `fieldpulse.api.items.list` | `read` | Lists price list items. |
| `items.update` | `fieldpulse.api.items.update` | `write` | Updates a price list item. Documents that already use it keep their price. |
| `jobs.create` | `fieldpulse.api.jobs.create` | `write` | Creates a job for a customer. Give a status, or a status_id with its status_workflow_id. generate_invoice asks FieldPulse for an invoice too. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `jobs.delete` | `fieldpulse.api.jobs.delete` | `destructive` | Deletes a job. |
| `jobs.get` | `fieldpulse.api.jobs.get` | `read` | Returns a job by id. |
| `jobs.list` | `fieldpulse.api.jobs.list` | `read` | Lists jobs. |
| `jobs.listQuickBooksClasses` | `fieldpulse.api.jobs.listQuickBooksClasses` | `read` | Lists the QuickBooks classes that jobs can use. |
| `jobs.listStatuses` | `fieldpulse.api.jobs.listStatuses` | `read` | Lists the custom statuses of jobs, with the ids to use as status_id. |
| `jobs.listStatusWorkflows` | `fieldpulse.api.jobs.listStatusWorkflows` | `read` | Lists the status workflows of jobs, with the ids to use as status_workflow_id. |
| `jobs.update` | `fieldpulse.api.jobs.update` | `write` | Updates a job. generate_invoice asks FieldPulse for an invoice too. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `leadSources.list` | `fieldpulse.api.leadSources.list` | `read` | Lists lead sources. |
| `locations.create` | `fieldpulse.api.locations.create` | `write` | Creates a location. |
| `locations.delete` | `fieldpulse.api.locations.delete` | `destructive` | Deletes a location. |
| `locations.get` | `fieldpulse.api.locations.get` | `read` | Returns a location by id. |
| `locations.list` | `fieldpulse.api.locations.list` | `read` | Lists locations. |
| `locations.update` | `fieldpulse.api.locations.update` | `write` | Updates a location. |
| `maintenanceAgreements.connectInvoice` | `fieldpulse.api.maintenanceAgreements.connectInvoice` | `write` | Links an existing invoice to a billing date of a maintenance agreement. |
| `maintenanceAgreements.connectJob` | `fieldpulse.api.maintenanceAgreements.connectJob` | `write` | Links an existing job to a service date of a maintenance agreement. |
| `maintenanceAgreements.create` | `fieldpulse.api.maintenanceAgreements.create` | `destructive` | Creates a maintenance agreement. Its routines can create jobs and invoices on a schedule from then on. It adds no automatic messages to the customer. |
| `maintenanceAgreements.delete` | `fieldpulse.api.maintenanceAgreements.delete` | `destructive` | Deletes a maintenance agreement. recurring_delete_mode says whether its jobs go too, and by default they stay. |
| `maintenanceAgreements.deleteServiceRoutine` | `fieldpulse.api.maintenanceAgreements.deleteServiceRoutine` | `destructive` | Deletes a service routine of a maintenance agreement. recurring_delete_mode says whether its jobs go too. |
| `maintenanceAgreements.disconnectInvoice` | `fieldpulse.api.maintenanceAgreements.disconnectInvoice` | `write` | Unlinks an invoice from a billing date of a maintenance agreement. The invoice stays. |
| `maintenanceAgreements.disconnectJob` | `fieldpulse.api.maintenanceAgreements.disconnectJob` | `write` | Unlinks a job from a service date of a maintenance agreement. The job stays. |
| `maintenanceAgreements.get` | `fieldpulse.api.maintenanceAgreements.get` | `read` | Returns a maintenance agreement by id. |
| `maintenanceAgreements.list` | `fieldpulse.api.maintenanceAgreements.list` | `read` | Lists maintenance agreements. |
| `maintenanceAgreements.replaceMessages` | `fieldpulse.api.maintenanceAgreements.replaceMessages` | `destructive` | Replaces the automatic emails and texts of a maintenance agreement, such as reminders before a visit. Messages you leave out are deleted. FieldPulse asks for customer_id and the current routines too, so read the agreement first. |
| `maintenanceAgreements.update` | `fieldpulse.api.maintenanceAgreements.update` | `destructive` | Updates a maintenance agreement. services_routines is the full list, so a routine you leave out goes, and changed routines create jobs and invoices on the new schedule. Read the agreement first. This call takes no automatic messages. maintenanceAgreements.replaceMessages does. |
| `materialLists.connect` | `fieldpulse.api.materialLists.connect` | `write` | Links a material list to a job, estimate or another record. |
| `materialLists.connectItems` | `fieldpulse.api.materialLists.connectItems` | `write` | Links some items of a material list to a job, estimate or another record. |
| `materialLists.create` | `fieldpulse.api.materialLists.create` | `write` | Creates a material list. |
| `materialLists.delete` | `fieldpulse.api.materialLists.delete` | `destructive` | Deletes a material list. |
| `materialLists.disconnect` | `fieldpulse.api.materialLists.disconnect` | `write` | Unlinks a material list from a record. The list stays. |
| `materialLists.get` | `fieldpulse.api.materialLists.get` | `read` | Returns a material list by id. |
| `materialLists.list` | `fieldpulse.api.materialLists.list` | `read` | Lists material lists. |
| `materialLists.update` | `fieldpulse.api.materialLists.update` | `write` | Updates a material list. |
| `payments.create` | `fieldpulse.api.payments.create` | `destructive` | Records a payment on an invoice. No money moves. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `payments.delete` | `fieldpulse.api.payments.delete` | `destructive` | Deletes a recorded payment, which changes what is still due. |
| `payments.get` | `fieldpulse.api.payments.get` | `read` | Returns a payment by id. |
| `payments.list` | `fieldpulse.api.payments.list` | `read` | Lists payments. |
| `payments.update` | `fieldpulse.api.payments.update` | `destructive` | Updates a recorded payment. No money moves. |
| `pipelineStatuses.list` | `fieldpulse.api.pipelineStatuses.list` | `read` | Lists pipeline statuses. |
| `projects.create` | `fieldpulse.api.projects.create` | `write` | Creates a project. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `projects.delete` | `fieldpulse.api.projects.delete` | `destructive` | Deletes a project. |
| `projects.get` | `fieldpulse.api.projects.get` | `read` | Returns a project by id. |
| `projects.list` | `fieldpulse.api.projects.list` | `read` | Lists projects. |
| `projects.update` | `fieldpulse.api.projects.update` | `write` | Updates a project. Sends no email itself. Automatic messages set up in FieldPulse can still go to the customer. |
| `purchaseOrders.create` | `fieldpulse.api.purchaseOrders.create` | `write` | Creates a purchase order. order_email is stored on it. An order from an integrated vendor can only be compose or draft here. Send it from FieldPulse. |
| `purchaseOrders.delete` | `fieldpulse.api.purchaseOrders.delete` | `destructive` | Deletes a purchase order. |
| `purchaseOrders.get` | `fieldpulse.api.purchaseOrders.get` | `read` | Returns a purchase order by id. |
| `purchaseOrders.list` | `fieldpulse.api.purchaseOrders.list` | `read` | Lists purchase orders. |
| `purchaseOrders.update` | `fieldpulse.api.purchaseOrders.update` | `write` | Updates a purchase order. order_email is stored on it. An order from an integrated vendor can only be compose or draft here. Send it from FieldPulse. |
| `subtasks.create` | `fieldpulse.api.subtasks.create` | `write` | Creates a subtask. |
| `subtasks.delete` | `fieldpulse.api.subtasks.delete` | `destructive` | Deletes a subtask. |
| `subtasks.get` | `fieldpulse.api.subtasks.get` | `read` | Returns a subtask by id. |
| `subtasks.list` | `fieldpulse.api.subtasks.list` | `read` | Lists subtasks. |
| `subtasks.update` | `fieldpulse.api.subtasks.update` | `write` | Updates a subtask. |
| `tags.create` | `fieldpulse.api.tags.create` | `write` | Creates a tag. |
| `tags.delete` | `fieldpulse.api.tags.delete` | `destructive` | Deletes a tag. |
| `tags.get` | `fieldpulse.api.tags.get` | `read` | Returns a tag by id. |
| `tags.list` | `fieldpulse.api.tags.list` | `read` | Lists tags. |
| `tags.update` | `fieldpulse.api.tags.update` | `write` | Updates a tag. |
| `teams.list` | `fieldpulse.api.teams.list` | `read` | Lists teams. |
| `timesheets.create` | `fieldpulse.api.timesheets.create` | `write` | Creates a time sheet. |
| `timesheets.delete` | `fieldpulse.api.timesheets.delete` | `destructive` | Deletes a time sheet. |
| `timesheets.get` | `fieldpulse.api.timesheets.get` | `read` | Returns a time sheet by id. |
| `timesheets.list` | `fieldpulse.api.timesheets.list` | `read` | Lists time sheets. |
| `timesheets.update` | `fieldpulse.api.timesheets.update` | `write` | Updates a time sheet. |
| `users.get` | `fieldpulse.api.users.get` | `read` | Returns a user by id. |
| `users.list` | `fieldpulse.api.users.list` | `read` | Lists users. |
| `users.update` | `fieldpulse.api.users.update` | `destructive` | Changes a user: their permissions, pay and billing rates, teams and notifications. |
| `vendors.get` | `fieldpulse.api.vendors.get` | `read` | Returns a vendor by id. |
| `vendors.list` | `fieldpulse.api.vendors.list` | `read` | Lists vendors. |

## Auth

Ask FieldPulse Support to turn on Developer Platform for your account. Then the Founding User opens Company Settings, Developer Platform, API Key, and clicks Generate API Key. Copy it right away, because it is shown once.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fieldpulse

## License

Apache-2.0
