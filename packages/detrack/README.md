# @corsair-dev/detrack

Manage delivery jobs, contacts, depots, route plans, and vehicle checks.

## Install

```bash
pnpm add @corsair-dev/detrack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `contactImports.downloadSample` | `detrack.api.contactImports.downloadSample` | `read` | Returns an empty import file with one header row: the contact columns your account uses, named the way your account names them. |
| `contactImports.get` | `detrack.api.contactImports.get` | `read` | Returns a contact import your API key's user started, with its status, the number of contacts added, and the rows that failed. Poll it after [Import contacts](/api-reference/contacts/import) until status is completed or failed. |
| `contactImports.getLast` | `detrack.api.contactImports.getLast` | `read` | Returns the most recent contact import started by your API key's user, from the API or the dashboard. |
| `contacts.create` | `detrack.api.contacts.create` | `write` | Create a contact |
| `contacts.createMany` | `detrack.api.contacts.createMany` | `write` | Creates up to 100 contacts. Each is checked and saved as [Create a contact](/api-reference/contacts/create) does, so one invalid contact doesn't stop the rest. |
| `contacts.delete` | `detrack.api.contacts.delete` | `destructive` | Delete a contact |
| `contacts.get` | `detrack.api.contacts.get` | `read` | Retrieve a contact |
| `contacts.list` | `detrack.api.contacts.list` | `read` | Returns a paginated list of the contacts your API key's user can see. Without sort, contacts are sorted by company_name and then deliver_to_collect_from if your account uses the company name field, or by deliver_to_collect_from if it doesn't. |
| `contacts.update` | `detrack.api.contacts.update` | `write` | Updates one contact. Send only the fields you want to change. |
| `depots.create` | `detrack.api.depots.create` | `write` | Creates a depot, or updates the existing depot with the same name. |
| `depots.createMany` | `detrack.api.depots.createMany` | `write` | Creates up to 100 depots. An existing depot with the same name is updated instead. |
| `depots.deleteMany` | `detrack.api.depots.deleteMany` | `destructive` | Deletes up to 100 depots, matched by name. |
| `depots.get` | `detrack.api.depots.get` | `read` | Retrieve a depot |
| `depots.list` | `detrack.api.depots.list` | `read` | Returns a paginated list of depots, newest first. |
| `depots.updateMany` | `detrack.api.depots.updateMany` | `write` | Updates up to 100 depots, matched by name. |
| `jobs.create` | `detrack.api.jobs.create` | `destructive` | Create a job |
| `jobs.createMany` | `detrack.api.jobs.createMany` | `destructive` | Creates up to 100 jobs. Any beyond the first 100 are ignored. Each job is validated on its own, so one bad row doesn't block the rest. |
| `jobs.delete` | `detrack.api.jobs.delete` | `destructive` | Delete a job |
| `jobs.deleteMany` | `detrack.api.jobs.deleteMany` | `destructive` | Deletes up to 100 jobs. |
| `jobs.downloadDocument` | `detrack.api.jobs.downloadDocument` | `read` | Downloads one job's POD or shipping label as a file. |
| `jobs.get` | `detrack.api.jobs.get` | `read` | Returns one job, including its items and milestones. |
| `jobs.list` | `detrack.api.jobs.list` | `read` | Returns a paginated list of jobs, newest date first. |
| `jobs.reattempt` | `detrack.api.jobs.reattempt` | `destructive` | Schedules a new attempt for a job that failed or was partially completed. Returns the new attempt: a new job with attempt one higher and date set to new_date. Point-to-point jobs are updated in place instead. |
| `jobs.search` | `detrack.api.jobs.search` | `read` | Searches jobs using the filters in data. Pagination and sorting aren't part of data: send page, limit, and sort as query parameters. Filters on job and item fields only apply if they're enabled in your account's job search settings; other filters are ignored without an error. data is optional: without it, all jobs are returned, newest first. |
| `jobs.update` | `detrack.api.jobs.update` | `destructive` | Updates one job. The items you send replace the job's existing items. Dispatchers can only change assign_to. |
| `jobs.updateMany` | `detrack.api.jobs.updateMany` | `destructive` | Updates up to 100 jobs. The items you send replace each job's existing items. Jobs that are no longer editable, such as completed ones, are only updated when overwrite is true. |
| `routes.get` | `detrack.api.routes.get` | `read` | Returns route plans with this name across all dates, newest first. This endpoint doesn't filter by date. |
| `routes.list` | `detrack.api.routes.list` | `read` | Returns the route plans for a date, newest first. |
| `routes.plan` | `detrack.api.routes.plan` | `destructive` | Creates a route plan, or replaces the plan with the same name and date, then optimizes it. The existing plan is currently deleted before the request is validated, so a 422 still removes it (DTR-6207). Returns 200 with the plan in data when optimization has finished, or 202 with the plan unwrapped while it's still running. |
| `vehicleChecks.get` | `detrack.api.vehicleChecks.get` | `read` | Retrieve a vehicle check submission |
| `vehicleChecks.list` | `detrack.api.vehicleChecks.list` | `read` | Returns a paginated list of the vehicle checks your drivers submitted, newest first. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/detrack

## License

Apache-2.0
