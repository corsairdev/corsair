# @corsair-dev/servicetitan

Manage ServiceTitan customers, locations, jobs, appointments and notes. Read dispatch, pricebook, project and accounting records.

## Install

```bash
pnpm add @corsair-dev/servicetitan
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appointmentAssignments.list` | `servicetitan.api.appointmentAssignments.list` | `read` | List appointment assignments. Requires tn.dis.appointmentassignments:r. |
| `appointments.create` | `servicetitan.api.appointments.create` | `destructive` | Create an appointment. Requires tn.jpm.appointments:w. |
| `appointments.get` | `servicetitan.api.appointments.get` | `read` | Get one appointment by ID. Requires tn.jpm.appointments:r. |
| `appointments.list` | `servicetitan.api.appointments.list` | `read` | List appointments. Requires tn.jpm.appointments:r. |
| `arrivalWindows.get` | `servicetitan.api.arrivalWindows.get` | `read` | Get one arrival window by ID. Requires tn.dis.arrivalwindows:r. |
| `arrivalWindows.list` | `servicetitan.api.arrivalWindows.list` | `read` | List arrival windows. Requires tn.dis.arrivalwindows:r. |
| `bookings.get` | `servicetitan.api.bookings.get` | `read` | Get one booking by ID. Requires tn.crm.bookings:r. |
| `bookings.list` | `servicetitan.api.bookings.list` | `read` | List bookings. Requires tn.crm.bookings:r. |
| `businessUnits.get` | `servicetitan.api.businessUnits.get` | `read` | Get one business unit by ID. Requires tn.stt.businessunits:r. |
| `businessUnits.list` | `servicetitan.api.businessUnits.list` | `read` | List business units. Requires tn.stt.businessunits:r. |
| `contacts.get` | `servicetitan.api.contacts.get` | `read` | Get one contact by ID. Requires tn.crm.contacts:r. |
| `contacts.list` | `servicetitan.api.contacts.list` | `read` | List contacts. Requires tn.crm.contacts:r. |
| `customerContacts.list` | `servicetitan.api.customerContacts.list` | `read` | List customer contacts. Requires tn.crm.customers:r. |
| `customerNotes.create` | `servicetitan.api.customerNotes.create` | `write` | Create a customer note. Requires tn.crm.customers:w. |
| `customerNotes.delete` | `servicetitan.api.customerNotes.delete` | `destructive` | Delete a customer note. Requires tn.crm.customers:w. |
| `customerNotes.list` | `servicetitan.api.customerNotes.list` | `read` | List customer notes. Requires tn.crm.customers:r. |
| `customers.create` | `servicetitan.api.customers.create` | `write` | Create a customer. Requires tn.crm.customers:w. |
| `customers.get` | `servicetitan.api.customers.get` | `read` | Get one customer by ID. Requires tn.crm.customers:r. |
| `customers.list` | `servicetitan.api.customers.list` | `read` | List customers. Requires tn.crm.customers:r. |
| `customers.update` | `servicetitan.api.customers.update` | `write` | Update a customer. Requires tn.crm.customers:w. |
| `employees.get` | `servicetitan.api.employees.get` | `read` | Get one employee by ID. Requires tn.stt.employees:r. |
| `employees.list` | `servicetitan.api.employees.list` | `read` | List employees. Requires tn.stt.employees:r. |
| `equipment.get` | `servicetitan.api.equipment.get` | `read` | Get one equipment item by ID. Requires tn.pb.equipment:r. |
| `equipment.list` | `servicetitan.api.equipment.list` | `read` | List equipment. Requires tn.pb.equipment:r. |
| `invoices.list` | `servicetitan.api.invoices.list` | `read` | List invoices. Requires tn.acc.invoices:r. |
| `jobNotes.create` | `servicetitan.api.jobNotes.create` | `write` | Create a job note. Requires tn.jpm.jobs:w. |
| `jobNotes.list` | `servicetitan.api.jobNotes.list` | `read` | List job notes. Requires tn.jpm.jobs:r. |
| `jobs.create` | `servicetitan.api.jobs.create` | `destructive` | Create a job. Requires tn.jpm.jobs:w. |
| `jobs.get` | `servicetitan.api.jobs.get` | `read` | Get one job by ID. Requires tn.jpm.jobs:r. |
| `jobs.list` | `servicetitan.api.jobs.list` | `read` | List jobs. Requires tn.jpm.jobs:r. |
| `jobs.update` | `servicetitan.api.jobs.update` | `write` | Update a job. Requires tn.jpm.jobs:w. |
| `jobTypes.get` | `servicetitan.api.jobTypes.get` | `read` | Get one job type by ID. Requires tn.jpm.jobtypes:r. |
| `jobTypes.list` | `servicetitan.api.jobTypes.list` | `read` | List job types. Requires tn.jpm.jobtypes:r. |
| `leadNotes.create` | `servicetitan.api.leadNotes.create` | `write` | Create a lead note. Requires tn.crm.leads:w. |
| `leadNotes.list` | `servicetitan.api.leadNotes.list` | `read` | List lead notes. Requires tn.crm.leads:r. |
| `leads.get` | `servicetitan.api.leads.get` | `read` | Get one lead by ID. Requires tn.crm.leads:r. |
| `leads.list` | `servicetitan.api.leads.list` | `read` | List leads. Requires tn.crm.leads:r. |
| `locationContacts.list` | `servicetitan.api.locationContacts.list` | `read` | List location contacts. Requires tn.crm.locations:r. |
| `locationNotes.create` | `servicetitan.api.locationNotes.create` | `write` | Create a location note. Requires tn.crm.locations:w. |
| `locationNotes.delete` | `servicetitan.api.locationNotes.delete` | `destructive` | Delete a location note. Requires tn.crm.locations:w. |
| `locationNotes.list` | `servicetitan.api.locationNotes.list` | `read` | List location notes. Requires tn.crm.locations:r. |
| `locations.create` | `servicetitan.api.locations.create` | `write` | Create a location. Requires tn.crm.locations:w. |
| `locations.get` | `servicetitan.api.locations.get` | `read` | Get one location by ID. Requires tn.crm.locations:r. |
| `locations.list` | `servicetitan.api.locations.list` | `read` | List locations. Requires tn.crm.locations:r. |
| `locations.update` | `servicetitan.api.locations.update` | `write` | Update a location. Requires tn.crm.locations:w. |
| `materials.get` | `servicetitan.api.materials.get` | `read` | Get one material by ID. Requires tn.pb.materials:r. |
| `materials.list` | `servicetitan.api.materials.list` | `read` | List materials. Requires tn.pb.materials:r. |
| `payments.list` | `servicetitan.api.payments.list` | `read` | List payments. Requires tn.acc.payments:r. |
| `paymentTypes.get` | `servicetitan.api.paymentTypes.get` | `read` | Get one payment type by ID. Requires tn.acc.paymenttypes:r. |
| `paymentTypes.list` | `servicetitan.api.paymentTypes.list` | `read` | List payment types. Requires tn.acc.paymenttypes:r. |
| `projectNotes.create` | `servicetitan.api.projectNotes.create` | `write` | Create a project note. Requires tn.jpm.projects:w. |
| `projectNotes.list` | `servicetitan.api.projectNotes.list` | `read` | List project notes. Requires tn.jpm.projects:r. |
| `projects.get` | `servicetitan.api.projects.get` | `read` | Get one project by ID. Requires tn.jpm.projects:r. |
| `projects.list` | `servicetitan.api.projects.list` | `read` | List projects. Requires tn.jpm.projects:r. |
| `projectStatuses.get` | `servicetitan.api.projectStatuses.get` | `read` | Get one project status by ID. Requires tn.jpm.projectstatuses:r. |
| `projectStatuses.list` | `servicetitan.api.projectStatuses.list` | `read` | List project statuses. Requires tn.jpm.projectstatuses:r. |
| `projectTypes.get` | `servicetitan.api.projectTypes.get` | `read` | Get one project type by ID. Requires tn.jpm.projecttypes:r. |
| `projectTypes.list` | `servicetitan.api.projectTypes.list` | `read` | List project types. Requires tn.jpm.projecttypes:r. |
| `services.get` | `servicetitan.api.services.get` | `read` | Get one service by ID. Requires tn.pb.services:r. |
| `services.list` | `servicetitan.api.services.list` | `read` | List services. Requires tn.pb.services:r. |
| `tagTypes.list` | `servicetitan.api.tagTypes.list` | `read` | List tag types. Requires tn.stt.tagtypes:r. |
| `teams.get` | `servicetitan.api.teams.get` | `read` | Get one team by ID. Requires tn.dis.teams:r. |
| `teams.list` | `servicetitan.api.teams.list` | `read` | List teams. Requires tn.dis.teams:r. |
| `technicians.get` | `servicetitan.api.technicians.get` | `read` | Get one technician by ID. Requires tn.stt.technicians:r. |
| `technicians.list` | `servicetitan.api.technicians.list` | `read` | List technicians. Requires tn.stt.technicians:r. |
| `technicianShifts.get` | `servicetitan.api.technicianShifts.get` | `read` | Get one technician shift by ID. Requires tn.dis.technicianshifts:r. |
| `technicianShifts.list` | `servicetitan.api.technicianShifts.list` | `read` | List technician shifts. Requires tn.dis.technicianshifts:r. |
| `zones.get` | `servicetitan.api.zones.get` | `read` | Get one zone by ID. Requires tn.dis.zones:r. |
| `zones.list` | `servicetitan.api.zones.list` | `read` | List zones. Requires tn.dis.zones:r. |

## Auth

Store the client ID, client secret, application key and ServiceTitan tenant ID together.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/servicetitan

## License

Apache-2.0
