# @corsair-dev/servicefusion

Field service management with Service Fusion: customers, equipment, jobs, estimates, invoices, technicians, crews and free time slots.

## Install

```bash
pnpm add @corsair-dev/servicefusion
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `servicefusion.api.account.get` | `read` | Read who this connection acts for. |
| `availability.list` | `servicefusion.api.availability.list` | `read` | Find free time of technicians and crews, over 7 days at most. It needs the right to see workforce or crew management. |
| `calendarTasks.get` | `servicefusion.api.calendarTasks.get` | `read` | Read one task in the calendar. More comes with it when you name it in expand. |
| `calendarTasks.list` | `servicefusion.api.calendarTasks.list` | `read` | List the tasks in the calendar, for a period or for some people. More comes with it when you name it in expand. |
| `crews.get` | `servicefusion.api.crews.get` | `read` | Read one crew. More comes with it when you name it in expand. |
| `crews.list` | `servicefusion.api.crews.list` | `read` | List the crews. More comes with it when you name it in expand. |
| `customers.create` | `servicefusion.api.customers.create` | `write` | Create a customer with contacts and locations. Fields you leave out follow the company preferences or the parent customer. Service Fusion does not say that it looks for doubles, so search first. types_accepted names the emails that an address gets by itself later. |
| `customers.get` | `servicefusion.api.customers.get` | `read` | Read one customer. More comes with it when you name it in expand. |
| `customers.list` | `servicefusion.api.customers.list` | `read` | List the customers, or find them by name, address, phone, email, tag or date. More comes with it when you name it in expand. |
| `equipment.get` | `servicefusion.api.equipment.get` | `read` | Read one piece of equipment of a customer. More comes with it when you name it in expand. |
| `equipment.list` | `servicefusion.api.equipment.list` | `read` | List the equipment of a customer. More comes with it when you name it in expand. |
| `estimates.create` | `servicefusion.api.estimates.create` | `write` | Create an estimate for a customer. customer_name takes the ID or the name of a saved customer. A contact that is not saved yet is added to the customer. Other charges that are set to be added by themselves are added when you leave out other_charges. Default reminders that the company set up go to the customer by themselves, counted from the start date. |
| `estimates.get` | `servicefusion.api.estimates.get` | `read` | Read one estimate. More comes with it when you name it in expand. Links that open a work order or a payment page without a sign-in are left out. |
| `estimates.list` | `servicefusion.api.estimates.list` | `read` | List the estimates, or find them by status, number, customer, address or date. More comes with it when you name it in expand. Links that open a work order or a payment page without a sign-in are left out. |
| `invoices.get` | `servicefusion.api.invoices.get` | `read` | Read one invoice. The page where the customer pays online is left out: see invoices.revealPayUrl. |
| `invoices.list` | `servicefusion.api.invoices.list` | `read` | List the invoices. The page where the customer pays online is left out: see invoices.revealPayUrl. |
| `invoices.revealPayUrl` | `servicefusion.api.invoices.revealPayUrl` | `destructive` | Read one invoice with the link where the customer pays online. Anyone with the link can open it. |
| `jobCategories.get` | `servicefusion.api.jobCategories.get` | `read` | Read one job category. |
| `jobCategories.list` | `servicefusion.api.jobCategories.list` | `read` | List the job categories. |
| `jobs.create` | `servicefusion.api.jobs.create` | `destructive` | Create a job for a customer. customer_name takes the ID or the name of a saved customer. A contact that is not saved yet is added to the customer. Other charges that are set to be added by themselves are added when you leave out other_charges. A new job can reach the customer in three ways that the company sets up itself: a confirmation email, which can go to the technicians too; a text, call or email that belongs to the status of the job; and default reminders, which count from the start date. The API cannot change or delete a job afterwards. |
| `jobs.get` | `servicefusion.api.jobs.get` | `read` | Read one job. Visits, notes, products, labor and the rest come with it when you name them in expand. Links that open a work order or a payment page without a sign-in are left out. |
| `jobs.list` | `servicefusion.api.jobs.list` | `read` | List the jobs, or find them by status, number, customer, address, category or date. More comes with it when you name it in expand. Links that open a work order or a payment page without a sign-in are left out. |
| `jobs.revealWorkOrderUrls` | `servicefusion.api.jobs.revealWorkOrderUrls` | `destructive` | Read one job with the links to its printable work order. Anyone with a link can open it. |
| `jobStatuses.get` | `servicefusion.api.jobStatuses.get` | `read` | Read one job status. |
| `jobStatuses.list` | `servicefusion.api.jobStatuses.list` | `read` | List the statuses a job can have. |
| `paymentTypes.get` | `servicefusion.api.paymentTypes.get` | `read` | Read one way to pay. |
| `paymentTypes.list` | `servicefusion.api.paymentTypes.list` | `read` | List the ways to pay. |
| `sources.get` | `servicefusion.api.sources.get` | `read` | Read one source. |
| `sources.list` | `servicefusion.api.sources.list` | `read` | List where jobs and customers come from, such as an ad. |
| `techs.get` | `servicefusion.api.techs.get` | `read` | Read one technician. |
| `techs.list` | `servicefusion.api.techs.list` | `read` | List the technicians, or find them by name, nickname or email. |
| `techs.listDepartments` | `servicefusion.api.techs.listDepartments` | `read` | List the departments of the technicians. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/servicefusion

## License

Apache-2.0
