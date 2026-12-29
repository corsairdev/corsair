import { z } from 'zod';

// Values Plug&Pay's reference shows without a shape, or whose shape the customer decides.
// Nothing stricter than unknown would be true for them.
const open = z.unknown();
const identifier = z.union([z.string().min(1), z.number().int()]);
// One path segment: refuse only what could change the route.
const segment = z
	.union([z.string().min(1), z.number().int()])
	.refine(
		(v) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(v)),
		'Use a single ID',
	);
const value = z.union([z.string(), z.number()]);
// Plug&Pay can send amounts as numbers or as text.
const numeric = z.union([z.number(), z.string()]);
const text = z.union([z.string(), z.number(), z.boolean()]);

const Stock = z.looseObject({
	is_enabled: z.boolean().nullish(),
	value: numeric.nullish(),
});
const Product_type = z.string();
const Affiliate_price = z.looseObject({
	id: value.nullish(),
	profile_id: value.nullish(),
	product_id: value.nullish(),
	type: z.string().nullish(),
	value: z.string().nullish(),
	recurring: numeric.nullish(),
	payment_count_limit: numeric.nullish(),
	is_hidden: numeric.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const CheckoutSummary = z.looseObject({
	id: value.nullish(),
	allows_business_payments: z.boolean().nullish(),
	created_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
	has_redirects_to_page: z.boolean().nullish(),
	is_active: z.boolean().nullish(),
	is_blueprint: z.boolean().nullish(),
	is_expired: z.boolean().nullish(),
	is_pwyw: z.boolean().nullish(),
	name: z.string().nullish(),
	pixel: z.string().nullish(),
	preview_url: z.string().nullish(),
	pricing_strategy: z.record(z.string(), open).nullish(),
	pwyw: z.record(z.string(), open).nullish(),
	redirects_to_other_page: z.boolean().nullish(),
	return_url: z.string().nullish(),
	shop: z.record(z.string(), open).nullish(),
	slug: z.string().nullish(),
	split_test_id: value.nullish(),
	timed_content: z.record(z.string(), open).nullish(),
	updated_at: z.string().nullish(),
	url: z.string().nullish(),
	usps: z.record(z.string(), open).nullish(),
	value_stack: z.record(z.string(), open).nullish(),
	video: z.record(z.string(), open).nullish(),
	warranty: z.record(z.string(), open).nullish(),
	webhooks: z.string().nullish(),
});
const Custom_field_type = z.string();
const Custom_fieldSummary = z.looseObject({
	id: value.nullish(),
	created_at: z.string().nullish(),
	has_stock: z.boolean().nullish(),
	is_required: z.boolean().nullish(),
	label: z.string().nullish(),
	product_id: value.nullish(),
	public_label: z.string().nullish(),
	show_stock_on_checkout: z.boolean().nullish(),
	type: Custom_field_type.nullish(),
	updated_at: z.string().nullish(),
});
const Upload = z.looseObject({
	id: value.nullish(),
	filetype: z.string().nullish(),
	height: numeric.nullish(),
	meta: z.record(z.string(), open).nullish(),
	name: z.string().nullish(),
	size: numeric.nullish(),
	type: z.string().nullish(),
	url: z.string().nullish(),
	width: numeric.nullish(),
});
const Order_bump = z.looseObject({
	id: value.nullish(),
	border_color: z.string().nullish(),
	checkout_id: value.nullish(),
	checkout_name: z.string().nullish(),
	description: z.string().nullish(),
	image: z.record(z.string(), open).nullish(),
	is_popup_reminder: z.boolean().nullish(),
	is_valid: z.boolean().nullish(),
	position: numeric.nullish(),
	product_id: value.nullish(),
	product_is_physical: z.boolean().nullish(),
	product_title: z.string().nullish(),
	title: z.string().nullish(),
});
const Product_pricingSummary = z.looseObject({
	is_tax_included: z.boolean().nullish(),
});
const Product_group = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	description: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const Product_statistics = z.looseObject({
	active_subscriptions: numeric.nullish(),
	total_orders: numeric.nullish(),
	total_quantity: numeric.nullish(),
	total_revenue: z.string().nullish(),
});
const Upsell_base = z.looseObject({
	id: value.nullish(),
	border_color: z.string().nullish(),
	conversion: numeric.nullish(),
	description: z.string().nullish(),
	has_redirects_to_page: z.boolean().nullish(),
	image_id: value.nullish(),
	javascript: z.string().nullish(),
	orders: numeric.nullish(),
	pages_page_id: value.nullish(),
	preview_url: z.string().nullish(),
	primary_color: z.string().nullish(),
	redirects_to_other_page: z.boolean().nullish(),
	secondary_color: z.string().nullish(),
	slug: z.string().nullish(),
	title: z.string().nullish(),
	type: z.string().nullish(),
	url: z.string().nullish(),
	views: numeric.nullish(),
});
const Product = z.looseObject({
	id: value.nullish(),
	created_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
	description: z.string().nullish(),
	group: z.string().nullish(),
	is_physical: z.boolean().nullish(),
	ledger: numeric.nullish(),
	public_title: z.string().nullish(),
	sku: z.string().nullish(),
	slug: z.string().nullish(),
	stock: Stock.nullish(),
	title: z.string().nullish(),
	type: Product_type.nullish(),
	updated_at: z.string().nullish(),
	affiliate_prices: z.array(Affiliate_price).nullish(),
	checkouts: z.array(CheckoutSummary).nullish(),
	custom_fields: z.array(Custom_fieldSummary).nullish(),
	images: z.array(Upload).nullish(),
	order_bumps: z.array(Order_bump).nullish(),
	pricing: Product_pricingSummary.nullish(),
	product_group: Product_group.nullish(),
	statistics: Product_statistics.nullish(),
	upsells: z.array(Upsell_base).nullish(),
	upsell_pages: z
		.array(
			z.looseObject({
				id: value.nullish(),
				name: z.string().nullish(),
				uuid: z.string().nullish(),
			}),
		)
		.nullish(),
});
const Meta = z.looseObject({
	current_page: numeric.nullish(),
	from: numeric.nullish(),
	last_page: numeric.nullish(),
	links: z.array(z.record(z.string(), open)).nullish(),
	path: z.string().nullish(),
	per_page: numeric.nullish(),
	to: numeric.nullish(),
	total: numeric.nullish(),
});
const Links = z.looseObject({
	first: z.string().nullish(),
	last: z.string().nullish(),
	prev: z.string().nullish(),
	next: z.string().nullish(),
});
const Currency = z.string();
const Amount = z.looseObject({
	amount: z.string().nullish(),
	amount_with_tax: z.string().nullish(),
});
const Interval = z.string();
const Price = z.looseObject({
	id: value.nullish(),
	checkout_id: value.nullish(),
	currency: Currency.nullish(),
	first: Amount.nullish(),
	interval: Interval.nullish(),
	is_suggested: z.boolean().nullish(),
	nr_of_cycles: numeric.nullish(),
	original: Amount.nullish(),
	regular: Amount.nullish(),
	tiers: z
		.array(
			z.looseObject({
				amount: z.string().nullish(),
				amount_with_tax: z.string().nullish(),
				quantity: numeric.nullish(),
			}),
		)
		.nullish(),
});
const Invoice_status = z.string();
const Mode = z.string();
const Order_source = z.string();
const Address = z.looseObject({
	city: z.string().nullish(),
	country: z.string().nullish(),
	street: z.string().nullish(),
	housenumber: z.string().nullish(),
	zipcode: z.string().nullish(),
});
const Tax_exempt = z.string();
const Contact = z.looseObject({
	company: z.string().nullish(),
	email: z.string().nullish(),
	firstname: z.string().nullish(),
	lastname: z.string().nullish(),
	tax_exempt: Tax_exempt.nullish(),
	telephone: z.string().nullish(),
	vat_id_number: z.string().nullish(),
});
const Order_billing = z.looseObject({
	address: Address.nullish(),
	contact: Contact.nullish(),
	external_reference: z.string().nullish(),
});
const Tax_rate = z.looseObject({
	id: value.nullish(),
	country: z.string().nullish(),
	percentage: z.string().nullish(),
});
const Tax = z.looseObject({
	amount: z.string().nullish(),
	rate: Tax_rate.nullish(),
});
const Collection_costs = z.looseObject({
	id: value.nullish(),
	amount: z.string().nullish(),
	amount_with_tax: z.string().nullish(),
	tax: Tax.nullish(),
	type: z.string().nullish(),
});
const Comment = z.looseObject({
	id: value.nullish(),
	value: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const Commission = z.looseObject({
	id: value.nullish(),
	affiliate: z
		.looseObject({
			id: value.nullish(),
			email: z.string().nullish(),
			key: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	amount: z.string().nullish(),
	created_at: z.string().nullish(),
	mode: z.string().nullish(),
	product_id: value.nullish(),
	risk_score: numeric.nullish(),
	status: numeric.nullish(),
});
const Event = z.looseObject({
	id: value.nullish(),
	created_at: z.string().nullish(),
	data: z.record(z.string(), open).nullish(),
	label: z.string().nullish(),
	type: z.string().nullish(),
});
const Custom_field_input = z.looseObject({
	id: value.nullish(),
	created_at: z.string().nullish(),
	custom_field_id: value.nullish(),
	input: z.string().nullish(),
	label: z.string().nullish(),
	order_id: value.nullish(),
	product_id: value.nullish(),
	updated_at: z.string().nullish(),
});
const Discount_type = z.string();
const Discount = z.looseObject({
	amount: z.string().nullish(),
	amount_with_tax: z.string().nullish(),
	type: Discount_type.nullish(),
});
const Pricing_state_types = z.string();
const Pricing_state_triggers = z.string();
const PriceSummary = z.looseObject({
	id: value.nullish(),
	checkout_id: value.nullish(),
	currency: Currency.nullish(),
	interval: Interval.nullish(),
	is_suggested: z.boolean().nullish(),
	nr_of_cycles: numeric.nullish(),
});
const Pricing_state = z.looseObject({
	id: value.nullish(),
	activates_on: z.string().nullish(),
	type: Pricing_state_types.nullish(),
	trigger: Pricing_state_triggers.nullish(),
	product_type: Product_type.nullish(),
	pricing_strategy_type: z.string().nullish(),
	trial_duration: numeric.nullish(),
	trial_price: z
		.looseObject({
			amount: z.string().nullish(),
			amount_with_tax: z.string().nullish(),
		})
		.nullish(),
	interval: Interval.nullish(),
	nr_of_cycles: numeric.nullish(),
	iteration: numeric.nullish(),
	pricing: z.looseObject({ prices: z.array(PriceSummary).nullish() }).nullish(),
	user: z
		.looseObject({
			id: value.nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
});
const ProductSummary = z.looseObject({
	id: value.nullish(),
	created_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
	description: z.string().nullish(),
	group: z.string().nullish(),
	is_physical: z.boolean().nullish(),
	ledger: numeric.nullish(),
	public_title: z.string().nullish(),
	sku: z.string().nullish(),
	slug: z.string().nullish(),
	title: z.string().nullish(),
	type: Product_type.nullish(),
	updated_at: z.string().nullish(),
});
const Subscription_status = z.string();
const SubscriptionSummary = z.looseObject({
	id: value.nullish(),
	cancelled_at: z.string().nullish(),
	created_at: z.string().nullish(),
	currency: Currency.nullish(),
	deleted_at: z.string().nullish(),
	label: z.string().nullish(),
	mode: Mode.nullish(),
	reference: z.string().nullish(),
	source: Order_source.nullish(),
	status: Subscription_status.nullish(),
	type: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const Item_type = z.string();
const Item = z.looseObject({
	id: value.nullish(),
	amount: z.string().nullish(),
	amount_with_tax: z.string().nullish(),
	custom_fields: z.array(Custom_field_input).nullish(),
	discounts: z.array(Discount).nullish(),
	interval: z.string().nullish(),
	label: z.string().nullish(),
	order_id: value.nullish(),
	original: Amount.nullish(),
	period: z
		.looseObject({ start: z.string().nullish(), end: z.string().nullish() })
		.nullish(),
	pricing_state: Pricing_state.nullish(),
	product: ProductSummary.nullish(),
	product_id: value.nullish(),
	quantity: numeric.nullish(),
	subscription: SubscriptionSummary.nullish(),
	tax: Tax.nullish(),
	type: Item_type.nullish(),
});
const Payment_method = z.string();
const Payment_provider = z.string();
const Payment_options_type = z.string();
const Payment_status = z.string();
const Payment = z.looseObject({
	customer_id: value.nullish(),
	iban: z.string().nullish(),
	mandate_id: value.nullish(),
	method: Payment_method.nullish(),
	name: z.string().nullish(),
	provider: Payment_provider.nullish(),
	transaction_id: value.nullish(),
	type: Payment_options_type.nullish(),
	order_id: value.nullish(),
	is_cancelable: z.boolean().nullish(),
	paid_at: z.string().nullish(),
	status: Payment_status.nullish(),
	transaction_status: z.string().nullish(),
	url: z.string().nullish(),
});
const Related_order_showSummary = z.looseObject({
	id: value.nullish(),
	amount: z.string().nullish(),
	amount_with_tax: z.string().nullish(),
	product_id: value.nullish(),
	type: z.string().nullish(),
});
const Order_shipping = z.looseObject({
	amount: z.string().nullish(),
	amount_with_tax: z.string().nullish(),
	pricing: z
		.looseObject({
			amount: z.string().nullish(),
			amount_with_tax: z.string().nullish(),
			taxes: z.array(Tax).nullish(),
		})
		.nullish(),
	taxes: z.array(Tax).nullish(),
	address: Address.nullish(),
	contact: Contact.nullish(),
});
const Utm = z.looseObject({
	utm_source: z.string().nullish(),
	utm_medium: z.string().nullish(),
	utm_campaign: z.string().nullish(),
	utm_content: z.string().nullish(),
	utm_term: z.string().nullish(),
});
const Order = z.looseObject({
	id: value.nullish(),
	amount: z.string().nullish(),
	amount_with_tax: z.string().nullish(),
	cancelled_at: z.string().nullish(),
	created_at: z.string().nullish(),
	currency: Currency.nullish(),
	customer_id: value.nullish(),
	debtor_status: z.string().nullish(),
	debtor_step: numeric.nullish(),
	deleted_at: z.string().nullish(),
	device_type: z.string().nullish(),
	has_waived_withdrawal_rights: z.boolean().nullish(),
	invoice_date: z.string().nullish(),
	invoice_number: z.string().nullish(),
	invoice_status: Invoice_status.nullish(),
	invoice_url: z.string().nullish(),
	is_cancellable: z.boolean().nullish(),
	is_cancelled: z.boolean().nullish(),
	is_first: z.boolean().nullish(),
	is_hidden: z.boolean().nullish(),
	is_pay_what_you_want: z.boolean().nullish(),
	is_tax_included: z.boolean().nullish(),
	meta: z.record(z.string(), open).nullish(),
	mode: Mode.nullish(),
	pricing_strategy_type: z.string().nullish(),
	proration: z.string().nullish(),
	reference: z.string().nullish(),
	source: Order_source.nullish(),
	updated_at: z.string().nullish(),
	action_history: z
		.looseObject({
			failed_count: numeric.nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
	billing: Order_billing.nullish(),
	checkout: CheckoutSummary.nullish(),
	collection_costs: z.array(Collection_costs).nullish(),
	comments: z.array(Comment).nullish(),
	commissions: z.array(Commission).nullish(),
	events: z.array(Event).nullish(),
	is_collectible: z.boolean().nullish(),
	items: z.array(Item).nullish(),
	note: z.looseObject({ value: z.string().nullish() }).nullish(),
	payment: Payment.nullish(),
	related_orders: z.array(Related_order_showSummary).nullish(),
	shipping: Order_shipping.nullish(),
	tags: z.array(z.string()).nullish(),
	taxes: z.array(Tax).nullish(),
	tos_files: z
		.array(
			z.looseObject({
				id: value.nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	total_discounts: z.array(Discount).nullish(),
	utm: Utm.nullish(),
});
const Promotion_code = z.looseObject({
	code: z.string().nullish(),
	id: value.nullish(),
	is_valid: z.boolean().nullish(),
	starts_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	usage: numeric.nullish(),
});
const Promotion_type = z.string();
const Promotion = z.looseObject({
	id: value.nullish(),
	affiliate: z.string().nullish(),
	bulk_codes: z
		.array(
			z.looseObject({
				id: value.nullish(),
				amount: numeric.nullish(),
				status: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	codes: z.array(Promotion_code).nullish(),
	created_at: z.string().nullish(),
	currency: z.string().nullish(),
	default_code: z.string().nullish(),
	is_active: z.boolean().nullish(),
	is_recurring: numeric.nullish(),
	max_usage: numeric.nullish(),
	max_usage_per_email: numeric.nullish(),
	min_amount: numeric.nullish(),
	name: z.string().nullish(),
	nr_of_codes: numeric.nullish(),
	nr_of_affiliates: numeric.nullish(),
	nr_of_used_codes: numeric.nullish(),
	once_per_user: numeric.nullish(),
	only_upsell: z.boolean().nullish(),
	per_item: numeric.nullish(),
	product_id: value.nullish(),
	product: ProductSummary.nullish(),
	products: z.array(ProductSummary).nullish(),
	type: Promotion_type.nullish(),
	updated_at: z.string().nullish(),
	usage: numeric.nullish(),
	value: z.union([numeric, z.record(z.string(), open)]).nullish(),
});
const Payment_options = z.looseObject({
	customer_id: value.nullish(),
	iban: z.string().nullish(),
	mandate_id: value.nullish(),
	method: Payment_method.nullish(),
	name: z.string().nullish(),
	provider: Payment_provider.nullish(),
	transaction_id: value.nullish(),
	type: Payment_options_type.nullish(),
});
const Billing_schedule = z.looseObject({
	anchored_at: z.string().nullish(),
	dates: z.array(z.string()).nullish(),
	interval: Interval.nullish(),
	last: numeric.nullish(),
	last_at: z.string().nullish(),
	latest: numeric.nullish(),
	latest_at: z.string().nullish(),
	next: numeric.nullish(),
	next_at: z.string().nullish(),
	latest_status: Payment_status.nullish(),
	remaining: numeric.nullish(),
	termination_at: z.string().nullish(),
});
const Subscription_billing = z.looseObject({
	address: Address.nullish(),
	contact: Contact.nullish(),
	payment_options: Payment_options.nullish(),
	schedule: Billing_schedule.nullish(),
});
const Subscription_meta = z.record(z.string(), z.string());
const Subscription_pricing = z.looseObject({
	amount: z.string().nullish(),
	amount_with_tax: z.string().nullish(),
	discounts: z.array(Discount).nullish(),
	proration: z
		.looseObject({
			amount: z.string().nullish(),
			amount_with_tax: z.string().nullish(),
		})
		.nullish(),
	quantity: numeric.nullish(),
	tax: Tax_rate.nullish(),
	is_tax_included: z.boolean().nullish(),
});
const Trial = z.looseObject({ is_active: z.boolean().nullish() });
const Subscription = z.looseObject({
	id: value.nullish(),
	cancelled_at: z.string().nullish(),
	created_at: z.string().nullish(),
	currency: Currency.nullish(),
	deleted_at: z.string().nullish(),
	label: z.string().nullish(),
	mode: Mode.nullish(),
	reference: z.string().nullish(),
	source: Order_source.nullish(),
	status: Subscription_status.nullish(),
	type: z.string().nullish(),
	updated_at: z.string().nullish(),
	billing: Subscription_billing.nullish(),
	cancellation_reason: z
		.looseObject({
			id: value.nullish(),
			slug: z.string().nullish(),
			label: z.string().nullish(),
			explanation: z.string().nullish(),
		})
		.nullish(),
	commissions: z.array(Commission).nullish(),
	events: z.array(Event).nullish(),
	history: z
		.array(
			z.looseObject({
				id: value.nullish(),
				changes: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							old: open.nullish(),
							new: open.nullish(),
						}),
					)
					.nullish(),
				created_at: z.string().nullish(),
				meta: z.record(z.string(), open).nullish(),
				scheduled_at: z.string().nullish(),
				user: z
					.looseObject({ id: value.nullish(), name: z.string().nullish() })
					.nullish(),
				version: numeric.nullish(),
			}),
		)
		.nullish(),
	meta: Subscription_meta.nullish(),
	pricing: Subscription_pricing.nullish(),
	product: ProductSummary.nullish(),
	shipping: z
		.looseObject({ address: Address.nullish(), contact: Contact.nullish() })
		.nullish(),
	tags: z.array(z.string()).nullish(),
	trial: Trial.nullish(),
	utm: Utm.nullish(),
});
const Country = z.looseObject({
	id: value.nullish(),
	call_prefix: numeric.nullish(),
	is_supported: z.boolean().nullish(),
	name: z.string().nullish(),
	tax_type: z.string().nullish(),
	tax_rates: z.array(Tax_rate).nullish(),
});
const Checkout_pricingSummary = z.looseObject({
	activates_on: z.string().nullish(),
	discount_type: Discount_type.nullish(),
	is_tax_included: z.boolean().nullish(),
});
const Countdown = z.looseObject({
	type: z.string().nullish(),
	enabled: z.boolean().nullish(),
	days: numeric.nullish(),
	hours: numeric.nullish(),
	minutes: numeric.nullish(),
	action: z.string().nullish(),
});
const Checkout = z.looseObject({
	id: value.nullish(),
	active_pricing: Checkout_pricingSummary.nullish(),
	allows_business_payments: z.boolean().nullish(),
	confirmation: z
		.looseObject({
			type: z.string().nullish(),
			pages_page_id: value.nullish(),
			id: value.nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
	countdown: z.union([Countdown, z.array(open)]).nullish(),
	created_at: z.string().nullish(),
	deleted_at: z.string().nullish(),
	has_redirects_to_page: z.boolean().nullish(),
	is_active: z.boolean().nullish(),
	is_blueprint: z.boolean().nullish(),
	is_expired: z.boolean().nullish(),
	is_pwyw: z.boolean().nullish(),
	media: z
		.looseObject({
			featured_image: open.nullish(),
			image_banner: open.nullish(),
			logo: open.nullish(),
			media_usages: open.nullish(),
			secondary_image: open.nullish(),
		})
		.nullish(),
	name: z.string().nullish(),
	order_bumps: z.array(Order_bump).nullish(),
	payment_button_settings: z
		.looseObject({
			microcopies: z.array(z.record(z.string(), open)).nullish(),
			microcopy_style: z.string().nullish(),
			use_microcopy: z.boolean().nullish(),
		})
		.nullish(),
	pixel: z.string().nullish(),
	popups: z.array(z.record(z.string(), open)).nullish(),
	preview_url: z.string().nullish(),
	pricing: Checkout_pricingSummary.nullish(),
	pricing_strategy: z.record(z.string(), open).nullish(),
	product: ProductSummary.nullish(),
	pwyw: z.record(z.string(), open).nullish(),
	redirects_to_other_page: z.boolean().nullish(),
	return_url: z.string().nullish(),
	settings: z
		.looseObject({
			quantity: z.boolean().nullish(),
			max_quantity: numeric.nullish(),
		})
		.nullish(),
	shop: z.record(z.string(), open).nullish(),
	slug: z.string().nullish(),
	split_test_id: value.nullish(),
	statistics: z
		.looseObject({
			avg_value: numeric.nullish(),
			bumps: numeric.nullish(),
			conversion: numeric.nullish(),
			orders: numeric.nullish(),
			total_value: numeric.nullish(),
			upsells: numeric.nullish(),
			views: numeric.nullish(),
		})
		.nullish(),
	template: z
		.looseObject({
			id: value.nullish(),
			blocks: open.nullish(),
			default_primary_color: z.string().nullish(),
			default_secondary_color: z.string().nullish(),
			description: z.string().nullish(),
			name: z.string().nullish(),
			slug: z.string().nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
	testimonials: z.array(z.record(z.string(), open)).nullish(),
	timed_content: z.record(z.string(), open).nullish(),
	updated_at: z.string().nullish(),
	upsells: z.array(Upsell_base).nullish(),
	url: z.string().nullish(),
	usps: z.record(z.string(), open).nullish(),
	value_stack: z.record(z.string(), open).nullish(),
	video: z.record(z.string(), open).nullish(),
	warranty: z.record(z.string(), open).nullish(),
	webhooks: z.string().nullish(),
	theme: z
		.looseObject({
			background_color: z.string().nullish(),
			headings_1_font_color: z.string().nullish(),
			headings_1_font_family: z.string().nullish(),
			headings_1_font_size: z.string().nullish(),
			headings_1_font_size_mobile: z.string().nullish(),
			headings_1_font_weight: z.string().nullish(),
			headings_1_letter_spacing: z.string().nullish(),
			headings_1_line_height: z.string().nullish(),
			headings_1_line_height_mobile: z.string().nullish(),
			headings_2_font_color: z.string().nullish(),
			headings_2_font_family: z.string().nullish(),
			headings_2_font_size: z.string().nullish(),
			headings_2_font_size_mobile: z.string().nullish(),
			headings_2_font_weight: z.string().nullish(),
			headings_2_letter_spacing: z.string().nullish(),
			headings_2_line_height: z.string().nullish(),
			headings_2_line_height_mobile: z.string().nullish(),
			headings_3_font_color: z.string().nullish(),
			headings_3_font_family: z.string().nullish(),
			headings_3_font_size: z.string().nullish(),
			headings_3_font_size_mobile: z.string().nullish(),
			headings_3_font_weight: z.string().nullish(),
			headings_3_letter_spacing: z.string().nullish(),
			headings_3_line_height: z.string().nullish(),
			headings_3_line_height_mobile: z.string().nullish(),
			headings_4_font_color: z.string().nullish(),
			headings_4_font_family: z.string().nullish(),
			headings_4_font_size: z.string().nullish(),
			headings_4_font_size_mobile: z.string().nullish(),
			headings_4_font_weight: z.string().nullish(),
			headings_4_letter_spacing: z.string().nullish(),
			headings_4_line_height: z.string().nullish(),
			headings_4_line_height_mobile: z.string().nullish(),
			id: value.nullish(),
			is_default: z.boolean().nullish(),
			is_global: z.boolean().nullish(),
			max_width: z.string().nullish(),
			name: z.string().nullish(),
			primary_color: z.string().nullish(),
			secondary_color: z.string().nullish(),
			text_font_size: z.string().nullish(),
			text_font_size_mobile: z.string().nullish(),
			text_font_color: z.string().nullish(),
			text_font_family: z.string().nullish(),
			text_font_weight: z.string().nullish(),
			text_letter_spacing: z.string().nullish(),
			text_line_height: z.string().nullish(),
			text_line_height_mobile: z.string().nullish(),
			uuid: z.string().nullish(),
			styles: z
				.array(
					z.looseObject({
						id: value.nullish(),
						uuid: z.string().nullish(),
						classes: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const Value_stack = z.looseObject({
	stack: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				amount: z.string().nullish(),
			}),
		)
		.nullish(),
	total_amount: z.string().nullish(),
	savings: z.string().nullish(),
	display_savings: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});

export const plugandpayEndpointInputSchemas = {
	'products.list': z.strictObject({
		direction: z.enum(['asc', 'desc']).optional(),
		has_limited_stock: z
			.boolean()
			.describe(
				'This enables you to filter products based on whether their stock is tracked or not. An active checkout must be associated with it.',
			)
			.optional(),
		has_trial: z
			.boolean()
			.describe(
				"This allows you to filter on products that have or don't have trial pricing.",
			)
			.optional(),
		group: z
			.string()
			.describe(
				'Only products in one of these product groups. Matches the product group as well as a tag with the same name. Separated by a comma.',
			)
			.optional(),
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: affiliate_pricing, checkouts, checkout_pricing, custom_fields, images, order_bumps, pricing, product_group, statistics, tax_rates, upsells, upsell_pages',
			)
			.optional(),
		is_deleted: z.boolean().optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Records per page, 25 by default')
			.optional(),
		page: z.number().int().min(1).describe('Page number, from 1').optional(),
		product_id: identifier
			.describe('Only the products with these ids. Separated by a comma.')
			.optional(),
		q: z
			.string()
			.describe('Search with a part of `title` or complete `sku`.')
			.optional(),
		shipping_profile_id: identifier
			.describe('Only products that use a specific shipping profile.')
			.optional(),
		sort: z
			.enum([
				'id',
				'title',
				'total_revenue',
				'total_orders',
				'active_subscriptions',
			])
			.describe('Field to sort by')
			.optional(),
		type: z.enum(['one_off', 'subscription', 'installments']).optional(),
	}),
	'products.create': z.strictObject({
		description: z.string().optional(),
		group: z
			.string()
			.nullable()
			.describe(
				'The product group (also known as tag) the product is filed under.',
			)
			.optional(),
		is_physical: z.boolean().optional(),
		ledger: z.number().nullable().optional(),
		public_title: z
			.string()
			.describe('Product title as shown in shopping carts and on invoices')
			.optional(),
		sku: z.string().optional(),
		slug: z.string().describe('Regex: `[a-z0-9-_]+`').optional(),
		stock: z
			.strictObject({
				is_enabled: z.boolean().optional(),
				value: z
					.number()
					.describe('Only present if stock is enabled (is_enabled: true).')
					.optional(),
			})
			.optional(),
		title: z.string(),
		type: z.enum(['one_off', 'subscription', 'installments']).optional(),
		oss: z
			.boolean()
			.describe(
				"Whether the EU One Stop Shop scheme applies, which charges the tax rate of the customer's country instead of your own.",
			)
			.optional(),
		pricing: z
			.strictObject({
				is_tax_included: z
					.boolean()
					.describe(
						'Show the prices on the invoice (above the total amount) including or excluding tax. Default when creating: `false` when using `amount`, `true` when using `amount_with_tax`.',
					)
					.optional(),
				prices: z
					.array(
						z.strictObject({
							first: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.nullable()
								.describe(
									'This determined the price of the first order. Only possible if product type is `subscription`. Set to `null` to stop using `first`.',
								)
								.optional(),
							interval: z
								.enum(['monthly', 'yearly', 'quarterly'])
								.describe('Required if product type is Subscription')
								.optional(),
							is_suggested: z
								.boolean()
								.describe(
									'If more than one price is offered, the price will receive more attention in the checkout.',
								)
								.optional(),
							nr_of_cycles: z
								.number()
								.describe(
									'Number of installments. An order is created for each installment.',
								)
								.optional(),
							original: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.nullable()
								.describe(
									'This is the price that will indicate what the original amount would be without the discount. This value has no effect or calculations and will usually be shown small and crossed out.',
								)
								.optional(),
							regular: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.describe(
									'This is the value that determines the amount of the product. Only discounts (except `original`) can override this value.',
								)
								.optional(),
							tiers: z
								.array(
									z
										.strictObject({
											amount: z.string().optional(),
											amount_with_tax: z.string().optional(),
											quantity: z.number().optional(),
										})
										.describe('Send only one of amount and amount_with_tax'),
								)
								.describe(
									'Determine a different amount if more products are purchased.',
								)
								.optional(),
						}),
					)
					.optional(),
				shipping: z
					.strictObject({
						profile_id: identifier
							.nullable()
							.describe(
								'Links a shipping profile (must belong to the tenant). Requires the shipping profiles feature to be enabled. Takes precedence over `amount` / `amount_with_tax`. Use `null` to detach the profile.',
							)
							.optional(),
						amount: z
							.string()
							.describe(
								'Single shipping amount excluding tax. Mutually exclusive with `amount_with_tax`.',
							)
							.optional(),
						amount_with_tax: z
							.string()
							.describe(
								'Single shipping amount including tax. Mutually exclusive with `amount`.',
							)
							.optional(),
					})
					.describe(
						'Shipping costs for a physical product. Either link a shipping profile via `profile_id`, or set a single amount via `amount` / `amount_with_tax` (mutually exclusive). Only applies to physical products.',
					)
					.optional(),
				tax: z
					.strictObject({
						rate: z.strictObject({ id: identifier.optional() }).optional(),
						profile: z
							.strictObject({
								is_editable: z.boolean().optional(),
								label: z.string().optional(),
								rates: z.array(z.record(z.string(), open)).optional(),
							})
							.optional(),
					})
					.describe('Send only one of rate and profile')
					.optional(),
				trial: z
					.strictObject({
						amount: z.string().optional(),
						amount_with_tax: z.string().optional(),
						duration: z
							.number()
							.describe('The number of days for which the discount applies')
							.optional(),
					})
					.describe('Send only one of amount and amount_with_tax')
					.optional(),
			})
			.optional(),
		product_group_id: identifier
			.nullable()
			.describe('The ID of the product group to file the product under.')
			.optional(),
	}),
	'products.get': z.strictObject({
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: affiliate_pricing, checkouts, checkout_pricing, custom_fields, images, order_bumps, pricing, product_group, statistics, tax_rates, upsells, upsell_pages',
			)
			.optional(),
		id: segment,
	}),
	'products.update': z.strictObject({
		id: segment,
		description: z.string().optional(),
		group: z
			.string()
			.nullable()
			.describe(
				'The product group (also known as tag) the product is filed under.',
			)
			.optional(),
		is_physical: z.boolean().optional(),
		ledger: z.number().nullable().optional(),
		public_title: z
			.string()
			.describe('Product title as shown in shopping carts and on invoices')
			.optional(),
		sku: z.string().optional(),
		slug: z.string().describe('Regex: `[a-z0-9-_]+`').optional(),
		stock: z
			.strictObject({
				is_enabled: z.boolean().optional(),
				value: z
					.number()
					.describe('Only present if stock is enabled (is_enabled: true).')
					.optional(),
			})
			.optional(),
		title: z.string().optional(),
		type: z.enum(['one_off', 'subscription', 'installments']).optional(),
		in_marketplace: z
			.boolean()
			.describe('Whether the product is offered in the affiliate marketplace.')
			.optional(),
		oss: z
			.boolean()
			.describe(
				"Whether the EU One Stop Shop scheme applies, which charges the tax rate of the customer's country instead of your own.",
			)
			.optional(),
		pricing: z
			.strictObject({
				is_tax_included: z
					.boolean()
					.describe(
						'Show the prices on the invoice (above the total amount) including or excluding tax. Default when creating: `false` when using `amount`, `true` when using `amount_with_tax`.',
					)
					.optional(),
				prices: z
					.array(
						z.strictObject({
							first: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.nullable()
								.describe(
									'This determined the price of the first order. Only possible if product type is `subscription`. Set to `null` to stop using `first`.',
								)
								.optional(),
							interval: z
								.enum(['monthly', 'yearly', 'quarterly'])
								.describe('Required if product type is Subscription')
								.optional(),
							is_suggested: z
								.boolean()
								.describe(
									'If more than one price is offered, the price will receive more attention in the checkout.',
								)
								.optional(),
							nr_of_cycles: z
								.number()
								.describe(
									'Number of installments. An order is created for each installment.',
								)
								.optional(),
							original: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.nullable()
								.describe(
									'This is the price that will indicate what the original amount would be without the discount. This value has no effect or calculations and will usually be shown small and crossed out.',
								)
								.optional(),
							regular: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.describe(
									'This is the value that determines the amount of the product. Only discounts (except `original`) can override this value.',
								)
								.optional(),
							tiers: z
								.array(
									z
										.strictObject({
											amount: z.string().optional(),
											amount_with_tax: z.string().optional(),
											quantity: z.number().optional(),
										})
										.describe('Send only one of amount and amount_with_tax'),
								)
								.describe(
									'Determine a different amount if more products are purchased.',
								)
								.optional(),
						}),
					)
					.optional(),
				shipping: z
					.strictObject({
						profile_id: identifier
							.nullable()
							.describe(
								'Links a shipping profile (must belong to the tenant). Requires the shipping profiles feature to be enabled. Takes precedence over `amount` / `amount_with_tax`. Use `null` to detach the profile.',
							)
							.optional(),
						amount: z
							.string()
							.describe(
								'Single shipping amount excluding tax. Mutually exclusive with `amount_with_tax`.',
							)
							.optional(),
						amount_with_tax: z
							.string()
							.describe(
								'Single shipping amount including tax. Mutually exclusive with `amount`.',
							)
							.optional(),
					})
					.describe(
						'Shipping costs for a physical product. Either link a shipping profile via `profile_id`, or set a single amount via `amount` / `amount_with_tax` (mutually exclusive). Only applies to physical products.',
					)
					.optional(),
				tax: z
					.strictObject({
						rate: z.strictObject({ id: identifier.optional() }).optional(),
						profile: z
							.strictObject({
								is_editable: z.boolean().optional(),
								label: z.string().optional(),
								rates: z.array(z.record(z.string(), open)).optional(),
							})
							.optional(),
					})
					.describe('Send only one of rate and profile')
					.optional(),
				trial: z
					.strictObject({
						amount: z.string().optional(),
						amount_with_tax: z.string().optional(),
						duration: z
							.number()
							.describe('The number of days for which the discount applies')
							.optional(),
					})
					.describe('Send only one of amount and amount_with_tax')
					.optional(),
			})
			.optional(),
		product_group_id: identifier
			.nullable()
			.describe('The ID of the product group to file the product under.')
			.optional(),
	}),
	'products.editDetails': z.strictObject({
		id: segment,
		description: z.string().optional(),
		group: z
			.string()
			.nullable()
			.describe(
				'The product group (also known as tag) the product is filed under.',
			)
			.optional(),
		ledger: z.number().nullable().optional(),
		public_title: z
			.string()
			.describe('Product title as shown in shopping carts and on invoices')
			.optional(),
		sku: z.string().optional(),
		title: z.string().optional(),
	}),
	'products.delete': z.strictObject({ id: segment }),
	'products.copy': z.strictObject({ id: segment }),
	'productPrices.list': z.strictObject({ product_id: segment }),
	'productPrices.create': z.strictObject({
		product_id: segment,
		first: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.nullable()
			.describe(
				'This determined the price of the first order. Only possible if product type is `subscription`. Set to `null` to stop using `first`.',
			)
			.optional(),
		interval: z
			.enum(['monthly', 'yearly', 'quarterly'])
			.describe('Required if product type is Subscription')
			.optional(),
		is_suggested: z
			.boolean()
			.describe(
				'If more than one price is offered, the price will receive more attention in the checkout.',
			)
			.optional(),
		nr_of_cycles: z
			.number()
			.describe(
				'Number of installments. An order is created for each installment.',
			)
			.optional(),
		original: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.nullable()
			.describe(
				'This is the price that will indicate what the original amount would be without the discount. This value has no effect or calculations and will usually be shown small and crossed out.',
			)
			.optional(),
		regular: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.describe(
				'This is the value that determines the amount of the product. Only discounts (except `original`) can override this value.',
			),
		tiers: z
			.array(
				z
					.strictObject({
						amount: z.string().optional(),
						amount_with_tax: z.string().optional(),
						quantity: z.number().optional(),
					})
					.describe('Send only one of amount and amount_with_tax'),
			)
			.describe('Determine a different amount if more products are purchased.')
			.optional(),
	}),
	'productPrices.get': z.strictObject({
		product_id: segment,
		price_id: segment.describe(
			'Price ID from productPrices.list, not a price of a checkout',
		),
	}),
	'productPrices.update': z.strictObject({
		product_id: segment,
		price_id: segment.describe(
			'Price ID from productPrices.list, not a price of a checkout',
		),
		first: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.nullable()
			.describe(
				'This determined the price of the first order. Only possible if product type is `subscription`. Set to `null` to stop using `first`.',
			)
			.optional(),
		interval: z
			.enum(['monthly', 'yearly', 'quarterly'])
			.describe('Required if product type is Subscription')
			.optional(),
		is_suggested: z
			.boolean()
			.describe(
				'If more than one price is offered, the price will receive more attention in the checkout.',
			)
			.optional(),
		nr_of_cycles: z
			.number()
			.describe(
				'Number of installments. An order is created for each installment.',
			)
			.optional(),
		original: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.nullable()
			.describe(
				'This is the price that will indicate what the original amount would be without the discount. This value has no effect or calculations and will usually be shown small and crossed out.',
			)
			.optional(),
		regular: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.describe(
				'This is the value that determines the amount of the product. Only discounts (except `original`) can override this value.',
			)
			.optional(),
		tiers: z
			.array(
				z
					.strictObject({
						amount: z.string().optional(),
						amount_with_tax: z.string().optional(),
						quantity: z.number().optional(),
					})
					.describe('Send only one of amount and amount_with_tax'),
			)
			.describe('Determine a different amount if more products are purchased.')
			.optional(),
	}),
	'productPrices.delete': z.strictObject({
		product_id: segment,
		price_id: segment.describe(
			'Price ID from productPrices.list, not a price of a checkout',
		),
	}),
	'orders.list': z.strictObject({
		affiliate_id: identifier.optional(),
		checkout_id: identifier.optional(),
		contract_id: identifier.describe('Separated by a comma.').optional(),
		contract_type: z
			.string()
			.describe(
				'One or more, separated by commas: one_off, subscription, installments',
			)
			.optional(),
		country: z.string().describe('Format: `[A-Z]{2}`').optional(),
		direction: z.enum(['asc', 'desc']).optional(),
		discount_code: z.string().optional(),
		email: z.string().optional(),
		has_bump: z
			.boolean()
			.describe('Only orders where an order bump was added on the checkout.')
			.optional(),
		has_tax: z.boolean().describe('Only orders with tax.').optional(),
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: action_history, billing, checkout, collection_costs, comments, commissions, custom_fields, custom_field_inputs, discounts, events, is_collectible, items, note, related_orders, payment,',
			)
			.optional(),
		invoice_status: z
			.enum(['concept', 'final'])
			.describe(
				'concept: Invoice has not yet been created. final: Invoice has been created and cannot be edited.',
			)
			.optional(),
		is_deleted: z.boolean().optional(),
		is_first: z
			.boolean()
			.describe('Only first orders from subscriptions.')
			.optional(),
		is_hidden: z
			.boolean()
			.describe('Only orders that have been made invisible.')
			.optional(),
		is_upsell: z
			.boolean()
			.describe('Only orders that are an upsell.')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Records per page, 25 by default')
			.optional(),
		mode: z
			.enum(['test', 'live', 'all'])
			.describe('Only orders created as test or only real orders.')
			.optional(),
		page: z.number().int().min(1).describe('Page number, from 1').optional(),
		payment_method: z.string().describe('Separated by a comma.').optional(),
		payment_request_type: z
			.string()
			.describe('One or more, separated by commas: mail, mandate, manual')
			.optional(),
		payment_status: z
			.string()
			.describe(
				'One or more, separated by commas: open, paid, processing, credited, credit_invoice, reversed',
			)
			.optional(),
		payment_provider: z
			.string()
			.describe('One or more, separated by commas: mollie, stripe')
			.optional(),
		product_id: identifier.optional(),
		product_group: z
			.string()
			.describe('Only orders with a specific product group.')
			.optional(),
		promotion_id: identifier
			.describe('Only orders on which a specific promotion was used.')
			.optional(),
		tag: z.string().describe('Only orders with a specific tag.').optional(),
		q: z
			.string()
			.describe(
				"Search in: order.invoice_number: exact order.id: exact order.billing.firstname + ' ' + order.billing.lastname: contains order.billing.email: exact order.billing.company: contains order.items.label: contains",
			)
			.optional(),
		since_created_at: z
			.string()
			.describe('Format: `\\d{4}-\\d{2}-\\d{2}`')
			.optional(),
		since_invoice_date: z
			.string()
			.describe('Format: `\\d{4}-\\d{2}-\\d{2}`')
			.optional(),
		since_paid_at: z
			.string()
			.describe('Format: `\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}`')
			.optional(),
		since_updated_at: z
			.string()
			.describe('Format: `\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}`')
			.optional(),
		until_updated_at: z
			.string()
			.describe('Format: `\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}`')
			.optional(),
		sort: z
			.enum(['paid_at', 'invoice_number', 'invoice_date'])
			.describe('Field to sort by')
			.optional(),
		source: z
			.enum([
				'admin',
				'all',
				'api',
				'checkouts import',
				'recurring',
				'upgrade',
				'upsell',
			])
			.describe('Filter by source where orders have been created from.')
			.optional(),
		tax_exempt: z
			.enum(['none', 'reverse', 'unknown'])
			.describe(
				'none: Orders that are not tax exempt. reverse: Orders that are tax exempt. unknown: Some older orders may not have this information.',
			)
			.optional(),
		until_created_at: z
			.string()
			.describe('Format: `\\d{4}-\\d{2}-\\d{2}`')
			.optional(),
		until_invoice_date: z
			.string()
			.describe('Format: `\\d{4}-\\d{2}-\\d{2}`')
			.optional(),
		until_paid_at: z
			.string()
			.describe('Format: `\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}`')
			.optional(),
	}),
	'orders.create': z.strictObject({
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: action_history, billing, checkout, collection_costs, comments, commissions, custom_fields, custom_field_inputs, discounts, events, is_collectible, items, note, related_orders, payment,',
			)
			.optional(),
		billing: z.strictObject({
			address: z
				.strictObject({
					city: z.string().optional(),
					country: z
						.string()
						.describe('ISO 3166-1 Alpha-2 (with regex: `[A-Z]{2}`)')
						.optional(),
					street: z.string().optional(),
					housenumber: z.string().optional(),
					zipcode: z.string().optional(),
				})
				.optional(),
			contact: z
				.strictObject({
					company: z.string().optional(),
					email: z.string().optional(),
					firstname: z.string().optional(),
					lastname: z.string().optional(),
					tax_exempt: z
						.enum(['reverse', 'none', 'unknown'])
						.describe('With reverse, all prices must be sent without tax.')
						.optional(),
					telephone: z.string().optional(),
					vat_id_number: z
						.string()
						.describe(
							'A tax identification number or VAT identification number.',
						)
						.optional(),
				})
				.optional(),
			external_reference: z
				.string()
				.describe(
					'This is a reference provided by the external payment provider.',
				)
				.optional(),
		}),
		comments: z
			.array(z.strictObject({ value: z.string().optional() }))
			.describe('Internal comments.')
			.optional(),
		currency: z
			.enum(['EUR', 'USD', 'GBP'])
			.describe(
				'The ISO 4217 currency code representing the currency used to pay for the order',
			)
			.optional(),
		invoice_status: z.enum(['concept', 'final']).optional(),
		is_hidden: z
			.boolean()
			.describe(
				'With this you can hide an order that you would rather not show in the administration. For now, this only applies to failed direct debit. For other situations, we advise you to delete the order.',
			)
			.optional(),
		items: z.array(
			z.union([
				z.strictObject({
					product_id: identifier,
					amount: z
						.string()
						.describe(
							'The amount field cannot be used simultaneously with amount_with_tax',
						)
						.optional(),
					amount_with_tax: z
						.string()
						.describe(
							'The amount_with_tax field cannot be used simultaneously with amount',
						)
						.optional(),
					quantity: z.number().optional(),
				}),
				z.strictObject({
					amount: z
						.string()
						.describe(
							'The amount field is required when amount_with_tax is not present',
						)
						.optional(),
					amount_with_tax: z
						.string()
						.describe(
							'The amount_with_tax field is required when amount is not present',
						)
						.optional(),
					label: z.string(),
					quantity: z.number().optional(),
					tax: z.strictObject({ rate: z.strictObject({ id: identifier }) }),
				}),
			]),
		),
		meta: z
			.record(z.string(), z.string().max(255))
			.nullable()
			.describe(
				'Your own data to store with the order. At most 100 keys, each value a string of at most 255 characters.',
			)
			.optional(),
		payment: z.strictObject({
			customer_id: identifier.optional(),
			iban: z.string().optional(),
			mandate_id: identifier.optional(),
			name: z.string().optional(),
			type: z.enum(['manual', 'mail', 'mandate']).optional(),
		}),
		shipping: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
				tax: z.strictObject({ rate: z.strictObject({ id: identifier }) }),
				pricing: z
					.strictObject({
						amount: z.string().optional(),
						amount_with_tax: z.string().optional(),
						tax: z.strictObject({ rate: z.strictObject({ id: identifier }) }),
					})
					.nullable()
					.describe(
						'The shipping (delivery) costs. Same as the fields one level higher (which are deprecated)',
					)
					.optional(),
				address: z
					.strictObject({
						city: z.string().optional(),
						country: z
							.string()
							.describe('ISO 3166-1 Alpha-2 (with regex: `[A-Z]{2}`)')
							.optional(),
						street: z.string().optional(),
						housenumber: z.string().optional(),
						zipcode: z.string().optional(),
					})
					.nullable()
					.describe(
						'The separate shipping (delivery) address, independent of the billing address. Send an `address` object to create or update it. Send `null` to remove the shipping address.',
					)
					.optional(),
				contact: z
					.strictObject({
						company: z.string().optional(),
						email: z.string().optional(),
						firstname: z.string().optional(),
						lastname: z.string().optional(),
						tax_exempt: z
							.enum(['reverse', 'none', 'unknown'])
							.describe('With reverse, all prices must be sent without tax.')
							.optional(),
						telephone: z.string().optional(),
						vat_id_number: z
							.string()
							.describe(
								'A tax identification number or VAT identification number.',
							)
							.optional(),
					})
					.nullable()
					.describe(
						'The separate shipping (delivery) contact. (only used for email and name)',
					)
					.optional(),
			})
			.describe('Send only one of amount and amount_with_tax')
			.optional(),
		mode: z.enum(['test', 'live']).optional(),
		tags: z
			.array(z.string())
			.describe('An array of strings. Regex: ^[A-z0-9-_]+$')
			.optional(),
		triggers: z
			.array(
				z.enum([
					'order_created',
					'order_invoice_created',
					'order_payment_completed',
				]),
			)
			.describe(
				'An array of strings. Pretend that certain triggers have occurred.',
			)
			.optional(),
		notifications: z
			.array(z.enum(['invoice']))
			.describe('An array of strings. Force certain notifications.')
			.optional(),
		use_peppol: z
			.boolean()
			.nullable()
			.describe(
				'Whether the invoice must also be sent through the Peppol network.',
			)
			.optional(),
	}),
	'orders.get': z.strictObject({
		id: segment,
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: action_history, billing, checkout, collection_costs, comments, commissions, custom_fields, custom_field_inputs, discounts, events, is_collectible, items, note, related_orders, payment,',
			)
			.optional(),
	}),
	'orders.update': z.strictObject({
		id: segment,
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: action_history, billing, checkout, collection_costs, comments, commissions, custom_fields, custom_field_inputs, discounts, events, is_collectible, items, note, related_orders, payment,',
			)
			.optional(),
		billing: z
			.strictObject({
				address: z
					.strictObject({
						city: z.string().optional(),
						country: z
							.string()
							.describe('ISO 3166-1 Alpha-2 (with regex: `[A-Z]{2}`)')
							.optional(),
						street: z.string().optional(),
						housenumber: z.string().optional(),
						zipcode: z.string().optional(),
					})
					.optional(),
				contact: z
					.strictObject({
						company: z.string().optional(),
						email: z.string().optional(),
						firstname: z.string().optional(),
						lastname: z.string().optional(),
						tax_exempt: z
							.enum(['reverse', 'none', 'unknown'])
							.describe('With reverse, all prices must be sent without tax.')
							.optional(),
						telephone: z.string().optional(),
						vat_id_number: z
							.string()
							.describe(
								'A tax identification number or VAT identification number.',
							)
							.optional(),
					})
					.optional(),
				external_reference: z
					.string()
					.describe(
						'This is a reference provided by the external payment provider.',
					)
					.optional(),
			})
			.optional(),
		cancelled_at: z
			.string()
			.nullable()
			.describe('Date of cancellation, or null')
			.optional(),
		debtor_status: z
			.enum([
				'active',
				'arrangement',
				'credited',
				'paid',
				'paused',
				'resumed',
				'stopped',
				'write-off',
			])
			.nullable()
			.describe(
				'The status of the dunning process. Cannot be changed once the order is paid or credited.',
			)
			.optional(),
		is_hidden: z.boolean().optional(),
		meta: z
			.record(z.string(), z.string().max(255))
			.nullable()
			.describe(
				'Your own data to store with the order. At most 100 keys, each value a string of at most 255 characters. Replaces the existing data.',
			)
			.optional(),
		payment: z
			.strictObject({
				status: z
					.enum([
						'open',
						'paid',
						'processing',
						'credit_invoice',
						'credited',
						'reversed',
					])
					.optional(),
			})
			.optional(),
		shipping: z
			.strictObject({
				address: z
					.strictObject({
						city: z.string().optional(),
						country: z
							.string()
							.describe('ISO 3166-1 Alpha-2 (with regex: `[A-Z]{2}`)')
							.optional(),
						street: z.string().optional(),
						housenumber: z.string().optional(),
						zipcode: z.string().optional(),
					})
					.nullable()
					.describe(
						'The separate shipping (delivery) address, independent of the billing address. Send an `address` object to create or update it. Send `null` to remove the shipping address.',
					)
					.optional(),
				contact: z
					.strictObject({
						company: z.string().optional(),
						email: z.string().optional(),
						firstname: z.string().optional(),
						lastname: z.string().optional(),
						tax_exempt: z
							.enum(['reverse', 'none', 'unknown'])
							.describe('With reverse, all prices must be sent without tax.')
							.optional(),
						telephone: z.string().optional(),
						vat_id_number: z
							.string()
							.describe(
								'A tax identification number or VAT identification number.',
							)
							.optional(),
					})
					.nullable()
					.describe(
						'The separate shipping (delivery) contact. (only used for email and name)',
					)
					.optional(),
			})
			.optional(),
		tags: z
			.array(z.string())
			.describe('An array of strings. Regex: ^[A-z0-9-_]+$')
			.optional(),
	}),
	'orders.setTags': z.strictObject({
		id: segment,
		is_hidden: z.boolean().optional(),
		tags: z
			.array(z.string())
			.describe('An array of strings. Regex: ^[A-z0-9-_]+$')
			.optional(),
	}),
	'orders.delete': z.strictObject({ id: segment }),
	'orders.getPayment': z.strictObject({ id: segment }),
	'orders.setPaymentStatus': z.strictObject({
		id: segment,
		status: z
			.enum([
				'open',
				'paid',
				'processing',
				'credit_invoice',
				'credited',
				'reversed',
			])
			.optional(),
	}),
	'orders.refund': z.strictObject({ id: segment }),
	'orders.listComments': z.strictObject({ id: segment }),
	'orders.addComment': z.strictObject({ id: segment, value: z.string() }),
	'rules.create': z.strictObject({
		name: z.string().describe('The name of the rule'),
		driver: z
			.enum(['active_campaign', 'huddle', 'webhook', 'webhooks_v2'])
			.describe(
				'The system the rule talks to. Rules that Zapier manages itself are left out of the API: you cannot create them here and they are not returned.',
			),
		action_type: z
			.enum([
				'add_huddle_levels',
				'remove_huddle_levels',
				'call_webhook',
				'call_webhook_v2',
				'active_campaign_add_automation',
				'active_campaign_add_tags_to_contact',
				'active_campaign_subscribe_to_list',
				'active_campaign_unsubscribe_from_list',
				'active_campaign_remove_tags_from_contact',
				'active_campaign_set_field',
				'active_campaign_remove_automation',
			])
			.describe('The type of action to perform'),
		action_data: z
			.strictObject({
				level_ids: z
					.array(identifier)
					.describe(
						'The IDs of the levels to remove (only for memberships - huddle)',
					)
					.optional(),
				send_products: z
					.boolean()
					.describe('Whether to send products (only for webhooks)')
					.optional(),
				automation_id: identifier
					.describe(
						'The ID of the automation (only for email service providers)',
					)
					.optional(),
				field_id: identifier
					.describe('The ID of the field (only for email service providers)')
					.optional(),
				field_value: z
					.string()
					.describe('The value of the field (only for email service providers)')
					.optional(),
				hook_url: z
					.string()
					.describe('The webhook URL (for webhooks and Zapier)')
					.optional(),
				tags: z
					.array(z.string())
					.describe(
						'The tags associated with the action (only for email service providers)',
					)
					.optional(),
				list_id: identifier
					.describe('The ID of the list (only for email service providers)')
					.optional(),
				api_key: z
					.string()
					.describe(
						'The API key (you can use this field to verify if the webhook request is coming from Plug&Pay)',
					)
					.optional(),
			})
			.describe(
				'The data required for the action (expand to see all possible properties)',
			),
		trigger_type: z
			.enum([
				'affiliate_accepted',
				'affiliate_denied',
				'affiliate_quit',
				'form_submitted',
				'installment_ended',
				'installment_started',
				'order_created',
				'order_invoice_created',
				'order_payment_completed',
				'order_payment_failed',
				'order_payment_initiated',
				'subscription_cancelled',
				'subscription_changed',
				'subscription_created',
				'subscription_ended',
			])
			.describe('The type of trigger to use'),
		condition_data: z
			.strictObject({
				product_id: z
					.array(identifier)
					.describe('The IDs of the products')
					.optional(),
				upsell_id: identifier.describe('The ID of the upsell').optional(),
				checkout_id: identifier.describe('The ID of the checkout').optional(),
				form_id: identifier.describe('The ID of the form').optional(),
				needs_consent: z
					.boolean()
					.describe('Whether consent is required')
					.optional(),
				product_tags: z
					.array(z.string())
					.describe('The tags associated with the product')
					.optional(),
				is_first: z
					.boolean()
					.describe('Whether it is the first occurrence')
					.optional(),
			})
			.describe(
				'The data required for the condition. For webhooks, this determines execution based on event type, subscription type, product ID, checkout ID, upsell ID, first-time status, and form ID.',
			),
	}),
	'rules.list': z.strictObject({
		page: z.number().int().min(1).describe('Page number, from 1').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Records per page, 25 by default')
			.optional(),
		product_id: identifier
			.describe('The rules that apply to a specific product')
			.optional(),
		form_id: identifier
			.describe('The rules that apply to a specific form')
			.optional(),
		checkout_id: identifier
			.describe('The rules that apply to a specific checkout')
			.optional(),
		upsell_id: identifier
			.describe('The rules that apply to a specific upsell')
			.optional(),
		level_ids: identifier
			.describe(
				'Only rules that grant or revoke a specific membership level. Despite the plural name this filter takes one id.',
			)
			.optional(),
		driver: z
			.string()
			.describe(
				'Only rules of a specific driver, for example `webhooks_v2` or `active_campaign`.',
			)
			.optional(),
		group: z
			.string()
			.describe(
				'One or more, separated by commas: affiliate, checkout, form, installment, product, subscription, universal, upsell',
			)
			.optional(),
	}),
	'rules.get': z.strictObject({ id: segment }),
	'rules.update': z.strictObject({
		id: segment,
		name: z.string().describe('The name of the rule').optional(),
		driver: z
			.enum(['active_campaign', 'huddle', 'webhook', 'webhooks_v2'])
			.describe(
				'The system the rule talks to. Rules that Zapier manages itself are left out of the API: you cannot create them here and they are not returned.',
			)
			.optional(),
		action_type: z
			.enum([
				'add_huddle_levels',
				'remove_huddle_levels',
				'call_webhook',
				'call_webhook_v2',
				'active_campaign_add_automation',
				'active_campaign_add_tags_to_contact',
				'active_campaign_subscribe_to_list',
				'active_campaign_unsubscribe_from_list',
				'active_campaign_remove_tags_from_contact',
				'active_campaign_set_field',
				'active_campaign_remove_automation',
			])
			.describe('The type of action to perform')
			.optional(),
		action_data: z
			.strictObject({
				level_ids: z
					.array(identifier)
					.describe(
						'The IDs of the levels to remove (only for memberships - huddle)',
					)
					.optional(),
				send_products: z
					.boolean()
					.describe('Whether to send products (only for webhooks)')
					.optional(),
				automation_id: identifier
					.describe(
						'The ID of the automation (only for email service providers)',
					)
					.optional(),
				field_id: identifier
					.describe('The ID of the field (only for email service providers)')
					.optional(),
				field_value: z
					.string()
					.describe('The value of the field (only for email service providers)')
					.optional(),
				hook_url: z
					.string()
					.describe('The webhook URL (for webhooks and Zapier)')
					.optional(),
				tags: z
					.array(z.string())
					.describe(
						'The tags associated with the action (only for email service providers)',
					)
					.optional(),
				list_id: identifier
					.describe('The ID of the list (only for email service providers)')
					.optional(),
				api_key: z
					.string()
					.describe(
						'The API key (you can use this field to verify if the webhook request is coming from Plug&Pay)',
					)
					.optional(),
			})
			.describe(
				'The data required for the action (expand to see all possible properties)',
			)
			.optional(),
		trigger_type: z
			.enum([
				'affiliate_accepted',
				'affiliate_denied',
				'affiliate_quit',
				'form_submitted',
				'installment_ended',
				'installment_started',
				'order_created',
				'order_invoice_created',
				'order_payment_completed',
				'order_payment_failed',
				'order_payment_initiated',
				'subscription_cancelled',
				'subscription_changed',
				'subscription_created',
				'subscription_ended',
			])
			.describe('The type of trigger to use')
			.optional(),
		condition_data: z
			.strictObject({
				product_id: z
					.array(identifier)
					.describe('The IDs of the products')
					.optional(),
				upsell_id: identifier.describe('The ID of the upsell').optional(),
				checkout_id: identifier.describe('The ID of the checkout').optional(),
				form_id: identifier.describe('The ID of the form').optional(),
				needs_consent: z
					.boolean()
					.describe('Whether consent is required')
					.optional(),
				product_tags: z
					.array(z.string())
					.describe('The tags associated with the product')
					.optional(),
				is_first: z
					.boolean()
					.describe('Whether it is the first occurrence')
					.optional(),
			})
			.describe(
				'The data required for the condition. For webhooks, this determines execution based on event type, subscription type, product ID, checkout ID, upsell ID, first-time status, and form ID.',
			)
			.optional(),
		readonly: z
			.boolean()
			.describe(
				'Determine whether this rule can be changed by users in the admin',
			)
			.optional(),
		deleted_at: z
			.string()
			.nullable()
			.describe('The date the rule was deleted (null if not deleted)')
			.optional(),
	}),
	'rules.delete': z.strictObject({ id: segment }),
	'promotions.list': z.strictObject({
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: affiliate_codes, bulk_codes, codes, product, products',
			)
			.optional(),
		product_id: identifier
			.describe('Filter promotions by product ID')
			.optional(),
		q: z.string().describe('Search query for promotion name').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Records per page, 25 by default')
			.optional(),
		page: z.number().int().min(1).describe('Page number, from 1').optional(),
	}),
	'promotions.create': z.strictObject({
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: affiliate_codes, bulk_codes, codes, product, products',
			)
			.optional(),
		code: z
			.strictObject({
				code: z
					.string()
					.max(30)
					.describe(
						'The promotion code (alphanumeric with dashes/underscores)',
					),
				starts_at: z
					.string()
					.nullable()
					.describe('When the code becomes active')
					.optional(),
				expires_at: z
					.string()
					.nullable()
					.describe('When the code expires (must be after starts_at)')
					.optional(),
			})
			.optional(),
		currency: z
			.string()
			.describe('Required when type is `fixed`. Currency code.')
			.optional(),
		is_recurring: z
			.boolean()
			.describe('Apply discount to recurring payments')
			.optional(),
		max_uses: z
			.number()
			.nullable()
			.describe('Maximum total uses (null = unlimited)')
			.optional(),
		min_amount: z
			.number()
			.min(0)
			.nullable()
			.describe('Minimum order amount required')
			.optional(),
		name: z.string().describe('Name of the promotion'),
		once_per_user: z
			.boolean()
			.describe('Limit to one use per customer')
			.optional(),
		per_item: z
			.boolean()
			.describe('Apply discount per item rather than per order')
			.optional(),
		product_id: identifier
			.nullable()
			.describe('Restrict to specific product (null = all products)')
			.optional(),
		type: z
			.enum(['fixed', 'free_product', 'free_shipping', 'percentage'])
			.describe('Type of promotion discount'),
		value: z.union([
			z
				.number()
				.min(0)
				.max(999999)
				.describe('Discount amount (for fixed or percentage types)'),
			z.number().describe('Product ID (for free_product type)'),
		]),
	}),
	'promotions.get': z.strictObject({
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: affiliate_codes, bulk_codes, codes, product, products',
			)
			.optional(),
		id: segment,
	}),
	'promotions.update': z.strictObject({
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: affiliate_codes, bulk_codes, codes, product, products',
			)
			.optional(),
		id: segment,
		code: z
			.strictObject({
				code: z
					.string()
					.max(30)
					.describe(
						'The promotion code (alphanumeric with dashes/underscores)',
					),
				starts_at: z
					.string()
					.nullable()
					.describe('When the code becomes active')
					.optional(),
				expires_at: z
					.string()
					.nullable()
					.describe('When the code expires (must be after starts_at)')
					.optional(),
			})
			.optional(),
		currency: z
			.string()
			.describe('Required when type is `fixed`. Currency code.')
			.optional(),
		is_recurring: z
			.boolean()
			.describe('Apply discount to recurring payments')
			.optional(),
		max_uses: z
			.number()
			.nullable()
			.describe('Maximum total uses (null = unlimited)')
			.optional(),
		min_amount: z
			.number()
			.min(0)
			.nullable()
			.describe('Minimum order amount required')
			.optional(),
		name: z.string().describe('Name of the promotion').optional(),
		once_per_user: z
			.boolean()
			.describe('Limit to one use per customer')
			.optional(),
		per_item: z
			.boolean()
			.describe('Apply discount per item rather than per order')
			.optional(),
		product_id: identifier
			.nullable()
			.describe('Restrict to specific product (null = all products)')
			.optional(),
		type: z
			.enum(['fixed', 'free_product', 'free_shipping', 'percentage'])
			.describe('Type of promotion discount')
			.optional(),
		value: z
			.union([
				z
					.number()
					.min(0)
					.max(999999)
					.describe('Discount amount (for fixed or percentage types)'),
				z.number().describe('Product ID (for free_product type)'),
			])
			.optional(),
	}),
	'promotions.delete': z.strictObject({ id: segment }),
	'subscriptions.list': z.strictObject({
		affiliate_id: identifier.optional(),
		billing_schedule_interval: z
			.enum(['monthly', 'yearly', 'quarterly'])
			.optional(),
		billing_schedule_latest_at: z
			.string()
			.describe('`yyyy-mm-dd`, with regex: `\\d{4}-\\d{2}-\\d{2}`.')
			.optional(),
		billing_schedule_next_at: z
			.string()
			.describe('`yyyy-mm-dd`, with regex: `\\d{4}-\\d{2}-\\d{2}`.')
			.optional(),
		country: z.string().describe('Format: `[A-Z]{2}`').optional(),
		has_duplicates: z
			.boolean()
			.describe(
				'Best-effort duplicate detection: subscriptions for which the same customer has another active one with the same product, type and billing cycle.',
			)
			.optional(),
		has_orders: z.boolean().optional(),
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: billing, cancellation_reason, commissions, events, history, meta, pricing, product, product_images, shipping_address, tags, trial, utm',
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Records per page, 25 by default')
			.optional(),
		price_min: z
			.number()
			.min(0)
			.describe(
				'Only subscriptions with at least this amount per cycle, excluding tax.',
			)
			.optional(),
		price_max: z
			.number()
			.min(0)
			.describe(
				'Only subscriptions with at most this amount per cycle, excluding tax.',
			)
			.optional(),
		since_cancelled_at: z
			.string()
			.describe(
				'Only subscriptions cancelled on or after this date. Format: `Y-m-d`.',
			)
			.optional(),
		until_cancelled_at: z
			.string()
			.describe(
				'Only subscriptions cancelled on or before this date. Format: `Y-m-d`.',
			)
			.optional(),
		mode: z
			.enum(['test', 'live', 'all'])
			.describe('Only orders created as test or only real orders.')
			.optional(),
		page: z.number().int().min(1).describe('Page number, from 1').optional(),
		product_id: identifier.optional(),
		product_group: z
			.string()
			.describe('Only subscriptions with a specific product group.')
			.optional(),
		q: z
			.string()
			.describe(
				"Search in: billing.firstname + ' ' + billing.lastname: contains billing.email: exact billing.company: contains id: exact product.title: contains product.sku: exact",
			)
			.optional(),
		since_created_at: z.string().optional(),
		status: z.enum(['active', 'cancelled', 'ended', 'inactive']).optional(),
		tag: z.string().optional(),
		type: z
			.string()
			.describe('One or more, separated by commas: subscription, installments')
			.optional(),
		until_created_at: z.string().optional(),
		direction: z
			.enum(['asc', 'desc'])
			.describe(
				'The direction of the list, which is always ordered by subscription id: `asc` returns the oldest subscription first.',
			)
			.optional(),
	}),
	'subscriptions.create': z.strictObject({
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: billing, cancellation_reason, commissions, events, history, meta, pricing, product, product_images, shipping_address, tags, trial, utm',
			)
			.optional(),
		mode: z.enum(['test', 'live']).optional(),
		billing: z
			.strictObject({
				address: z.strictObject({
					city: z.string().optional(),
					country: z
						.string()
						.describe('ISO 3166-1 Alpha-2 (with regex: `[A-Z]{2}`)'),
					street: z.string().optional(),
					housenumber: z.string().optional(),
					zipcode: z.string().optional(),
				}),
				contact: z.strictObject({
					company: z.string().optional(),
					email: z.string(),
					firstname: z.string(),
					lastname: z.string(),
					tax_exempt: z
						.enum(['reverse', 'none', 'unknown'])
						.describe('With reverse, all prices must be sent without tax.')
						.optional(),
					telephone: z.string().optional(),
					vat_id_number: z
						.string()
						.describe(
							'A tax identification number or VAT identification number.',
						)
						.optional(),
				}),
				payment_options: z
					.strictObject({
						customer_id: identifier.optional(),
						iban: z.string().optional(),
						mandate_id: identifier.optional(),
						name: z.string().optional(),
						type: z.enum(['manual', 'mail', 'mandate']).optional(),
					})
					.optional(),
				schedule: z.strictObject({
					interval: z.enum(['monthly', 'yearly', 'quarterly']),
					next_at: z.string().nullable(),
					remaining: z.number().nullable().optional(),
					termination_at: z.string().nullable().optional(),
				}),
			})
			.optional(),
		cancellation_reason: z
			.strictObject({
				id: identifier
					.nullable()
					.describe(
						'The ID of one of the cancellation reasons from `GET /cancellation-reasons`.',
					)
					.optional(),
				explanation: z
					.string()
					.max(255)
					.nullable()
					.describe(
						'A free-text explanation. Only allowed when `cancellation_reason.id` is 99 (other).',
					)
					.optional(),
			})
			.describe('The reason the subscription was cancelled.')
			.optional(),
		currency: z
			.enum(['EUR', 'USD', 'GBP'])
			.describe(
				'The ISO 4217 currency code representing the currency used to pay for the order',
			)
			.optional(),
		meta: z
			.record(z.string(), z.string())
			.describe(
				'Your own data to store with the subscription. Replaces the existing data.',
			)
			.optional(),
		pricing: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
				discounts: z
					.array(
						z.strictObject({
							amount: z.string().optional(),
							amount_with_tax: z.string().optional(),
							type: z
								.enum(['promotion', 'sale', 'tier', 'intro', 'trial'])
								.optional(),
						}),
					)
					.optional(),
				proration: z
					.strictObject({
						amount: z.string().optional(),
						amount_with_tax: z.string().optional(),
					})
					.describe(
						'The open credit of the subscription. It is settled with upcoming orders before any other payment method is used.',
					)
					.optional(),
				quantity: z.number().optional(),
				tax: z.strictObject({ id: identifier.optional() }).optional(),
				is_tax_included: z
					.boolean()
					.describe(
						'Show the prices on the invoice (above the total amount) including or excluding tax. Default when creating: `false` when using `amount`, `true` when using `amount_with_tax`, otherwise `is_tax_included` of the product.',
					)
					.optional(),
			})
			.optional(),
		source: z
			.enum([
				'admin',
				'api',
				'checkouts import',
				'recurring',
				'upgrade',
				'upsell',
			])
			.optional(),
		product: z.strictObject({ id: identifier.optional() }).optional(),
		shipping: z
			.strictObject({
				address: z
					.strictObject({
						city: z.string().optional(),
						country: z
							.string()
							.describe('ISO 3166-1 Alpha-2 (with regex: `[A-Z]{2}`)')
							.optional(),
						street: z.string().optional(),
						housenumber: z.string().optional(),
						zipcode: z.string().optional(),
					})
					.optional(),
			})
			.nullable()
			.describe(
				'The separate shipping (delivery) address, independent of the billing address. Send an `address` object to create or update it. Send `null` to remove the shipping address.',
			)
			.optional(),
		tags: z.array(z.string()).optional(),
		notifications: z
			.array(z.enum(['invoice']))
			.describe('An array of strings. Force certain notifications.')
			.optional(),
	}),
	'subscriptions.get': z.strictObject({
		id: segment,
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: billing, cancellation_reason, commissions, events, history, meta, pricing, product, product_images, shipping_address, tags, trial, utm',
			)
			.optional(),
	}),
	'subscriptions.update': z.strictObject({
		id: segment,
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: billing, cancellation_reason, commissions, events, history, meta, pricing, product, product_images, shipping_address, tags, trial, utm',
			)
			.optional(),
		billing: z
			.strictObject({
				address: z
					.strictObject({
						city: z.string().optional(),
						country: z
							.string()
							.describe('ISO 3166-1 Alpha-2 (with regex: `[A-Z]{2}`)')
							.optional(),
						street: z.string().optional(),
						housenumber: z.string().optional(),
						zipcode: z.string().optional(),
					})
					.optional(),
				contact: z
					.strictObject({
						company: z.string().optional(),
						email: z.string().optional(),
						firstname: z.string().optional(),
						lastname: z.string().optional(),
						tax_exempt: z
							.enum(['reverse', 'none', 'unknown'])
							.describe('With reverse, all prices must be sent without tax.')
							.optional(),
						telephone: z.string().optional(),
						vat_id_number: z
							.string()
							.describe(
								'A tax identification number or VAT identification number.',
							)
							.optional(),
					})
					.optional(),
				payment_options: z
					.strictObject({
						customer_id: identifier.optional(),
						iban: z.string().optional(),
						mandate_id: identifier.optional(),
						name: z.string().optional(),
						type: z.enum(['manual', 'mail', 'mandate']).optional(),
					})
					.optional(),
				schedule: z
					.strictObject({
						interval: z.enum(['monthly', 'yearly', 'quarterly']).optional(),
						next_at: z.string().nullable().optional(),
						remaining: z.number().nullable().optional(),
						termination_at: z.string().nullable().optional(),
					})
					.optional(),
			})
			.optional(),
		cancellation_reason: z
			.strictObject({
				id: identifier
					.nullable()
					.describe(
						'The ID of one of the cancellation reasons from `GET /cancellation-reasons`.',
					)
					.optional(),
				explanation: z
					.string()
					.max(255)
					.nullable()
					.describe(
						'A free-text explanation. Only allowed when `cancellation_reason.id` is 99 (other).',
					)
					.optional(),
			})
			.describe('The reason the subscription was cancelled.')
			.optional(),
		currency: z
			.enum(['EUR', 'USD', 'GBP'])
			.describe(
				'The ISO 4217 currency code representing the currency used to pay for the order',
			)
			.optional(),
		meta: z
			.record(z.string(), z.string())
			.describe(
				'Your own data to store with the subscription. Replaces the existing data.',
			)
			.optional(),
		pricing: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
				discounts: z
					.array(
						z.strictObject({
							amount: z.string().optional(),
							amount_with_tax: z.string().optional(),
							type: z
								.enum(['promotion', 'sale', 'tier', 'intro', 'trial'])
								.optional(),
						}),
					)
					.optional(),
				proration: z
					.strictObject({
						amount: z.string().optional(),
						amount_with_tax: z.string().optional(),
					})
					.describe(
						'The open credit of the subscription. It is settled with upcoming orders before any other payment method is used.',
					)
					.optional(),
				quantity: z.number().optional(),
				tax: z.strictObject({ id: identifier.optional() }).optional(),
				is_tax_included: z
					.boolean()
					.describe(
						'Show the prices on the invoice (above the total amount) including or excluding tax. Default when creating: `false` when using `amount`, `true` when using `amount_with_tax`, otherwise `is_tax_included` of the product.',
					)
					.optional(),
			})
			.optional(),
		source: z
			.enum([
				'admin',
				'api',
				'checkouts import',
				'recurring',
				'upgrade',
				'upsell',
			])
			.optional(),
		product: z.strictObject({ id: identifier.optional() }).optional(),
		shipping: z
			.strictObject({
				address: z
					.strictObject({
						city: z.string().optional(),
						country: z
							.string()
							.describe('ISO 3166-1 Alpha-2 (with regex: `[A-Z]{2}`)')
							.optional(),
						street: z.string().optional(),
						housenumber: z.string().optional(),
						zipcode: z.string().optional(),
					})
					.optional(),
			})
			.nullable()
			.describe(
				'The separate shipping (delivery) address, independent of the billing address. Send an `address` object to create or update it. Send `null` to remove the shipping address.',
			)
			.optional(),
		tags: z.array(z.string()).optional(),
	}),
	'subscriptions.delete': z.strictObject({
		id: segment,
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: billing, cancellation_reason, commissions, events, history, meta, pricing, product, product_images, shipping_address, tags, trial, utm',
			)
			.optional(),
	}),
	'subscriptions.cancel': z.strictObject({
		id: segment,
		termination_at: z.string().optional(),
		cancellation_reason_id: identifier
			.describe(
				"Optional reason for cancellation ID. Options: - 1: no_time - 2: pricing - 3: features - 4: service - 5: unsuccessful - 6: no_result - 7: trials - 99: other This must be provided if 'cancellation_reason' is provided.",
			)
			.optional(),
		cancellation_reason: z
			.string()
			.describe(
				"Optional textual description of the cancellation reason. This must only be provided if 'cancellation_reason_id' is provided.",
			)
			.optional(),
	}),
	'subscriptions.resume': z.strictObject({ id: segment }),
	'subscriptions.moveBillingDate': z.strictObject({
		id: segment,
		next_billing_date: z
			.string()
			.describe(
				'The new billing date. Format: `Y-m-d`. Cannot be in the past.',
			),
	}),
	'subscriptions.listComments': z.strictObject({ id: segment }),
	'subscriptions.addComment': z.strictObject({
		id: segment,
		value: z.string(),
	}),
	'taxRates.list': z.strictObject({
		country: z
			.string()
			.describe(
				'ISO 3166-1 Alpha-2. When left out, the tax country of your shop is used.',
			)
			.optional(),
	}),
	'countries.list': z.strictObject({
		include: z
			.string()
			.describe('Extra parts, separated by commas: tax_rates')
			.optional(),
		is_supported: z
			.boolean()
			.describe('Only countries that Plug&Pay does or does not support.')
			.optional(),
		popular: z
			.boolean()
			.describe('Return only the most used countries. `false` has no effect.')
			.optional(),
		tax_type: z
			.enum(['eu_vat'])
			.describe('Only countries with a specific tax type.')
			.optional(),
	}),
	'checkouts.list': z.strictObject({
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: active_pricing, checkout_pricing, confirmation, countdown, custom_fields, media, order_bumps, order_bumps_pricing, order_bumps_tos, payment_button_settings, popups, pricing_strategy,',
			)
			.optional(),
		direction: z
			.enum(['asc', 'desc'])
			.describe('The direction to sort in.')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Records per page, 25 by default')
			.optional(),
		not_in_active_split_test: z
			.boolean()
			.describe('Leave out checkouts that take part in a running split test.')
			.optional(),
		pages_page_id: identifier
			.describe('The id of the page to filter the checkouts by')
			.optional(),
		page: z.number().int().min(1).describe('Page number, from 1').optional(),
		product_id: identifier
			.describe('Only checkouts that sell a specific product.')
			.optional(),
		q: z
			.string()
			.max(255)
			.describe(
				'Search in the name and slug of the checkout, and in the title of its product. Typo-tolerant.',
			)
			.optional(),
		sort: z
			.enum(['conversion', 'name', 'product', 'views'])
			.describe('Field to sort by')
			.optional(),
		status: z
			.enum(['active', 'deleted', 'expired', 'inactive'])
			.describe('Only checkouts with a specific status.')
			.optional(),
		upsell_page_id: identifier
			.describe('Only checkouts that are linked to a specific upsell page.')
			.optional(),
	}),
	'checkouts.create': z.strictObject({
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: active_pricing, checkout_pricing, confirmation, countdown, custom_fields, media, order_bumps, order_bumps_pricing, order_bumps_tos, payment_button_settings, popups, pricing_strategy,',
			)
			.optional(),
		name: z.string().optional(),
		product: z.strictObject({ id: identifier.optional() }).optional(),
		pricing: z
			.strictObject({
				discount_type: z
					.enum(['promotion', 'sale', 'tier', 'intro', 'trial'])
					.nullable()
					.optional(),
				is_tax_included: z
					.boolean()
					.describe('Whether the prices are shown including tax.')
					.optional(),
				prices: z
					.array(
						z.strictObject({
							first: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.nullable()
								.describe(
									'This determined the price of the first order. Only possible if product type is `subscription`. Set to `null` to stop using `first`.',
								)
								.optional(),
							interval: z
								.enum(['monthly', 'yearly', 'quarterly'])
								.describe('Required if product type is Subscription')
								.optional(),
							is_suggested: z
								.boolean()
								.describe(
									'If more than one price is offered, the price will receive more attention in the checkout.',
								)
								.optional(),
							nr_of_cycles: z
								.number()
								.describe(
									'Number of installments. An order is created for each installment.',
								)
								.optional(),
							original: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.nullable()
								.describe(
									'This is the price that will indicate what the original amount would be without the discount. This value has no effect or calculations and will usually be shown small and crossed out.',
								)
								.optional(),
							regular: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.describe(
									'This is the value that determines the amount of the product. Only discounts (except `original`) can override this value.',
								)
								.optional(),
							tiers: z
								.array(
									z.strictObject({
										amount: z.string().optional(),
										amount_with_tax: z.string().optional(),
										quantity: z.number().optional(),
									}),
								)
								.describe(
									'Determine a different amount if more products are purchased.',
								)
								.optional(),
						}),
					)
					.optional(),
				shipping: z
					.strictObject({
						amount: z
							.string()
							.nullable()
							.describe(
								'Default shipping costs excluding tax (the `country_code: null` row), or `null` when no shipping applies. Kept for backwards compatibility; prefer `profile_rows`.',
							)
							.optional(),
						amount_with_tax: z
							.string()
							.nullable()
							.describe(
								'Default shipping costs including tax, or `null` when no shipping applies. Kept for backwards compatibility; prefer `profile_rows`.',
							)
							.optional(),
						profile_id: identifier
							.nullable()
							.describe(
								'The shipping profile applied to this product, or `null` when a single amount is set directly on the product.',
							)
							.optional(),
						profile_rows: z
							.array(
								z.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
									country_code: z
										.string()
										.nullable()
										.describe(
											'ISO 3166-1 alpha-2 country code, or `null` for the default row.',
										)
										.optional(),
								}),
							)
							.describe(
								'Shipping costs per country. The row with `country_code: null` is the default and is always present; a row with a country code overrides the default for that country.',
							)
							.optional(),
					})
					.describe(
						'Shipping costs for the product. When shipping applies, `profile_rows` contains a default row (`country_code: null`) and any deviating country rows in addition.',
					)
					.optional(),
				tax: z
					.strictObject({
						rate: z.strictObject({ id: identifier.optional() }).optional(),
						profile: z
							.strictObject({
								is_editable: z.boolean().optional(),
								label: z.string().optional(),
								rates: z.array(z.record(z.string(), open)).optional(),
							})
							.optional(),
					})
					.optional(),
				trial: z
					.strictObject({
						amount: z.string().optional(),
						amount_with_tax: z.string().optional(),
						duration: z
							.number()
							.describe('The number of days for which the discount applies')
							.optional(),
					})
					.optional(),
			})
			.optional(),
	}),
	'checkouts.get': z.strictObject({
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: active_pricing, checkout_pricing, confirmation, countdown, custom_fields, media, order_bumps, order_bumps_pricing, order_bumps_tos, payment_button_settings, popups, pricing_strategy,',
			)
			.optional(),
		id: segment,
	}),
	'checkouts.update': z.strictObject({
		include: z
			.string()
			.describe(
				'Extra parts, separated by commas: active_pricing, checkout_pricing, confirmation, countdown, custom_fields, media, order_bumps, order_bumps_pricing, order_bumps_tos, payment_button_settings, popups, pricing_strategy,',
			)
			.optional(),
		id: segment,
		confirmation: z
			.strictObject({
				type: z.enum(['default', 'page', 'pages_page', 'url']).optional(),
				id: identifier
					.nullable()
					.describe(
						'Required when `type` is `page` or `pages_page`; not allowed for the other types.',
					)
					.optional(),
				url: z
					.string()
					.nullable()
					.describe(
						'Required when `type` is `url`; not allowed for the other types.',
					)
					.optional(),
			})
			.describe('The page the customer is sent to after the purchase.')
			.optional(),
		is_active: z
			.boolean()
			.describe(
				'A checkout can only be activated when its product has a valid price.',
			)
			.optional(),
		is_blueprint: z
			.boolean()
			.describe('Whether the checkout serves as a blueprint for new checkouts.')
			.optional(),
		is_pwyw: z
			.boolean()
			.describe('Let the customer choose the amount themselves.')
			.optional(),
		name: z.string().max(100).optional(),
		pricing: z
			.strictObject({
				is_tax_included: z
					.boolean()
					.describe(
						'Show the prices on the invoice (above the total amount) including or excluding tax. Default when creating: `false` when using `amount`, `true` when using `amount_with_tax`.',
					)
					.optional(),
				prices: z
					.array(
						z.strictObject({
							first: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.nullable()
								.describe(
									'This determined the price of the first order. Only possible if product type is `subscription`. Set to `null` to stop using `first`.',
								)
								.optional(),
							interval: z
								.enum(['monthly', 'yearly', 'quarterly'])
								.describe('Required if product type is Subscription')
								.optional(),
							is_suggested: z
								.boolean()
								.describe(
									'If more than one price is offered, the price will receive more attention in the checkout.',
								)
								.optional(),
							nr_of_cycles: z
								.number()
								.describe(
									'Number of installments. An order is created for each installment.',
								)
								.optional(),
							original: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.nullable()
								.describe(
									'This is the price that will indicate what the original amount would be without the discount. This value has no effect or calculations and will usually be shown small and crossed out.',
								)
								.optional(),
							regular: z
								.strictObject({
									amount: z.string().optional(),
									amount_with_tax: z.string().optional(),
								})
								.describe(
									'This is the value that determines the amount of the product. Only discounts (except `original`) can override this value.',
								)
								.optional(),
							tiers: z
								.array(
									z
										.strictObject({
											amount: z.string().optional(),
											amount_with_tax: z.string().optional(),
											quantity: z.number().optional(),
										})
										.describe('Send only one of amount and amount_with_tax'),
								)
								.describe(
									'Determine a different amount if more products are purchased.',
								)
								.optional(),
						}),
					)
					.optional(),
				shipping: z
					.strictObject({
						profile_id: identifier
							.nullable()
							.describe(
								'Links a shipping profile (must belong to the tenant). Requires the shipping profiles feature to be enabled. Takes precedence over `amount` / `amount_with_tax`. Use `null` to detach the profile.',
							)
							.optional(),
						amount: z
							.string()
							.describe(
								'Single shipping amount excluding tax. Mutually exclusive with `amount_with_tax`.',
							)
							.optional(),
						amount_with_tax: z
							.string()
							.describe(
								'Single shipping amount including tax. Mutually exclusive with `amount`.',
							)
							.optional(),
					})
					.describe(
						'Shipping costs for a physical product. Either link a shipping profile via `profile_id`, or set a single amount via `amount` / `amount_with_tax` (mutually exclusive). Only applies to physical products.',
					)
					.optional(),
				tax: z
					.strictObject({
						rate: z.strictObject({ id: identifier.optional() }).optional(),
						profile: z
							.strictObject({
								is_editable: z.boolean().optional(),
								label: z.string().optional(),
								rates: z.array(z.record(z.string(), open)).optional(),
							})
							.optional(),
					})
					.describe('Send only one of rate and profile')
					.optional(),
				trial: z
					.strictObject({
						amount: z.string().optional(),
						amount_with_tax: z.string().optional(),
						duration: z
							.number()
							.describe('The number of days for which the discount applies')
							.optional(),
					})
					.describe('Send only one of amount and amount_with_tax')
					.optional(),
			})
			.optional(),
		product: z.strictObject({ id: identifier.optional() }).optional(),
		pwyw: z
			.strictObject({
				description: z.string().max(150).nullable().optional(),
				highlighted_label: z.string().nullable().optional(),
				highlighted_preset: z.number().min(0).nullable().optional(),
				max_price: z
					.number()
					.min(0)
					.max(10000)
					.nullable()
					.describe('Must be higher than `minimum_price`.')
					.optional(),
				minimum_price: z.number().min(0).max(10000).nullable().optional(),
				preset_colors: z.array(z.string()).max(4).nullable().optional(),
				preset_nudges: z
					.array(z.string().nullable())
					.max(4)
					.nullable()
					.optional(),
				presets: z.array(z.number().min(0)).optional(),
				show_input: z.boolean().optional(),
				show_median: z.boolean().optional(),
				show_median_threshold: z
					.number()
					.min(0)
					.max(10000)
					.nullable()
					.optional(),
				show_presets: z.boolean().optional(),
				show_slider: z.boolean().optional(),
				show_smiley: z.boolean().optional(),
				title: z.string().max(50).nullable().optional(),
			})
			.describe(
				'The pay-what-you-want settings. Only meaningful in combination with `is_pwyw`.',
			)
			.optional(),
		settings: z
			.strictObject({
				max_quantity: z.number().min(1).max(999).nullable().optional(),
			})
			.optional(),
		slug: z.string().optional(),
		template: z.strictObject({ id: identifier.optional() }).optional(),
	}),
	'checkouts.delete': z.strictObject({ id: segment }),
	'checkoutPrices.list': z.strictObject({ checkout_id: segment }),
	'checkoutPrices.create': z.strictObject({
		checkout_id: segment,
		first: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.nullable()
			.describe(
				'This determined the price of the first order. Only possible if product type is `subscription`. Set to `null` to stop using `first`.',
			)
			.optional(),
		interval: z
			.enum(['monthly', 'yearly', 'quarterly'])
			.describe('Required if product type is Subscription')
			.optional(),
		is_suggested: z
			.boolean()
			.describe(
				'If more than one price is offered, the price will receive more attention in the checkout.',
			)
			.optional(),
		nr_of_cycles: z
			.number()
			.describe(
				'Number of installments. An order is created for each installment.',
			)
			.optional(),
		original: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.nullable()
			.describe(
				'This is the price that will indicate what the original amount would be without the discount. This value has no effect or calculations and will usually be shown small and crossed out.',
			)
			.optional(),
		regular: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.describe(
				'This is the value that determines the amount of the product. Only discounts (except `original`) can override this value.',
			),
		tiers: z
			.array(
				z
					.strictObject({
						amount: z.string().optional(),
						amount_with_tax: z.string().optional(),
						quantity: z.number().optional(),
					})
					.describe('Send only one of amount and amount_with_tax'),
			)
			.describe('Determine a different amount if more products are purchased.')
			.optional(),
	}),
	'checkouts.copy': z.strictObject({ checkout_id: segment }),
	'checkouts.restore': z.strictObject({ checkout_id: segment }),
	'checkoutPrices.get': z.strictObject({
		checkout_id: segment,
		price_id: segment.describe(
			'Price ID from checkoutPrices.list, not a price of the product',
		),
	}),
	'checkoutPrices.update': z.strictObject({
		checkout_id: segment,
		price_id: segment.describe(
			'Price ID from checkoutPrices.list, not a price of the product',
		),
		first: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.nullable()
			.describe(
				'This determined the price of the first order. Only possible if product type is `subscription`. Set to `null` to stop using `first`.',
			)
			.optional(),
		interval: z
			.enum(['monthly', 'yearly', 'quarterly'])
			.describe('Required if product type is Subscription')
			.optional(),
		is_suggested: z
			.boolean()
			.describe(
				'If more than one price is offered, the price will receive more attention in the checkout.',
			)
			.optional(),
		nr_of_cycles: z
			.number()
			.describe(
				'Number of installments. An order is created for each installment.',
			)
			.optional(),
		original: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.nullable()
			.describe(
				'This is the price that will indicate what the original amount would be without the discount. This value has no effect or calculations and will usually be shown small and crossed out.',
			)
			.optional(),
		regular: z
			.strictObject({
				amount: z.string().optional(),
				amount_with_tax: z.string().optional(),
			})
			.describe(
				'This is the value that determines the amount of the product. Only discounts (except `original`) can override this value.',
			)
			.optional(),
		tiers: z
			.array(
				z
					.strictObject({
						amount: z.string().optional(),
						amount_with_tax: z.string().optional(),
						quantity: z.number().optional(),
					})
					.describe('Send only one of amount and amount_with_tax'),
			)
			.describe('Determine a different amount if more products are purchased.')
			.optional(),
	}),
	'checkoutPrices.delete': z.strictObject({
		checkout_id: segment,
		price_id: segment.describe(
			'Price ID from checkoutPrices.list, not a price of the product',
		),
	}),
	'checkoutPrices.listStates': z.strictObject({
		checkout_id: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Records per page, 25 by default')
			.optional(),
		page: z.number().int().min(1).describe('Page number, from 1').optional(),
		activates_after: z
			.string()
			.describe(
				'Only price snapshots that activate on or after this moment. Read in the timezone of your shop.',
			)
			.optional(),
		activates_before: z
			.string()
			.describe(
				'Only price snapshots that activate on or before this moment, read in the timezone of your shop. Defaults to now, so future snapshots are left out unless you pass a date in the future.',
			)
			.optional(),
	}),
	'checkoutContent.getCountdown': z.strictObject({ id: segment }),
	'checkoutContent.setCountdown': z.strictObject({
		id: segment,
		type: z
			.enum(['evergreen', 'date'])
			.nullable()
			.describe(
				'`evergreen` restarts per visitor, `date` counts down to a fixed moment.',
			)
			.optional(),
		enabled: z.boolean().nullable().optional(),
		days: z.number().min(0).nullable().optional(),
		hours: z.number().min(0).max(720).nullable().optional(),
		minutes: z.number().min(0).max(59).nullable().optional(),
		deadline_at: z
			.string()
			.nullable()
			.describe(
				'Required when `type` is `date`, not allowed when `type` is `evergreen`. Format `Y-m-d H:i:s`, must be in the future.',
			)
			.optional(),
		deadline_text: z.string().nullable().optional(),
		action: z
			.enum(['nothing', 'disable', 'forward'])
			.nullable()
			.describe('What happens when the countdown reaches zero.')
			.optional(),
		redirect_url: z
			.string()
			.nullable()
			.describe('Required when `action` is `forward`.')
			.optional(),
	}),
	'checkoutContent.getValueStack': z.strictObject({ id: segment }),
	'checkoutContent.setValueStack': z.strictObject({
		id: segment,
		stack: z
			.array(
				z.strictObject({
					label: z.string().min(3).max(100),
					amount: z.number().min(1),
				}),
			)
			.min(2)
			.max(10)
			.optional(),
		display_savings: z
			.enum(['percentage', 'amount'])
			.nullable()
			.describe('How the difference with the actual price is shown.')
			.optional(),
	}),
	'checkoutContent.listMedia': z.strictObject({ id: segment }),
	'checkoutContent.linkMedia': z.strictObject({
		id: segment,
		media_ids: z.array(
			z.strictObject({
				media_id: identifier.describe(
					'The ID of the file from the Media endpoints.',
				),
				relation_type: z
					.string()
					.describe('Where on the checkout the file is used.'),
				immutable: z
					.boolean()
					.describe('Whether the file may no longer be replaced.')
					.optional(),
			}),
		),
	}),
	'checkoutContent.unlinkMedia': z.strictObject({
		id: segment,
		mediaIdentifier: segment,
	}),
	'checkoutContent.setPaymentButtonText': z.strictObject({
		id: segment,
		use_microcopy: z.boolean(),
		microcopy_style: z.string(),
		microcopies: z
			.array(
				z.strictObject({
					id: identifier
						.describe(
							'Send the id of an existing line to update it; leave it out to add a new one.',
						)
						.optional(),
					title: z.string().min(1).max(55).optional(),
					description: z.string().min(1).max(150),
					icon: z.string().max(25).nullable().optional(),
				}),
			)
			.describe('Required when `use_microcopy` is `true`.')
			.optional(),
	}),
	'checkoutPrices.getStrategy': z.strictObject({ id: segment }),
	'checkoutPrices.deleteStrategy': z.strictObject({ id: segment }),
	'checkoutContent.applyTheme': z.strictObject({
		checkout_id: identifier,
		theme_id: identifier,
	}),
	'checkoutContent.getHeader': z.strictObject({ id: segment }),
	'checkoutContent.setHeader': z.strictObject({
		id: segment,
		title: z.string().optional(),
		description: z.string().optional(),
	}),
	'checkoutContent.getSellingPoints': z.strictObject({ id: segment }),
	'checkoutContent.setSellingPoints': z.strictObject({
		id: segment,
		title: z.string().optional(),
		description: z.string().optional(),
		points: z.array(z.string()).optional(),
	}),
	'checkoutContent.getVideos': z.strictObject({ id: segment }),
	'checkoutContent.setVideo': z.strictObject({
		id: segment,
		video_url: z.string().optional(),
	}),
	'checkoutContent.getButton': z.strictObject({ id: segment }),
	'checkoutContent.setButton': z.strictObject({
		id: segment,
		button: z
			.strictObject({
				text: z.string().optional(),
				color: z.string().optional(),
			})
			.optional(),
		warranty: z
			.strictObject({
				title: z.string().optional(),
				description: z.string().optional(),
			})
			.optional(),
	}),
	'checkoutContent.listTestimonials': z.strictObject({ id: segment }),
	'checkoutContent.saveTestimonial': z.strictObject({
		id: segment,
		image: z
			.string()
			.nullable()
			.describe('The legacy image reference. Use `media_id` instead.')
			.optional(),
		is_featured: z.boolean().nullable().optional(),
		media_id: identifier
			.nullable()
			.describe(
				'The ID of the file from the Media endpoints. Send `null` to remove the photo.',
			)
			.optional(),
		name: z.string().optional(),
		position: z.number().int().min(0).max(3).nullable().optional(),
		text: z.string().nullable().optional(),
	}),
	'orderBumps.list': z.strictObject({ id: segment }),
	'orderBumps.update': z.strictObject({
		id: segment,
		bump_id: identifier.describe('ID of the extra offer from orderBumps.list'),
		border_color: z.string().optional(),
		description: z.string().optional(),
		is_popup_reminder: z.boolean().optional(),
		product_id: identifier.optional(),
		title: z.string().optional(),
	}),
	'orderBumps.create': z.strictObject({
		id: segment,
		border_color: z.string().optional(),
		description: z.string().optional(),
		product_id: identifier.optional(),
		title: z.string().optional(),
		image_id: identifier
			.nullable()
			.describe('ID of an uploaded image')
			.optional(),
	}),
	'checkoutContent.listMediaRelationTypes': z.strictObject({ id: segment }),
} as const;

export const plugandpayEndpointOutputSchemas = {
	'products.list': z.looseObject({
		data: z.array(Product),
		meta: Meta.nullish(),
		links: Links.nullish(),
	}),
	'products.create': z.looseObject({ data: Product.nullish() }),
	'products.get': z.looseObject({ data: Product }),
	'products.update': z.looseObject({ data: Product.nullish() }),
	'products.editDetails': z.looseObject({ data: Product.nullish() }),
	'products.delete': z.null(),
	'products.copy': z.looseObject({ data: Product.nullish() }),
	'productPrices.list': z.looseObject({
		data: z.array(Price),
		links: Links.nullish(),
		meta: Meta.nullish(),
	}),
	'productPrices.create': z.looseObject({ data: Price.nullish() }),
	'productPrices.get': z.looseObject({ data: Price }),
	'productPrices.update': z.looseObject({ data: Price.nullish() }),
	'productPrices.delete': z.null(),
	'orders.list': z.looseObject({
		data: z.array(Order),
		links: Links.nullish(),
		meta: Meta.nullish(),
	}),
	'orders.create': z.looseObject({ data: Order.nullish() }),
	'orders.get': z.looseObject({ data: Order }),
	'orders.update': z.looseObject({ data: Order.nullish() }),
	'orders.setTags': z.looseObject({ data: Order.nullish() }),
	'orders.delete': z.null(),
	'orders.getPayment': z.looseObject({ data: Payment }),
	'orders.setPaymentStatus': z.looseObject({ data: Payment.nullish() }),
	'orders.refund': open.nullable(),
	'orders.listComments': z.looseObject({ data: z.array(Comment) }),
	'orders.addComment': z.looseObject({ data: Comment.nullish() }),
	'rules.create': z.looseObject({
		data: z
			.looseObject({
				name: z.string().nullish(),
				driver: z.string().nullish(),
				action_type: z.string().nullish(),
				action_data: z
					.looseObject({
						level_ids: z.array(value).nullish(),
						send_products: z.boolean().nullish(),
						automation_id: value.nullish(),
						field_id: value.nullish(),
						field_value: z.string().nullish(),
						hook_url: z.string().nullish(),
						tags: z.array(z.string()).nullish(),
						list_id: value.nullish(),
					})
					.nullish(),
				trigger_type: z.string().nullish(),
				condition_data: z
					.looseObject({
						product_id: z.array(value).nullish(),
						upsell_id: value.nullish(),
						checkout_id: value.nullish(),
						form_id: value.nullish(),
						needs_consent: z.boolean().nullish(),
						product_tags: z.array(z.string()).nullish(),
						is_first: z.boolean().nullish(),
					})
					.nullish(),
				id: value.nullish(),
				readonly: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
			})
			.nullish(),
	}),
	'rules.list': z.looseObject({
		data: z.array(
			z.looseObject({
				name: z.string().nullish(),
				driver: z.string().nullish(),
				action_type: z.string().nullish(),
				action_data: z
					.looseObject({
						level_ids: z.array(value).nullish(),
						send_products: z.boolean().nullish(),
						automation_id: value.nullish(),
						field_id: value.nullish(),
						field_value: z.string().nullish(),
						hook_url: z.string().nullish(),
						tags: z.array(z.string()).nullish(),
						list_id: value.nullish(),
					})
					.nullish(),
				trigger_type: z.string().nullish(),
				condition_data: z
					.looseObject({
						product_id: z.array(value).nullish(),
						upsell_id: value.nullish(),
						checkout_id: value.nullish(),
						form_id: value.nullish(),
						needs_consent: z.boolean().nullish(),
						product_tags: z.array(z.string()).nullish(),
						is_first: z.boolean().nullish(),
					})
					.nullish(),
				id: value.nullish(),
				readonly: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
			}),
		),
	}),
	'rules.get': z.looseObject({
		data: z.looseObject({
			name: z.string().nullish(),
			driver: z.string().nullish(),
			action_type: z.string().nullish(),
			action_data: z
				.looseObject({
					level_ids: z.array(value).nullish(),
					send_products: z.boolean().nullish(),
					automation_id: value.nullish(),
					field_id: value.nullish(),
					field_value: z.string().nullish(),
					hook_url: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					list_id: value.nullish(),
				})
				.nullish(),
			trigger_type: z.string().nullish(),
			condition_data: z
				.looseObject({
					product_id: z.array(value).nullish(),
					upsell_id: value.nullish(),
					checkout_id: value.nullish(),
					form_id: value.nullish(),
					needs_consent: z.boolean().nullish(),
					product_tags: z.array(z.string()).nullish(),
					is_first: z.boolean().nullish(),
				})
				.nullish(),
			id: value.nullish(),
			readonly: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
		}),
	}),
	'rules.update': z.looseObject({
		data: z
			.looseObject({
				name: z.string().nullish(),
				driver: z.string().nullish(),
				action_type: z.string().nullish(),
				action_data: z
					.looseObject({
						level_ids: z.array(value).nullish(),
						send_products: z.boolean().nullish(),
						automation_id: value.nullish(),
						field_id: value.nullish(),
						field_value: z.string().nullish(),
						hook_url: z.string().nullish(),
						tags: z.array(z.string()).nullish(),
						list_id: value.nullish(),
					})
					.nullish(),
				trigger_type: z.string().nullish(),
				condition_data: z
					.looseObject({
						product_id: z.array(value).nullish(),
						upsell_id: value.nullish(),
						checkout_id: value.nullish(),
						form_id: value.nullish(),
						needs_consent: z.boolean().nullish(),
						product_tags: z.array(z.string()).nullish(),
						is_first: z.boolean().nullish(),
					})
					.nullish(),
				id: value.nullish(),
				readonly: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
			})
			.nullish(),
	}),
	'rules.delete': z.null(),
	'promotions.list': z.looseObject({
		data: z.array(Promotion),
		meta: Meta.nullish(),
		links: Links.nullish(),
	}),
	'promotions.create': z.looseObject({ data: Promotion.nullish() }),
	'promotions.get': z.looseObject({ data: Promotion }),
	'promotions.update': z.looseObject({ data: Promotion.nullish() }),
	'promotions.delete': z.null(),
	'subscriptions.list': z.looseObject({
		data: z.array(Subscription),
		meta: Meta.nullish(),
		links: Links.nullish(),
	}),
	'subscriptions.create': z.looseObject({ data: Subscription.nullish() }),
	'subscriptions.get': z.looseObject({ data: Subscription }),
	'subscriptions.update': z.looseObject({ data: Subscription.nullish() }),
	'subscriptions.delete': z.null(),
	'subscriptions.cancel': z.looseObject({ data: Subscription.nullish() }),
	'subscriptions.resume': z.looseObject({ data: Subscription.nullish() }),
	'subscriptions.moveBillingDate': open.nullable(),
	'subscriptions.listComments': z.looseObject({ data: z.array(Comment) }),
	'subscriptions.addComment': z.looseObject({ data: Comment.nullish() }),
	'taxRates.list': z.looseObject({ data: z.array(Tax_rate) }),
	'countries.list': z.looseObject({ data: z.array(Country) }),
	'checkouts.list': z.looseObject({
		data: z.array(Checkout),
		links: Links.nullish(),
		meta: Meta.nullish(),
	}),
	'checkouts.create': z.looseObject({ data: Checkout.nullish() }),
	'checkouts.get': z.looseObject({ data: Checkout }),
	'checkouts.update': z.looseObject({ data: Checkout.nullish() }),
	'checkouts.delete': open.nullable(),
	'checkoutPrices.list': z.looseObject({
		data: z.array(Price),
		links: Links.nullish(),
		meta: Meta.nullish(),
	}),
	'checkoutPrices.create': z.looseObject({ data: Price.nullish() }),
	'checkouts.copy': z.looseObject({ data: Checkout.nullish() }),
	'checkouts.restore': open.nullable(),
	'checkoutPrices.get': z.looseObject({ data: Price }),
	'checkoutPrices.update': z.looseObject({ data: Price.nullish() }),
	'checkoutPrices.delete': z.null(),
	'checkoutPrices.listStates': z.looseObject({
		data: z.array(Pricing_state),
		links: Links.nullish(),
		meta: Meta.nullish(),
	}),
	'checkoutContent.getCountdown': z.looseObject({ data: z.array(Countdown) }),
	'checkoutContent.setCountdown': z.looseObject({ data: Countdown.nullish() }),
	'checkoutContent.getValueStack': z.looseObject({
		data: z.array(Value_stack),
	}),
	'checkoutContent.setValueStack': z.looseObject({
		data: Value_stack.nullish(),
	}),
	'checkoutContent.listMedia': z.looseObject({
		data: z.array(z.record(z.string(), open)),
	}),
	'checkoutContent.linkMedia': open.nullable(),
	'checkoutContent.unlinkMedia': z.null(),
	'checkoutContent.setPaymentButtonText': open.nullable(),
	'checkoutPrices.getStrategy': z.looseObject({ data: open.optional() }),
	'checkoutPrices.deleteStrategy': z.null(),
	'checkoutContent.applyTheme': z.looseObject({
		message: z.string().nullish(),
	}),
	'checkoutContent.getHeader': z.looseObject({
		data: z.looseObject({
			title: z.string().nullish(),
			description: z.string().nullish(),
		}),
	}),
	'checkoutContent.setHeader': z.looseObject({
		data: z
			.looseObject({
				title: z.string().nullish(),
				description: z.string().nullish(),
			})
			.nullish(),
	}),
	'checkoutContent.getSellingPoints': z.looseObject({
		data: z.array(
			z.looseObject({
				title: z.string().nullish(),
				description: z.string().nullish(),
				points: z.array(z.string()).nullish(),
			}),
		),
	}),
	'checkoutContent.setSellingPoints': z.looseObject({
		data: z
			.looseObject({
				title: z.string().nullish(),
				description: z.string().nullish(),
				points: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	'checkoutContent.getVideos': z.looseObject({
		data: z.array(
			z.looseObject({
				id: value.nullish(),
				created_at: z.string().nullish(),
				embed_url: open.nullish(),
				external_id: open.nullish(),
				min_playback_time: open.nullish(),
				platform: open.nullish(),
				thumbnail_path: open.nullish(),
				updated_at: z.string().nullish(),
				video_id: open.nullish(),
				video_url: z.string().nullish(),
			}),
		),
	}),
	'checkoutContent.setVideo': z.looseObject({
		data: z
			.looseObject({
				id: value.nullish(),
				created_at: z.string().nullish(),
				embed_url: open.nullish(),
				external_id: open.nullish(),
				min_playback_time: open.nullish(),
				platform: open.nullish(),
				thumbnail_path: open.nullish(),
				updated_at: z.string().nullish(),
				video_id: open.nullish(),
				video_url: z.string().nullish(),
			})
			.nullish(),
	}),
	'checkoutContent.getButton': z.looseObject({
		data: z.array(
			z.looseObject({
				button: z
					.looseObject({
						color: z.string().nullish(),
						text: z.string().nullish(),
					})
					.nullish(),
				warranty: z
					.looseObject({
						description: z.string().nullish(),
						title: z.string().nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'checkoutContent.setButton': z.looseObject({
		button: z
			.looseObject({ color: z.string().nullish(), text: z.string().nullish() })
			.nullish(),
		warranty: z
			.looseObject({
				description: z.string().nullish(),
				title: z.string().nullish(),
			})
			.nullish(),
	}),
	'checkoutContent.listTestimonials': z.looseObject({
		data: z.array(
			z.looseObject({
				id: value.nullish(),
				name: z.string().nullish(),
				text: z.string().nullish(),
				upload: z.record(z.string(), open).nullish(),
				media: z.record(z.string(), open).nullish(),
				is_featured: z.boolean().nullish(),
			}),
		),
	}),
	'checkoutContent.saveTestimonial': z.looseObject({
		id: value.nullish(),
		name: z.string().nullish(),
		text: z.string().nullish(),
		upload: open.nullish(),
		media: open.nullish(),
		is_featured: z.boolean().nullish(),
	}),
	'orderBumps.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: value.nullish(),
				checkout_id: value.nullish(),
				checkout_name: z.string().nullish(),
				border_color: z.string().nullish(),
				description: z.string().nullish(),
				image: open.nullish(),
				is_popup_reminder: z.boolean().nullish(),
				product_id: value.nullish(),
				product_title: z.string().nullish(),
				title: z.string().nullish(),
			}),
		),
	}),
	'orderBumps.update': z.looseObject({
		data: z
			.looseObject({
				id: value.nullish(),
				checkout_id: value.nullish(),
				checkout_name: z.string().nullish(),
				border_color: z.string().nullish(),
				description: z.string().nullish(),
				image: open.nullish(),
				is_popup_reminder: z.boolean().nullish(),
				product_id: value.nullish(),
				product_title: z.string().nullish(),
				title: z.string().nullish(),
			})
			.nullish(),
	}),
	'orderBumps.create': z.looseObject({
		data: z
			.looseObject({
				id: value.nullish(),
				checkout_id: value.nullish(),
				checkout_name: z.string().nullish(),
				border_color: z.string().nullish(),
				description: z.string().nullish(),
				image: open.nullish(),
				is_popup_reminder: z.boolean().nullish(),
				product_id: value.nullish(),
				product_title: z.string().nullish(),
				title: z.string().nullish(),
			})
			.nullish(),
	}),
	'checkoutContent.listMediaRelationTypes': open,
} as const;
