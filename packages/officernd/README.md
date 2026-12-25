# @corsair-dev/officernd

Run a flexible workspace or coworking space in OfficeRnD Flex: members, companies, contracts, memberships, bookings, resources, check-ins, visitors, invoices, credits, events, posts and tickets.

## Install

```bash
pnpm add @corsair-dev/officernd
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounting.getCurrency` | `officernd.api.accounting.getCurrency` | `read` | Get one secondary currency. |
| `accounting.getRevenueAccount` | `officernd.api.accounting.getRevenueAccount` | `read` | Get one revenue account. |
| `accounting.getTaxRate` | `officernd.api.accounting.getTaxRate` | `read` | Get one tax rate. |
| `accounting.listCurrencies` | `officernd.api.accounting.listCurrencies` | `read` | List secondary currencies. |
| `accounting.listRevenueAccounts` | `officernd.api.accounting.listRevenueAccounts` | `read` | List revenue accounts. |
| `accounting.listTaxRates` | `officernd.api.accounting.listTaxRates` | `read` | List tax rates. |
| `accounting.setExchangeRate` | `officernd.api.accounting.setExchangeRate` | `destructive` | Set the exchange rate of a secondary currency. New amounts in it are worked out with this rate. |
| `amenities.get` | `officernd.api.amenities.get` | `read` | Get one amenity. |
| `amenities.list` | `officernd.api.amenities.list` | `read` | List amenities. |
| `assignments.create` | `officernd.api.assignments.create` | `destructive` | Assign a resource, such as an office, to a membership for a period. Nobody else can have it then. |
| `assignments.delete` | `officernd.api.assignments.delete` | `destructive` | Delete an assignment. The resource is free again. |
| `assignments.list` | `officernd.api.assignments.list` | `read` | List which membership has which resource, and when. |
| `benefits.count` | `officernd.api.benefits.count` | `read` | Count benefits. |
| `benefits.get` | `officernd.api.benefits.get` | `read` | Get one benefit. |
| `benefits.list` | `officernd.api.benefits.list` | `read` | List benefits. |
| `bookings.cancel` | `officernd.api.bookings.cancel` | `destructive` | Cancel a confirmed booking. The id of a repeating booking can stand for the whole series. A cancellation fee can follow unless skipCancellationPolicy is true. The member is notified unless isSilent is true. |
| `bookings.check` | `officernd.api.bookings.check` | `read` | Check whether a booking is possible and what it would cost. It returns the charges, fees and credits. |
| `bookings.count` | `officernd.api.bookings.count` | `read` | Count bookings. |
| `bookings.create` | `officernd.api.bookings.create` | `destructive` | Book a resource for a member or company. It can create charges. The member is notified unless isSilent is true. |
| `bookings.delete` | `officernd.api.bookings.delete` | `destructive` | Delete a booking. The id of a repeating booking can stand for the whole series. The member is notified unless isSilent is true. |
| `bookings.get` | `officernd.api.bookings.get` | `read` | Get one booking. |
| `bookings.list` | `officernd.api.bookings.list` | `read` | List bookings, with a repeating booking as one record. |
| `bookings.listOccurrences` | `officernd.api.bookings.listOccurrences` | `read` | List every single booking in a period, with repeating ones written out. |
| `bookings.update` | `officernd.api.bookings.update` | `destructive` | Change a booking. start, end and resource are needed each time, and OfficeRnD does not say what happens to the rest you leave out: read the booking and send isFree, customPrice, extras and recurrence again. The id of a repeating booking can stand for the whole series. The member is notified unless isSilent is true. |
| `charges.create` | `officernd.api.charges.create` | `destructive` | Record a payment for an invoice. The amount counts as received, also when you give no status. |
| `charges.delete` | `officernd.api.charges.delete` | `destructive` | Delete a payment recorded for an invoice. The amount no longer counts as received. |
| `charges.list` | `officernd.api.charges.list` | `read` | List the payments received for invoices. |
| `charges.update` | `officernd.api.charges.update` | `destructive` | Change a payment recorded for an invoice. Give the status charges.list shows for it, because OfficeRnD sets success when it is missing, and success counts as money received. |
| `checkins.checkIn` | `officernd.api.checkins.checkIn` | `destructive` | Check a member in at a location. On a hot desk it spends a day pass of a member who uses day passes, and a short visit can cost half a pass, so give end when you know it. |
| `checkins.checkOut` | `officernd.api.checkins.checkOut` | `write` | Check a member out now. It ends every open check-in of the member, and how long they stayed can decide between half a day pass and a whole one. |
| `checkins.get` | `officernd.api.checkins.get` | `read` | Get one check-in. |
| `checkins.list` | `officernd.api.checkins.list` | `read` | List check-ins of members. |
| `checkins.listVisitors` | `officernd.api.checkins.listVisitors` | `read` | List check-ins of visitors. |
| `checkout.execute` | `officernd.api.checkout.execute` | `destructive` | Buy memberships, fees or a booking for a member. options decides whether it creates an invoice at once, emails it and charges the member, and notifications who gets an email. A booking with fees is always invoiced and processed, whatever options says. Use checkout.preview first. |
| `checkout.preview` | `officernd.api.checkout.preview` | `read` | Get what a checkout of memberships, fees or a booking would cost, without an order or a charge. |
| `comments.list` | `officernd.api.comments.list` | `read` | List comments on a kind of record. |
| `companies.create` | `officernd.api.companies.create` | `write` | Add a company. Billing details and privacy are set with companies.setBilling. The organization's automations may message people. |
| `companies.delete` | `officernd.api.companies.delete` | `destructive` | Delete a company. |
| `companies.get` | `officernd.api.companies.get` | `read` | Get one company. |
| `companies.list` | `officernd.api.companies.list` | `read` | List companies. |
| `companies.setBilling` | `officernd.api.companies.setBilling` | `destructive` | Change the email address or billing details of a company, its privacy in the portal, or its limit of active members. It changes what the customer is billed. Send each object whole. OfficeRnD takes no tax rate here, so sending billingDetails may clear the one companies.get shows: check it afterwards. |
| `companies.update` | `officernd.api.companies.update` | `write` | Change the name, description, address or custom properties of a company. Send address whole. For the email address, billing, privacy and limits use companies.setBilling. The organization's automations may message people. |
| `contracts.count` | `officernd.api.contracts.count` | `read` | Count contracts. |
| `contracts.create` | `officernd.api.contracts.create` | `destructive` | Create a contract for a company or member, with plans, resources and prices. It has to be approved and signed after that. |
| `contracts.delete` | `officernd.api.contracts.delete` | `destructive` | Delete a contract. |
| `contracts.get` | `officernd.api.contracts.get` | `read` | Get one contract. |
| `contracts.list` | `officernd.api.contracts.list` | `read` | List contracts. |
| `contracts.sign` | `officernd.api.contracts.sign` | `destructive` | Sign an approved contract. It becomes binding, and billing starts from it. |
| `contracts.terminate` | `officernd.api.contracts.terminate` | `destructive` | Terminate a signed contract. |
| `contracts.update` | `officernd.api.contracts.update` | `write` | Change the custom properties of a contract. Keys you leave out are kept. |
| `credits.create` | `officernd.api.credits.create` | `destructive` | Give a member or company booking credits. They can spend them. |
| `credits.delete` | `officernd.api.credits.delete` | `destructive` | Delete a set of credits. |
| `credits.get` | `officernd.api.credits.get` | `read` | Get one set of credits. |
| `credits.getCoinBalance` | `officernd.api.credits.getCoinBalance` | `read` | Get the coin balance of members or companies in a month. |
| `credits.list` | `officernd.api.credits.list` | `read` | List booking credits. |
| `credits.update` | `officernd.api.credits.update` | `destructive` | Change the number of credits in a set. |
| `dayPasses.create` | `officernd.api.dayPasses.create` | `destructive` | Give a member or company day passes. They can spend them. |
| `dayPasses.delete` | `officernd.api.dayPasses.delete` | `destructive` | Delete a set of day passes. |
| `dayPasses.get` | `officernd.api.dayPasses.get` | `read` | Get one set of day passes. |
| `dayPasses.list` | `officernd.api.dayPasses.list` | `read` | List day passes. |
| `dayPasses.update` | `officernd.api.dayPasses.update` | `destructive` | Change the number of day passes in a set. |
| `events.count` | `officernd.api.events.count` | `read` | Count community events. |
| `events.create` | `officernd.api.events.create` | `destructive` | Publish an event in the community of the locations. |
| `events.delete` | `officernd.api.events.delete` | `destructive` | Delete an event. |
| `events.get` | `officernd.api.events.get` | `read` | Get one event. |
| `events.list` | `officernd.api.events.list` | `read` | List community events. |
| `events.update` | `officernd.api.events.update` | `destructive` | Change the title, place, host or locations of an event that members can see. Send the whole list of locations. |
| `fees.count` | `officernd.api.fees.count` | `read` | Count one-off fees. |
| `fees.create` | `officernd.api.fees.create` | `destructive` | Add a one-off fee for a member or company. They are billed for it. |
| `fees.delete` | `officernd.api.fees.delete` | `destructive` | Delete a fee. |
| `fees.get` | `officernd.api.fees.get` | `read` | Get one fee. |
| `fees.list` | `officernd.api.fees.list` | `read` | List one-off fees. |
| `fees.update` | `officernd.api.fees.update` | `destructive` | Change the name, price or payer of a fee. It changes what the customer is billed. |
| `floors.get` | `officernd.api.floors.get` | `read` | Get one floor. |
| `floors.list` | `officernd.api.floors.list` | `read` | List floors. |
| `integrations.get` | `officernd.api.integrations.get` | `read` | Get one integration, without its secret. |
| `invoices.allocateCredit` | `officernd.api.invoices.allocateCredit` | `destructive` | Use a credit note or overpayment to pay an invoice. paymentId is the credit, target the invoice. |
| `invoices.count` | `officernd.api.invoices.count` | `read` | Count invoices, credit notes and overpayments. |
| `invoices.createOverpayment` | `officernd.api.invoices.createOverpayment` | `destructive` | Record an overpayment of a member or company. It counts as money they have with you. |
| `invoices.get` | `officernd.api.invoices.get` | `read` | Get one invoice, credit note or overpayment. |
| `invoices.list` | `officernd.api.invoices.list` | `read` | List invoices, credit notes and overpayments. |
| `invoices.listDocuments` | `officernd.api.invoices.listDocuments` | `read` | Get the documents of an invoice. |
| `invoices.listEInvoices` | `officernd.api.invoices.listEInvoices` | `read` | Get the electronic invoices of invoices and credit notes. Give payment for one, or paymentIn for up to ten, not both. |
| `invoices.listPaymentMethods` | `officernd.api.invoices.listPaymentMethods` | `read` | List payment methods. |
| `invoices.setAllocationAccounting` | `officernd.api.invoices.setAllocationAccounting` | `destructive` | Replace the accounting details of an allocation. |
| `invoices.update` | `officernd.api.invoices.update` | `destructive` | Change the number, accounting details or sent mark of an invoice, credit note or overpayment. Send accounting whole. |
| `locations.get` | `officernd.api.locations.get` | `read` | Get one location. |
| `locations.list` | `officernd.api.locations.list` | `read` | List locations. |
| `members.count` | `officernd.api.members.count` | `read` | Count members. |
| `members.create` | `officernd.api.members.create` | `write` | Add a member. Portal access is given with members.setPortalAccess, and billing details, privacy and the role as billing or contact person with members.setBilling. The organization's automations may message people. |
| `members.delete` | `officernd.api.members.delete` | `destructive` | Delete a member. |
| `members.get` | `officernd.api.members.get` | `read` | Get one member. |
| `members.list` | `officernd.api.members.list` | `read` | List members. |
| `members.setBilling` | `officernd.api.members.setBilling` | `destructive` | Change a member's email address, billing details, role as billing or contact person, privacy in the portal, or tags. It changes what the customer is billed. A billing person gets all invoices at that address, and portal access goes by it. Send each object and list whole, billingDetails with its taxRate, because what you leave out may be cleared. |
| `members.setCompany` | `officernd.api.members.setCompany` | `destructive` | Move a member to another company. |
| `members.setPortalAccess` | `officernd.api.members.setPortalAccess` | `destructive` | Give a member access to the members portal, or take it away. New access sends the welcome email unless shouldSendInvitation is false. |
| `members.setStatus` | `officernd.api.members.setStatus` | `destructive` | Set the status of a member to former or contact, or let OfficeRnD work it out again with auto. |
| `members.update` | `officernd.api.members.update` | `write` | Change the name, phone number, address or custom properties of a member. Send address and socialProfiles whole, because OfficeRnD does not say whether parts of them are kept. For the email address, billing, privacy and tags use members.setBilling. The organization's automations may message people. |
| `memberships.count` | `officernd.api.memberships.count` | `read` | Count memberships. |
| `memberships.create` | `officernd.api.memberships.create` | `destructive` | Add a membership with a plan to a member or company. They are billed for it. |
| `memberships.delete` | `officernd.api.memberships.delete` | `destructive` | Delete a membership. It changes what the customer is billed. |
| `memberships.get` | `officernd.api.memberships.get` | `read` | Get one membership. |
| `memberships.list` | `officernd.api.memberships.list` | `read` | List memberships. |
| `memberships.update` | `officernd.api.memberships.update` | `destructive` | Change the price, dates or custom properties of a membership. It changes what the customer is billed. |
| `opportunities.count` | `officernd.api.opportunities.count` | `read` | Count sales opportunities. |
| `opportunities.create` | `officernd.api.opportunities.create` | `write` | Add an opportunity. |
| `opportunities.delete` | `officernd.api.opportunities.delete` | `destructive` | Delete an opportunity. |
| `opportunities.get` | `officernd.api.opportunities.get` | `read` | Get one opportunity. |
| `opportunities.list` | `officernd.api.opportunities.list` | `read` | List sales opportunities. |
| `opportunities.listStatuses` | `officernd.api.opportunities.listStatuses` | `read` | List opportunity statuses. |
| `opportunities.update` | `officernd.api.opportunities.update` | `write` | Change the name, start date, status or custom properties of an opportunity. |
| `organization.get` | `officernd.api.organization.get` | `read` | Get the organization. |
| `organization.getBillingSettings` | `officernd.api.organization.getBillingSettings` | `read` | Get the billing settings. |
| `organization.listBusinessHours` | `officernd.api.organization.listBusinessHours` | `read` | List business hours. |
| `organization.listCustomProperties` | `officernd.api.organization.listCustomProperties` | `read` | List custom properties, whose keys properties takes. |
| `paymentDetails.delete` | `officernd.api.paymentDetails.delete` | `destructive` | Delete a saved payment method. Automatic payments with it stop. |
| `paymentDetails.list` | `officernd.api.paymentDetails.list` | `read` | List the saved payment methods of a member or company, with the last digits only. |
| `plans.count` | `officernd.api.plans.count` | `read` | Count plans. |
| `plans.get` | `officernd.api.plans.get` | `read` | Get one plan. |
| `plans.list` | `officernd.api.plans.list` | `read` | List plans. |
| `posts.create` | `officernd.api.posts.create` | `destructive` | Publish a post in the community of the locations. |
| `posts.delete` | `officernd.api.posts.delete` | `destructive` | Delete a post. |
| `posts.get` | `officernd.api.posts.get` | `read` | Get one post. |
| `posts.list` | `officernd.api.posts.list` | `read` | List posts of the community. |
| `proposals.createDraft` | `officernd.api.proposals.createDraft` | `write` | Create a draft proposal for a member. After an unclear answer look for it by externalReference before you try again, because a second call makes a second draft. |
| `proposals.get` | `officernd.api.proposals.get` | `read` | Get one proposal. |
| `proposals.list` | `officernd.api.proposals.list` | `read` | List proposals. |
| `proposals.setMetadata` | `officernd.api.proposals.setMetadata` | `destructive` | Replace the external reference and metadata of a proposal. The one you leave out is cleared. |
| `resourceRates.count` | `officernd.api.resourceRates.count` | `read` | Count resource rates. |
| `resourceRates.get` | `officernd.api.resourceRates.get` | `read` | Get one resource rate. |
| `resourceRates.getCancellationPolicy` | `officernd.api.resourceRates.getCancellationPolicy` | `read` | Get what cancelling a booking at this rate costs. |
| `resourceRates.list` | `officernd.api.resourceRates.list` | `read` | List resource rates. |
| `resources.count` | `officernd.api.resources.count` | `read` | Count resources, such as offices, desks and meeting rooms. |
| `resources.get` | `officernd.api.resources.get` | `read` | Get one resource. |
| `resources.getStatus` | `officernd.api.resources.getStatus` | `read` | Get whether a resource is free, and when it is taken. |
| `resources.list` | `officernd.api.resources.list` | `read` | List resources, such as offices, desks and meeting rooms. |
| `resources.listTypes` | `officernd.api.resources.listTypes` | `read` | List resource types. |
| `tickets.addComment` | `officernd.api.tickets.addComment` | `destructive` | Comment on a ticket. The member can read it when isPublic is true. |
| `tickets.count` | `officernd.api.tickets.count` | `read` | Count tickets, the requests of members. |
| `tickets.create` | `officernd.api.tickets.create` | `write` | Create a ticket for a member. The organization's automations may message people. |
| `tickets.get` | `officernd.api.tickets.get` | `read` | Get one ticket. |
| `tickets.list` | `officernd.api.tickets.list` | `read` | List tickets, the requests of members. |
| `tickets.listComments` | `officernd.api.tickets.listComments` | `read` | List the comments on a ticket. |
| `tickets.listOptions` | `officernd.api.tickets.listOptions` | `read` | List the types, severities, priorities and statuses of tickets. |
| `tickets.update` | `officernd.api.tickets.update` | `write` | Change the subject, message, severity, priority or status of a ticket. The organization's automations may message people. |
| `users.get` | `officernd.api.users.get` | `read` | Get one user. |
| `users.listRoles` | `officernd.api.users.listRoles` | `read` | List who has which role. |
| `visitors.create` | `officernd.api.visitors.create` | `write` | Add a visitor. |
| `visitors.delete` | `officernd.api.visitors.delete` | `destructive` | Delete a visitor. |
| `visitors.get` | `officernd.api.visitors.get` | `read` | Get one visitor. |
| `visitors.list` | `officernd.api.visitors.list` | `read` | List visitors. |
| `visits.create` | `officernd.api.visits.create` | `destructive` | Announce a visit. The host and the visitor may get a message. |
| `visits.delete` | `officernd.api.visits.delete` | `destructive` | Delete a visit. |
| `visits.get` | `officernd.api.visits.get` | `read` | Get one visit. |
| `visits.list` | `officernd.api.visits.list` | `read` | List visits. |
| `visits.listReceptionFlows` | `officernd.api.visits.listReceptionFlows` | `read` | List reception flows, the steps a visitor goes through. |
| `webhooks.create` | `officernd.api.webhooks.create` | `destructive` | Send events to an address. The signing secret is returned only here. |
| `webhooks.delete` | `officernd.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets no more events. |
| `webhooks.get` | `officernd.api.webhooks.get` | `read` | Get one webhook. Of its address only the host is shown, and its signing secret is left out. |
| `webhooks.list` | `officernd.api.webhooks.list` | `read` | List webhooks. Of an address only the host is shown, and signing secrets are left out. |
| `webhooks.update` | `officernd.api.webhooks.update` | `destructive` | Switch a webhook on or off. |

## Auth

In OfficeRnD Flex, an owner opens Settings > Data & Extensibility > Developer Tools, chooses Add Application and I am building it myself, and picks the scopes it needs. View shows the client ID and client secret. The third value is the organization slug, the short name of your organization in web addresses. API access depends on the plan.

## Webhooks

Handles 39 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/officernd

## License

Apache-2.0
