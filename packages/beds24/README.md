# @corsair-dev/beds24

Run hotels and holiday rentals with Beds24: read and change bookings, message guests, get offers and availability, set prices and restrictions, manage properties and channels, and take Stripe payments.

## Install

```bash
pnpm add @corsair-dev/beds24
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `beds24.api.account.get` | `read` | Get what the token may do: its scopes, the account it belongs to, how long it is valid and from which addresses. |
| `accounts.list` | `beds24.api.accounts.list` | `read` | List the account and its sub-accounts with their settings. |
| `accounts.update` | `beds24.api.accounts.update` | `destructive` | Change settings of an account, such as time zone, language, templates and which pages users see. |
| `airbnb.connectRoom` | `beds24.api.airbnb.connectRoom` | `destructive` | Connect an Airbnb listing to a room. Beds24 then sends prices and availability to Airbnb, as connect says. |
| `airbnb.disconnectRoom` | `beds24.api.airbnb.disconnectRoom` | `destructive` | Disconnect a room from Airbnb. Prices and availability are no longer kept in step. |
| `airbnb.importListing` | `beds24.api.airbnb.importListing` | `destructive` | Import an Airbnb listing as a new property, or into a property you have. connect decides whether Beds24 then controls the listing. |
| `airbnb.listListings` | `beds24.api.airbnb.listListings` | `read` | List the Airbnb listings of a connected user. |
| `airbnb.listReviews` | `beds24.api.airbnb.listReviews` | `read` | List guest reviews of a room from Airbnb, up to 100. |
| `airbnb.listUsers` | `beds24.api.airbnb.listUsers` | `read` | List the Airbnb users connected to the account. |
| `bookingcom.listReviews` | `beds24.api.bookingcom.listReviews` | `read` | List guest reviews of a property from Booking.com since a day, up to 100. |
| `bookingcom.report` | `beds24.api.bookingcom.report` | `destructive` | Report an invalid card, a no-show or a cancellation of a booking to Booking.com. |
| `bookings.changeStay` | `beds24.api.bookings.changeStay` | `destructive` | Change the status, dates, room, number of guests, price or invoice of bookings. status cancelled cancels a booking in Beds24 and opens its dates. A booking from a channel may still stand there: cancel it at the channel, or report it with bookingcom.report. masterId null takes a booking out of its group. An invoice line with only an id is deleted. actions.notifyGuest emails the guest. The auto actions of the account may message the guest. |
| `bookings.create` | `beds24.api.bookings.create` | `destructive` | Make bookings and close the dates. A room that is full is refused, unless actions.checkAvailability is false. Give the price, because Beds24 does not calculate it. actions.notifyGuest emails a confirmation. The auto actions of the account may message the guest. |
| `bookings.delete` | `beds24.api.bookings.delete` | `destructive` | Delete bookings for good. To cancel one and keep it, use bookings.changeStay with status cancelled. |
| `bookings.deleteInfoItem` | `beds24.api.bookings.deleteInfoItem` | `destructive` | Delete an info item of a booking. |
| `bookings.list` | `beds24.api.bookings.list` | `read` | List bookings, or filter by property, room, guest, channel, status or date. Only upcoming bookings come back unless you filter. Guest details need the scope bookings-personal, prices need bookings-financial. |
| `bookings.update` | `beds24.api.bookings.update` | `write` | Change guest details, notes, flags or info items of bookings. Only what you send changes. For dates, room, status, number of guests, prices or the invoice use bookings.changeStay. The auto actions of the account may message the guest. |
| `calendar.list` | `beds24.api.calendar.list` | `read` | List prices, free units, minimum stay and closed days of rooms by day. Without any include option, prices, free units, minimum stay and overrides come back. |
| `calendar.update` | `beds24.api.calendar.update` | `destructive` | Set prices, free units, minimum and maximum stay, closed days or limits per channel for ranges of days. It replaces these values and goes out to the connected channels. null removes a value, such as a price or a minimum stay. For multiplier Beds24 does not say whether a range sent without it goes back to 1, so send it again. override blackout closes days, and none opens them again with as many free units as possible unless you send numAvail. |
| `channels.getSettings` | `beds24.api.channels.getSettings` | `read` | Get the settings of the Airbnb, Vrbo and iCal connections of a property. Calendar links are private, so each is shown only as far as its host. |
| `channels.updateSettings` | `beds24.api.channels.updateSettings` | `destructive` | Change the settings of Airbnb, Vrbo or iCal for properties and rooms, such as price multiplier, cancellation policy and whether a listing is published. |
| `fixedPrices.create` | `beds24.api.fixedPrices.create` | `destructive` | Add fixed prices to rooms, up to 100 for each room. They can go live on the booking page and the channels at once. |
| `fixedPrices.list` | `beds24.api.fixedPrices.list` | `read` | List fixed prices with their dates and rules. |
| `fixedPrices.update` | `beds24.api.fixedPrices.update` | `destructive` | Change fixed prices. It changes what guests pay for new bookings. |
| `inventory.listAvailability` | `beds24.api.inventory.listAvailability` | `read` | List on which days rooms can be booked. |
| `inventory.listOffers` | `beds24.api.inventory.listOffers` | `read` | Calculate the price of a stay for rooms or properties, with how many units are free. |
| `inventory.listUnitBookings` | `beds24.api.inventory.listUnitBookings` | `read` | List on which days each unit of a room has bookings. Beds24 marks this call as beta. |
| `invoices.list` | `beds24.api.invoices.list` | `read` | List the invoices of bookings. Beds24 marks this call as alpha. |
| `messages.addNote` | `beds24.api.messages.addNote` | `write` | Add an internal note to the messages of a booking. |
| `messages.list` | `beds24.api.messages.list` | `read` | List messages with guests and channels, internal notes and system messages. source says who wrote it. |
| `messages.send` | `beds24.api.messages.send` | `destructive` | Send a message to the guest of a booking through its channel, such as Airbnb or Booking.com. It does not work for bookings made on your own booking page. |
| `messages.setAllRead` | `beds24.api.messages.setAllRead` | `write` | Mark all messages of the given bookings, rooms or properties as read or unread. |
| `messages.setRead` | `beds24.api.messages.setRead` | `write` | Mark a message as read or unread. |
| `payments.capture` | `beds24.api.payments.capture` | `destructive` | Take an amount that was reserved on a card. amount is in whole units: 200 is 200.00 EUR, while payments.listCharges shows it as 20000. |
| `payments.charge` | `beds24.api.payments.charge` | `destructive` | Charge a saved card of a booking through Stripe. amount is in whole units: 200 is 200.00 EUR. |
| `payments.createCheckout` | `beds24.api.payments.createCheckout` | `destructive` | Create a Stripe checkout where the guest pays for a booking by card. The payment goes on the invoice of the booking. unit_amount is in the smallest unit of the currency: 20000 is 200.00 EUR. |
| `payments.detachCard` | `beds24.api.payments.detachCard` | `destructive` | Remove a saved card from a booking. It can no longer be charged. |
| `payments.listCards` | `beds24.api.payments.listCards` | `read` | List the cards saved in Stripe for a booking. |
| `payments.listCharges` | `beds24.api.payments.listCharges` | `read` | List the Stripe charges of a booking. Their amounts are in the smallest unit of the currency, so 20000 is 200.00 EUR, while payments.charge, refund and capture take 200. |
| `payments.refund` | `beds24.api.payments.refund` | `destructive` | Pay back a Stripe charge of a booking. amount is in whole units: 200 is 200.00 EUR, while payments.listCharges shows that charge as 20000. |
| `payments.release` | `beds24.api.payments.release` | `destructive` | Release an amount that was reserved on a card, without taking it. |
| `properties.create` | `beds24.api.properties.create` | `destructive` | Add properties. Beds24 can charge for each property and room. |
| `properties.list` | `beds24.api.properties.list` | `read` | List properties with their rooms and settings. The include options add texts, offers, price rules, upsell items and units. |
| `properties.update` | `beds24.api.properties.update` | `destructive` | Change properties, their rooms, offers, price rules, booking rules or payment settings. Records inside with an id are changed, those without one are added, and those with only an id are deleted. Always send the property id. |

## Auth

In Beds24, open Settings > Marketplace > API and generate an invite code with the scopes you need. Then open https://beds24.com/api/v2, run GET /authentication/setup with that code and copy the refreshToken from the reply. To give read access only, use a long life token from the same page instead.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/beds24

## License

Apache-2.0
