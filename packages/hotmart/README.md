# @corsair-dev/hotmart

Look up Hotmart sales, commissions, subscribers and course progress. Refund sales, manage subscriptions, and create coupons and payment links.

## Install

```bash
pnpm add @corsair-dev/hotmart
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.me` | `hotmart.api.account.me` | `read` | Get your own Hotmart profile: name, email, phone, address, time zone and commission currency. |
| `coupons.create` | `hotmart.api.coupons.create` | `destructive` | Create a coupon buyers can use. It doesn't work for subscription products. discount is a share, so 0.2 takes 20% off. Add offer_ids to limit it, or affiliate to share it with one affiliate. |
| `coupons.delete` | `hotmart.api.coupons.delete` | `destructive` | Delete a coupon, so its code stops working. Find its ID with coupons.list. |
| `coupons.list` | `hotmart.api.coupons.list` | `read` | List a product's coupons, or find one by its code. |
| `installments.negotiate` | `hotmart.api.installments.negotiate` | `destructive` | Create a Pix or bank slip a buyer can use to pay overdue instalments, with an optional discount. Hotmart returns the payment code; it doesn't say it contacts the buyer. Hotmart Club subscriptions allow only the latest instalment, others up to five. |
| `modules.list` | `hotmart.api.modules.list` | `read` | List the modules of a members area. |
| `modules.listPages` | `hotmart.api.modules.listPages` | `read` | List the pages of a module, with ratings, comments and release rules. |
| `paymentLinks.addOffer` | `hotmart.api.paymentLinks.addOffer` | `destructive` | Add another price to a payment link. With is_main_offer true it becomes the price buyers see by default. |
| `paymentLinks.addPlan` | `hotmart.api.paymentLinks.addPlan` | `destructive` | Add another subscription plan to a payment link, with an optional trial. |
| `paymentLinks.chargeAmount` | `hotmart.api.paymentLinks.chargeAmount` | `destructive` | Charge a customer's saved payment details for an amount. The payment runs in the background, so check it with sales.list or a webhook. |
| `paymentLinks.chargeOffer` | `hotmart.api.paymentLinks.chargeOffer` | `destructive` | Charge a customer's saved payment details for an offer. The payment runs in the background, so check it with sales.list or a webhook. |
| `paymentLinks.create` | `hotmart.api.paymentLinks.create` | `destructive` | Create a payment link: a live checkout anyone with the address can pay on, once or as a subscription. By default Hotmart doesn't email these buyers. For later charges with paymentLinks.chargeOffer or chargeAmount, set is_future_billing_allowed and link_callback_url: Hotmart sends the token there. |
| `paymentLinks.list` | `hotmart.api.paymentLinks.list` | `read` | List your payment links and their addresses. |
| `products.list` | `hotmart.api.products.list` | `read` | List your products with their ID, ucode, status and format. |
| `products.listOffers` | `hotmart.api.products.listOffers` | `read` | List a product's offers with price, code and checkout link. |
| `products.listPlans` | `hotmart.api.products.listPlans` | `read` | List the subscription plans of a product with price and billing period. |
| `products.setBuyerEmails` | `hotmart.api.products.setBuyerEmails` | `destructive` | Turn Hotmart's transactional emails to a product's buyers on or off. Off means buyers no longer get purchase and access emails from Hotmart. |
| `sales.createBankSlip` | `hotmart.api.sales.createBankSlip` | `destructive` | Issue a new bank slip (boleto) for a sale and get its link. You must be the seller. Hotmart doesn't say what happens to the old slip. |
| `sales.list` | `hotmart.api.sales.list` | `read` | List your sales with buyer, product, price, payment and Hotmart's fee. Only APPROVED and COMPLETE sales are returned unless you filter by transaction or transaction_status. |
| `sales.listCommissions` | `hotmart.api.sales.listCommissions` | `read` | List how each sale's commission was split between producer, co-producers and affiliates. |
| `sales.listParticipants` | `hotmart.api.sales.listParticipants` | `read` | List the people in each sale, such as buyer, producer and affiliate, with their contact details. |
| `sales.listPriceDetails` | `hotmart.api.sales.listPriceDetails` | `read` | Break down what each buyer paid: base price, tax, instalment interest and coupon. |
| `sales.refund` | `hotmart.api.sales.refund` | `destructive` | Refund a sale to the buyer. The sale must be approved or complete, out of any trial, and inside its refund period (30 days when an affiliate sold it). BACS and SEPA payments can't be refunded here. |
| `sales.summarize` | `hotmart.api.sales.summarize` | `read` | Add up commission per currency for the sales that match your filters. |
| `students.getProgress` | `hotmart.api.students.getProgress` | `read` | List the lessons of one student and which ones they completed. |
| `students.list` | `hotmart.api.students.list` | `read` | List the students of a members area with their role, progress and last visit. Filter by all or part of an email address. |
| `subscriptions.cancel` | `hotmart.api.subscriptions.cancel` | `destructive` | Cancel one subscription. Hotmart emails the subscriber unless send_mail is false. |
| `subscriptions.cancelMany` | `hotmart.api.subscriptions.cancelMany` | `destructive` | Cancel several subscriptions. Hotmart emails each subscriber unless send_mail is false. Read fail_subscriptions for any that weren't canceled. |
| `subscriptions.changeBillingDay` | `hotmart.api.subscriptions.changeBillingDay` | `destructive` | Change the day of the month an active or overdue subscription is billed on. It takes effect after the next charge that is already scheduled, and isn't possible during a trial. |
| `subscriptions.list` | `hotmart.api.subscriptions.list` | `read` | List subscriptions by product, plan, status, subscriber or date. Without dates, Hotmart looks at the last 30 days. |
| `subscriptions.listPlanOptions` | `hotmart.api.subscriptions.listPlanOptions` | `read` | List the plans subscribers can be moved to. Pass subscriber codes, a product, or offer codes. |
| `subscriptions.listPurchases` | `hotmart.api.subscriptions.listPurchases` | `read` | List every payment one subscriber has made. |
| `subscriptions.listTransactions` | `hotmart.api.subscriptions.listTransactions` | `read` | List the recurring payments of your subscriptions, paid and unpaid, with offer, subscriber and next retry. |
| `subscriptions.reactivate` | `hotmart.api.subscriptions.reactivate` | `destructive` | Email the subscriber a request to reactivate a canceled or overdue subscription. It resumes once they accept, and with charge true they are charged then. |
| `subscriptions.reactivateMany` | `hotmart.api.subscriptions.reactivateMany` | `destructive` | Email several subscribers a request to reactivate. Each subscription resumes once they accept, and with charge true they are charged then. Read fail_subscriptions for any that weren't reactivated. |
| `subscriptions.summarize` | `hotmart.api.subscriptions.summarize` | `read` | List each subscription's lifetime, plan and latest recurring payment. |
| `subscriptions.switchPlan` | `hotmart.api.subscriptions.switchPlan` | `destructive` | Move a subscriber to another plan of the product, by its offer code from subscriptions.listPlanOptions. Check status in the reply: SUCCESS or ERROR. |
| `tickets.getEvent` | `hotmart.api.tickets.getEvent` | `read` | Get an event's name, dates and ticket batches. |
| `tickets.listParticipants` | `hotmart.api.tickets.listParticipants` | `read` | List an event's tickets with buyer, participant and check-in status. |

## Auth

Create a credential under **Tools > Developer Credentials** in Hotmart and copy its Client ID and Client Secret.

## Webhooks

Handles 16 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hotmart

## License

Apache-2.0
