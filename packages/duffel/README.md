# @corsair-dev/duffel

Look up airlines and airports, search Duffel flight offers, book stays, manage orders and payments and receive signed travel events.

## Install

```bash
pnpm add @corsair-dev/duffel
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accommodation.get` | `duffel.api.accommodation.get` | `read` | Get accommodation. |
| `accommodation.list` | `duffel.api.accommodation.list` | `read` | List accommodation. |
| `accommodation.suggest` | `duffel.api.accommodation.suggest` | `read` | Search for accommodation suggestions. |
| `aircraft.get` | `duffel.api.aircraft.get` | `read` | Get a single aircraft. |
| `aircraft.list` | `duffel.api.aircraft.list` | `read` | List aircraft. |
| `airlineInitiatedChanges.accept` | `duffel.api.airlineInitiatedChanges.accept` | `destructive` | Accept the airline-initiated change. |
| `airlineInitiatedChanges.list` | `duffel.api.airlineInitiatedChanges.list` | `read` | List airline-initiated changes. |
| `airlineInitiatedChanges.update` | `duffel.api.airlineInitiatedChanges.update` | `destructive` | Update an airline-initiated change. |
| `airlines.get` | `duffel.api.airlines.get` | `read` | Get a single airline. |
| `airlines.list` | `duffel.api.airlines.list` | `read` | List airlines. |
| `airports.get` | `duffel.api.airports.get` | `read` | Get a single airport. |
| `airports.list` | `duffel.api.airports.list` | `read` | List airports. |
| `bookings.cancel` | `duffel.api.bookings.cancel` | `destructive` | Cancel booking. |
| `bookings.create` | `duffel.api.bookings.create` | `destructive` | Creating a booking. |
| `bookings.get` | `duffel.api.bookings.get` | `read` | Get booking. |
| `bookings.list` | `duffel.api.bookings.list` | `read` | List bookings. |
| `bookings.update` | `duffel.api.bookings.update` | `destructive` | Update booking. |
| `loyaltyProgrammes.get` | `duffel.api.loyaltyProgrammes.get` | `read` | Get a single loyalty programme. |
| `loyaltyProgrammes.list` | `duffel.api.loyaltyProgrammes.list` | `read` | List loyalty programmes. |
| `offerRequests.create` | `duffel.api.offerRequests.create` | `destructive` | Create an offer request. |
| `offerRequests.get` | `duffel.api.offerRequests.get` | `read` | Get a single offer request. |
| `offerRequests.list` | `duffel.api.offerRequests.list` | `read` | List offer requests. |
| `offers.get` | `duffel.api.offers.get` | `read` | Get a single offer. |
| `offers.getUpsellOffers` | `duffel.api.offers.getUpsellOffers` | `read` | Get upsell offers for an offer. |
| `offers.list` | `duffel.api.offers.list` | `read` | List offers. |
| `offers.price` | `duffel.api.offers.price` | `read` | Price an offer with intended payment methods. |
| `offers.updateOfferPassengerById` | `duffel.api.offers.updateOfferPassengerById` | `write` | Update a single offer passenger. |
| `orderCancellations.confirm` | `duffel.api.orderCancellations.confirm` | `destructive` | Confirm an order cancellation. |
| `orderCancellations.create` | `duffel.api.orderCancellations.create` | `destructive` | Create a pending order cancellation. |
| `orderCancellations.get` | `duffel.api.orderCancellations.get` | `read` | Get a single order cancellation. |
| `orderCancellations.list` | `duffel.api.orderCancellations.list` | `read` | List order cancellations. |
| `orderChangeOffers.get` | `duffel.api.orderChangeOffers.get` | `read` | Get a single order change offer. |
| `orderChangeOffers.listForRequest` | `duffel.api.orderChangeOffers.listForRequest` | `read` | List order change offers. |
| `orderChangeRequests.create` | `duffel.api.orderChangeRequests.create` | `destructive` | Create an order change request. |
| `orderChangeRequests.get` | `duffel.api.orderChangeRequests.get` | `read` | Get a single order change request. |
| `orderChanges.confirm` | `duffel.api.orderChanges.confirm` | `destructive` | Confirm an order change. |
| `orderChanges.create` | `duffel.api.orderChanges.create` | `destructive` | Create a pending order change. |
| `orderChanges.get` | `duffel.api.orderChanges.get` | `read` | Get a single order change. |
| `orders.addServices` | `duffel.api.orders.addServices` | `destructive` | Add a service to an order. |
| `orders.create` | `duffel.api.orders.create` | `destructive` | Create an order. |
| `orders.get` | `duffel.api.orders.get` | `read` | Get a single order. |
| `orders.list` | `duffel.api.orders.list` | `read` | List orders. |
| `orders.listAvailableServices` | `duffel.api.orders.listAvailableServices` | `read` | List available services for an order. |
| `orders.price` | `duffel.api.orders.price` | `read` | Price an order with an intended payment method. |
| `orders.update` | `duffel.api.orders.update` | `write` | Update a single order. |
| `payments.create` | `duffel.api.payments.create` | `destructive` | Create a payment. |
| `payments.get` | `duffel.api.payments.get` | `read` | Get a single payment. |
| `payments.list` | `duffel.api.payments.list` | `read` | List payments. |
| `places.suggest` | `duffel.api.places.suggest` | `read` | List Place suggestions. |
| `quotes.create` | `duffel.api.quotes.create` | `destructive` | Create a quote for a rate. |
| `quotes.get` | `duffel.api.quotes.get` | `read` | Get quote. |
| `seatMaps.list` | `duffel.api.seatMaps.list` | `read` | Get seat maps. |
| `webhooks.create` | `duffel.api.webhooks.create` | `destructive` | Create a webhook. |
| `webhooks.list` | `duffel.api.webhooks.list` | `read` | List webhooks. |
| `webhooks.update` | `duffel.api.webhooks.update` | `destructive` | Update a webhook. |

## Auth

Create a test token in the Duffel dashboard and set key to that token.

## Webhooks

Handles 21 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/duffel

## License

Apache-2.0
