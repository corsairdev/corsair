# @corsair-dev/zohobookings

Zoho Bookings API integration for Corsair.

## Install

```bash
pnpm add @corsair-dev/zohobookings
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appointments.book` | `zohobookings.api.appointments.book` | `destructive` | Book Appointment in Zoho Bookings. |
| `appointments.get` | `zohobookings.api.appointments.get` | `read` | Get Appointment in Zoho Bookings. |
| `appointments.list` | `zohobookings.api.appointments.list` | `read` | Fetch Appointment in Zoho Bookings. |
| `appointments.reschedule` | `zohobookings.api.appointments.reschedule` | `destructive` | Reschedule Appointment in Zoho Bookings. |
| `appointments.update` | `zohobookings.api.appointments.update` | `destructive` | Update Appointment in Zoho Bookings. |
| `availability.list` | `zohobookings.api.availability.list` | `read` | Fetch Availability in Zoho Bookings. |
| `customers.create` | `zohobookings.api.customers.create` | `write` | Create Customer in Zoho Bookings. |
| `customers.delete` | `zohobookings.api.customers.delete` | `destructive` | Delete Customer in Zoho Bookings. |
| `customers.update` | `zohobookings.api.customers.update` | `destructive` | Update Customer in Zoho Bookings. |
| `dateOverrides.create` | `zohobookings.api.dateOverrides.create` | `write` | Create Date Override in Zoho Bookings. |
| `dateOverrides.deleteMany` | `zohobookings.api.dateOverrides.deleteMany` | `destructive` | Delete Date Override in Zoho Bookings. |
| `dateOverrides.list` | `zohobookings.api.dateOverrides.list` | `read` | Fetch Date Override in Zoho Bookings. |
| `dateOverrides.update` | `zohobookings.api.dateOverrides.update` | `destructive` | Update Date Override in Zoho Bookings. |
| `resources.create` | `zohobookings.api.resources.create` | `write` | Create Resource in Zoho Bookings. |
| `resources.delete` | `zohobookings.api.resources.delete` | `destructive` | Delete Resource in Zoho Bookings. |
| `resources.list` | `zohobookings.api.resources.list` | `read` | Fetch Resources in Zoho Bookings. |
| `resources.update` | `zohobookings.api.resources.update` | `destructive` | Update Resource in Zoho Bookings. |
| `services.create` | `zohobookings.api.services.create` | `write` | Create Service in Zoho Bookings. |
| `services.delete` | `zohobookings.api.services.delete` | `destructive` | Delete Service in Zoho Bookings. |
| `services.list` | `zohobookings.api.services.list` | `read` | Fetch Services in Zoho Bookings. |
| `services.update` | `zohobookings.api.services.update` | `destructive` | Update Service in Zoho Bookings. |
| `staff.create` | `zohobookings.api.staff.create` | `destructive` | Add Staff in Zoho Bookings. |
| `staff.list` | `zohobookings.api.staff.list` | `read` | Fetch Staff in Zoho Bookings. |
| `workspaces.create` | `zohobookings.api.workspaces.create` | `write` | Create Workspace in Zoho Bookings. |
| `workspaces.delete` | `zohobookings.api.workspaces.delete` | `destructive` | Delete Workspace in Zoho Bookings. |
| `workspaces.list` | `zohobookings.api.workspaces.list` | `read` | Fetch Workspaces in Zoho Bookings. |
| `workspaces.update` | `zohobookings.api.workspaces.update` | `destructive` | Update Workspace in Zoho Bookings. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohobookings

## License

Apache-2.0
