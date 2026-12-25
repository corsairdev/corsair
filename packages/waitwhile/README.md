# @corsair-dev/waitwhile

Run waitlists and bookings on Waitwhile: visits, free booking slots, customers, locations, services, staff and other resources, messages and their texts, users, analytics and webhooks.

## Install

```bash
pnpm add @corsair-dev/waitwhile
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.getVisits` | `waitwhile.api.analytics.getVisits` | `read` | Get the numbers of a period: visits, waiting times, serving times and no-shows. |
| `analytics.getVisitsByDate` | `waitwhile.api.analytics.getVisitsByDate` | `read` | Get the numbers of a period, day by day. |
| `apiKeys.create` | `waitwhile.api.apiKeys.create` | `destructive` | Create an API key for a user. The key is shown only in this reply, and can do what that user can do. |
| `apiKeys.delete` | `waitwhile.api.apiKeys.delete` | `destructive` | Delete an API key. What uses it stops working. |
| `apiKeys.get` | `waitwhile.api.apiKeys.get` | `read` | Get one API key, without the key itself. |
| `apiKeys.list` | `waitwhile.api.apiKeys.list` | `read` | List the API keys of the account, without the keys themselves. |
| `audits.list` | `waitwhile.api.audits.list` | `read` | List who changed what in the account. Values of keys and tokens are hidden, and links show only their server. |
| `customerNotes.create` | `waitwhile.api.customerNotes.create` | `write` | Add a note to a customer. |
| `customerNotes.delete` | `waitwhile.api.customerNotes.delete` | `destructive` | Delete a note on a customer. |
| `customerNotes.get` | `waitwhile.api.customerNotes.get` | `read` | Get one note on a customer. |
| `customerNotes.list` | `waitwhile.api.customerNotes.list` | `read` | List the notes on a customer. |
| `customerNotes.update` | `waitwhile.api.customerNotes.update` | `write` | Change a note on a customer. |
| `customers.create` | `waitwhile.api.customers.create` | `write` | Create a customer. |
| `customers.delete` | `waitwhile.api.customers.delete` | `destructive` | Delete a customer with their contact details. |
| `customers.export` | `waitwhile.api.customers.export` | `read` | Get customers as one text, CSV unless format says JSON. |
| `customers.get` | `waitwhile.api.customers.get` | `read` | Get one customer. |
| `customers.list` | `waitwhile.api.customers.list` | `read` | List customers. |
| `customers.search` | `waitwhile.api.customers.search` | `read` | Search customers by the start of a name, phone number, email address or id. |
| `customers.update` | `waitwhile.api.customers.update` | `write` | Change a customer. Only what you send is meant to change, but Waitwhile does not say so: check the reply. tags is the whole list: use addTags to add one. |
| `dataFields.create` | `waitwhile.api.dataFields.create` | `destructive` | Create a data field. Guests see it at once when it is public. |
| `dataFields.delete` | `waitwhile.api.dataFields.delete` | `destructive` | Delete a data field. It is gone at all locations. |
| `dataFields.duplicate` | `waitwhile.api.dataFields.duplicate` | `destructive` | Copy a data field with its settings. Guests see it at once when it is public. |
| `dataFields.get` | `waitwhile.api.dataFields.get` | `read` | Get one data field. |
| `dataFields.list` | `waitwhile.api.dataFields.list` | `read` | List data fields, the questions guests answer. |
| `dataFields.listTree` | `waitwhile.api.dataFields.listTree` | `read` | List data fields by category. |
| `dataFields.update` | `waitwhile.api.dataFields.update` | `destructive` | Change a data field. Guests see it at once when it is public. locationIds is the whole list: use addLocationIds to add one. |
| `invites.create` | `waitwhile.api.invites.create` | `destructive` | Invite someone to the account with roles and locations. sendInvitationEmail decides whether Waitwhile emails them. |
| `invites.delete` | `waitwhile.api.invites.delete` | `destructive` | Withdraw an invite. |
| `invites.get` | `waitwhile.api.invites.get` | `read` | Get one user invite. |
| `invites.list` | `waitwhile.api.invites.list` | `read` | List user invites. |
| `invites.resend` | `waitwhile.api.invites.resend` | `destructive` | Email an invite again. |
| `locations.create` | `waitwhile.api.locations.create` | `destructive` | Create a location, or copy one with copyLocationId. The plan can charge for each location. Guests can find a public one at once. |
| `locations.delete` | `waitwhile.api.locations.delete` | `destructive` | Delete a location with its waitlist. With the deleteOrphaned values, services, staff and fields that no other location has go too. |
| `locations.get` | `waitwhile.api.locations.get` | `read` | Get one location by its id or short name. |
| `locations.list` | `waitwhile.api.locations.list` | `read` | List locations with their settings. |
| `locations.resetData` | `waitwhile.api.locations.resetData` | `destructive` | Delete the visits, customers or analytics of a location, or put its settings back. Each value that is true deletes that part for good. |
| `locations.setOpen` | `waitwhile.api.locations.setOpen` | `destructive` | Open or close a location whatever its hours say. Guests see it at once. With both false the hours count again. |
| `locations.update` | `waitwhile.api.locations.update` | `destructive` | Change the settings of a location, such as hours, limits and texts. Guests see it at once. It can also open waitlist and booking to everyone, list the location in search engines, switch off the captcha, complete or expire visits by a rule, and answer text messages by itself. Opening hours and other nested settings are best sent whole: Waitwhile does not say whether parts of them are kept. |
| `locationStatus.get` | `waitwhile.api.locationStatus.get` | `read` | Get how busy a location is now: whether it is open, how many wait and how long. |
| `locationStatus.list` | `waitwhile.api.locationStatus.list` | `read` | List how busy the locations are now. |
| `locationStatus.refresh` | `waitwhile.api.locationStatus.refresh` | `write` | Work out the status of a location again. Waitwhile does it every 5 minutes by itself. |
| `locationStatus.refreshCounters` | `waitwhile.api.locationStatus.refreshCounters` | `write` | Count the visits of a location again. Waitwhile does it by itself when visits change. |
| `messages.get` | `waitwhile.api.messages.get` | `read` | Get one message. Links show only their server, and ids of guest pages are left out. |
| `messages.list` | `waitwhile.api.messages.list` | `read` | List messages to and from guests. Links show only their server, and ids of guest pages are left out. |
| `messages.setRead` | `waitwhile.api.messages.setRead` | `write` | Mark a message as read or unread. Nothing is sent. |
| `messageSettings.delete` | `waitwhile.api.messageSettings.delete` | `destructive` | Delete the settings of one type of message at a location. |
| `messageSettings.get` | `waitwhile.api.messageSettings.get` | `read` | Get when a location sends one type of message. |
| `messageSettings.list` | `waitwhile.api.messageSettings.list` | `read` | List when a location messages guests, and by which channel. |
| `messageSettings.set` | `waitwhile.api.messageSettings.set` | `destructive` | Set when and how a location sends one type of message. Guests get it from now on. |
| `messageTexts.delete` | `waitwhile.api.messageTexts.delete` | `destructive` | Delete the text of one type of message at a location. |
| `messageTexts.deleteTranslation` | `waitwhile.api.messageTexts.deleteTranslation` | `destructive` | Delete the text of one type of message in a language. |
| `messageTexts.get` | `waitwhile.api.messageTexts.get` | `read` | Get the text of one type of message. |
| `messageTexts.getTranslation` | `waitwhile.api.messageTexts.getTranslation` | `read` | Get the text of one type of message in a language. |
| `messageTexts.list` | `waitwhile.api.messageTexts.list` | `read` | List the message texts of a location. |
| `messageTexts.set` | `waitwhile.api.messageTexts.set` | `destructive` | Set the text of one type of message. Guests get it from now on. |
| `messageTexts.setTranslation` | `waitwhile.api.messageTexts.setTranslation` | `destructive` | Set the text of one type of message in a language. Guests get it from now on. |
| `resources.create` | `waitwhile.api.resources.create` | `destructive` | Create a resource. Guests see it at once when it is public. |
| `resources.delete` | `waitwhile.api.resources.delete` | `destructive` | Delete a resource. It is gone at all locations. |
| `resources.duplicate` | `waitwhile.api.resources.duplicate` | `destructive` | Copy a resource with its settings. Guests see it at once when it is public. |
| `resources.get` | `waitwhile.api.resources.get` | `read` | Get one resource. |
| `resources.list` | `waitwhile.api.resources.list` | `read` | List resources, such as staff, rooms and tables. |
| `resources.listAvailability` | `waitwhile.api.resources.listAvailability` | `read` | List when resources are free at a location on a day. |
| `resources.listTree` | `waitwhile.api.resources.listTree` | `read` | List resources by category. |
| `resources.setAway` | `waitwhile.api.resources.setAway` | `destructive` | Mark a staff member or other resource as away or back. Guests cannot choose it while it is away. |
| `resources.update` | `waitwhile.api.resources.update` | `destructive` | Change a resource. Guests see it at once when it is public. locationIds is the whole list: use addLocationIds to add one. |
| `services.create` | `waitwhile.api.services.create` | `destructive` | Create a service. Guests see it at once when it is public. |
| `services.delete` | `waitwhile.api.services.delete` | `destructive` | Delete a service. It is gone at all locations. |
| `services.duplicate` | `waitwhile.api.services.duplicate` | `destructive` | Copy a service with its settings. Guests see it at once when it is public. |
| `services.get` | `waitwhile.api.services.get` | `read` | Get one service. |
| `services.list` | `waitwhile.api.services.list` | `read` | List services. |
| `services.listTree` | `waitwhile.api.services.listTree` | `read` | List services by category. |
| `services.update` | `waitwhile.api.services.update` | `destructive` | Change a service. Guests see it at once when it is public. locationIds is the whole list: use addLocationIds to add one. |
| `sessions.list` | `waitwhile.api.sessions.list` | `read` | List the sessions, such as classes, of a location in a period. |
| `sessions.listAvailability` | `waitwhile.api.sessions.listAvailability` | `read` | List how many places the sessions of a location have left. |
| `users.create` | `waitwhile.api.users.create` | `destructive` | Create a user with access to locations. The plan can charge for each user. |
| `users.delete` | `waitwhile.api.users.delete` | `destructive` | Delete a user. |
| `users.get` | `waitwhile.api.users.get` | `read` | Get one user. |
| `users.list` | `waitwhile.api.users.list` | `read` | List users. |
| `users.search` | `waitwhile.api.users.search` | `read` | Search users by the start of an email address. |
| `users.update` | `waitwhile.api.users.update` | `destructive` | Change a user, their roles or their locations. It changes what they can see and do. roles and locationIds are whole lists. |
| `visits.annotate` | `waitwhile.api.visits.annotate` | `write` | Change the notes, answers or metadata of a visit. It asks Waitwhile to send nothing. |
| `visits.cancel` | `waitwhile.api.visits.cancel` | `destructive` | Cancel a visit. It becomes COMPLETE with the tag CANCELLED. Waitwhile messages the guest unless suppressMessages is true, and message sends a text of your own. |
| `visits.cancelMany` | `waitwhile.api.visits.cancelMany` | `destructive` | Cancel several visits. They become COMPLETE with the tag CANCELLED. Waitwhile messages the guests unless suppressMessages is true. |
| `visits.copy` | `waitwhile.api.visits.copy` | `destructive` | Copy visits to another location, for guests who move on. completeOriginalVisit decides whether they are completed where they are: with false the guest stands in both lines. Waitwhile messages the guests unless suppressMessages is true. |
| `visits.create` | `waitwhile.api.visits.create` | `destructive` | Put a guest on a waitlist with state WAITING, or book a visit with state BOOKED and a date. Waitwhile messages the guest unless suppressMessages is true. A second call makes a second visit. |
| `visits.delete` | `waitwhile.api.visits.delete` | `destructive` | Delete a visit. To take a guest off the list use visits.cancel. |
| `visits.deleteMany` | `waitwhile.api.visits.deleteMany` | `destructive` | Delete several visits. To take guests off the list use visits.cancelMany. |
| `visits.expirePending` | `waitwhile.api.visits.expirePending` | `destructive` | Let requests that wait for approval expire. Waitwhile does not say whether the guests get a message. |
| `visits.export` | `waitwhile.api.visits.export` | `read` | Get visits as one text, CSV unless format says JSON. Columns with the id of a guest page or a phone token are left out. |
| `visits.get` | `waitwhile.api.visits.get` | `read` | Get one visit. The id of its guest page is left out: visits.getPublicId gives it. |
| `visits.getPublicId` | `waitwhile.api.visits.getPublicId` | `destructive` | Get a visit with publicId, the id of the page where the guest follows the visit. Whoever has it can open that page, so give it only to the guest. |
| `visits.list` | `waitwhile.api.visits.list` | `read` | List visits, or filter them by location, state, tag, customer, service, staff or date. |
| `visits.listFirstFreeDates` | `waitwhile.api.visits.listFirstFreeDates` | `read` | List the first days that can be booked at a location. |
| `visits.listFirstFreeSlots` | `waitwhile.api.visits.listFirstFreeSlots` | `read` | List the first slots that can be booked at a location. |
| `visits.listFreeSlots` | `waitwhile.api.visits.listFreeSlots` | `read` | List the booking slots of a location in a period, with how much room each has. |
| `visits.search` | `waitwhile.api.visits.search` | `read` | Search visits by the start of a name, phone number, email address or customer id. |
| `visits.update` | `waitwhile.api.visits.update` | `destructive` | Change a visit: its state, date, staff, services, position, contact details or tags. Waitwhile messages the guest about it unless suppressMessages is true. tags, serviceIds and resourceIds are whole lists: use addTags and its likes to add one. |
| `webhooks.create` | `waitwhile.api.webhooks.create` | `destructive` | Send events to an address. They hold the names and contact details of guests. |
| `webhooks.delete` | `waitwhile.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets no more events. |
| `webhooks.get` | `waitwhile.api.webhooks.get` | `read` | Get one webhook. Of its address only the server is shown, and secrets are left out. |
| `webhooks.list` | `waitwhile.api.webhooks.list` | `read` | List webhooks. Of their addresses only the server is shown, and secrets are left out. |
| `webhooks.update` | `waitwhile.api.webhooks.update` | `destructive` | Change a webhook, or switch it off. eventTypes is the whole list. |

## Auth

In Waitwhile, open the settings page for integrations and copy or create an API key. The plan has to include API and webhooks. The key can do what the user it belongs to can do.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/waitwhile

## License

Apache-2.0
