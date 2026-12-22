# @corsair-dev/evenium

Manage Evenium organizer events, contacts, guests, sessions and accommodation.

## Install

```bash
pnpm add @corsair-dev/evenium
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accommodations.listByCustomId` | `evenium.api.accommodations.listByCustomId` | `read` | List an event guest’s accommodations by CRM custom ID. |
| `accommodations.listForGuest` | `evenium.api.accommodations.listForGuest` | `read` | List the accommodation bookings tied to an event guest. |
| `contacts.create` | `evenium.api.contacts.create` | `write` | Create a contact in the organizer’s address book. |
| `contacts.delete` | `evenium.api.contacts.delete` | `destructive` | Delete the contact from the organizer’s address book. |
| `contacts.get` | `evenium.api.contacts.get` | `read` | Retrieve a contact by its Evenium ID or an ext:-prefixed CRM ID. |
| `contacts.getByCustomId` | `evenium.api.contacts.getByCustomId` | `read` | Retrieve one contact using its CRM custom ID. |
| `contacts.importMany` | `evenium.api.contacts.importMany` | `destructive` | Import contacts or update existing rows using the supplied external IDs. |
| `contacts.list` | `evenium.api.contacts.list` | `read` | List contacts. Page with firstResult and maxResults and use since for incremental synchronization. |
| `contacts.listEvents` | `evenium.api.contacts.listEvents` | `read` | List events related to the contact, optionally within a date range. |
| `contacts.listEventsByCustomId` | `evenium.api.contacts.listEventsByCustomId` | `read` | List events linked to a contact’s CRM custom ID. |
| `contacts.update` | `evenium.api.contacts.update` | `destructive` | Change a contact’s details and supplied custom fields. |
| `events.create` | `evenium.api.events.create` | `destructive` | Create an event with its dates, venue, cloning selections and optional paid modules. |
| `events.get` | `evenium.api.events.get` | `read` | Retrieve the title, date range, state and custom fields of one event. |
| `events.list` | `evenium.api.events.list` | `read` | List organizer events, with date, title and state filters and offset pagination. |
| `guests.create` | `evenium.api.guests.create` | `destructive` | Invite an existing contact or add a new guest to the event. |
| `guests.get` | `evenium.api.guests.get` | `read` | Read a registered guest using the event ID and contact ID. |
| `guests.getByCode` | `evenium.api.guests.getByCode` | `read` | Read a guest’s registration using the event’s guest code. |
| `guests.getPostStatus` | `evenium.api.guests.getPostStatus` | `read` | Read whether the guest was present or a no-show. |
| `guests.getStatus` | `evenium.api.guests.getStatus` | `read` | Read the guest’s current event registration status. |
| `guests.importMany` | `evenium.api.guests.importMany` | `destructive` | Import guest records. MERGE updates matches and CREATE_ONLY keeps them unchanged. |
| `guests.list` | `evenium.api.guests.list` | `read` | List guests and filter by registration state, date of update or contact fields. |
| `guests.update` | `evenium.api.guests.update` | `destructive` | Update a guest’s profile, category or registration state. |
| `guests.updatePhoto` | `evenium.api.guests.updatePhoto` | `destructive` | Upload a guest portrait as an image data URI. Supports JPEG, PNG and GIF. |
| `guests.updatePostStatus` | `evenium.api.guests.updatePostStatus` | `destructive` | Record a guest’s attendance state and optional update timestamp. |
| `guests.updateStatus` | `evenium.api.guests.updateStatus` | `destructive` | Change registration status, which can cancel or confirm the guest. |
| `hotels.list` | `evenium.api.hotels.list` | `read` | List event hotels. Request location or room details through the fields filter. |
| `sessionRegistrations.list` | `evenium.api.sessionRegistrations.list` | `read` | List registrations for an event session. SYNCHRONIZE also includes deleted registrations. |
| `sessions.get` | `evenium.api.sessions.get` | `read` | Retrieve a specific event session, its date range, and venue information. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/evenium

## License

Apache-2.0
