# @corsair-dev/housecallpro

Manage Housecall Pro jobs, appointments, customers, leads and dispatch. Read invoices, estimates and pricing and receive signed events.

## Install

```bash
pnpm add @corsair-dev/housecallpro
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.create` | `housecallpro.api.addresses.create` | `write` | Create an Address on a Customer. |
| `addresses.get` | `housecallpro.api.addresses.get` | `read` | Get a Customer's Address. |
| `addresses.list` | `housecallpro.api.addresses.list` | `read` | Get All of a Customer's Addresses. |
| `appointments.create` | `housecallpro.api.appointments.create` | `destructive` | Create appointment. |
| `appointments.delete` | `housecallpro.api.appointments.delete` | `destructive` | Delete appointment. |
| `appointments.list` | `housecallpro.api.appointments.list` | `read` | Get Appointments. |
| `appointments.update` | `housecallpro.api.appointments.update` | `destructive` | Update Appointment. |
| `company.availability` | `housecallpro.api.company.availability` | `read` | Schedule Windows. |
| `company.bookingWindows` | `housecallpro.api.company.bookingWindows` | `read` | Booking Windows. |
| `company.get` | `housecallpro.api.company.get` | `read` | Get Company. |
| `customers.create` | `housecallpro.api.customers.create` | `write` | Create Customer. |
| `customers.get` | `housecallpro.api.customers.get` | `read` | Get Customer. |
| `customers.list` | `housecallpro.api.customers.list` | `read` | Get Customers. |
| `customers.update` | `housecallpro.api.customers.update` | `write` | Update Customer. |
| `employees.list` | `housecallpro.api.employees.list` | `read` | Get Employees. |
| `estimateItems.bulkUpdate` | `housecallpro.api.estimateItems.bulkUpdate` | `destructive` | Change the line items of an estimate option. A line item without an ID is added as new. Send every line item to keep: the docs do not say what happens to the ones left out. |
| `estimateItems.list` | `housecallpro.api.estimateItems.list` | `read` | List estimate option line items. |
| `estimateNotes.create` | `housecallpro.api.estimateNotes.create` | `write` | Create Estimate option note. |
| `estimateNotes.delete` | `housecallpro.api.estimateNotes.delete` | `destructive` | Delete estimate option note. |
| `estimateOptions.approve` | `housecallpro.api.estimateOptions.approve` | `destructive` | Mark estimate options as approved by the business. Housecall Pro may copy them to a new job, depending on the company settings. |
| `estimateOptions.create` | `housecallpro.api.estimateOptions.create` | `write` | Add an option to an estimate. Prices are in cents. |
| `estimateOptions.decline` | `housecallpro.api.estimateOptions.decline` | `destructive` | Mark estimate options as declined by the business. |
| `estimateOptions.schedule` | `housecallpro.api.estimateOptions.schedule` | `destructive` | Set when an estimate option is scheduled. This is the visit, not the date of the estimate. |
| `estimates.create` | `housecallpro.api.estimates.create` | `destructive` | Create an estimate with its options and line items. Prices are in cents. Housecall Pro has no field for the date of the estimate itself, such as a past date. |
| `estimates.get` | `housecallpro.api.estimates.get` | `read` | Get a single estimate by ID. |
| `estimates.list` | `housecallpro.api.estimates.list` | `read` | Get Estimates. |
| `events.get` | `housecallpro.api.events.get` | `read` | Get the event via ID. |
| `events.list` | `housecallpro.api.events.list` | `read` | Get Events. |
| `invoices.get` | `housecallpro.api.invoices.get` | `read` | Get Invoice by UUID. |
| `invoices.list` | `housecallpro.api.invoices.list` | `read` | Get Invoices. |
| `jobItems.create` | `housecallpro.api.jobItems.create` | `write` | Add a line item to a Job. |
| `jobItems.list` | `housecallpro.api.jobItems.list` | `read` | Lists all line items for a job. |
| `jobNotes.create` | `housecallpro.api.jobNotes.create` | `write` | Add job note. |
| `jobNotes.delete` | `housecallpro.api.jobNotes.delete` | `destructive` | Delete job note. |
| `jobs.create` | `housecallpro.api.jobs.create` | `destructive` | Create a Job. |
| `jobs.dispatch` | `housecallpro.api.jobs.dispatch` | `destructive` | Dispatch job to employees. |
| `jobs.get` | `housecallpro.api.jobs.get` | `read` | Get a Job. |
| `jobs.invoices` | `housecallpro.api.jobs.invoices` | `read` | Get Job Invoices. |
| `jobs.list` | `housecallpro.api.jobs.list` | `read` | Get Jobs. |
| `jobs.schedule` | `housecallpro.api.jobs.schedule` | `destructive` | Update job schedule. |
| `jobs.unschedule` | `housecallpro.api.jobs.unschedule` | `destructive` | Delete job schedule. |
| `jobTags.add` | `housecallpro.api.jobTags.add` | `write` | Add job tag. |
| `jobTags.remove` | `housecallpro.api.jobTags.remove` | `destructive` | Remove job tag. |
| `jobTypes.create` | `housecallpro.api.jobTypes.create` | `write` | Create Job Type. |
| `jobTypes.list` | `housecallpro.api.jobTypes.list` | `read` | Get Job Types. |
| `jobTypes.update` | `housecallpro.api.jobTypes.update` | `write` | Update a Job Type. |
| `leadItems.list` | `housecallpro.api.leadItems.list` | `read` | Lists all line items for a lead. |
| `leads.create` | `housecallpro.api.leads.create` | `write` | Create Lead. |
| `leads.get` | `housecallpro.api.leads.get` | `read` | Get Lead. |
| `leads.list` | `housecallpro.api.leads.list` | `read` | Get Leads. |
| `leadSources.create` | `housecallpro.api.leadSources.create` | `write` | Create lead source. |
| `leadSources.list` | `housecallpro.api.leadSources.list` | `read` | Get Lead Sources. |
| `leadSources.update` | `housecallpro.api.leadSources.update` | `write` | Update Lead Source. |
| `materialCategories.list` | `housecallpro.api.materialCategories.list` | `read` | Get Material Categories. |
| `materials.list` | `housecallpro.api.materials.list` | `read` | Get Materials. |
| `pipeline.list` | `housecallpro.api.pipeline.list` | `read` | Get Pipeline Statuses. |
| `routes.list` | `housecallpro.api.routes.list` | `read` | Get Routes. |
| `services.list` | `housecallpro.api.services.list` | `read` | Get Price Book Services. |
| `serviceZones.list` | `housecallpro.api.serviceZones.list` | `read` | Get Service Zones. |
| `tags.create` | `housecallpro.api.tags.create` | `write` | Create a tag. |
| `tags.list` | `housecallpro.api.tags.list` | `read` | Get tags. |
| `tags.update` | `housecallpro.api.tags.update` | `write` | Update a tag. |
| `webhooks.subscribe` | `housecallpro.api.webhooks.subscribe` | `destructive` | Create a Webhook Subscription. |
| `webhooks.unsubscribe` | `housecallpro.api.webhooks.unsubscribe` | `destructive` | Delete a Webhook Subscription. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 30 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/housecallpro

## License

Apache-2.0
