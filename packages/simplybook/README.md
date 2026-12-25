# @corsair-dev/simplybook

Run appointment booking with SimplyBook.me: find free times, make and change bookings, and manage clients, services, providers, notes, invoices and gift cards.

## Install

```bash
pnpm add @corsair-dev/simplybook
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bookings.approve` | `simplybook.api.bookings.approve` | `destructive` | Approve a booking that waits for approval. SimplyBook.me can send the client a confirmation. Needs the Approve booking feature. |
| `bookings.cancel` | `simplybook.api.bookings.cancel` | `destructive` | Cancel a booking. SimplyBook.me can send messages about it. |
| `bookings.create` | `simplybook.api.bookings.create` | `destructive` | Book an appointment. It is confirmed at once, and SimplyBook.me can send messages to the client and the provider. Take the time from schedule.listAvailableSlots, because staff bookings skip some limits. When a membership is required, give client_membership_id, or skip_membership if the business agrees. accept_payment also makes a payment order. |
| `bookings.decline` | `simplybook.api.bookings.decline` | `destructive` | Decline a booking that waits for approval. SimplyBook.me can tell the client. Needs the Approve booking feature. |
| `bookings.get` | `simplybook.api.bookings.get` | `read` | Get one booking with its client, service, provider, intake form answers, invoice and history. |
| `bookings.getHostMeetingLink` | `simplybook.api.bookings.getHostMeetingLink` | `read` | Get the link with which the provider opens the online meeting of a booking. Give it only to the provider. Needs the Online meetings feature. |
| `bookings.getLinks` | `simplybook.api.bookings.getLinks` | `read` | Get the links with which the client can see, cancel or move the booking. Whoever has a link can use it. |
| `bookings.getMeetingLink` | `simplybook.api.bookings.getMeetingLink` | `read` | Get the link with which the client joins the online meeting of a booking. |
| `bookings.list` | `simplybook.api.bookings.list` | `read` | List bookings, also cancelled ones unless you filter by status. Without filters it goes through every booking ever made, so give dates. Both dates count as part of the range. |
| `bookings.listFields` | `simplybook.api.bookings.listFields` | `read` | List the intake form questions. In bookings.create, give the name of a question as field, not its field_name, which is the label. |
| `bookings.listStatuses` | `simplybook.api.bookings.listStatuses` | `read` | List the booking statuses the company made. Use an id in bookings.setStatus. |
| `bookings.setComment` | `simplybook.api.bookings.setComment` | `write` | Set the staff comment of a booking. It replaces the comment that is there. |
| `bookings.setStatus` | `simplybook.api.bookings.setStatus` | `write` | Give a booking one of the company's own statuses, such as "client has arrived". Needs the Status feature. |
| `bookings.setTestResult` | `simplybook.api.bookings.setTestResult` | `destructive` | Set the result of a medical test on a booking. The client may be told. Needs the medical test feature. |
| `bookings.update` | `simplybook.api.bookings.update` | `destructive` | Move or change a booking. SimplyBook.me can send messages about it. Read the booking first and send every value that must stay: the vendor does not say what happens to values that are left out. |
| `calendar.get` | `simplybook.api.calendar.get` | `read` | Get the calendar by day, week, provider or service, with bookings, notes, breaks and blocked times. |
| `clients.block` | `simplybook.api.clients.block` | `destructive` | Block a client, so they can no longer book. |
| `clients.create` | `simplybook.api.clients.create` | `write` | Add a client. Look with clients.list first, so that nobody is added twice. Some companies require a phone number: clients.listFields shows which fields are not optional. The account's automations may message the client. |
| `clients.createWithFields` | `simplybook.api.clients.createWithFields` | `write` | Add a client with the company's own fields filled in. Look with clients.list first, so that nobody is added twice. The account's automations may message the client. |
| `clients.delete` | `simplybook.api.clients.delete` | `destructive` | Delete a client. |
| `clients.get` | `simplybook.api.clients.get` | `read` | Get one client with their contacts and address. |
| `clients.getFields` | `simplybook.api.clients.getFields` | `read` | Get all fields of a client, the company's own fields included. |
| `clients.list` | `simplybook.api.clients.list` | `read` | List clients, or search by name, email or phone. The search is loose, so compare the email yourself before you use a client. |
| `clients.listFields` | `simplybook.api.clients.listFields` | `read` | List the client fields of the company, built in and its own, and which are optional. |
| `clients.listMemberships` | `simplybook.api.clients.listMemberships` | `read` | List the memberships clients have, with how many bookings are left. Use the id as client_membership_id in bookings.create and in memberships.cancel. |
| `clients.listPaymentMethods` | `simplybook.api.clients.listPaymentMethods` | `read` | List the saved payment methods of a client. |
| `clients.setFields` | `simplybook.api.clients.setFields` | `write` | Change fields of a client, the company's own fields included. Take the field ids from clients.listFields. |
| `clients.unblock` | `simplybook.api.clients.unblock` | `destructive` | Let a blocked client book again. |
| `clients.update` | `simplybook.api.clients.update` | `write` | Change the name, contacts or address of a client. Send the values that must stay too: the vendor does not say what happens to values that are left out. |
| `company.get` | `simplybook.api.company.get` | `read` | Get the company behind this key: name, contacts, address and time zone. |
| `company.getPlan` | `simplybook.api.company.getPlan` | `read` | Get the SimplyBook.me plan of the company and when it ends. |
| `company.getSettings` | `simplybook.api.company.getSettings` | `read` | Get the booking settings: time zone, step of the timeline, group booking limit, first day of the week and tax settings. |
| `company.getStatistics` | `simplybook.api.company.getStatistics` | `read` | Get booking counts for today, this week and in total, with the most booked provider and service. |
| `company.listFeatures` | `simplybook.api.company.listFeatures` | `read` | List the custom features and whether each is switched on. Many operations need one. |
| `invoices.acceptPayment` | `simplybook.api.invoices.acceptPayment` | `destructive` | Mark an order as paid, for money received outside SimplyBook.me. It confirms the bookings on it, and SimplyBook.me can send messages. |
| `invoices.addTip` | `simplybook.api.invoices.addTip` | `destructive` | Add a tip to an order that is new or pending, as a percentage or an amount. It raises what the client pays. |
| `invoices.applyPackage` | `simplybook.api.invoices.applyPackage` | `destructive` | Use a package the client bought on an invoice. It takes credits from the package. |
| `invoices.applyPromoCode` | `simplybook.api.invoices.applyPromoCode` | `destructive` | Use a coupon or gift card on an order that is new or pending. It lowers what the client pays. |
| `invoices.chargeSavedMethod` | `simplybook.api.invoices.chargeSavedMethod` | `destructive` | Charge a payment method the client has saved. The order counts as paid once the payment system confirms: check with invoices.get. |
| `invoices.chargeTerminal` | `simplybook.api.invoices.chargeTerminal` | `destructive` | Start a payment on a card reader. The invoice becomes pending: check with invoices.get whether it was paid. |
| `invoices.get` | `simplybook.api.invoices.get` | `read` | Get one order or invoice with its lines, taxes, applied codes and packages. |
| `invoices.getLink` | `simplybook.api.invoices.getLink` | `read` | Get the address of the printable invoice. |
| `invoices.getPaymentLink` | `simplybook.api.invoices.getPaymentLink` | `read` | Get a link with which the client can pay. To send it to the client, use invoices.sendPaymentLink. |
| `invoices.list` | `simplybook.api.invoices.list` | `read` | List orders and invoices. Some values come only with invoices.get. |
| `invoices.listTerminalReaders` | `simplybook.api.invoices.listTerminalReaders` | `read` | List the card readers of all payment systems. |
| `invoices.removePackage` | `simplybook.api.invoices.removePackage` | `destructive` | Take a package off an invoice. |
| `invoices.removePromoCode` | `simplybook.api.invoices.removePromoCode` | `destructive` | Take a coupon or gift card off an order that is new or pending. |
| `invoices.removeTip` | `simplybook.api.invoices.removeTip` | `destructive` | Take the tip off an order that is new or pending. |
| `invoices.sendPaymentLink` | `simplybook.api.invoices.sendPaymentLink` | `destructive` | Send the client a payment link by email or text message. |
| `locations.create` | `simplybook.api.locations.create` | `write` | Add a location that is hidden from the booking page. Show it with locations.update. |
| `locations.delete` | `simplybook.api.locations.delete` | `destructive` | Delete a location. |
| `locations.get` | `simplybook.api.locations.get` | `read` | Get one location. |
| `locations.list` | `simplybook.api.locations.list` | `read` | List locations with their address and providers. Needs the Multiple locations feature. |
| `locations.update` | `simplybook.api.locations.update` | `destructive` | Change a location, or whether clients see it. providers replaces the whole list. Read it first and send every value that must stay: the vendor does not say what happens to values that are left out. |
| `memberships.assign` | `simplybook.api.memberships.assign` | `destructive` | Give clients a membership. It can also make an invoice, and renew by itself. Find a membership_id on a membership someone has, in clients.listMemberships. The answer is empty: read clients.listMemberships after it. |
| `memberships.cancel` | `simplybook.api.memberships.cancel` | `destructive` | Cancel the membership of a client. |
| `notes.blockTime` | `simplybook.api.notes.blockTime` | `destructive` | Add a note that also blocks the time, so clients cannot book it. mode says for whom: one provider, one service, or all, which closes the time for everyone. |
| `notes.create` | `simplybook.api.notes.create` | `write` | Add a note to the calendar. It leaves the time open for bookings. To close the time use notes.blockTime. |
| `notes.delete` | `simplybook.api.notes.delete` | `destructive` | Delete a calendar note. If it blocked time, that time can be booked again. |
| `notes.get` | `simplybook.api.notes.get` | `read` | Get one calendar note. |
| `notes.getDefaultType` | `simplybook.api.notes.getDefaultType` | `read` | Get the type a calendar note has by default. |
| `notes.list` | `simplybook.api.notes.list` | `read` | List calendar notes. |
| `notes.listTypes` | `simplybook.api.notes.listTypes` | `read` | List the types a calendar note can have. |
| `notes.update` | `simplybook.api.notes.update` | `destructive` | Change a calendar note, or whether it blocks the time. Read it first and send every value that must stay: the vendor does not say what happens to values that are left out. |
| `products.get` | `simplybook.api.products.get` | `read` | Get one product or add-on. |
| `products.list` | `simplybook.api.products.list` | `read` | List products for sale and service add-ons. Add-ons have the type attribute. |
| `promotions.issueGiftCards` | `simplybook.api.promotions.issueGiftCards` | `destructive` | Issue gift cards that can be spent at once. Personalized cards need clients, and can be sent by email or text message. Other cards need count. |
| `promotions.list` | `simplybook.api.promotions.list` | `read` | List the kinds of gift cards and coupons a company offers. |
| `promotions.listCoupons` | `simplybook.api.promotions.listCoupons` | `read` | List issued coupons with their codes. |
| `promotions.listGiftCards` | `simplybook.api.promotions.listGiftCards` | `read` | List issued gift cards with their codes and what is left on them. |
| `providers.create` | `simplybook.api.providers.create` | `write` | Add a provider who is hidden from the booking page. Show them with providers.update. |
| `providers.delete` | `simplybook.api.providers.delete` | `destructive` | Delete a provider. |
| `providers.get` | `simplybook.api.providers.get` | `read` | Get one provider. |
| `providers.list` | `simplybook.api.providers.list` | `read` | List providers: the people or rooms that can be booked. Filter by service to see who offers it. |
| `providers.update` | `simplybook.api.providers.update` | `destructive` | Change a provider, or whether clients see them. services replaces the whole list: leave it out to keep the list, while an empty list clears it. For other values the vendor does not say what happens when they are left out, so read the provider first and send what must stay. |
| `reports.create` | `simplybook.api.reports.create` | `write` | Start a detailed booking report. Read it with reports.get once it is ready. |
| `reports.get` | `simplybook.api.reports.get` | `read` | Get a detailed booking report by its id. |
| `schedule.getEndTime` | `simplybook.api.schedule.getEndTime` | `read` | Work out when a booking would end, with its add-ons. |
| `schedule.getFirstAvailableSlot` | `simplybook.api.schedule.getFirstAvailableSlot` | `read` | Get the first free start time on or after a day. The answer is null when nothing is free. |
| `schedule.listAvailableSlots` | `simplybook.api.schedule.listAvailableSlots` | `read` | List the free start times on one day. The id of a slot is the start_datetime for bookings.create. An empty list means there is nothing free. |
| `schedule.listDays` | `simplybook.api.schedule.listDays` | `read` | List the working hours and days off of a provider for a service, day by day. |
| `schedule.listSlots` | `simplybook.api.schedule.listSlots` | `read` | List the schedule of one day divided into start times. For the times that are free use schedule.listAvailableSlots. |
| `schedule.listTimeline` | `simplybook.api.schedule.listTimeline` | `read` | List the free start times for up to 45 days at once. Leave provider_id out for any provider. The times are the ones clients see on the booking page, unless skip_min_max_restriction is true. |
| `services.create` | `simplybook.api.services.create` | `write` | Add a service that is hidden from the booking page. Without providers, any provider can do it. Set its price and show it with services.update. |
| `services.delete` | `simplybook.api.services.delete` | `destructive` | Delete a service. |
| `services.get` | `simplybook.api.services.get` | `read` | Get one service. |
| `services.list` | `simplybook.api.services.list` | `read` | List services with their duration, price and providers. |
| `services.listCategories` | `simplybook.api.services.listCategories` | `read` | List service categories. Needs the Service categories feature. |
| `services.listProducts` | `simplybook.api.services.listProducts` | `read` | List the products and add-ons of a service with their usual quantity. |
| `services.update` | `simplybook.api.services.update` | `destructive` | Change a service, its price, or whether clients see it. providers replaces the whole list: leave it out to keep the list, while an empty list means that any provider can do the service. For other values the vendor does not say what happens when they are left out, so read the service first and send what must stay. |
| `tickets.checkIn` | `simplybook.api.tickets.checkIn` | `destructive` | Check in a ticket, which marks it as used. If that is not possible, the answer says why in unavailable_check_in_reason. |
| `tickets.get` | `simplybook.api.tickets.get` | `read` | Get a ticket by its code, with its booking and whether it can be checked in now. |
| `webhooks.create` | `simplybook.api.webhooks.create` | `destructive` | Send one kind of event to an address. Each event keeps 5 active webhooks: a sixth switches off the oldest one. |
| `webhooks.delete` | `simplybook.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.list` | `simplybook.api.webhooks.list` | `read` | List webhooks with their address, event and whether they are active. |

## Auth

In SimplyBook.me, switch on Custom Features > API and open its settings. Copy the REST API Endpoint, then open API User Keys there and create a key.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/simplybook

## License

Apache-2.0
