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
| `accommodationLoyaltyProgrammes.listLoyaltyProgrammes` | `duffel.api.accommodationLoyaltyProgrammes.listLoyaltyProgrammes` | `read` | List loyalty programmes. |
| `accommodationReviews.list` | `duffel.api.accommodationReviews.list` | `read` | Get accommodation reviews. |
| `aircraft.get` | `duffel.api.aircraft.get` | `read` | Get a single aircraft. |
| `aircraft.list` | `duffel.api.aircraft.list` | `read` | List aircraft. |
| `airlineCredits.create` | `duffel.api.airlineCredits.create` | `destructive` | Create an airline credit. |
| `airlineCredits.get` | `duffel.api.airlineCredits.get` | `read` | Get a single airline credit. |
| `airlineCredits.list` | `duffel.api.airlineCredits.list` | `read` | List airline credits. |
| `airlineInitiatedChanges.accept` | `duffel.api.airlineInitiatedChanges.accept` | `destructive` | Accept the airline-initiated change. |
| `airlineInitiatedChanges.list` | `duffel.api.airlineInitiatedChanges.list` | `read` | List airline-initiated changes. |
| `airlineInitiatedChanges.update` | `duffel.api.airlineInitiatedChanges.update` | `destructive` | Update an airline-initiated change. |
| `airlines.get` | `duffel.api.airlines.get` | `read` | Get a single airline. |
| `airlines.list` | `duffel.api.airlines.list` | `read` | List airlines. |
| `airports.get` | `duffel.api.airports.get` | `read` | Get a single airport. |
| `airports.list` | `duffel.api.airports.list` | `read` | List airports. |
| `batchOfferRequests.create` | `duffel.api.batchOfferRequests.create` | `read` | Search flights. Duffel charges $0.005 per excess search above the 1,500 searches per booking allowance. |
| `batchOfferRequests.get` | `duffel.api.batchOfferRequests.get` | `read` | Get a single batch offer request. |
| `bookings.cancel` | `duffel.api.bookings.cancel` | `destructive` | Cancel booking. |
| `bookings.create` | `duffel.api.bookings.create` | `destructive` | Creating a booking. |
| `bookings.get` | `duffel.api.bookings.get` | `read` | Get booking. |
| `bookings.list` | `duffel.api.bookings.list` | `read` | List bookings. |
| `bookings.update` | `duffel.api.bookings.update` | `destructive` | Update booking. |
| `brands.getBrand` | `duffel.api.brands.getBrand` | `read` | Get hotel brand. |
| `brands.list` | `duffel.api.brands.list` | `read` | List hotel brands. |
| `carsBookings.cancel` | `duffel.api.carsBookings.cancel` | `destructive` | Cancel a Booking. |
| `carsBookings.create` | `duffel.api.carsBookings.create` | `destructive` | Create a Booking. |
| `carsBookings.get` | `duffel.api.carsBookings.get` | `read` | Get a Booking. |
| `carsBookings.list` | `duffel.api.carsBookings.list` | `read` | List Bookings. |
| `carsBookings.update` | `duffel.api.carsBookings.update` | `destructive` | Update a Booking. |
| `carsQuotes.create` | `duffel.api.carsQuotes.create` | `write` | Prepare a quote for the selected car without making a booking. |
| `carsSearch.create` | `duffel.api.carsSearch.create` | `read` | Search available hire cars by time and location. |
| `cities.getCityById` | `duffel.api.cities.getCityById` | `read` | Get a single city. |
| `cities.list` | `duffel.api.cities.list` | `read` | List cities. |
| `customerUserGroups.create` | `duffel.api.customerUserGroups.create` | `destructive` | Create a Customer User Group. |
| `customerUserGroups.delete` | `duffel.api.customerUserGroups.delete` | `destructive` | Delete a customer user group and its membership. |
| `customerUserGroups.get` | `duffel.api.customerUserGroups.get` | `read` | Get a single customer user group. |
| `customerUserGroups.list` | `duffel.api.customerUserGroups.list` | `read` | List Customer User Groups. |
| `customerUserGroups.update` | `duffel.api.customerUserGroups.update` | `destructive` | Update a single customer user group. |
| `customerUsers.create` | `duffel.api.customerUsers.create` | `destructive` | Create a Customer User. |
| `customerUsers.get` | `duffel.api.customerUsers.get` | `read` | Get a single customer user. |
| `customerUsers.listCustomerUser` | `duffel.api.customerUsers.listCustomerUser` | `read` | List customer users. |
| `customerUsers.update` | `duffel.api.customerUsers.update` | `destructive` | Update a single customer user. |
| `loyaltyProgrammes.get` | `duffel.api.loyaltyProgrammes.get` | `read` | Get a single loyalty programme. |
| `loyaltyProgrammes.list` | `duffel.api.loyaltyProgrammes.list` | `read` | List loyalty programmes. |
| `negotiatedRates.create` | `duffel.api.negotiatedRates.create` | `destructive` | Creating a negotiated rate. |
| `negotiatedRates.deleteNegotiatedRate` | `duffel.api.negotiatedRates.deleteNegotiatedRate` | `destructive` | Delete a negotiated rate. |
| `negotiatedRates.getNegotiatedRate` | `duffel.api.negotiatedRates.getNegotiatedRate` | `read` | Get a negotiated rate. |
| `negotiatedRates.list` | `duffel.api.negotiatedRates.list` | `read` | List negotiated rates. |
| `negotiatedRates.updateNegotiatedRate` | `duffel.api.negotiatedRates.updateNegotiatedRate` | `destructive` | Update a negotiated rate. |
| `offerRequests.create` | `duffel.api.offerRequests.create` | `read` | Search flights. Duffel charges $0.005 per excess search above the 1,500 searches per booking allowance. |
| `offerRequests.get` | `duffel.api.offerRequests.get` | `read` | Get a single offer request. |
| `offerRequests.list` | `duffel.api.offerRequests.list` | `read` | List offer requests. |
| `offers.get` | `duffel.api.offers.get` | `read` | Get a single offer. |
| `offers.getUpsellOffers` | `duffel.api.offers.getUpsellOffers` | `read` | Get upsell offers for an offer. |
| `offers.list` | `duffel.api.offers.list` | `read` | List offers. |
| `offers.price` | `duffel.api.offers.price` | `read` | Price an offer with intended payment methods. |
| `offers.updateOfferPassengerById` | `duffel.api.offers.updateOfferPassengerById` | `write` | Update a single offer passenger. |
| `orderCancellations.confirm` | `duffel.api.orderCancellations.confirm` | `destructive` | Confirm an order cancellation. |
| `orderCancellations.create` | `duffel.api.orderCancellations.create` | `write` | Create a pending order cancellation. |
| `orderCancellations.get` | `duffel.api.orderCancellations.get` | `read` | Get a single order cancellation. |
| `orderCancellations.list` | `duffel.api.orderCancellations.list` | `read` | List order cancellations. |
| `orderChangeOffers.get` | `duffel.api.orderChangeOffers.get` | `read` | Get a single order change offer. |
| `orderChangeOffers.listForRequest` | `duffel.api.orderChangeOffers.listForRequest` | `read` | List order change offers. |
| `orderChangeRequests.create` | `duffel.api.orderChangeRequests.create` | `write` | Create an order change request. |
| `orderChangeRequests.get` | `duffel.api.orderChangeRequests.get` | `read` | Get a single order change request. |
| `orderChanges.confirm` | `duffel.api.orderChanges.confirm` | `destructive` | Confirm an order change. |
| `orderChanges.create` | `duffel.api.orderChanges.create` | `write` | Create a pending order change. |
| `orderChanges.get` | `duffel.api.orderChanges.get` | `read` | Get a single order change. |
| `orders.addServices` | `duffel.api.orders.addServices` | `destructive` | Add a service to an order. |
| `orders.create` | `duffel.api.orders.create` | `destructive` | Create a hold without payments or pay immediately with an instant order. Do not resubmit a confirmed or pending booking. |
| `orders.get` | `duffel.api.orders.get` | `read` | Get a single order. |
| `orders.list` | `duffel.api.orders.list` | `read` | List orders. |
| `orders.listAvailableServices` | `duffel.api.orders.listAvailableServices` | `read` | List available services for an order. |
| `orders.price` | `duffel.api.orders.price` | `read` | Price an order with an intended payment method. |
| `orders.update` | `duffel.api.orders.update` | `write` | Edit order metadata. Use orders.updateUsers to change access. |
| `orders.updateUsers` | `duffel.api.orders.updateUsers` | `destructive` | Replace the list of users who may manage this order. |
| `partialOfferRequests.create` | `duffel.api.partialOfferRequests.create` | `read` | Search flights. Duffel charges $0.005 per excess search above the 1,500 searches per booking allowance. |
| `partialOfferRequests.get` | `duffel.api.partialOfferRequests.get` | `read` | Get a single partial offer request. Supply selected_partial_offer[] as a list of offer IDs in slice order. |
| `partialOfferRequests.getPartialOfferRequestFaresById` | `duffel.api.partialOfferRequests.getPartialOfferRequestFaresById` | `read` | Get full offer fares for selected partial offers. Supply selected_partial_offer[] as a list of offer IDs in slice order. |
| `payments.create` | `duffel.api.payments.create` | `destructive` | Create a payment. |
| `payments.get` | `duffel.api.payments.get` | `read` | Get a single payment. |
| `payments.list` | `duffel.api.payments.list` | `read` | List payments. |
| `places.suggest` | `duffel.api.places.suggest` | `read` | List Place suggestions. |
| `quotes.create` | `duffel.api.quotes.create` | `write` | Create a quote for a rate. |
| `quotes.get` | `duffel.api.quotes.get` | `read` | Get quote. |
| `search.staysSearch` | `duffel.api.search.staysSearch` | `read` | Find accommodation by location and travel dates. Use a result ID with searchResult.fetchAllRates to see available rooms and rates. |
| `searchResult.fetchAllRates` | `duffel.api.searchResult.fetchAllRates` | `read` | Fetch all rates for a Stays search result. Use a rate ID to create a quote. |
| `seatMaps.list` | `duffel.api.seatMaps.list` | `read` | Get seat maps. |
| `webhookDeliveries.getWebhookDelivery` | `duffel.api.webhookDeliveries.getWebhookDelivery` | `read` | List webhook deliveries. |
| `webhookDeliveries.getWebhookDeliveryById` | `duffel.api.webhookDeliveries.getWebhookDeliveryById` | `read` | Get a single webhook delivery. |
| `webhookEvents.get` | `duffel.api.webhookEvents.get` | `read` | Get a single webhook event. |
| `webhookEvents.getWebhookEvent` | `duffel.api.webhookEvents.getWebhookEvent` | `read` | List webhook events. |
| `webhookEvents.redeliver` | `duffel.api.webhookEvents.redeliver` | `destructive` | Send an event to the webhook again. This may trigger another action. |
| `webhooks.create` | `duffel.api.webhooks.create` | `destructive` | Create a webhook. |
| `webhooks.delete` | `duffel.api.webhooks.delete` | `destructive` | Stop delivery and remove a webhook. |
| `webhooks.list` | `duffel.api.webhooks.list` | `read` | List webhooks. |
| `webhooks.ping` | `duffel.api.webhooks.ping` | `destructive` | Send a test event to a configured webhook. |
| `webhooks.update` | `duffel.api.webhooks.update` | `destructive` | Update a webhook. |

## Auth

Create a test token in the Duffel dashboard and set key to that token.

## Webhooks

Handles 21 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/duffel

## License

Apache-2.0
