# @corsair-dev/checkfront

Take bookings with Checkfront: check prices and availability, build and create bookings, change their status, check guests in, and look up customers, items and events.

## Install

```bash
pnpm add @corsair-dev/checkfront
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bookings.addNote` | `checkfront.api.bookings.addNote` | `destructive` | Add a note to a booking in the name of the signed-in staff member. Checkfront does not say whether the note is private, so it may show on the invoice the customer sees. bookings.listNotes says so in private. |
| `bookings.checkIn` | `checkfront.api.bookings.checkIn` | `write` | Check a booking in. Checkfront adds a note about it. Void and cancelled bookings cannot be checked in. |
| `bookings.checkOut` | `checkfront.api.bookings.checkOut` | `write` | Check a booking out. Checkfront adds a note about it. Void and cancelled bookings cannot be checked out. |
| `bookings.create` | `checkfront.api.bookings.create` | `destructive` | Create a booking from slips or a session, with the customer details. The company can have messages set up for new bookings. The reply can have a link where the customer pays. |
| `bookings.get` | `checkfront.api.bookings.get` | `read` | Get one booking with its customer, items and payments. |
| `bookings.getForm` | `checkfront.api.bookings.getForm` | `read` | Get the customer fields for a booking and which are required, for staff and for customers. |
| `bookings.getInvoice` | `checkfront.api.bookings.getInvoice` | `read` | Get the invoice of a booking, formatted by Checkfront to show to the customer. |
| `bookings.list` | `checkfront.api.bookings.list` | `read` | List bookings, or filter by status, customer, item or date. |
| `bookings.listNotes` | `checkfront.api.bookings.listNotes` | `read` | List the notes of all bookings from the past 30 days, or from one day or month. private true means the note is not on the invoice of the customer. |
| `bookings.markPaid` | `checkfront.api.bookings.markPaid` | `destructive` | Set an unpaid booking to PAID and record a point of sale payment for the rest of its price. It charges no card. |
| `bookings.setBookmark` | `checkfront.api.bookings.setBookmark` | `write` | Add or remove the bookmark of the signed-in staff member on a booking. |
| `bookings.setStatus` | `checkfront.api.bookings.setStatus` | `destructive` | Change the status of a booking, which can also cancel it or make it void. With notify true, Checkfront sends the messages the company has set up for the change. |
| `company.get` | `checkfront.api.company.get` | `read` | Get the company of this sign-in: contacts, currency, time zone and formats. |
| `company.listStaff` | `checkfront.api.company.listStaff` | `read` | List staff accounts with their name, email and last sign-in. |
| `customers.get` | `checkfront.api.customers.get` | `read` | Get one customer with their bookings. |
| `customers.list` | `checkfront.api.customers.list` | `read` | List customers, or find them by the exact email, full name or phone number. |
| `events.get` | `checkfront.api.events.get` | `read` | Get one event with its dates, price change and the items it applies to. |
| `events.list` | `checkfront.api.events.list` | `read` | List events: the seasons, specials and discounts that change prices or availability. |
| `items.get` | `checkfront.api.items.get` | `read` | Get one item. With dates and param, the reply also has the price, how many are left and the slip for booking it. |
| `items.getCalendar` | `checkfront.api.items.getCalendar` | `read` | See how many of one item are left on each day. |
| `items.list` | `checkfront.api.items.list` | `read` | List items. With dates and param, each item also has its price, how many are left and a slip for booking it. |
| `items.listCalendar` | `checkfront.api.items.listCalendar` | `read` | See how many of several items, or of a category, are left on each day. |
| `items.listCategories` | `checkfront.api.items.listCategories` | `read` | List item categories. |
| `sessions.clear` | `checkfront.api.sessions.clear` | `write` | Take all items out of a session. |
| `sessions.end` | `checkfront.api.sessions.end` | `write` | Close a session and let its items go. |
| `sessions.get` | `checkfront.api.sessions.get` | `read` | Get the items and price of a booking that is being put together. |
| `sessions.update` | `checkfront.api.sessions.update` | `write` | Start or change a session, the cart for a new booking. It adds slips, or with alter changes quantities, takes package add-ons in or out and removes lines. Checkfront keeps the items for the session, to stop them from being booked twice. |

## Auth

In Checkfront, open Manage > Developer, click New Application and choose OAuth2 as the authentication type. Add your callback URL, and copy the Consumer Key and Consumer Secret. Then pass the address you use to open Checkfront, such as your-company.checkfront.com, as host to the plugin.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/checkfront

## License

Apache-2.0
