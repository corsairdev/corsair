import type { Route } from '../transport';

// https://commasdocs.com
export const routes = {
	'checkoutSessions.create': {
		method: 'POST',
		path: '/public-api/checkout-sessions',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a payment link for something you sell: once, for one buyer, or as a subscription. The link works at once for anyone who has it. The price is in cents. For a payment at sign-up use products.create.',
	},
	'checkoutSessions.get': {
		method: 'GET',
		path: '/public-api/checkout-sessions/{checkoutSessionId}',
		riskLevel: 'read',
		description:
			'Get the product, price, subscription terms and end date behind a payment link. product.id is the number of the product, which some other operations need.',
	},
	'checkoutSessions.delete': {
		method: 'DELETE',
		path: '/public-api/checkout-sessions/{checkoutSessionId}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a checkout session for good. Its payment link stops working. Payments and subscriptions made through it stay.',
	},
	'checkoutSessions.listTransactions': {
		method: 'GET',
		path: '/public-api/checkout-sessions/{checkoutSessionId}/transactions',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the payments made through one checkout session. Amounts are in dollars.',
	},
	'checkoutSessions.createEmbedded': {
		method: 'POST',
		path: '/public-api/checkout-sessions/embedded',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a secret for a checkout inside your own website. The page is https://embedded.fanbasis.io/session/{your handle}/{product id}/{checkout_session_secret}, and one secret works for all your products.',
	},
	'checkoutSessions.updateEmbedded': {
		method: 'PATCH',
		path: '/public-api/checkout-sessions/embedded/{checkoutSessionId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add or change values on an embedded checkout session. One secret can stand in a whole website, so the change counts at once for every checkout and product that uses it. Names you leave out stay. allowed_payment_methods takes the place of the list there: with only crypto in it, nobody can pay by card any more.',
	},
	'customers.list': {
		method: 'GET',
		path: '/public-api/customers',
		query: ['search', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List customers, or find them by name, email or phone, with what they spent in dollars. The id here is the number other customer operations need.',
	},
	'customers.listPaymentMethods': {
		method: 'GET',
		path: '/public-api/customers/{customerId}/payment-methods',
		riskLevel: 'read',
		description:
			'List the saved payment methods of a customer. Of a card you see the brand, the last four digits and the month it ends.',
	},
	'customers.charge': {
		method: 'POST',
		path: '/public-api/customers/{customerId}/charge',
		body: 'json',
		headers: { idempotency_key: 'Idempotency-Key' },
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Charge a saved payment method now, without a checkout page. You give cents and the reply has dollars. Commas must have turned on manual rebilling for you, and the customer needs an earlier paid purchase and an authorized subscription. "No authorized subscription" is about that, not about a wrong id. Only the status succeeded means paid: a bank payment can still be under way, and the reply then says so in note.',
	},
	'subscriptions.list': {
		method: 'GET',
		path: '/public-api/subscribers',
		query: ['product_id', 'customer_id', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List who is subscribed to what, over all products. One-time buyers can be in it, with the status onetime_service. Take the number in id for the other subscription operations.',
	},
	'subscriptions.listForSession': {
		method: 'GET',
		path: '/public-api/checkout-sessions/{checkoutSessionId}/subscriptions',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the subscriptions that came from one checkout session, with the next payment date.',
	},
	'subscriptions.listForProduct': {
		method: 'GET',
		path: '/public-api/products/{productId}/subscriptions',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the subscriptions of one product, with the next payment date. It takes the number of the product.',
	},
	'subscriptions.cancel': {
		method: 'DELETE',
		path: '/public-api/checkout-sessions/{checkoutSessionId}/subscriptions/{subscriptionId}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel a subscription now. No further payment is taken, and access mostly lasts until the end of the paid period. In a free trial or sign-up period, Discord and Telegram access ends at once. "Not found or not active" also comes back for one that was cancelled before.',
	},
	'subscriptions.extend': {
		method: 'POST',
		path: '/public-api/checkout-sessions/{checkoutSessionId}/extend-subscription',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Move the next payment of a customer back by a number of days, so they pay later. Commas has no call that takes it back, and calling it again adds the days again. Only for active subscriptions.',
	},
	'subscriptions.listUpgrades': {
		method: 'GET',
		path: '/api/seller/v1/subscriptions/{subscriptionId}/upgrades',
		riskLevel: 'read',
		description:
			'List the dearer plans a subscriber can move to, with what each costs now in dollars. The list is empty when upgrades are off for your account, or the subscription is not active.',
	},
	'subscriptions.previewUpgrade': {
		method: 'GET',
		path: '/api/seller/v1/subscriptions/{subscriptionId}/upgrade/preview',
		query: ['target_service_id'],
		riskLevel: 'read',
		description:
			'Work out what a move to one plan costs now, in amount_due. Commas says that this neither charges the buyer nor modifies the subscription.',
	},
	'subscriptions.upgrade': {
		method: 'POST',
		path: '/api/seller/v1/subscriptions/{subscriptionId}/upgrade',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Move a subscriber to a dearer plan. The old subscription ends for good and a new one starts, with a new id. immediate charges the saved payment method now. Look at subscriptions.previewUpgrade first and agree the amount with the customer.',
	},
	'subscriptionLinks.create': {
		method: 'POST',
		path: '/api/seller/v1/subscription-payment-links',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a payment link for a subscription with all that belongs to it: courses, Discord roles, Telegram chats, extra products. The link works at once for anyone who has it. The price is in dollars. checkoutSessions.delete removes it.',
	},
	'subscriptionLinks.preview': {
		method: 'POST',
		path: '/api/seller/v1/subscription-payment-links/preview',
		body: 'json',
		riskLevel: 'read',
		description:
			'See what subscriptionLinks.create would make of the same values. Commas says it returns this "without persisting anything".',
	},
	'discountCodes.list': {
		method: 'GET',
		path: '/public-api/discount-codes',
		query: ['search', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List discount codes with their terms and how often each was used. value is a percentage or dollars, by type.',
	},
	'discountCodes.create': {
		method: 'POST',
		path: '/public-api/discount-codes',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a discount code, which buyers can use at once. A cash value is in dollars: 1000 takes $1,000 off.',
	},
	'discountCodes.get': {
		method: 'GET',
		path: '/public-api/discount-codes/{discountCodeId}',
		riskLevel: 'read',
		description:
			'Get one discount code with its terms and how often it was used.',
	},
	'discountCodes.update': {
		method: 'PUT',
		path: '/public-api/discount-codes/{discountCodeId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace a discount code. Send every value, because this is a full replacement: what is missing is gone. discountCodes.get shows them under other names: type is discount_type here, and services have ids in letters where service_ids takes numbers.',
	},
	'discountCodes.delete': {
		method: 'DELETE',
		path: '/public-api/discount-codes/{discountCodeId}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a discount code. Subscribers who used it keep their discount.',
	},
	'products.list': {
		method: 'GET',
		path: '/public-api/products',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List your products with price in dollars and payment link. Courses and community products are not in it.',
	},
	'products.create': {
		method: 'POST',
		path: '/public-api/products/create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a product and get its payment link, which works at once for anyone who has it. The price is in dollars: 19.99, not 1999.',
	},
	'products.listTransactions': {
		method: 'GET',
		path: '/public-api/products/{productId}/transactions',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the payments for one product. It takes the number of the product. Amounts are in dollars.',
	},
	'invoices.list': {
		method: 'GET',
		path: '/public-api/invoices',
		query: [
			'status',
			'search',
			'dateFrom',
			'dateTo',
			'dueDateFrom',
			'dueDateTo',
			'limit',
			'offset',
		],
		riskLevel: 'read',
		description:
			'List invoices, or find them by status, date, number or recipient. Amounts are in cents.',
	},
	'invoices.create': {
		method: 'POST',
		path: '/public-api/invoices',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create an invoice and email it to the recipient at once, with a page to pay on. Prices are in cents. No call changes it afterwards. invoices.void cancels it.',
	},
	'invoices.getNextNumber': {
		method: 'GET',
		path: '/public-api/invoices/next-number',
		riskLevel: 'read',
		description: 'Get the next free invoice number of the account.',
	},
	'invoices.get': {
		method: 'GET',
		path: '/public-api/invoices/{invoiceId}',
		riskLevel: 'read',
		description:
			'Get one invoice with its lines, taxes and history. Amounts are in cents.',
	},
	'invoices.resend': {
		method: 'POST',
		path: '/public-api/invoices/{invoiceId}/resend',
		riskLevel: 'destructive',
		description:
			'Email an open invoice to its recipient again, as a reminder. Paid and canceled ones are refused.',
	},
	'invoices.void': {
		method: 'POST',
		path: '/public-api/invoices/{invoiceId}/void',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Void an open invoice, so that nobody can pay it any more. Its status becomes canceled.',
	},
	'invoices.markPaid': {
		method: 'POST',
		path: '/public-api/invoices/{invoiceId}/mark-paid',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Record that an invoice was paid outside Commas. No card is charged. The status becomes paid_off_platform, and there is no call that takes it back.',
	},
	'transactions.get': {
		method: 'GET',
		path: '/public-api/transactions/{transactionId}',
		riskLevel: 'read',
		description:
			'Get one payment with customer, product, fee, payout and refunds. Amounts are in dollars.',
	},
	'transactions.list': {
		method: 'GET',
		path: '/public-api/checkout-sessions/transactions',
		query: ['product_id', 'customer_id', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List payments over all products, with fee and payout in dollars. The id here is a number, and transactions.get and transactions.refund may not find a payment by it. The order ID (ORD-...) or the id in letters works: paymentId of the event payment.succeeded.',
	},
	'transactions.refund': {
		method: 'POST',
		path: '/public-api/checkout-sessions/transactions/{transactionId}/refund',
		body: 'json',
		headers: { idempotency_key: 'Idempotency-Key' },
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Give back all or part of a payment, now, to the way it was paid. You also pay the processing fee, shown as proportional_fee. A bank transfer (ACH) can be refunded only once it has settled.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/public-api/webhook-subscriptions',
		riskLevel: 'read',
		description:
			'List all webhooks with their events. It takes no paging. Of each address only the server is shown, so to make one again the whole address has to come from the person.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/public-api/webhook-subscriptions',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send events, with details of buyers and payments, to an address. The signing secret in secret_key is shown only here.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/public-api/webhook-subscriptions/{webhookSubscriptionId}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a webhook. Its address gets no more events.',
	},
	'webhooks.test': {
		method: 'POST',
		path: '/public-api/webhook-subscriptions/{webhookSubscriptionId}/test',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send a made-up event to the address of a webhook, which may act on it as if someone had paid. For payments and most subscription events the test has another shape than a real event.',
	},
} as const satisfies Record<string, Route>;
