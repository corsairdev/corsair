# @corsair-dev/outseta

Run Outseta's CRM, billing, email and help desk: people, accounts, subscriptions, invoices, campaigns and tickets.

## Install

```bash
pnpm add @corsair-dev/outseta
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.addPerson` | `outseta.api.accounts.addPerson` | `destructive` | Give a person access to an account, by Uid or Email. Role is 1 admin, 2 member, 3 operator. The account's automations may message the customer. |
| `accounts.cancel` | `outseta.api.accounts.cancel` | `destructive` | Ask to cancel an account. Its subscription ends at the next renewal. The account must be subscribing. The account's automations may message the customer. |
| `accounts.create` | `outseta.api.accounts.create` | `write` | Add an account to the CRM with no plan and nobody on it. accounts.addPerson puts people on it, and registrations.create does a real sign-up. The account's automations may message the customer. |
| `accounts.expireSubscription` | `outseta.api.accounts.expireSubscription` | `destructive` | End the current subscription and its add-ons now, and drop any scheduled plan change. Unpaid invoices become uncollectible. Outseta billing only. The account's automations may message the customer. |
| `accounts.extendRenewal` | `outseta.api.accounts.extendRenewal` | `destructive` | Set when the current subscription renews (ToDate) or ends for good (ExpirationDate). An earlier renewal gives no credit for the time left. The account's automations may message the customer. |
| `accounts.extendTrial` | `outseta.api.accounts.extendTrial` | `destructive` | Move the end of a trial. The account's automations may message the customer. |
| `accounts.get` | `outseta.api.accounts.get` | `read` | Get one account with its people and current subscription. |
| `accounts.list` | `outseta.api.accounts.list` | `read` | List accounts. Search with q by name, or filter by AccountStage: 2 trialing, 3 subscribing, 4 cancelling, 5 expired, 6 trial expired, 7 past due. |
| `accounts.remove` | `outseta.api.accounts.remove` | `destructive` | Delete an account and its history. |
| `accounts.removeCancellation` | `outseta.api.accounts.removeCancellation` | `destructive` | Take back a cancellation, so the account renews and pays again. The account's automations may message the customer. |
| `accounts.removePerson` | `outseta.api.accounts.removePerson` | `destructive` | Take a person off an account so they lose access through it. Outseta refuses the primary contact. The account's automations may message the customer. |
| `accounts.sendConfirmationEmail` | `outseta.api.accounts.sendConfirmationEmail` | `destructive` | Email the sign-up confirmation to the primary contact, to one person, or to everyone on the account with personUid set to *. |
| `accounts.update` | `outseta.api.accounts.update` | `write` | Edit the name, addresses, invoice notes or custom properties of an account. Only the fields you send change. |
| `accounts.updatePerson` | `outseta.api.accounts.updatePerson` | `destructive` | Change a person's role on an account, who gets invoices, or make them the primary contact. membershipUid is the Uid of the PersonAccount entry. The account's automations may message the customer. |
| `activities.create` | `outseta.api.activities.create` | `destructive` | Record your own event on an account, person or deal. A drip campaign can start or stop when Title matches its trigger, and that emails people. |
| `activities.list` | `outseta.api.activities.list` | `read` | List what happened to accounts, people and deals over the last year. Filter by EntityUid, or by ActivityType, such as 100 for a new account. Set ActivityDateTime__gt in filter to go back further. |
| `articles.addTags` | `outseta.api.articles.addTags` | `write` | Add tags to an article. The tags already there stay, and a Uid that names no tag is skipped. |
| `articles.createDraft` | `outseta.api.articles.createDraft` | `write` | Write a knowledge base article as a draft. Outseta has no call to edit or publish it later, so that happens in the app. |
| `articles.get` | `outseta.api.articles.get` | `read` | Get one article with its text. |
| `articles.list` | `outseta.api.articles.list` | `read` | List knowledge base articles. SupportArticleStatus is 1 draft, 2 waiting for review, 3 published. |
| `articles.listCategories` | `outseta.api.articles.listCategories` | `read` | List knowledge base categories. |
| `articles.listTags` | `outseta.api.articles.listTags` | `read` | List the tags on an article. |
| `articles.publish` | `outseta.api.articles.publish` | `destructive` | Write a knowledge base article and publish it right away. |
| `articles.removeTag` | `outseta.api.articles.removeTag` | `write` | Take one tag off an article. The tag itself stays. |
| `articles.replaceTags` | `outseta.api.articles.replaceTags` | `destructive` | Set the full list of tags on an article. Any tag you leave out comes off, and an empty list removes them all. |
| `broadcasts.addTags` | `outseta.api.broadcasts.addTags` | `write` | Add tags to a broadcast. The tags already there stay, and a Uid that names no tag is skipped. |
| `broadcasts.archive` | `outseta.api.broadcasts.archive` | `write` | Hide a finished broadcast from the list. |
| `broadcasts.create` | `outseta.api.broadcasts.create` | `write` | Write a broadcast as a draft for the lists and segments you name. Nothing is sent until broadcasts.update gives it a send time. |
| `broadcasts.get` | `outseta.api.broadcasts.get` | `read` | Get one broadcast with its message. |
| `broadcasts.list` | `outseta.api.broadcasts.list` | `read` | List broadcasts with their status and send counts. Archived ones are left out. |
| `broadcasts.listTags` | `outseta.api.broadcasts.listTags` | `read` | List the tags on a broadcast. |
| `broadcasts.remove` | `outseta.api.broadcasts.remove` | `destructive` | Delete a draft or scheduled broadcast. Archive one that was already sent. |
| `broadcasts.removeTag` | `outseta.api.broadcasts.removeTag` | `write` | Take one tag off a broadcast. The tag itself stays. |
| `broadcasts.replaceTags` | `outseta.api.broadcasts.replaceTags` | `destructive` | Set the full list of tags on a broadcast. Any tag you leave out comes off, and an empty list removes them all. |
| `broadcasts.sendTest` | `outseta.api.broadcasts.sendTest` | `destructive` | Send a test of a broadcast to yourself, and to team members you name by person Uid. |
| `broadcasts.unarchive` | `outseta.api.broadcasts.unarchive` | `write` | Bring a broadcast back from the archive. It never starts sending again. |
| `broadcasts.unschedule` | `outseta.api.broadcasts.unschedule` | `write` | Stop a scheduled broadcast from going out and turn it back into a draft. |
| `broadcasts.update` | `outseta.api.broadcasts.update` | `destructive` | Schedule a broadcast by setting SendDateTime, or add people to it. Lists and segments you name are added to the ones already there. |
| `broadcasts.updateContent` | `outseta.api.broadcasts.updateContent` | `destructive` | Edit the subject, text or sender of a broadcast. If it is already scheduled, the new version goes out without another check. Leave Design out when you change the Body. |
| `customProperties.create` | `outseta.api.customProperties.create` | `write` | Add a custom property to accounts, people or deals. ControlParams is JSON text, such as {"Options":["Small","Large"]} for a Select. UserAccess decides what your users can do with their own value: 0 change it, 1 read it, 2 neither. |
| `customProperties.get` | `outseta.api.customProperties.get` | `read` | Get one custom property. |
| `customProperties.list` | `outseta.api.customProperties.list` | `read` | List the custom properties of accounts, people or deals. SystemName is the name to use in custom. |
| `customProperties.update` | `outseta.api.customProperties.update` | `destructive` | Change a custom property. A new SystemName breaks anything that uses the old one, UserAccess can show a value to your users, and ControlParams replaces the whole option list. Fields you leave out stay. |
| `deals.create` | `outseta.api.deals.create` | `write` | Add a deal to a pipeline stage. Copy the stage Uid from an existing deal. The account's automations may message the customer. |
| `deals.get` | `outseta.api.deals.get` | `read` | Get one deal. |
| `deals.list` | `outseta.api.deals.list` | `read` | List deals. Search with q, or set ownerUid, where -1 means unassigned. |
| `deals.remove` | `outseta.api.deals.remove` | `destructive` | Delete a deal. |
| `deals.update` | `outseta.api.deals.update` | `destructive` | Edit a deal or move it to another stage. Outseta doesn't say whether fields you leave out are kept, so read it first and send back what should stay. The account's automations may message the customer. |
| `discounts.check` | `outseta.api.discounts.check` | `read` | Check that a coupon code still works for a plan. Outseta answers 404 for a code it does not know. |
| `discounts.create` | `outseta.api.discounts.create` | `destructive` | Create a discount code. Set AmountOff or PercentOff, not both. Outseta billing only. |
| `discounts.get` | `outseta.api.discounts.get` | `read` | Get one discount coupon. |
| `discounts.list` | `outseta.api.discounts.list` | `read` | List discount coupons from Outseta billing. canRedeem leaves out used-up ones. |
| `discounts.listRedemptions` | `outseta.api.discounts.listRedemptions` | `read` | List the accounts that used a discount coupon. |
| `discounts.remove` | `outseta.api.discounts.remove` | `destructive` | Delete a discount coupon. |
| `discounts.update` | `outseta.api.discounts.update` | `destructive` | Change a discount code. Read it first and send everything back. Outseta billing only. |
| `drips.addMessage` | `outseta.api.drips.addMessage` | `destructive` | Add a message to a drip campaign. This turns the campaign off until you review and restart it. |
| `drips.create` | `outseta.api.drips.create` | `write` | Create a drip campaign that stays off until drips.update turns it on. Copy TriggerId and its values from an existing one. |
| `drips.get` | `outseta.api.drips.get` | `read` | Get one drip campaign. Set fields to *,DripCampaignMessages.* for its messages. |
| `drips.getMessage` | `outseta.api.drips.getMessage` | `read` | Get one message of a drip campaign. |
| `drips.list` | `outseta.api.drips.list` | `read` | List drip campaigns and whether each is active. |
| `drips.remove` | `outseta.api.drips.remove` | `destructive` | Delete a drip campaign and stop its emails. |
| `drips.removeMessage` | `outseta.api.drips.removeMessage` | `destructive` | Delete a drip message. This turns the campaign off until you restart it. |
| `drips.sendTest` | `outseta.api.drips.sendTest` | `destructive` | Send a test of a drip campaign to yourself, and to team members you name by person Uid. |
| `drips.update` | `outseta.api.drips.update` | `destructive` | Change a drip campaign or turn it on, which starts sending. StartDripToExistingMembers also emails people already in it. Read it first and send back what should stay. |
| `drips.updateMessage` | `outseta.api.drips.updateMessage` | `destructive` | Change a drip message. A new delay on an active campaign reschedules it for everyone in it. |
| `emailLists.addSubscriber` | `outseta.api.emailLists.addSubscriber` | `destructive` | Put a person on an email list, by Uid or Email. A double opt-in list emails them to confirm, and SendWelcomeEmail sends the welcome email. The account's automations may message the customer. |
| `emailLists.create` | `outseta.api.emailLists.create` | `write` | Create an email list. RequiresDoubleOptIn asks new subscribers to confirm. |
| `emailLists.get` | `outseta.api.emailLists.get` | `read` | Get one email list. |
| `emailLists.list` | `outseta.api.emailLists.list` | `read` | List email lists with their subscriber counts. |
| `emailLists.listSubscribers` | `outseta.api.emailLists.listSubscribers` | `read` | List the people on an email list. Search with q by name or email. |
| `emailLists.remove` | `outseta.api.emailLists.remove` | `destructive` | Delete an email list and all its subscriptions. |
| `emailLists.removeSubscriber` | `outseta.api.emailLists.removeSubscriber` | `destructive` | Take a person off an email list. subscriptionUid is the Uid of the entry from emailLists.listSubscribers. |
| `emailLists.update` | `outseta.api.emailLists.update` | `destructive` | Change an email list, including its double opt-in and welcome email. Outseta doesn't say whether fields you leave out are kept, so read it first and send everything back. |
| `invoices.charge` | `outseta.api.invoices.charge` | `destructive` | Charge an unpaid invoice to the saved payment method now. Outseta billing only. |
| `invoices.create` | `outseta.api.invoices.create` | `destructive` | Create a one-off invoice on a subscription. Outseta charges an unpaid one about 6 hours after its date. Outseta billing only. |
| `invoices.get` | `outseta.api.invoices.get` | `read` | Get one invoice. |
| `invoices.getPdf` | `outseta.api.invoices.getPdf` | `read` | Get an invoice as a PDF. |
| `invoices.list` | `outseta.api.invoices.list` | `read` | List invoices from Outseta billing. BillingInvoiceStatus is 1 unpaid, 2 paid, 3 partial, 5 refunded, 6 uncollectible. |
| `invoices.remove` | `outseta.api.invoices.remove` | `destructive` | Delete an invoice. |
| `invoices.send` | `outseta.api.invoices.send` | `destructive` | Email an invoice to the billing contact, with a note and copies if you like. |
| `invoices.sendReceipt` | `outseta.api.invoices.sendReceipt` | `destructive` | Email the paid receipt for an invoice to the billing contact. |
| `invoices.update` | `outseta.api.invoices.update` | `destructive` | Change an invoice you made by hand. Outseta refuses ones a subscription made. Outseta billing only. |
| `payments.list` | `outseta.api.payments.list` | `read` | List the invoices, payments, credits, refunds and chargebacks of an account. |
| `payments.record` | `outseta.api.payments.record` | `destructive` | Record a payment you took outside Outseta. If it covers what is owed, the invoice becomes paid. The account's automations may message the customer. |
| `people.create` | `outseta.api.people.create` | `write` | Add a person to the CRM without giving them access to anything. Use accounts.addPerson for that. The account's automations may message the customer. |
| `people.get` | `outseta.api.people.get` | `read` | Get one person. Set fields to *,PersonAccount.Account.* for their accounts. |
| `people.list` | `outseta.api.people.list` | `read` | List people. Search with q by name or email. |
| `people.remove` | `outseta.api.people.remove` | `destructive` | Delete a person. They can no longer sign in. |
| `people.sendMagicLink` | `outseta.api.people.sendMagicLink` | `destructive` | Email a person a one-time sign-in link. Outseta answers the same way whether or not it knows the email. |
| `people.sendPasswordReset` | `outseta.api.people.sendPasswordReset` | `destructive` | Email a person a password reset link that works for 24 hours. |
| `people.setTemporaryPassword` | `outseta.api.people.setTemporaryPassword` | `destructive` | Set a temporary password that the person must change when they next sign in. |
| `people.update` | `outseta.api.people.update` | `write` | Edit a person's name, phone, address, title or custom properties. Only the fields you send change. |
| `people.updateEmail` | `outseta.api.people.updateEmail` | `destructive` | Change the email a person signs in with and gets email at. |
| `planFamilies.create` | `outseta.api.planFamilies.create` | `destructive` | Create a plan family. A default one appears in your sign-up form. Outseta billing only. |
| `planFamilies.get` | `outseta.api.planFamilies.get` | `read` | Get one plan family. |
| `planFamilies.list` | `outseta.api.planFamilies.list` | `read` | List plan families, the groups of plans a customer can move between. |
| `planFamilies.remove` | `outseta.api.planFamilies.remove` | `destructive` | Delete a plan family. |
| `planFamilies.update` | `outseta.api.planFamilies.update` | `destructive` | Change a plan family. IsDefault decides which plans new customers see. Read it first and send everything back. Outseta billing only. |
| `plans.create` | `outseta.api.plans.create` | `destructive` | Create a plan with its rates. An active plan can be bought right away. Outseta billing only. |
| `plans.get` | `outseta.api.plans.get` | `read` | Get one plan. |
| `plans.list` | `outseta.api.plans.list` | `read` | List plans with their rates. |
| `plans.listAddOns` | `outseta.api.plans.listAddOns` | `read` | List which add-ons go with which plans. Filter by Plan.Uid or AddOn.Uid. |
| `plans.remove` | `outseta.api.plans.remove` | `destructive` | Delete a plan. |
| `plans.update` | `outseta.api.plans.update` | `destructive` | Change a plan and its rates. Outseta doesn't say whether fields you leave out are kept, so read it first and send everything back. Outseta billing only. |
| `registrations.create` | `outseta.api.registrations.create` | `destructive` | Sign up a new account the way your sign-up form does. It can start a trial or paid plan, and Outseta emails the contact to confirm unless you turned that off. With Outseta billing, add one Subscriptions entry. With Stripe Billing, leave it out and pass StripePrice. The account's automations may message the customer. |
| `segments.addTags` | `outseta.api.segments.addTags` | `write` | Add tags to a segment. The tags already there stay, and a Uid that names no tag is skipped. |
| `segments.listTags` | `outseta.api.segments.listTags` | `read` | List the tags on a segment. |
| `segments.removeTag` | `outseta.api.segments.removeTag` | `write` | Take one tag off a segment. The tag itself stays. |
| `segments.replaceTags` | `outseta.api.segments.replaceTags` | `destructive` | Set the full list of tags on a segment. Any tag you leave out comes off, and an empty list removes them all. |
| `stripeCoupons.create` | `outseta.api.stripeCoupons.create` | `destructive` | Create a coupon, in Stripe too. Set PercentOff or CurrencyAmountOff, not both. People redeem it through a promotion code. Stripe Billing only. |
| `stripeCoupons.get` | `outseta.api.stripeCoupons.get` | `read` | Get one Stripe coupon. |
| `stripeCoupons.list` | `outseta.api.stripeCoupons.list` | `read` | List Stripe coupons. |
| `stripeCoupons.listRedemptions` | `outseta.api.stripeCoupons.listRedemptions` | `read` | List the discounts a coupon gave. |
| `stripeCoupons.remove` | `outseta.api.stripeCoupons.remove` | `destructive` | Delete a coupon, in Stripe too. Outseta refuses one that was ever used. |
| `stripeCoupons.sync` | `outseta.api.stripeCoupons.sync` | `destructive` | Import one coupon from Stripe. Stripe Billing only. |
| `stripeCoupons.syncAll` | `outseta.api.stripeCoupons.syncAll` | `destructive` | Import all coupons and promotion codes from Stripe. Stripe Billing only. |
| `stripeInvoices.changeStatus` | `outseta.api.stripeInvoices.changeStatus` | `destructive` | Mark an invoice as paid outside Stripe, uncollectible or void. Stripe gets the change too. Stripe Billing only. |
| `stripeInvoices.create` | `outseta.api.stripeInvoices.create` | `destructive` | Create a Stripe invoice for an account. Stripe Billing only. |
| `stripeInvoices.endLineItemAccess` | `outseta.api.stripeInvoices.endLineItemAccess` | `destructive` | End the product access that a line item gives, now. The invoice does not change. Stripe Billing only. |
| `stripeInvoices.get` | `outseta.api.stripeInvoices.get` | `read` | Get one Stripe invoice. |
| `stripeInvoices.getPdfLink` | `outseta.api.stripeInvoices.getPdfLink` | `read` | Get a link to Stripe's PDF of an invoice. |
| `stripeInvoices.issueCredit` | `outseta.api.stripeInvoices.issueCredit` | `destructive` | Credit an invoice. CreditType payment_method refunds the card, account_balance keeps it for later, and out_of_band records a refund made elsewhere. Stripe Billing only. |
| `stripeInvoices.list` | `outseta.api.stripeInvoices.list` | `read` | List invoices from Stripe Billing. |
| `stripeInvoices.listLineItems` | `outseta.api.stripeInvoices.listLineItems` | `read` | List invoice line items. Set accountUid for one account. |
| `stripeInvoices.send` | `outseta.api.stripeInvoices.send` | `destructive` | Email a Stripe invoice to the account. Stripe Billing only. |
| `stripeInvoices.sync` | `outseta.api.stripeInvoices.sync` | `destructive` | Import invoices from Stripe into Outseta. Stripe Billing only. |
| `stripePaymentMethods.get` | `outseta.api.stripePaymentMethods.get` | `read` | Get one saved payment method. |
| `stripePaymentMethods.list` | `outseta.api.stripePaymentMethods.list` | `read` | List saved payment methods with their type, brand, last 4 digits and expiry. |
| `stripePrices.get` | `outseta.api.stripePrices.get` | `read` | Get one Stripe price. |
| `stripePrices.list` | `outseta.api.stripePrices.list` | `read` | List Stripe prices. |
| `stripeProductFamilies.create` | `outseta.api.stripeProductFamilies.create` | `destructive` | Create a product family. A product you add leaves the family it was in. Stripe Billing only. |
| `stripeProductFamilies.get` | `outseta.api.stripeProductFamilies.get` | `read` | Get one product family. |
| `stripeProductFamilies.list` | `outseta.api.stripeProductFamilies.list` | `read` | List product families, the groups of products a customer can move between. |
| `stripeProductFamilies.remove` | `outseta.api.stripeProductFamilies.remove` | `destructive` | Delete a product family. |
| `stripeProductFamilies.update` | `outseta.api.stripeProductFamilies.update` | `destructive` | Change a product family. A product you add leaves the family it was in. Read it first and send everything back. Stripe Billing only. |
| `stripeProducts.create` | `outseta.api.stripeProducts.create` | `destructive` | Create a product and its prices, in Stripe too. Stripe Billing only. |
| `stripeProducts.get` | `outseta.api.stripeProducts.get` | `read` | Get one Stripe product with its prices. |
| `stripeProducts.list` | `outseta.api.stripeProducts.list` | `read` | List Stripe products. |
| `stripeProducts.sync` | `outseta.api.stripeProducts.sync` | `destructive` | Import one product and its prices from Stripe. Stripe Billing only. |
| `stripeProducts.syncAll` | `outseta.api.stripeProducts.syncAll` | `destructive` | Import all products and prices from Stripe. Stripe Billing only. |
| `stripeProducts.update` | `outseta.api.stripeProducts.update` | `destructive` | Change a product or its prices, in Stripe too. Read it first and send back what should stay. Stripe Billing only. |
| `stripePromotionCodes.create` | `outseta.api.stripePromotionCodes.create` | `destructive` | Create a code people can redeem for a coupon, in Stripe too. Stripe Billing only. |
| `stripePromotionCodes.end` | `outseta.api.stripePromotionCodes.end` | `destructive` | End a promotion code for good, in Stripe too. Put the same Uid in the body, because that is the one Outseta reads. Stripe Billing only. |
| `stripePromotionCodes.find` | `outseta.api.stripePromotionCodes.find` | `read` | Find an active promotion code by its exact spelling. Outseta answers 404 when none matches. |
| `stripePromotionCodes.get` | `outseta.api.stripePromotionCodes.get` | `read` | Get one promotion code. |
| `stripePromotionCodes.list` | `outseta.api.stripePromotionCodes.list` | `read` | List promotion codes. |
| `stripeSubscriptions.cancel` | `outseta.api.stripeSubscriptions.cancel` | `destructive` | Cancel a Stripe subscription at the end of the period, or now with cancelImmediately. Stripe Billing only. The account's automations may message the customer. |
| `stripeSubscriptions.change` | `outseta.api.stripeSubscriptions.change` | `destructive` | Move a Stripe subscription to other prices or quantities. Preview it first with stripeSubscriptions.previewChange. Stripe Billing only. The account's automations may message the customer. |
| `stripeSubscriptions.create` | `outseta.api.stripeSubscriptions.create` | `destructive` | Start a Stripe subscription for an account. Stripe charges it unless there is a trial. Stripe Billing only. The account's automations may message the customer. |
| `stripeSubscriptions.extend` | `outseta.api.stripeSubscriptions.extend` | `destructive` | Move the next invoice to ToDate, with no charge for the time between. Stripe Billing only. |
| `stripeSubscriptions.list` | `outseta.api.stripeSubscriptions.list` | `read` | List subscriptions from Stripe Billing. |
| `stripeSubscriptions.pause` | `outseta.api.stripeSubscriptions.pause` | `destructive` | Stop collecting payment on a subscription until ResumesAt, or until you resume it. Stripe Billing only. |
| `stripeSubscriptions.previewChange` | `outseta.api.stripeSubscriptions.previewChange` | `read` | See the invoice a change of prices would create, without making it. Set asOf to a later date to preview it then. |
| `stripeSubscriptions.releaseSchedule` | `outseta.api.stripeSubscriptions.releaseSchedule` | `destructive` | Drop the changes scheduled for a subscription, so it keeps what it has. Stripe Billing only. |
| `stripeSubscriptions.resume` | `outseta.api.stripeSubscriptions.resume` | `destructive` | Collect payment on a paused subscription again. Stripe Billing only. |
| `stripeSubscriptions.start` | `outseta.api.stripeSubscriptions.start` | `destructive` | End a trial now, so the subscription starts and is invoiced. Stripe Billing only. The account's automations may message the customer. |
| `stripeSubscriptions.sync` | `outseta.api.stripeSubscriptions.sync` | `destructive` | Import subscriptions from Stripe into Outseta. Set productUid for one product. Stripe Billing only. |
| `stripeSubscriptions.uncancel` | `outseta.api.stripeSubscriptions.uncancel` | `destructive` | Take back a cancellation, so the subscription renews and pays again. Stripe Billing only. The account's automations may message the customer. |
| `subscriptionAddOns.create` | `outseta.api.subscriptionAddOns.create` | `destructive` | Add an add-on to a subscription and charge for it. Outseta billing only. The account's automations may message the customer. |
| `subscriptionAddOns.end` | `outseta.api.subscriptionAddOns.end` | `destructive` | Stop an add-on from renewing. Outseta billing only. |
| `subscriptionAddOns.expire` | `outseta.api.subscriptionAddOns.expire` | `destructive` | End an add-on now. Outseta billing only. |
| `subscriptionAddOns.get` | `outseta.api.subscriptionAddOns.get` | `read` | Get one add-on on a subscription. |
| `subscriptionAddOns.list` | `outseta.api.subscriptionAddOns.list` | `read` | List add-ons on subscriptions. status is current, future or past. |
| `subscriptionAddOns.preview` | `outseta.api.subscriptionAddOns.preview` | `read` | See the invoice for adding an add-on, without adding it. |
| `subscriptionAddOns.requireUpgrade` | `outseta.api.subscriptionAddOns.requireUpgrade` | `destructive` | Make people on this account change their add-on when they next sign in. Outseta billing only. |
| `subscriptions.addDiscount` | `outseta.api.subscriptions.addDiscount` | `destructive` | Put a discount coupon on a subscription. discountUid is the Uid from discounts.list. Outseta billing only. |
| `subscriptions.change` | `outseta.api.subscriptions.change` | `destructive` | Move an account to another plan, term, quantity or set of add-ons. An upgrade starts and charges now. Other changes wait for the renewal unless startImmediately is true. Preview it first with subscriptions.previewChange. Outseta billing only. The account's automations may message the customer. |
| `subscriptions.createFirst` | `outseta.api.subscriptions.createFirst` | `destructive` | Put an account on its first plan. A paid plan is charged at once unless it has a trial. Outseta billing only. The account's automations may message the customer. |
| `subscriptions.get` | `outseta.api.subscriptions.get` | `read` | Get one subscription. |
| `subscriptions.list` | `outseta.api.subscriptions.list` | `read` | List subscriptions. status is current, future or past. |
| `subscriptions.previewChange` | `outseta.api.subscriptions.previewChange` | `read` | See the invoice a plan change would create, without making the change. |
| `subscriptions.previewCharge` | `outseta.api.subscriptions.previewCharge` | `read` | See the first invoice a plan would create, without creating anything. Set asOf to renewal for the renewal invoice. |
| `subscriptions.remove` | `outseta.api.subscriptions.remove` | `destructive` | Delete a subscription that has not started yet. Outseta refuses the current one. |
| `subscriptions.removeDiscount` | `outseta.api.subscriptions.removeDiscount` | `destructive` | End the discount on a subscription now. |
| `subscriptions.requireUpgrade` | `outseta.api.subscriptions.requireUpgrade` | `destructive` | Make people on this account choose another plan when they next sign in. Outseta billing only. |
| `tags.create` | `outseta.api.tags.create` | `write` | Create a tag for one kind of record. If the name is already there, Outseta returns that tag and only updates its color. |
| `tags.get` | `outseta.api.tags.get` | `read` | Get one tag. |
| `tags.list` | `outseta.api.tags.list` | `read` | List tags. Set entityType to Case, Segment, Broadcast, Article or Template for one kind. |
| `tags.remove` | `outseta.api.tags.remove` | `destructive` | Delete a tag and take it off every record that has it. |
| `tags.update` | `outseta.api.tags.update` | `write` | Rename a tag or change its color. |
| `templates.addTags` | `outseta.api.templates.addTags` | `write` | Add tags to a template. The tags already there stay, and a Uid that names no tag is skipped. |
| `templates.create` | `outseta.api.templates.create` | `write` | Create an email template, layout or saved reply. Subject and Body are Liquid. Set Tag to template for one that templates.send can use. |
| `templates.get` | `outseta.api.templates.get` | `read` | Get one template with its body and design. |
| `templates.list` | `outseta.api.templates.list` | `read` | List email templates, layouts, saved replies and system emails. |
| `templates.listSentEmails` | `outseta.api.templates.listSentEmails` | `read` | List the one-off emails sent from any template, with opens and clicks. |
| `templates.listSentEmailsByTemplate` | `outseta.api.templates.listSentEmailsByTemplate` | `read` | List the one-off emails sent from one template, with opens and clicks. |
| `templates.listTags` | `outseta.api.templates.listTags` | `read` | List the tags on a template. |
| `templates.listTransactionalSettings` | `outseta.api.templates.listTransactionalSettings` | `read` | See which automatic emails to your customers are on. |
| `templates.remove` | `outseta.api.templates.remove` | `destructive` | Delete a template. Outseta refuses system emails and any template already used in an email. |
| `templates.removeTag` | `outseta.api.templates.removeTag` | `write` | Take one tag off a template. The tag itself stays. |
| `templates.replaceTags` | `outseta.api.templates.replaceTags` | `destructive` | Set the full list of tags on a template. Any tag you leave out comes off, and an empty list removes them all. |
| `templates.send` | `outseta.api.templates.send` | `destructive` | Email a template to one person now. People who bounced, unsubscribed or reported spam are skipped. |
| `templates.update` | `outseta.api.templates.update` | `destructive` | Edit a template or a live system email, such as the sign-up confirmation. Later emails use the new text. On an Outseta account that is not verified yet, updating a system email pauses all email sending of the account. A system email you never edited gets a new Uid, which the reply holds. Fields you leave out stay, and null clears one. When you change the Body of a template that has a Design, send Design as null too. |
| `templates.updateTransactionalSettings` | `outseta.api.templates.updateTransactionalSettings` | `destructive` | Turn automatic emails to your customers on or off. Settings you leave out stay as they are. |
| `tickets.addCustomerResponse` | `outseta.api.tickets.addCustomerResponse` | `destructive` | Add a message to a ticket as the person who opened it. It reopens the conversation for your team. |
| `tickets.create` | `outseta.api.tickets.create` | `write` | Open a ticket for a person without emailing them. Name the person by Uid or Email. The account's automations may message the customer. |
| `tickets.createAndNotify` | `outseta.api.tickets.createAndNotify` | `destructive` | Open a ticket and let Outseta email the person that it was received. The account's automations may message the customer. |
| `tickets.get` | `outseta.api.tickets.get` | `read` | Get one ticket. Set fields to *,CaseHistories.* to read the whole conversation. |
| `tickets.list` | `outseta.api.tickets.list` | `read` | List support tickets. Search with q, or filter by Status: 1 open, 2 closed, 3 spam. |
| `tickets.remove` | `outseta.api.tickets.remove` | `destructive` | Delete a ticket with its replies, notes and attachments. Outseta cannot bring it back. |
| `tickets.replaceTags` | `outseta.api.tickets.replaceTags` | `destructive` | Set the full list of tags on a ticket. Keep a tag by sending its entry with the CaseTag Uid, add one with only Tag, and leave one out to remove it. |
| `tickets.reply` | `outseta.api.tickets.reply` | `destructive` | Send the customer a reply on a ticket. Case names the same ticket as caseUid. |
| `tickets.update` | `outseta.api.tickets.update` | `write` | Close, reopen, assign or rename a ticket. Fields you leave out stay. The account's automations may message the customer. |
| `usage.create` | `outseta.api.usage.create` | `destructive` | Record usage that Outseta bills at the end of the month. SubscriptionAddOn is the usage add-on on the subscription. Outseta billing only. |

## Auth

In Outseta, open Settings → Integrations → API Keys and create a key. Copy the secret then, because Outseta shows it once. The address is the one ending in .outseta.com.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/outseta

## License

Apache-2.0
