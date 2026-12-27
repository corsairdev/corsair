# @corsair-dev/commas

Sell through Commas (formerly Fanbasis): checkout links, products, discount codes, subscriptions and upgrades, customers, transactions and refunds, invoices and webhooks.

## Install

```bash
pnpm add @corsair-dev/commas
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `checkoutSessions.create` | `commas.api.checkoutSessions.create` | `write` | Create a payment link for something you sell: once, for one buyer, or as a subscription. The link works at once for anyone who has it. The price is in cents. For a payment at sign-up use products.create. |
| `checkoutSessions.createEmbedded` | `commas.api.checkoutSessions.createEmbedded` | `write` | Create a secret for a checkout inside your own website. The page is https://embedded.fanbasis.io/session/{your handle}/{product id}/{checkout_session_secret}, and one secret works for all your products. |
| `checkoutSessions.delete` | `commas.api.checkoutSessions.delete` | `destructive` | Delete a checkout session for good. Its payment link stops working. Payments and subscriptions made through it stay. |
| `checkoutSessions.get` | `commas.api.checkoutSessions.get` | `read` | Get the product, price, subscription terms and end date behind a payment link. product.id is the number of the product, which some other operations need. |
| `checkoutSessions.listTransactions` | `commas.api.checkoutSessions.listTransactions` | `read` | List the payments made through one checkout session. Amounts are in dollars. |
| `checkoutSessions.updateEmbedded` | `commas.api.checkoutSessions.updateEmbedded` | `destructive` | Add or change values on an embedded checkout session. One secret can stand in a whole website, so the change counts at once for every checkout and product that uses it. Names you leave out stay. allowed_payment_methods takes the place of the list there: with only crypto in it, nobody can pay by card any more. |
| `customers.charge` | `commas.api.customers.charge` | `destructive` | Charge a saved payment method now, without a checkout page. You give cents and the reply has dollars. Commas must have turned on manual rebilling for you, and the customer needs an earlier paid purchase and an authorized subscription. "No authorized subscription" is about that, not about a wrong id. Only the status succeeded means paid: a bank payment can still be under way, and the reply then says so in note. |
| `customers.list` | `commas.api.customers.list` | `read` | List customers, or find them by name, email or phone, with what they spent in dollars. The id here is the number other customer operations need. |
| `customers.listPaymentMethods` | `commas.api.customers.listPaymentMethods` | `read` | List the saved payment methods of a customer. Of a card you see the brand, the last four digits and the month it ends. |
| `discountCodes.create` | `commas.api.discountCodes.create` | `destructive` | Create a discount code, which buyers can use at once. A cash value is in dollars: 1000 takes $1,000 off. |
| `discountCodes.delete` | `commas.api.discountCodes.delete` | `destructive` | Delete a discount code. Subscribers who used it keep their discount. |
| `discountCodes.get` | `commas.api.discountCodes.get` | `read` | Get one discount code with its terms and how often it was used. |
| `discountCodes.list` | `commas.api.discountCodes.list` | `read` | List discount codes with their terms and how often each was used. value is a percentage or dollars, by type. |
| `discountCodes.update` | `commas.api.discountCodes.update` | `destructive` | Replace a discount code. Send every value, because this is a full replacement: what is missing is gone. discountCodes.get shows them under other names: type is discount_type here, and services have ids in letters where service_ids takes numbers. |
| `invoices.create` | `commas.api.invoices.create` | `destructive` | Create an invoice and email it to the recipient at once, with a page to pay on. Prices are in cents. No call changes it afterwards. invoices.void cancels it. |
| `invoices.get` | `commas.api.invoices.get` | `read` | Get one invoice with its lines, taxes and history. Amounts are in cents. |
| `invoices.getNextNumber` | `commas.api.invoices.getNextNumber` | `read` | Get the next free invoice number of the account. |
| `invoices.list` | `commas.api.invoices.list` | `read` | List invoices, or find them by status, date, number or recipient. Amounts are in cents. |
| `invoices.markPaid` | `commas.api.invoices.markPaid` | `destructive` | Record that an invoice was paid outside Commas. No card is charged. The status becomes paid_off_platform, and there is no call that takes it back. |
| `invoices.resend` | `commas.api.invoices.resend` | `destructive` | Email an open invoice to its recipient again, as a reminder. Paid and canceled ones are refused. |
| `invoices.void` | `commas.api.invoices.void` | `destructive` | Void an open invoice, so that nobody can pay it any more. Its status becomes canceled. |
| `products.create` | `commas.api.products.create` | `write` | Create a product and get its payment link, which works at once for anyone who has it. The price is in dollars: 19.99, not 1999. |
| `products.list` | `commas.api.products.list` | `read` | List your products with price in dollars and payment link. Courses and community products are not in it. |
| `products.listTransactions` | `commas.api.products.listTransactions` | `read` | List the payments for one product. It takes the number of the product. Amounts are in dollars. |
| `subscriptionLinks.create` | `commas.api.subscriptionLinks.create` | `write` | Create a payment link for a subscription with all that belongs to it: courses, Discord roles, Telegram chats, extra products. The link works at once for anyone who has it. The price is in dollars. checkoutSessions.delete removes it. |
| `subscriptionLinks.preview` | `commas.api.subscriptionLinks.preview` | `read` | See what subscriptionLinks.create would make of the same values. Commas says it returns this "without persisting anything". |
| `subscriptions.cancel` | `commas.api.subscriptions.cancel` | `destructive` | Cancel a subscription now. No further payment is taken, and access mostly lasts until the end of the paid period. In a free trial or sign-up period, Discord and Telegram access ends at once. "Not found or not active" also comes back for one that was cancelled before. |
| `subscriptions.extend` | `commas.api.subscriptions.extend` | `destructive` | Move the next payment of a customer back by a number of days, so they pay later. Commas has no call that takes it back, and calling it again adds the days again. Only for active subscriptions. |
| `subscriptions.list` | `commas.api.subscriptions.list` | `read` | List who is subscribed to what, over all products. One-time buyers can be in it, with the status onetime_service. Take the number in id for the other subscription operations. |
| `subscriptions.listForProduct` | `commas.api.subscriptions.listForProduct` | `read` | List the subscriptions of one product, with the next payment date. It takes the number of the product. |
| `subscriptions.listForSession` | `commas.api.subscriptions.listForSession` | `read` | List the subscriptions that came from one checkout session, with the next payment date. |
| `subscriptions.listUpgrades` | `commas.api.subscriptions.listUpgrades` | `read` | List the dearer plans a subscriber can move to, with what each costs now in dollars. The list is empty when upgrades are off for your account, or the subscription is not active. |
| `subscriptions.previewUpgrade` | `commas.api.subscriptions.previewUpgrade` | `read` | Work out what a move to one plan costs now, in amount_due. Commas says that this neither charges the buyer nor modifies the subscription. |
| `subscriptions.upgrade` | `commas.api.subscriptions.upgrade` | `destructive` | Move a subscriber to a dearer plan. The old subscription ends for good and a new one starts, with a new id. immediate charges the saved payment method now. Look at subscriptions.previewUpgrade first and agree the amount with the customer. |
| `transactions.get` | `commas.api.transactions.get` | `read` | Get one payment with customer, product, fee, payout and refunds. Amounts are in dollars. |
| `transactions.list` | `commas.api.transactions.list` | `read` | List payments over all products, with fee and payout in dollars. The id here is a number, and transactions.get and transactions.refund may not find a payment by it. The order ID (ORD-...) or the id in letters works: paymentId of the event payment.succeeded. |
| `transactions.refund` | `commas.api.transactions.refund` | `destructive` | Give back all or part of a payment, now, to the way it was paid. You also pay the processing fee, shown as proportional_fee. A bank transfer (ACH) can be refunded only once it has settled. |
| `webhooks.create` | `commas.api.webhooks.create` | `destructive` | Send events, with details of buyers and payments, to an address. The signing secret in secret_key is shown only here. |
| `webhooks.delete` | `commas.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets no more events. |
| `webhooks.list` | `commas.api.webhooks.list` | `read` | List all webhooks with their events. It takes no paging. Of each address only the server is shown, so to make one again the whole address has to come from the person. |
| `webhooks.test` | `commas.api.webhooks.test` | `destructive` | Send a made-up event to the address of a webhook, which may act on it as if someone had paid. For payments and most subscription events the test has another shape than a real event. |

## Auth

In Commas, open Account, then API Keys, and create a key. A new key has every permission. Leave some out if you want less. A key from the Commas sandbox needs the environment set to sandbox.

## Webhooks

Handles 14 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/commas

## License

Apache-2.0
