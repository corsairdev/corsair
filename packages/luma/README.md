# @corsair-dev/luma

Manage events, guests, ticket types, and calendar subscriptions.

## Install

```bash
pnpm add @corsair-dev/luma
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `admins.add` | `luma.api.admins.add` | `destructive` | Add admins to the calendar. |
| `admins.list` | `luma.api.admins.list` | `read` | List all admins for the calendar. |
| `apiKeys.getSelf` | `luma.api.apiKeys.getSelf` | `read` | Get the API key making the request: what it can access, the calendar this request acts on, and who its requests act as. |
| `blasts.create` | `luma.api.blasts.create` | `destructive` | Email a message to an event's guests now, or at `scheduled_for`. |
| `blasts.delete` | `luma.api.blasts.delete` | `destructive` | Delete Blast in Luma. |
| `blasts.get` | `luma.api.blasts.get` | `read` | Get Blast in Luma. |
| `blasts.list` | `luma.api.blasts.list` | `read` | List the blasts (emails to guests) on an event, newest first. |
| `blasts.update` | `luma.api.blasts.update` | `destructive` | Update Blast in Luma. |
| `calendarCoupons.create` | `luma.api.calendarCoupons.create` | `write` | Create a coupon that can be applied to any event that is managed by the calendar. |
| `calendarCoupons.list` | `luma.api.calendarCoupons.list` | `read` | List all coupons that have been created for a calendar. |
| `calendarCoupons.update` | `luma.api.calendarCoupons.update` | `write` | Update Coupon in Luma. |
| `calendarEvents.add` | `luma.api.calendarEvents.add` | `write` | Add or submit an existing event (on Luma or on an external platform) to the Luma calendar. |
| `calendarEvents.approve` | `luma.api.calendarEvents.approve` | `write` | Approve a pending event submission on your calendar. |
| `calendarEvents.list` | `luma.api.calendarEvents.list` | `read` | Every event and API key on Luma is managed by a [Luma Calendar](https://help.luma.com/p/luma-calendar-overview). |
| `calendarEvents.lookup` | `luma.api.calendarEvents.lookup` | `read` | See if an event already exists on the calendar. |
| `calendarEvents.reject` | `luma.api.calendarEvents.reject` | `destructive` | Reject a pending event submission on your calendar. |
| `calendars.get` | `luma.api.calendars.get` | `read` | Get information about the calendar. |
| `calendars.update` | `luma.api.calendars.update` | `write` | Update a calendar's settings. |
| `contacts.block` | `luma.api.contacts.block` | `destructive` | Block a contact so they can’t follow your calendar or join its events. |
| `contacts.import` | `luma.api.contacts.import` | `write` | Import contacts to your calendar to easily invite them to events and send them newsletters. |
| `contacts.list` | `luma.api.contacts.list` | `read` | List Contacts in Luma. |
| `contacts.remove` | `luma.api.contacts.remove` | `destructive` | Remove a contact from your calendar. |
| `contacts.restore` | `luma.api.contacts.restore` | `write` | Restore a blocked or removed contact, returning them to your active contacts. |
| `contactTags.apply` | `luma.api.contactTags.apply` | `write` | Apply a tag to existing calendar contacts. |
| `contactTags.create` | `luma.api.contactTags.create` | `write` | Create Contact Tag in Luma. |
| `contactTags.delete` | `luma.api.contactTags.delete` | `destructive` | Delete Contact Tag in Luma. |
| `contactTags.list` | `luma.api.contactTags.list` | `read` | List Contact Tags in Luma. |
| `contactTags.unapply` | `luma.api.contactTags.unapply` | `write` | Unapply a tag from calendar contacts. |
| `contactTags.update` | `luma.api.contactTags.update` | `write` | Update Contact Tag in Luma. |
| `coupons.create` | `luma.api.coupons.create` | `write` | Create a coupon that can be applied when a guest is registering for an event. |
| `coupons.list` | `luma.api.coupons.list` | `read` | List all coupons that have been created for an event. |
| `coupons.update` | `luma.api.coupons.update` | `write` | Update Coupon in Luma. |
| `entities.lookup` | `luma.api.entities.lookup` | `read` | Look up an event or calendar by its slug, Luma URL, or permanent public path such as `event/evt-...`, `e/evt-...`, or `calendar/cal-...`. |
| `events.cancel` | `luma.api.events.cancel` | `destructive` | Permanently cancel an event, notify guests, and refund paid guests when requested. |
| `events.create` | `luma.api.events.create` | `write` | Events created with a team calendar or organization API key have no host, so no one hosting the event gets notified about registrations (guests still get their confirmations). |
| `events.get` | `luma.api.events.get` | `read` | Return details about an event. |
| `events.update` | `luma.api.events.update` | `destructive` | Update an event. Changes to the time or location can notify guests. |
| `eventTags.apply` | `luma.api.eventTags.apply` | `write` | Apply a tag to events on the calendar, including external events. |
| `eventTags.create` | `luma.api.eventTags.create` | `write` | Create an event tag on the calendar. |
| `eventTags.delete` | `luma.api.eventTags.delete` | `destructive` | Delete Event Tag in Luma. |
| `eventTags.list` | `luma.api.eventTags.list` | `read` | List Event Tags in Luma. |
| `eventTags.unapply` | `luma.api.eventTags.unapply` | `write` | Unapply a tag from events on the calendar, including external events. |
| `eventTags.update` | `luma.api.eventTags.update` | `write` | Update Event Tag in Luma. |
| `guests.add` | `luma.api.guests.add` | `destructive` | Add guests to the event. |
| `guests.get` | `luma.api.guests.get` | `read` | Get detailed information for an event guest by looking them up by their ID. |
| `guests.list` | `luma.api.guests.list` | `read` | Get list of guests who have registered or been invited to an event. |
| `guests.sendInvites` | `luma.api.guests.sendInvites` | `destructive` | Send guests an invite to an event. |
| `guests.updateStatus` | `luma.api.guests.updateStatus` | `destructive` | Update a guest’s status. |
| `guests.updateTickets` | `luma.api.guests.updateTickets` | `destructive` | Add or remove tickets from an existing guest. |
| `hosts.add` | `luma.api.hosts.add` | `destructive` | Add a host to an event and send a calendar invitation. |
| `hosts.remove` | `luma.api.hosts.remove` | `destructive` | Remove a host from an event. |
| `hosts.update` | `luma.api.hosts.update` | `write` | Update a host's permissions, visibility, or display order on an event. |
| `images.search` | `luma.api.images.search` | `read` | Search Luma’s gallery of stock event cover images by keyword. |
| `membershipMembers.add` | `luma.api.membershipMembers.add` | `destructive` | Add a user to a membership tier and send its welcome email. |
| `membershipMembers.updateStatus` | `luma.api.membershipMembers.updateStatus` | `destructive` | Update a member's membership status. |
| `membershipTiers.list` | `luma.api.membershipTiers.list` | `read` | List the calendar's membership tiers, including hidden ones (see is_hidden). |
| `organizationAdmins.list` | `luma.api.organizationAdmins.list` | `read` | List all admins for the organization. |
| `organizationCalendars.create` | `luma.api.organizationCalendars.create` | `write` | Create a new calendar within the organization. |
| `organizationCalendars.list` | `luma.api.organizationCalendars.list` | `read` | List all calendars belonging to the organization. |
| `organizationEvents.list` | `luma.api.organizationEvents.list` | `read` | List all events across all calendars belonging to the organization. |
| `organizationEvents.transferCalendar` | `luma.api.organizationEvents.transferCalendar` | `destructive` | Transfer an event from its current managing calendar to a different calendar within the organization. |
| `places.search` | `luma.api.places.search` | `read` | Search Google Maps for a place and get up to 5 candidates. |
| `ticketTypes.create` | `luma.api.ticketTypes.create` | `write` | Create a new ticket type for an event. |
| `ticketTypes.delete` | `luma.api.ticketTypes.delete` | `destructive` | Soft delete a ticket type. |
| `ticketTypes.get` | `luma.api.ticketTypes.get` | `read` | Get a single ticket type by ID. |
| `ticketTypes.list` | `luma.api.ticketTypes.list` | `read` | List all ticket types for an event. |
| `ticketTypes.update` | `luma.api.ticketTypes.update` | `write` | Update an existing ticket type configuration. |
| `users.getSelf` | `luma.api.users.getSelf` | `read` | Deprecated for API keys: returns the user who created the key, who isn’t necessarily the one acting. |
| `webhooks.create` | `luma.api.webhooks.create` | `write` | Create a new webhook endpoint to receive event notifications. |
| `webhooks.delete` | `luma.api.webhooks.delete` | `destructive` | Delete a webhook endpoint. |
| `webhooks.get` | `luma.api.webhooks.get` | `read` | Get details about a specific webhook endpoint. |
| `webhooks.list` | `luma.api.webhooks.list` | `read` | List all webhook endpoints for the calendar. |
| `webhooks.update` | `luma.api.webhooks.update` | `write` | Update a webhook endpoint's event types or status (active/paused). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/luma

## License

Apache-2.0
