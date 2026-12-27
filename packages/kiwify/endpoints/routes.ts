import type { Route } from '../transport';

// https://docs.kiwify.com.br/api-reference/general
export const routes = {
	'account.get': {
		method: 'GET',
		path: '/account-details',
		riskLevel: 'read',
		description:
			'Get the account with its companies. The id of a company is the legal_entity_id that balances and payouts use.',
	},
	'affiliates.get': {
		method: 'GET',
		path: '/affiliates/{id}',
		riskLevel: 'read',
		description: 'Get one affiliate with commission and status.',
	},
	'affiliates.update': {
		method: 'PUT',
		path: '/affiliates/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the commission and status of an affiliate. blocked and refused stop them from selling the product. Kiwify can email the affiliate about it. Sales already made keep their commission.',
	},
	'affiliates.list': {
		method: 'GET',
		path: '/affiliates',
		query: ['page_size', 'page_number', 'status', 'product_id', 'search'],
		riskLevel: 'read',
		description: 'List affiliates, or find them by status, product or name.',
	},
	'participants.list': {
		method: 'GET',
		path: '/events/{product_id}/participants',
		query: [
			'checked_in',
			'page_size',
			'page_number',
			'created_at_start_date',
			'created_at_end_date',
			'updated_at_start_date',
			'updated_at_end_date',
			'external_id',
			'batch_id',
			'phone',
			'cpf',
			'order_id',
		],
		riskLevel: 'read',
		description:
			'List the people with a ticket for an event, with check-ins and tickets left.',
	},
	'balances.list': {
		method: 'GET',
		path: '/balance',
		riskLevel: 'read',
		description:
			'Get the balance of the account: what can be paid out and what is still pending.',
	},
	'balances.get': {
		method: 'GET',
		path: '/balance/{legal_entity_id}',
		riskLevel: 'read',
		description: 'Get the balance of one company of the account.',
	},
	'payouts.create': {
		method: 'POST',
		path: '/payouts/',
		body: 'json',
		headers: { idempotency_key: 'Idempotency-Key' },
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Ask Kiwify to pay out money from the balance to your bank account. This is a request, not a payment: it can wait as pending_review while Kiwify looks at it by hand, and money leaves Monday to Saturday, 8:00 to 20:00. Each payout costs R$ 3.67, also one that fails. One from international sales costs US$ 1.00 and takes up to 4 working days. Balances under a CPF and a CNPJ are paid out separately, and this call does not say which one it takes, so read balances.list first. If a call fails, repeat it with the same idempotency_key: Kiwify then gives back the first payout. A new key makes a second one.',
	},
	'payouts.list': {
		method: 'GET',
		path: '/payouts',
		query: ['legal_entity_id', 'page_size', 'page_number'],
		riskLevel: 'read',
		description: 'List payouts to your bank account.',
	},
	'payouts.get': {
		method: 'GET',
		path: '/payouts/{id}',
		riskLevel: 'read',
		description: 'Get one payout with its status.',
	},
	'products.list': {
		method: 'GET',
		path: '/products',
		query: ['page_size', 'page_number'],
		riskLevel: 'read',
		description: 'List your products.',
	},
	'products.get': {
		method: 'GET',
		path: '/products/{id}',
		riskLevel: 'read',
		description:
			'Get one product with its checkout links, offers, order bumps, plans, event dates and co-producers.',
	},
	'sales.list': {
		method: 'GET',
		path: '/sales',
		query: [
			'status',
			'view_full_sale_details',
			'payment_method',
			'product_id',
			'affiliate_id',
			'page_size',
			'page_number',
			'start_date',
			'end_date',
			'updated_at_start_date',
			'updated_at_end_date',
		],
		riskLevel: 'read',
		description:
			'List sales between two dates, at most 90 days apart, by status, payment method, product or affiliate. view_full_sale_details adds payment, tracking and commissions.',
	},
	'sales.refund': {
		method: 'POST',
		path: '/sales/{id}/refund',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Refund a whole sale. No part of it, and no way back. The buyer loses access and gets an email, commissions of affiliates and co-producers are taken back, and a subscription it paid for ends with it, before its paid period is over. A sale paid by boleto needs pixKey: that refund costs R$ 3.67, takes up to 2 working days, and goes only to an account under the CPF of the purchase. Card and Pix cost nothing and can take up to a day to go through. The latest is 300 days after the sale for a card, 90 for boleto and Pix, and without enough balance it fails. sales.get shows the status.',
	},
	'sales.get': {
		method: 'GET',
		path: '/sales/{id}',
		riskLevel: 'read',
		description: 'Get one sale with buyer, payment, tracking and commissions.',
	},
	'sales.getStats': {
		method: 'GET',
		path: '/stats',
		query: ['product_id', 'start_date', 'end_date'],
		riskLevel: 'read',
		description:
			'Get totals for a period: sales, net amount, approval, refund and chargeback rates.',
	},
	'installmentPlans.list': {
		method: 'GET',
		path: '/scheduled-installments',
		query: [
			'page_size',
			'page_number',
			'created_start',
			'created_end',
			'product_id',
			'offer_id',
			'payment_method',
			'status',
			'customer',
		],
		riskLevel: 'read',
		description:
			'List installment plans (Parcelado Kiwify), by status, product, buyer or date.',
	},
	'installmentPlans.get': {
		method: 'GET',
		path: '/scheduled-installments/{id}',
		riskLevel: 'read',
		description:
			'Get one installment plan with the payments made and still to come.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/webhooks',
		query: ['page_size', 'page_number', 'product_id', 'search'],
		riskLevel: 'read',
		description:
			'List webhooks. Of each address only the server is shown, and the signing token is left out.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/webhooks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send events, with details of buyers and orders, to an address.',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/webhooks/{id}',
		riskLevel: 'read',
		description:
			'Get one webhook. Of its address only the server is shown, and the signing token is left out.',
	},
	'webhooks.update': {
		method: 'PUT',
		path: '/webhooks/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a webhook. Give every value: Kiwify does not say what happens to those you leave out. A new token counts at once, and there is no time in which both work.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/webhooks/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a webhook. Its address gets no more events.',
	},
} as const satisfies Record<string, Route>;
