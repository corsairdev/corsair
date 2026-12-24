# @corsair-dev/plugandpay

Look up Plug&Pay orders, subscriptions and customers. Refund or cancel them, and manage products, prices, checkouts, promotions and rules.

## Install

```bash
pnpm add @corsair-dev/plugandpay
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `checkoutContent.applyTheme` | `plugandpay.api.checkoutContent.applyTheme` | `write` | Give a checkout one of your existing themes. The theme ID is in its address in the admin. |
| `checkoutContent.getButton` | `plugandpay.api.checkoutContent.getButton` | `read` | Get a checkout's order button and guarantee text. |
| `checkoutContent.getCountdown` | `plugandpay.api.checkoutContent.getCountdown` | `read` | Get a checkout's countdown timer. The list is empty when there is none. |
| `checkoutContent.getHeader` | `plugandpay.api.checkoutContent.getHeader` | `read` | Get a checkout's title and introduction. |
| `checkoutContent.getSellingPoints` | `plugandpay.api.checkoutContent.getSellingPoints` | `read` | Get a checkout's selling points. |
| `checkoutContent.getValueStack` | `plugandpay.api.checkoutContent.getValueStack` | `read` | Get the list of what buyers get and what it is worth. |
| `checkoutContent.getVideos` | `plugandpay.api.checkoutContent.getVideos` | `read` | Get the videos on a checkout. |
| `checkoutContent.linkMedia` | `plugandpay.api.checkoutContent.linkMedia` | `write` | Show media library files on a checkout. File IDs are in the media library of the admin, and relation types in checkoutContent.listMediaRelationTypes. |
| `checkoutContent.listMedia` | `plugandpay.api.checkoutContent.listMedia` | `read` | List the media library files linked to a checkout. |
| `checkoutContent.listMediaRelationTypes` | `plugandpay.api.checkoutContent.listMediaRelationTypes` | `read` | List the places on a checkout where a file can be shown, for checkoutContent.linkMedia. |
| `checkoutContent.listTestimonials` | `plugandpay.api.checkoutContent.listTestimonials` | `read` | List the testimonials on a checkout. |
| `checkoutContent.saveTestimonial` | `plugandpay.api.checkoutContent.saveTestimonial` | `write` | Add or change a testimonial on a checkout. |
| `checkoutContent.setButton` | `plugandpay.api.checkoutContent.setButton` | `write` | Change a checkout's order button and guarantee text. |
| `checkoutContent.setCountdown` | `plugandpay.api.checkoutContent.setCountdown` | `destructive` | Create or change the countdown timer. When it runs out it can close the checkout or send buyers elsewhere. |
| `checkoutContent.setHeader` | `plugandpay.api.checkoutContent.setHeader` | `write` | Change a checkout's title and introduction. |
| `checkoutContent.setPaymentButtonText` | `plugandpay.api.checkoutContent.setPaymentButtonText` | `write` | Change the short texts under the payment button. |
| `checkoutContent.setSellingPoints` | `plugandpay.api.checkoutContent.setSellingPoints` | `destructive` | Replace a checkout's selling points. |
| `checkoutContent.setValueStack` | `plugandpay.api.checkoutContent.setValueStack` | `destructive` | Replace the list of what buyers get and what it is worth. It changes no price. |
| `checkoutContent.setVideo` | `plugandpay.api.checkoutContent.setVideo` | `write` | Show a video on a checkout by its address. |
| `checkoutContent.unlinkMedia` | `plugandpay.api.checkoutContent.unlinkMedia` | `write` | Take a file off a checkout. It stays in the media library. |
| `checkoutPrices.create` | `plugandpay.api.checkoutPrices.create` | `destructive` | Add a price to a checkout. It wins over the product's prices. |
| `checkoutPrices.delete` | `plugandpay.api.checkoutPrices.delete` | `destructive` | Delete a checkout's price. The product's own price applies again. |
| `checkoutPrices.deleteStrategy` | `plugandpay.api.checkoutPrices.deleteStrategy` | `destructive` | Remove the rule that changes a checkout's price, so its regular price applies. |
| `checkoutPrices.get` | `plugandpay.api.checkoutPrices.get` | `read` | Get one price of a checkout. |
| `checkoutPrices.getStrategy` | `plugandpay.api.checkoutPrices.getStrategy` | `read` | Get the rule that changes a checkout's price over time. Answers 404 when your shop doesn't have dynamic pricing. |
| `checkoutPrices.list` | `plugandpay.api.checkoutPrices.list` | `read` | List the prices set on a checkout. They win over the product's prices. |
| `checkoutPrices.listStates` | `plugandpay.api.checkoutPrices.listStates` | `read` | List past price states of a checkout. Set activates_before to a future time to see planned ones too. |
| `checkoutPrices.update` | `plugandpay.api.checkoutPrices.update` | `destructive` | Change a price on a checkout. |
| `checkouts.copy` | `plugandpay.api.checkouts.copy` | `destructive` | Copy a checkout. The copy gets its own link and can be open for orders right away. |
| `checkouts.create` | `plugandpay.api.checkouts.create` | `destructive` | Create a checkout, the page where buyers order a product. Check is_active in the reply to see whether it is open. |
| `checkouts.delete` | `plugandpay.api.checkouts.delete` | `destructive` | Delete a checkout. checkouts.restore brings it back. |
| `checkouts.get` | `plugandpay.api.checkouts.get` | `read` | Get one checkout. |
| `checkouts.list` | `plugandpay.api.checkouts.list` | `read` | List checkouts by name, product or status. include adds product, pricing, confirmation, statistics and more. |
| `checkouts.restore` | `plugandpay.api.checkouts.restore` | `destructive` | Bring a deleted checkout back, so its link can sell again. |
| `checkouts.update` | `plugandpay.api.checkouts.update` | `destructive` | Change a checkout's price, product, thank-you page or name, or open and close it with is_active. |
| `countries.list` | `plugandpay.api.countries.list` | `read` | List the countries Plug&Pay supports. |
| `orderBumps.create` | `plugandpay.api.orderBumps.create` | `destructive` | Offer an extra product on a checkout. |
| `orderBumps.list` | `plugandpay.api.orderBumps.list` | `read` | List the extra offers shown on a checkout. |
| `orderBumps.update` | `plugandpay.api.orderBumps.update` | `destructive` | Change an extra offer on a checkout: its product, texts or reminder. |
| `orders.addComment` | `plugandpay.api.orders.addComment` | `write` | Add an internal note to an order. |
| `orders.create` | `plugandpay.api.orders.create` | `destructive` | Create an order. The payment type decides what happens: mail sends the customer a payment link, mandate charges by direct debit, manual does neither. The account's automations may message the customer. |
| `orders.delete` | `plugandpay.api.orders.delete` | `destructive` | Delete an order. |
| `orders.get` | `plugandpay.api.orders.get` | `read` | Get one order. include adds billing, items, payment, comments and more. |
| `orders.getPayment` | `plugandpay.api.orders.getPayment` | `read` | Get the payment of an order with its status and link. |
| `orders.list` | `plugandpay.api.orders.list` | `read` | List orders, newest first, by customer, product, payment status or date. include adds billing, items, payment, comments and more. |
| `orders.listComments` | `plugandpay.api.orders.listComments` | `read` | List the internal notes on an order. |
| `orders.refund` | `plugandpay.api.orders.refund` | `destructive` | Refund an order to the customer and create its credit order. The order needs an invoice number and no earlier refund. It is accepted, not finished: check it with orders.getPayment. The account's automations may message the customer. |
| `orders.setPaymentStatus` | `plugandpay.api.orders.setPaymentStatus` | `destructive` | Set an order's payment status by hand. It moves no money, but can start rules such as giving access. The account's automations may message the customer. |
| `orders.setTags` | `plugandpay.api.orders.setTags` | `write` | Replace an order's tags or hide it in the admin. orders.update takes your own stored values (meta), which it replaces as a whole. |
| `orders.update` | `plugandpay.api.orders.update` | `destructive` | Change an order's billing or shipping details, debtor status, payment status or cancellation date. The account's automations may message the customer. |
| `productPrices.create` | `plugandpay.api.productPrices.create` | `destructive` | Add a price to a product. Checkouts without their own prices offer it right away. |
| `productPrices.delete` | `plugandpay.api.productPrices.delete` | `destructive` | Delete a product's price. |
| `productPrices.get` | `plugandpay.api.productPrices.get` | `read` | Get one price of a product. |
| `productPrices.list` | `plugandpay.api.productPrices.list` | `read` | List a product's prices. Prices set on a checkout win over these. |
| `productPrices.update` | `plugandpay.api.productPrices.update` | `destructive` | Change a product's price. |
| `products.copy` | `plugandpay.api.products.copy` | `write` | Copy a product with its prices and custom fields. The copy is named "... - Copy" and has no checkout. |
| `products.create` | `plugandpay.api.products.create` | `write` | Create a product. Buyers order it through a checkout that sells it. |
| `products.delete` | `plugandpay.api.products.delete` | `destructive` | Delete a product. |
| `products.editDetails` | `plugandpay.api.products.editDetails` | `write` | Change a product's titles, description, SKU, group or ledger number. Price, stock and link stay as they are. |
| `products.get` | `plugandpay.api.products.get` | `read` | Get one product. |
| `products.list` | `plugandpay.api.products.list` | `read` | List products, with search and filters. include adds pricing, checkouts, custom_fields or statistics. |
| `products.update` | `plugandpay.api.products.update` | `destructive` | Change a product, including its price, stock, link name or marketplace listing. Checkouts that sell it change too. |
| `promotions.create` | `plugandpay.api.promotions.create` | `destructive` | Create a promotion with a code buyers can use. |
| `promotions.delete` | `plugandpay.api.promotions.delete` | `destructive` | Delete a promotion, so its codes stop working. |
| `promotions.get` | `plugandpay.api.promotions.get` | `read` | Get one promotion. |
| `promotions.list` | `plugandpay.api.promotions.list` | `read` | List discount promotions with their codes. |
| `promotions.update` | `plugandpay.api.promotions.update` | `destructive` | Change a promotion's discount, code, limits or dates. |
| `rules.create` | `plugandpay.api.rules.create` | `destructive` | Create a rule that is live right away, such as calling a webhook, giving access in Huddle or tagging in ActiveCampaign when something happens. |
| `rules.delete` | `plugandpay.api.rules.delete` | `destructive` | Delete a rule, so it stops running. Rules named Corsair ... deliver events to Corsair. |
| `rules.get` | `plugandpay.api.rules.get` | `read` | Get one rule. Its webhook key is left out. |
| `rules.list` | `plugandpay.api.rules.list` | `read` | List rules by product, checkout, form or driver. Webhook keys are left out. |
| `rules.update` | `plugandpay.api.rules.update` | `destructive` | Change a rule. If you send action_data for a webhook, send its api_key again too, because reads leave it out. Rules named Corsair ... deliver events to Corsair. |
| `subscriptions.addComment` | `plugandpay.api.subscriptions.addComment` | `write` | Add an internal note to a subscription. |
| `subscriptions.cancel` | `plugandpay.api.subscriptions.cancel` | `destructive` | Cancel a subscription, now or from termination_at. Reason 99 is another reason, which goes in cancellation_reason. The account's automations may message the customer. |
| `subscriptions.create` | `plugandpay.api.subscriptions.create` | `destructive` | Create a subscription that bills the customer from billing.schedule.next_at. notifications ["invoice"] forces the invoice email. The account's automations may message the customer. |
| `subscriptions.delete` | `plugandpay.api.subscriptions.delete` | `destructive` | Delete a subscription with its history. Use subscriptions.cancel to stop it and keep the record. |
| `subscriptions.get` | `plugandpay.api.subscriptions.get` | `read` | Get one subscription. include adds billing, product, pricing and more. |
| `subscriptions.list` | `plugandpay.api.subscriptions.list` | `read` | List subscriptions and instalment plans by customer, product, status, price or date. include adds billing, product, pricing and more. |
| `subscriptions.listComments` | `plugandpay.api.subscriptions.listComments` | `read` | List the internal notes on a subscription. |
| `subscriptions.moveBillingDate` | `plugandpay.api.subscriptions.moveBillingDate` | `destructive` | Move the next billing date of a subscription forward or back. |
| `subscriptions.resume` | `plugandpay.api.subscriptions.resume` | `destructive` | Resume a canceled subscription, so it bills again. The account's automations may message the customer. |
| `subscriptions.update` | `plugandpay.api.subscriptions.update` | `destructive` | Change a subscription's price, product, billing details or schedule. meta replaces all stored values. The account's automations may message the customer. |
| `taxRates.list` | `plugandpay.api.taxRates.list` | `read` | List the tax rates of your country, or another with country. |

## Auth

Create an access token under **Settings > Developers** in Plug&Pay.

## Webhooks

Handles 15 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/plugandpay

## License

Apache-2.0
