# @corsair-dev/duffel

Look up airlines and airports, search Duffel flight offers, book stays, manage orders and payments and receive signed travel events.

## Install

```bash
pnpm add @corsair-dev/duffel
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accommodation.getAccommodation` | `duffel.api.accommodation.getAccommodation` | `read` | Get accommodation. |
| `accommodation.getAccommodationSuggestions` | `duffel.api.accommodation.getAccommodationSuggestions` | `destructive` | Search for accommodation suggestions. |
| `accommodation.listAccommodation` | `duffel.api.accommodation.listAccommodation` | `read` | List accommodation. |
| `aircraft.getAircraft` | `duffel.api.aircraft.getAircraft` | `read` | List aircraft. |
| `aircraft.getAircraftById` | `duffel.api.aircraft.getAircraftById` | `read` | Get a single aircraft. |
| `airlineInitiatedChanges.acceptAirlineInitiatedChanges` | `duffel.api.airlineInitiatedChanges.acceptAirlineInitiatedChanges` | `destructive` | Accept the airline-initiated change. |
| `airlineInitiatedChanges.getAirlineInitiatedChanges` | `duffel.api.airlineInitiatedChanges.getAirlineInitiatedChanges` | `read` | List airline-initiated changes. |
| `airlineInitiatedChanges.updateAirlineInitiatedChanges` | `duffel.api.airlineInitiatedChanges.updateAirlineInitiatedChanges` | `destructive` | Update an airline-initiated change. |
| `airlines.getAirlineById` | `duffel.api.airlines.getAirlineById` | `read` | Get a single airline. |
| `airlines.getAirlines` | `duffel.api.airlines.getAirlines` | `read` | List airlines. |
| `airports.getAirportById` | `duffel.api.airports.getAirportById` | `read` | Get a single airport. |
| `airports.getAirports` | `duffel.api.airports.getAirports` | `read` | List airports. |
| `bookings.cancelBooking` | `duffel.api.bookings.cancelBooking` | `destructive` | Cancel booking. |
| `bookings.createBooking` | `duffel.api.bookings.createBooking` | `destructive` | Creating a booking. |
| `bookings.getBooking` | `duffel.api.bookings.getBooking` | `read` | Get booking. |
| `bookings.listBookings` | `duffel.api.bookings.listBookings` | `read` | List bookings. |
| `bookings.updateBooking` | `duffel.api.bookings.updateBooking` | `destructive` | Update booking. |
| `loyaltyProgrammes.getLoyaltyProgrammeById` | `duffel.api.loyaltyProgrammes.getLoyaltyProgrammeById` | `read` | Get a single loyalty programme. |
| `loyaltyProgrammes.getLoyaltyProgrammes` | `duffel.api.loyaltyProgrammes.getLoyaltyProgrammes` | `read` | List loyalty programmes. |
| `offerRequests.createOfferRequest` | `duffel.api.offerRequests.createOfferRequest` | `destructive` | Create an offer request. |
| `offerRequests.getOfferRequestById` | `duffel.api.offerRequests.getOfferRequestById` | `read` | Get a single offer request. |
| `offerRequests.getOfferRequests` | `duffel.api.offerRequests.getOfferRequests` | `read` | List offer requests. |
| `offers.getOfferById` | `duffel.api.offers.getOfferById` | `read` | Get a single offer. |
| `offers.getOffers` | `duffel.api.offers.getOffers` | `read` | List offers. |
| `offers.getUpsellOffers` | `duffel.api.offers.getUpsellOffers` | `destructive` | Get upsell offers for an offer. |
| `offers.priceOffer` | `duffel.api.offers.priceOffer` | `destructive` | Price an offer with intended payment methods. |
| `offers.updateOfferPassengerById` | `duffel.api.offers.updateOfferPassengerById` | `destructive` | Update a single offer passenger. |
| `orderCancellations.confirmOrderCancellation` | `duffel.api.orderCancellations.confirmOrderCancellation` | `destructive` | Confirm an order cancellation. |
| `orderCancellations.createOrderCancellation` | `duffel.api.orderCancellations.createOrderCancellation` | `destructive` | Create a pending order cancellation. |
| `orderCancellations.getOrderCancellationById` | `duffel.api.orderCancellations.getOrderCancellationById` | `read` | Get a single order cancellation. |
| `orderCancellations.getOrderCancellations` | `duffel.api.orderCancellations.getOrderCancellations` | `read` | List order cancellations. |
| `orderChangeOffers.getOrderChangeOfferById` | `duffel.api.orderChangeOffers.getOrderChangeOfferById` | `read` | Get a single order change offer. |
| `orderChangeOffers.getOrderChangeOffersByOrderChangeRequestId` | `duffel.api.orderChangeOffers.getOrderChangeOffersByOrderChangeRequestId` | `read` | List order change offers. |
| `orderChangeRequests.createOrderChangeRequest` | `duffel.api.orderChangeRequests.createOrderChangeRequest` | `destructive` | Create an order change request. |
| `orderChangeRequests.getOrderChangeRequestById` | `duffel.api.orderChangeRequests.getOrderChangeRequestById` | `read` | Get a single order change request. |
| `orderChanges.confirmOrderChange` | `duffel.api.orderChanges.confirmOrderChange` | `destructive` | Confirm an order change. |
| `orderChanges.createOrderChange` | `duffel.api.orderChanges.createOrderChange` | `destructive` | Create a pending order change. |
| `orderChanges.getOrderChangeById` | `duffel.api.orderChanges.getOrderChangeById` | `read` | Get a single order change. |
| `orders.createOrder` | `duffel.api.orders.createOrder` | `destructive` | Create an order. |
| `orders.createOrderServices` | `duffel.api.orders.createOrderServices` | `destructive` | Add a service to an order. |
| `orders.getOrderAvailableServices` | `duffel.api.orders.getOrderAvailableServices` | `read` | List available services for an order. |
| `orders.getOrderById` | `duffel.api.orders.getOrderById` | `read` | Get a single order. |
| `orders.getOrders` | `duffel.api.orders.getOrders` | `read` | List orders. |
| `orders.priceOrder` | `duffel.api.orders.priceOrder` | `destructive` | Price an order with an intended payment method. |
| `orders.updateOrderById` | `duffel.api.orders.updateOrderById` | `destructive` | Update a single order. |
| `payments.createPayment` | `duffel.api.payments.createPayment` | `destructive` | Create a payment. |
| `payments.getPaymentById` | `duffel.api.payments.getPaymentById` | `read` | Get a single payment. |
| `payments.getPayments` | `duffel.api.payments.getPayments` | `read` | List payments. |
| `places.getPlaceSuggestions` | `duffel.api.places.getPlaceSuggestions` | `read` | List Place suggestions. |
| `quotes.createQuote` | `duffel.api.quotes.createQuote` | `destructive` | Create a quote for a rate. |
| `quotes.getQuote` | `duffel.api.quotes.getQuote` | `read` | Get quote. |
| `seatMaps.getSeatMaps` | `duffel.api.seatMaps.getSeatMaps` | `read` | Get seat maps. |
| `webhooks.createWebhook` | `duffel.api.webhooks.createWebhook` | `destructive` | Create a webhook. |
| `webhooks.getWebhook` | `duffel.api.webhooks.getWebhook` | `read` | List webhooks. |
| `webhooks.updateWebhook` | `duffel.api.webhooks.updateWebhook` | `destructive` | Update a webhook. |

## Auth

Create a test token in the Duffel dashboard and set key to that token.

## Webhooks

Handles 21 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/duffel

## License

Apache-2.0
