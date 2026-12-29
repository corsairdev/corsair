# @corsair-dev/youcanbookme

Manage booking pages, appointments, team members, and appointment types.

## Install

```bash
pnpm add @corsair-dev/youcanbookme
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appointmentTypes.create` | `youcanbookme.api.appointmentTypes.create` | `write` | Add an appointment type to a booking page. |
| `appointmentTypes.delete` | `youcanbookme.api.appointmentTypes.delete` | `destructive` | Remove an appointment type from a booking page. |
| `appointmentTypes.update` | `youcanbookme.api.appointmentTypes.update` | `write` | Change an appointment type on a booking page. |
| `bookings.create` | `youcanbookme.api.bookings.create` | `destructive` | Create a booking with the supplied time and answers. |
| `bookings.delete` | `youcanbookme.api.bookings.delete` | `destructive` | Permanently delete a booking by ID. |
| `bookings.get` | `youcanbookme.api.bookings.get` | `read` | Get a booking by ID. |
| `bookings.list` | `youcanbookme.api.bookings.list` | `read` | List account bookings, optionally using the cursor from the Link header. |
| `bookings.query` | `youcanbookme.api.bookings.query` | `read` | Search account bookings by time range, booking page, or status. |
| `bookings.update` | `youcanbookme.api.bookings.update` | `destructive` | Update, cancel, or mark a booking as a no-show. |
| `permissions.create` | `youcanbookme.api.permissions.create` | `destructive` | Create an invitation or grant a booking page editor role. |
| `permissions.createMany` | `youcanbookme.api.permissions.createMany` | `destructive` | Create invitations or grant booking page editor roles in bulk. |
| `permissions.send` | `youcanbookme.api.permissions.send` | `destructive` | Send the invitation email for the given permission. |
| `permissions.sendMany` | `youcanbookme.api.permissions.sendMany` | `destructive` | Send invitation emails for the specified permissions. |
| `profiles.create` | `youcanbookme.api.profiles.create` | `destructive` | Create a booking page with its scheduling, notifications, and display settings. |
| `profiles.get` | `youcanbookme.api.profiles.get` | `read` | Get a booking page and its supported settings. |
| `profiles.list` | `youcanbookme.api.profiles.list` | `read` | List the booking pages available to your account. |
| `profiles.update` | `youcanbookme.api.profiles.update` | `destructive` | Change a booking page and its scheduling or notification settings. |
| `teamMembers.create` | `youcanbookme.api.teamMembers.create` | `write` | Add a team member to a booking page. |
| `teamMembers.delete` | `youcanbookme.api.teamMembers.delete` | `destructive` | Remove a team member from a booking page. |
| `teamMembers.update` | `youcanbookme.api.teamMembers.update` | `write` | Update a team member assigned to a booking page. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/youcanbookme

## License

Apache-2.0
