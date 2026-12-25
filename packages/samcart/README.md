# @corsair-dev/samcart

Look up SamCart orders, customers, subscriptions and sales reports. Issue refunds and manage products, prices, coupons, upsells and funnels.

## Install

```bash
pnpm add @corsair-dev/samcart
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bookings.list` | `samcart.api.bookings.list` | `read` | List bookings. A booking is created when a buyer pays for a bookable product at checkout or accepts one as an upsell, and it starts as pending. |
| `charges.get` | `samcart.api.charges.get` | `read` | Get a single charge by id. |
| `charges.list` | `samcart.api.charges.list` | `read` | List charges. total is what the payment processor captured, and status says whether it was refunded. For refunded amounts, use refunds.list with charge_id. |
| `consents.update` | `samcart.api.consents.update` | `destructive` | Record a buyer's text message reply. opted_in confirms a pending SMS consent, opted_out stops texts to that number. A number that never consented, or that opted out, can't be opted in. |
| `coupons.create` | `samcart.api.coupons.create` | `destructive` | Create a coupon that works at checkout right away unless enabled is false or start_date is later. Several product_ids create one coupon each with the same code; none means every product. |
| `coupons.createDisabled` | `samcart.api.coupons.createDisabled` | `write` | Prepare a coupon that is turned off. Checkout refuses its code until coupons.update turns it on, but the code is already taken. |
| `coupons.get` | `samcart.api.coupons.get` | `read` | Get a single coupon by id. Soft-deleted coupons are returned with a non-null deleted_at instead of a 404, so coupon ids referenced by other resources always resolve. |
| `coupons.list` | `samcart.api.coupons.list` | `read` | List coupons. A coupon created for multiple products is one resource per product, all sharing the same code; a coupon with a null product_id applies to every product. A coupon limited to some variants or prices of a product has one resource per variant or price (variant_id, price_id). Soft-deleted coupons are never returned. |
| `coupons.update` | `samcart.api.coupons.update` | `destructive` | Change a coupon's code, discount, dates, products or whether it is on. It applies to new purchases only. Changing the discount, code or usage replaces every coupon record with that code, so read the new ids from the reply. |
| `customers.get` | `samcart.api.customers.get` | `read` | Get a single customer by id. Returns the same fields as the list endpoint plus all addresses on file for the customer and their stored payment methods. A customer may hold more than one address of the same type, for example after moving. Every address is returned, most recently used first, each carrying its type. A deleted customer is still retrievable by id, so a stored reference keeps resolving. On the list endpoint, deleted customers are returned only when filtering by id or legacy_id. |
| `customers.list` | `samcart.api.customers.list` | `read` | List customers. Lifetime value and order counts are not included; use the reports, or list orders and charges by customer_id. |
| `failedCharges.list` | `samcart.api.failedCharges.list` | `read` | List failed charges. Each entry is a payment attempt that did not succeed, with the processor error text in error. A failed rebill often has no order, so customer_id is resolved through the order when one exists and through the stored payment source otherwise. The customer_id filter matches either path, so when an attempt's order and payment source belong to different customer records (merged or duplicated customers, or a reassigned payment source) a match on the payment source can return an attempt whose customer_id is the order's customer instead of the filtered one. |
| `funnels.create` | `samcart.api.funnels.create` | `write` | Create a funnel of up to 5 existing upsells, each with an optional downsell. It is not shown to buyers until you set its products with funnels.update. |
| `funnels.get` | `samcart.api.funnels.get` | `read` | Get a single funnel. This resolves any funnel in the marketplace, including the ones created by attaching a single upsell to a product, so an id taken from the funnel performance report can always be looked up here. Those funnels are marked with single_upsell set to true. Funnels are deleted permanently, so a deleted funnel returns 404 rather than a record marked as deleted. |
| `funnels.list` | `samcart.api.funnels.list` | `read` | List funnels. Funnels created by attaching a single upsell to a product are excluded from this list; fetch one by id if you have its id from a report. Funnels are deleted permanently, so a deleted funnel is not returned here or by the single-funnel endpoint. |
| `funnels.update` | `samcart.api.funnels.update` | `destructive` | Change what a funnel offers, which products it is shown after, or both. Each list you send replaces the whole list, and an empty shown_after_product_ids takes the funnel off every product. |
| `orders.addProduct` | `samcart.api.orders.addProduct` | `destructive` | Charge a product to an existing order now, using the buyer's saved payment method. Send price_id when the product has more than one active price. |
| `orders.batchAddProducts` | `samcart.api.orders.batchAddProducts` | `destructive` | Charge products to many orders in bulk, using each buyer's saved payment method. Every product is charged to every order. Send product_ids or items, not both. Accepted, not finished: follow it with orders.getBatch. |
| `orders.get` | `samcart.api.orders.get` | `read` | Get one order with addresses, attribution, custom fields and full item detail. Totals show what was charged at checkout, so subtract refunds from refunds.list. |
| `orders.getBatch` | `samcart.api.orders.getBatch` | `read` | Get the totals of orders.batchAddProducts and up to 1000 failed charges. It is complete once processed equals total. |
| `orders.list` | `samcart.api.orders.list` | `read` | List orders with their totals, customer summary and a short item summary. Use orders.get for the complete record. |
| `orders.updateCustomFields` | `samcart.api.orders.updateCustomFields` | `write` | Update custom field values on an order, keyed by the slugs orders.get returns. Only the slugs you send change. An empty string or null erases the buyer's answer. |
| `prices.archive` | `samcart.api.prices.archive` | `destructive` | Archive a price, so buyers can no longer choose it. This cannot be undone. Existing subscribers keep it. The last active price of a product's checkout or of an own-link price cannot be archived; add another first. Archiving the Recommended price makes the first remaining price Recommended. |
| `prices.archiveSale` | `samcart.api.prices.archiveSale` | `destructive` | End a sale now, or cancel one that has not started. This cannot be undone; create a new sale instead. Buyers who already got the sale amount keep it. Archiving an archived sale changes nothing. |
| `prices.create` | `samcart.api.prices.create` | `destructive` | Add a price buyers can choose at a product's checkout, or on an own-link price with variant_id. Up to 10 active prices each. The first price added also keeps the current price as a named price. |
| `prices.createSale` | `samcart.api.prices.createSale` | `destructive` | Put a one-time price on sale: buyers pay amount instead of the price's amount from starts_at until ends_at, or until buyer_cap buyers have bought it at that amount. A price can have several sales, as long as they don't overlap. Recurring and archived prices cannot go on sale. |
| `prices.get` | `samcart.api.prices.get` | `read` | Get a single price by id (ULID), including an archived one. |
| `prices.list` | `samcart.api.prices.list` | `read` | List prices, oldest first: prices on products' checkouts and prices of own-link prices. Archived prices are included unless filtered with status. |
| `prices.update` | `samcart.api.prices.update` | `destructive` | Change a live price: its name, amount, billing or position, or make it the recommended one. Existing subscribers keep the terms they bought. |
| `prices.updateSale` | `samcart.api.prices.updateSale` | `destructive` | Change a sale. Send only the fields to change; a field left out keeps its value, and buyer_cap null removes the cap. The same rules as creating apply, and the cap cannot go below the buyers the sale already has. An archived sale cannot be changed. |
| `products.create` | `samcart.api.products.create` | `destructive` | Create a product that is live right away, one-time or with subscription terms. It stays in test mode only while no payment processor is connected. |
| `products.editDetails` | `samcart.api.products.editDetails` | `write` | Change a product's name, internal name, SKU, description or search text. Price, link and archive state stay as they are. |
| `products.get` | `samcart.api.products.get` | `read` | Get a single product by id (ULID). Soft-deleted products are returned with deleted set to true instead of a 404, so ids referenced by other resources always resolve. The product's variants and prices are listed with the ids a coupon's variant_id and price_id name. |
| `products.list` | `samcart.api.products.list` | `read` | List products. Archived products are included unless filtered with the archived parameter. Soft-deleted products are never returned. |
| `products.setOptions` | `samcart.api.products.setOptions` | `destructive` | Replace a product's options, such as Size and Color. An option or value you leave out is removed together with its variants. Up to 3 options and 100 combinations. A reply with error saved_not_loaded means they were saved: read the product, don't send them again. |
| `products.update` | `samcart.api.products.update` | `destructive` | Change a product's price, link, archive state, test mode or wording. Changing slug breaks the old link. Archiving takes the product off sale. |
| `prospects.get` | `samcart.api.prospects.get` | `read` | Get a single prospect by id. Returns the list fields plus the billing and shipping addresses captured at checkout. |
| `prospects.list` | `samcart.api.prospects.list` | `read` | List prospects. A prospect is someone who entered their details on a checkout without completing a purchase. Prospects are captured per product, so the same person appears once per product they started a checkout for. |
| `refunds.create` | `samcart.api.refunds.create` | `destructive` | Refund a charge to the buyer. Leave out amount for a full refund, or send part of it in the smallest currency unit. |
| `refunds.list` | `samcart.api.refunds.list` | `read` | List refunds, newest first. Filter by order, charge or customer. amount is the amount of that refund. |
| `reports.churnCohorts` | `samcart.api.reports.churnCohorts` | `read` | Get subscription retention by signup month and product. Each row is the subscriptions to one product that started in one month, with how many were still active 0, 1, 2 and more months after they started (up to 24), and how many have ended to date, split by where the cancellation came from. Cancellation reasons are not recorded. |
| `reports.dailySales` | `samcart.api.reports.dailySales` | `read` | Get daily sales performance for a date range, one row per day and currency. A day with no activity is omitted rather than returned as a zero row. |
| `reports.funnels` | `samcart.api.reports.funnels` | `read` | Get funnel performance for a date range. Rows are ordered by total revenue, highest first, and capped by the limit parameter. A row for a deleted funnel carries a marker id in the form deleted:{legacy_id} and a null name, so historical performance is still reported. |
| `reports.lifetimeValue` | `samcart.api.reports.lifetimeValue` | `read` | Get customer lifetime value by acquisition cohort, one row per cohort month. |
| `reports.orderBumps` | `samcart.api.reports.orderBumps` | `read` | Get order bump performance for a date range. Rows are ordered by additional revenue, highest first, and capped by the limit parameter. A row for a deleted order bump carries a marker id in the form deleted:{legacy_id} and a null name, so historical performance is still reported. |
| `reports.paymentPlans` | `samcart.api.reports.paymentPlans` | `read` | Payment plan outcomes per product and currency for plans started in a date range: completed, in progress, defaulted and canceled. |
| `reports.paymentRecovery` | `samcart.api.reports.paymentRecovery` | `read` | Get recovered, lost and still-open failed-payment episodes for subscriptions, one row per currency. An episode starts with a subscription's first failed payment and ends with its next successful payment. A subscription whose currency changed during an episode can give a row with recovered or late amounts and no episodes, in the currency it was charged in. |
| `reports.paymentRecoveryByProduct` | `samcart.api.reports.paymentRecoveryByProduct` | `read` | Get the payment recovery report grouped by the month of the first failed payment (in the marketplace timezone), the subscription product and the currency. Rows are ordered by month, then by number of episodes, highest first. Episodes, outcomes and amounts are defined as in GET /reports/payment-recovery. A subscription whose currency changed during an episode can give a row with recovered or late amounts and no episodes, in the currency it was charged in. |
| `reports.paymentRecoveryByStep` | `samcart.api.reports.paymentRecoveryByStep` | `read` | Get the recovery rate at each payment attempt for failed-payment episodes that started in the period. Step 1 is the first failed payment, step 2 the first retry, and so on; each failed attempt is followed by a dunning email when the marketplace sends them. |
| `reports.paymentRecoveryTime` | `samcart.api.reports.paymentRecoveryTime` | `read` | Get how long recovered failed-payment episodes took to recover: the median and mean days from the first failed payment to the recovering payment, and a count by day. Only episodes recovered within 30 days are included; late recoveries are not. The median is the better summary, because a few long recoveries pull the mean up. |
| `reports.productSales` | `samcart.api.reports.productSales` | `read` | Get sales performance per product for a date range. Rows are ordered by gross sales, highest first, and capped by the limit parameter. A row for a deleted product carries a marker id in the form deleted:{legacy_id} and a null name, so historical performance is still reported. |
| `reports.recurringRevenue` | `samcart.api.reports.recurringRevenue` | `read` | Get current monthly recurring revenue, one row per currency. Amounts are never converted or added together across currencies. MRR is the next rebill of every active subscription, including subscriptions in dunning or scheduled to cancel, before tax. Shipping counts only when the plan charges it on each rebill. |
| `reports.subscriptions` | `samcart.api.reports.subscriptions` | `read` | Get subscription and trial performance for a date range, one row per day. |
| `reports.upgrades` | `samcart.api.reports.upgrades` | `read` | List subscriptions that replaced an earlier purchase through an upgrade offer in a date range, newest first, with the change in recurring price. |
| `reports.upsells` | `samcart.api.reports.upsells` | `read` | Get upsell performance for a date range. Rows are ordered by additional revenue, highest first, and capped by the limit parameter. A row for a deleted upsell carries a marker id in the form deleted:{legacy_id} and a null name, so historical performance is still reported. |
| `subscriptions.applyCoupon` | `samcart.api.subscriptions.applyCoupon` | `destructive` | Apply a recurring coupon to a subscription so its future charges are discounted. It replaces the coupon the subscription already has. |
| `subscriptions.cancel` | `samcart.api.subscriptions.cancel` | `destructive` | Cancel a subscription immediately. The customer is told unless silent_cancel is true. |
| `subscriptions.get` | `samcart.api.subscriptions.get` | `read` | Get a single subscription by id. Returns the same fields as the list endpoint plus the complete record: contract price breakdowns, coupon, scheduled cancellation, lifecycle dates, payment instrument, customer contact detail, addresses, and affiliate. recurring_price.total is the amount charged on each rebill, including any recurring coupon discount, recurring tax, and recurring shipping. |
| `subscriptions.list` | `samcart.api.subscriptions.list` | `read` | List subscriptions. price is the recurring base price in the smallest currency unit after any recurring coupon discount, excluding tax and shipping. Subscriptions that are set to cancel at a future date still report status: active; |
| `subscriptions.listHistory` | `samcart.api.subscriptions.listHistory` | `read` | Get a log of a subscription's status changes, newest first by default. Each entry records the status the subscription moved *to* (new_status), where the change originated (source), the kind of change (type), and when it happened (change_date). Entries are not individually addressable, so they carry no id of their own; |
| `subscriptions.removeScheduledCancel` | `samcart.api.subscriptions.removeScheduledCancel` | `destructive` | Remove a subscription's scheduled cancellation, so it keeps billing. |
| `subscriptions.restart` | `samcart.api.subscriptions.restart` | `destructive` | Restart a delinquent or canceled subscription so it bills again. The customer can be charged immediately. |
| `subscriptions.scheduleCancel` | `samcart.api.subscriptions.scheduleCancel` | `destructive` | Schedule an active subscription to cancel at the end of its billing period or on a chosen date. An existing schedule is kept and returned unchanged. |
| `subscriptions.updateRebillDate` | `samcart.api.subscriptions.updateRebillDate` | `destructive` | Move the next rebilling date of an active or delinquent subscription to a future date. |
| `upsells.create` | `samcart.api.upsells.create` | `write` | Create an upsell for an existing product. It is not shown to buyers until you choose its products with upsells.setPlacement. |
| `upsells.get` | `samcart.api.upsells.get` | `read` | Get a single upsell by id (ULID). Soft-deleted upsells are returned with deleted set to true instead of a 404, so ids referenced by other resources always resolve. An upsell whose offered product has been soft-deleted also resolves rather than 404ing; check the product itself via product_id for its deletion state. |
| `upsells.list` | `samcart.api.upsells.list` | `read` | List upsells. Archived upsells are included unless filtered with the archived parameter. Soft-deleted upsells are never returned. |
| `upsells.setPlacement` | `samcart.api.upsells.setPlacement` | `destructive` | Set the complete list of products an upsell is shown after. Products left out stop showing it, and an empty list hides it. |
| `variants.create` | `samcart.api.variants.create` | `destructive` | Add an own-link price: a variant with its own checkout link, name and price. It can be on sale right away; use variants.createDraft to prepare one first. |
| `variants.createDraft` | `samcart.api.variants.createDraft` | `write` | Prepare an own-link price as a draft. Buyers can't use it until variants.update sets status to active. |
| `variants.editDetails` | `samcart.api.variants.editDetails` | `write` | Change a variant's buyer-facing name or description, or its SKU. Name and description apply to own-link prices, SKU to option variants. |
| `variants.get` | `samcart.api.variants.get` | `read` | Get a single variant by id (ULID), including an archived one. Deleted variants are not found. |
| `variants.list` | `samcart.api.variants.list` | `read` | List variants, oldest first: own-link prices (type pricing) and option variants (type option). Archived variants are included unless filtered with status. Deleted variants are not returned. |
| `variants.update` | `samcart.api.variants.update` | `destructive` | Change a variant's price, billing, stock, status, link or wording. Existing subscribers keep the terms they bought. |
| `variants.updateMany` | `samcart.api.variants.updateMany` | `destructive` | Change price, SKU, stock or status on up to 120 variants at once. All rows are saved or none are. |

## Auth

Create an API key under **User Profile > API Keys** in SamCart. API access depends on your SamCart plan.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/samcart

## License

Apache-2.0
