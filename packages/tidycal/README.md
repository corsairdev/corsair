# @corsair-dev/tidycal

Manage TidyCal bookings and booking types and receive signed booking events.

## Install

```bash
pnpm add @corsair-dev/tidycal
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bookings.addGuest` | `tidycal.api.bookings.addGuest` | `destructive` | Add a guest to an existing booking. |
| `bookings.approve` | `tidycal.api.bookings.approve` | `destructive` | Approve a pending booking and email the booker. |
| `bookings.cancel` | `tidycal.api.bookings.cancel` | `destructive` | Cancel a booking and optionally notify the host and booker. |
| `bookings.create` | `tidycal.api.bookings.create` | `destructive` | Book a single available time slot and notify participants. |
| `bookings.delete` | `tidycal.api.bookings.delete` | `destructive` | Archive an eligible booking. |
| `bookings.get` | `tidycal.api.bookings.get` | `read` | Read the current time and cancellation status of a booking. |
| `bookings.list` | `tidycal.api.bookings.list` | `read` | List bookings in a date range and optionally include team calendars. |
| `bookings.reschedule` | `tidycal.api.bookings.reschedule` | `destructive` | Move a booking to an available UTC time. |
| `bookings.reschedules` | `tidycal.api.bookings.reschedules` | `read` | List previous start times for moved bookings. |
| `bookingTypes.create` | `tidycal.api.bookingTypes.create` | `write` | Create a personal booking type. |
| `bookingTypes.delete` | `tidycal.api.bookingTypes.delete` | `destructive` | Delete a personal booking type. |
| `bookingTypes.get` | `tidycal.api.bookingTypes.get` | `read` | Read a booking type by ID. |
| `bookingTypes.list` | `tidycal.api.bookingTypes.list` | `read` | List personal booking types and durations. |
| `bookingTypes.timeslots` | `tidycal.api.bookingTypes.timeslots` | `read` | Find free slots in a UTC window of up to 90 days. |
| `bookingTypes.update` | `tidycal.api.bookingTypes.update` | `write` | Change selected settings on a booking type. |
| `schedules.get` | `tidycal.api.schedules.get` | `read` | Check the windows and default status of a schedule. |
| `schedules.list` | `tidycal.api.schedules.list` | `read` | List availability schedules and their time windows. |
| `teams.bookings` | `tidycal.api.teams.bookings` | `read` | Filter team bookings by day, host or cancellation status. |
| `teams.bookingType` | `tidycal.api.teams.bookingType` | `read` | Read the selected team booking type. |
| `teams.bookingTypes` | `tidycal.api.teams.bookingTypes` | `read` | List booking types on a team calendar. |
| `teams.get` | `tidycal.api.teams.get` | `read` | Read one team by ID. |
| `teams.list` | `tidycal.api.teams.list` | `read` | List teams visible to the connected account. |
| `teams.users` | `tidycal.api.teams.users` | `read` | Find team member IDs for the booking host filter. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tidycal

## License

Apache-2.0
