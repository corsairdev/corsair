import { z } from 'zod';

const identifier = z.union([z.string().min(1), z.number().int()]);
// One path segment: refuse only what could change the route.
const segment = z
	.union([z.string().min(1), z.number().int()])
	.refine(
		(v) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(v)),
		'Use a single ID',
	);
const value = z.union([z.string(), z.number()]);
// SamCart can send amounts as numbers or as text.
const numeric = z.union([z.number(), z.string()]);

const Booking = z.looseObject({
	id: value.nullish(),
	status: z.string().nullish(),
	unavailable_reason: z.string().nullish(),
	booking_url: z.string().nullish(),
	start_time: z.string().nullish(),
	end_time: z.string().nullish(),
	timezone: z.string().nullish(),
	booked_at: z.string().nullish(),
	skipped_at: z.string().nullish(),
	created_at: z.string().nullish(),
	source: z.string().nullish(),
	order_id: value.nullish(),
	customer_id: value.nullish(),
	product_id: value.nullish(),
	upsell_id: value.nullish(),
});
const PaginationMeta = z.looseObject({
	next_cursor: z.string().nullish(),
	prev_cursor: z.string().nullish(),
	limit: numeric.nullish(),
});
const Charge = z.looseObject({
	id: value.nullish(),
	order_id: value.nullish(),
	customer_id: value.nullish(),
	subscription_id: value.nullish(),
	affiliate_id: value.nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	currency: z.string().nullish(),
	total: numeric.nullish(),
	test_mode: z.boolean().nullish(),
	processor_name: z.string().nullish(),
	processor_transaction_id: value.nullish(),
	card_used: z.string().nullish(),
	order_date: z.string().nullish(),
	created_at: z.string().nullish(),
});
const Coupon = z.looseObject({
	id: value.nullish(),
	code: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	discount_amount: numeric.nullish(),
	discount_percentage: numeric.nullish(),
	charge_instance: z.string().nullish(),
	usage_type: z.string().nullish(),
	max_redemptions: numeric.nullish(),
	currency: z.string().nullish(),
	product_id: value.nullish(),
	variant_id: value.nullish(),
	price_id: value.nullish(),
	stacks_with_sale_price: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	deleted_at: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	created_at: z.string().nullish(),
});
const CouponReplacement = z.looseObject({
	id: value.nullish(),
	replaced_by: z.string().nullish(),
});
const Customer = z.looseObject({
	id: value.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	test_mode: z.boolean().nullish(),
	tags: z.array(z.string()).nullish(),
	marketing_consent_status: z.string().nullish(),
	deleted_at: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const CustomerAddress = z.looseObject({
	type: z.string().nullish(),
	street: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	region: z.string().nullish(),
	postal_code: z.string().nullish(),
	country: z.string().nullish(),
});
const CustomerPaymentMethod = z.looseObject({
	type: z.string().nullish(),
	brand: z.string().nullish(),
	last_4: z.string().nullish(),
	expiration_month: numeric.nullish(),
	expiration_year: numeric.nullish(),
	processor: z.string().nullish(),
});
const CustomerDetail = z.looseObject({
	id: value.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	test_mode: z.boolean().nullish(),
	tags: z.array(z.string()).nullish(),
	marketing_consent_status: z.string().nullish(),
	deleted_at: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	addresses: z.array(CustomerAddress).nullish(),
	payment_methods: z.array(CustomerPaymentMethod).nullish(),
});
const FailedCharge = z.looseObject({
	id: value.nullish(),
	order_id: value.nullish(),
	subscription_id: value.nullish(),
	customer_id: value.nullish(),
	affiliate_id: value.nullish(),
	total: numeric.nullish(),
	currency: z.string().nullish(),
	test_mode: z.boolean().nullish(),
	source: z.string().nullish(),
	card_used: z.string().nullish(),
	error: z.string().nullish(),
	created_at: z.string().nullish(),
});
const FunnelStep = z.looseObject({
	type: z.string().nullish(),
	upsell_id: value.nullish(),
	downsell_id: value.nullish(),
});
const Funnel = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	currency: z.string().nullish(),
	active: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	steps: z.array(FunnelStep).nullish(),
	has_conditions: z.boolean().nullish(),
	shown_after_product_ids: z.array(value).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const FunnelDetail = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	currency: z.string().nullish(),
	active: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	steps: z.array(FunnelStep).nullish(),
	has_conditions: z.boolean().nullish(),
	shown_after_product_ids: z.array(value).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	single_upsell: z.boolean().nullish(),
});
const OrderCustomerSummary = z.looseObject({
	id: value.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
});
const VariantReference = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
});
const PriceReference = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
});
const OrderCartItemSummary = z.looseObject({
	product_id: value.nullish(),
	product_name: z.string().nullish(),
	sku: z.string().nullish(),
	quantity: numeric.nullish(),
	status: z.string().nullish(),
	subscription_id: value.nullish(),
	variant: VariantReference.nullish(),
	price: PriceReference.nullish(),
});
const Order = z.looseObject({
	id: value.nullish(),
	status: z.string().nullish(),
	test_mode: z.boolean().nullish(),
	subtotal: numeric.nullish(),
	discount: numeric.nullish(),
	taxes: numeric.nullish(),
	shipping: numeric.nullish(),
	total: numeric.nullish(),
	currency: z.string().nullish(),
	payment_method: z.string().nullish(),
	customer: OrderCustomerSummary.nullish(),
	cart_items: z.array(OrderCartItemSummary).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const OrderCustomer = z.looseObject({
	id: value.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
});
const Address = z.looseObject({
	street: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	region: z.string().nullish(),
	postal_code: z.string().nullish(),
	country: z.string().nullish(),
});
const OrderAffiliate = z.looseObject({
	id: value.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
});
const UtmParameters = z.looseObject({
	campaign: z.string().nullish(),
	content: z.string().nullish(),
	medium: z.string().nullish(),
	source: z.string().nullish(),
	lead_source: z.string().nullish(),
});
const Attribution = z.looseObject({
	referrer: z.string().nullish(),
	funnel_id: value.nullish(),
	utm_parameters: UtmParameters.nullish(),
	url_parameters: z.record(z.string(), z.string()).nullish(),
});
const OrderInitialPrice = z.looseObject({
	subtotal: numeric.nullish(),
	taxes: numeric.nullish(),
	total: numeric.nullish(),
	prorated_amount: numeric.nullish(),
});
const OrderRecurringPrice = z.looseObject({
	subtotal: numeric.nullish(),
	taxes: numeric.nullish(),
	shipping: numeric.nullish(),
	total: numeric.nullish(),
});
const ProductVariantOptionValue = z.looseObject({
	option: z.string().nullish(),
	value: z.string().nullish(),
});
const OrderCartItemVariant = z.looseObject({
	id: value.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	sku: z.string().nullish(),
	option_values: z.array(ProductVariantOptionValue).nullish(),
});
const OrderCartItem = z.looseObject({
	product_id: value.nullish(),
	product_name: z.string().nullish(),
	internal_product_name: z.string().nullish(),
	sku: z.string().nullish(),
	quantity: numeric.nullish(),
	status: z.string().nullish(),
	pricing_type: z.string().nullish(),
	currency: z.string().nullish(),
	charge_id: value.nullish(),
	subscription_id: value.nullish(),
	upsell_id: value.nullish(),
	upgraded: z.boolean().nullish(),
	processor_transaction_id: value.nullish(),
	initial_price: OrderInitialPrice.nullish(),
	recurring_price: OrderRecurringPrice.nullish(),
	coupon_id: value.nullish(),
	variant: OrderCartItemVariant.nullish(),
	price: PriceReference.nullish(),
});
const AttributionSource = z.looseObject({
	source_type: z.string().nullish(),
	source_url: z.string().nullish(),
	params: z.record(z.string(), z.string()).nullish(),
});
const EnrichedAttribution = z.looseObject({
	data_source: z.string().nullish(),
	checkout_format: z.string().nullish(),
	utm_parameters: UtmParameters.nullish(),
	all_params: z.record(z.string(), z.string()).nullish(),
	sources: z.array(AttributionSource).nullish(),
});
const OrderDetail = z.looseObject({
	id: value.nullish(),
	status: z.string().nullish(),
	test_mode: z.boolean().nullish(),
	subtotal: numeric.nullish(),
	discount: numeric.nullish(),
	taxes: numeric.nullish(),
	shipping: numeric.nullish(),
	total: numeric.nullish(),
	currency: z.string().nullish(),
	tax_offline: z.boolean().nullish(),
	payment_method: z.string().nullish(),
	card_used: z.string().nullish(),
	processor_name: z.string().nullish(),
	customer: OrderCustomer.nullish(),
	billing_address: Address.nullish(),
	shipping_address: Address.nullish(),
	affiliate: OrderAffiliate.nullish(),
	attribution: Attribution.nullish(),
	custom_fields: z
		.record(
			z.string(),
			z.looseObject({
				value: z.string().nullish(),
				slug: z.string().nullish(),
			}),
		)
		.nullish(),
	upsell_custom_fields: z
		.record(
			z.string(),
			z.looseObject({
				value: z.string().nullish(),
				slug: z.string().nullish(),
			}),
		)
		.nullish(),
	ip_address: z.string().nullish(),
	cart_items: z.array(OrderCartItem).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	attribution_enhanced: EnrichedAttribution.nullish(),
});
const AddToOrderConfirmation = z.looseObject({
	order_id: value.nullish(),
	product_id: value.nullish(),
	variant_id: value.nullish(),
	price_id: value.nullish(),
	status: z.string().nullish(),
});
const AddToOrderBatchFailure = z.looseObject({
	order_id: value.nullish(),
	product_id: value.nullish(),
	variant_id: value.nullish(),
	price_id: value.nullish(),
	error: z.string().nullish(),
});
const AddToOrderBatchStatus = z.looseObject({
	batch_id: value.nullish(),
	status: z.string().nullish(),
	total: numeric.nullish(),
	processed: numeric.nullish(),
	succeeded: numeric.nullish(),
	failed: numeric.nullish(),
	failures: z.array(AddToOrderBatchFailure).nullish(),
	failures_truncated: z.boolean().nullish(),
});
const ProductSubscription = z.looseObject({
	type: z.string().nullish(),
	frequency: z.string().nullish(),
	rebill_days: numeric.nullish(),
	rebill_price: numeric.nullish(),
	duration: numeric.nullish(),
	trial_period_days: numeric.nullish(),
	recurring_shipping: z.boolean().nullish(),
});
const PriceSale = z.looseObject({
	id: value.nullish(),
	amount: numeric.nullish(),
	starts_at: z.string().nullish(),
	ends_at: z.string().nullish(),
	buyer_cap: numeric.nullish(),
	buyers: numeric.nullish(),
	remaining: numeric.nullish(),
});
const Price = z.looseObject({
	product_id: value.nullish(),
	id: value.nullish(),
	variant_id: value.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	position: numeric.nullish(),
	amount: numeric.nullish(),
	currency: z.string().nullish(),
	recommended: z.boolean().nullish(),
	subscription: ProductSubscription.nullish(),
	sales: z.array(PriceSale).nullish(),
});
const Sale = z.looseObject({
	price_id: value.nullish(),
	status: z.string().nullish(),
	currency: z.string().nullish(),
	id: value.nullish(),
	amount: numeric.nullish(),
	starts_at: z.string().nullish(),
	ends_at: z.string().nullish(),
	buyer_cap: numeric.nullish(),
	buyers: numeric.nullish(),
	remaining: numeric.nullish(),
});
const Product = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
	internal_name: z.string().nullish(),
	sku: z.string().nullish(),
	archived: z.boolean().nullish(),
	test_mode: z.boolean().nullish(),
	product_category: z.string().nullish(),
	pricing_type: z.string().nullish(),
	price: numeric.nullish(),
	currency: z.string().nullish(),
	uses_stock: z.boolean().nullish(),
	remaining_stock: numeric.nullish(),
	subscription: ProductSubscription.nullish(),
	sales_page_url: z.string().nullish(),
	checkout_url: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	slug: z.string().nullish(),
	seo_title: z.string().nullish(),
	seo_description: z.string().nullish(),
	variant_type: z.string().nullish(),
});
const ProductOrderBump = z.looseObject({
	product_id: value.nullish(),
	name: z.string().nullish(),
});
const ProductUpsell = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
	product_id: value.nullish(),
	price: numeric.nullish(),
	currency: z.string().nullish(),
	archived: z.boolean().nullish(),
	position: numeric.nullish(),
});
const ProductVariant = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	position: numeric.nullish(),
	type: z.string().nullish(),
	checkout_url: z.string().nullish(),
	slug: z.string().nullish(),
	description: z.string().nullish(),
	price: numeric.nullish(),
	subscription: ProductSubscription.nullish(),
	sku: z.string().nullish(),
	stock: numeric.nullish(),
	option_values: z.array(ProductVariantOptionValue).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const ProductPrice = z.looseObject({
	id: value.nullish(),
	variant_id: value.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	position: numeric.nullish(),
	amount: numeric.nullish(),
	currency: z.string().nullish(),
	recommended: z.boolean().nullish(),
	subscription: ProductSubscription.nullish(),
	sales: z.array(PriceSale).nullish(),
});
const ProductOptionValue = z.looseObject({
	id: value.nullish(),
	value: z.string().nullish(),
	position: numeric.nullish(),
	sku_code: z.string().nullish(),
});
const ProductOption = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
	position: numeric.nullish(),
	values: z.array(ProductOptionValue).nullish(),
});
const ProductDetail = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
	internal_name: z.string().nullish(),
	sku: z.string().nullish(),
	archived: z.boolean().nullish(),
	test_mode: z.boolean().nullish(),
	product_category: z.string().nullish(),
	pricing_type: z.string().nullish(),
	price: numeric.nullish(),
	currency: z.string().nullish(),
	uses_stock: z.boolean().nullish(),
	remaining_stock: numeric.nullish(),
	subscription: ProductSubscription.nullish(),
	sales_page_url: z.string().nullish(),
	checkout_url: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	slug: z.string().nullish(),
	seo_title: z.string().nullish(),
	seo_description: z.string().nullish(),
	variant_type: z.string().nullish(),
	deleted: z.boolean().nullish(),
	description: z.string().nullish(),
	image_url: z.string().nullish(),
	taxes: z.boolean().nullish(),
	tags: z.array(z.string()).nullish(),
	bundled_product_ids: z.array(value).nullish(),
	suggested_price: numeric.nullish(),
	name_your_price_text: z.string().nullish(),
	require_shipping_address: z.boolean().nullish(),
	require_phone_number: z.boolean().nullish(),
	terms_conditions_url: z.string().nullish(),
	parent_product_id: value.nullish(),
	show_quantity: z.boolean().nullish(),
	max_quantity: numeric.nullish(),
	has_coupons: z.boolean().nullish(),
	order_bumps: z.array(ProductOrderBump).nullish(),
	upsells: z.array(ProductUpsell).nullish(),
	variants: z.array(ProductVariant).nullish(),
	prices: z.array(ProductPrice).nullish(),
	options: z.array(ProductOption).nullish(),
});
const Prospect = z.looseObject({
	id: value.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	test_mode: z.boolean().nullish(),
	product_id: value.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const ProspectDetail = z.looseObject({
	id: value.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	test_mode: z.boolean().nullish(),
	product_id: value.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	billing_address: Address.nullish(),
	shipping_address: Address.nullish(),
});
const Refund = z.looseObject({
	id: value.nullish(),
	charge_id: value.nullish(),
	order_id: value.nullish(),
	customer_id: value.nullish(),
	amount: numeric.nullish(),
	currency: z.string().nullish(),
	test_mode: z.boolean().nullish(),
	processor_refund_id: value.nullish(),
	created_at: z.string().nullish(),
});
const DailySalesReportRow = z.looseObject({
	date: z.string().nullish(),
	currency: z.string().nullish(),
	gross_sales: numeric.nullish(),
	net_revenue: numeric.nullish(),
	orders: numeric.nullish(),
	refunds: numeric.nullish(),
	one_time_sales: numeric.nullish(),
	recurring_sales: numeric.nullish(),
	upsell_amount: numeric.nullish(),
	order_bump_amount: numeric.nullish(),
	views: numeric.nullish(),
	unique_visitors: numeric.nullish(),
	conversion_rate: numeric.nullish(),
	aov: numeric.nullish(),
});
const ReportDateRangeMeta = z.looseObject({
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
});
const ProductSalesReportRow = z.looseObject({
	product_id: value.nullish(),
	product_name: z.string().nullish(),
	variant_id: value.nullish(),
	variant_name: z.string().nullish(),
	variant_type: z.string().nullish(),
	price_id: value.nullish(),
	price_name: z.string().nullish(),
	units: numeric.nullish(),
	gross_sales: numeric.nullish(),
	orders: numeric.nullish(),
	refunds: numeric.nullish(),
	views: numeric.nullish(),
	unique_visitors: numeric.nullish(),
	checkout_orders: numeric.nullish(),
	conversion_rate: numeric.nullish(),
});
const ProductSalesReportMeta = z.looseObject({
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	limit: numeric.nullish(),
	breakdown: z.string().nullish(),
});
const SubscriptionsReportRow = z.looseObject({
	date: z.string().nullish(),
	active_subscriptions: numeric.nullish(),
	recurring_subscriptions: numeric.nullish(),
	limited_subscriptions: numeric.nullish(),
	new_subscriptions: numeric.nullish(),
	churned_subscriptions: numeric.nullish(),
	new_trials: numeric.nullish(),
	converted_trials: numeric.nullish(),
	trial_conversion_rate: numeric.nullish(),
});
const FunnelsReportRow = z.looseObject({
	funnel_id: value.nullish(),
	funnel_name: z.string().nullish(),
	views: numeric.nullish(),
	purchased: numeric.nullish(),
	declined: numeric.nullish(),
	abandoned: numeric.nullish(),
	additional_revenue: numeric.nullish(),
	total_revenue: numeric.nullish(),
	conversion_rate: numeric.nullish(),
});
const ReportRankedMeta = z.looseObject({
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	limit: numeric.nullish(),
});
const UpsellsReportRow = z.looseObject({
	upsell_id: value.nullish(),
	upsell_name: z.string().nullish(),
	views: numeric.nullish(),
	purchased: numeric.nullish(),
	declined: numeric.nullish(),
	abandoned: numeric.nullish(),
	additional_revenue: numeric.nullish(),
	total_revenue: numeric.nullish(),
	take_rate: numeric.nullish(),
});
const OrderBumpsReportRow = z.looseObject({
	order_bump_id: value.nullish(),
	order_bump_name: z.string().nullish(),
	product_id: value.nullish(),
	product_name: z.string().nullish(),
	products_purchased: numeric.nullish(),
	order_bumps_purchased: numeric.nullish(),
	additional_revenue: numeric.nullish(),
	total_revenue: numeric.nullish(),
	take_rate: numeric.nullish(),
});
const LtvReportRow = z.looseObject({
	cohort_month: z.string().nullish(),
	new_customers: numeric.nullish(),
	gross_revenue: numeric.nullish(),
	net_revenue: numeric.nullish(),
	initial_order_value: numeric.nullish(),
	day_1_ltv: numeric.nullish(),
	day_7_ltv: numeric.nullish(),
	day_65_ltv: numeric.nullish(),
	day_90_ltv: numeric.nullish(),
	all_time_ltv: numeric.nullish(),
	aov: numeric.nullish(),
});
const ReportMonthRangeMeta = z.looseObject({
	start_month: z.string().nullish(),
	end_month: z.string().nullish(),
});
const ChurnCohortEndings = z.looseObject({
	seller: numeric.nullish(),
	customer_hub: numeric.nullish(),
	dunning: numeric.nullish(),
	upgrade: numeric.nullish(),
	stripe: numeric.nullish(),
	other: numeric.nullish(),
	unknown: numeric.nullish(),
	total: numeric.nullish(),
});
const ChurnCohortRetentionMonth = z.looseObject({
	months_since_start: numeric.nullish(),
	eligible_subscriptions: numeric.nullish(),
	active_subscriptions: numeric.nullish(),
	completed_subscriptions: numeric.nullish(),
	retention_rate: numeric.nullish(),
});
const ChurnCohortRow = z.looseObject({
	cohort_month: z.string().nullish(),
	product_id: value.nullish(),
	product_name: z.string().nullish(),
	subscriptions_started: numeric.nullish(),
	churned_to_date: ChurnCohortEndings.nullish(),
	completed_to_date: numeric.nullish(),
	retention: z.array(ChurnCohortRetentionMonth).nullish(),
});
const ChurnCohortsReportMeta = z.looseObject({
	start_month: z.string().nullish(),
	end_month: z.string().nullish(),
	product_id: value.nullish(),
	truncated: z.boolean().nullish(),
});
const MrrReportRow = z.looseObject({
	currency: z.string().nullish(),
	mrr: numeric.nullish(),
});
const MrrReportMeta = z.looseObject({
	data_refreshed_at: z.string().nullish(),
});
const PaymentRecoveryReportRow = z.looseObject({
	currency: z.string().nullish(),
	episodes: numeric.nullish(),
	recovered_episodes: numeric.nullish(),
	recovered_amount: numeric.nullish(),
	lost_episodes: numeric.nullish(),
	lost_amount: numeric.nullish(),
	open_episodes: numeric.nullish(),
	open_amount: numeric.nullish(),
	resolved_without_payment_episodes: numeric.nullish(),
	late_recovered_episodes: numeric.nullish(),
	late_recovered_amount: numeric.nullish(),
	recovery_rate: numeric.nullish(),
});
const PaymentRecoveryMeta = z.looseObject({
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	recovery_window_days: numeric.nullish(),
	data_refreshed_at: z.string().nullish(),
});
const PaymentRecoveryByProductReportRow = z.looseObject({
	month: z.string().nullish(),
	product_id: value.nullish(),
	product_name: z.string().nullish(),
	currency: z.string().nullish(),
	episodes: numeric.nullish(),
	recovered_episodes: numeric.nullish(),
	recovered_amount: numeric.nullish(),
	lost_episodes: numeric.nullish(),
	lost_amount: numeric.nullish(),
	open_episodes: numeric.nullish(),
	open_amount: numeric.nullish(),
	resolved_without_payment_episodes: numeric.nullish(),
	late_recovered_episodes: numeric.nullish(),
	late_recovered_amount: numeric.nullish(),
	recovery_rate: numeric.nullish(),
});
const PaymentRecoveryByStepReportRow = z.looseObject({
	step: numeric.nullish(),
	episodes_reaching_step: numeric.nullish(),
	recovered_after_step: numeric.nullish(),
	recovery_rate: numeric.nullish(),
});
const PaymentPlansReportRow = z.looseObject({
	product_id: value.nullish(),
	product_name: z.string().nullish(),
	currency: z.string().nullish(),
	plans_started: numeric.nullish(),
	completed: numeric.nullish(),
	in_progress: numeric.nullish(),
	defaulted: numeric.nullish(),
	canceled: numeric.nullish(),
	checkout_collected: numeric.nullish(),
	rebills_collected: numeric.nullish(),
	amount_collected: numeric.nullish(),
	outstanding_balance: numeric.nullish(),
});
const UpgradesReportRow = z.looseObject({
	subscription_id: value.nullish(),
	customer_id: value.nullish(),
	from_product_id: value.nullish(),
	from_interval: z.string().nullish(),
	to_product_id: value.nullish(),
	to_interval: z.string().nullish(),
	replaced_subscription_ids: z.array(value).nullish(),
	from_recurring_price: numeric.nullish(),
	to_recurring_price: numeric.nullish(),
	recurring_price_change: numeric.nullish(),
	currency: z.string().nullish(),
	upgraded_at: z.string().nullish(),
});
const Subscription = z.looseObject({
	id: value.nullish(),
	order_id: value.nullish(),
	status: z.string().nullish(),
	type: z.string().nullish(),
	test_mode: z.boolean().nullish(),
	product_id: value.nullish(),
	product_name: z.string().nullish(),
	currency: z.string().nullish(),
	price: numeric.nullish(),
	subscription_interval: z.string().nullish(),
	rebill_days: numeric.nullish(),
	times_rebilled: numeric.nullish(),
	total_rebills: numeric.nullish(),
	customer: OrderCustomerSummary.nullish(),
	next_rebilling_date: z.string().nullish(),
	created_at: z.string().nullish(),
	failed_payments: numeric.nullish(),
	ended_at: z.string().nullish(),
	cancellation_source: z.string().nullish(),
	variant: VariantReference.nullish(),
	billing_price: PriceReference.nullish(),
});
const SubscriptionCardExpiryMeta = z.looseObject({
	subscriptions_without_payment_source: numeric.nullish(),
	note: z.string().nullish(),
});
const SubscriptionListMeta = z.looseObject({
	next_cursor: z.string().nullish(),
	prev_cursor: z.string().nullish(),
	limit: numeric.nullish(),
	card_expiry: SubscriptionCardExpiryMeta.nullish(),
});
const SubscriptionPrice = z.looseObject({
	subtotal: numeric.nullish(),
	taxes: numeric.nullish(),
	shipping: numeric.nullish(),
	total: numeric.nullish(),
});
const OrderCartItemCoupon = z.looseObject({
	id: value.nullish(),
	code: z.string().nullish(),
	charge_instance: z.string().nullish(),
	type: z.string().nullish(),
	discount_amount: numeric.nullish(),
	discount_percentage: numeric.nullish(),
});
const SubscriptionScheduledCancellation = z.looseObject({
	status: z.string().nullish(),
	cancel_date: z.string().nullish(),
});
const SubscriptionDetail = z.looseObject({
	id: value.nullish(),
	order_id: value.nullish(),
	status: z.string().nullish(),
	type: z.string().nullish(),
	test_mode: z.boolean().nullish(),
	product_id: value.nullish(),
	product_name: z.string().nullish(),
	internal_product_name: z.string().nullish(),
	sku: z.string().nullish(),
	currency: z.string().nullish(),
	price: numeric.nullish(),
	subscription_interval: z.string().nullish(),
	rebill_days: numeric.nullish(),
	times_rebilled: numeric.nullish(),
	total_rebills: numeric.nullish(),
	balance: numeric.nullish(),
	total_value: numeric.nullish(),
	collected: numeric.nullish(),
	initial_price: SubscriptionPrice.nullish(),
	recurring_price: SubscriptionPrice.nullish(),
	coupon: OrderCartItemCoupon.nullish(),
	scheduled_cancellation: SubscriptionScheduledCancellation.nullish(),
	delinquency_date: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	total_failed_charges: numeric.nullish(),
	processor_name: z.string().nullish(),
	card_used: z.string().nullish(),
	customer: OrderCustomer.nullish(),
	billing_address: Address.nullish(),
	shipping_address: Address.nullish(),
	affiliate: OrderAffiliate.nullish(),
	next_rebilling_date: z.string().nullish(),
	created_at: z.string().nullish(),
	failed_payments: numeric.nullish(),
	ended_at: z.string().nullish(),
	cancellation_source: z.string().nullish(),
	variant: VariantReference.nullish(),
	billing_price: PriceReference.nullish(),
});
const SubscriptionHistoryEntry = z.looseObject({
	new_status: z.string().nullish(),
	source: z.string().nullish(),
	type: z.string().nullish(),
	change_date: z.string().nullish(),
});
const Upsell = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
	product_id: value.nullish(),
	price: numeric.nullish(),
	currency: z.string().nullish(),
	archived: z.boolean().nullish(),
	mode: z.string().nullish(),
	shown_after_product_ids: z.array(value).nullish(),
	preview_url: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const UpsellDetail = z.looseObject({
	id: value.nullish(),
	name: z.string().nullish(),
	product_id: value.nullish(),
	price: numeric.nullish(),
	currency: z.string().nullish(),
	archived: z.boolean().nullish(),
	mode: z.string().nullish(),
	shown_after_product_ids: z.array(value).nullish(),
	preview_url: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	deleted: z.boolean().nullish(),
});
const Variant = z.looseObject({
	product_id: value.nullish(),
	id: value.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	position: numeric.nullish(),
	type: z.string().nullish(),
	checkout_url: z.string().nullish(),
	slug: z.string().nullish(),
	description: z.string().nullish(),
	price: numeric.nullish(),
	subscription: ProductSubscription.nullish(),
	sku: z.string().nullish(),
	stock: numeric.nullish(),
	option_values: z.array(ProductVariantOptionValue).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});

export const samcartEndpointInputSchemas = {
	'bookings.list': z.strictObject({
		order_id: identifier.describe('Filter by order id (ULID)').optional(),
		customer_id: identifier.describe('Filter by customer id (ULID)').optional(),
		status: z
			.array(z.enum(['pending', 'booked', 'skipped', 'unavailable']))
			.describe('Filter by booking status. Several values match any of them.')
			.optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z.enum(['id', '-id']).describe('Sort order by booking id').optional(),
	}),
	'charges.list': z.strictObject({
		legacy_id: identifier
			.describe("The record's old numeric ID from API v1")
			.optional(),
		order_id: identifier.describe('Filter by order id (ULID)').optional(),
		customer_id: identifier.describe('Filter by customer id (ULID)').optional(),
		subscription_id: identifier
			.describe('Filter by subscription id (ULID)')
			.optional(),
		type: z
			.array(z.enum(['one_time', 'recurring', 'limited']))
			.describe('Filter by charge type. Several values match any of them.')
			.optional(),
		status: z
			.array(z.enum(['charged', 'refunded', 'partially_refunded']))
			.describe('Filter by charge status. Several values match any of them.')
			.optional(),
		created_at_min: z
			.string()
			.describe('Include charges created at or after this ISO 8601 date')
			.optional(),
		created_at_max: z
			.string()
			.describe('Include charges created at or before this ISO 8601 date')
			.optional(),
		test_mode: z.boolean().describe('Filter by test mode').optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z.enum(['id', '-id']).describe('Sort order by charge id').optional(),
	}),
	'charges.get': z.strictObject({ id: segment }),
	'consents.update': z.strictObject({
		phone_number: z.string().describe("The buyer's phone number."),
		status: z.enum(['opted_in', 'opted_out']).describe('The new status.'),
	}),
	'coupons.list': z.strictObject({
		legacy_id: identifier
			.describe("The record's old numeric ID from API v1")
			.optional(),
		code: z.string().describe('Filter by exact coupon code').optional(),
		product_id: identifier
			.describe(
				'Filter by the product the coupon is restricted to (ULID). Coupons that apply to every product have a null product_id and are not matched by this filter.',
			)
			.optional(),
		archived: z.boolean().describe('Filter by archived state').optional(),
		created_at_min: z
			.string()
			.describe('Include coupons created at or after this ISO 8601 date')
			.optional(),
		created_at_max: z
			.string()
			.describe('Include coupons created at or before this ISO 8601 date')
			.optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z.enum(['id', '-id']).describe('Sort order by coupon id').optional(),
	}),
	'coupons.create': z.strictObject({
		code: z
			.string()
			.min(3)
			.max(30)
			.describe('The code customers enter at checkout, 3 to 30 characters.'),
		type: z
			.enum(['flat_rate', 'percentage'])
			.describe('How the discount is calculated'),
		amount: z
			.number()
			.int()
			.describe(
				'The discount amount. For flat_rate coupons, an amount in the smallest currency unit. For percentage coupons, a whole percentage between 1 and 100.',
			),
		description: z
			.string()
			.nullable()
			.describe('Internal description, not shown to customers')
			.optional(),
		charge_instance: z
			.enum(['one_time', 'recurring'])
			.describe(
				'Whether the coupon applies once or on every rebill. Defaults to one_time.',
			)
			.optional(),
		usage_type: z
			.enum(['unlimited', 'one_time', 'unique_per_email'])
			.describe(
				'How often the coupon can be redeemed: unlimited (no restriction), one_time (a single completed checkout in total), or unique_per_email (once per customer email). Defaults to unlimited.',
			)
			.optional(),
		max_redemptions: z
			.number()
			.int()
			.min(1)
			.nullable()
			.describe(
				'For recurring coupons, the number of billing cycles the discount applies to. Null means every cycle. Only supported when charge_instance is recurring.',
			)
			.optional(),
		product_ids: z
			.array(identifier)
			.nullable()
			.describe(
				'Product ids (ULIDs) the coupon is restricted to. Omit or pass an empty list to apply the coupon to every product. Maximum 100 values.',
			)
			.optional(),
		limits: z
			.array(
				z
					.strictObject({
						product_id: identifier.describe(
							"One of the coupon's products (ULID)",
						),
						variant_ids: z
							.array(identifier)
							.max(100)
							.describe(
								"Ids of the product's variants (ULIDs), as listed in the variants of GET /products/{id}. Defaults to none",
							)
							.optional(),
						price_ids: z
							.array(identifier)
							.max(100)
							.describe(
								"Ids of the product's prices (ULIDs), its own or its variants', as listed in the prices of GET /products/{id}. Defaults to none",
							)
							.optional(),
					})
					.describe(
						"The variants and prices of one of a coupon's products that accept the coupon. The coupon applies to each variant on any of its prices, and to each price. Both lists empty means the whole product.",
					),
			)
			.nullable()
			.describe(
				'The variants and prices of products in product_ids that accept the coupon, one entry per product. A product without an entry accepts it on all of its variants and prices. Omit for no limits. Maximum 100 entries.',
			)
			.optional(),
		start_date: z
			.string()
			.nullable()
			.describe(
				'When the coupon becomes redeemable, ISO 8601. Omit for immediately redeemable.',
			)
			.optional(),
		end_date: z
			.string()
			.nullable()
			.describe(
				'When the coupon stops being redeemable, ISO 8601. Omit for no expiration.',
			)
			.optional(),
		stacks_with_sale_price: z
			.boolean()
			.describe(
				'Whether the coupon also discounts a price that is on sale. False keeps it off sale prices, and needs variant and price coupons on the marketplace. Defaults to true.',
			)
			.optional(),
		enabled: z
			.boolean()
			.describe(
				'Whether the coupon is turned on. False creates it turned off: checkout refuses its code until it is turned on, and it still holds its code. Defaults to true.',
			)
			.optional(),
	}),
	'coupons.createDisabled': z.strictObject({
		code: z
			.string()
			.min(3)
			.max(30)
			.describe('The code customers enter at checkout, 3 to 30 characters.'),
		type: z
			.enum(['flat_rate', 'percentage'])
			.describe('How the discount is calculated'),
		amount: z
			.number()
			.int()
			.describe(
				'The discount amount. For flat_rate coupons, an amount in the smallest currency unit. For percentage coupons, a whole percentage between 1 and 100.',
			),
		description: z
			.string()
			.nullable()
			.describe('Internal description, not shown to customers')
			.optional(),
		charge_instance: z
			.enum(['one_time', 'recurring'])
			.describe(
				'Whether the coupon applies once or on every rebill. Defaults to one_time.',
			)
			.optional(),
		usage_type: z
			.enum(['unlimited', 'one_time', 'unique_per_email'])
			.describe(
				'How often the coupon can be redeemed: unlimited (no restriction), one_time (a single completed checkout in total), or unique_per_email (once per customer email). Defaults to unlimited.',
			)
			.optional(),
		max_redemptions: z
			.number()
			.int()
			.min(1)
			.nullable()
			.describe(
				'For recurring coupons, the number of billing cycles the discount applies to. Null means every cycle. Only supported when charge_instance is recurring.',
			)
			.optional(),
		product_ids: z
			.array(identifier)
			.nullable()
			.describe(
				'Product ids (ULIDs) the coupon is restricted to. Omit or pass an empty list to apply the coupon to every product. Maximum 100 values.',
			)
			.optional(),
		limits: z
			.array(
				z
					.strictObject({
						product_id: identifier.describe(
							"One of the coupon's products (ULID)",
						),
						variant_ids: z
							.array(identifier)
							.max(100)
							.describe(
								"Ids of the product's variants (ULIDs), as listed in the variants of GET /products/{id}. Defaults to none",
							)
							.optional(),
						price_ids: z
							.array(identifier)
							.max(100)
							.describe(
								"Ids of the product's prices (ULIDs), its own or its variants', as listed in the prices of GET /products/{id}. Defaults to none",
							)
							.optional(),
					})
					.describe(
						"The variants and prices of one of a coupon's products that accept the coupon. The coupon applies to each variant on any of its prices, and to each price. Both lists empty means the whole product.",
					),
			)
			.nullable()
			.describe(
				'The variants and prices of products in product_ids that accept the coupon, one entry per product. A product without an entry accepts it on all of its variants and prices. Omit for no limits. Maximum 100 entries.',
			)
			.optional(),
		start_date: z
			.string()
			.nullable()
			.describe(
				'When the coupon becomes redeemable, ISO 8601. Omit for immediately redeemable.',
			)
			.optional(),
		end_date: z
			.string()
			.nullable()
			.describe(
				'When the coupon stops being redeemable, ISO 8601. Omit for no expiration.',
			)
			.optional(),
		stacks_with_sale_price: z
			.boolean()
			.describe(
				'Whether the coupon also discounts a price that is on sale. False keeps it off sale prices, and needs variant and price coupons on the marketplace. Defaults to true.',
			)
			.optional(),
	}),
	'coupons.get': z.strictObject({ id: segment }),
	'coupons.update': z.strictObject({
		id: segment,
		code: z
			.string()
			.describe(
				'The code customers enter at checkout, up to 30 characters. A new code must be at least 3 characters; a coupon created with a shorter one keeps it. Cannot change once buyers have used the coupon.',
			)
			.optional(),
		description: z
			.string()
			.nullable()
			.describe('Internal description, not shown to customers. Null clears it.')
			.optional(),
		type: z
			.enum(['flat_rate', 'percentage'])
			.describe('How the discount is calculated. Changing it requires amount.')
			.optional(),
		amount: z
			.number()
			.int()
			.describe(
				"The discount amount, in the coupon's type (or the new type when type is sent). For flat_rate coupons, an amount in the smallest currency unit. For percentage coupons, a whole percentage between 1 and 100.",
			)
			.optional(),
		charge_instance: z
			.enum(['one_time', 'recurring'])
			.describe(
				'Whether the coupon applies once or on every rebill. Switching to one_time clears max_redemptions.',
			)
			.optional(),
		usage_type: z
			.enum(['unlimited', 'one_time', 'unique_per_email'])
			.describe(
				'How often the coupon can be redeemed: unlimited, one_time (a single completed checkout in total), or unique_per_email (once per customer email).',
			)
			.optional(),
		max_redemptions: z
			.number()
			.int()
			.min(1)
			.nullable()
			.describe(
				'For recurring coupons, the number of billing cycles the discount applies to. Null means every cycle.',
			)
			.optional(),
		product_ids: z
			.array(identifier)
			.describe(
				'The complete list of product ids (ULIDs) the coupon applies to. Replaces the current list. An empty list applies the coupon to every product. Maximum 100 values.',
			)
			.optional(),
		limits: z
			.array(
				z
					.strictObject({
						product_id: identifier.describe(
							"One of the coupon's products (ULID)",
						),
						variant_ids: z
							.array(identifier)
							.max(100)
							.describe(
								"Ids of the product's variants (ULIDs), as listed in the variants of GET /products/{id}. Defaults to none",
							)
							.optional(),
						price_ids: z
							.array(identifier)
							.max(100)
							.describe(
								"Ids of the product's prices (ULIDs), its own or its variants', as listed in the prices of GET /products/{id}. Defaults to none",
							)
							.optional(),
					})
					.describe(
						"The variants and prices of one of a coupon's products that accept the coupon. The coupon applies to each variant on any of its prices, and to each price. Both lists empty means the whole product.",
					),
			)
			.describe(
				"The variants and prices that accept the coupon on the products named, one entry per product, each one of the coupon's products (after product_ids, when sent). Products not named keep their limits. Maximum 100 entries.",
			)
			.optional(),
		start_date: z
			.string()
			.nullable()
			.describe(
				'When the coupon becomes redeemable, ISO 8601. Null makes it redeemable immediately.',
			)
			.optional(),
		end_date: z
			.string()
			.nullable()
			.describe(
				'When the coupon stops being redeemable, ISO 8601. A date alone means the end of that day. Null removes the expiration.',
			)
			.optional(),
		stacks_with_sale_price: z
			.boolean()
			.describe(
				'Whether the coupon also discounts a price that is on sale, on every resource of the coupon. False keeps it off sale prices, and needs variant and price coupons on the marketplace.',
			)
			.optional(),
		enabled: z
			.boolean()
			.describe(
				"Turns the coupon on or off, on every resource of the coupon, in place. Turned off, checkout refuses its code as it refuses an expired one's, and subscriptions already sold keep their discount; it keeps its code and uses.",
			)
			.optional(),
	}),
	'customers.list': z.strictObject({
		legacy_id: identifier
			.describe("The record's old numeric ID from API v1")
			.optional(),
		email: z
			.array(z.string())
			.describe('Filter by email address. Up to 25 values.')
			.optional(),
		id: z
			.array(identifier)
			.describe('Filter by customer id (ULID). Up to 25 values.')
			.optional(),
		phone: z
			.string()
			.describe('Filter by phone number, matched exactly')
			.optional(),
		created_at_min: z
			.string()
			.describe('Include customers created at or after this ISO 8601 date')
			.optional(),
		created_at_max: z
			.string()
			.describe('Include customers created at or before this ISO 8601 date')
			.optional(),
		test_mode: z.boolean().describe('Filter by test mode').optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z
			.enum(['id', '-id'])
			.describe('Sort order by customer id')
			.optional(),
	}),
	'customers.get': z.strictObject({ id: segment }),
	'failedCharges.list': z.strictObject({
		legacy_id: identifier
			.describe("The record's old numeric ID from API v1")
			.optional(),
		order_id: identifier.describe('Filter by order id (ULID)').optional(),
		customer_id: identifier
			.describe(
				'Filter by customer id (ULID), matched through the order or the stored payment source. The returned customer_id comes from the order when one exists, so it can differ from the filtered customer',
			)
			.optional(),
		subscription_id: identifier
			.describe(
				'Filter by subscription id (ULID). Use this to find failed rebills for a subscription',
			)
			.optional(),
		source: z
			.array(
				z.enum([
					'card',
					'paypal',
					'venmo',
					'affirm',
					'klarna',
					'afterpay_clearpay',
					'us_bank_account',
					'link',
				]),
			)
			.describe(
				'Filter by payment method type. Several values match any of them.',
			)
			.optional(),
		created_at_min: z
			.string()
			.describe('Include failed charges created at or after this ISO 8601 date')
			.optional(),
		created_at_max: z
			.string()
			.describe(
				'Include failed charges created at or before this ISO 8601 date',
			)
			.optional(),
		test_mode: z.boolean().describe('Filter by test mode').optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z
			.enum(['id', '-id'])
			.describe('Sort order by failed charge id')
			.optional(),
	}),
	'funnels.list': z.strictObject({
		legacy_id: identifier
			.describe("The record's old numeric ID from API v1")
			.optional(),
		upsell_id: identifier
			.describe('Filter by an upsell the funnel offers (ULID)')
			.optional(),
		product_id: identifier
			.describe('Filter by a product the funnel is attached to (ULID)')
			.optional(),
		active: z
			.boolean()
			.describe('Filter by whether the funnel is running')
			.optional(),
		archived: z.boolean().describe('Filter by archived state').optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z.enum(['id', '-id']).describe('Sort order by funnel id').optional(),
	}),
	'funnels.create': z.strictObject({
		steps: z
			.array(
				z
					.strictObject({
						type: z
							.enum(['upsell'])
							.describe(
								'What this step does. Optional, and only upsell is accepted; any other value is rejected',
							)
							.optional(),
						upsell_id: identifier.describe(
							'The upsell offered at this stage (ULID)',
						),
						downsell_id: identifier
							.nullable()
							.describe(
								'The upsell offered when this stage is rejected (ULID). Omit it when the stage has no downsell',
							)
							.optional(),
					})
					.describe(
						'One stage of a funnel as it is sent. Only upsell steps can be sent; funnels that use conditional logic are composed in the dashboard',
					),
			)
			.describe(
				'The offers this funnel runs, in the order the buyer sees them. At least one, at most 5.',
			),
		name: z.string().max(255).describe('Funnel name, up to 255 characters.'),
		description: z
			.string()
			.nullable()
			.describe('Internal description of the funnel.')
			.optional(),
		currency: z
			.string()
			.min(3)
			.max(3)
			.nullable()
			.describe(
				"ISO 4217 currency code. Must match the currency of the upsell's product.",
			)
			.optional(),
	}),
	'funnels.get': z.strictObject({ id: segment }),
	'funnels.update': z.strictObject({
		id: segment,
		steps: z
			.array(
				z
					.strictObject({
						type: z
							.enum(['upsell'])
							.describe(
								'What this step does. Optional, and only upsell is accepted; any other value is rejected',
							)
							.optional(),
						upsell_id: identifier.describe(
							'The upsell offered at this stage (ULID)',
						),
						downsell_id: identifier
							.nullable()
							.describe(
								'The upsell offered when this stage is rejected (ULID). Omit it when the stage has no downsell',
							)
							.optional(),
					})
					.describe(
						'One stage of a funnel as it is sent. Only upsell steps can be sent; funnels that use conditional logic are composed in the dashboard',
					),
			)
			.describe(
				'The complete list of offers this funnel runs, in order. Replaces the current list. At least one, at most 5.',
			)
			.optional(),
		shown_after_product_ids: z
			.array(identifier)
			.describe(
				'The complete list of products this funnel is shown after. Replaces the current list.',
			)
			.optional(),
		allow_split_test: z
			.boolean()
			.describe(
				'Confirms that checkouts should rotate between this funnel and any already shown after the same product.',
			)
			.optional(),
	}),
	'orders.list': z.strictObject({
		legacy_id: identifier
			.describe("The record's old numeric ID from API v1")
			.optional(),
		customer_id: identifier.describe('Filter by customer id (ULID)').optional(),
		email: z
			.string()
			.describe('Filter by the exact email of the order customer')
			.optional(),
		status: z
			.array(
				z.enum([
					'pending',
					'charged',
					'declined',
					'refunded',
					'fulfilled',
					'reversed',
					'partially_refunded',
					'partially_declined',
				]),
			)
			.describe('Filter by order status. Several values match any of them.')
			.optional(),
		product_id: identifier
			.describe(
				'Filter to orders containing a cart item for this product id (ULID). Accepts the deleted: marker the product-sales report returns for a deleted product, which matches no orders',
			)
			.optional(),
		coupon_code: z
			.string()
			.describe(
				'Filter to orders where any cart item used this exact coupon code',
			)
			.optional(),
		funnel_id: identifier
			.describe(
				'Filter to orders placed through this upsell funnel id (ULID), as returned by the funnels report. Accepts the deleted: marker that report returns for a deleted funnel, which matches no orders',
			)
			.optional(),
		upsell_id: identifier
			.describe(
				'Filter to orders containing a cart item accepted from this upsell id (ULID), as returned by the upsells report. Accepts the deleted: marker that report returns for a deleted upsell, which matches no orders',
			)
			.optional(),
		created_at_min: z
			.string()
			.describe('Include orders created at or after this ISO 8601 date')
			.optional(),
		created_at_max: z
			.string()
			.describe('Include orders created at or before this ISO 8601 date')
			.optional(),
		test_mode: z.boolean().describe('Filter by test mode').optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z.enum(['id', '-id']).describe('Sort order by order id').optional(),
	}),
	'orders.get': z.strictObject({ id: segment }),
	'orders.updateCustomFields': z.strictObject({
		id: segment,
		custom_fields: z
			.record(z.string(), z.string().max(1024).nullable())
			.describe(
				'Custom field values to write, keyed by custom field slug. An empty string or null erases the stored value rather than leaving it unchanged.',
			),
	}),
	'orders.addProduct': z.strictObject({
		id: segment,
		product_id: identifier.describe(
			'The id (ULID) of the product to add to the order. The product must belong to the same marketplace as the order.',
		),
		variant_id: identifier
			.nullable()
			.describe(
				'The id (ULID) of a variant of the product: a Live option variant, which a product with options requires, or an own-link price.',
			)
			.optional(),
		price_id: identifier
			.nullable()
			.describe(
				'The id (ULID) of an active price of the product, or of the chosen own-link price when it has its own prices. Required when there is more than one to choose from. Without it, the only price is charged.',
			)
			.optional(),
	}),
	'orders.batchAddProducts': z.strictObject({
		order_ids: z
			.array(identifier)
			.min(1)
			.max(5000)
			.describe(
				'The ids (ULIDs) of the orders to charge. Maximum of 5000 orders per request.',
			),
		product_ids: z
			.array(identifier)
			.min(1)
			.max(25)
			.describe(
				'The ids (ULIDs) of the products to add to each order. Maximum of 25 products per request. Required unless items is sent.',
			)
			.optional(),
		items: z
			.array(
				z.strictObject({
					product_id: identifier.describe('The id (ULID) of the product.'),
					variant_id: identifier
						.nullable()
						.describe(
							'The id (ULID) of a variant of the product, as in the single add-to-order request.',
						)
						.optional(),
					price_id: identifier
						.nullable()
						.describe(
							'The id (ULID) of a price of the product or own-link price, as in the single add-to-order request.',
						)
						.optional(),
				}),
			)
			.min(1)
			.max(25)
			.describe(
				'The products to add to each order, each with an optional variant and price. Maximum of 25 items per request, with no exact duplicates. Required unless product_ids is sent.',
			)
			.optional(),
	}),
	'orders.getBatch': z.strictObject({
		batchId: segment.describe(
			'The batch_id returned by the batch-add-to-order endpoint (ULID).',
		),
	}),
	'prices.list': z.strictObject({
		product_id: identifier
			.describe('Only the prices of this product (ULID)')
			.optional(),
		variant_id: identifier
			.describe('Only the prices of this own-link price (ULID)')
			.optional(),
		status: z
			.enum(['active', 'archived'])
			.describe('Only active or only archived prices')
			.optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
	}),
	'prices.create': z.strictObject({
		product_id: identifier.describe('The product the price is for'),
		variant_id: identifier
			.nullable()
			.describe(
				"An own-link price of the product, to add the price to it instead of to the product's checkout",
			)
			.optional(),
		name: z
			.string()
			.max(255)
			.describe(
				'Price name buyers see. Unique among the prices of the product, or of the own-link price, ignoring case',
			),
		amount: z
			.number()
			.int()
			.min(0)
			.max(99999999)
			.describe(
				"First charge, in the smallest currency unit of the product's currency",
			),
		recommended: z
			.boolean()
			.describe(
				'Make this the Recommended price, selected by default at checkout',
			)
			.optional(),
		subscription: z
			.strictObject({
				frequency: z
					.enum(['weekly', 'monthly', 'quarterly', 'yearly', 'days'])
					.describe(
						'How often it rebills. Use days with rebill_days for a custom interval',
					),
				rebill_days: z
					.number()
					.int()
					.min(1)
					.max(3650)
					.nullable()
					.describe(
						'Days between rebills. Required when frequency is days, and not allowed otherwise',
					)
					.optional(),
				rebill_price: z
					.number()
					.int()
					.min(0)
					.max(99999999)
					.describe(
						'Amount charged on each rebill, in the smallest currency unit',
					),
				type: z
					.enum(['recurring', 'limited'])
					.describe(
						'recurring rebills until canceled; limited rebills duration times after checkout',
					),
				duration: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.nullable()
					.describe(
						'Number of rebills for a limited subscription, not counting the charge at checkout. Required when type is limited, and not allowed when it is recurring',
					)
					.optional(),
				trial_period_days: z
					.number()
					.int()
					.min(0)
					.max(3650)
					.describe('Days before the first rebill. 0 for no trial')
					.optional(),
			})
			.nullable()
			.describe(
				'Billing for a recurring or limited price, in the same shape a price or variant returns in subscription. Send null for a one-time price.',
			)
			.optional(),
		kept_price_name: z
			.string()
			.max(255)
			.nullable()
			.describe(
				'Name for the current price when this is the first price added. Ignored otherwise',
			)
			.optional(),
	}),
	'prices.get': z.strictObject({ id: segment }),
	'prices.update': z.strictObject({
		id: segment,
		name: z.string().max(255).optional(),
		amount: z
			.number()
			.int()
			.min(0)
			.max(99999999)
			.describe('First charge, in the smallest currency unit')
			.optional(),
		recommended: z.boolean().optional(),
		subscription: z
			.strictObject({
				frequency: z
					.enum(['weekly', 'monthly', 'quarterly', 'yearly', 'days'])
					.describe(
						'How often it rebills. Use days with rebill_days for a custom interval',
					),
				rebill_days: z
					.number()
					.int()
					.min(1)
					.max(3650)
					.nullable()
					.describe(
						'Days between rebills. Required when frequency is days, and not allowed otherwise',
					)
					.optional(),
				rebill_price: z
					.number()
					.int()
					.min(0)
					.max(99999999)
					.describe(
						'Amount charged on each rebill, in the smallest currency unit',
					),
				type: z
					.enum(['recurring', 'limited'])
					.describe(
						'recurring rebills until canceled; limited rebills duration times after checkout',
					),
				duration: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.nullable()
					.describe(
						'Number of rebills for a limited subscription, not counting the charge at checkout. Required when type is limited, and not allowed when it is recurring',
					)
					.optional(),
				trial_period_days: z
					.number()
					.int()
					.min(0)
					.max(3650)
					.describe('Days before the first rebill. 0 for no trial')
					.optional(),
			})
			.nullable()
			.describe(
				'Billing for a recurring or limited price, in the same shape a price or variant returns in subscription. Send null for a one-time price.',
			)
			.optional(),
		position: z
			.number()
			.int()
			.min(0)
			.max(65535)
			.describe(
				'Display order among the prices of the product or own-link price',
			)
			.optional(),
	}),
	'prices.archive': z.strictObject({ id: segment }),
	'prices.createSale': z.strictObject({
		id: segment,
		amount: z
			.number()
			.int()
			.min(0)
			.max(99999999)
			.describe(
				"Sale amount, in the smallest currency unit of the product's currency. Lower than the price's amount",
			),
		starts_at: z
			.string()
			.describe(
				'When the sale starts, ISO 8601. Without an offset, UTC. Fractions of a second are dropped',
			),
		ends_at: z
			.string()
			.describe(
				'When the sale ends, ISO 8601. After starts_at and in the future. Without an offset, UTC. Fractions of a second are dropped',
			),
		buyer_cap: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.nullable()
			.describe(
				'How many buyers can get the sale amount. Null or left out for no cap',
			)
			.optional(),
	}),
	'prices.updateSale': z.strictObject({
		id: segment,
		sale_id: segment.describe("The sale id (ULID), from the price's sales"),
		amount: z
			.number()
			.int()
			.min(0)
			.max(99999999)
			.describe('Sale amount, in the smallest currency unit')
			.optional(),
		starts_at: z
			.string()
			.describe(
				'ISO 8601. Without an offset, UTC. Fractions of a second are dropped',
			)
			.optional(),
		ends_at: z
			.string()
			.describe(
				'ISO 8601. Without an offset, UTC. Fractions of a second are dropped',
			)
			.optional(),
		buyer_cap: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.nullable()
			.describe('How many buyers can get the sale amount. Null for no cap')
			.optional(),
	}),
	'prices.archiveSale': z.strictObject({
		id: segment,
		sale_id: segment.describe("The sale id (ULID), from the price's sales"),
	}),
	'products.list': z.strictObject({
		legacy_id: identifier
			.describe("The record's old numeric ID from API v1")
			.optional(),
		archived: z.boolean().describe('Filter by archived state').optional(),
		test_mode: z.boolean().describe('Filter by test mode').optional(),
		product_category: z
			.array(z.enum(['physical', 'digital']))
			.describe('Filter by product category. Several values match any of them.')
			.optional(),
		pricing_type: z
			.array(
				z.enum([
					'one_time',
					'recurring_subscription',
					'limited_subscription',
					'pwyw_one_time',
					'pwyw_recurring_subscription',
					'pwyw_limited_subscription',
				]),
			)
			.describe('Filter by pricing type. Several values match any of them.')
			.optional(),
		sku: z.string().describe('Filter by exact SKU').optional(),
		created_at_min: z
			.string()
			.describe('Include products created at or after this ISO 8601 date')
			.optional(),
		created_at_max: z
			.string()
			.describe('Include products created at or before this ISO 8601 date')
			.optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z.enum(['id', '-id']).describe('Sort order by product id').optional(),
	}),
	'products.create': z.strictObject({
		name: z
			.string()
			.max(255)
			.describe('Customer-facing product name. Maximum 255 characters.'),
		product_category: z
			.enum(['physical', 'digital'])
			.describe(
				'Whether the product is a physical or digital good. Physical products collect a shipping address at checkout.',
			),
		price: z
			.number()
			.int()
			.min(0)
			.describe(
				'Charge amount in the smallest currency unit: either 0 for a free product or at least 50. For subscriptions this is the amount of every rebill and, unless a trial is set, of the first charge too.',
			),
		pay_what_you_want: z
			.boolean()
			.describe(
				'Let customers choose how much to pay, using price as the minimum. Defaults to false.',
			)
			.optional(),
		collect_tax: z
			.boolean()
			.describe('Collect sales tax at checkout. Defaults to false.')
			.optional(),
		description: z
			.string()
			.max(20000)
			.nullable()
			.describe(
				'Customer-facing product description. Maximum 20000 characters.',
			)
			.optional(),
		subscription: z
			.strictObject({
				frequency: z
					.enum(['weekly', 'monthly', 'quarterly', 'yearly', 'custom'])
					.describe(
						'How often the subscription rebills. Use custom together with custom_days for any other interval.',
					),
				type: z
					.enum(['recurring', 'limited'])
					.describe(
						'Recurring subscriptions rebill until canceled; limited subscriptions charge number_of_limited_charges times in total.',
					),
				custom_days: z
					.number()
					.int()
					.min(1)
					.nullable()
					.describe(
						'Days between rebills. Required when frequency is custom and not allowed otherwise.',
					)
					.optional(),
				number_of_limited_charges: z
					.number()
					.int()
					.min(1)
					.nullable()
					.describe(
						'Total number of charges. Required when type is limited and not allowed otherwise.',
					)
					.optional(),
				trial: z
					.strictObject({
						type: z
							.enum(['free', 'paid'])
							.describe(
								'A free trial charges nothing at checkout; a paid trial charges trial.price at checkout. Rebills at price start when the trial ends.',
							),
						days: z.number().int().min(1).describe('Trial length in days'),
						price: z
							.number()
							.int()
							.min(0)
							.nullable()
							.describe(
								'Amount charged at checkout for a paid trial, in the smallest currency unit: either 0 or at least 50. Required when type is paid.',
							)
							.optional(),
					})
					.nullable()
					.describe(
						'Trial period before the first rebill. Not supported together with pay_what_you_want.',
					)
					.optional(),
			})
			.nullable()
			.describe('Subscription terms. Omit for a one-time product.')
			.optional(),
	}),
	'products.get': z.strictObject({ id: segment }),
	'products.update': z.strictObject({
		id: segment,
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('Customer-facing product name, 1 to 255 characters.')
			.optional(),
		internal_name: z
			.string()
			.max(255)
			.nullable()
			.describe(
				'Internal product name, not shown to customers. Maximum 255 characters. Null clears it.',
			)
			.optional(),
		sku: z
			.string()
			.max(255)
			.nullable()
			.describe('Stock keeping unit. Maximum 255 characters. Null clears it.')
			.optional(),
		description: z
			.string()
			.max(20000)
			.nullable()
			.describe(
				'Customer-facing product description. Maximum 20000 characters. Null clears it.',
			)
			.optional(),
		seo_title: z
			.string()
			.max(255)
			.nullable()
			.describe(
				'Title tag of the sales page. Maximum 255 characters. Null clears it.',
			)
			.optional(),
		seo_description: z
			.string()
			.max(1000)
			.nullable()
			.describe(
				'Meta description of the sales page. Maximum 1000 characters. Null clears it.',
			)
			.optional(),
		slug: z
			.string()
			.max(1000)
			.describe(
				'URL slug used in the sales page and checkout URLs. Lowercase letters, digits and hyphens only, up to 1000 characters, unique within the marketplace.',
			)
			.optional(),
		archived: z
			.boolean()
			.describe(
				"Archive or unarchive the product. Unarchiving is refused with slug_taken when another live product in the marketplace already uses this product's slug; send a new slug in the same request to unarchive it under that one.",
			)
			.optional(),
		price: z
			.number()
			.int()
			.min(0)
			.describe(
				'Charge amount in the smallest currency unit: either 0 or between 50 and 99999999. Not accepted for subscription products. For pay-what-you-want products it is the minimum a customer can enter.',
			)
			.optional(),
		test_mode: z
			.boolean()
			.describe(
				'True puts the product in test mode, where checkouts are not charged; false makes it live.',
			)
			.optional(),
	}),
	'products.editDetails': z.strictObject({
		id: segment,
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('Customer-facing product name, 1 to 255 characters.')
			.optional(),
		internal_name: z
			.string()
			.max(255)
			.nullable()
			.describe(
				'Internal product name, not shown to customers. Maximum 255 characters. Null clears it.',
			)
			.optional(),
		sku: z
			.string()
			.max(255)
			.nullable()
			.describe('Stock keeping unit. Maximum 255 characters. Null clears it.')
			.optional(),
		description: z
			.string()
			.max(20000)
			.nullable()
			.describe(
				'Customer-facing product description. Maximum 20000 characters. Null clears it.',
			)
			.optional(),
		seo_title: z
			.string()
			.max(255)
			.nullable()
			.describe(
				'Title tag of the sales page. Maximum 255 characters. Null clears it.',
			)
			.optional(),
		seo_description: z
			.string()
			.max(1000)
			.nullable()
			.describe(
				'Meta description of the sales page. Maximum 1000 characters. Null clears it.',
			)
			.optional(),
	}),
	'products.setOptions': z.strictObject({
		id: segment,
		options: z
			.array(
				z.strictObject({
					id: identifier
						.nullable()
						.describe(
							'Id of an existing option to keep, which lets you rename it. Leave out to match an existing option by name, or to add an option if none has that name',
						)
						.optional(),
					name: z
						.string()
						.max(50)
						.describe(
							'Option name, such as Size. Unique on the product, ignoring case',
						),
					values: z
						.array(
							z.strictObject({
								id: identifier
									.nullable()
									.describe(
										'Id of an existing value to keep, which lets you rename it. Leave out to match an existing value by name, or to add a value if none has that name',
									)
									.optional(),
								value: z.string().max(80).describe('Value name, such as Large'),
								sku_code: z
									.string()
									.max(50)
									.nullable()
									.describe("Code this value adds to its variants' SKUs")
									.optional(),
							}),
						)
						.min(1)
						.describe("The option's values, in display order"),
				}),
			)
			.max(3),
		new_variants_status: z
			.enum(['draft', 'active'])
			.describe('Status of the variants this call creates')
			.optional(),
	}),
	'prospects.list': z.strictObject({
		legacy_id: identifier
			.describe("The record's old numeric ID from API v1")
			.optional(),
		email: z
			.string()
			.describe('Filter by email address, exact match')
			.optional(),
		product_id: identifier
			.describe(
				'Filter by the product id (ULID) whose checkout captured the prospect',
			)
			.optional(),
		created_at_min: z
			.string()
			.describe('Include prospects created at or after this ISO 8601 date')
			.optional(),
		created_at_max: z
			.string()
			.describe('Include prospects created at or before this ISO 8601 date')
			.optional(),
		test_mode: z.boolean().describe('Filter by test mode').optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z
			.enum(['id', '-id'])
			.describe('Sort order by prospect id')
			.optional(),
	}),
	'prospects.get': z.strictObject({ id: segment }),
	'refunds.list': z.strictObject({
		legacy_id: identifier
			.describe("The record's old numeric ID from API v1")
			.optional(),
		order_id: identifier.describe('Filter by order id (ULID)').optional(),
		charge_id: identifier
			.describe(
				'Filter by charge id (ULID). Replaces the v1 /charges/{id}/refunds route',
			)
			.optional(),
		customer_id: identifier
			.describe('Filter by customer id (ULID), resolved through the order')
			.optional(),
		created_at_min: z
			.string()
			.describe('Include refunds created at or after this ISO 8601 date')
			.optional(),
		created_at_max: z
			.string()
			.describe('Include refunds created at or before this ISO 8601 date')
			.optional(),
		test_mode: z
			.boolean()
			.describe('Filter by test mode, taken from the refunded charge')
			.optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z.enum(['id', '-id']).describe('Sort order by refund id').optional(),
	}),
	'refunds.create': z.strictObject({
		charge_id: identifier.describe(
			'Charge ID (ULID) from charges.list, not the order ID',
		),
		amount: z
			.number()
			.int()
			.nullable()
			.describe('Refund amount in cents. Omit for a full refund.')
			.optional(),
	}),
	'reports.dailySales': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day included in the report, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day included in the report, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
	}),
	'reports.productSales': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day included in the report, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day included in the report, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe(
				'Number of rows to return, between 1 and 100. With a breakdown, each variant or price row counts toward it.',
			)
			.optional(),
		breakdown: z
			.enum(['product', 'variant', 'price'])
			.describe(
				'product (the default) returns one row per product, variant one row per product and variant, and price one row per product, variant and price.',
			)
			.optional(),
		product_id: identifier
			.describe(
				'Only report on this product: its id, or a deleted:{legacy_id} marker from an earlier report row.',
			)
			.optional(),
		variant_id: identifier
			.describe('Only report sales of this variant.')
			.optional(),
		price_id: identifier
			.describe('Only report sales at this price.')
			.optional(),
	}),
	'reports.subscriptions': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day included in the report, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day included in the report, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
	}),
	'reports.funnels': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day included in the report, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day included in the report, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Number of rows to return, between 1 and 100.')
			.optional(),
	}),
	'reports.upsells': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day included in the report, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day included in the report, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Number of rows to return, between 1 and 100.')
			.optional(),
	}),
	'reports.orderBumps': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day included in the report, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day included in the report, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Number of rows to return, between 1 and 100.')
			.optional(),
	}),
	'reports.lifetimeValue': z.strictObject({
		start_month: z
			.string()
			.describe(
				'First cohort month included, YYYY-MM. Defaults to 11 months before the current month.',
			)
			.optional(),
		end_month: z
			.string()
			.describe(
				'Last cohort month included, YYYY-MM. Defaults to the current month. Must be on or after start_month, and the range may cover at most 24 cohort months, start_month and end_month included.',
			)
			.optional(),
	}),
	'reports.churnCohorts': z.strictObject({
		start_month: z
			.string()
			.describe(
				'First signup month included, YYYY-MM. Defaults to 11 months before the current month.',
			)
			.optional(),
		end_month: z
			.string()
			.describe(
				'Last signup month included, YYYY-MM. Defaults to the current month. Must be on or after start_month, and the range may cover at most 24 months, start_month and end_month included.',
			)
			.optional(),
		product_id: identifier
			.describe(
				'Only include subscriptions to this product (ULID). Accepts the deleted: marker this report returns for a deleted product.',
			)
			.optional(),
	}),
	'reports.recurringRevenue': z.strictObject({}),
	'reports.paymentRecovery': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day of first failed payments included in the report, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day of first failed payments included in the report, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
	}),
	'reports.paymentRecoveryByProduct': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day of first failed payments included in the report, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day of first failed payments included in the report, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
	}),
	'reports.paymentRecoveryByStep': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day of first failed payments included in the report, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day of first failed payments included in the report, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
	}),
	'reports.paymentRecoveryTime': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day of first failed payments included in the report, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day of first failed payments included in the report, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
	}),
	'reports.paymentPlans': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day a plan could have started, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day a plan could have started, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
	}),
	'reports.upgrades': z.strictObject({
		start_date: z
			.string()
			.describe(
				'First day included, YYYY-MM-DD. Defaults to 30 days before today.',
			)
			.optional(),
		end_date: z
			.string()
			.describe(
				'Last day included, YYYY-MM-DD. Defaults to today. Must be on or after start_date, and the range must not exceed 90 days.',
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100.')
			.optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
	}),
	'subscriptions.list': z.strictObject({
		legacy_id: identifier
			.describe("The record's old numeric ID from API v1")
			.optional(),
		customer_id: identifier
			.describe(
				"Filter by customer id (ULID). Matched through the subscription's originating order.",
			)
			.optional(),
		product_id: identifier.describe('Filter by product id (ULID)').optional(),
		order_id: identifier
			.describe('Filter by the originating order id (ULID)')
			.optional(),
		status: z
			.array(
				z.enum([
					'active',
					'canceled',
					'delinquent',
					'completed',
					'paused',
					'invalid_processor',
					'sca_required',
					'deleted',
				]),
			)
			.describe(
				'Filter by subscription status. Several values match any of them.',
			)
			.optional(),
		type: z
			.array(z.enum(['recurring', 'limited']))
			.describe(
				'Filter by subscription type. `recurring` rebills until canceled; `limited` rebills a fixed number of times. Several values match any of them.',
			)
			.optional(),
		created_at_min: z
			.string()
			.describe('Include subscriptions created at or after this ISO 8601 date')
			.optional(),
		created_at_max: z
			.string()
			.describe('Include subscriptions created at or before this ISO 8601 date')
			.optional(),
		rebilling_at_min: z
			.string()
			.describe(
				'Include subscriptions whose next rebill is at or after this ISO 8601 date',
			)
			.optional(),
		rebilling_at_max: z
			.string()
			.describe(
				'Include subscriptions whose next rebill is at or before this ISO 8601 date',
			)
			.optional(),
		canceled_at_min: z
			.string()
			.describe(
				'Include subscriptions that ended at or after this ISO 8601 date. The end date is set when a subscription reaches any terminal status (canceled, completed, deleted), so combine with `status=canceled` to see cancellations only.',
			)
			.optional(),
		canceled_at_max: z
			.string()
			.describe(
				'Include subscriptions that ended at or before this ISO 8601 date',
			)
			.optional(),
		test_mode: z.boolean().describe('Filter by test mode').optional(),
		scheduled_to_cancel: z
			.boolean()
			.describe(
				'When true, only subscriptions with a pending scheduled cancellation; when false, only subscriptions without one. The cancellation date is on the single-subscription endpoint.',
			)
			.optional(),
		in_dunning: z
			.boolean()
			.describe(
				'When true, only active subscriptions with at least one failed payment since the last successful one (in dunning); when false, everything else.',
			)
			.optional(),
		card_expires_at_min: z
			.string()
			.describe(
				'Include subscriptions whose card on file expires at or after this ISO 8601 date. A card expires at the end of its expiry month, compared in UTC, so a card expiring this month still matches a date earlier in the month.',
			)
			.optional(),
		card_expires_at_max: z
			.string()
			.describe(
				'Include subscriptions whose card on file expires at or before this ISO 8601 date. A card expires at the end of its expiry month, compared in UTC, so a card expiring this month matches only when this is at or after the end of the last day of the month.',
			)
			.optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z
			.enum(['id', '-id'])
			.describe('Sort order by subscription id')
			.optional(),
	}),
	'subscriptions.get': z.strictObject({ id: segment }),
	'subscriptions.updateRebillDate': z.strictObject({
		id: segment,
		next_rebilling_date: z
			.string()
			.describe(
				'The new next rebilling date in ISO 8601 format. Must be a future date.',
			),
	}),
	'subscriptions.listHistory': z.strictObject({
		id: segment,
		created_at_min: z
			.string()
			.describe('Include changes recorded at or after this ISO 8601 date')
			.optional(),
		created_at_max: z
			.string()
			.describe('Include changes recorded at or before this ISO 8601 date')
			.optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z
			.enum(['change_date', '-change_date'])
			.describe(
				'Sort order by when the change was recorded. Entries are returned in the order they were recorded, oldest first for `change_date` and newest first for `-change_date`.',
			)
			.optional(),
	}),
	'subscriptions.cancel': z.strictObject({
		id: segment,
		silent_cancel: z
			.boolean()
			.describe(
				'When true, the customer is not notified of the cancellation. Cancellation history, processor cancellation, and audit records are always recorded.',
			)
			.optional(),
	}),
	'subscriptions.scheduleCancel': z.strictObject({
		id: segment,
		cancel_when: z
			.enum(['custom', 'end_of_period'])
			.describe(
				'When the cancellation should happen: at the end of the current billing period, or on a custom date.',
			),
		cancel_date: z
			.string()
			.describe(
				'The future date the subscription should cancel on, in ISO 8601 format. Required when cancel_when is custom; ignored for end_of_period.',
			)
			.optional(),
	}),
	'subscriptions.removeScheduledCancel': z.strictObject({ id: segment }),
	'subscriptions.restart': z.strictObject({ id: segment }),
	'subscriptions.applyCoupon': z.strictObject({
		id: segment,
		coupon_id: identifier.describe(
			'The coupon id (ULID) to apply, as returned by the coupons endpoints.',
		),
	}),
	'upsells.list': z.strictObject({
		legacy_id: identifier
			.describe("The record's old numeric ID from API v1")
			.optional(),
		product_id: identifier
			.describe('Filter by the offered product (ULID)')
			.optional(),
		archived: z.boolean().describe('Filter by archived state').optional(),
		test_mode: z
			.boolean()
			.describe('Filter by whether the offered product is in test mode')
			.optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
		sort: z.enum(['id', '-id']).describe('Sort order by upsell id').optional(),
	}),
	'upsells.create': z.strictObject({
		product_id: identifier.describe('The product this upsell offers.'),
		name: z
			.string()
			.min(4)
			.max(255)
			.describe('Internal upsell name, 4 to 255 characters.'),
		description: z
			.string()
			.nullable()
			.describe('Internal description of the upsell.')
			.optional(),
		purchase_confirmation_text: z
			.string()
			.nullable()
			.describe('Text shown to the buyer once they accept the upsell.')
			.optional(),
		enable_payment_options: z
			.boolean()
			.describe('Offer the buyer a choice of payment options on the upsell.')
			.optional(),
		payment_options_header: z
			.string()
			.max(255)
			.nullable()
			.describe('Heading shown above the payment options.')
			.optional(),
		use_upgrade_flow: z
			.boolean()
			.describe(
				'Treat the upsell as an upgrade to the product the buyer already purchased.',
			)
			.optional(),
		allow_quantity: z
			.boolean()
			.describe('Let the buyer choose a quantity on the upsell.')
			.optional(),
	}),
	'upsells.get': z.strictObject({ id: segment }),
	'upsells.setPlacement': z.strictObject({
		id: segment,
		shown_after_product_ids: z
			.array(identifier)
			.describe(
				'The complete list of products this upsell is shown after. Replaces the current list.',
			),
	}),
	'variants.list': z.strictObject({
		product_id: identifier
			.describe('Only the variants of this product (ULID)')
			.optional(),
		type: z
			.enum(['pricing', 'option'])
			.describe(
				'Only own-link prices (pricing) or only option variants (option)',
			)
			.optional(),
		status: z
			.enum(['draft', 'active', 'test', 'archived'])
			.describe('Only variants with this status')
			.optional(),
		sku: z
			.string()
			.max(255)
			.describe('Only the option variants with this exact SKU')
			.optional(),
		cursor: z
			.string()
			.describe('meta.next_cursor or meta.prev_cursor from the previous page')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Page size, between 1 and 100')
			.optional(),
	}),
	'variants.create': z.strictObject({
		product_id: identifier.describe('The product to add the own-link price to'),
		name: z.string().max(255).describe('Name buyers see'),
		slug: z
			.string()
			.max(100)
			.nullable()
			.describe(
				'Last part of the checkout link: lowercase letters, numbers and single hyphens. Made from the name when left out',
			)
			.optional(),
		description: z.string().max(10000).nullable().optional(),
		status: z.enum(['draft', 'active', 'test', 'archived']).optional(),
		price: z
			.number()
			.int()
			.min(0)
			.max(99999999)
			.nullable()
			.describe(
				"First charge, in the smallest currency unit. Null to sell at the product's price",
			)
			.optional(),
		subscription: z
			.strictObject({
				frequency: z
					.enum(['weekly', 'monthly', 'quarterly', 'yearly', 'days'])
					.describe(
						'How often it rebills. Use days with rebill_days for a custom interval',
					),
				rebill_days: z
					.number()
					.int()
					.min(1)
					.max(3650)
					.nullable()
					.describe(
						'Days between rebills. Required when frequency is days, and not allowed otherwise',
					)
					.optional(),
				rebill_price: z
					.number()
					.int()
					.min(0)
					.max(99999999)
					.describe(
						'Amount charged on each rebill, in the smallest currency unit',
					),
				type: z
					.enum(['recurring', 'limited'])
					.describe(
						'recurring rebills until canceled; limited rebills duration times after checkout',
					),
				duration: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.nullable()
					.describe(
						'Number of rebills for a limited subscription, not counting the charge at checkout. Required when type is limited, and not allowed when it is recurring',
					)
					.optional(),
				trial_period_days: z
					.number()
					.int()
					.min(0)
					.max(3650)
					.describe('Days before the first rebill. 0 for no trial')
					.optional(),
			})
			.nullable()
			.describe(
				'Billing for a recurring or limited price, in the same shape a price or variant returns in subscription. Send null for a one-time price.',
			)
			.optional(),
	}),
	'variants.createDraft': z.strictObject({
		product_id: identifier.describe('The product to add the own-link price to'),
		name: z.string().max(255).describe('Name buyers see'),
		slug: z
			.string()
			.max(100)
			.nullable()
			.describe(
				'Last part of the checkout link: lowercase letters, numbers and single hyphens. Made from the name when left out',
			)
			.optional(),
		description: z.string().max(10000).nullable().optional(),
		price: z
			.number()
			.int()
			.min(0)
			.max(99999999)
			.nullable()
			.describe(
				"First charge, in the smallest currency unit. Null to sell at the product's price",
			)
			.optional(),
		subscription: z
			.strictObject({
				frequency: z
					.enum(['weekly', 'monthly', 'quarterly', 'yearly', 'days'])
					.describe(
						'How often it rebills. Use days with rebill_days for a custom interval',
					),
				rebill_days: z
					.number()
					.int()
					.min(1)
					.max(3650)
					.nullable()
					.describe(
						'Days between rebills. Required when frequency is days, and not allowed otherwise',
					)
					.optional(),
				rebill_price: z
					.number()
					.int()
					.min(0)
					.max(99999999)
					.describe(
						'Amount charged on each rebill, in the smallest currency unit',
					),
				type: z
					.enum(['recurring', 'limited'])
					.describe(
						'recurring rebills until canceled; limited rebills duration times after checkout',
					),
				duration: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.nullable()
					.describe(
						'Number of rebills for a limited subscription, not counting the charge at checkout. Required when type is limited, and not allowed when it is recurring',
					)
					.optional(),
				trial_period_days: z
					.number()
					.int()
					.min(0)
					.max(3650)
					.describe('Days before the first rebill. 0 for no trial')
					.optional(),
			})
			.nullable()
			.describe(
				'Billing for a recurring or limited price, in the same shape a price or variant returns in subscription. Send null for a one-time price.',
			)
			.optional(),
	}),
	'variants.updateMany': z.strictObject({
		variants: z
			.array(
				z.strictObject({
					id: identifier.describe(
						'The variant id. Each variant may appear once',
					),
					price: z
						.number()
						.int()
						.min(0)
						.max(99999999)
						.nullable()
						.describe(
							"First charge, in the smallest currency unit. Null to sell at the product's price",
						)
						.optional(),
					sku: z
						.string()
						.max(255)
						.nullable()
						.describe('Option variants only')
						.optional(),
					stock: z
						.number()
						.int()
						.min(0)
						.max(99999999)
						.nullable()
						.describe('Option variants only. Null for unlimited')
						.optional(),
					status: z.enum(['draft', 'active', 'test', 'archived']).optional(),
				}),
			)
			.min(1)
			.max(120),
	}),
	'variants.get': z.strictObject({ id: segment }),
	'variants.update': z.strictObject({
		id: segment,
		name: z.string().max(255).optional(),
		slug: z.string().max(100).optional(),
		description: z.string().max(10000).nullable().optional(),
		status: z
			.enum(['draft', 'active', 'test', 'archived'])
			.describe('Option variants cannot be set to test')
			.optional(),
		price: z
			.number()
			.int()
			.min(0)
			.max(99999999)
			.nullable()
			.describe('First charge, in the smallest currency unit')
			.optional(),
		subscription: z
			.strictObject({
				frequency: z
					.enum(['weekly', 'monthly', 'quarterly', 'yearly', 'days'])
					.describe(
						'How often it rebills. Use days with rebill_days for a custom interval',
					),
				rebill_days: z
					.number()
					.int()
					.min(1)
					.max(3650)
					.nullable()
					.describe(
						'Days between rebills. Required when frequency is days, and not allowed otherwise',
					)
					.optional(),
				rebill_price: z
					.number()
					.int()
					.min(0)
					.max(99999999)
					.describe(
						'Amount charged on each rebill, in the smallest currency unit',
					),
				type: z
					.enum(['recurring', 'limited'])
					.describe(
						'recurring rebills until canceled; limited rebills duration times after checkout',
					),
				duration: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.nullable()
					.describe(
						'Number of rebills for a limited subscription, not counting the charge at checkout. Required when type is limited, and not allowed when it is recurring',
					)
					.optional(),
				trial_period_days: z
					.number()
					.int()
					.min(0)
					.max(3650)
					.describe('Days before the first rebill. 0 for no trial')
					.optional(),
			})
			.nullable()
			.describe(
				'Billing for a recurring or limited price, in the same shape a price or variant returns in subscription. Send null for a one-time price.',
			)
			.optional(),
		sku: z
			.string()
			.max(255)
			.nullable()
			.describe('Option variants only')
			.optional(),
		stock: z
			.number()
			.int()
			.min(0)
			.max(99999999)
			.nullable()
			.describe('Units in stock. Option variants only. Null for unlimited')
			.optional(),
	}),
	'variants.editDetails': z.strictObject({
		id: segment,
		name: z.string().max(255).optional(),
		description: z.string().max(10000).nullable().optional(),
		sku: z
			.string()
			.max(255)
			.nullable()
			.describe('Option variants only')
			.optional(),
	}),
} as const;

export const samcartEndpointOutputSchemas = {
	'bookings.list': z.looseObject({
		data: z.array(Booking),
		meta: PaginationMeta.nullish(),
	}),
	'charges.list': z.looseObject({
		data: z.array(Charge),
		meta: PaginationMeta.nullish(),
	}),
	'charges.get': Charge,
	'consents.update': z.looseObject({
		phone_number: z.string().nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'coupons.list': z.looseObject({
		data: z.array(Coupon),
		meta: PaginationMeta.nullish(),
	}),
	'coupons.create': z.looseObject({ data: z.array(Coupon) }),
	'coupons.createDisabled': z.looseObject({ data: z.array(Coupon) }),
	'coupons.get': Coupon,
	'coupons.update': z.looseObject({
		data: z.array(Coupon),
		meta: z
			.looseObject({ replaced: z.array(CouponReplacement).nullish() })
			.nullish(),
	}),
	'customers.list': z.looseObject({
		data: z.array(Customer),
		meta: PaginationMeta.nullish(),
	}),
	'customers.get': CustomerDetail,
	'failedCharges.list': z.looseObject({
		data: z.array(FailedCharge),
		meta: PaginationMeta.nullish(),
	}),
	'funnels.list': z.looseObject({
		data: z.array(Funnel),
		meta: PaginationMeta.nullish(),
	}),
	'funnels.create': FunnelDetail,
	'funnels.get': FunnelDetail,
	'funnels.update': FunnelDetail,
	'orders.list': z.looseObject({
		data: z.array(Order),
		meta: PaginationMeta.nullish(),
	}),
	'orders.get': OrderDetail,
	'orders.updateCustomFields': OrderDetail,
	'orders.addProduct': AddToOrderConfirmation,
	'orders.batchAddProducts': z.looseObject({
		batch_id: value,
		status: z.string().nullish(),
		total: numeric.nullish(),
		processed: numeric.nullish(),
		succeeded: numeric.nullish(),
		failed: numeric.nullish(),
		failures: z.array(AddToOrderBatchFailure).nullish(),
		failures_truncated: z.boolean().nullish(),
	}),
	'orders.getBatch': AddToOrderBatchStatus,
	'prices.list': z.looseObject({
		data: z.array(Price),
		meta: PaginationMeta.nullish(),
	}),
	'prices.create': z.looseObject({ data: z.array(Price).nullish() }),
	'prices.get': Price,
	'prices.update': Price,
	'prices.archive': Price,
	'prices.createSale': Sale,
	'prices.updateSale': Sale,
	'prices.archiveSale': Sale,
	'products.list': z.looseObject({
		data: z.array(Product),
		meta: PaginationMeta.nullish(),
	}),
	'products.create': ProductDetail,
	'products.get': ProductDetail,
	'products.update': ProductDetail,
	'products.editDetails': ProductDetail,
	'products.setOptions': ProductDetail.extend({
		error: z
			.looseObject({
				code: z.string().nullish(),
				message: z.string().nullish(),
			})
			.nullish(),
	}),
	'prospects.list': z.looseObject({
		data: z.array(Prospect),
		meta: PaginationMeta.nullish(),
	}),
	'prospects.get': ProspectDetail,
	'refunds.list': z.looseObject({
		data: z.array(Refund),
		meta: PaginationMeta.nullish(),
	}),
	'refunds.create': Refund,
	'reports.dailySales': z.looseObject({
		data: z.array(DailySalesReportRow),
		meta: ReportDateRangeMeta.nullish(),
	}),
	'reports.productSales': z.looseObject({
		data: z.array(ProductSalesReportRow),
		meta: ProductSalesReportMeta.nullish(),
	}),
	'reports.subscriptions': z.looseObject({
		data: z.array(SubscriptionsReportRow),
		meta: ReportDateRangeMeta.nullish(),
	}),
	'reports.funnels': z.looseObject({
		data: z.array(FunnelsReportRow),
		meta: ReportRankedMeta.nullish(),
	}),
	'reports.upsells': z.looseObject({
		data: z.array(UpsellsReportRow),
		meta: ReportRankedMeta.nullish(),
	}),
	'reports.orderBumps': z.looseObject({
		data: z.array(OrderBumpsReportRow),
		meta: ReportRankedMeta.nullish(),
	}),
	'reports.lifetimeValue': z.looseObject({
		data: z.array(LtvReportRow),
		meta: ReportMonthRangeMeta.nullish(),
	}),
	'reports.churnCohorts': z.looseObject({
		data: z.array(ChurnCohortRow),
		meta: ChurnCohortsReportMeta.nullish(),
	}),
	'reports.recurringRevenue': z.looseObject({
		data: z.array(MrrReportRow),
		meta: MrrReportMeta.nullish(),
	}),
	'reports.paymentRecovery': z.looseObject({
		data: z.array(PaymentRecoveryReportRow),
		meta: PaymentRecoveryMeta.nullish(),
	}),
	'reports.paymentRecoveryByProduct': z.looseObject({
		data: z.array(PaymentRecoveryByProductReportRow),
		meta: PaymentRecoveryMeta.nullish(),
	}),
	'reports.paymentRecoveryByStep': z.looseObject({
		data: z.array(PaymentRecoveryByStepReportRow),
		meta: z
			.looseObject({
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
				recovery_window_days: numeric.nullish(),
				data_refreshed_at: z.string().nullish(),
				settled_episodes: numeric.nullish(),
				open_episodes: numeric.nullish(),
				resolved_without_payment_episodes: numeric.nullish(),
			})
			.nullish(),
	}),
	'reports.paymentRecoveryTime': z.looseObject({
		data: z
			.looseObject({
				recovered_episodes: numeric.nullish(),
				median_days: numeric.nullish(),
				mean_days: numeric.nullish(),
				recovered_by_day: z
					.array(
						z.looseObject({
							days_since_first_failure: numeric.nullish(),
							recovered_episodes: numeric.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		meta: PaymentRecoveryMeta.nullish(),
	}),
	'reports.paymentPlans': z.looseObject({
		data: z.array(PaymentPlansReportRow),
		meta: ReportDateRangeMeta.nullish(),
	}),
	'reports.upgrades': z.looseObject({
		data: z.array(UpgradesReportRow),
		meta: PaginationMeta.nullish(),
	}),
	'subscriptions.list': z.looseObject({
		data: z.array(Subscription),
		meta: SubscriptionListMeta.nullish(),
	}),
	'subscriptions.get': SubscriptionDetail,
	'subscriptions.updateRebillDate': SubscriptionDetail,
	'subscriptions.listHistory': z.looseObject({
		data: z.array(SubscriptionHistoryEntry),
		meta: PaginationMeta.nullish(),
	}),
	'subscriptions.cancel': SubscriptionDetail,
	'subscriptions.scheduleCancel': SubscriptionDetail,
	'subscriptions.removeScheduledCancel': SubscriptionDetail,
	'subscriptions.restart': SubscriptionDetail,
	'subscriptions.applyCoupon': SubscriptionDetail,
	'upsells.list': z.looseObject({
		data: z.array(Upsell),
		meta: PaginationMeta.nullish(),
	}),
	'upsells.create': UpsellDetail,
	'upsells.get': UpsellDetail,
	'upsells.setPlacement': UpsellDetail,
	'variants.list': z.looseObject({
		data: z.array(Variant),
		meta: PaginationMeta.nullish(),
	}),
	'variants.create': Variant,
	'variants.createDraft': Variant,
	'variants.updateMany': z.looseObject({ data: z.array(Variant).nullish() }),
	'variants.get': Variant,
	'variants.update': Variant,
	'variants.editDetails': Variant,
} as const;
