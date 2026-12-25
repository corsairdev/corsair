import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// The add-on returns database rows: numbers and booleans often come back as text.
const value = z.union([z.string(), z.number(), z.boolean(), z.null()]);
// A linked record is whole, an ID, or false when there is none.
const linked = z.union([z.looseObject({ id: value.optional() }), value]);
const page = <T extends z.ZodType>(item: T) =>
	z.object({
		items: z.array(item),
		total: z.number().optional(),
		total_pages: z.number().optional(),
	});
const lists = {
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Records on a page. 10 unless you say otherwise.'),
	search: z.string().optional(),
	order_dir: z
		.enum(['ASC', 'DESC'])
		.optional()
		.describe('DESC unless you say otherwise.'),
};
const member = z.looseObject({
	id: identifier,
	email: value.optional(),
	username: value.optional(),
	nicename: value.optional(),
	url: value.optional(),
	message: value.optional(),
	registered_at: value.optional(),
	first_name: value.optional(),
	last_name: value.optional(),
	display_name: value.optional(),
	active_txn_count: value.optional(),
	expired_txn_count: value.optional(),
	trial_txn_count: value.optional(),
	sub_count: value.optional(),
	login_count: value.optional(),
	first_txn: linked.optional(),
	latest_txn: linked.optional(),
	active_memberships: z.array(linked).nullish(),
	address: z.json().optional(),
	profile: z.json().optional(),
	recent_transactions: z.json().optional(),
	recent_subscriptions: z.json().optional(),
});
const membership = z.looseObject({
	id: identifier,
	title: value.optional(),
	content: value.optional(),
	excerpt: value.optional(),
	date: value.optional(),
	status: value.optional(),
	modified: value.optional(),
	price: value.optional(),
	period: value.optional(),
	period_type: value.optional(),
	signup_button_text: value.optional(),
	limit_cycles: value.optional(),
	limit_cycles_num: value.optional(),
	limit_cycles_action: value.optional(),
	trial: value.optional(),
	trial_days: value.optional(),
	trial_amount: value.optional(),
	group_order: value.optional(),
	is_highlighted: value.optional(),
	expire_type: value.optional(),
	expire_after: value.optional(),
	expire_unit: value.optional(),
	expire_fixed: value.optional(),
	tax_exempt: value.optional(),
	allow_renewal: value.optional(),
	access_url: value.optional(),
	group: linked.optional(),
	author: linked.optional(),
});
const transaction = z.looseObject({
	id: identifier,
	trans_num: value.optional(),
	amount: value.optional(),
	total: value.optional(),
	tax_amount: value.optional(),
	tax_rate: value.optional(),
	tax_desc: value.optional(),
	status: value.optional(),
	gateway: value.optional(),
	created_at: value.optional(),
	expires_at: value.optional(),
	parent_transaction_id: value.optional(),
	rebill: value.optional(),
	subscription_payment_index: value.optional(),
	invoice_number: value.optional(),
	member: linked.optional(),
	membership: linked.optional(),
	coupon: linked.optional(),
	subscription: linked.optional(),
});
const subscription = z.looseObject({
	id: identifier,
	subscr_id: value.optional(),
	status: value.optional(),
	gateway: value.optional(),
	price: value.optional(),
	total: value.optional(),
	tax_amount: value.optional(),
	tax_rate: value.optional(),
	tax_desc: value.optional(),
	period: value.optional(),
	period_type: value.optional(),
	limit_cycles: value.optional(),
	limit_cycles_num: value.optional(),
	limit_cycles_action: value.optional(),
	trial: value.optional(),
	trial_days: value.optional(),
	trial_amount: value.optional(),
	created_at: value.optional(),
	cc_last4: value.optional(),
	cc_exp_month: value.optional(),
	cc_exp_year: value.optional(),
	member: linked.optional(),
	membership: linked.optional(),
	coupon: linked.optional(),
});
const group = z.looseObject({
	id: identifier,
	title: value.optional(),
	content: value.optional(),
	status: value.optional(),
	date: value.optional(),
	modified: value.optional(),
	pricing_page_disabled: value.optional(),
	is_upgrade_path: value.optional(),
	group_theme: value.optional(),
	alternate_group_url: value.optional(),
	author: linked.optional(),
});
const rule = z.looseObject({
	id: identifier,
	title: value.optional(),
	status: value.optional(),
	date: value.optional(),
	modified: value.optional(),
	rule_type: value.optional(),
	rule_content: value.optional(),
	is_rule_content_regex: value.optional(),
	drip_enabled: value.optional(),
	drip_amount: value.optional(),
	drip_unit: value.optional(),
	drip_after: value.optional(),
	drip_after_fixed: value.optional(),
	expires_enabled: value.optional(),
	expires_amount: value.optional(),
	expires_unit: value.optional(),
	expires_after: value.optional(),
	expires_after_fixed: value.optional(),
	unauth_excerpt_type: value.optional(),
	unauth_excerpt_size: value.optional(),
	unauth_message_type: value.optional(),
	unauth_message: value.optional(),
	unauth_login: value.optional(),
	author: linked.optional(),
	authorized_memberships: z.array(linked).nullish(),
});
const coupon = z.looseObject({
	id: identifier,
	coupon_code: value.optional(),
	description: value.optional(),
	status: value.optional(),
	date: value.optional(),
	modified: value.optional(),
	should_start: value.optional(),
	should_expire: value.optional(),
	starts_on: value.optional(),
	expires_on: value.optional(),
	use_on_upgrades: value.optional(),
	usage_amount: value.optional(),
	usage_count: value.optional(),
	discount_type: value.optional(),
	discount_amount: value.optional(),
	discount_mode: value.optional(),
	first_payment_discount_type: value.optional(),
	first_payment_discount_amount: value.optional(),
	trial_days: value.optional(),
	trial_amount: value.optional(),
	author: linked.optional(),
	valid_memberships: z.array(linked).nullish(),
});
const reminder = z.looseObject({
	id: identifier,
	title: value.optional(),
	content: value.optional(),
	status: value.optional(),
	date: value.optional(),
	modified: value.optional(),
	trigger_length: value.optional(),
	trigger_interval: value.optional(),
	trigger_timing: value.optional(),
	trigger_event: value.optional(),
	author: linked.optional(),
});
const event = z.looseObject({
	id: identifier,
	event: value.optional(),
	args: z.json().optional(),
	evt_id: value.optional(),
	evt_id_type: value.optional(),
	created_at: value.optional(),
	data: z.json().optional(),
});
// Custom fields made in MemberPress start with mepr_. Anything else belongs in body.
const custom = z
	.record(
		z.string().regex(/^mepr_\w+$/),
		z.union([z.string(), z.number(), z.array(z.string())]),
	)
	.describe(
		'Your own member fields by slug, such as mepr_company. MemberPress ignores a slug it does not know.',
	);
// WordPress may leave the record inside its own response wrapper here.
const receipt = <T extends z.ZodType>(item: T) =>
	z.looseObject({
		message: z.string().nullish(),
		data: z.union([item, z.looseObject({ data: item })]).nullish(),
	});
export const memberpressEndpointInputSchemas = {
	'members.list': z.strictObject({
		page: lists.page,
		per_page: lists.per_page,
		search: lists.search,
		order_dir: lists.order_dir,
		order: z
			.enum(['ID', 'user_login', 'user_email', 'user_registered'])
			.optional()
			.describe('What to sort by.'),
	}),
	'members.get': z.strictObject({ id: segment }),
	'members.create': z.strictObject({
		body: z.strictObject({
			email: z.string().min(1),
			username: z.string().min(1).describe('Can be the email.'),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			address1: z.string().optional(),
			address2: z.string().optional(),
			city: z.string().optional(),
			state: z.string().optional(),
			zip: z.string().optional(),
			country: z.string().optional().describe('Two-letter country code.'),
		}),
		custom: custom.optional(),
	}),
	'members.createAndNotify': z.strictObject({
		body: z.strictObject({
			email: z.string().min(1),
			username: z.string().min(1).describe('Can be the email.'),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			address1: z.string().optional(),
			address2: z.string().optional(),
			city: z.string().optional(),
			state: z.string().optional(),
			zip: z.string().optional(),
			country: z.string().optional().describe('Two-letter country code.'),
			password: z
				.string()
				.min(1)
				.optional()
				.describe('Leave out and WordPress makes a random one.'),
			send_password_email: z
				.boolean()
				.optional()
				.describe('true emails a link to set a password.'),
			transaction: z
				.strictObject({
					membership: z.number().int(),
					status: z
						.enum(['pending', 'complete', 'failed', 'refunded'])
						.optional()
						.describe('Only complete gives access.'),
					amount: z.number().min(0).optional().describe('Before tax.'),
					total: z
						.number()
						.min(0)
						.optional()
						.describe(
							'With tax. MemberPress stores what you send and does not work it out from amount: a new one without it has a total of 0.',
						),
					tax_amount: z.number().min(0).optional(),
					tax_rate: z.number().min(0).optional(),
					tax_desc: z.string().optional(),
					gateway: z
						.string()
						.optional()
						.describe(
							'manual, free or the ID of a payment method in MemberPress.',
						),
					trans_num: z.string().optional(),
					coupon: z.number().int().optional(),
					subscription: z
						.number()
						.int()
						.optional()
						.describe('Subscription ID.'),
					created_at: z
						.string()
						.regex(/^\d{4}-\d\d-\d\d( \d\d:\d\d:\d\d)?$/)
						.optional(),
					expires_at: z
						.string()
						.regex(/^\d{4}-\d\d-\d\d( \d\d:\d\d:\d\d)?$/)
						.optional()
						.describe(
							'Access lasts until the end of this day. 0000-00-00 00:00:00 never ends, and that is the default for a new one.',
						),
				})
				.optional()
				.describe('Gives access to a membership.'),
			send_welcome_email: z
				.boolean()
				.optional()
				.describe('true emails the welcome for that membership.'),
		}),
		custom: custom.optional(),
	}),
	'members.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			address1: z.string().optional(),
			address2: z.string().optional(),
			city: z.string().optional(),
			state: z.string().optional(),
			zip: z.string().optional(),
			country: z.string().optional().describe('Two-letter country code.'),
		}),
		custom: custom.optional(),
	}),
	'members.updateEmail': z.strictObject({
		id: segment,
		body: z.strictObject({ email: z.string().min(1) }),
	}),
	'members.remove': z.strictObject({ id: segment }),
	'memberships.list': z.strictObject({
		page: lists.page,
		per_page: lists.per_page,
		search: lists.search,
		order_dir: lists.order_dir,
		order: z
			.enum(['ID', 'post_title', 'post_date', 'post_modified'])
			.optional()
			.describe('What to sort by.'),
		group: z.number().int().optional().describe('Group ID.'),
	}),
	'memberships.get': z.strictObject({ id: segment }),
	'memberships.create': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			signup_button_text: z.string().optional(),
			pricing_title: z.string().optional(),
			pricing_heading_txt: z.string().optional(),
			pricing_footer_txt: z.string().optional(),
			pricing_button_txt: z.string().optional(),
			pricing_benefits: z
				.array(z.string())
				.optional()
				.describe('Replaces the list of benefits.'),
			thank_you_message: z
				.string()
				.optional()
				.describe(
					'Plain text on one line. The add-on strips HTML and line breaks.',
				),
			price: z.number().min(0).optional(),
			period: z
				.number()
				.int()
				.min(1)
				.max(12)
				.optional()
				.describe('Number of period_type units in a billing cycle, up to 12.'),
			period_type: z
				.enum(['lifetime', 'weeks', 'months', 'years'])
				.optional()
				.describe('lifetime means one payment.'),
			limit_cycles: z.boolean().optional(),
			limit_cycles_num: z.number().int().optional(),
			limit_cycles_action: z.enum(['expire', 'lifetime']).optional(),
			trial: z.boolean().optional(),
			trial_days: z.number().int().optional(),
			trial_amount: z.number().min(0).optional(),
			group: z.number().int().optional().describe('Group ID.'),
			group_order: z.number().int().optional(),
			is_highlighted: z.boolean().optional(),
			expire_type: z
				.enum(['none', 'delay', 'fixed'])
				.optional()
				.describe('For one payment: never, after a time, or on a date.'),
			expire_after: z.number().int().optional(),
			expire_unit: z.enum(['days', 'weeks', 'months', 'years']).optional(),
			expire_fixed: z
				.string()
				.regex(/^\d{4}-\d\d-\d\d( \d\d:\d\d:\d\d)?$/)
				.optional(),
			tax_exempt: z.boolean().optional(),
			allow_renewal: z.boolean().optional(),
			simultaneous_subscriptions: z.boolean().optional(),
			pricing_display: z.enum(['auto', 'custom', 'none']).optional(),
			register_price_action: z.enum(['default', 'custom', 'hidden']).optional(),
			register_price: z.string().optional(),
			thank_you_page_enabled: z.boolean().optional(),
			thank_you_page_type: z.enum(['message', 'page']).optional(),
			thank_you_page_id: z.number().int().optional(),
			custom_login_urls_enabled: z.boolean().optional(),
			custom_login_urls_default: z.string().optional(),
			access_url: z.string().optional(),
			use_custom_template: z.boolean().optional(),
			custom_template: z.string().optional(),
			customize_payment_methods: z.boolean().optional(),
			custom_payment_methods: z.array(z.string()).optional(),
		}),
	}),
	'memberships.updateText': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				title: z.string().min(1).optional(),
				signup_button_text: z.string().optional(),
				pricing_title: z.string().optional(),
				pricing_heading_txt: z.string().optional(),
				pricing_footer_txt: z.string().optional(),
				pricing_button_txt: z.string().optional(),
				pricing_benefits: z
					.array(z.string())
					.optional()
					.describe('Replaces the list of benefits.'),
				thank_you_message: z
					.string()
					.optional()
					.describe(
						'Plain text on one line. The add-on strips HTML and line breaks.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'memberships.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				price: z.number().min(0).optional(),
				period: z
					.number()
					.int()
					.min(1)
					.max(12)
					.optional()
					.describe(
						'Number of period_type units in a billing cycle, up to 12.',
					),
				period_type: z
					.enum(['lifetime', 'weeks', 'months', 'years'])
					.optional()
					.describe('lifetime means one payment.'),
				limit_cycles: z.boolean().optional(),
				limit_cycles_num: z.number().int().optional(),
				limit_cycles_action: z.enum(['expire', 'lifetime']).optional(),
				trial: z.boolean().optional(),
				trial_days: z.number().int().optional(),
				trial_amount: z.number().min(0).optional(),
				group: z.number().int().optional().describe('Group ID.'),
				group_order: z.number().int().optional(),
				is_highlighted: z.boolean().optional(),
				expire_type: z
					.enum(['none', 'delay', 'fixed'])
					.optional()
					.describe('For one payment: never, after a time, or on a date.'),
				expire_after: z.number().int().optional(),
				expire_unit: z.enum(['days', 'weeks', 'months', 'years']).optional(),
				expire_fixed: z
					.string()
					.regex(/^\d{4}-\d\d-\d\d( \d\d:\d\d:\d\d)?$/)
					.optional(),
				tax_exempt: z.boolean().optional(),
				allow_renewal: z.boolean().optional(),
				simultaneous_subscriptions: z.boolean().optional(),
				pricing_display: z.enum(['auto', 'custom', 'none']).optional(),
				register_price_action: z
					.enum(['default', 'custom', 'hidden'])
					.optional(),
				register_price: z.string().optional(),
				thank_you_page_enabled: z.boolean().optional(),
				thank_you_page_type: z.enum(['message', 'page']).optional(),
				thank_you_page_id: z.number().int().optional(),
				custom_login_urls_enabled: z.boolean().optional(),
				custom_login_urls_default: z.string().optional(),
				access_url: z.string().optional(),
				use_custom_template: z.boolean().optional(),
				custom_template: z.string().optional(),
				customize_payment_methods: z.boolean().optional(),
				custom_payment_methods: z.array(z.string()).optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'memberships.remove': z.strictObject({ id: segment }),
	'transactions.list': z.strictObject({
		page: lists.page,
		per_page: lists.per_page,
		search: lists.search,
		order_dir: lists.order_dir,
		order: z
			.enum([
				'id',
				'trans_num',
				'amount',
				'total',
				'status',
				'created_at',
				'expires_at',
			])
			.optional()
			.describe('What to sort by.'),
		member: z.number().int().optional().describe('Member ID.'),
		membership: z.number().int().optional().describe('Membership ID.'),
		coupon: z.number().int().optional().describe('Coupon ID.'),
		gateway: z.string().optional(),
		subscription: z.number().int().optional().describe('Subscription ID.'),
		status: z
			.enum(['pending', 'complete', 'failed', 'refunded', 'confirmed'])
			.optional(),
	}),
	'transactions.get': z.strictObject({ id: segment }),
	'transactions.create': z.strictObject({
		body: z.strictObject({
			member: z.number().int(),
			membership: z.number().int(),
			status: z
				.enum(['pending', 'complete', 'failed', 'refunded'])
				.optional()
				.describe('Only complete gives access.'),
			amount: z.number().min(0).optional().describe('Before tax.'),
			total: z
				.number()
				.min(0)
				.optional()
				.describe(
					'With tax. MemberPress stores what you send and does not work it out from amount: a new one without it has a total of 0.',
				),
			tax_amount: z.number().min(0).optional(),
			tax_rate: z.number().min(0).optional(),
			tax_desc: z.string().optional(),
			gateway: z
				.string()
				.optional()
				.describe('manual, free or the ID of a payment method in MemberPress.'),
			trans_num: z.string().optional(),
			coupon: z.number().int().optional(),
			subscription: z.number().int().optional().describe('Subscription ID.'),
			created_at: z
				.string()
				.regex(/^\d{4}-\d\d-\d\d( \d\d:\d\d:\d\d)?$/)
				.optional(),
			expires_at: z
				.string()
				.regex(/^\d{4}-\d\d-\d\d( \d\d:\d\d:\d\d)?$/)
				.optional()
				.describe(
					'Access lasts until the end of this day. 0000-00-00 00:00:00 never ends, and that is the default for a new one.',
				),
			send_welcome_email: z.boolean().optional(),
			send_receipt_email: z.boolean().optional(),
		}),
	}),
	'transactions.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				member: z.number().int().optional(),
				membership: z.number().int().optional(),
				status: z
					.enum(['pending', 'complete', 'failed', 'refunded'])
					.optional()
					.describe('Only complete gives access.'),
				amount: z.number().min(0).optional().describe('Before tax.'),
				total: z
					.number()
					.min(0)
					.optional()
					.describe(
						'With tax. MemberPress stores what you send and does not work it out from amount: a new one without it has a total of 0.',
					),
				tax_amount: z.number().min(0).optional(),
				tax_rate: z.number().min(0).optional(),
				tax_desc: z.string().optional(),
				gateway: z
					.string()
					.optional()
					.describe(
						'manual, free or the ID of a payment method in MemberPress.',
					),
				trans_num: z.string().optional(),
				coupon: z.number().int().optional(),
				subscription: z.number().int().optional().describe('Subscription ID.'),
				created_at: z
					.string()
					.regex(/^\d{4}-\d\d-\d\d( \d\d:\d\d:\d\d)?$/)
					.optional(),
				expires_at: z
					.string()
					.regex(/^\d{4}-\d\d-\d\d( \d\d:\d\d:\d\d)?$/)
					.optional()
					.describe(
						'Access lasts until the end of this day. 0000-00-00 00:00:00 never ends, and that is the default for a new one.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'transactions.refund': z.strictObject({ id: segment }),
	'transactions.refundAndCancel': z.strictObject({ id: segment }),
	'transactions.remove': z.strictObject({ id: segment }),
	'subscriptions.list': z.strictObject({
		page: lists.page,
		per_page: lists.per_page,
		search: lists.search,
		order_dir: lists.order_dir,
		order: z
			.enum(['id', 'status', 'created_at'])
			.optional()
			.describe('What to sort by.'),
		member: z.number().int().optional().describe('Member ID.'),
		membership: z.number().int().optional().describe('Membership ID.'),
		coupon: z.number().int().optional().describe('Coupon ID.'),
		gateway: z.string().optional(),
		status: z.enum(['pending', 'active', 'cancelled', 'suspended']).optional(),
	}),
	'subscriptions.get': z.strictObject({ id: segment }),
	'subscriptions.create': z.strictObject({
		body: z.strictObject({
			member: z.number().int(),
			membership: z.number().int(),
			status: z
				.enum(['pending', 'active', 'cancelled', 'suspended'])
				.optional(),
			gateway: z
				.string()
				.optional()
				.describe('manual, free or the ID of a payment method in MemberPress.'),
			subscr_id: z
				.string()
				.optional()
				.describe(
					'The number your payment provider uses. Renewals are matched by it.',
				),
			coupon: z.number().int().optional(),
			price: z.number().min(0).optional(),
			total: z.number().min(0).optional(),
			tax_amount: z.number().min(0).optional(),
			tax_rate: z.number().min(0).optional(),
			tax_desc: z.string().optional(),
			period: z
				.number()
				.int()
				.min(1)
				.max(12)
				.optional()
				.describe('Number of period_type units in a billing cycle, up to 12.'),
			period_type: z
				.enum(['lifetime', 'weeks', 'months', 'years'])
				.optional()
				.describe('lifetime means one payment.'),
			limit_cycles: z.boolean().optional(),
			limit_cycles_num: z.number().int().optional(),
			limit_cycles_action: z.enum(['expire', 'lifetime']).optional(),
			trial: z.boolean().optional(),
			trial_days: z.number().int().optional(),
			trial_amount: z.number().min(0).optional(),
			created_at: z
				.string()
				.regex(/^\d{4}-\d\d-\d\d( \d\d:\d\d:\d\d)?$/)
				.optional(),
			cc_last4: z
				.string()
				.regex(/^\d{4}$/)
				.optional(),
			cc_exp_month: z
				.string()
				.regex(/^(0[1-9]|1[0-2])$/)
				.optional(),
			cc_exp_year: z
				.string()
				.regex(/^\d{4}$/)
				.optional(),
		}),
	}),
	'subscriptions.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				member: z.number().int().optional(),
				membership: z.number().int().optional(),
				status: z
					.enum(['pending', 'active', 'cancelled', 'suspended'])
					.optional(),
				gateway: z
					.string()
					.optional()
					.describe(
						'manual, free or the ID of a payment method in MemberPress.',
					),
				subscr_id: z
					.string()
					.optional()
					.describe(
						'The number your payment provider uses. Renewals are matched by it.',
					),
				coupon: z.number().int().optional(),
				price: z.number().min(0).optional(),
				total: z.number().min(0).optional(),
				tax_amount: z.number().min(0).optional(),
				tax_rate: z.number().min(0).optional(),
				tax_desc: z.string().optional(),
				period: z
					.number()
					.int()
					.min(1)
					.max(12)
					.optional()
					.describe(
						'Number of period_type units in a billing cycle, up to 12.',
					),
				period_type: z
					.enum(['lifetime', 'weeks', 'months', 'years'])
					.optional()
					.describe('lifetime means one payment.'),
				limit_cycles: z.boolean().optional(),
				limit_cycles_num: z.number().int().optional(),
				limit_cycles_action: z.enum(['expire', 'lifetime']).optional(),
				trial: z.boolean().optional(),
				trial_days: z.number().int().optional(),
				trial_amount: z.number().min(0).optional(),
				created_at: z
					.string()
					.regex(/^\d{4}-\d\d-\d\d( \d\d:\d\d:\d\d)?$/)
					.optional(),
				cc_last4: z
					.string()
					.regex(/^\d{4}$/)
					.optional(),
				cc_exp_month: z
					.string()
					.regex(/^(0[1-9]|1[0-2])$/)
					.optional(),
				cc_exp_year: z
					.string()
					.regex(/^\d{4}$/)
					.optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'subscriptions.cancel': z.strictObject({ id: segment }),
	'subscriptions.expire': z.strictObject({ id: segment }),
	'subscriptions.remove': z.strictObject({ id: segment }),
	'groups.list': z.strictObject({
		page: lists.page,
		per_page: lists.per_page,
		search: lists.search,
		order_dir: lists.order_dir,
		order: z
			.enum(['ID', 'post_title', 'post_date', 'post_modified'])
			.optional()
			.describe('What to sort by.'),
	}),
	'groups.get': z.strictObject({ id: segment }),
	'groups.create': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			content: z.string().optional().describe('HTML above the price table.'),
			page_button_class: z.string().optional(),
			page_button_highlighted_class: z.string().optional(),
			page_button_disabled_class: z.string().optional(),
		}),
	}),
	'groups.updateText': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				title: z.string().min(1).optional(),
				content: z.string().optional().describe('HTML above the price table.'),
				page_button_class: z.string().optional(),
				page_button_highlighted_class: z.string().optional(),
				page_button_disabled_class: z.string().optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'groups.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				pricing_page_disabled: z.boolean().optional(),
				is_upgrade_path: z
					.boolean()
					.optional()
					.describe(
						'true lets members switch between its memberships, with proration. It also stops them holding two of its memberships at once, and turning it off does not undo that.',
					),
				group_theme: z.string().optional(),
				alternate_group_url: z.string().optional(),
				use_custom_template: z.boolean().optional(),
				custom_template: z.string().optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'groups.remove': z.strictObject({ id: segment }),
	'rules.list': z.strictObject({
		page: lists.page,
		per_page: lists.per_page,
		search: lists.search,
		order_dir: lists.order_dir,
		order: z
			.enum(['ID', 'post_title', 'post_date', 'post_modified'])
			.optional()
			.describe('What to sort by.'),
	}),
	'rules.get': z.strictObject({ id: segment }),
	'rules.create': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			rule_type: z
				.string()
				.min(1)
				.describe(
					'all, category, tag, custom, partial, or a type with its post type, such as single_page, all_post or parent_page.',
				),
			rule_content: z
				.string()
				.optional()
				.describe(
					'What the type points at, such as a post ID or a category slug.',
				),
			is_rule_content_regex: z
				.boolean()
				.optional()
				.describe('For the custom type.'),
			authorized_memberships: z
				.array(z.number().int())
				.optional()
				.describe('Membership IDs.'),
			authorized_members: z.array(z.string()).optional().describe('Usernames.'),
			authorized_roles: z
				.array(z.string())
				.optional()
				.describe('WordPress role slugs.'),
			authorized_capabilities: z
				.array(z.string())
				.optional()
				.describe('WordPress capability slugs.'),
			drip_enabled: z
				.boolean()
				.optional()
				.describe('Release the content later.'),
			drip_amount: z.number().int().optional(),
			drip_unit: z.enum(['days', 'weeks', 'months', 'years']).optional(),
			drip_after: z.enum(['registers', 'fixed', 'rule-products']).optional(),
			drip_after_fixed: z.string().optional(),
			expires_enabled: z
				.boolean()
				.optional()
				.describe('Close the content after a time.'),
			expires_amount: z.number().int().optional(),
			expires_unit: z.enum(['days', 'weeks', 'months', 'years']).optional(),
			expires_after: z.enum(['registers', 'fixed', 'rule-products']).optional(),
			expires_after_fixed: z.string().optional(),
			unauth_excerpt_type: z
				.enum(['default', 'hide', 'more', 'excerpt', 'custom'])
				.optional(),
			unauth_excerpt_size: z.number().int().optional(),
			unauth_message_type: z.enum(['default', 'hide', 'custom']).optional(),
			unauth_message: z
				.string()
				.optional()
				.describe(
					'Plain text on one line. The add-on strips HTML and line breaks.',
				),
			unauth_login: z.enum(['default', 'show', 'hide']).optional(),
		}),
	}),
	'rules.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				title: z.string().min(1).optional(),
				rule_type: z
					.string()
					.optional()
					.describe(
						'all, category, tag, custom, partial, or a type with its post type, such as single_page, all_post or parent_page.',
					),
				rule_content: z
					.string()
					.optional()
					.describe(
						'What the type points at, such as a post ID or a category slug.',
					),
				is_rule_content_regex: z
					.boolean()
					.optional()
					.describe('For the custom type.'),
				authorized_memberships: z
					.array(z.number().int())
					.optional()
					.describe('Membership IDs.'),
				authorized_members: z
					.array(z.string())
					.optional()
					.describe('Usernames.'),
				authorized_roles: z
					.array(z.string())
					.optional()
					.describe('WordPress role slugs.'),
				authorized_capabilities: z
					.array(z.string())
					.optional()
					.describe('WordPress capability slugs.'),
				drip_enabled: z
					.boolean()
					.optional()
					.describe('Release the content later.'),
				drip_amount: z.number().int().optional(),
				drip_unit: z.enum(['days', 'weeks', 'months', 'years']).optional(),
				drip_after: z.enum(['registers', 'fixed', 'rule-products']).optional(),
				drip_after_fixed: z.string().optional(),
				expires_enabled: z
					.boolean()
					.optional()
					.describe('Close the content after a time.'),
				expires_amount: z.number().int().optional(),
				expires_unit: z.enum(['days', 'weeks', 'months', 'years']).optional(),
				expires_after: z
					.enum(['registers', 'fixed', 'rule-products'])
					.optional(),
				expires_after_fixed: z.string().optional(),
				unauth_excerpt_type: z
					.enum(['default', 'hide', 'more', 'excerpt', 'custom'])
					.optional(),
				unauth_excerpt_size: z.number().int().optional(),
				unauth_message_type: z.enum(['default', 'hide', 'custom']).optional(),
				unauth_message: z
					.string()
					.optional()
					.describe(
						'Plain text on one line. The add-on strips HTML and line breaks.',
					),
				unauth_login: z.enum(['default', 'show', 'hide']).optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'rules.remove': z.strictObject({ id: segment }),
	'coupons.list': z.strictObject({
		page: lists.page,
		per_page: lists.per_page,
		search: lists.search,
		order_dir: lists.order_dir,
		order: z
			.enum(['ID', 'post_title', 'post_date', 'post_modified'])
			.optional()
			.describe('What to sort by.'),
		code: z.string().optional(),
	}),
	'coupons.get': z.strictObject({ id: segment }),
	'coupons.create': z.strictObject({
		body: z.strictObject({
			coupon_code: z
				.string()
				.regex(/^[A-Za-z0-9_-]+$/)
				.optional()
				.describe('Letters, numbers and hyphens. Leave out for a random one.'),
			description: z.string().optional(),
			discount_type: z.enum(['percent', 'dollar']),
			discount_amount: z.number().min(0),
			valid_memberships: z
				.array(z.number().int())
				.min(1)
				.describe('Membership IDs it works for.'),
			usage_amount: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How often it can be used. 0 means no limit.'),
			should_start: z.boolean().optional(),
			starts_on: z
				.number()
				.int()
				.optional()
				.describe('Unix seconds. Needs should_start.'),
			should_expire: z.boolean().optional(),
			expires_on: z
				.number()
				.int()
				.optional()
				.describe('Unix seconds. Needs should_expire.'),
			use_on_upgrades: z.boolean().optional(),
			discount_mode: z
				.enum(['standard', 'trial-override', 'first-payment'])
				.optional()
				.describe('Every payment, a trial, or only the first payment.'),
			first_payment_discount_type: z.enum(['percent', 'dollar']).optional(),
			first_payment_discount_amount: z.number().min(0).optional(),
			trial_days: z.number().int().optional(),
			trial_amount: z.number().min(0).optional(),
		}),
	}),
	'coupons.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				coupon_code: z
					.string()
					.regex(/^[A-Za-z0-9_-]+$/)
					.optional()
					.describe(
						'Letters, numbers and hyphens. Leave out for a random one.',
					),
				description: z.string().optional(),
				discount_type: z.enum(['percent', 'dollar']).optional(),
				discount_amount: z.number().min(0).optional(),
				valid_memberships: z
					.array(z.number().int())
					.optional()
					.describe('Membership IDs it works for.'),
				usage_amount: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe('How often it can be used. 0 means no limit.'),
				should_start: z.boolean().optional(),
				starts_on: z
					.number()
					.int()
					.optional()
					.describe('Unix seconds. Needs should_start.'),
				should_expire: z.boolean().optional(),
				expires_on: z
					.number()
					.int()
					.optional()
					.describe('Unix seconds. Needs should_expire.'),
				use_on_upgrades: z.boolean().optional(),
				discount_mode: z
					.enum(['standard', 'trial-override', 'first-payment'])
					.optional()
					.describe('Every payment, a trial, or only the first payment.'),
				first_payment_discount_type: z.enum(['percent', 'dollar']).optional(),
				first_payment_discount_amount: z.number().min(0).optional(),
				trial_days: z.number().int().optional(),
				trial_amount: z.number().min(0).optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'coupons.remove': z.strictObject({ id: segment }),
	'reminders.list': z.strictObject({
		page: lists.page,
		per_page: lists.per_page,
		search: lists.search,
		order_dir: lists.order_dir,
		order: z
			.enum(['ID', 'post_title', 'post_date', 'post_modified'])
			.optional()
			.describe('What to sort by.'),
	}),
	'reminders.get': z.strictObject({ id: segment }),
	'reminders.create': z.strictObject({
		body: z.strictObject({
			trigger_length: z.number().int().min(1),
			trigger_interval: z.enum(['hours', 'days', 'weeks', 'months', 'years']),
			trigger_timing: z.enum(['before', 'after']),
			trigger_event: z.enum([
				'sub-expires',
				'cc-expires',
				'member-signup',
				'signup-abandoned',
				'sub-renews',
				'sub-trial-ends',
			]),
		}),
	}),
	'reminders.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				trigger_length: z.number().int().min(1).optional(),
				trigger_interval: z
					.enum(['hours', 'days', 'weeks', 'months', 'years'])
					.optional(),
				trigger_timing: z.enum(['before', 'after']).optional(),
				trigger_event: z
					.enum([
						'sub-expires',
						'cc-expires',
						'member-signup',
						'signup-abandoned',
						'sub-renews',
						'sub-trial-ends',
					])
					.optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'reminders.remove': z.strictObject({ id: segment }),
	'events.list': z.strictObject({
		page: lists.page,
		per_page: lists.per_page,
		search: lists.search,
		order_dir: lists.order_dir,
		order: z
			.enum(['id', 'event', 'created_at', 'evt_id_type'])
			.optional()
			.describe('What to sort by.'),
	}),
	'events.get': z.strictObject({ id: segment }),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			url: z.string().url(),
			event: z
				.enum([
					'all',
					'member-added',
					'member-signup-completed',
					'member-account-updated',
					'member-deleted',
					'login',
					'subscription-created',
					'subscription-paused',
					'subscription-resumed',
					'subscription-stopped',
					'subscription-upgraded-to-one-time',
					'subscription-upgraded-to-recurring',
					'subscription-downgraded-to-one-time',
					'subscription-downgraded-to-recurring',
					'subscription-expired',
					'transaction-completed',
					'transaction-refunded',
					'transaction-failed',
					'transaction-expired',
					'offline-payment-pending',
					'offline-payment-complete',
					'offline-payment-refunded',
					'recurring-transaction-completed',
					'renewal-transaction-completed',
					'recurring-transaction-failed',
					'recurring-transaction-expired',
					'non-recurring-transaction-completed',
					'non-recurring-transaction-expired',
					'after-member-signup-reminder',
					'after-signup-abandoned-reminder',
					'before-sub-expires-reminder',
					'after-sub-expires-reminder',
					'before-sub-renews-reminder',
					'after-cc-expires-reminder',
					'before-cc-expires-reminder',
					'before-sub-trial-ends',
					'sub-account-added',
					'sub-account-removed',
					'mpca-course-started',
					'mpca-course-completed',
					'mpca-lesson-started',
					'mpca-lesson-completed',
					'mpca-quiz-attempt-completed',
				])
				.describe('all sends every event.'),
		}),
	}),
	'webhooks.remove': z.strictObject({ id: segment }),
};
export const memberpressEndpointOutputSchemas = {
	'members.list': page(member),
	'members.get': member,
	'members.create': member,
	'members.createAndNotify': member,
	'members.update': member,
	'members.updateEmail': member,
	'members.remove': z.boolean(),
	'memberships.list': page(membership),
	'memberships.get': membership,
	'memberships.create': membership,
	'memberships.updateText': membership,
	'memberships.update': membership,
	'memberships.remove': z.boolean(),
	'transactions.list': page(transaction),
	'transactions.get': transaction,
	'transactions.create': transaction,
	'transactions.update': transaction,
	'transactions.refund': receipt(transaction),
	'transactions.refundAndCancel': receipt(transaction),
	'transactions.remove': z.boolean(),
	'subscriptions.list': page(subscription),
	'subscriptions.get': subscription,
	'subscriptions.create': subscription,
	'subscriptions.update': subscription,
	'subscriptions.cancel': receipt(subscription),
	'subscriptions.expire': receipt(subscription),
	'subscriptions.remove': z.boolean(),
	'groups.list': page(group),
	'groups.get': group,
	'groups.create': group,
	'groups.updateText': group,
	'groups.update': group,
	'groups.remove': z.boolean(),
	'rules.list': page(rule),
	'rules.get': rule,
	'rules.create': rule,
	'rules.update': rule,
	'rules.remove': z.boolean(),
	'coupons.list': page(coupon),
	'coupons.get': coupon,
	'coupons.create': coupon,
	'coupons.update': coupon,
	'coupons.remove': z.boolean(),
	'reminders.list': page(reminder),
	'reminders.get': reminder,
	'reminders.create': reminder,
	'reminders.update': reminder,
	'reminders.remove': z.boolean(),
	'events.list': page(event),
	'events.get': event,
	'webhooks.create': z.looseObject({
		success: z.boolean().nullish(),
		data: z.looseObject({ id: identifier }),
	}),
	'webhooks.remove': z.looseObject({ success: z.boolean().nullish() }),
};
