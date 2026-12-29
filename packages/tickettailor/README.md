# @corsair-dev/tickettailor

Manage Ticket Tailor events, tickets, orders, memberships and signed webhooks with Corsair.

## Install

```bash
pnpm add @corsair-dev/tickettailor
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getApiKey` | `tickettailor.api.account.getApiKey` | `read` | Read the name and permissions of the current box office API key. |
| `account.overview` | `tickettailor.api.account.overview` | `read` | Read box office sales, ticket, credit and waitlist totals. |
| `account.ping` | `tickettailor.api.account.ping` | `read` | Check whether the Ticket Tailor API is responding. |
| `bundles.create` | `tickettailor.api.bundles.create` | `destructive` | Create a bundle. |
| `bundles.delete` | `tickettailor.api.bundles.delete` | `destructive` | Delete a bundle. |
| `bundles.update` | `tickettailor.api.bundles.update` | `destructive` | Update a bundle. |
| `checkIns.create` | `tickettailor.api.checkIns.create` | `destructive` | Record a check-in (1) or check-out (-1). Reuse local_unique_id to prevent duplicates. |
| `checkIns.list` | `tickettailor.api.checkIns.list` | `read` | List check-ins. |
| `checkoutFormElements.get` | `tickettailor.api.checkoutFormElements.get` | `read` | Get a checkout form question by ID. |
| `checkoutFormElements.list` | `tickettailor.api.checkoutFormElements.list` | `read` | List checkout form questions. |
| `checkoutFormElements.update` | `tickettailor.api.checkoutFormElements.update` | `write` | Update a checkout form question. |
| `checkoutForms.list` | `tickettailor.api.checkoutForms.list` | `read` | List checkout forms. |
| `discountCodes.create` | `tickettailor.api.discountCodes.create` | `destructive` | Create a discount code. |
| `discountCodes.delete` | `tickettailor.api.discountCodes.delete` | `destructive` | Delete a discount code. |
| `discountCodes.get` | `tickettailor.api.discountCodes.get` | `read` | Get a discount code by ID. |
| `discountCodes.list` | `tickettailor.api.discountCodes.list` | `read` | List discount codes. |
| `discountCodes.update` | `tickettailor.api.discountCodes.update` | `destructive` | Update a discount code. |
| `events.get` | `tickettailor.api.events.get` | `read` | Get an event by ID. |
| `events.list` | `tickettailor.api.events.list` | `read` | List events by date, venue, name or publication status. |
| `eventSeries.changeStatus` | `tickettailor.api.eventSeries.changeStatus` | `destructive` | Publish an event series, return it to draft or close sales. |
| `eventSeries.create` | `tickettailor.api.eventSeries.create` | `write` | Create a draft event series. Add occurrences before publishing. |
| `eventSeries.delete` | `tickettailor.api.eventSeries.delete` | `destructive` | Delete an event series. |
| `eventSeries.duplicate` | `tickettailor.api.eventSeries.duplicate` | `write` | Copy an event series to a draft without its occurrences. Non-recurring series also copy scheduled broadcasts. |
| `eventSeries.get` | `tickettailor.api.eventSeries.get` | `read` | Get an event series by ID. |
| `eventSeries.list` | `tickettailor.api.eventSeries.list` | `read` | List event series. |
| `eventSeries.update` | `tickettailor.api.eventSeries.update` | `write` | Update an event series. |
| `holds.create` | `tickettailor.api.holds.create` | `write` | Reserve ticket quantities by ticket type for an event. |
| `holds.delete` | `tickettailor.api.holds.delete` | `destructive` | Delete a hold. |
| `holds.get` | `tickettailor.api.holds.get` | `read` | Get a hold by ID. |
| `holds.list` | `tickettailor.api.holds.list` | `read` | List holds. |
| `holds.update` | `tickettailor.api.holds.update` | `write` | Change held quantities by ticket type ID. Set a quantity to zero to release those tickets. |
| `issuedMemberships.create` | `tickettailor.api.issuedMemberships.create` | `destructive` | Create an issued membership. |
| `issuedMemberships.get` | `tickettailor.api.issuedMemberships.get` | `read` | Get an issued membership by ID. |
| `issuedMemberships.getPhotoLink` | `tickettailor.api.issuedMemberships.getPhotoLink` | `read` | Get a temporary signed photo URL for a membership code. Keep this URL private. |
| `issuedMemberships.list` | `tickettailor.api.issuedMemberships.list` | `read` | List issued memberships. |
| `issuedMemberships.redeem` | `tickettailor.api.issuedMemberships.redeem` | `destructive` | Record admission against a membership at an event. |
| `issuedMemberships.update` | `tickettailor.api.issuedMemberships.update` | `destructive` | Update an issued membership. |
| `issuedMemberships.void` | `tickettailor.api.issuedMemberships.void` | `destructive` | Permanently invalidate a membership and prevent further redemptions. |
| `issuedTickets.create` | `tickettailor.api.issuedTickets.create` | `destructive` | Issue tickets from a hold or an event and ticket type. Each ticket costs one credit, even for free events. The send_email flag requests email delivery. |
| `issuedTickets.get` | `tickettailor.api.issuedTickets.get` | `read` | Get an issued ticket by ID. |
| `issuedTickets.list` | `tickettailor.api.issuedTickets.list` | `read` | Look up issued tickets by event, order, barcode, attendee or status. |
| `issuedTickets.void` | `tickettailor.api.issuedTickets.void` | `destructive` | Invalidate an issued ticket permanently. The order and payment stay in place. |
| `membershipTypes.create` | `tickettailor.api.membershipTypes.create` | `write` | Create a membership type. |
| `membershipTypes.delete` | `tickettailor.api.membershipTypes.delete` | `destructive` | Delete a membership type. |
| `membershipTypes.get` | `tickettailor.api.membershipTypes.get` | `read` | Get a membership type by ID. |
| `membershipTypes.list` | `tickettailor.api.membershipTypes.list` | `read` | List membership types. |
| `membershipTypes.update` | `tickettailor.api.membershipTypes.update` | `write` | Update a membership type. |
| `occurrences.create` | `tickettailor.api.occurrences.create` | `write` | Schedule a new occurrence for an event series. |
| `occurrences.delete` | `tickettailor.api.occurrences.delete` | `destructive` | Delete an event occurrence. Ticket Tailor hides occurrences with existing orders instead. |
| `occurrences.get` | `tickettailor.api.occurrences.get` | `read` | Get an event occurrence by ID. |
| `occurrences.list` | `tickettailor.api.occurrences.list` | `read` | List event occurrences for an event series. |
| `occurrences.update` | `tickettailor.api.occurrences.update` | `write` | Update an event occurrence. |
| `orders.confirmPayment` | `tickettailor.api.orders.confirmPayment` | `destructive` | Mark an offline order payment as received. |
| `orders.get` | `tickettailor.api.orders.get` | `read` | Get an order by ID. |
| `orders.list` | `tickettailor.api.orders.list` | `read` | Find v1 orders by buyer, event, store, transaction or date. |
| `orders.update` | `tickettailor.api.orders.update` | `write` | Update buyer details on a v1 order. |
| `ordersV2.get` | `tickettailor.api.ordersV2.get` | `read` | Get an order in the v2 format by ID. |
| `ordersV2.list` | `tickettailor.api.ordersV2.list` | `read` | Find v2 orders by buyer, event, store, transaction or date. |
| `ordersV2.update` | `tickettailor.api.ordersV2.update` | `write` | Update buyer details and return the order in the v2 format. |
| `overrides.create` | `tickettailor.api.overrides.create` | `destructive` | Set event-series prices, quantities and statuses using ticket type, group or bundle IDs. |
| `overrides.list` | `tickettailor.api.overrides.list` | `read` | List overrides for an event series. |
| `overrides.update` | `tickettailor.api.overrides.update` | `destructive` | Update an override. |
| `products.create` | `tickettailor.api.products.create` | `destructive` | Create a product. |
| `products.delete` | `tickettailor.api.products.delete` | `destructive` | Delete a product. |
| `products.get` | `tickettailor.api.products.get` | `read` | Get a product by ID. |
| `products.list` | `tickettailor.api.products.list` | `read` | List products. |
| `products.update` | `tickettailor.api.products.update` | `destructive` | Update a product. |
| `stores.get` | `tickettailor.api.stores.get` | `read` | Get a store by ID. |
| `stores.list` | `tickettailor.api.stores.list` | `read` | List stores. |
| `stores.update` | `tickettailor.api.stores.update` | `destructive` | Update a store. |
| `ticketGroups.create` | `tickettailor.api.ticketGroups.create` | `write` | Create a ticket group. |
| `ticketGroups.delete` | `tickettailor.api.ticketGroups.delete` | `destructive` | Delete a ticket group. |
| `ticketGroups.update` | `tickettailor.api.ticketGroups.update` | `write` | Update a ticket group. |
| `ticketTypes.create` | `tickettailor.api.ticketTypes.create` | `destructive` | Create a ticket type. |
| `ticketTypes.delete` | `tickettailor.api.ticketTypes.delete` | `destructive` | Delete a ticket type. |
| `ticketTypes.update` | `tickettailor.api.ticketTypes.update` | `destructive` | Update a ticket type. |
| `voucherCodes.list` | `tickettailor.api.voucherCodes.list` | `read` | List voucher codes. |
| `voucherCodes.void` | `tickettailor.api.voucherCodes.void` | `destructive` | Permanently void one voucher code. |
| `vouchers.create` | `tickettailor.api.vouchers.create` | `destructive` | Create a voucher. |
| `vouchers.delete` | `tickettailor.api.vouchers.delete` | `destructive` | Delete a voucher. |
| `vouchers.get` | `tickettailor.api.vouchers.get` | `read` | Get a voucher by ID. |
| `vouchers.list` | `tickettailor.api.vouchers.list` | `read` | List vouchers. |
| `vouchers.update` | `tickettailor.api.vouchers.update` | `destructive` | Update a voucher and issue any new codes included in the request. |
| `waitlistSignups.delete` | `tickettailor.api.waitlistSignups.delete` | `destructive` | Delete a waitlist signup. |
| `waitlistSignups.list` | `tickettailor.api.waitlistSignups.list` | `read` | List waitlist signups for an event series. |

## Auth

Store a Ticket Tailor API key for each tenant or account before its first call.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tickettailor

## License

Apache-2.0
