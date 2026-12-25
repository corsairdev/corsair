# @corsair-dev/wetravel

Run group trips with WeTravel: publish trip pages and payment links, check availability, and read bookings, leads, suppliers and transactions.

## Install

```bash
pnpm add @corsair-dev/wetravel
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `availability.list` | `wetravel.api.availability.list` | `read` | See which dates of trips and payment links can be booked and how many places are left, for up to 100 days and 100 products. |
| `bookings.get` | `wetravel.api.bookings.get` | `read` | Get one order with its options, installments and amounts. |
| `bookings.list` | `wetravel.api.bookings.list` | `read` | List the buyers of a trip with what they paid and still owe. |
| `bookings.listByBuyer` | `wetravel.api.bookings.listByBuyer` | `read` | List the orders of one buyer for a trip. |
| `bookings.setCustomPrice` | `wetravel.api.bookings.setCustomPrice` | `destructive` | Set another price for an option of an order. WeTravel does not say which unit the price has: read the order with bookings.get and use the unit its prices have. The amounts of its payment plan are adjusted. With notification_message, WeTravel sends the participant that message. |
| `bookings.setCustomPrices` | `wetravel.api.bookings.setCustomPrices` | `destructive` | Set another price for options of several orders. An error may not name its order, so read each order with bookings.get before you try one again. WeTravel does not say which unit the price has: read the order with bookings.get and use the unit its prices have. Some can fail: compare successful_count and errors. With notification_message, WeTravel sends the participant that message. |
| `bookings.setPaymentPlan` | `wetravel.api.bookings.setPaymentPlan` | `destructive` | Change the payment plan of an order: when which amount is due, and whether it is charged by itself. Send every installment: WeTravel does not say what happens to the ones left out. WeTravel does not say which unit amount has: read the order with bookings.get first and use the unit of total in its installments. With notification_message, WeTravel sends the participant that message. |
| `bookings.setPaymentPlans` | `wetravel.api.bookings.setPaymentPlans` | `destructive` | Change the payment plans of several orders. An error may not name its order, so read each order with bookings.get before you try one again. Send every installment: WeTravel does not say what happens to the ones left out. WeTravel does not say which unit amount has: read the order with bookings.get first and use the unit of total in its installments. Some can fail: compare successful_count and errors. With notification_message, WeTravel sends the participant that message. |
| `images.getUpload` | `wetravel.api.images.getUpload` | `read` | See how far an image upload is, and get the image when it is completed. |
| `images.upload` | `wetravel.api.images.upload` | `write` | Upload an image of up to 10 MB, from content or an https address. The image in the reply goes into itineraries and library entries. |
| `images.uploadFromUrl` | `wetravel.api.images.uploadFromUrl` | `write` | Let WeTravel fetch an image from a public address that works for at least an hour. It runs in the background: read images.getUpload until the status is completed. |
| `itineraries.get` | `wetravel.api.itineraries.get` | `read` | Get the itinerary of a trip that uses the advanced editor. |
| `itineraries.update` | `wetravel.api.itineraries.update` | `destructive` | Change the itinerary of a trip that uses the advanced editor. The trip is published again at once. sections replaces all sections, so read them with itineraries.get first and send all of them back. |
| `leads.get` | `wetravel.api.leads.get` | `read` | Get one lead with the questions they asked. |
| `leads.list` | `wetravel.api.leads.list` | `read` | List leads: people who asked a question or downloaded a brochure. |
| `library.create` | `wetravel.api.library.create` | `write` | Add a section or item to the library. Its name must not be in use there. |
| `library.delete` | `wetravel.api.library.delete` | `destructive` | Delete a library entry for good. |
| `library.get` | `wetravel.api.library.get` | `read` | Get one library entry with its content. |
| `library.list` | `wetravel.api.library.list` | `read` | List the library: sections and items that itineraries can use again. |
| `library.update` | `wetravel.api.library.update` | `destructive` | Change the name or content of a library entry. data replaces the whole content. |
| `paymentLinks.create` | `wetravel.api.paymentLinks.create` | `destructive` | Create a payment link that works at once. It is meant for one participant. The reply has the address to send them; WeTravel sends nothing itself. |
| `paymentLinks.delete` | `wetravel.api.paymentLinks.delete` | `destructive` | Delete a payment link. |
| `paymentLinks.get` | `wetravel.api.paymentLinks.get` | `read` | Get one payment link with its address, price and payment plan. |
| `paymentLinks.list` | `wetravel.api.paymentLinks.list` | `read` | List payment links, or search by title or your own reference. |
| `paymentLinks.update` | `wetravel.api.paymentLinks.update` | `destructive` | Change a payment link, also its price. It takes effect at once. |
| `suppliers.get` | `wetravel.api.suppliers.get` | `read` | Get one supplier. |
| `suppliers.list` | `wetravel.api.suppliers.list` | `read` | List suppliers. |
| `transactions.get` | `wetravel.api.transactions.get` | `read` | Get one transaction with its amounts and fees. |
| `transactions.list` | `wetravel.api.transactions.list` | `read` | List transactions, such as payments, refunds, payouts and fees, for the account or for a trip, order, currency or type. |
| `trips.create` | `wetravel.api.trips.create` | `destructive` | Create a trip and publish its booking page at once. |
| `trips.delete` | `wetravel.api.trips.delete` | `destructive` | Delete a trip. |
| `trips.get` | `wetravel.api.trips.get` | `read` | Get one trip with its packages, add-ons, discounts, surveys and texts. |
| `trips.list` | `wetravel.api.trips.list` | `read` | List trips, or search by title or your own reference. |
| `trips.update` | `wetravel.api.trips.update` | `destructive` | Change a trip. The published page changes at once. Values you leave out stay. In lists, an entry with an id is changed, one without an id is added, and _delete true removes it. |

## Auth

In WeTravel, open your profile, go to Partner API Integration and generate a Partner API key. It needs a Pro account. Copy the key right away, as WeTravel shows it once.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/wetravel

## License

Apache-2.0
