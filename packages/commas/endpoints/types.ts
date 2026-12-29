import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The reference leaves these open: custom checkout fields, refunds and values of the seller.
const open = z.json();
// Names and values the seller chose.
const map = z.record(z.string(), z.json());

/** Some routes read an id in letters as a number and answer for another record, so those take digits only. */
const numberId = z.union(
	[z.number().int().positive(), z.string().regex(/^[1-9]\d*$/)],
	{ error: 'Give the number, not the id in letters' },
);
const day = z.iso.date({ error: 'Give a day such as 2026-09-01' });
const clock = z.iso.time({ precision: -1, error: 'Give a time such as 18:00' });
const webAddress = z.url({ protocol: /^https?$/ });
const hookAddress = z.url({
	protocol: /^https$/,
	error: 'Give a public https address',
});
const paymentMethods = z
	.array(
		z.enum([
			'card',
			'cashapp',
			'affirm',
			'klarna',
			'afterpay_clearpay',
			'apple_pay',
			'google_pay',
			'link',
			'zip',
			'sezzle',
			'crypto',
			'us_bank_account',
			'payva',
			'climb',
			'paypal',
			'paypal_later',
			'creditkey',
			'amazon_pay',
			'claritypay',
		]),
	)
	.min(1);
/** Values are text. Commas keeps one name for itself, and it takes a list. */
const metadata = z
	.object({
		allowed_payment_methods: paymentMethods
			.optional()
			.describe(
				'Offer only these ways to pay. It narrows what the account and product allow, and never adds one.',
			),
	})
	.catchall(z.string());

/** Every reply comes in this wrapper. */
const reply = <T extends z.ZodType>(data: T) =>
	z.looseObject({
		status: z.literal('success'),
		message: z.string().nullish(),
		data,
		request_id: z.string().nullish(),
	});
const pagination = z.looseObject({
	current_page: count,
	per_page: count.nullish(),
	total_items: count.nullish(),
	total_pages: count.nullish(),
	has_more: z.boolean(),
});
const buyer = z.looseObject({
	id: text,
	name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	country_code: text.nullish(),
});
/** Prices are dollars, as text. */
const product = z.looseObject({
	id: text,
	title: text.nullish(),
	internal_name: text.nullish(),
	description: text.nullish(),
	price: count.nullish(),
	payment_link: text.nullish(),
});
/** Amounts are in dollars. */
const transaction = z.looseObject({
	id: text,
	transaction_date: text.nullish(),
	fan: buyer.nullish(),
	servicePayment: z
		.looseObject({
			id: text.nullish(),
			payment_type: text.nullish(),
			fund_release_on: text.nullish(),
			fund_released: flag.nullish(),
		})
		.nullish(),
	service: product.nullish(),
	product: product.nullish(),
	refunds: z.array(open).nullish(),
	amount: count.nullish(),
	fee_amount: count.nullish(),
	net_amount: count.nullish(),
	customFields: z.array(open).nullish(),
});
const transactions = reply(
	z.looseObject({ transactions: z.array(transaction), pagination }),
);
const sessionSubscription = z.looseObject({
	id: text,
	user_id: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	country_code: text.nullish(),
	subscription_status: text.nullish(),
	next_renewal_date: text.nullish(),
	created_at: text.nullish(),
});
const sessionSubscriptions = reply(
	z.looseObject({ subscriptions: z.array(sessionSubscription), pagination }),
);
const tier = z.looseObject({
	id: text,
	title: text.nullish(),
	price: count.nullish(),
	payment_frequency: count.nullish(),
});
/** Amounts are in dollars. amount_due is what the customer pays now. */
const calculation = z.looseObject({
	current_service: tier.nullish(),
	target_service: tier.nullish(),
	price_difference: count.nullish(),
	days_remaining: count.nullish(),
	total_cycle_days: count.nullish(),
	proration_ratio: count.nullish(),
	upgrade_charge: count.nullish(),
	renewal_credit: count.nullish(),
	existing_credit: count.nullish(),
	amount_due: count,
	completion_date: text.nullish(),
	available_credit: count.nullish(),
});
const upgraded = z.looseObject({
	subscription_id: text,
	subscription_status: text.nullish(),
	current_tier: tier.nullish(),
	proration_credit: count.nullish(),
});
const embedded = reply(
	z.looseObject({
		id: text.nullish(),
		checkout_session_secret: z.string().min(1),
		metadata: z.union([map, z.array(open)]).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
);
const discountCode = z.looseObject({
	id: z.string().min(1),
	code: text,
	description: text.nullish(),
	type: text.nullish(),
	value: count.nullish(),
	duration: text.nullish(),
	expiry: text.nullish(),
	expiry_time: text.nullish(),
	limited_redemptions: flag.nullish(),
	usable_number: count.nullish(),
	one_time: flag.nullish(),
	code_type: text.nullish(),
	service_count: count.nullish(),
	usage_count: count.nullish(),
	services: z.array(product).nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
/** Products and discount codes come with the paging fields of Laravel. */
const page = <T extends z.ZodType>(row: T) =>
	reply(
		z.looseObject({
			current_page: count,
			data: z.array(row),
			total: count.nullish(),
			per_page: count.nullish(),
			last_page: count.nullish(),
			next_page_url: text.nullish(),
		}),
	);
/** Amounts are in cents. */
const invoice = z.looseObject({
	id: z.string().min(1),
	publicId: text.nullish(),
	invoiceNo: text.nullish(),
	status: text.nullish(),
	issueDate: text.nullish(),
	dueDate: text.nullish(),
	subtotal: count.nullish(),
	discountAmount: count.nullish(),
	taxTotal: count.nullish(),
	total: count.nullish(),
	currency: text.nullish(),
	memo: text.nullish(),
	footer: text.nullish(),
	invoiceRecipient: z
		.looseObject({ name: text.nullish(), email: text.nullish() })
		.nullish(),
	lineItems: z
		.array(
			z.looseObject({
				name: text.nullish(),
				description: text.nullish(),
				quantity: count.nullish(),
				unitPrice: count.nullish(),
				total: count.nullish(),
			}),
		)
		.nullish(),
	activities: z
		.array(z.looseObject({ type: text.nullish(), description: text.nullish() }))
		.nullish(),
});
/** Of the address only the server is shown. */
const webhook = z.looseObject({
	id: text,
	webhook_url: text.nullish(),
	event_types: z.array(text),
	is_active: flag.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
/** A plain yes: Commas sends an empty list or null as data. */
const finished = reply(z.union([z.null(), z.array(open).max(0)]).optional());
// The reference names these two and prints no reply. A preview has no id yet, so it stays open.
const subscriptionLink = reply(
	z.looseObject({ id: text, product_id_hash: text.nullish() }),
);
const linkPreview = reply(z.record(z.string(), open));

export const commasEndpointInputSchemas = {
	'checkoutSessions.create': z
		.strictObject({
			product: z.strictObject({
				title: z.string().min(1).max(255).describe('Name shown at checkout.'),
				description: z
					.string()
					.min(1)
					.optional()
					.describe('Short text under the name.'),
			}),
			amount_cents: z
				.number()
				.int()
				.min(100)
				.describe('Price in cents: 2999 is $29.99. The lowest price is 100.'),
			type: z
				.enum(['subscription', 'onetime_reusable', 'onetime_non_reusable'])
				.describe(
					'subscription bills again and again. onetime_reusable is one link for any number of buyers. onetime_non_reusable is a link that stops working after the first payment.',
				),
			subscription: z
				.strictObject({
					frequency_days: z
						.number()
						.int()
						.min(1)
						.describe('Days between payments: 30 for monthly, 365 for yearly.'),
					auto_expire_after_x_periods: z
						.number()
						.int()
						.min(1)
						.nullable()
						.optional()
						.describe(
							'End the subscription after this many payments. Left out, it goes on until someone cancels it.',
						),
					free_trial_days: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Free days before the first payment.'),
				})
				.optional()
				.describe('Needed for the type subscription.'),
			discount_code: z
				.string()
				.min(1)
				.optional()
				.describe('A discount code to apply at checkout.'),
			metadata: metadata
				.optional()
				.describe(
					'Your own names and values. Commas stores them on the session and sends them with its webhooks. Values are text, apart from allowed_payment_methods.',
				),
			expiration_date: day
				.optional()
				.describe(
					'Day on which the link stops taking payments, such as 2027-07-01. Commas does not give the hour, and the link may already be closed on that day, so give the day after the last one you want. Left out, it works until you delete it.',
				),
			success_url: webAddress
				.optional()
				.describe('Where buyers go after paying.'),
		})
		.refine(
			(value) =>
				(value.type === 'subscription') === (value.subscription !== undefined),
			'Give subscription for the type subscription, and only then',
		),
	'checkoutSessions.get': z.strictObject({
		checkoutSessionId: segment.describe(
			'The id in letters and digits that checkoutSessions.create and products.list give, such as NLxj6.',
		),
	}),
	'checkoutSessions.delete': z.strictObject({
		checkoutSessionId: segment.describe(
			'The id in letters and digits that checkoutSessions.create and products.list give, such as NLxj6.',
		),
	}),
	'checkoutSessions.listTransactions': z.strictObject({
		checkoutSessionId: segment.describe(
			'The id in letters and digits that checkoutSessions.create and products.list give, such as NLxj6.',
		),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Results per page, at most 100. How many come without it differs, so go on until pagination.has_more is false.',
			),
	}),
	'checkoutSessions.createEmbedded': z.strictObject({
		metadata: metadata
			.optional()
			.describe(
				'Your own names and values. Commas stores them on the session and sends them with its webhooks. Values are text, apart from allowed_payment_methods.',
			),
	}),
	'checkoutSessions.updateEmbedded': z
		.strictObject({
			checkoutSessionId: segment.describe(
				'The checkout_session_secret that checkoutSessions.createEmbedded gave.',
			),
			metadata: metadata.describe(
				'Your own names and values. Commas stores them on the session and sends them with its webhooks. Values are text, apart from allowed_payment_methods.',
			),
		})
		.refine(
			(value) => Object.keys(value.metadata).length > 0,
			'Give at least one value to change',
		),
	'customers.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Part of a name, an email or a phone number.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Results per page, at most 100. How many come without it differs, so go on until pagination.has_more is false.',
			),
	}),
	'customers.listPaymentMethods': z.strictObject({
		customerId: numberId.describe(
			'The number customers.list gives as id, such as 102482. The id in letters from a transaction or subscriber is another one and finds nobody.',
		),
	}),
	'customers.charge': z.strictObject({
		customerId: numberId.describe(
			'The number customers.list gives as id, such as 102482. The id in letters from a transaction or subscriber is another one and finds nobody.',
		),
		payment_method_id: id.describe(
			'The id of a saved payment method, from customers.listPaymentMethods.',
		),
		amount_cents: z
			.number()
			.int()
			.min(1)
			.describe('Amount to charge in cents: 1999 is $19.99.'),
		description: z.string().min(1).max(255).describe('What the charge is for.'),
		idempotency_key: z
			.string()
			.regex(
				/^[\x21-\x7e]{1,255}$/,
				'Use letters, digits and signs without spaces',
			)
			.describe(
				'Any text that is new for each charge. A repeat with the same text within 10 minutes is refused. After 10 minutes the same text charges again, so look at transactions.list first.',
			),
	}),
	'subscriptions.list': z.strictObject({
		product_id: id
			.optional()
			.describe(
				'Only subscribers of this product: the id in letters from products.list.',
			),
		customer_id: numberId
			.optional()
			.describe(
				'Only this customer: the number customers.list gives as id. The id in letters does not match anyone here.',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Results per page, at most 100. How many come without it differs, so go on until pagination.has_more is false.',
			),
	}),
	'subscriptions.listForSession': z.strictObject({
		checkoutSessionId: segment.describe(
			'The id in letters and digits that checkoutSessions.create and products.list give, such as NLxj6.',
		),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Results per page, at most 100. How many come without it differs, so go on until pagination.has_more is false.',
			),
	}),
	'subscriptions.listForProduct': z.strictObject({
		productId: numberId.describe(
			'The product as a number. products.list gives an id in letters: checkoutSessions.get with that id shows the number as product.id.',
		),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Results per page, at most 100. How many come without it differs, so go on until pagination.has_more is false.',
			),
	}),
	'subscriptions.cancel': z.strictObject({
		checkoutSessionId: segment.describe(
			'The product the subscription belongs to: its id in letters, such as NLxj6.',
		),
		subscriptionId: numberId.describe(
			'The number subscriptions.list gives as id, such as 111388.',
		),
	}),
	'subscriptions.extend': z.strictObject({
		checkoutSessionId: segment.describe(
			'The product the subscription belongs to: its id in letters, such as NLxj6.',
		),
		user_id: id.describe(
			'The customer: the number from customers.list, or the id in letters from subscriptions.list.',
		),
		duration_days: z
			.number()
			.int()
			.min(1)
			.describe('Days to add before the next payment.'),
	}),
	'subscriptions.listUpgrades': z.strictObject({
		subscriptionId: numberId.describe(
			'The number subscriptions.list gives as id, such as 111388.',
		),
	}),
	'subscriptions.previewUpgrade': z.strictObject({
		subscriptionId: numberId.describe(
			'The number subscriptions.list gives as id, such as 111388.',
		),
		target_service_id: numberId.describe(
			'The product to move to, as a number: service.id from subscriptions.listUpgrades.',
		),
	}),
	'subscriptions.upgrade': z
		.strictObject({
			subscriptionId: numberId.describe(
				'The number subscriptions.list gives as id, such as 111388.',
			),
			target_service_id: z
				.number()
				.int()
				.min(1)
				.describe(
					'The product to move to, as a number: service.id from subscriptions.listUpgrades.',
				),
			billing_mode: z
				.enum(['immediate', 'next_cycle'])
				.describe(
					'immediate charges the difference now. next_cycle charges nothing now and keeps the credit for the next payment.',
				),
			payment_method_id: id
				.optional()
				.describe(
					'Saved payment method to charge, from customers.listPaymentMethods. Needed for immediate.',
				),
		})
		.refine(
			(value) =>
				value.billing_mode !== 'immediate' ||
				value.payment_method_id !== undefined,
			'immediate needs payment_method_id',
		),
	'subscriptionLinks.create': z
		.strictObject({
			title: z.string().min(1).max(255).describe('Name of the subscription.'),
			price: z
				.number()
				.min(0.01)
				.describe('Price per payment in dollars, not cents: 49.99.'),
			payment_frequency: z
				.number()
				.int()
				.min(1)
				.describe('Days between payments: 30 for monthly.'),
			internal_name: z
				.string()
				.min(1)
				.max(50)
				.optional()
				.describe('Name only you see.'),
			description: z
				.string()
				.min(1)
				.max(5000)
				.optional()
				.describe('Text for buyers.'),
			is_free_trial: z
				.boolean()
				.optional()
				.describe('Start with a free trial. Give free_trial_days too.'),
			free_trial_days: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Length of the free trial in days.'),
			is_joining_fees: z
				.boolean()
				.optional()
				.describe(
					'Charge once at sign-up. Give joining_fees and joining_fee_days too.',
				),
			joining_fees: z
				.number()
				.min(0.01)
				.optional()
				.describe('Payment at sign-up in dollars.'),
			joining_fee_days: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Days the sign-up payment covers before the regular payments start.',
				),
			is_subscription_period: z
				.boolean()
				.optional()
				.describe(
					'End after a number of payments. Give subscription_period too.',
				),
			subscription_period: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Number of payments after which the subscription ends.'),
			course_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Courses that buyers get access to.'),
			discord_role_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Discord roles that buyers get.'),
			telegram_chat_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Telegram chats that buyers get into.'),
			addon_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Products offered next to this one at checkout, as numbers.'),
			upsell_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Products offered after the payment, as numbers.'),
			successfull__payment_redirect: webAddress
				.optional()
				.describe(
					'Where buyers go after paying. Commas spells the name this way.',
				),
		})
		.refine(
			(value) =>
				[value.free_trial_days].every(
					(part) => (part !== undefined) === Boolean(value.is_free_trial),
				),
			'is_free_trial true and free_trial_days go together',
		)
		.refine(
			(value) =>
				[value.joining_fees, value.joining_fee_days].every(
					(part) => (part !== undefined) === Boolean(value.is_joining_fees),
				),
			'is_joining_fees true and joining_fees and joining_fee_days go together',
		)
		.refine(
			(value) =>
				[value.subscription_period].every(
					(part) =>
						(part !== undefined) === Boolean(value.is_subscription_period),
				),
			'is_subscription_period true and subscription_period go together',
		),
	'subscriptionLinks.preview': z
		.strictObject({
			title: z.string().min(1).max(255).describe('Name of the subscription.'),
			price: z
				.number()
				.min(0.01)
				.describe('Price per payment in dollars, not cents: 49.99.'),
			payment_frequency: z
				.number()
				.int()
				.min(1)
				.describe('Days between payments: 30 for monthly.'),
			internal_name: z
				.string()
				.min(1)
				.max(50)
				.optional()
				.describe('Name only you see.'),
			description: z
				.string()
				.min(1)
				.max(5000)
				.optional()
				.describe('Text for buyers.'),
			is_free_trial: z
				.boolean()
				.optional()
				.describe('Start with a free trial. Give free_trial_days too.'),
			free_trial_days: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Length of the free trial in days.'),
			is_joining_fees: z
				.boolean()
				.optional()
				.describe(
					'Charge once at sign-up. Give joining_fees and joining_fee_days too.',
				),
			joining_fees: z
				.number()
				.min(0.01)
				.optional()
				.describe('Payment at sign-up in dollars.'),
			joining_fee_days: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Days the sign-up payment covers before the regular payments start.',
				),
			is_subscription_period: z
				.boolean()
				.optional()
				.describe(
					'End after a number of payments. Give subscription_period too.',
				),
			subscription_period: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Number of payments after which the subscription ends.'),
			course_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Courses that buyers get access to.'),
			discord_role_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Discord roles that buyers get.'),
			telegram_chat_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Telegram chats that buyers get into.'),
			addon_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Products offered next to this one at checkout, as numbers.'),
			upsell_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Products offered after the payment, as numbers.'),
			successfull__payment_redirect: webAddress
				.optional()
				.describe(
					'Where buyers go after paying. Commas spells the name this way.',
				),
		})
		.refine(
			(value) =>
				[value.free_trial_days].every(
					(part) => (part !== undefined) === Boolean(value.is_free_trial),
				),
			'is_free_trial true and free_trial_days go together',
		)
		.refine(
			(value) =>
				[value.joining_fees, value.joining_fee_days].every(
					(part) => (part !== undefined) === Boolean(value.is_joining_fees),
				),
			'is_joining_fees true and joining_fees and joining_fee_days go together',
		)
		.refine(
			(value) =>
				[value.subscription_period].every(
					(part) =>
						(part !== undefined) === Boolean(value.is_subscription_period),
				),
			'is_subscription_period true and subscription_period go together',
		),
	'discountCodes.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Part of the code, its type or value, or the name of a product it is for.',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z.number().int().min(1).optional().describe('Results per page.'),
	}),
	'discountCodes.create': z
		.strictObject({
			code: z
				.string()
				.min(1)
				.max(45)
				.describe('What buyers type in, such as SUMMER20.'),
			description: z.string().min(1).optional().describe('Note for yourself.'),
			discount_type: z
				.enum(['percentage', 'cash'])
				.describe('percentage, or cash for a fixed amount.'),
			value: z
				.number()
				.min(0.01)
				.describe(
					'For percentage 20 is 20% off. For cash the amount in dollars, not cents: 5 is $5.00 off.',
				),
			duration: z
				.enum(['once', 'forever', 'multiple_months'])
				.describe(
					'once is the first payment, forever every payment, multiple_months the number of months in no_of_months.',
				),
			no_of_months: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Number of months. Needed for multiple_months.'),
			expiry: day.optional().describe('Day the code ends, such as 2027-08-31.'),
			expiry_time: clock
				.optional()
				.describe(
					'Time of that day at which it ends, such as 18:00. Left out, it can be 00:00, the start of the day.',
				),
			limited_redemptions: z
				.boolean()
				.optional()
				.describe(
					'Set a limit on how often the code can be used. Give usable_number too.',
				),
			usable_number: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How often the code can be used in total.'),
			one_time: z
				.boolean()
				.optional()
				.describe('Each customer can use the code once.'),
			service_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.describe(
					'Products the code is for, as numbers. checkoutSessions.get shows the number of a product as product.id.',
				),
		})
		.refine(
			(value) =>
				(value.duration === 'multiple_months') ===
				(value.no_of_months !== undefined),
			'no_of_months goes with the duration multiple_months',
		)
		.refine(
			(value) => value.discount_type !== 'percentage' || value.value <= 100,
			'A percentage is at most 100',
		)
		.refine(
			(value) =>
				Boolean(value.limited_redemptions) ===
				(value.usable_number !== undefined),
			'limited_redemptions true and usable_number go together',
		)
		.refine(
			(value) => value.expiry_time === undefined || Boolean(value.expiry),
			'expiry_time needs expiry',
		),
	'discountCodes.get': z.strictObject({
		discountCodeId: segment.describe(
			'The id in letters and digits that discountCodes.list gives, such as z41y.',
		),
	}),
	'discountCodes.update': z
		.strictObject({
			discountCodeId: segment.describe(
				'The id in letters and digits that discountCodes.list gives, such as z41y.',
			),
			code: z
				.string()
				.min(1)
				.max(45)
				.describe('What buyers type in, such as SUMMER20.'),
			description: z
				.string()
				.nullable()
				.describe('Note for yourself, or null for none.'),
			discount_type: z
				.enum(['percentage', 'cash'])
				.describe('percentage, or cash for a fixed amount.'),
			value: z
				.number()
				.min(0.01)
				.describe(
					'For percentage 20 is 20% off. For cash the amount in dollars, not cents: 5 is $5.00 off.',
				),
			duration: z
				.enum(['once', 'forever', 'multiple_months'])
				.describe(
					'once is the first payment, forever every payment, multiple_months the number of months in no_of_months.',
				),
			no_of_months: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Number of months. Needed for multiple_months.'),
			expiry: day
				.nullable()
				.describe(
					'Day the code ends, such as 2027-12-31, or null for no end. discountCodes.get shows the present one.',
				),
			expiry_time: clock
				.optional()
				.describe(
					'Time of that day at which it ends, such as 18:00. discountCodes.get shows the present one. Left out, it can become 00:00, the start of the day.',
				),
			limited_redemptions: z
				.boolean()
				.describe(
					'Whether there is a limit on how often the code can be used. Give usable_number with true.',
				),
			usable_number: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How often the code can be used in total.'),
			one_time: z
				.boolean()
				.describe('Whether each customer can use the code only once.'),
			service_ids: z
				.array(z.number().int().min(1))
				.min(1)
				.describe(
					'Products the code is for, as numbers. checkoutSessions.get shows the number of a product as product.id.',
				),
		})
		.refine(
			(value) =>
				(value.duration === 'multiple_months') ===
				(value.no_of_months !== undefined),
			'no_of_months goes with the duration multiple_months',
		)
		.refine(
			(value) => value.discount_type !== 'percentage' || value.value <= 100,
			'A percentage is at most 100',
		)
		.refine(
			(value) =>
				Boolean(value.limited_redemptions) ===
				(value.usable_number !== undefined),
			'limited_redemptions true and usable_number go together',
		)
		.refine(
			(value) => value.expiry_time === undefined || Boolean(value.expiry),
			'expiry_time needs expiry',
		),
	'discountCodes.delete': z.strictObject({
		discountCodeId: segment.describe(
			'The id in letters and digits that discountCodes.list gives, such as z41y.',
		),
	}),
	'products.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Results per page, at most 100. Go on with the next page only while data.next_page_url holds an address. Missing or null, this was the last page.',
			),
	}),
	'products.create': z
		.strictObject({
			title: z.string().min(1).max(255).describe('Name of the product.'),
			price: z
				.number()
				.min(1)
				.describe('Price in dollars, not cents: 19.99. At least 1.'),
			type: z
				.enum(['onetime', 'subscription'])
				.optional()
				.describe('onetime or subscription. Left out, Commas uses onetime.'),
			payment_frequency_days: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Days between payments. Needed for a subscription.'),
			description: z.string().min(1).optional().describe('Text for buyers.'),
			free_trial_days: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Free days before the first payment. Not together with initial_fee.',
				),
			initial_fee: z
				.number()
				.min(0.01)
				.optional()
				.describe(
					'Payment at sign-up in dollars. Not together with free_trial_days.',
				),
			initial_fee_days: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Days the sign-up payment covers.'),
			auto_expire_after_x_periods: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('End the subscription after this many payments.'),
			successful_payment_redirect: webAddress
				.optional()
				.describe('Where buyers go after paying.'),
			metadata: z
				.string()
				.min(1)
				.optional()
				.describe('Your own values as JSON text, such as {"plan":"pro"}.'),
		})
		.refine(
			(value) =>
				(value.type === 'subscription') ===
				(value.payment_frequency_days !== undefined),
			'payment_frequency_days goes with the type subscription',
		)
		.refine(
			(value) =>
				value.free_trial_days === undefined || value.initial_fee === undefined,
			'Give free_trial_days or initial_fee, not both',
		)
		.refine(
			(value) =>
				value.type === 'subscription' ||
				[
					value.free_trial_days,
					value.initial_fee,
					value.initial_fee_days,
					value.auto_expire_after_x_periods,
				].every((part) => part === undefined),
			'Trials, sign-up fees and an end are for the type subscription',
		),
	'products.listTransactions': z.strictObject({
		productId: numberId.describe(
			'The product as a number. products.list gives an id in letters: checkoutSessions.get with that id shows the number as product.id.',
		),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Results per page, at most 100. How many come without it differs, so go on until pagination.has_more is false.',
			),
	}),
	'invoices.list': z.strictObject({
		status: z
			.enum(['pending', 'paid', 'paid_off_platform', 'canceled', 'overdue'])
			.optional()
			.describe('Only invoices with this status.'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the invoice number or the recipient.'),
		dateFrom: day.optional().describe('First issue date.'),
		dateTo: day.optional().describe('Last issue date.'),
		dueDateFrom: day.optional().describe('First due date.'),
		dueDateTo: day.optional().describe('Last due date.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of invoices to give, up to 100.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of invoices to skip. total in the reply says how many there are.',
			),
	}),
	'invoices.create': z
		.strictObject({
			invoiceNo: z
				.string()
				.min(1)
				.describe('Invoice number. invoices.getNextNumber gives the next one.'),
			issueDate: day.describe(
				'Day of the invoice, such as 2026-09-01. Not in the future.',
			),
			dueDate: day.describe('Day the invoice is due.'),
			newInvoiceRecipient: z
				.strictObject({
					name: z.string().min(1).describe('Name of the recipient.'),
					email: z.email().describe('Address the invoice goes to.'),
				})
				.catchall(z.json())
				.optional()
				.describe(
					'A recipient by name and email. Commas knows a recipient again by the email. It takes company and address fields too, without naming them.',
				),
			invoiceRecipientId: id
				.optional()
				.describe(
					'Id of a recipient that exists, in place of newInvoiceRecipient.',
				),
			lineItems: z
				.array(
					z.strictObject({
						name: z.string().min(1).describe('What the line is for.'),
						quantity: z.number().int().min(1).describe('Whole number from 1.'),
						unitPrice: z
							.number()
							.int()
							.min(1)
							.describe('Price of one in cents: 50000 is $500.00.'),
						description: z
							.string()
							.min(1)
							.optional()
							.describe('More about the line.'),
					}),
				)
				.min(1)
				.max(10)
				.describe('1 to 10 lines.'),
			memo: z.string().min(1).optional().describe('Note shown on the invoice.'),
			footer: z
				.string()
				.min(1)
				.optional()
				.describe('Text at the foot of the invoice.'),
			ccEmail: z
				.email()
				.optional()
				.describe('Send a copy of the email to this address.'),
			bccEmail: z
				.email()
				.optional()
				.describe('Send a hidden copy to this address.'),
			taxes: z
				.array(
					z.strictObject({
						label: z.string().min(1).describe('Name of the tax.'),
						type: z
							.enum(['percentage', 'fixed'])
							.describe('percentage or fixed.'),
						value: z
							.number()
							.int()
							.min(0)
							.describe(
								'A percentage times 100, so 850 is 8.5%. A fixed amount in cents.',
							),
					}),
				)
				.min(1)
				.optional()
				.describe('Taxes to add.'),
		})
		.refine(
			(value) =>
				(value.newInvoiceRecipient === undefined) !==
				(value.invoiceRecipientId === undefined),
			'Give newInvoiceRecipient or invoiceRecipientId, one of them',
		)
		.refine(
			(value) => value.dueDate >= value.issueDate,
			'dueDate is before issueDate',
		),
	'invoices.getNextNumber': z.strictObject({}),
	'invoices.get': z.strictObject({
		invoiceId: segment.describe('The id from invoices.list, a UUID.'),
	}),
	'invoices.resend': z.strictObject({
		invoiceId: segment.describe('The id from invoices.list, a UUID.'),
	}),
	'invoices.void': z.strictObject({
		invoiceId: segment.describe('The id from invoices.list, a UUID.'),
	}),
	'invoices.markPaid': z.strictObject({
		invoiceId: segment.describe('The id from invoices.list, a UUID.'),
	}),
	'transactions.get': z.strictObject({
		transactionId: segment.describe(
			'The id in letters and digits, such as pX9vQ, or the order ID from an event, such as ORD-8F3K-2MQ9-X7LP. The number that lists give as id also works when Commas finds the same transaction by it, which is checked first.',
		),
	}),
	'transactions.list': z.strictObject({
		product_id: id
			.optional()
			.describe('Only this product: its id in letters from products.list.'),
		customer_id: numberId
			.optional()
			.describe(
				'Only this customer: the number customers.list gives as id. Commas lists everyone when it does not know the number, so the customer is looked up first, which needs the customers permission.',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Results per page, at most 100. How many come without it differs, so go on until pagination.has_more is false.',
			),
	}),
	'transactions.refund': z.strictObject({
		transactionId: segment.describe(
			'The id in letters and digits, such as pX9vQ, or the order ID from an event, such as ORD-8F3K-2MQ9-X7LP. The number that lists give as id also works when Commas finds the same transaction by it, which is checked first.',
		),
		amount_cents: z
			.number()
			.int()
			.min(1)
			.describe(
				'Amount to give back in cents: 2500 is $25.00. For a full refund give all that is left.',
			),
		reason: z
			.string()
			.min(3)
			.max(255)
			.describe('Why, in 3 to 255 characters. The customer may see it.'),
		idempotency_key: z
			.string()
			.regex(
				/^[\x21-\x7e]{1,255}$/,
				'Use letters, digits and signs without spaces',
			)
			.describe(
				'Any text that is new for each refund. A repeat with the same text within 10 minutes is refused. After 10 minutes the same text refunds again, so look at transactions.list first.',
			),
	}),
	'webhooks.list': z.strictObject({}),
	'webhooks.create': z.strictObject({
		webhook_url: hookAddress.describe(
			'Public https address that takes the events.',
		),
		event_types: z
			.array(
				z.enum([
					'payment.succeeded',
					'payment.failed',
					'payment.expired',
					'payment.canceled',
					'product.purchased',
					'subscription.created',
					'subscription.renewed',
					'subscription.completed',
					'subscription.canceled',
					'subscription.past_due',
					'subscription.recovered',
					'refund.created',
					'dispute.created',
					'dispute.updated',
				]),
			)
			.min(1)
			.describe('Events to send.'),
	}),
	'webhooks.delete': z.strictObject({
		webhookSubscriptionId: segment.describe(
			'The id from webhooks.list, such as 184.',
		),
	}),
	'webhooks.test': z.strictObject({
		webhookSubscriptionId: segment.describe(
			'The id from webhooks.list, such as 184.',
		),
		event_type: z
			.enum([
				'payment.succeeded',
				'payment.failed',
				'payment.expired',
				'payment.canceled',
				'subscription.created',
				'subscription.renewed',
				'subscription.completed',
				'subscription.canceled',
				'refund.created',
				'dispute.created',
				'dispute.updated',
			])
			.describe(
				'An event this webhook is subscribed to. Commas cannot test product.purchased, subscription.past_due and subscription.recovered.',
			),
	}),
};

export const commasEndpointOutputSchemas = {
	'checkoutSessions.create': reply(
		z.looseObject({
			id: text,
			checkout_session_id: text.nullish(),
			payment_link: text.nullish(),
		}),
	),
	'checkoutSessions.get': reply(
		z.looseObject({
			product: z.looseObject({
				id: text,
				title: text.nullish(),
				description: text.nullish(),
			}),
			amount_cents: count.nullish(),
			type: text.nullish(),
			metadata: z.union([map, z.array(open)]).nullish(),
			expiration_date: text.nullish(),
			subscription: z
				.looseObject({
					frequency_days: count.nullish(),
					auto_expire_after_x_periods: count.nullish(),
					free_trial_days: count.nullish(),
					initial_fee: count.nullish(),
					initial_fee_days: count.nullish(),
				})
				.nullish(),
			success_url: text.nullish(),
			webhook_url: text.nullish(),
		}),
	),
	'checkoutSessions.delete': finished,
	'checkoutSessions.listTransactions': transactions,
	'checkoutSessions.createEmbedded': embedded,
	'checkoutSessions.updateEmbedded': embedded,
	'customers.list': reply(
		z.looseObject({
			customers: z.array(
				z.looseObject({
					id: text,
					name: text.nullish(),
					email: text.nullish(),
					total_transactions: count.nullish(),
					total_spent: count.nullish(),
					last_transaction_date: text.nullish(),
				}),
			),
			pagination,
		}),
	),
	'customers.listPaymentMethods': reply(
		z.looseObject({
			customer: buyer.nullish(),
			payment_methods: z.array(
				z.looseObject({
					id: text,
					type: text.nullish(),
					last4: text.nullish(),
					payment_method_uuid: text.nullish(),
					is_default: flag.nullish(),
					mandate_status: text.nullish(),
					metadata: open.nullish(),
				}),
			),
		}),
	),
	'customers.charge': reply(
		z.looseObject({
			charge_id: text,
			amount: count.nullish(),
			status: text.nullish(),
			created_at: text.nullish(),
		}),
	).extend({
		note: z
			.string()
			.optional()
			.describe('Set by the plugin while the charge is not paid.'),
	}),
	'subscriptions.list': reply(
		z.looseObject({
			subscribers: z.array(
				z.looseObject({
					id: text,
					customer: buyer.nullish(),
					product: product.nullish(),
					subscription: z
						.looseObject({
							id: text.nullish(),
							status: text.nullish(),
							service_type: text.nullish(),
							payment_frequency: text.nullish(),
							completion_date: text.nullish(),
							cancelled_at: text.nullish(),
							auto_renew_count: count.nullish(),
							charge_consent: flag.nullish(),
							created_at: text.nullish(),
							updated_at: text.nullish(),
						})
						.nullish(),
				}),
			),
			pagination,
		}),
	),
	'subscriptions.listForSession': sessionSubscriptions,
	'subscriptions.listForProduct': sessionSubscriptions,
	'subscriptions.cancel': reply(
		z.looseObject({
			id: text,
			cancelled_at: text.nullish(),
			subscription_status: text.nullish(),
		}),
	),
	'subscriptions.extend': reply(
		z.looseObject({
			subscription_id: text,
			user_id: text.nullish(),
			product_id: text.nullish(),
			duration_extended_days: count.nullish(),
			new_completion_date: text.nullish(),
			extended_at: text.nullish(),
		}),
	),
	'subscriptions.listUpgrades': reply(
		z.looseObject({
			subscription_id: text.nullish(),
			subscription_status: text.nullish(),
			current_tier: tier.nullish(),
			proration_credit: count.nullish(),
			available_upgrades: z.array(
				z.looseObject({ service: tier, calculation: calculation.nullish() }),
			),
		}),
	),
	'subscriptions.previewUpgrade': reply(calculation),
	'subscriptions.upgrade': reply(
		z.looseObject({
			upgrade_id: text,
			base_subscription: upgraded.nullish(),
			new_subscription: upgraded.nullish(),
			calculation: calculation.partial().nullish(),
			charge: z
				.looseObject({
					payment_id: text.nullish(),
					amount_charged: count.nullish(),
					payment_method_type: text.nullish(),
				})
				.nullish(),
		}),
	),
	'subscriptionLinks.create': subscriptionLink,
	'subscriptionLinks.preview': linkPreview,
	'discountCodes.list': page(discountCode),
	'discountCodes.create': reply(discountCode),
	'discountCodes.get': reply(discountCode),
	'discountCodes.update': reply(discountCode),
	'discountCodes.delete': finished,
	'products.list': page(product),
	'products.create': reply(
		z.looseObject({ product_id: text, payment_link: text.nullish() }),
	),
	'products.listTransactions': transactions,
	'invoices.list': reply(
		z.looseObject({ invoices: z.array(invoice), total: count.nullish() }),
	),
	'invoices.create': reply(invoice),
	'invoices.getNextNumber': reply(
		z.looseObject({
			nextNumber: z.string().min(1),
			prefix: text.nullish(),
			sequence: count.nullish(),
		}),
	),
	'invoices.get': reply(invoice),
	'invoices.resend': finished,
	'invoices.void': reply(invoice),
	'invoices.markPaid': reply(invoice),
	'transactions.get': reply(transaction),
	'transactions.list': transactions,
	'transactions.refund': reply(
		z.looseObject({
			refund_id: text,
			transaction_id: text.nullish(),
			refund_amount: count.nullish(),
			refund_amount_cents: count.nullish(),
			refund_type: text.nullish(),
			refund_cost: count.nullish(),
			proportional_fee: count.nullish(),
			creator_amount_deduction: count.nullish(),
		}),
	),
	'webhooks.list': reply(z.array(webhook)),
	'webhooks.create': reply(webhook.extend({ secret_key: z.string().min(1) })),
	'webhooks.delete': finished,
	'webhooks.test': reply(
		z.looseObject({
			event_sent: z.boolean(),
			response_status: count.nullish(),
			response_body: open.nullish(),
		}),
	),
};
