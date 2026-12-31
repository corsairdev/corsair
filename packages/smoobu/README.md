# @corsair-dev/smoobu

Run holiday rentals with Smoobu: read bookings, guests and messages, make, change and cancel bookings, check availability, set prices and minimum stays, and message guests.

## Install

```bash
pnpm add @corsair-dev/smoobu
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `smoobu.api.account.get` | `read` | Get the Smoobu user behind this sign-in. The id is the customerId for availability.check. |
| `addons.list` | `smoobu.api.addons.list` | `read` | List the add-ons guests can book, such as towels. calculationType is 0 per booking, 1 per person, 2 per night, 3 per person and night. whereVisible is 1 for the booking tool, 2 for the guest app, otherwise both. |
| `addons.listForApartment` | `smoobu.api.addons.listForApartment` | `read` | List the add-ons of one apartment. |
| `apartments.get` | `smoobu.api.apartments.get` | `read` | Get one apartment with its address, rooms, equipment and price range. |
| `apartments.list` | `smoobu.api.apartments.list` | `read` | List your apartments with their ids and names. |
| `availability.check` | `smoobu.api.availability.check` | `read` | Check which apartments are free for a stay and what it costs. For the others errorMessages says why not: 400 too many guests, 401 stay too short, 402 no arrival on that day, 403 too close to today, 404 too little time between bookings. It does not reserve anything. |
| `bookings.cancel` | `smoobu.api.bookings.cancel` | `destructive` | Cancel a booking. It stays in Smoobu as a cancelled booking, and its dates open again. The account's automations may message the guest. |
| `bookings.create` | `smoobu.api.bookings.create` | `destructive` | Make a booking. Smoobu closes the dates on the connected channels. The account's automations may message the guest. It is refused when the apartment is taken. Check with availability.check first. |
| `bookings.get` | `smoobu.api.bookings.get` | `read` | Get one booking with its guest, times, notes and price. |
| `bookings.list` | `smoobu.api.bookings.list` | `read` | List bookings, or filter by stay, arrival, departure, creation or change date, and by apartment. Cancelled bookings come only with showCancellation. |
| `bookings.listPlaceholders` | `smoobu.api.bookings.listPlaceholders` | `read` | List all placeholders of a booking with their values, as message templates fill them in. |
| `bookings.setPrice` | `smoobu.api.bookings.setPrice` | `destructive` | Set the price, prepayment or deposit of a booking, or mark one as paid or open. Only what you send changes. The account's automations may message the guest. |
| `bookings.update` | `smoobu.api.bookings.update` | `write` | Change the times, notes, guest details or number of guests of a booking. Only what you send changes. This call has no field for the dates or the apartment. For prices use bookings.setPrice. The account's automations may message the guest. |
| `guests.get` | `smoobu.api.guests.get` | `read` | Get one guest with their contacts, address, notes and bookings. |
| `guests.list` | `smoobu.api.guests.list` | `read` | List guests with their contacts and bookings, or search them. |
| `messages.list` | `smoobu.api.messages.list` | `read` | List the messages of a booking. type 1 came in, type 2 was sent. |
| `messages.listThreads` | `smoobu.api.messages.listThreads` | `read` | List conversations with guests, each with its latest message, and the number of unread messages. |
| `messages.sendToGuest` | `smoobu.api.messages.sendToGuest` | `destructive` | Send a message to the guest of a booking. |
| `messages.sendToHost` | `smoobu.api.messages.sendToHost` | `destructive` | Send a message to the host, the Smoobu user, in the conversation of a booking. internal true hides it from the guest, false shows it to them too. |
| `placeholders.create` | `smoobu.api.placeholders.create` | `write` | Create a placeholder for message templates. |
| `placeholders.delete` | `smoobu.api.placeholders.delete` | `destructive` | Delete one of your own placeholders. Check first that no message template uses it. |
| `placeholders.get` | `smoobu.api.placeholders.get` | `read` | Get one of your own placeholders. |
| `placeholders.list` | `smoobu.api.placeholders.list` | `read` | List your own placeholders for message templates. |
| `placeholders.update` | `smoobu.api.placeholders.update` | `write` | Change a placeholder. Messages that use it show the new text to guests. Send type and foreignId again when it has them, because Smoobu does not say what happens to values left out. |
| `placeholderTranslations.create` | `smoobu.api.placeholderTranslations.create` | `write` | Add a translation of a placeholder. Messages in that language show it to guests. |
| `placeholderTranslations.delete` | `smoobu.api.placeholderTranslations.delete` | `destructive` | Delete a translation of a placeholder. Messages then show the default text. |
| `placeholderTranslations.get` | `smoobu.api.placeholderTranslations.get` | `read` | Get one translation of a placeholder. |
| `placeholderTranslations.list` | `smoobu.api.placeholderTranslations.list` | `read` | List the translations of a placeholder. |
| `placeholderTranslations.update` | `smoobu.api.placeholderTranslations.update` | `write` | Change a translation of a placeholder. Messages in that language show the new text to guests. |
| `priceElements.create` | `smoobu.api.priceElements.create` | `destructive` | Add a line, such as a fee or a discount, to the price of a booking. It can change what the guest owes. |
| `priceElements.delete` | `smoobu.api.priceElements.delete` | `destructive` | Delete a line of the price of a booking. It can change what the guest owes. |
| `priceElements.get` | `smoobu.api.priceElements.get` | `read` | Get one line of the price of a booking. |
| `priceElements.list` | `smoobu.api.priceElements.list` | `read` | List the lines that make up the price of a booking. |
| `priceElements.update` | `smoobu.api.priceElements.update` | `destructive` | Change a line of the price of a booking. It can change what the guest owes. Send every value, because Smoobu does not say what happens to those left out. |
| `rates.list` | `smoobu.api.rates.list` | `read` | List the price, minimum stay and free units of apartments for each day. available 0 means that the day is taken. |
| `rates.update` | `smoobu.api.rates.update` | `destructive` | Set the price or the minimum stay of apartments for days or ranges. It replaces the values of those days, and Smoobu passes them on to every channel with price sync. Smoobu does not say whether a price sent alone keeps the minimum stay, so read rates.list first and send both. |
| `webhooks.create` | `smoobu.api.webhooks.create` | `destructive` | Send all events of the account to an address: new, changed and cancelled bookings with guest details, prices, and notices of messages. Smoobu does not sign them. |
| `webhooks.delete` | `smoobu.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets no more events. |
| `webhooks.get` | `smoobu.api.webhooks.get` | `read` | Get one webhook. Its address is shown only as far as its host. |
| `webhooks.list` | `smoobu.api.webhooks.list` | `read` | List the addresses that get the events of the account, each only as far as its host. |
| `webhooks.update` | `smoobu.api.webhooks.update` | `destructive` | Send the events of a webhook to another address. |

## Auth

In Smoobu, open Settings > Advanced > API Keys and choose Create API Key. Tick Guest Data (PII) if guest names, emails and phone numbers should come through. Then choose Generate Secret and copy the key and the secret, which is shown only once.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/smoobu

## License

Apache-2.0
