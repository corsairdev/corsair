# @corsair-dev/aryeo

Run a real estate photography business in Aryeo: orders, appointments, listings, customers, payments and team schedules.

## Install

```bash
pnpm add @corsair-dev/aryeo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.create` | `aryeo.api.addresses.create` | `write` | Save an address for an order or a listing. |
| `addresses.get` | `aryeo.api.addresses.get` | `read` | Read one address. |
| `addresses.update` | `aryeo.api.addresses.update` | `destructive` | Correct an address. Every order, listing and appointment that uses it changes too: the property website shows the new address, and a booked photographer goes to it. Aryeo does not say that anybody is told. For another place, make a new address with addresses.create. |
| `appointments.accept` | `aryeo.api.appointments.accept` | `destructive` | Accept an appointment that was offered to a team member. |
| `appointments.cancel` | `aryeo.api.appointments.cancel` | `destructive` | Cancel an appointment. |
| `appointments.checkAvailability` | `aryeo.api.appointments.checkAvailability` | `read` | Check whether a team member is free at the time of an appointment. |
| `appointments.create` | `aryeo.api.appointments.create` | `destructive` | Book an appointment for an order. Check scheduling.listTimeslots first. The team and the customer get a message when you say so. |
| `appointments.decline` | `aryeo.api.appointments.decline` | `destructive` | Decline an appointment that was offered to a team member. The reason has to be one of those the company set up. |
| `appointments.deleteDraft` | `aryeo.api.appointments.deleteDraft` | `destructive` | Delete a draft appointment. |
| `appointments.get` | `aryeo.api.appointments.get` | `read` | Read one appointment. |
| `appointments.get3dHomeLink` | `aryeo.api.appointments.get3dHomeLink` | `read` | Read the link with which the photographer starts the Zillow 3D Home tour of an appointment. |
| `appointments.list` | `aryeo.api.appointments.list` | `read` | List the appointments. Without statuses only scheduled ones come back. |
| `appointments.postpone` | `aryeo.api.appointments.postpone` | `destructive` | Take the time off an appointment until a new one is found. |
| `appointments.reschedule` | `aryeo.api.appointments.reschedule` | `destructive` | Move an appointment to another time. |
| `appointments.schedule` | `aryeo.api.appointments.schedule` | `destructive` | Give an appointment that has no time yet its time and its team. |
| `appointments.setItems` | `aryeo.api.appointments.setItems` | `destructive` | Replace the order items that are done at an appointment. Items that are not in the list come off. Aryeo does not say whether anybody gets a message: appointments.update can change the items too, and asks for it. |
| `appointments.update` | `aryeo.api.appointments.update` | `destructive` | Change the team, items, time or length of an appointment. The lists replace the saved ones. appointments.reschedule is the usual way to move one. |
| `coupons.list` | `aryeo.api.coupons.list` | `read` | List the coupons. |
| `customers.addCredit` | `aryeo.api.customers.addCredit` | `destructive` | Give a customer credit for later orders, or take credit away with type debit. The amount is in cents. |
| `customers.create` | `aryeo.api.customers.create` | `destructive` | Create a customer who can sign in and order. With customer_team_id they join that team and see its orders. Aryeo has activation emails for customers and does not say whether this sends one. |
| `customers.createUser` | `aryeo.api.customers.createUser` | `destructive` | Create a person who can sign in as a customer, in an existing team or a new one. An admin of a team can manage it. Aryeo has activation emails for customers and does not say whether this sends one. |
| `customers.list` | `aryeo.api.customers.list` | `read` | List the customers: agents and teams who order. Search them by name, email or phone. |
| `customers.listUsers` | `aryeo.api.customers.listUsers` | `read` | List the people behind the customers, with their teams and pricing plans. |
| `customerTeams.addAffiliateMember` | `aryeo.api.customerTeams.addAffiliateMember` | `destructive` | Add a person to the customer team with this affiliate ID. They can then see and place orders of the team. |
| `customerTeams.addTag` | `aryeo.api.customerTeams.addTag` | `write` | Put a tag on a customer team. Take one from Aryeo by tag_id, or make a new one with tag. |
| `customerTeams.getMember` | `aryeo.api.customerTeams.getMember` | `read` | Read one member of a customer team. |
| `customerTeams.listMembers` | `aryeo.api.customerTeams.listMembers` | `read` | List the members of a customer team. |
| `customerTeams.removeTag` | `aryeo.api.customerTeams.removeTag` | `write` | Take a tag off a customer team. The tag itself stays in Aryeo. |
| `customerTeams.setTags` | `aryeo.api.customerTeams.setTags` | `destructive` | Replace all tags of a customer team. Tags that are not in the list come off, and an empty list takes all of them off. |
| `listings.create` | `aryeo.api.listings.create` | `write` | Create a listing for an address, to which photos and videos can be added in Aryeo. |
| `listings.get` | `aryeo.api.listings.get` | `read` | Read one listing. Use include for its images, videos, floor plans, orders and agents. |
| `listings.getFloorPlan` | `aryeo.api.listings.getFloorPlan` | `read` | Read the CubiCasa floor plan data of a listing. |
| `listings.getStats` | `aryeo.api.listings.getStats` | `read` | Read how often a listing was viewed. |
| `listings.list` | `aryeo.api.listings.list` | `read` | List the listings, and search them by address, agent, status, price or size. |
| `listings.searchDetails` | `aryeo.api.listings.searchDetails` | `read` | Look up public facts about the property of a listing, such as rooms and size. |
| `listings.update` | `aryeo.api.listings.update` | `destructive` | Change the title, description, size, rooms, MLS number or type of a listing. The property website shows it. Aryeo does not say whether fields you leave out stay, so read the listing first and send all of these that it should keep. listings.updateStatus changes status and price. |
| `listings.updateStatus` | `aryeo.api.listings.updateStatus` | `destructive` | Change the status, price, address, showcase or draft state of a listing. The property website shows it at once. |
| `orderForms.createSession` | `aryeo.api.orderForms.createSession` | `destructive` | Prepare a filled-in order form and get its link. The link opens without a sign-in and shows the data of the customer, so give it only to them. Nobody gets a message, and nothing is ordered until they send the form. |
| `orderForms.list` | `aryeo.api.orderForms.list` | `read` | List the order forms that customers book with. |
| `orderItems.create` | `aryeo.api.orderItems.create` | `destructive` | Add an item to an order. The customer owes more. Take it from a product variant, or give title, subtitle, description and unit_price_amount for a custom one. Amounts are in cents. |
| `orderItems.delete` | `aryeo.api.orderItems.delete` | `destructive` | Take an item off an order. The customer owes less. |
| `orderItems.get` | `aryeo.api.orderItems.get` | `read` | Read one item of an order. |
| `orderItems.listPayDefaults` | `aryeo.api.orderItems.listPayDefaults` | `read` | List what the team members would be paid for an order item. |
| `orderItems.update` | `aryeo.api.orderItems.update` | `destructive` | Change an item of an order. A new quantity or price changes what the customer owes. Amounts are in cents. |
| `orders.addDiscount` | `aryeo.api.orders.addDiscount` | `destructive` | Take a discount off an order, from a saved coupon or for this order only. The customer owes less. |
| `orders.addTag` | `aryeo.api.orders.addTag` | `write` | Put a tag on an order. Take one from Aryeo by tag_id, or make a new one with tag. |
| `orders.addTax` | `aryeo.api.orders.addTax` | `destructive` | Add a tax to an order. The customer owes more. |
| `orders.create` | `aryeo.api.orders.create` | `destructive` | Create an order for a customer, who then owes its total. With notify true the customer and the team hear about it, which needs an address and a customer. Amounts of custom items are in cents. |
| `orders.get` | `aryeo.api.orders.get` | `read` | Read one order. Use include for its items, customer, listing and appointments. Its payment, status and invoice links are left out, because anybody who has one can open it: orders.revealLinks reads them. |
| `orders.getPaymentInfo` | `aryeo.api.orders.getPaymentInfo` | `read` | Read what is due on an order, in which currency, and which ways to pay the customer has. |
| `orders.list` | `aryeo.api.orders.list` | `read` | List the orders, and search them by address, customer, payment or fulfillment. |
| `orders.recordPayment` | `aryeo.api.orders.recordPayment` | `destructive` | Record that an order was paid outside of Aryeo, such as in cash or by check. It takes no money, but the customer then owes less. Amounts are in cents. |
| `orders.redeemPromotionCode` | `aryeo.api.orders.redeemPromotionCode` | `destructive` | Use a promotion code on an order, a product in it or a fee. It counts as one use of the code. |
| `orders.refundPayment` | `aryeo.api.orders.refundPayment` | `destructive` | Refund a payment of an order. Money can go back to the customer, and the API has no way to undo it. Aryeo names no unit for these two amounts, while its other amounts are in cents: read the payment with orders.get first. An error says so when Aryeo recorded another amount. |
| `orders.removeDiscount` | `aryeo.api.orders.removeDiscount` | `destructive` | Take a discount off an order again. The customer owes more. |
| `orders.removeTag` | `aryeo.api.orders.removeTag` | `write` | Take a tag off an order. The tag itself stays in Aryeo. |
| `orders.removeTax` | `aryeo.api.orders.removeTax` | `destructive` | Take a tax off an order. The customer owes less. |
| `orders.revealLinks` | `aryeo.api.orders.revealLinks` | `destructive` | Read one order with its payment, status and invoice links. Anybody who has a link can open it without a sign-in, so give them only to the customer. |
| `orders.setBillingAddress` | `aryeo.api.orders.setBillingAddress` | `destructive` | Change the billing address of an order. Send the whole address: Aryeo does not say what happens to the parts you leave out. |
| `orders.setNotes` | `aryeo.api.orders.setNotes` | `write` | Replace the internal notes of an order. Only the team sees them. null removes them. |
| `orders.setTags` | `aryeo.api.orders.setTags` | `destructive` | Replace all tags of an order. Tags that are not in the list come off, and an empty list takes all of them off. |
| `products.addTag` | `aryeo.api.products.addTag` | `write` | Put a tag on a product. Take one from Aryeo by tag_id, or make a new one with tag. |
| `products.list` | `aryeo.api.products.list` | `read` | List the products and packages with their variants and prices. A variant ID is what an order takes. |
| `products.listCategories` | `aryeo.api.products.listCategories` | `read` | List the product categories. |
| `products.removeTag` | `aryeo.api.products.removeTag` | `write` | Take a tag off a product. The tag itself stays in Aryeo. |
| `products.setTags` | `aryeo.api.products.setTags` | `destructive` | Replace all tags of a product. Tags that are not in the list come off, and an empty list takes all of them off. |
| `regions.list` | `aryeo.api.regions.list` | `read` | List countries, states or counties with their codes. |
| `scheduling.createBlock` | `aryeo.api.scheduling.createBlock` | `write` | Block time in the calendar of team members, so that nobody books them. |
| `scheduling.deleteBlock` | `aryeo.api.scheduling.deleteBlock` | `destructive` | Delete a blocked time. Customers can book it again. |
| `scheduling.getAssignment` | `aryeo.api.scheduling.getAssignment` | `read` | Ask Aryeo which team member fits an appointment best, by distance, priority or turn. |
| `scheduling.getBlock` | `aryeo.api.scheduling.getBlock` | `read` | Read one blocked time. |
| `scheduling.listDates` | `aryeo.api.scheduling.listDates` | `read` | List the days with free time, for an order or an existing appointment. Say which time zone the customer is in. |
| `scheduling.listItemGroupings` | `aryeo.api.scheduling.listItemGroupings` | `read` | List how order items can be put together into appointments. |
| `scheduling.listTimeslots` | `aryeo.api.scheduling.listTimeslots` | `read` | List the free times of one day, for an order or an existing appointment. The times in the reply are in UTC. Say which time zone the customer is in. |
| `tags.create` | `aryeo.api.tags.create` | `write` | Create a tag. |
| `tags.update` | `aryeo.api.tags.update` | `write` | Change the name or color of a tag, everywhere it is used. |
| `tasks.complete` | `aryeo.api.tasks.complete` | `write` | Mark a task as done. |
| `tasks.create` | `aryeo.api.tasks.create` | `write` | Create a task for a team member. |
| `tasks.delete` | `aryeo.api.tasks.delete` | `destructive` | Delete a task. |
| `tasks.get` | `aryeo.api.tasks.get` | `read` | Read one task. |
| `tasks.list` | `aryeo.api.tasks.list` | `read` | List the tasks of the team. |
| `tasks.reopen` | `aryeo.api.tasks.reopen` | `write` | Open a task again that was done. |
| `tasks.update` | `aryeo.api.tasks.update` | `write` | Change a task. Aryeo does not say whether fields you leave out stay, so read it first and send all of them. |
| `team.get` | `aryeo.api.team.get` | `read` | Read one team member. |
| `team.list` | `aryeo.api.team.list` | `read` | List the people who work in the company, such as photographers and editors. |
| `team.listEvents` | `aryeo.api.team.listEvents` | `read` | List what is in the calendar of a team member: appointments, blocked times and outside events. |
| `territories.list` | `aryeo.api.territories.list` | `read` | List the areas that the company serves, or those around one address. |
| `videos.delete` | `aryeo.api.videos.delete` | `destructive` | Delete a video from its listing. The API has no way to bring it back. |
| `videos.get` | `aryeo.api.videos.get` | `read` | Read one video of a listing, with its links. |
| `videos.rename` | `aryeo.api.videos.rename` | `destructive` | Change the title of a video. The property website can show it. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 66 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/aryeo

## License

Apache-2.0
