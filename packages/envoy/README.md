# @corsair-dev/envoy

Manage workplace visitors, employees, deliveries, desks, and reservations.

## Install

```bash
pnpm add @corsair-dev/envoy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `blocklists.create` | `envoy.api.blocklists.create` | `destructive` | Create a Blocklist entry. |
| `blocklists.delete` | `envoy.api.blocklists.delete` | `destructive` | Delete a Blocklist entry. |
| `blocklists.get` | `envoy.api.blocklists.get` | `read` | Fetch a single Blocklist entry. |
| `blocklists.list` | `envoy.api.blocklists.list` | `read` | Fetch a list of Blocklist entries. |
| `blocklists.update` | `envoy.api.blocklists.update` | `destructive` | Update a Blocklist entry. |
| `companies.list` | `envoy.api.companies.list` | `read` | Get a company. |
| `deliveries.create` | `envoy.api.deliveries.create` | `write` | Create a Delivery. |
| `deliveries.delete` | `envoy.api.deliveries.delete` | `destructive` | Delete a Delivery. |
| `deliveries.get` | `envoy.api.deliveries.get` | `read` | Fetch a Delivery. |
| `deliveries.list` | `envoy.api.deliveries.list` | `read` | Fetch a list of Deliveries. |
| `desks.create` | `envoy.api.desks.create` | `write` | Create a Desk. |
| `desks.delete` | `envoy.api.desks.delete` | `destructive` | Delete a Desk. |
| `desks.get` | `envoy.api.desks.get` | `read` | Get a desk. |
| `desks.list` | `envoy.api.desks.list` | `read` | Get desks. |
| `desks.update` | `envoy.api.desks.update` | `write` | Update a Desk. |
| `employees.get` | `envoy.api.employees.get` | `read` | Look up an Employee by ID. |
| `employees.list` | `envoy.api.employees.list` | `read` | Fetch a list of Employees. |
| `entries.create` | `envoy.api.entries.create` | `destructive` | Create an Entry. |
| `entries.get` | `envoy.api.entries.get` | `read` | Get an Entry by ID. |
| `entries.list` | `envoy.api.entries.list` | `read` | Fetch a list of Entries. |
| `entries.update` | `envoy.api.entries.update` | `destructive` | Update an Entry. |
| `flows.get` | `envoy.api.flows.get` | `read` | Look up a Flow by ID. |
| `flows.list` | `envoy.api.flows.list` | `read` | Fetch a list of Flows. |
| `invites.checkIn` | `envoy.api.invites.checkIn` | `destructive` | Check in an invite. |
| `invites.create` | `envoy.api.invites.create` | `destructive` | Create an Invite. |
| `invites.delete` | `envoy.api.invites.delete` | `destructive` | Delete an Invite. |
| `invites.get` | `envoy.api.invites.get` | `read` | Get an Invite by ID. |
| `invites.list` | `envoy.api.invites.list` | `read` | Fetch a list of Invites. |
| `invites.update` | `envoy.api.invites.update` | `destructive` | Update an Invite. |
| `locations.get` | `envoy.api.locations.get` | `read` | Get a location. |
| `locations.list` | `envoy.api.locations.list` | `read` | Get locations. |
| `recurringInvites.create` | `envoy.api.recurringInvites.create` | `destructive` | Create a RecurringInvite. |
| `recurringInvites.get` | `envoy.api.recurringInvites.get` | `read` | Look up a RecurringInvite. |
| `recurringInvites.update` | `envoy.api.recurringInvites.update` | `destructive` | Update a RecurringInvite. |
| `reservations.cancel` | `envoy.api.reservations.cancel` | `destructive` | Reservation Cancel. |
| `reservations.checkIn` | `envoy.api.reservations.checkIn` | `destructive` | Reservation Check-in. |
| `reservations.checkOut` | `envoy.api.reservations.checkOut` | `destructive` | Reservation Checkout. |
| `reservations.create` | `envoy.api.reservations.create` | `destructive` | Create a reservation. |
| `reservations.get` | `envoy.api.reservations.get` | `read` | Get a reservation. |
| `reservations.list` | `envoy.api.reservations.list` | `read` | Get reservations. |
| `spaces.get` | `envoy.api.spaces.get` | `read` | Get a space. |
| `spaces.list` | `envoy.api.spaces.list` | `read` | Get spaces. |
| `workSchedules.checkIn` | `envoy.api.workSchedules.checkIn` | `write` | Check in a WorkSchedule. |
| `workSchedules.checkOut` | `envoy.api.workSchedules.checkOut` | `write` | Check out a WorkSchedule. |
| `workSchedules.create` | `envoy.api.workSchedules.create` | `write` | Create WorkSchedules. |
| `workSchedules.delete` | `envoy.api.workSchedules.delete` | `destructive` | Delete a WorkSchedule. |
| `workSchedules.get` | `envoy.api.workSchedules.get` | `read` | Get a WorkSchedule. |
| `workSchedules.list` | `envoy.api.workSchedules.list` | `read` | Get WorkSchedules. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 20 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/envoy

## License

Apache-2.0
