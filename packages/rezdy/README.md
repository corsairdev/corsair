# @corsair-dev/rezdy

Run tour and activity bookings with Rezdy: check availability, quote, make and cancel bookings, and manage products, sessions, customers, extras, pickups, rates and check-ins.

## Install

```bash
pnpm add @corsair-dev/rezdy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `availability.create` | `rezdy.api.availability.create` | `destructive` | Open a new session of a product for booking. Only for products that use inventory. Without priceOptions it takes the prices of the product. |
| `availability.delete` | `rezdy.api.availability.delete` | `destructive` | Delete one session. |
| `availability.list` | `rezdy.api.availability.list` | `read` | List the sessions of products in a time range, with free seats and prices. A session shared by several products has prices for all of them: use the ones with your productCode. |
| `availability.update` | `rezdy.api.availability.update` | `destructive` | Change the seats or prices of one session. |
| `availability.updateRange` | `rezdy.api.availability.updateRange` | `destructive` | Change the seats or prices of all sessions of one product that start in a time range of up to a week. seatsAvailable 0 closes them for booking. When both are given, seatsAvailable wins over seats. priceOptions override the prices of the product. |
| `bookings.cancel` | `rezdy.api.bookings.cancel` | `destructive` | Cancel a booking. A booking with an automated payment is refunded too. sendNotifications says whether the customer gets an email. |
| `bookings.create` | `rezdy.api.bookings.create` | `destructive` | Make a booking. Check it with bookings.quote first. With sendNotifications true, Rezdy emails the customer a confirmation and sends the other messages the supplier has set up. A creditCard token is charged. payments only records money that was paid elsewhere. |
| `bookings.get` | `rezdy.api.bookings.get` | `read` | Get one booking with its customer, items, participants and payments. |
| `bookings.list` | `rezdy.api.bookings.list` | `read` | List bookings, or search by customer, product, tour time or change time. |
| `bookings.quote` | `rezdy.api.bookings.quote` | `read` | Check a booking and get its prices and totals. It does not reserve any seat. |
| `bookings.update` | `rezdy.api.bookings.update` | `destructive` | Change the customer, fields, participants, pickup or agent notes of a booking that is paid by hand. Read it with bookings.get, change it and send the whole booking back in the same order: Rezdy deletes what is missing: customer details, fields, resellerComments, resellerReference and pickupLocation. The booking is read first, and the update is refused when it leaves out one of these that has a value. Send null to clear it. Rezdy has no check for changes somebody else made in between, so read it right before. It sends the same emails as a change in Rezdy. |
| `categories.addProduct` | `rezdy.api.categories.addProduct` | `write` | Add a product to a category. |
| `categories.get` | `rezdy.api.categories.get` | `read` | Get one category. |
| `categories.list` | `rezdy.api.categories.list` | `read` | List categories of products. |
| `categories.listProducts` | `rezdy.api.categories.listProducts` | `read` | List the products in a category. |
| `categories.removeProduct` | `rezdy.api.categories.removeProduct` | `write` | Take a product out of a category. The product stays. |
| `checkins.clearItem` | `rezdy.api.checkins.clearItem` | `write` | Take the check-in or no show mark off one item of a booking. |
| `checkins.clearSession` | `rezdy.api.checkins.clearSession` | `destructive` | Take the check-in and no show marks off everyone in a session. |
| `checkins.getItem` | `rezdy.api.checkins.getItem` | `read` | See whether everyone on one item of a booking is checked in. |
| `checkins.getSession` | `rezdy.api.checkins.getSession` | `read` | See whether everyone in a session is checked in. |
| `checkins.setItem` | `rezdy.api.checkins.setItem` | `write` | Mark one item of a booking as checked in (true) or as a no show (false). |
| `checkins.setSession` | `rezdy.api.checkins.setSession` | `destructive` | Mark everyone in a session as checked in (true) or as a no show (false). It replaces the marks of single bookings. |
| `companies.getByAlias` | `rezdy.api.companies.getByAlias` | `read` | Get a company by its alias, the first part of its booking address, such as demo in demo.rezdy.com. An alias can change. |
| `companies.getByName` | `rezdy.api.companies.getByName` | `read` | Get a company by its full name. |
| `customers.create` | `rezdy.api.customers.create` | `write` | Add a customer, without any consent to marketing. |
| `customers.delete` | `rezdy.api.customers.delete` | `destructive` | Delete a customer. |
| `customers.get` | `rezdy.api.customers.get` | `read` | Get one customer. |
| `customers.list` | `rezdy.api.customers.list` | `read` | List customers, or search by name, company or email. |
| `extras.create` | `rezdy.api.extras.create` | `write` | Create an extra, which products can then offer. |
| `extras.delete` | `rezdy.api.extras.delete` | `destructive` | Delete an extra. |
| `extras.get` | `rezdy.api.extras.get` | `read` | Get one extra. |
| `extras.list` | `rezdy.api.extras.list` | `read` | List extras, the add-ons of products, or search by name. |
| `extras.update` | `rezdy.api.extras.update` | `destructive` | Change an extra or its price. Rezdy does not say what happens to a name, description or price that is left out, so read it with extras.get and send all of them. Its id can change, so take the new one from the reply. |
| `pickups.create` | `rezdy.api.pickups.create` | `write` | Create a pickup list, which products can then use. |
| `pickups.delete` | `rezdy.api.pickups.delete` | `destructive` | Delete a pickup list. |
| `pickups.get` | `rezdy.api.pickups.get` | `read` | Get one pickup list with its places. |
| `pickups.list` | `rezdy.api.pickups.list` | `read` | List pickup lists, or search by the name of a list or place. |
| `pickups.update` | `rezdy.api.pickups.update` | `destructive` | Replace a pickup list. Places you leave out are removed, so send all of them. |
| `products.addImage` | `rezdy.api.products.addImage` | `write` | Add an image to a product, from content or an https address. |
| `products.create` | `rezdy.api.products.create` | `destructive` | Create a product with its prices. Rezdy does not say that a new product starts hidden, so it may be bookable at once. |
| `products.delete` | `rezdy.api.products.delete` | `destructive` | Delete a product. |
| `products.deleteImage` | `rezdy.api.products.deleteImage` | `destructive` | Delete an image of a product. |
| `products.get` | `rezdy.api.products.get` | `read` | Get one product with its price options, extras, booking fields and taxes. |
| `products.list` | `rezdy.api.products.list` | `read` | List your own products, or search by name or code. |
| `products.listMarketplace` | `rezdy.api.products.listMarketplace` | `read` | List products of other suppliers that an agent can book. |
| `products.listPickups` | `rezdy.api.products.listPickups` | `read` | List the pickup places of a product. |
| `products.update` | `rezdy.api.products.update` | `destructive` | Change a product. Price options and booking fields you leave out of their lists are removed. sessionUpdateMode decides what happens to sessions: PRODUCT_ONLY keeps their prices and seats, PRODUCT_AND_SESSIONS replaces their prices and resets the seats of future sessions without bookings. |
| `rates.get` | `rezdy.api.rates.get` | `read` | Get one rate with its products and commissions. |
| `rates.list` | `rezdy.api.rates.list` | `read` | List the rates that set what agents earn, or search by rate name or product. |
| `rates.removeProduct` | `rezdy.api.rates.removeProduct` | `destructive` | Take a product out of a rate, so agents no longer earn this commission on it. |
| `rates.setProduct` | `rezdy.api.rates.setProduct` | `destructive` | Add a product to a rate with the commission agents earn on it. |
| `resources.assign` | `rezdy.api.resources.assign` | `write` | Assign a resource to a session. |
| `resources.list` | `rezdy.api.resources.list` | `read` | List resources, such as guides, boats and vehicles. |
| `resources.listForSession` | `rezdy.api.resources.listForSession` | `read` | List the resources of a session. |
| `resources.listSessions` | `rezdy.api.resources.listSessions` | `read` | List the sessions a resource is assigned to. |
| `resources.unassign` | `rezdy.api.resources.unassign` | `write` | Take a resource off a session. |
| `vouchers.get` | `rezdy.api.vouchers.get` | `read` | Get one voucher with its value and status. |
| `vouchers.list` | `rezdy.api.vouchers.list` | `read` | List vouchers and gift cards, or search by code. |

## Auth

In Rezdy, open Integrations > Rezdy API and choose Request API Key. If you do not see that menu, ask support@rezdy.com for it.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/rezdy

## License

Apache-2.0
