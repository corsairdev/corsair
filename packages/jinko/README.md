# @corsair-dev/jinko

Search travel, assemble trips, and manage Jinko bookings.

## Install

```bash
pnpm add @corsair-dev/jinko
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.health` | `jinko.api.account.health` | `read` | Service health. |
| `bookings.commitExchange` | `jinko.api.bookings.commitExchange` | `destructive` | Commit a flight exchange. |
| `bookings.commitFlightRefund` | `jinko.api.bookings.commitFlightRefund` | `destructive` | Refund or void a booked flight (every ticket on the item) against a quote the customer accepted. |
| `bookings.commitHotelCancellation` | `jinko.api.bookings.commitHotelCancellation` | `destructive` | Cancel a hotel booking against a quote the customer accepted. |
| `bookings.get` | `jinko.api.bookings.get` | `read` | Retrieve booked item IDs and per-item servicing eligibility using the Jinko booking reference. |
| `bookings.getExchange` | `jinko.api.bookings.getExchange` | `read` | Check the status of an exchange. |
| `bookings.getFlightRefund` | `jinko.api.bookings.getFlightRefund` | `read` | Check how a flight refund or void ended. |
| `bookings.getHotelCancellation` | `jinko.api.bookings.getHotelCancellation` | `read` | Check how a hotel cancellation ended. |
| `bookings.listAncillaries` | `jinko.api.bookings.listAncillaries` | `read` | List the seats, bags and special requests that can be added to a ticketed booking. |
| `bookings.previewFlightRefund` | `jinko.api.bookings.previewFlightRefund` | `destructive` | Preview what cancelling a booked flight (every ticket on the item) would return to the customer. |
| `bookings.previewHotelCancellation` | `jinko.api.bookings.previewHotelCancellation` | `destructive` | Preview what cancelling a hotel booking would cost. |
| `bookings.priceExchange` | `jinko.api.bookings.priceExchange` | `destructive` | Price a specific exchange offer. |
| `bookings.shopExchange` | `jinko.api.bookings.shopExchange` | `destructive` | Shop for flight exchange alternatives. |
| `cars.commitCancellation` | `jinko.api.cars.commitCancellation` | `destructive` | Commit the previous preview’s quote_id after customer authorization. Set manual_ok when the preview requires manual handling. |
| `cars.getCancellation` | `jinko.api.cars.getCancellation` | `read` | Check the status of a car rental cancellation. |
| `cars.previewCancellation` | `jinko.api.cars.previewCancellation` | `destructive` | Preview the cost of cancelling a car rental booking. |
| `cars.search` | `jinko.api.cars.search` | `read` | Search live car rental offers. |
| `demand.getAudienceTrend` | `jinko.api.demand.getAudienceTrend` | `read` | Demand time series per traveler-type segment. |
| `demand.getDestinationTrend` | `jinko.api.demand.getDestinationTrend` | `read` | Demand time series for the top-N destinations. |
| `demand.getMarketTrend` | `jinko.api.demand.getMarketTrend` | `read` | Demand time series for the top-N source markets. |
| `demand.getTrend` | `jinko.api.demand.getTrend` | `read` | Demand time series for explicit origin/destination pairs. |
| `demand.listAudiences` | `jinko.api.demand.listAudiences` | `read` | Rank traveler audiences for a destination. |
| `demand.listDestinations` | `jinko.api.demand.listDestinations` | `read` | Rank the top destinations by travel demand. |
| `demand.listMarkets` | `jinko.api.demand.listMarkets` | `read` | Rank origin markets feeding a destination. |
| `discovery.cancelFlightAiSearch` | `jinko.api.discovery.cancelFlightAiSearch` | `destructive` | Cancel a flight AI search task. |
| `discovery.findDates` | `jinko.api.discovery.findDates` | `destructive` | Best date options for a route. |
| `discovery.findDestinations` | `jinko.api.discovery.findDestinations` | `read` | Discover travel destinations accessible from your departure airports. |
| `discovery.flightCalendar` | `jinko.api.discovery.flightCalendar` | `destructive` | Search flights between a known origin and destination for flexible dates. |
| `discovery.flightPriceAdvice` | `jinko.api.discovery.flightPriceAdvice` | `read` | Accept a flight with its current price for price advice. |
| `discovery.flightSchedule` | `jinko.api.discovery.flightSchedule` | `read` | Flights observed between two places on exact dates (no price). |
| `discovery.getFlightAiSearch` | `jinko.api.discovery.getFlightAiSearch` | `read` | Read a flight AI search task. |
| `discovery.lowestFare` | `jinko.api.discovery.lowestFare` | `read` | Cheapest fares for a fixed route + date. |
| `discovery.monitorPrice` | `jinko.api.discovery.monitorPrice` | `destructive` | Monitor price for a specific origin, destination, and dates pair. |
| `discovery.startFlightAiSearch` | `jinko.api.discovery.startFlightAiSearch` | `destructive` | Search flights from one sentence, with follow-ups. |
| `hotels.cancelAiSearch` | `jinko.api.hotels.cancelAiSearch` | `destructive` | Cancel a hotel AI search task. |
| `hotels.get` | `jinko.api.hotels.get` | `read` | Fetch rich metadata (gallery, facilities, policies, per-room details) for a single hotel. |
| `hotels.getAiSearch` | `jinko.api.hotels.getAiSearch` | `read` | Read a hotel AI search task. |
| `hotels.getPriceGuarantee` | `jinko.api.hotels.getPriceGuarantee` | `read` | Best Price Guarantee: read the result of a request. |
| `hotels.listReviews` | `jinko.api.hotels.listReviews` | `read` | Guest review summary and recent reviews for a single hotel. |
| `hotels.requestPriceGuarantee` | `jinko.api.hotels.requestPriceGuarantee` | `destructive` | Best Price Guarantee: ask for a hotel offer at a lower price found elsewhere. |
| `hotels.search` | `jinko.api.hotels.search` | `read` | Search live hotel inventory and rates. |
| `hotels.startAiSearch` | `jinko.api.hotels.startAiSearch` | `destructive` | Search hotels from one sentence, with follow-ups. |
| `trips.checkout` | `jinko.api.trips.checkout` | `destructive` | Create a hosted checkout link for the traveler to review and pay. |
| `trips.get` | `jinko.api.trips.get` | `read` | Fetch the full lifecycle state of a trip. |
| `trips.getPaymentAttempt` | `jinko.api.trips.getPaymentAttempt` | `read` | Read a payment attempt outcome. |
| `trips.listAncillaries` | `jinko.api.trips.listAncillaries` | `read` | List purchasable ancillaries for a trip (no checkout). |
| `trips.searchFlights` | `jinko.api.trips.searchFlights` | `destructive` | Get live flight pricing. |
| `trips.selectAncillaries` | `jinko.api.trips.selectAncillaries` | `write` | Select ancillaries (baggage, seats, meals) for a trip item. |
| `trips.update` | `jinko.api.trips.update` | `write` | Create and manage a trip: add or remove items and set travelers. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jinko

## License

Apache-2.0
