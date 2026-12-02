# @corsair-dev/scheduleonce

ScheduleOnce is OnceHub's meeting scheduling product; this plugin lists and fetches bookings, booking calendars, booking pages, event types, master pages, users, teams and contacts, books time slots, cancels and reschedules meetings, manages users and availability, and registers signed webhooks through the OnceHub REST API.

## Install

```bash
pnpm add @corsair-dev/scheduleonce
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bookingCalendars.book` | `scheduleonce.api.bookingCalendars.book` | `destructive` | Book an open time slot on a booking calendar for a guest, which emails the guest and host; OnceHub answers with only the new booking ID |
| `bookingCalendars.get` | `scheduleonce.api.bookingCalendars.get` | `read` | Fetch one booking calendar by ID |
| `bookingCalendars.list` | `scheduleonce.api.bookingCalendars.list` | `read` | List booking calendars with their hosts, URLs and durations, optionally filtered by host |
| `bookingCalendars.oneTimeLink` | `scheduleonce.api.bookingCalendars.oneTimeLink` | `write` | Create a single-use booking link for a booking calendar; the URL is a credential, so store it carefully |
| `bookingCalendars.timeSlots` | `scheduleonce.api.bookingCalendars.timeSlots` | `read` | List the open time slots of a booking calendar between a start and end instant |
| `bookingPages.get` | `scheduleonce.api.bookingPages.get` | `read` | Fetch one booking page by ID |
| `bookingPages.list` | `scheduleonce.api.bookingPages.list` | `read` | List booking pages, optionally filtered by master page, event type or owner, plus paging |
| `bookings.cancel` | `scheduleonce.api.bookings.cancel` | `destructive` | Cancel a booking, optionally emailing the guest; OnceHub has no undo, so the meeting must be rebooked |
| `bookings.get` | `scheduleonce.api.bookings.get` | `read` | Fetch one booking by ID, optionally expanding related objects such as its event type |
| `bookings.list` | `scheduleonce.api.bookings.list` | `read` | List bookings with filters for status, owner, contact, pages and time windows, plus paging |
| `bookings.noShow` | `scheduleonce.api.bookings.noShow` | `destructive` | Mark a booking as a no-show; the flag cannot be cleared through the API |
| `bookings.reassign` | `scheduleonce.api.bookings.reassign` | `destructive` | Move a booking to another host; OnceHub replaces the calendar event and notifies the guest and both hosts |
| `bookings.requestReschedule` | `scheduleonce.api.bookings.requestReschedule` | `destructive` | Cancel a booking and email the guest a link to pick a new time, with an optional reason they will see |
| `contacts.create` | `scheduleonce.api.contacts.create` | `write` | Create a contact with profile fields, an owner, a status and custom fields |
| `contacts.delete` | `scheduleonce.api.contacts.delete` | `destructive` | Remove a contact; OnceHub redacts the record and reports deleted: true |
| `contacts.get` | `scheduleonce.api.contacts.get` | `read` | Fetch one contact by ID |
| `contacts.list` | `scheduleonce.api.contacts.list` | `read` | List contacts with filters for email and time windows, plus paging |
| `contacts.update` | `scheduleonce.api.contacts.update` | `write` | Change contact fields, owner, status or custom fields; email and mobile phone cannot change |
| `eventTypes.get` | `scheduleonce.api.eventTypes.get` | `read` | Fetch one event type by ID |
| `eventTypes.list` | `scheduleonce.api.eventTypes.list` | `read` | List the event types the account offers, with paging |
| `masterPages.get` | `scheduleonce.api.masterPages.get` | `read` | Fetch one master page by ID |
| `masterPages.list` | `scheduleonce.api.masterPages.list` | `read` | List the master pages the account offers, with paging |
| `masterPages.oneTimeLink` | `scheduleonce.api.masterPages.oneTimeLink` | `write` | Create a single-use booking link for a master page; the URL is a credential, so store it carefully |
| `smsNotifications.list` | `scheduleonce.api.smsNotifications.list` | `read` | List SMS notifications the account sent, filtered by recipient or time, with paging |
| `teams.get` | `scheduleonce.api.teams.get` | `read` | Fetch one ScheduleOnce team by ID |
| `teams.list` | `scheduleonce.api.teams.list` | `read` | List teams, optionally filtered by the teams that include one user |
| `test.validateKey` | `scheduleonce.api.test.validateKey` | `read` | Validate the API key; the response message names the account the key belongs to |
| `users.create` | `scheduleonce.api.users.create` | `destructive` | Invite a user to the account by email, with a role and optional teams; the invite is emailed and the user may take a paid seat |
| `users.delete` | `scheduleonce.api.users.delete` | `destructive` | Remove a user from the account; OnceHub redacts the record and reports deleted: true |
| `users.get` | `scheduleonce.api.users.get` | `read` | Fetch one ScheduleOnce user by ID |
| `users.getAvailability` | `scheduleonce.api.users.getAvailability` | `read` | Read the weekly scheduling availability and date overrides of one user |
| `users.list` | `scheduleonce.api.users.list` | `read` | List account users, optionally filtered by email, with paging |
| `users.update` | `scheduleonce.api.users.update` | `write` | Update the name, role or team memberships of one user |
| `users.updateAvailability` | `scheduleonce.api.users.updateAvailability` | `write` | Overwrite the weekly availability or date overrides of one user with the given time slots |
| `webhooks.create` | `scheduleonce.api.webhooks.create` | `write` | Register a webhook URL that receives OnceHub event POSTs; the response carries the signing secret |
| `webhooks.delete` | `scheduleonce.api.webhooks.delete` | `destructive` | Remove a registered webhook so it stops receiving OnceHub event POSTs |
| `webhooks.get` | `scheduleonce.api.webhooks.get` | `read` | Fetch one registered webhook by ID |
| `webhooks.list` | `scheduleonce.api.webhooks.list` | `read` | List the registered webhooks, with paging |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 13 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/scheduleonce

## License

Apache-2.0
