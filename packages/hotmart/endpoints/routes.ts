export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Inputs sent in the query string. Path inputs are named in `path`; the rest go in the body. */
	query: readonly string[];
	/** Values this operation always sends. */
	fixed?: Readonly<Record<string, unknown>>;
	/** The vendor documents an empty reply for this call. */
	empty?: boolean;
};

export const routes = {
	'account.me': {
		method: 'GET',
		path: '/user/api/v1/me',
		riskLevel: 'read',
		description:
			'Get your own Hotmart profile: name, email, phone, address, time zone and commission currency.',
		query: [],
	},
	'sales.list': {
		method: 'GET',
		path: '/payments/api/v1/sales/history',
		riskLevel: 'read',
		description:
			"List your sales with buyer, product, price, payment and Hotmart's fee. Only APPROVED and COMPLETE sales are returned unless you filter by transaction or transaction_status.",
		query: [
			'max_results',
			'page_token',
			'product_id',
			'start_date',
			'end_date',
			'sales_source',
			'transaction',
			'buyer_name',
			'buyer_email',
			'transaction_status',
			'payment_type',
			'offer_code',
			'commission_as',
		],
	},
	'sales.listCommissions': {
		method: 'GET',
		path: '/payments/api/v1/sales/commissions',
		riskLevel: 'read',
		description:
			"List how each sale's commission was split between producer, co-producers and affiliates.",
		query: [
			'max_results',
			'page_token',
			'product_id',
			'start_date',
			'end_date',
			'transaction',
			'commission_as',
			'transaction_status',
		],
	},
	'sales.listParticipants': {
		method: 'GET',
		path: '/payments/api/v1/sales/users',
		riskLevel: 'read',
		description:
			'List the people in each sale, such as buyer, producer and affiliate, with their contact details.',
		query: [
			'max_results',
			'page_token',
			'product_id',
			'start_date',
			'end_date',
			'buyer_email',
			'sales_source',
			'transaction',
			'buyer_name',
			'affiliate_name',
			'commission_as',
			'transaction_status',
		],
	},
	'sales.listPriceDetails': {
		method: 'GET',
		path: '/payments/api/v1/sales/price/details',
		riskLevel: 'read',
		description:
			'Break down what each buyer paid: base price, tax, instalment interest and coupon.',
		query: [
			'max_results',
			'page_token',
			'product_id',
			'start_date',
			'end_date',
			'transaction',
			'transaction_status',
			'payment_type',
		],
	},
	'sales.summarize': {
		method: 'GET',
		path: '/payments/api/v1/sales/summary',
		riskLevel: 'read',
		description:
			'Add up commission per currency for the sales that match your filters.',
		query: [
			'max_results',
			'page_token',
			'product_id',
			'start_date',
			'end_date',
			'sales_source',
			'affiliate_name',
			'payment_type',
			'offer_code',
			'transaction',
			'transaction_status',
		],
	},
	'sales.refund': {
		method: 'PUT',
		path: '/payments/api/v1/sales/{transaction}/refund',
		riskLevel: 'destructive',
		description:
			"Refund a sale to the buyer. The sale must be approved or complete, out of any trial, and inside its refund period (30 days when an affiliate sold it). BACS and SEPA payments can't be refunded here.",
		query: [],
		empty: true,
	},
	'sales.createBankSlip': {
		method: 'PUT',
		path: '/payments/api/v1/sales/{transaction}/billet',
		riskLevel: 'destructive',
		description:
			"Issue a new bank slip (boleto) for a sale and get its link. You must be the seller. Hotmart doesn't say what happens to the old slip.",
		query: [],
	},
	'subscriptions.list': {
		method: 'GET',
		path: '/payments/api/v1/subscriptions',
		riskLevel: 'read',
		description:
			'List subscriptions by product, plan, status, subscriber or date. Without dates, Hotmart looks at the last 30 days.',
		query: [
			'max_results',
			'page_token',
			'product_id',
			'plan',
			'plan_id',
			'accession_date',
			'end_accession_date',
			'status',
			'subscriber_code',
			'subscriber_email',
			'transaction',
			'trial',
			'cancelation_date',
			'end_cancelation_date',
			'date_next_charge',
			'end_date_next_charge',
		],
	},
	'subscriptions.summarize': {
		method: 'GET',
		path: '/payments/api/v1/subscriptions/summary',
		riskLevel: 'read',
		description:
			"List each subscription's lifetime, plan and latest recurring payment.",
		query: [
			'max_results',
			'page_token',
			'product_id',
			'subscriber_code',
			'accession_date',
			'end_accession_date',
			'date_next_charge',
		],
	},
	'subscriptions.listTransactions': {
		method: 'GET',
		path: '/payments/api/v1/subscriptions/transactions',
		riskLevel: 'read',
		description:
			'List the recurring payments of your subscriptions, paid and unpaid, with offer, subscriber and next retry.',
		query: [
			'max_results',
			'page_token',
			'product_id',
			'transaction',
			'subscriber_name',
			'subscriber_email',
			'billing_type',
			'subscription_status',
			'recurrency_status',
			'purchase_status',
			'transaction_date',
			'end_transaction_date',
			'offer_code',
			'purchase_payment_type',
			'subscriber_code',
		],
	},
	'subscriptions.listPurchases': {
		method: 'GET',
		path: '/payments/api/v1/subscriptions/{subscriber_code}/purchases',
		riskLevel: 'read',
		description: 'List every payment one subscriber has made.',
		query: [],
	},
	'subscriptions.cancel': {
		method: 'POST',
		path: '/payments/api/v1/subscriptions/{subscriber_code}/cancel',
		riskLevel: 'destructive',
		description:
			'Cancel one subscription. Hotmart emails the subscriber unless send_mail is false.',
		query: [],
	},
	'subscriptions.cancelMany': {
		method: 'POST',
		path: '/payments/api/v1/subscriptions/cancel',
		riskLevel: 'destructive',
		description:
			"Cancel several subscriptions. Hotmart emails each subscriber unless send_mail is false. Read fail_subscriptions for any that weren't canceled.",
		query: [],
	},
	'subscriptions.reactivate': {
		method: 'POST',
		path: '/payments/api/v1/subscriptions/{subscriber_code}/reactivate',
		riskLevel: 'destructive',
		description:
			'Email the subscriber a request to reactivate a canceled or overdue subscription. It resumes once they accept, and with charge true they are charged then.',
		query: [],
	},
	'subscriptions.reactivateMany': {
		method: 'POST',
		path: '/payments/api/v1/subscriptions/reactivate',
		riskLevel: 'destructive',
		description:
			"Email several subscribers a request to reactivate. Each subscription resumes once they accept, and with charge true they are charged then. Read fail_subscriptions for any that weren't reactivated.",
		query: [],
	},
	'subscriptions.changeBillingDay': {
		method: 'PATCH',
		path: '/payments/api/v1/subscriptions/{subscriber_code}',
		riskLevel: 'destructive',
		description:
			"Change the day of the month an active or overdue subscription is billed on. It takes effect after the next charge that is already scheduled, and isn't possible during a trial.",
		query: [],
		empty: true,
	},
	'subscriptions.listPlanOptions': {
		method: 'GET',
		path: '/payments/api/v1/subscriptions/switch-plan/plans',
		riskLevel: 'read',
		description:
			'List the plans subscribers can be moved to. Pass subscriber codes, a product, or offer codes.',
		query: ['subscriber_codes', 'product_id', 'offer_codes'],
	},
	'subscriptions.switchPlan': {
		method: 'POST',
		path: '/payments/api/v1/subscriptions/switch-plan',
		riskLevel: 'destructive',
		description:
			'Move a subscriber to another plan of the product, by its offer code from subscriptions.listPlanOptions. Check status in the reply: SUCCESS or ERROR.',
		query: [],
	},
	'installments.negotiate': {
		method: 'POST',
		path: '/payments/api/v1/installments/negotiate',
		riskLevel: 'destructive',
		description:
			"Create a Pix or bank slip a buyer can use to pay overdue instalments, with an optional discount. Hotmart returns the payment code; it doesn't say it contacts the buyer. Hotmart Club subscriptions allow only the latest instalment, others up to five.",
		query: [],
	},
	'products.list': {
		method: 'GET',
		path: '/products/api/v1/products',
		riskLevel: 'read',
		description: 'List your products with their ID, ucode, status and format.',
		query: ['max_results', 'page_token', 'id', 'status', 'format'],
	},
	'products.listOffers': {
		method: 'GET',
		path: '/products/api/v1/products/{ucode}/offers',
		riskLevel: 'read',
		description: "List a product's offers with price, code and checkout link.",
		query: ['max_results', 'page_token'],
	},
	'products.listPlans': {
		method: 'GET',
		path: '/products/api/v1/products/{ucode}/plans',
		riskLevel: 'read',
		description:
			'List the subscription plans of a product with price and billing period.',
		query: ['max_results', 'page_token'],
	},
	'products.setBuyerEmails': {
		method: 'PUT',
		path: '/products/api/v1/product/configuration/{product_id}',
		riskLevel: 'destructive',
		description:
			"Turn Hotmart's transactional emails to a product's buyers on or off. Off means buyers no longer get purchase and access emails from Hotmart.",
		query: [],
	},
	'coupons.list': {
		method: 'GET',
		path: '/products/api/v1/coupon/product/{product_id}',
		riskLevel: 'read',
		description: "List a product's coupons, or find one by its code.",
		query: ['code', 'page_token'],
	},
	'coupons.create': {
		method: 'POST',
		path: '/products/api/v1/product/{product_id}/coupon',
		riskLevel: 'destructive',
		description:
			"Create a coupon buyers can use. It doesn't work for subscription products. discount is a share, so 0.2 takes 20% off. Add offer_ids to limit it, or affiliate to share it with one affiliate.",
		query: [],
		empty: true,
	},
	'coupons.delete': {
		method: 'DELETE',
		path: '/products/api/v1/coupon/{coupon_id}',
		riskLevel: 'destructive',
		description:
			'Delete a coupon, so its code stops working. Find its ID with coupons.list.',
		query: [],
		empty: true,
	},
	'students.list': {
		method: 'GET',
		path: '/club/api/v1/users',
		riskLevel: 'read',
		description:
			'List the students of a members area with their role, progress and last visit. Filter by all or part of an email address.',
		query: ['subdomain', 'email', 'page_token', 'max_results'],
	},
	'students.getProgress': {
		method: 'GET',
		path: '/club/api/v1/users/{user_id}/lessons',
		riskLevel: 'read',
		description:
			'List the lessons of one student and which ones they completed.',
		query: ['subdomain'],
	},
	'modules.list': {
		method: 'GET',
		path: '/club/api/v1/modules',
		riskLevel: 'read',
		description: 'List the modules of a members area.',
		query: ['subdomain', 'is_extra'],
	},
	'modules.listPages': {
		method: 'GET',
		path: '/club/api/v2/modules/{module_id}/pages',
		riskLevel: 'read',
		description:
			'List the pages of a module, with ratings, comments and release rules.',
		query: ['product_id'],
	},
	'paymentLinks.list': {
		method: 'GET',
		path: '/payments/api/v1/link',
		riskLevel: 'read',
		description: 'List your payment links and their addresses.',
		query: ['page_token', 'max_results'],
	},
	'paymentLinks.create': {
		method: 'POST',
		path: '/payments/api/v1/link',
		riskLevel: 'destructive',
		description:
			"Create a payment link: a live checkout anyone with the address can pay on, once or as a subscription. By default Hotmart doesn't email these buyers. For later charges with paymentLinks.chargeOffer or chargeAmount, set is_future_billing_allowed and link_callback_url: Hotmart sends the token there.",
		query: [],
	},
	'paymentLinks.addOffer': {
		method: 'POST',
		path: '/payments/api/v1/link/{payment_link_ucode}/offer',
		riskLevel: 'destructive',
		description:
			'Add another price to a payment link. With is_main_offer true it becomes the price buyers see by default.',
		query: [],
	},
	'paymentLinks.addPlan': {
		method: 'POST',
		path: '/payments/api/v1/link/{payment_link_ucode}/plan',
		riskLevel: 'destructive',
		description:
			'Add another subscription plan to a payment link, with an optional trial.',
		query: [],
	},
	'paymentLinks.chargeOffer': {
		method: 'POST',
		path: '/payments/api/v1/link/token/charge/offer',
		riskLevel: 'destructive',
		description:
			"Charge a customer's saved payment details for an offer. The payment runs in the background, so check it with sales.list or a webhook.",
		query: [],
		empty: true,
	},
	'paymentLinks.chargeAmount': {
		method: 'POST',
		path: '/payments/api/v1/link/token/charge/value',
		riskLevel: 'destructive',
		description:
			"Charge a customer's saved payment details for an amount. The payment runs in the background, so check it with sales.list or a webhook.",
		query: [],
		empty: true,
	},
	'tickets.getEvent': {
		method: 'GET',
		path: '/events/api/v1/{event_id}/info',
		riskLevel: 'read',
		description: "Get an event's name, dates and ticket batches.",
		query: [],
	},
	'tickets.listParticipants': {
		method: 'GET',
		path: '/events/api/v1/{event_id}/participants',
		riskLevel: 'read',
		description:
			"List an event's tickets with buyer, participant and check-in status.",
		query: [
			'max_results',
			'page_token',
			'buyer_email',
			'participant_email',
			'last_update',
			'id_lot',
			'ticket_status',
			'ticket_type',
			'checkin_status',
			'id_eticket',
			'ticket_qr_code',
		],
	},
} as const satisfies Record<string, Route>;
