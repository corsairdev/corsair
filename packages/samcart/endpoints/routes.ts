export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Inputs sent in the query string. Path inputs are named in `path`; the rest go in the body. */
	query: readonly string[];
	/** List filters the vendor takes as one comma-separated value. */
	csv?: readonly string[];
	/** Values this operation always sends. */
	fixed?: Readonly<Record<string, unknown>>;
	/** The vendor documents an empty reply for this call. */
	empty?: boolean;
};

export const routes = {
	'bookings.list': {
		method: 'GET',
		path: '/bookings',
		riskLevel: 'read',
		description:
			'List bookings. A booking is created when a buyer pays for a bookable product at checkout or accepts one as an upsell, and it starts as pending.',
		query: ['order_id', 'customer_id', 'status', 'cursor', 'limit', 'sort'],
		csv: ['status'],
	},
	'charges.list': {
		method: 'GET',
		path: '/charges',
		riskLevel: 'read',
		description:
			'List charges. total is what the payment processor captured, and status says whether it was refunded. For refunded amounts, use refunds.list with charge_id.',
		query: [
			'legacy_id',
			'order_id',
			'customer_id',
			'subscription_id',
			'type',
			'status',
			'created_at_min',
			'created_at_max',
			'test_mode',
			'cursor',
			'limit',
			'sort',
		],
		csv: ['type', 'status'],
	},
	'charges.get': {
		method: 'GET',
		path: '/charges/{id}',
		riskLevel: 'read',
		description: 'Get a single charge by id.',
		query: [],
	},
	'consents.update': {
		method: 'PUT',
		path: '/consents',
		riskLevel: 'destructive',
		description:
			"Record a buyer's text message reply. opted_in confirms a pending SMS consent, opted_out stops texts to that number. A number that never consented, or that opted out, can't be opted in.",
		query: [],
	},
	'coupons.list': {
		method: 'GET',
		path: '/coupons',
		riskLevel: 'read',
		description:
			'List coupons. A coupon created for multiple products is one resource per product, all sharing the same code; a coupon with a null product_id applies to every product. A coupon limited to some variants or prices of a product has one resource per variant or price (variant_id, price_id). Soft-deleted coupons are never returned.',
		query: [
			'legacy_id',
			'code',
			'product_id',
			'archived',
			'created_at_min',
			'created_at_max',
			'cursor',
			'limit',
			'sort',
		],
	},
	'coupons.create': {
		method: 'POST',
		path: '/coupons',
		riskLevel: 'destructive',
		description:
			'Create a coupon that works at checkout right away unless enabled is false or start_date is later. Several product_ids create one coupon each with the same code; none means every product.',
		query: [],
	},
	'coupons.createDisabled': {
		method: 'POST',
		path: '/coupons',
		riskLevel: 'write',
		description:
			'Prepare a coupon that is turned off. Checkout refuses its code until coupons.update turns it on, but the code is already taken.',
		query: [],
		fixed: { enabled: false },
	},
	'coupons.get': {
		method: 'GET',
		path: '/coupons/{id}',
		riskLevel: 'read',
		description:
			'Get a single coupon by id. Soft-deleted coupons are returned with a non-null deleted_at instead of a 404, so coupon ids referenced by other resources always resolve.',
		query: [],
	},
	'coupons.update': {
		method: 'PATCH',
		path: '/coupons/{id}',
		riskLevel: 'destructive',
		description:
			"Change a coupon's code, discount, dates, products or whether it is on. It applies to new purchases only. Changing the discount, code or usage replaces every coupon record with that code, so read the new ids from the reply.",
		query: [],
	},
	'customers.list': {
		method: 'GET',
		path: '/customers',
		riskLevel: 'read',
		description:
			'List customers. Lifetime value and order counts are not included; use the reports, or list orders and charges by customer_id.',
		query: [
			'legacy_id',
			'email',
			'id',
			'phone',
			'created_at_min',
			'created_at_max',
			'test_mode',
			'cursor',
			'limit',
			'sort',
		],
		csv: ['email', 'id'],
	},
	'customers.get': {
		method: 'GET',
		path: '/customers/{id}',
		riskLevel: 'read',
		description:
			'Get a single customer by id. Returns the same fields as the list endpoint plus all addresses on file for the customer and their stored payment methods. A customer may hold more than one address of the same type, for example after moving. Every address is returned, most recently used first, each carrying its type. A deleted customer is still retrievable by id, so a stored reference keeps resolving. On the list endpoint, deleted customers are returned only when filtering by id or legacy_id.',
		query: [],
	},
	'failedCharges.list': {
		method: 'GET',
		path: '/failed-charges',
		riskLevel: 'read',
		description:
			"List failed charges. Each entry is a payment attempt that did not succeed, with the processor error text in error. A failed rebill often has no order, so customer_id is resolved through the order when one exists and through the stored payment source otherwise. The customer_id filter matches either path, so when an attempt's order and payment source belong to different customer records (merged or duplicated customers, or a reassigned payment source) a match on the payment source can return an attempt whose customer_id is the order's customer instead of the filtered one.",
		query: [
			'legacy_id',
			'order_id',
			'customer_id',
			'subscription_id',
			'source',
			'created_at_min',
			'created_at_max',
			'test_mode',
			'cursor',
			'limit',
			'sort',
		],
		csv: ['source'],
	},
	'funnels.list': {
		method: 'GET',
		path: '/funnels',
		riskLevel: 'read',
		description:
			'List funnels. Funnels created by attaching a single upsell to a product are excluded from this list; fetch one by id if you have its id from a report. Funnels are deleted permanently, so a deleted funnel is not returned here or by the single-funnel endpoint.',
		query: [
			'legacy_id',
			'upsell_id',
			'product_id',
			'active',
			'archived',
			'cursor',
			'limit',
			'sort',
		],
	},
	'funnels.create': {
		method: 'POST',
		path: '/funnels',
		riskLevel: 'write',
		description:
			'Create a funnel of up to 5 existing upsells, each with an optional downsell. It is not shown to buyers until you set its products with funnels.update.',
		query: [],
	},
	'funnels.get': {
		method: 'GET',
		path: '/funnels/{id}',
		riskLevel: 'read',
		description:
			'Get a single funnel. This resolves any funnel in the marketplace, including the ones created by attaching a single upsell to a product, so an id taken from the funnel performance report can always be looked up here. Those funnels are marked with single_upsell set to true. Funnels are deleted permanently, so a deleted funnel returns 404 rather than a record marked as deleted.',
		query: [],
	},
	'funnels.update': {
		method: 'PATCH',
		path: '/funnels/{id}',
		riskLevel: 'destructive',
		description:
			'Change what a funnel offers, which products it is shown after, or both. Each list you send replaces the whole list, and an empty shown_after_product_ids takes the funnel off every product.',
		query: [],
	},
	'orders.list': {
		method: 'GET',
		path: '/orders',
		riskLevel: 'read',
		description:
			'List orders with their totals, customer summary and a short item summary. Use orders.get for the complete record.',
		query: [
			'legacy_id',
			'customer_id',
			'email',
			'status',
			'product_id',
			'coupon_code',
			'funnel_id',
			'upsell_id',
			'created_at_min',
			'created_at_max',
			'test_mode',
			'cursor',
			'limit',
			'sort',
		],
		csv: ['status'],
	},
	'orders.get': {
		method: 'GET',
		path: '/orders/{id}',
		riskLevel: 'read',
		description:
			'Get one order with addresses, attribution, custom fields and full item detail. Totals show what was charged at checkout, so subtract refunds from refunds.list.',
		query: [],
	},
	'orders.updateCustomFields': {
		method: 'PATCH',
		path: '/orders/{id}',
		riskLevel: 'write',
		description:
			"Update custom field values on an order, keyed by the slugs orders.get returns. Only the slugs you send change. An empty string or null erases the buyer's answer.",
		query: [],
	},
	'orders.addProduct': {
		method: 'POST',
		path: '/orders/{id}/add-to-order',
		riskLevel: 'destructive',
		description:
			"Charge a product to an existing order now, using the buyer's saved payment method. Send price_id when the product has more than one active price.",
		query: [],
	},
	'orders.batchAddProducts': {
		method: 'POST',
		path: '/orders/batch-add-to-order',
		riskLevel: 'destructive',
		description:
			"Charge products to many orders in bulk, using each buyer's saved payment method. Every product is charged to every order. Send product_ids or items, not both. Accepted, not finished: follow it with orders.getBatch.",
		query: [],
	},
	'orders.getBatch': {
		method: 'GET',
		path: '/orders/batch-add-to-order/{batchId}',
		riskLevel: 'read',
		description:
			'Get the totals of orders.batchAddProducts and up to 1000 failed charges. It is complete once processed equals total.',
		query: [],
	},
	'prices.list': {
		method: 'GET',
		path: '/prices',
		riskLevel: 'read',
		description:
			"List prices, oldest first: prices on products' checkouts and prices of own-link prices. Archived prices are included unless filtered with status.",
		query: ['product_id', 'variant_id', 'status', 'cursor', 'limit'],
	},
	'prices.create': {
		method: 'POST',
		path: '/prices',
		riskLevel: 'destructive',
		description:
			"Add a price buyers can choose at a product's checkout, or on an own-link price with variant_id. Up to 10 active prices each. The first price added also keeps the current price as a named price.",
		query: [],
	},
	'prices.get': {
		method: 'GET',
		path: '/prices/{id}',
		riskLevel: 'read',
		description: 'Get a single price by id (ULID), including an archived one.',
		query: [],
	},
	'prices.update': {
		method: 'PATCH',
		path: '/prices/{id}',
		riskLevel: 'destructive',
		description:
			'Change a live price: its name, amount, billing or position, or make it the recommended one. Existing subscribers keep the terms they bought.',
		query: [],
	},
	'prices.archive': {
		method: 'POST',
		path: '/prices/{id}/archive',
		riskLevel: 'destructive',
		description:
			"Archive a price, so buyers can no longer choose it. This cannot be undone. Existing subscribers keep it. The last active price of a product's checkout or of an own-link price cannot be archived; add another first. Archiving the Recommended price makes the first remaining price Recommended.",
		query: [],
	},
	'prices.createSale': {
		method: 'POST',
		path: '/prices/{id}/sales',
		riskLevel: 'destructive',
		description:
			"Put a one-time price on sale: buyers pay amount instead of the price's amount from starts_at until ends_at, or until buyer_cap buyers have bought it at that amount. A price can have several sales, as long as they don't overlap. Recurring and archived prices cannot go on sale.",
		query: [],
	},
	'prices.updateSale': {
		method: 'PATCH',
		path: '/prices/{id}/sales/{sale_id}',
		riskLevel: 'destructive',
		description:
			'Change a sale. Send only the fields to change; a field left out keeps its value, and buyer_cap null removes the cap. The same rules as creating apply, and the cap cannot go below the buyers the sale already has. An archived sale cannot be changed.',
		query: [],
	},
	'prices.archiveSale': {
		method: 'POST',
		path: '/prices/{id}/sales/{sale_id}/archive',
		riskLevel: 'destructive',
		description:
			'End a sale now, or cancel one that has not started. This cannot be undone; create a new sale instead. Buyers who already got the sale amount keep it. Archiving an archived sale changes nothing.',
		query: [],
	},
	'products.list': {
		method: 'GET',
		path: '/products',
		riskLevel: 'read',
		description:
			'List products. Archived products are included unless filtered with the archived parameter. Soft-deleted products are never returned.',
		query: [
			'legacy_id',
			'archived',
			'test_mode',
			'product_category',
			'pricing_type',
			'sku',
			'created_at_min',
			'created_at_max',
			'cursor',
			'limit',
			'sort',
		],
		csv: ['product_category', 'pricing_type'],
	},
	'products.create': {
		method: 'POST',
		path: '/products',
		riskLevel: 'destructive',
		description:
			'Create a product that is live right away, one-time or with subscription terms. It stays in test mode only while no payment processor is connected.',
		query: [],
	},
	'products.get': {
		method: 'GET',
		path: '/products/{id}',
		riskLevel: 'read',
		description:
			"Get a single product by id (ULID). Soft-deleted products are returned with deleted set to true instead of a 404, so ids referenced by other resources always resolve. The product's variants and prices are listed with the ids a coupon's variant_id and price_id name.",
		query: [],
	},
	'products.update': {
		method: 'PATCH',
		path: '/products/{id}',
		riskLevel: 'destructive',
		description:
			"Change a product's price, link, archive state, test mode or wording. Changing slug breaks the old link. Archiving takes the product off sale.",
		query: [],
	},
	'products.editDetails': {
		method: 'PATCH',
		path: '/products/{id}',
		riskLevel: 'write',
		description:
			"Change a product's name, internal name, SKU, description or search text. Price, link and archive state stay as they are.",
		query: [],
	},
	'products.setOptions': {
		method: 'POST',
		path: '/products/{id}/set-options',
		riskLevel: 'destructive',
		description:
			"Replace a product's options, such as Size and Color. An option or value you leave out is removed together with its variants. Up to 3 options and 100 combinations. A reply with error saved_not_loaded means they were saved: read the product, don't send them again.",
		query: [],
	},
	'prospects.list': {
		method: 'GET',
		path: '/prospects',
		riskLevel: 'read',
		description:
			'List prospects. A prospect is someone who entered their details on a checkout without completing a purchase. Prospects are captured per product, so the same person appears once per product they started a checkout for.',
		query: [
			'legacy_id',
			'email',
			'product_id',
			'created_at_min',
			'created_at_max',
			'test_mode',
			'cursor',
			'limit',
			'sort',
		],
	},
	'prospects.get': {
		method: 'GET',
		path: '/prospects/{id}',
		riskLevel: 'read',
		description:
			'Get a single prospect by id. Returns the list fields plus the billing and shipping addresses captured at checkout.',
		query: [],
	},
	'refunds.list': {
		method: 'GET',
		path: '/refunds',
		riskLevel: 'read',
		description:
			'List refunds, newest first. Filter by order, charge or customer. amount is the amount of that refund.',
		query: [
			'legacy_id',
			'order_id',
			'charge_id',
			'customer_id',
			'created_at_min',
			'created_at_max',
			'test_mode',
			'cursor',
			'limit',
			'sort',
		],
	},
	'refunds.create': {
		method: 'POST',
		path: '/refunds',
		riskLevel: 'destructive',
		description:
			'Refund a charge to the buyer. Leave out amount for a full refund, or send part of it in the smallest currency unit.',
		query: [],
	},
	'reports.dailySales': {
		method: 'GET',
		path: '/reports/daily-sales',
		riskLevel: 'read',
		description:
			'Get daily sales performance for a date range, one row per day and currency. A day with no activity is omitted rather than returned as a zero row.',
		query: ['start_date', 'end_date'],
	},
	'reports.productSales': {
		method: 'GET',
		path: '/reports/product-sales',
		riskLevel: 'read',
		description:
			'Get sales performance per product for a date range. Rows are ordered by gross sales, highest first, and capped by the limit parameter. A row for a deleted product carries a marker id in the form deleted:{legacy_id} and a null name, so historical performance is still reported.',
		query: [
			'start_date',
			'end_date',
			'limit',
			'breakdown',
			'product_id',
			'variant_id',
			'price_id',
		],
	},
	'reports.subscriptions': {
		method: 'GET',
		path: '/reports/subscriptions',
		riskLevel: 'read',
		description:
			'Get subscription and trial performance for a date range, one row per day.',
		query: ['start_date', 'end_date'],
	},
	'reports.funnels': {
		method: 'GET',
		path: '/reports/funnels',
		riskLevel: 'read',
		description:
			'Get funnel performance for a date range. Rows are ordered by total revenue, highest first, and capped by the limit parameter. A row for a deleted funnel carries a marker id in the form deleted:{legacy_id} and a null name, so historical performance is still reported.',
		query: ['start_date', 'end_date', 'limit'],
	},
	'reports.upsells': {
		method: 'GET',
		path: '/reports/upsells',
		riskLevel: 'read',
		description:
			'Get upsell performance for a date range. Rows are ordered by additional revenue, highest first, and capped by the limit parameter. A row for a deleted upsell carries a marker id in the form deleted:{legacy_id} and a null name, so historical performance is still reported.',
		query: ['start_date', 'end_date', 'limit'],
	},
	'reports.orderBumps': {
		method: 'GET',
		path: '/reports/order-bumps',
		riskLevel: 'read',
		description:
			'Get order bump performance for a date range. Rows are ordered by additional revenue, highest first, and capped by the limit parameter. A row for a deleted order bump carries a marker id in the form deleted:{legacy_id} and a null name, so historical performance is still reported.',
		query: ['start_date', 'end_date', 'limit'],
	},
	'reports.lifetimeValue': {
		method: 'GET',
		path: '/reports/ltv',
		riskLevel: 'read',
		description:
			'Get customer lifetime value by acquisition cohort, one row per cohort month.',
		query: ['start_month', 'end_month'],
	},
	'reports.churnCohorts': {
		method: 'GET',
		path: '/reports/churn-cohorts',
		riskLevel: 'read',
		description:
			'Get subscription retention by signup month and product. Each row is the subscriptions to one product that started in one month, with how many were still active 0, 1, 2 and more months after they started (up to 24), and how many have ended to date, split by where the cancellation came from. Cancellation reasons are not recorded.',
		query: ['start_month', 'end_month', 'product_id'],
	},
	'reports.recurringRevenue': {
		method: 'GET',
		path: '/reports/mrr',
		riskLevel: 'read',
		description:
			'Get current monthly recurring revenue, one row per currency. Amounts are never converted or added together across currencies. MRR is the next rebill of every active subscription, including subscriptions in dunning or scheduled to cancel, before tax. Shipping counts only when the plan charges it on each rebill.',
		query: [],
	},
	'reports.paymentRecovery': {
		method: 'GET',
		path: '/reports/payment-recovery',
		riskLevel: 'read',
		description:
			"Get recovered, lost and still-open failed-payment episodes for subscriptions, one row per currency. An episode starts with a subscription's first failed payment and ends with its next successful payment. A subscription whose currency changed during an episode can give a row with recovered or late amounts and no episodes, in the currency it was charged in.",
		query: ['start_date', 'end_date'],
	},
	'reports.paymentRecoveryByProduct': {
		method: 'GET',
		path: '/reports/payment-recovery-by-product',
		riskLevel: 'read',
		description:
			'Get the payment recovery report grouped by the month of the first failed payment (in the marketplace timezone), the subscription product and the currency. Rows are ordered by month, then by number of episodes, highest first. Episodes, outcomes and amounts are defined as in GET /reports/payment-recovery. A subscription whose currency changed during an episode can give a row with recovered or late amounts and no episodes, in the currency it was charged in.',
		query: ['start_date', 'end_date'],
	},
	'reports.paymentRecoveryByStep': {
		method: 'GET',
		path: '/reports/payment-recovery-by-step',
		riskLevel: 'read',
		description:
			'Get the recovery rate at each payment attempt for failed-payment episodes that started in the period. Step 1 is the first failed payment, step 2 the first retry, and so on; each failed attempt is followed by a dunning email when the marketplace sends them.',
		query: ['start_date', 'end_date'],
	},
	'reports.paymentRecoveryTime': {
		method: 'GET',
		path: '/reports/payment-recovery-time',
		riskLevel: 'read',
		description:
			'Get how long recovered failed-payment episodes took to recover: the median and mean days from the first failed payment to the recovering payment, and a count by day. Only episodes recovered within 30 days are included; late recoveries are not. The median is the better summary, because a few long recoveries pull the mean up.',
		query: ['start_date', 'end_date'],
	},
	'reports.paymentPlans': {
		method: 'GET',
		path: '/reports/payment-plans',
		riskLevel: 'read',
		description:
			'Payment plan outcomes per product and currency for plans started in a date range: completed, in progress, defaulted and canceled.',
		query: ['start_date', 'end_date'],
	},
	'reports.upgrades': {
		method: 'GET',
		path: '/reports/upgrades',
		riskLevel: 'read',
		description:
			'List subscriptions that replaced an earlier purchase through an upgrade offer in a date range, newest first, with the change in recurring price.',
		query: ['start_date', 'end_date', 'limit', 'cursor'],
	},
	'subscriptions.list': {
		method: 'GET',
		path: '/subscriptions',
		riskLevel: 'read',
		description:
			'List subscriptions. price is the recurring base price in the smallest currency unit after any recurring coupon discount, excluding tax and shipping. Subscriptions that are set to cancel at a future date still report status: active;',
		query: [
			'legacy_id',
			'customer_id',
			'product_id',
			'order_id',
			'status',
			'type',
			'created_at_min',
			'created_at_max',
			'rebilling_at_min',
			'rebilling_at_max',
			'canceled_at_min',
			'canceled_at_max',
			'test_mode',
			'scheduled_to_cancel',
			'in_dunning',
			'card_expires_at_min',
			'card_expires_at_max',
			'cursor',
			'limit',
			'sort',
		],
		csv: ['status', 'type'],
	},
	'subscriptions.get': {
		method: 'GET',
		path: '/subscriptions/{id}',
		riskLevel: 'read',
		description:
			'Get a single subscription by id. Returns the same fields as the list endpoint plus the complete record: contract price breakdowns, coupon, scheduled cancellation, lifecycle dates, payment instrument, customer contact detail, addresses, and affiliate. recurring_price.total is the amount charged on each rebill, including any recurring coupon discount, recurring tax, and recurring shipping.',
		query: [],
	},
	'subscriptions.updateRebillDate': {
		method: 'PATCH',
		path: '/subscriptions/{id}',
		riskLevel: 'destructive',
		description:
			'Move the next rebilling date of an active or delinquent subscription to a future date.',
		query: [],
	},
	'subscriptions.listHistory': {
		method: 'GET',
		path: '/subscriptions/{id}/history',
		riskLevel: 'read',
		description:
			"Get a log of a subscription's status changes, newest first by default. Each entry records the status the subscription moved *to* (new_status), where the change originated (source), the kind of change (type), and when it happened (change_date). Entries are not individually addressable, so they carry no id of their own;",
		query: ['created_at_min', 'created_at_max', 'cursor', 'limit', 'sort'],
	},
	'subscriptions.cancel': {
		method: 'POST',
		path: '/subscriptions/{id}/cancel',
		riskLevel: 'destructive',
		description:
			'Cancel a subscription immediately. The customer is told unless silent_cancel is true.',
		query: [],
	},
	'subscriptions.scheduleCancel': {
		method: 'POST',
		path: '/subscriptions/{id}/schedule-cancel',
		riskLevel: 'destructive',
		description:
			'Schedule an active subscription to cancel at the end of its billing period or on a chosen date. An existing schedule is kept and returned unchanged.',
		query: [],
	},
	'subscriptions.removeScheduledCancel': {
		method: 'DELETE',
		path: '/subscriptions/{id}/schedule-cancel',
		riskLevel: 'destructive',
		description:
			"Remove a subscription's scheduled cancellation, so it keeps billing.",
		query: [],
	},
	'subscriptions.restart': {
		method: 'POST',
		path: '/subscriptions/{id}/restart',
		riskLevel: 'destructive',
		description:
			'Restart a delinquent or canceled subscription so it bills again. The customer can be charged immediately.',
		query: [],
	},
	'subscriptions.applyCoupon': {
		method: 'POST',
		path: '/subscriptions/{id}/apply-coupon',
		riskLevel: 'destructive',
		description:
			'Apply a recurring coupon to a subscription so its future charges are discounted. It replaces the coupon the subscription already has.',
		query: [],
	},
	'upsells.list': {
		method: 'GET',
		path: '/upsells',
		riskLevel: 'read',
		description:
			'List upsells. Archived upsells are included unless filtered with the archived parameter. Soft-deleted upsells are never returned.',
		query: [
			'legacy_id',
			'product_id',
			'archived',
			'test_mode',
			'cursor',
			'limit',
			'sort',
		],
	},
	'upsells.create': {
		method: 'POST',
		path: '/upsells',
		riskLevel: 'write',
		description:
			'Create an upsell for an existing product. It is not shown to buyers until you choose its products with upsells.setPlacement.',
		query: [],
	},
	'upsells.get': {
		method: 'GET',
		path: '/upsells/{id}',
		riskLevel: 'read',
		description:
			'Get a single upsell by id (ULID). Soft-deleted upsells are returned with deleted set to true instead of a 404, so ids referenced by other resources always resolve. An upsell whose offered product has been soft-deleted also resolves rather than 404ing; check the product itself via product_id for its deletion state.',
		query: [],
	},
	'upsells.setPlacement': {
		method: 'PATCH',
		path: '/upsells/{id}',
		riskLevel: 'destructive',
		description:
			'Set the complete list of products an upsell is shown after. Products left out stop showing it, and an empty list hides it.',
		query: [],
	},
	'variants.list': {
		method: 'GET',
		path: '/variants',
		riskLevel: 'read',
		description:
			'List variants, oldest first: own-link prices (type pricing) and option variants (type option). Archived variants are included unless filtered with status. Deleted variants are not returned.',
		query: ['product_id', 'type', 'status', 'sku', 'cursor', 'limit'],
	},
	'variants.create': {
		method: 'POST',
		path: '/variants',
		riskLevel: 'destructive',
		description:
			'Add an own-link price: a variant with its own checkout link, name and price. It can be on sale right away; use variants.createDraft to prepare one first.',
		query: [],
	},
	'variants.createDraft': {
		method: 'POST',
		path: '/variants',
		riskLevel: 'write',
		description:
			"Prepare an own-link price as a draft. Buyers can't use it until variants.update sets status to active.",
		query: [],
		fixed: { status: 'draft' },
	},
	'variants.updateMany': {
		method: 'PATCH',
		path: '/variants',
		riskLevel: 'destructive',
		description:
			'Change price, SKU, stock or status on up to 120 variants at once. All rows are saved or none are.',
		query: [],
	},
	'variants.get': {
		method: 'GET',
		path: '/variants/{id}',
		riskLevel: 'read',
		description:
			'Get a single variant by id (ULID), including an archived one. Deleted variants are not found.',
		query: [],
	},
	'variants.update': {
		method: 'PATCH',
		path: '/variants/{id}',
		riskLevel: 'destructive',
		description:
			"Change a variant's price, billing, stock, status, link or wording. Existing subscribers keep the terms they bought.",
		query: [],
	},
	'variants.editDetails': {
		method: 'PATCH',
		path: '/variants/{id}',
		riskLevel: 'write',
		description:
			"Change a variant's buyer-facing name or description, or its SKU. Name and description apply to own-link prices, SKU to option variants.",
		query: [],
	},
} as const satisfies Record<string, Route>;
