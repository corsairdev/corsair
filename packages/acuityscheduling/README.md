# @corsair-dev/acuityscheduling

Work with Acuity Scheduling appointments, availability, clients, calendars, packages and webhooks (36 operations).

## Install

```bash
pnpm add @corsair-dev/acuityscheduling
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appointmentAddons.list` | `acuityscheduling.api.appointmentAddons.list` | `read` | Lists the add-ons: extra services that add time and price to an appointment when booked (pass their ids as addonIDs). |
| `appointments.cancel` | `acuityscheduling.api.appointments.cancel` | `destructive` | Cancels an appointment, as the client would unless admin is true (which skips the cancellation rules and can set noShow). Clients may be refused: cancel_not_allowed or cancel_too_close. A canceled appointment cannot be un-canceled; unless noEmail is true, the client gets a cancellation email and SMS (with cancelNote). |
| `appointments.create` | `acuityscheduling.api.appointments.create` | `destructive` | Books an appointment for a client at datetime, validated like a client booking unless admin is true (needs calendarID; skips availability checks and allows notes). Find open slots with availability.listDates and availability.listTimes (or availability.listClasses). fields sets intake form answers, certificate applies a package or coupon code and addonIDs adds add-ons. Live 12-08 (trial account): an admin booking with noEmail true went through and its dynamic webhook fired. Books the time and, unless noEmail is true, emails and texts the client a confirmation. |
| `appointments.get` | `acuityscheduling.api.appointments.get` | `read` | Returns one appointment with its client, type, calendar, price, payment state and intake form answers (pastFormAnswers adds earlier answers). A canceled one carries noShow; scheduledBy names the user or signed-in client who booked it. Its confirmation page link and package or coupon code are left out: they work for whoever holds them. |
| `appointments.list` | `acuityscheduling.api.appointments.list` | `read` | Lists scheduled appointments, newest first by default (direction), at most max (default 100). Filter by date range, calendar, appointment type or the client's name, email or phone. canceled=true lists canceled ones instead and showall=true lists both; canceled appointments carry noShow. excludeForms leaves out intake form answers (faster). Confirmation page links and the package or coupon code are left out: they work for whoever holds them. The phone filter takes a leading + as %2B (the SDK URL-encodes it). |
| `appointments.listPayments` | `acuityscheduling.api.appointments.listPayments` | `read` | Lists the payment transactions of one appointment: processor (stripe, paypal, paypal_pro, braintree or authorizenet), its transactionID, amount and created date. |
| `appointments.reschedule` | `acuityscheduling.api.appointments.reschedule` | `destructive` | Moves an appointment to a new datetime, calendar or both, validated against availability unless admin is true. To move into an overlapping slot, read availability.listTimes with ignoreAppointmentIDs set to this appointment. Moves the appointment; unless noEmail is true, the client gets a rescheduling email and SMS. |
| `appointments.update` | `acuityscheduling.api.appointments.update` | `destructive` | Changes an appointment's client details, intake form answers (fields), label, SMS opt-in, or, with admin true, its notes and certificate. Only the fields sent change; firstName and lastName cannot be cleared. Use appointments.reschedule and appointments.cancel to move or cancel it. Overwrites the fields sent, intake form answers included; the old values are not kept. |
| `appointmentTypes.list` | `acuityscheduling.api.appointmentTypes.list` | `read` | Lists the appointment types: name, duration, price, category, class size, calendars, forms, add-ons and scheduling URL. includeDeleted adds deleted ones. |
| `availability.checkTimes` | `acuityscheduling.api.availability.checkTimes` | `read` | Checks whether a datetime is a valid, open slot for an appointment type (and calendar). The answer carries valid, and a reason when it is false. Reads only. |
| `availability.listClasses` | `acuityscheduling.api.availability.listClasses` | `read` | Lists the class sessions offered in a month (or a date range), with their open spots, calendar and time. |
| `availability.listDates` | `acuityscheduling.api.availability.listDates` | `read` | Lists the dates in a month with open slots for an appointment type, as the client scheduling page shows them. |
| `availability.listTimes` | `acuityscheduling.api.availability.listTimes` | `read` | Lists the open time slots on one date for an appointment type, as the client scheduling page shows them. |
| `blocks.create` | `acuityscheduling.api.blocks.create` | `write` | Blocks off time on a calendar so nothing can be booked in it, with optional notes. Answers 422 when start or end cannot be parsed. |
| `blocks.delete` | `acuityscheduling.api.blocks.delete` | `destructive` | Deletes a block of blocked-off time. Answers 404 when there is none with that id. The time opens for booking again. Answers 200 with an empty body. |
| `blocks.get` | `acuityscheduling.api.blocks.get` | `read` | Returns one block of blocked-off time: its calendar, start, end and notes. |
| `blocks.list` | `acuityscheduling.api.blocks.list` | `read` | Lists blocked-off time, at most max (default 100), optionally for one calendar or a date range. |
| `calendars.list` | `acuityscheduling.api.calendars.list` | `read` | Lists the calendars the user can see: name, email, description, location and timezone. |
| `certificates.check` | `acuityscheduling.api.certificates.check` | `read` | Checks that a certificate code can be used for an appointment type (and, for single-use coupons, by a client email) before it is set on an appointment. |
| `certificates.create` | `acuityscheduling.api.certificates.create` | `destructive` | Creates a certificate code for a package (productID) or a coupon (couponID). certificate picks the code (Acuity makes one up otherwise); email assigns a package code to a client. Give productID or couponID. The code books appointments (a package) or takes money off (a coupon) for whoever uses it. |
| `certificates.delete` | `acuityscheduling.api.certificates.delete` | `destructive` | Deletes a package or coupon certificate code. The code stops working, with any appointments left on a package. Live 12-08: an id that is not one of the account's codes answers 403 Forbidden. |
| `certificates.list` | `acuityscheduling.api.certificates.list` | `destructive` | Lists package and coupon certificate codes, optionally for one product, order, appointment type or client email, with remaining counts or minutes and expiry. The answer holds the codes themselves, which book or discount appointments for whoever has them, so the call needs approval like certificates.create. |
| `clients.create` | `acuityscheduling.api.clients.create` | `write` | Adds a client to the client list. Answers 400 when the client already exists. |
| `clients.delete` | `acuityscheduling.api.clients.delete` | `destructive` | Deletes the client found by firstName, lastName (and phone). Answers 400 when no client matches. Removes the client from the client list. Answers 200 with an empty body. |
| `clients.list` | `acuityscheduling.api.clients.list` | `read` | Lists the clients in the client list, optionally only those whose name, email or phone matches search. |
| `clients.update` | `acuityscheduling.api.clients.update` | `destructive` | Finds the client by firstName, lastName (and phone) and writes the new values: newFirstName, newLastName, newPhone, email and notes. Answers 400 client_not_found when no client matches. Overwrites the client's name, phone, email or notes; the old values are not kept. |
| `forms.list` | `acuityscheduling.api.forms.list` | `read` | Lists the intake forms with their fields (id, name, type, options, required) and the appointment types they appear on. |
| `labels.list` | `acuityscheduling.api.labels.list` | `read` | Lists the labels that can be set on appointments: id, name and color. |
| `me.get` | `acuityscheduling.api.me.get` | `read` | Returns the account behind the key: name, email, timezone, currency, plan and scheduling page URL. |
| `meta.get` | `acuityscheduling.api.meta.get` | `read` | Returns the IPv4 and IPv6 CIDRs Acuity sends webhooks from (hooks). Acuity answers it without credentials, but the plugin still needs a connected account and sends its key. |
| `orders.get` | `acuityscheduling.api.orders.get` | `read` | Returns one store order: status, total, the client and the products ordered. Answers 404 when there is no order with that id. |
| `orders.list` | `acuityscheduling.api.orders.list` | `read` | Lists the store's orders, newest first, at most max (default 100): status (paid or unpaid), total, the client and title (the product names, separated by semicolons). |
| `products.list` | `acuityscheduling.api.products.list` | `read` | Lists the store's products and packages: name, description, price and type. deleted adds deleted ones. |
| `webhookSubscriptions.create` | `acuityscheduling.api.webhookSubscriptions.create` | `destructive` | Subscribes a URL (port 443 or 80) to one event. Acuity then POSTs the appointment or order id to it each time the event happens, signed with the API key of the user who created it. At most 25 per account (400 after that). Live 12-08: deliveries name the event in full (action=appointment.scheduled). Acuity sends each matching appointment or order id to this URL from then on. |
| `webhookSubscriptions.delete` | `acuityscheduling.api.webhookSubscriptions.delete` | `destructive` | Deletes a webhook subscription; Acuity stops notifying its URL. |
| `webhookSubscriptions.list` | `acuityscheduling.api.webhookSubscriptions.list` | `read` | Lists the webhook subscriptions made with the API: id, event, target URL and status (disabled after five days of failed deliveries). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/acuityscheduling

## License

Apache-2.0
