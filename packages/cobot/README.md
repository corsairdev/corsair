# @corsair-dev/cobot

Run a coworking space in Cobot: bookings, members, events, visitors, charges and invoices.

## Install

```bash
pnpm add @corsair-dev/cobot
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `cobot.api.account.get` | `read` | Read the user this connection acts as. adminOf holds the spaces they run: use one as space_id. |
| `allocations.get` | `cobot.api.allocations.get` | `read` | Read one long-term allocation of a resource to a member or team. |
| `allocations.list` | `cobot.api.allocations.list` | `read` | List the long-term allocations of resources to members and teams of a space, for a period. |
| `articles.get` | `cobot.api.articles.get` | `read` | Read one help desk article. |
| `articles.list` | `cobot.api.articles.list` | `read` | List the help desk articles of a space. |
| `bookings.create` | `cobot.api.bookings.create` | `destructive` | Book a resource as an admin, for a member or for the space itself. Cobot checks the price and can use booking credits or charge the member. People in attendees get an email, unless the space has turned that off. |
| `bookings.createAsMember` | `cobot.api.bookings.createAsMember` | `destructive` | Book a resource as the member you are signed in as. Cobot checks the price and can use booking credits or charge the member. People in attendees get an email, unless the space has turned that off. |
| `bookings.delete` | `cobot.api.bookings.delete` | `destructive` | Delete one booking. Cobot emails its attendees, unless the space has turned that off. A member can only delete their own bookings that are still to come. |
| `bookings.deleteSeries` | `cobot.api.bookings.deleteSeries` | `destructive` | Delete a booking and all that follow it in the series. Cobot emails their attendees, unless the space has turned that off. |
| `bookings.get` | `cobot.api.bookings.get` | `read` | Read one booking. |
| `bookings.list` | `cobot.api.bookings.list` | `read` | List the bookings of a space in a period. |
| `bookings.listForMember` | `cobot.api.bookings.listForMember` | `read` | List the bookings of a member in a period. |
| `bookings.listSeries` | `cobot.api.bookings.listSeries` | `read` | List the bookings of a repeating series. recurring_id is on each booking of it. |
| `bookings.preview` | `cobot.api.bookings.preview` | `read` | Work out the price of a booking, and whether the resource is free. Nothing is booked. For a change to a booking, send its booking_id, or the credits it shows are wrong. |
| `bookings.previewSeriesChange` | `cobot.api.bookings.previewSeriesChange` | `read` | Work out what changing a booking and all that follow it in the series would do to times, prices and conflicts. Nothing is saved. |
| `bookings.update` | `cobot.api.bookings.update` | `destructive` | Change the time, resource, price or attendees of a booking. Cobot checks the price and can use booking credits or charge the member. People in attendees get an email, unless the space has turned that off. |
| `bookings.updateSeries` | `cobot.api.bookings.updateSeries` | `destructive` | Change a booking and all that follow it in the series. What you send goes to every one of them. Cobot emails the attendees when the time changes, unless the space has turned that off. It runs in the background, and skips a booking that is in the way of another one. A new recurrence cancels this booking and all that follow and makes new ones, so skipped ones are lost. Look at bookings.previewSeriesChange first. |
| `bookings.updateText` | `cobot.api.bookings.updateText` | `destructive` | Change the title, link or comments of a booking. Cobot then removes the message to attendees that is saved with the booking: bookings.get shows it. |
| `calendarBlockers.get` | `cobot.api.calendarBlockers.get` | `read` | Read one time a space is closed for bookings. |
| `calendarBlockers.list` | `cobot.api.calendarBlockers.list` | `read` | List the times a space is closed for bookings. |
| `charges.create` | `cobot.api.charges.create` | `destructive` | Charge a member or a team, such as for coffee. Cobot puts it on an invoice for them. The price is before tax, and a negative one is a credit. |
| `checkIns.checkOut` | `cobot.api.checkIns.checkOut` | `write` | Check a member out of a space. |
| `checkIns.create` | `cobot.api.checkIns.create` | `destructive` | Check a member in at a space with their check-in token. It can use up one of their time passes. |
| `checkIns.getCurrent` | `cobot.api.checkIns.getCurrent` | `read` | Read the current check-in that belongs to a check-in token. |
| `contacts.get` | `cobot.api.contacts.get` | `read` | Read one contact. |
| `contacts.list` | `cobot.api.contacts.list` | `read` | List the contacts of a space. |
| `contacts.search` | `cobot.api.contacts.search` | `read` | Search the contacts of a space. |
| `discountCodes.find` | `cobot.api.discountCodes.find` | `read` | Look up a discount code for a visitor resource or a drop-in pass. |
| `dropInPasses.cancel` | `cobot.api.dropInPasses.cancel` | `destructive` | Cancel a drop-in pass. Cobot emails the visitor, unless the space has turned that off. |
| `dropInPasses.get` | `cobot.api.dropInPasses.get` | `read` | Read one drop-in pass. |
| `dropInPasses.list` | `cobot.api.dropInPasses.list` | `read` | List the drop-in passes that are valid in a period. |
| `dropInPassTemplates.get` | `cobot.api.dropInPassTemplates.get` | `read` | Read one kind of drop-in pass that visitors can buy. |
| `dropInPassTemplates.getAvailability` | `cobot.api.dropInPassTemplates.getAvailability` | `read` | Read on which days a drop-in pass can still be bought. |
| `eventAttendances.create` | `cobot.api.eventAttendances.create` | `destructive` | Sign up for an event as the member you are signed in as. If it has a price, the member is charged. Cobot always emails a confirmation. |
| `eventAttendances.delete` | `cobot.api.eventAttendances.delete` | `destructive` | Take back a sign-up for an event. A paid ticket is refunded if the rules of the space allow it. |
| `eventAttendances.get` | `cobot.api.eventAttendances.get` | `read` | Read one sign-up for an event. |
| `eventAttendances.list` | `cobot.api.eventAttendances.list` | `read` | List who signed up for an event. |
| `eventMessages.create` | `cobot.api.eventMessages.create` | `destructive` | Add an email to an event. Cobot sends it by itself on its trigger, such as when someone signs up. |
| `eventMessages.delete` | `cobot.api.eventMessages.delete` | `destructive` | Delete an email of an event. |
| `eventMessages.get` | `cobot.api.eventMessages.get` | `read` | Read one email that goes with an event. |
| `eventMessages.list` | `cobot.api.eventMessages.list` | `read` | List the emails that go with an event. |
| `eventMessages.update` | `cobot.api.eventMessages.update` | `destructive` | Change an email of an event, or when Cobot sends it. |
| `events.create` | `cobot.api.events.create` | `destructive` | Create an event as a draft. Members see it after events.publish, but the resources you name are booked for it at once. |
| `events.delete` | `cobot.api.events.delete` | `destructive` | Delete an event. Cobot tells everyone who signed up, and refunds their tickets. |
| `events.get` | `cobot.api.events.get` | `read` | Read one event. |
| `events.list` | `cobot.api.events.list` | `read` | List the events of a space in a period, published ones or drafts. |
| `events.listTags` | `cobot.api.events.listTags` | `read` | List the tags used for events. |
| `events.publish` | `cobot.api.events.publish` | `destructive` | Publish an event, so that members can see it and sign up. If the event is set to email all members when it is published, or has a message with the published trigger, Cobot emails every active member who has not unsubscribed from these emails. Look at eventMessages.list first. |
| `events.unpublish` | `cobot.api.events.unpublish` | `destructive` | Turn a published event back into a draft. Members no longer see it. |
| `events.update` | `cobot.api.events.update` | `destructive` | Change an event. If it is published, members and visitors see the change at once, and Cobot emails everyone who signed up when the date, time or place changes. That email cannot be turned off. |
| `invoices.charge` | `cobot.api.invoices.charge` | `destructive` | Charge the saved payment methods for these invoices, in the background. |
| `invoices.create` | `cobot.api.invoices.create` | `destructive` | Create an invoice of your own in a space, for a member or for anyone else. The space can be set to send new invoices by email. |
| `invoices.downloadPdf` | `cobot.api.invoices.downloadPdf` | `read` | Download an invoice as a PDF. |
| `invoices.get` | `cobot.api.invoices.get` | `read` | Read one invoice. |
| `invoices.list` | `cobot.api.invoices.list` | `read` | List the invoices of a space. |
| `invoices.listPaymentMethods` | `cobot.api.invoices.listPaymentMethods` | `read` | List the payment methods that were used to pay an invoice, for refunds.create. |
| `invoices.listUpcoming` | `cobot.api.invoices.listUpcoming` | `read` | Read the invoices that Cobot will make in a period. |
| `invoices.lock` | `cobot.api.invoices.lock` | `destructive` | Lock an invoice so that nobody can edit it. |
| `invoices.search` | `cobot.api.invoices.search` | `read` | Search the invoices of a space. Send query, paid_status or sent_status. |
| `invoices.sendReminder` | `cobot.api.invoices.sendReminder` | `destructive` | Email a reminder for an overdue invoice. |
| `invoices.unlock` | `cobot.api.invoices.unlock` | `destructive` | Unlock an invoice so that it can be edited again. Cobot refuses if it has a final PDF or an e-invoice. |
| `issues.create` | `cobot.api.issues.create` | `write` | Open a help desk issue in a space. With private false, every member can read it, so set it to true for a problem with a person. |
| `memberProfiles.get` | `cobot.api.memberProfiles.get` | `read` | Read the social profile of one member. |
| `memberProfiles.list` | `cobot.api.memberProfiles.list` | `read` | List the social profiles of the members of a space. |
| `memberProfiles.listPublished` | `cobot.api.memberProfiles.listPublished` | `read` | List the profiles that members show to each other. |
| `memberProfiles.update` | `cobot.api.memberProfiles.update` | `write` | Change your own member profile. A published profile shows the change to other members. |
| `members.get` | `cobot.api.members.get` | `read` | Read one membership with its plan and contact details. |
| `members.list` | `cobot.api.members.list` | `read` | List the members of a space in a period with their plans. |
| `members.listBookingCredits` | `cobot.api.members.listBookingCredits` | `read` | Read the booking credits a member has left. |
| `members.listCheckIns` | `cobot.api.members.listCheckIns` | `read` | List when a member checked in during a period. |
| `members.search` | `cobot.api.members.search` | `read` | Search the members of a space by name, email and more. |
| `networks.get` | `cobot.api.networks.get` | `read` | Read a network of spaces. |
| `networks.listAvailableResources` | `cobot.api.networks.listAvailableResources` | `read` | List the resources of a network that are free for a period. |
| `networks.listMembers` | `cobot.api.networks.listMembers` | `read` | List the members of every space in a network. |
| `networks.listResources` | `cobot.api.networks.listResources` | `read` | List the resources of a network. |
| `networks.searchMembers` | `cobot.api.networks.searchMembers` | `read` | Search the members of a network. |
| `plans.list` | `cobot.api.plans.list` | `read` | List the membership plans that count in a period, with prices. |
| `products.get` | `cobot.api.products.get` | `read` | Read one extra for bookings. |
| `products.list` | `cobot.api.products.list` | `read` | List the extras that can be added to bookings. |
| `refunds.create` | `cobot.api.refunds.create` | `destructive` | Refund an invoice, in part or in full. With a payment method the money goes back to the customer. Cobot emails the member, unless the space has turned that off. |
| `resources.create` | `cobot.api.resources.create` | `write` | Add a resource to a space. It starts hidden from members: resources.update shows it. |
| `resources.get` | `cobot.api.resources.get` | `read` | Read one resource with its price and rules. |
| `resources.getAvailability` | `cobot.api.resources.getAvailability` | `read` | Read when a resource is free in a period. |
| `resources.list` | `cobot.api.resources.list` | `read` | List what can be booked in a space, such as meeting rooms and desks. |
| `resources.listAvailabilities` | `cobot.api.resources.listAvailabilities` | `read` | Read when several resources are free in a period. |
| `resources.listAvailable` | `cobot.api.resources.listAvailable` | `read` | List the resources that are free for a whole period. |
| `resources.update` | `cobot.api.resources.update` | `destructive` | Change a resource. Members see a new price, new rules or whether it is hidden at once. Read it with resources.get first and send units, bookingCutoff, cancellationPeriod and minBookingDuration as they are: Cobot has defaults for these, such as 0 for the cancellation period. |
| `spaces.get` | `cobot.api.spaces.get` | `read` | Read one space with its settings. |
| `spaces.getBillingDetails` | `cobot.api.spaces.getBillingDetails` | `read` | Read the billing details of a space. |
| `spaces.getProfile` | `cobot.api.spaces.getProfile` | `read` | Read the public profile of a space. |
| `spaces.listCostCenters` | `cobot.api.spaces.listCostCenters` | `read` | List the cost centers for charges. |
| `spaces.listEmailTexts` | `cobot.api.spaces.listEmailTexts` | `read` | List the emails Cobot sends for a space, with their texts. |
| `spaces.listPaymentMethods` | `cobot.api.spaces.listPaymentMethods` | `read` | List how members can pay a space. |
| `spaces.listRevenueAccounts` | `cobot.api.spaces.listRevenueAccounts` | `read` | List the revenue accounts for charges. |
| `spaces.listUrls` | `cobot.api.spaces.listUrls` | `read` | List the addresses of the web pages of a space. |
| `teams.get` | `cobot.api.teams.get` | `read` | Read one team. |
| `teams.list` | `cobot.api.teams.list` | `read` | List the teams of a space in a period. |
| `visitorBookings.cancel` | `cobot.api.visitorBookings.cancel` | `destructive` | Cancel the booking of a visitor. It leaves the calendar, and Cobot emails the visitor, unless the space has turned that off. |
| `visitorBookings.get` | `cobot.api.visitorBookings.get` | `read` | Read one booking of a visitor. |
| `visitorBookings.list` | `cobot.api.visitorBookings.list` | `read` | List the bookings of visitors in a period. |
| `visitorBookings.requestCancellation` | `cobot.api.visitorBookings.requestCancellation` | `destructive` | Email a visitor a link to cancel their booking. |
| `visitorBookings.update` | `cobot.api.visitorBookings.update` | `destructive` | Change the time, price or number of people of the booking of a visitor. Cobot emails the visitor, unless the space has turned that off. If the price goes up, the visitor is not charged for the difference by itself. |
| `visitorBookings.updateNotes` | `cobot.api.visitorBookings.updateNotes` | `destructive` | Change the title or the internal comments of the booking of a visitor. Cobot emails the visitor that their booking changed, unless the space has turned that off. |
| `visitorResources.get` | `cobot.api.visitorResources.get` | `read` | Read one resource visitors can book. |
| `visitorResources.getAvailability` | `cobot.api.visitorResources.getAvailability` | `read` | Read when a visitor resource is free in a period. |
| `visitorResources.list` | `cobot.api.visitorResources.list` | `read` | List the resources visitors can book. |
| `visitorResources.listAvailable` | `cobot.api.visitorResources.listAvailable` | `read` | List the visitor resources that are free for a period, with prices. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cobot

## License

Apache-2.0
