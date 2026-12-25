import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
// Foxy writes switches as true, 1 or "1", depending on the record.
const flag = z.union([z.boolean(), z.number()]);
const related = z
	.record(z.string(), z.number())
	.nullish()
	.describe('IDs of the records this one belongs to or points at.');
const frequency = z
	.string()
	.regex(/^(\d+[dwmy]|\.5m)$/, 'Use a number with d, w, m or y');
const categoryUri = z
	.string()
	.regex(/^https:\/\/api\.foxycart\.com\/item_categories\/\d+$/)
	.describe(
		'https://api.foxycart.com/item_categories/ followed by the ID, from itemCategories.list.',
	);
const expiry = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d:[0-5]\d(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(exists, 'Use a date that exists');
const positive = z.union([
	z.number().int().positive(),
	z.string().regex(/^[1-9]\d*$/),
]);
const done = z.looseObject({
	id: z.number().nullish(),
	message: z.string().nullish(),
});
const paging = {
	limit: z
		.number()
		.int()
		.min(1)
		.max(300)
		.optional()
		.describe('How many to return. The default is 20.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	order: z
		.string()
		.regex(/^[a-z_]+( (asc|desc))?(,[a-z_]+( (asc|desc))?)*$/)
		.optional()
		.describe('Such as date_created desc.'),
	filter: z
		.record(
			z
				.string()
				.regex(
					/^(?!(?:limit|offset|order|zoom|fields|summary\w*)$)[a-z_][-\w:\[\] ]*$/,
				),
			z.string(),
		)
		.optional()
		.describe(
			'Fields with the value to match, such as {"email":"sam@example.org"}, {"total_order:greaterthan":"50"}, {"date_created":"2026-12-01..2026-12-31"} or {"first_name":"Jo*"}.',
		),
	zoom: z
		.string()
		.regex(/^[a-z_:,]+$/)
		.optional()
		.describe('Related records to include, such as items,payments.'),
};
const page = <T extends z.ZodType>(item: T) =>
	z.looseObject({
		items: z.array(item),
		total_items: numeric.nullish(),
		returned_items: numeric.nullish(),
		limit: numeric.nullish(),
		offset: numeric.nullish(),
	});
const zoom = paging.zoom;
const storeRecord = z.looseObject({
	id: z.number().nullish(),
	store_version_uri: z.string().nullish(),
	store_name: z.string().nullish(),
	store_domain: z.string().nullish(),
	use_remote_domain: flag.nullish(),
	store_url: z.string().nullish(),
	receipt_continue_url: z.string().nullish(),
	store_email: z.string().nullish(),
	from_email: z.string().nullish(),
	bcc_on_receipt_email: flag.nullish(),
	use_email_dns: flag.nullish(),
	send_html_email: flag.nullish(),
	postal_code: z.string().nullish(),
	region: z.string().nullish(),
	country: z.string().nullish(),
	locale_code: z.string().nullish(),
	hide_currency_symbol: flag.nullish(),
	hide_decimal_characters: flag.nullish(),
	use_international_currency_symbol: flag.nullish(),
	language: z.string().nullish(),
	logo_url: z.string().nullish(),
	checkout_type: z.string().nullish(),
	use_webhook: flag.nullish(),
	webhook_url: z.string().nullish(),
	use_cart_validation: flag.nullish(),
	use_single_sign_on: flag.nullish(),
	single_sign_on_url: z.string().nullish(),
	customer_password_hash_type: z.string().nullish(),
	features_multiship: flag.nullish(),
	products_require_expires_property: flag.nullish(),
	app_session_time: numeric.nullish(),
	shipping_address_type: z.string().nullish(),
	require_signed_shipping_rates: flag.nullish(),
	package_weight_max: numeric.nullish(),
	timezone: z.string().nullish(),
	custom_display_id_config: z.json().nullish(),
	affiliate_id: numeric.nullish(),
	is_maintenance_mode: flag.nullish(),
	is_active: flag.nullish(),
	first_payment_date: z.string().nullish(),
	features: z.string().nullish(),
	date_created: z.string().nullish(),
	billing: z.json().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const userRecord = z.looseObject({
	id: z.number().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	affiliate_id: numeric.nullish(),
	is_programmer: flag.nullish(),
	is_front_end_developer: flag.nullish(),
	is_designer: flag.nullish(),
	is_merchant: flag.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeCustomersCustomerRecord = z.looseObject({
	id: z.number().nullish(),
	last_login_date: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	tax_id: z.string().nullish(),
	password_hash_type: z.string().nullish(),
	forgot_password_timestamp: z.string().nullish(),
	is_anonymous: flag.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeCustomersCustomerDefaultPaymentMethodRecord = z.looseObject({
	id: z.number().nullish(),
	save_cc: flag.nullish(),
	cc_type: z.string().nullish(),
	cc_number: z.string().nullish(),
	cc_number_masked: z.string().nullish(),
	cc_exp_month: z.string().nullish(),
	cc_exp_year: z.string().nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeCustomersCustomerCustomerAddressesCustomerAddressRecord =
	z.looseObject({
		id: z.number().nullish(),
		ignore_address_restrictions: flag.nullish(),
		address_name: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		company: z.string().nullish(),
		address1: z.string().nullish(),
		address2: z.string().nullish(),
		city: z.string().nullish(),
		region: z.string().nullish(),
		postal_code: z.string().nullish(),
		country: z.string().nullish(),
		phone: z.string().nullish(),
		is_default_billing: flag.nullish(),
		is_default_shipping: flag.nullish(),
		date_created: z.string().nullish(),
		date_modified: z.string().nullish(),
		related: related,
	});
const storeAttributesAttributeRecord = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	value: z.string().nullish(),
	visibility: z.string().nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeTransactionsTransactionRecord = z.looseObject({
	id: z.number().nullish(),
	display_id: numeric.nullish(),
	is_test: flag.nullish(),
	hide_transaction: flag.nullish(),
	data_is_fed: flag.nullish(),
	transaction_date: z.string().nullish(),
	locale_code: z.string().nullish(),
	customer_first_name: z.string().nullish(),
	customer_last_name: z.string().nullish(),
	customer_tax_id: z.string().nullish(),
	customer_email: z.string().nullish(),
	customer_ip: z.string().nullish(),
	ip_country: z.string().nullish(),
	user_agent: z.string().nullish(),
	total_item_price: numeric.nullish(),
	total_tax: numeric.nullish(),
	total_shipping: numeric.nullish(),
	total_future_shipping: numeric.nullish(),
	total_order: numeric.nullish(),
	status: z.string().nullish(),
	type: z.string().nullish(),
	source: z.string().nullish(),
	currency_code: z.string().nullish(),
	currency_symbol: z.string().nullish(),
	folder_id: numeric.nullish(),
	folder_uri: z.string().nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeCartsCartItemsItemRecord = z.looseObject({
	id: z.number().nullish(),
	item_category_uri: z.string().nullish(),
	name: z.string().nullish(),
	price: numeric.nullish(),
	quantity: numeric.nullish(),
	quantity_min: numeric.nullish(),
	quantity_max: numeric.nullish(),
	weight: numeric.nullish(),
	code: z.string().nullish(),
	parent_code: z.string().nullish(),
	discount_name: z.string().nullish(),
	discount_type: z.string().nullish(),
	discount_details: z.string().nullish(),
	subscription_frequency: z.string().nullish(),
	subscription_start_date: z.string().nullish(),
	subscription_next_transaction_date: z.string().nullish(),
	subscription_end_date: z.string().nullish(),
	is_future_line_item: flag.nullish(),
	shipto: z.string().nullish(),
	url: z.string().nullish(),
	image: z.string().nullish(),
	length: numeric.nullish(),
	width: numeric.nullish(),
	height: numeric.nullish(),
	expires: numeric.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeTransactionsTransactionPaymentsPaymentRecord = z.looseObject({
	id: z.number().nullish(),
	type: z.string().nullish(),
	gateway_type: z.string().nullish(),
	processor_response: z.string().nullish(),
	processor_response_details: z.string().nullish(),
	purchase_order: z.string().nullish(),
	cc_number_masked: z.string().nullish(),
	cc_type: z.string().nullish(),
	cc_exp_month: z.string().nullish(),
	cc_exp_year: z.string().nullish(),
	fraud_protection_score: numeric.nullish(),
	paypal_payer_id: z.string().nullish(),
	third_party_id: z.string().nullish(),
	amount: numeric.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeTransactionsTransactionShipmentsShipmentRecord = z.looseObject({
	id: z.number().nullish(),
	address_name: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	company: z.string().nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	region: z.string().nullish(),
	postal_code: z.string().nullish(),
	country: z.string().nullish(),
	phone: z.string().nullish(),
	shipping_service_id: numeric.nullish(),
	shipping_service_description: z.string().nullish(),
	total_item_price: numeric.nullish(),
	total_tax: numeric.nullish(),
	total_shipping: numeric.nullish(),
	total_price: numeric.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeTransactionsTransactionAppliedTaxesAppliedTaxRecord = z.looseObject({
	id: z.number().nullish(),
	rate: numeric.nullish(),
	name: z.string().nullish(),
	amount: numeric.nullish(),
	apply_to_handling: flag.nullish(),
	apply_to_shipping: flag.nullish(),
	is_future_tax: flag.nullish(),
	shipto: z.string().nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeTransactionsTransactionDiscountsDiscountRecord = z.looseObject({
	id: z.number().nullish(),
	code: z.string().nullish(),
	amount: numeric.nullish(),
	name: z.string().nullish(),
	display: z.string().nullish(),
	is_taxable: flag.nullish(),
	is_future_discount: flag.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeTransactionsTransactionCustomFieldsCustomFieldRecord = z.looseObject(
	{
		id: z.number().nullish(),
		name: z.string().nullish(),
		value: z.string().nullish(),
		is_hidden: flag.nullish(),
		date_created: z.string().nullish(),
		date_modified: z.string().nullish(),
		related: related,
	},
);
const storeTransactionsTransactionTransactionLogsTransactionLogDetailRecord =
	z.looseObject({
		id: z.number().nullish(),
		request_type: z.string().nullish(),
		reference: z.string().nullish(),
		log: z.string().nullish(),
		related: related,
	});
const storeTransactionsTransactionBillingAddressesBillingAddressRecord =
	z.looseObject({
		id: z.number().nullish(),
		address_name: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		company: z.string().nullish(),
		address1: z.string().nullish(),
		address2: z.string().nullish(),
		city: z.string().nullish(),
		region: z.string().nullish(),
		postal_code: z.string().nullish(),
		country: z.string().nullish(),
		phone: z.string().nullish(),
		is_default_billing: flag.nullish(),
		is_default_shipping: flag.nullish(),
		date_created: z.string().nullish(),
		date_modified: z.string().nullish(),
		related: related,
	});
const transactionFolderRecord = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	is_default: flag.nullish(),
	sort_order: numeric.nullish(),
	color: z.string().nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeSubscriptionsSubscriptionRecord = z.looseObject({
	id: z.number().nullish(),
	start_date: z.string().nullish(),
	next_transaction_date: z.string().nullish(),
	end_date: z.string().nullish(),
	frequency: z.string().nullish(),
	error_message: z.string().nullish(),
	past_due_amount: numeric.nullish(),
	first_failed_transaction_date: z.string().nullish(),
	is_active: flag.nullish(),
	third_party_id: z.string().nullish(),
	payment_type: z.string().nullish(),
	cancellation_source: z.string().nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeSubscriptionLogsSubscriptionLogRecord = z.looseObject({
	id: z.number().nullish(),
	type: z.string().nullish(),
	source: z.string().nullish(),
	error_message: z.string().nullish(),
	date_created: z.string().nullish(),
	related: related,
});
const storeSubscriptionUpcomingItemsSubscriptionUpcomingItemRecord =
	z.looseObject({
		id: z.number().nullish(),
		renewal_sequence: numeric.nullish(),
		next_transaction_date: z.string().nullish(),
		product_code: z.string().nullish(),
		product_name: z.string().nullish(),
		product_price: numeric.nullish(),
		product_quantity: numeric.nullish(),
		product_discount_amount: numeric.nullish(),
		line_item_subtotal: numeric.nullish(),
		frequency: z.string().nullish(),
		currency_code: z.string().nullish(),
		date_created: z.string().nullish(),
		related: related,
	});
const storeSubscriptionSettingsRecord = z.looseObject({
	id: z.number().nullish(),
	automatically_charge_past_due_amount: flag.nullish(),
	clear_past_due_amounts_on_success: flag.nullish(),
	past_due_amount_handling: z.string().nullish(),
	reset_nextdate_on_makeup_payment: flag.nullish(),
	reattempt_schedule: z.string().nullish(),
	reattempt_bypass_logic: z.string().nullish(),
	reattempt_bypass_strings: z.string().nullish(),
	expiring_soon_payment_reminder_schedule: z.string().nullish(),
	reminder_email_schedule: z.string().nullish(),
	cancellation_schedule: numeric.nullish(),
	cancel_enddate_config: z.string().nullish(),
	send_email_receipts_for_automated_billing: flag.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeSubscriptionMrrSnapshotsSubscriptionMrrSnapshotRecord =
	z.looseObject({
		id: z.number().nullish(),
		snapshot_date: z.string().nullish(),
		currency_code: z.string().nullish(),
		active_count: numeric.nullish(),
		new_count: numeric.nullish(),
		cancelled_count: numeric.nullish(),
		past_due_count: numeric.nullish(),
		mrr: numeric.nullish(),
		new_mrr: numeric.nullish(),
		churned_mrr: numeric.nullish(),
		expansion_mrr: numeric.nullish(),
		contraction_mrr: numeric.nullish(),
		net_new_mrr: numeric.nullish(),
		collected_amount: numeric.nullish(),
		refunded_amount: numeric.nullish(),
		failed_amount: numeric.nullish(),
		past_due_total: numeric.nullish(),
		dunning_reattempts: numeric.nullish(),
		dunning_recovered_count: numeric.nullish(),
		dunning_recovered_amount: numeric.nullish(),
		dunning_emails_sent: numeric.nullish(),
		dunning_auto_cancelled: numeric.nullish(),
		date_created: z.string().nullish(),
		related: related,
	});
const storeCartsCartRecord = z.looseObject({
	id: z.number().nullish(),
	customer_uri: z.string().nullish(),
	customer_email: z.string().nullish(),
	payment_method_uri: z.string().nullish(),
	template_set_uri: z.string().nullish(),
	language: z.string().nullish(),
	locale_code: z.string().nullish(),
	currency_code: z.string().nullish(),
	currency_symbol: z.string().nullish(),
	use_customer_shipping_address: flag.nullish(),
	billing_first_name: z.string().nullish(),
	billing_last_name: z.string().nullish(),
	billing_company: z.string().nullish(),
	billing_address1: z.string().nullish(),
	billing_address2: z.string().nullish(),
	billing_address_name: z.string().nullish(),
	billing_city: z.string().nullish(),
	billing_state: z.string().nullish(),
	billing_postal_code: z.string().nullish(),
	billing_country: z.string().nullish(),
	billing_phone: z.string().nullish(),
	shipping_first_name: z.string().nullish(),
	shipping_last_name: z.string().nullish(),
	shipping_company: z.string().nullish(),
	shipping_address1: z.string().nullish(),
	shipping_address2: z.string().nullish(),
	shipping_address_name: z.string().nullish(),
	shipping_city: z.string().nullish(),
	shipping_state: z.string().nullish(),
	shipping_postal_code: z.string().nullish(),
	shipping_country: z.string().nullish(),
	shipping_phone: z.string().nullish(),
	total_item_price: numeric.nullish(),
	total_tax: numeric.nullish(),
	total_shipping: numeric.nullish(),
	total_future_shipping: numeric.nullish(),
	total_order: numeric.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeCartsCartItemsItemItemOptionsItemOptionRecord = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	value: z.string().nullish(),
	price_mod: numeric.nullish(),
	weight_mod: numeric.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeCartsCartAppliedCouponCodesAppliedCouponCodeRecord = z.looseObject({
	id: z.number().nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	amount: numeric.nullish(),
	is_taxable: flag.nullish(),
	ignore_usage_limits: flag.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeCouponsCouponRecord = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	number_of_uses_allowed: numeric.nullish(),
	number_of_uses_to_date: numeric.nullish(),
	number_of_uses_allowed_per_customer: numeric.nullish(),
	number_of_uses_allowed_per_code: numeric.nullish(),
	product_code_restrictions: z.string().nullish(),
	item_option_restrictions: z.json().nullish(),
	coupon_discount_type: z.string().nullish(),
	coupon_discount_details: z.string().nullish(),
	combinable: flag.nullish(),
	shared_codes_allowed: flag.nullish(),
	multiple_codes_allowed: flag.nullish(),
	exclude_category_discounts: flag.nullish(),
	exclude_line_item_discounts: flag.nullish(),
	is_taxable: flag.nullish(),
	customer_auto_apply: flag.nullish(),
	customer_attribute_restrictions: z.string().nullish(),
	customer_subscription_restrictions: z.string().nullish(),
	inclusive_tax_rate: numeric.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeCouponsCouponCouponCodesCouponCodeRecord = z.looseObject({
	id: z.number().nullish(),
	code: z.string().nullish(),
	number_of_uses_to_date: numeric.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeCouponsCouponCouponCodesCouponCodeCouponCodeTransactionsCouponCodeTransactionRecord =
	z.looseObject({
		id: z.number().nullish(),
		date_created: z.string().nullish(),
		date_modified: z.string().nullish(),
		related: related,
	});
const storeGiftCardsGiftCardRecord = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	currency_code: z.string().nullish(),
	expires_after: z.string().nullish(),
	product_code_restrictions: z.string().nullish(),
	sku: z.string().nullish(),
	provisioning_config: z.json().nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeGiftCardCodesGiftCardCodeRecord = z.looseObject({
	id: z.number().nullish(),
	code: z.string().nullish(),
	current_balance: numeric.nullish(),
	end_date: z.string().nullish(),
	customer_id: numeric.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeItemCategoriesItemCategoryRecord = z.looseObject({
	id: z.number().nullish(),
	admin_email_template_uri: z.string().nullish(),
	customer_email_template_uri: z.string().nullish(),
	gift_recipient_email_template_uri: z.string().nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	item_delivery_type: z.string().nullish(),
	max_downloads_per_customer: numeric.nullish(),
	max_downloads_time_period: numeric.nullish(),
	customs_value: numeric.nullish(),
	default_weight: numeric.nullish(),
	default_weight_unit: z.string().nullish(),
	default_length_unit: z.string().nullish(),
	shipping_flat_rate: numeric.nullish(),
	shipping_flat_rate_type: z.string().nullish(),
	handling_fee_type: z.string().nullish(),
	handling_fee: numeric.nullish(),
	handling_fee_minimum: numeric.nullish(),
	handling_fee_percentage: numeric.nullish(),
	discount_type: z.string().nullish(),
	discount_name: z.string().nullish(),
	discount_details: z.string().nullish(),
	send_customer_email: flag.nullish(),
	send_admin_email: flag.nullish(),
	admin_email: z.string().nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeTaxesTaxRecord = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	country: z.string().nullish(),
	region: z.string().nullish(),
	city: z.string().nullish(),
	is_live: flag.nullish(),
	service_provider: z.string().nullish(),
	apply_to_shipping: flag.nullish(),
	use_origin_rates: flag.nullish(),
	exempt_all_customer_tax_ids: flag.nullish(),
	rate: numeric.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeDownloadablesDownloadableRecord = z.looseObject({
	id: z.number().nullish(),
	item_category_uri: z.string().nullish(),
	name: z.string().nullish(),
	code: z.string().nullish(),
	price: numeric.nullish(),
	file_name: z.string().nullish(),
	file_size: numeric.nullish(),
	upload_date: z.string().nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeErrorEntriesErrorEntryRecord = z.looseObject({
	id: z.number().nullish(),
	url: z.string().nullish(),
	error_message: z.string().nullish(),
	user_agent: z.string().nullish(),
	referer: z.string().nullish(),
	ip_address: z.string().nullish(),
	ip_country: z.string().nullish(),
	post_values: z.string().nullish(),
	get_values: z.string().nullish(),
	hide_error: flag.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeReportsReportRecord = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	version: z.string().nullish(),
	datetime_start: z.string().nullish(),
	datetime_end: z.string().nullish(),
	status: z.string().nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
	download_url: z.string().nullish(),
});
const stamp = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d ([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/)
	.refine(exists, 'Use a date that exists')
	.describe('Such as 2026-12-31 23:59:59, in the timezone of the store.');
const storePaymentMethodsExpiringPaymentMethodExpiringRecord = z.looseObject({
	id: z.number().nullish(),
	months_before_expiration: numeric.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	cc_type: z.string().nullish(),
	cc_number_masked: z.string().nullish(),
	cc_exp_month: z.string().nullish(),
	cc_exp_year: z.string().nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});
const storeWebhooksWebhookRecord = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	format: z.string().nullish(),
	version: numeric.nullish(),
	url: z.string().nullish(),
	query: z.string().nullish(),
	event_resource: z.string().nullish(),
	is_active: flag.nullish(),
	date_created: z.string().nullish(),
	date_modified: z.string().nullish(),
	related: related,
});

export const foxyioEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'stores.get': z.strictObject({ store_id: positive }),
	'stores.listUsers': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'customers.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'customers.get': z.strictObject({ customer_id: positive, zoom: zoom }),
	'customers.create': z.strictObject({
		store_id: positive,
		body: z.strictObject({
			first_name: z
				.string()
				.max(50)
				.optional()
				.describe("The customer's given name."),
			last_name: z
				.string()
				.max(50)
				.optional()
				.describe("The customer's surname."),
			email: email.describe(
				"The customer's email address. This is used as the login to the FoxyCart checkout for this customer.",
			),
			tax_id: z
				.string()
				.max(50)
				.optional()
				.describe('A tax identification number for this customer.'),
		}),
	}),
	'customers.update': z.strictObject({
		customer_id: positive,
		body: z
			.strictObject({
				first_name: z
					.string()
					.max(50)
					.optional()
					.describe("The customer's given name."),
				last_name: z
					.string()
					.max(50)
					.optional()
					.describe("The customer's surname."),
				tax_id: z
					.string()
					.max(50)
					.optional()
					.describe('A tax identification number for this customer.'),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'customers.changeEmail': z.strictObject({
		customer_id: positive,
		body: z.strictObject({
			email: email.describe(
				"The customer's email address. This is used as the login to the FoxyCart checkout for this customer.",
			),
		}),
	}),
	'customers.delete': z.strictObject({ customer_id: positive }),
	'customers.getPaymentMethod': z.strictObject({
		customer_id: positive,
		zoom: zoom,
	}),
	'customerAddresses.list': z.strictObject({
		customer_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'customerAddresses.get': z.strictObject({ address_id: positive, zoom: zoom }),
	'customerAddresses.create': z.strictObject({
		customer_id: positive,
		body: z.strictObject({
			address_name: z
				.string()
				.max(100)
				.describe(
					'The name of this address. This is also the value used as the shipto entry for a multiship item. Must be unique per customer.',
				),
			first_name: z
				.string()
				.max(50)
				.optional()
				.describe('The given name associated with this address.'),
			last_name: z
				.string()
				.max(50)
				.optional()
				.describe('The surname associated with this address.'),
			company: z
				.string()
				.max(50)
				.optional()
				.describe('The company associated with this address.'),
			address1: z
				.string()
				.max(100)
				.describe('The first line of the street address.'),
			address2: z
				.string()
				.max(100)
				.optional()
				.describe('The second line of the street address.'),
			city: z.string().max(50).optional().describe('The city of this address.'),
			region: z
				.string()
				.max(50)
				.optional()
				.describe(
					"The two character code for states in the United States. Other countries may call this a province. When a two character code isn't available, use the full region name. 2 characters if code exists, otherwise.",
				),
			postal_code: z
				.string()
				.max(50)
				.optional()
				.describe('The postal code of this address.'),
			country: z
				.string()
				.optional()
				.describe(
					'The country code of this address. Two character ISO 3166-1-alpha-2 code.',
				),
			phone: z
				.string()
				.max(50)
				.optional()
				.describe('The phone of this address.'),
		}),
	}),
	'customerAddresses.update': z.strictObject({
		address_id: positive,
		body: z
			.strictObject({
				address_name: z
					.string()
					.max(100)
					.optional()
					.describe(
						'The name of this address. This is also the value used as the shipto entry for a multiship item. Must be unique per customer.',
					),
				first_name: z
					.string()
					.max(50)
					.optional()
					.describe('The given name associated with this address.'),
				last_name: z
					.string()
					.max(50)
					.optional()
					.describe('The surname associated with this address.'),
				company: z
					.string()
					.max(50)
					.optional()
					.describe('The company associated with this address.'),
				address1: z
					.string()
					.max(100)
					.optional()
					.describe('The first line of the street address.'),
				address2: z
					.string()
					.max(100)
					.optional()
					.describe('The second line of the street address.'),
				city: z
					.string()
					.max(50)
					.optional()
					.describe('The city of this address.'),
				region: z
					.string()
					.max(50)
					.optional()
					.describe(
						"The two character code for states in the United States. Other countries may call this a province. When a two character code isn't available, use the full region name. 2 characters if code exists, otherwise.",
					),
				postal_code: z
					.string()
					.max(50)
					.optional()
					.describe('The postal code of this address.'),
				country: z
					.string()
					.optional()
					.describe(
						'The country code of this address. Two character ISO 3166-1-alpha-2 code.',
					),
				phone: z
					.string()
					.max(50)
					.optional()
					.describe('The phone of this address.'),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'customerAddresses.delete': z.strictObject({ address_id: positive }),
	'storeAttributes.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'storeAttributes.create': z.strictObject({
		store_id: positive,
		body: z.strictObject({
			name: z.string().min(1).max(500),
			value: z.string().min(1).max(1000),
			visibility: z
				.enum(['private', 'restricted'])
				.describe(
					'restricted: only the OAuth client that made it can read it. It cannot be changed later.',
				),
		}),
	}),
	'storeAttributes.createPublic': z.strictObject({
		store_id: positive,
		body: z.strictObject({
			name: z.string().min(1).max(500),
			value: z.string().min(1).max(1000),
		}),
	}),
	'storeAttributes.update': z.strictObject({
		attribute_id: positive,
		body: z
			.strictObject({
				name: z.string().min(1).max(500).optional(),
				value: z.string().min(1).max(1000).optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'storeAttributes.delete': z.strictObject({ attribute_id: positive }),
	'customerAttributes.list': z.strictObject({
		customer_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'customerAttributes.create': z.strictObject({
		customer_id: positive,
		body: z.strictObject({
			name: z.string().min(1).max(500),
			value: z.string().min(1).max(1000),
			visibility: z
				.enum(['private', 'restricted'])
				.describe(
					'restricted: only the OAuth client that made it can read it. It cannot be changed later.',
				),
		}),
	}),
	'customerAttributes.createPublic': z.strictObject({
		customer_id: positive,
		body: z.strictObject({
			name: z.string().min(1).max(500),
			value: z.string().min(1).max(1000),
		}),
	}),
	'customerAttributes.update': z.strictObject({
		attribute_id: positive,
		body: z
			.strictObject({
				name: z.string().min(1).max(500).optional(),
				value: z.string().min(1).max(1000).optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'customerAttributes.delete': z.strictObject({ attribute_id: positive }),
	'transactionAttributes.list': z.strictObject({
		transaction_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'transactionAttributes.create': z.strictObject({
		transaction_id: positive,
		body: z.strictObject({
			name: z.string().min(1).max(500),
			value: z.string().min(1).max(1000),
			visibility: z
				.enum(['private', 'restricted'])
				.describe(
					'restricted: only the OAuth client that made it can read it. It cannot be changed later.',
				),
		}),
	}),
	'transactionAttributes.createPublic': z.strictObject({
		transaction_id: positive,
		body: z.strictObject({
			name: z.string().min(1).max(500),
			value: z.string().min(1).max(1000),
		}),
	}),
	'transactionAttributes.update': z.strictObject({
		attribute_id: positive,
		body: z
			.strictObject({
				name: z.string().min(1).max(500).optional(),
				value: z.string().min(1).max(1000).optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'transactionAttributes.delete': z.strictObject({ attribute_id: positive }),
	'subscriptionAttributes.list': z.strictObject({
		subscription_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'subscriptionAttributes.create': z.strictObject({
		subscription_id: positive,
		body: z.strictObject({
			name: z.string().min(1).max(500),
			value: z.string().min(1).max(1000),
			visibility: z
				.enum(['private', 'restricted'])
				.describe(
					'restricted: only the OAuth client that made it can read it. It cannot be changed later.',
				),
		}),
	}),
	'subscriptionAttributes.createPublic': z.strictObject({
		subscription_id: positive,
		body: z.strictObject({
			name: z.string().min(1).max(500),
			value: z.string().min(1).max(1000),
		}),
	}),
	'subscriptionAttributes.update': z.strictObject({
		attribute_id: positive,
		body: z
			.strictObject({
				name: z.string().min(1).max(500).optional(),
				value: z.string().min(1).max(1000).optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'subscriptionAttributes.delete': z.strictObject({ attribute_id: positive }),
	'transactions.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'transactions.get': z.strictObject({ transaction_id: positive, zoom: zoom }),
	'transactions.update': z.strictObject({
		transaction_id: positive,
		body: z.strictObject({
			hide_transaction: z.boolean().describe('true archives it.'),
		}),
	}),
	'transactions.capture': z.strictObject({ transaction_id: positive }),
	'transactions.void': z.strictObject({ transaction_id: positive }),
	'transactions.refund': z.strictObject({ transaction_id: positive }),
	'transactions.sendEmails': z.strictObject({ transaction_id: positive }),
	'transactions.listItems': z.strictObject({
		transaction_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'transactions.listPayments': z.strictObject({
		transaction_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'transactions.listShipments': z.strictObject({
		transaction_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'transactions.listTaxes': z.strictObject({
		transaction_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'transactions.listDiscounts': z.strictObject({
		transaction_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'transactions.listCustomFields': z.strictObject({
		transaction_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'transactions.listLogs': z.strictObject({
		transaction_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'transactions.listBillingAddresses': z.strictObject({
		transaction_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'transactionFolders.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'transactionFolders.create': z.strictObject({
		store_id: positive,
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'transactionFolders.moveTransaction': z.strictObject({
		transaction_id: positive,
		body: z.strictObject({ folder_id: z.number().int().positive().nullable() }),
	}),
	'transactionFolders.delete': z.strictObject({ folder_id: positive }),
	'subscriptions.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'subscriptions.get': z.strictObject({
		subscription_id: positive,
		zoom: zoom,
	}),
	'subscriptions.update': z.strictObject({
		subscription_id: positive,
		body: z
			.strictObject({
				next_transaction_date: day
					.optional()
					.describe(
						'The date for when this subscription will run again. Must be in the future.',
					),
				frequency: frequency
					.optional()
					.describe(
						'This determines how often this subscription will be processed. The format is a number followed by a date type such as d (day), w (week), m (month), or y (year). You can also use .5m for twice a month. The format must be valid, such as 1m, 3w, 45d, etc.',
					),
				past_due_amount: z
					.number()
					.min(0)
					.optional()
					.describe(
						"If a subscription payment is missed, this amount will be increased by that payment. The next time the subscription runs, it will be charged automatically, depending on your store's subscription settings. In the store's currency, such as 19.95, not cents.",
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'subscriptions.cancel': z.strictObject({
		subscription_id: positive,
		body: z.strictObject({
			end_date: day.describe(
				'If set, the date this subscription will end. The subscription will not run on this day. Must be in the future.',
			),
		}),
	}),
	'subscriptions.keep': z.strictObject({
		subscription_id: positive,
		body: z.strictObject({
			end_date: z.null().describe('Always null: no end date.'),
		}),
	}),
	'subscriptions.chargePastDue': z.strictObject({ subscription_id: positive }),
	'subscriptions.listLogs': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'subscriptions.listUpcoming': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'subscriptions.getSettings': z.strictObject({
		store_id: positive,
		zoom: zoom,
	}),
	'subscriptions.listRevenueSnapshots': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'carts.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'carts.get': z.strictObject({ cart_id: positive, zoom: zoom }),
	'carts.create': z.strictObject({
		store_id: positive,
		body: z.strictObject({
			customer_id: z
				.number()
				.int()
				.positive()
				.optional()
				.describe(
					'The customer the cart belongs to. Their addresses fill the cart.',
				),
			customer_email: email
				.optional()
				.describe(
					'This value will be populated when customer_uri is set, but can be set separately (for instance, if the customer is unknown or new). Note that setting customer_uri will overwrite this value, and you will receive an error if you set both customer_email and customer_uri with a mismatched email address.',
				),
			use_customer_shipping_address: z
				.boolean()
				.optional()
				.describe(
					"This value determines how an attached customer's addresses should be handled in the event the cart resource is POSTed to. When false, the customer's billing address will be used for both the billing and shipping addresses. True or false, 1 or 0.",
				),
			billing_first_name: z
				.string()
				.optional()
				.describe('The given name associated with the billing address.'),
			billing_last_name: z
				.string()
				.optional()
				.describe('The surname associated with the billing address.'),
			billing_company: z
				.string()
				.optional()
				.describe('The company associated with the billing address.'),
			billing_address1: z
				.string()
				.optional()
				.describe('The first line of billing street address.'),
			billing_address2: z
				.string()
				.optional()
				.describe('The second line of the billing street address.'),
			billing_address_name: z
				.string()
				.optional()
				.describe('The name of the billing address. Used for multiship items.'),
			billing_city: z.string().optional().describe('The city of this address.'),
			billing_state: z
				.string()
				.optional()
				.describe(
					'The state or region of the billing address. Two character US state abbreviation or full region name for other countries.',
				),
			billing_postal_code: z
				.string()
				.optional()
				.describe('The postal code of the billing address.'),
			billing_country: z
				.string()
				.optional()
				.describe('The country code of the billing address.'),
			billing_phone: z
				.string()
				.optional()
				.describe('The phone of the billing address.'),
			shipping_first_name: z
				.string()
				.optional()
				.describe('The given name associated with the shipping address.'),
			shipping_last_name: z
				.string()
				.optional()
				.describe('The surname associated with the shipping address.'),
			shipping_company: z
				.string()
				.optional()
				.describe('The company associated with the shipping address.'),
			shipping_address1: z
				.string()
				.optional()
				.describe('The first line of shipping street address.'),
			shipping_address2: z
				.string()
				.optional()
				.describe('The second line of the shipping street address.'),
			shipping_address_name: z
				.string()
				.optional()
				.describe(
					'The name of the shipping address. Used for multiship items.',
				),
			shipping_city: z
				.string()
				.optional()
				.describe('The city of this address.'),
			shipping_state: z
				.string()
				.optional()
				.describe(
					'The state or region of the shipping address. Two character US state abbreviation or full region name for other countries.',
				),
			shipping_postal_code: z
				.string()
				.optional()
				.describe('The postal code of the shipping address.'),
			shipping_country: z
				.string()
				.optional()
				.describe('The country code of the shipping address.'),
			shipping_phone: z
				.string()
				.optional()
				.describe('The phone of the shipping address.'),
		}),
	}),
	'carts.update': z.strictObject({
		cart_id: positive,
		body: z
			.strictObject({
				customer_id: z
					.number()
					.int()
					.positive()
					.optional()
					.describe(
						'The customer the cart belongs to. Their addresses fill the cart.',
					),
				customer_email: email
					.optional()
					.describe(
						'This value will be populated when customer_uri is set, but can be set separately (for instance, if the customer is unknown or new). Note that setting customer_uri will overwrite this value, and you will receive an error if you set both customer_email and customer_uri with a mismatched email address.',
					),
				use_customer_shipping_address: z
					.boolean()
					.optional()
					.describe(
						"This value determines how an attached customer's addresses should be handled in the event the cart resource is POSTed to. When false, the customer's billing address will be used for both the billing and shipping addresses. True or false, 1 or 0.",
					),
				billing_first_name: z
					.string()
					.optional()
					.describe('The given name associated with the billing address.'),
				billing_last_name: z
					.string()
					.optional()
					.describe('The surname associated with the billing address.'),
				billing_company: z
					.string()
					.optional()
					.describe('The company associated with the billing address.'),
				billing_address1: z
					.string()
					.optional()
					.describe('The first line of billing street address.'),
				billing_address2: z
					.string()
					.optional()
					.describe('The second line of the billing street address.'),
				billing_address_name: z
					.string()
					.optional()
					.describe(
						'The name of the billing address. Used for multiship items.',
					),
				billing_city: z
					.string()
					.optional()
					.describe('The city of this address.'),
				billing_state: z
					.string()
					.optional()
					.describe(
						'The state or region of the billing address. Two character US state abbreviation or full region name for other countries.',
					),
				billing_postal_code: z
					.string()
					.optional()
					.describe('The postal code of the billing address.'),
				billing_country: z
					.string()
					.optional()
					.describe('The country code of the billing address.'),
				billing_phone: z
					.string()
					.optional()
					.describe('The phone of the billing address.'),
				shipping_first_name: z
					.string()
					.optional()
					.describe('The given name associated with the shipping address.'),
				shipping_last_name: z
					.string()
					.optional()
					.describe('The surname associated with the shipping address.'),
				shipping_company: z
					.string()
					.optional()
					.describe('The company associated with the shipping address.'),
				shipping_address1: z
					.string()
					.optional()
					.describe('The first line of shipping street address.'),
				shipping_address2: z
					.string()
					.optional()
					.describe('The second line of the shipping street address.'),
				shipping_address_name: z
					.string()
					.optional()
					.describe(
						'The name of the shipping address. Used for multiship items.',
					),
				shipping_city: z
					.string()
					.optional()
					.describe('The city of this address.'),
				shipping_state: z
					.string()
					.optional()
					.describe(
						'The state or region of the shipping address. Two character US state abbreviation or full region name for other countries.',
					),
				shipping_postal_code: z
					.string()
					.optional()
					.describe('The postal code of the shipping address.'),
				shipping_country: z
					.string()
					.optional()
					.describe('The country code of the shipping address.'),
				shipping_phone: z
					.string()
					.optional()
					.describe('The phone of the shipping address.'),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'carts.charge': z.strictObject({ cart_id: positive }),
	'carts.createLink': z.strictObject({ cart_id: positive }),
	'carts.delete': z.strictObject({ cart_id: positive }),
	'cartItems.list': z.strictObject({
		cart_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'cartItems.add': z.strictObject({
		cart_id: positive,
		body: z.strictObject({
			item_category_uri: categoryUri
				.optional()
				.describe(
					'The full API URI of the item category associated with this item.',
				),
			name: z.string().max(255).describe('The name of this item.'),
			price: z
				.number()
				.min(0)
				.describe(
					"The price of this item. This represents the base price of the item before any item option modifiers. In the store's currency, such as 19.95, not cents.",
				),
			quantity: z
				.number()
				.positive()
				.optional()
				.describe(
					'The number of items in the cart or transaction. When adding products to the cart, if all properties are identical, the quantity will be incremented accordingly. Default: 1',
				),
			quantity_min: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Minimum quantity that should be allowed per product, per cart. If the quantity is less than this, the quantity will be updated automatically to this number.',
				),
			quantity_max: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Maximum quantity that should be allowed per product, per cart. If the quantity is more than this, the quantity will be updated automatically to this amount.',
				),
			weight: z
				.number()
				.min(0)
				.optional()
				.describe(
					"This item's per-item weight, used for shipping rate requests.",
				),
			code: z
				.string()
				.max(200)
				.optional()
				.describe(
					'Item code. Can be used however you would like (internal use, product SKU, etc.).',
				),
			parent_code: z
				.string()
				.max(200)
				.optional()
				.describe(
					'Parent item code. Used if this should be a child product in a bundle.',
				),
			subscription_frequency: frequency
				.optional()
				.describe(
					'This determines how often this subscription will be processed. The format is a number followed by a date type such as d (day), w (week), m (month), or y (year). You can also use .5m for twice a month. Read only if connected to an existing subscription.',
				),
			subscription_start_date: day
				.optional()
				.describe(
					'The original date this subscription began or will begin if set in the future. To modify this value for an existing subscription, you must modify the subscription directly. Read only if connected to an existing subscription.',
				),
			subscription_next_transaction_date: day
				.optional()
				.describe(
					'The date for when this subscription will run again. To modify this value for an existing subscription, you must modify the subscription directly. Must be in the future. Read only if connected to an existing subscription.',
				),
			subscription_end_date: day
				.optional()
				.describe(
					'If set, the date this subscription will end. The subscription will not run on this day. Must be in the future. Read only if connected to an existing subscription.',
				),
			shipto: z
				.string()
				.max(100)
				.optional()
				.describe(
					'Used for multiship to assign this item to a specific shipment. This value will be the address name of the shipment.',
				),
			url: z
				.url()
				.max(200)
				.optional()
				.describe(
					'The full item url for the customer to view this item online.',
				),
			image: z
				.url()
				.max(200)
				.optional()
				.describe(
					'The full image url for the customer to view an image of this item online.',
				),
		}),
	}),
	'cartItems.update': z.strictObject({
		item_id: positive,
		body: z
			.strictObject({
				item_category_uri: categoryUri
					.optional()
					.describe(
						'The full API URI of the item category associated with this item.',
					),
				name: z.string().max(255).optional().describe('The name of this item.'),
				price: z
					.number()
					.min(0)
					.optional()
					.describe(
						"The price of this item. This represents the base price of the item before any item option modifiers. In the store's currency, such as 19.95, not cents.",
					),
				quantity: z
					.number()
					.positive()
					.optional()
					.describe(
						'The number of items in the cart or transaction. When adding products to the cart, if all properties are identical, the quantity will be incremented accordingly. Default: 1',
					),
				quantity_min: z
					.number()
					.min(0)
					.optional()
					.describe(
						'Minimum quantity that should be allowed per product, per cart. If the quantity is less than this, the quantity will be updated automatically to this number.',
					),
				quantity_max: z
					.number()
					.min(0)
					.optional()
					.describe(
						'Maximum quantity that should be allowed per product, per cart. If the quantity is more than this, the quantity will be updated automatically to this amount.',
					),
				weight: z
					.number()
					.min(0)
					.optional()
					.describe(
						"This item's per-item weight, used for shipping rate requests.",
					),
				code: z
					.string()
					.max(200)
					.optional()
					.describe(
						'Item code. Can be used however you would like (internal use, product SKU, etc.).',
					),
				parent_code: z
					.string()
					.max(200)
					.optional()
					.describe(
						'Parent item code. Used if this should be a child product in a bundle.',
					),
				subscription_frequency: frequency
					.optional()
					.describe(
						'This determines how often this subscription will be processed. The format is a number followed by a date type such as d (day), w (week), m (month), or y (year). You can also use .5m for twice a month. Read only if connected to an existing subscription.',
					),
				subscription_start_date: day
					.optional()
					.describe(
						'The original date this subscription began or will begin if set in the future. To modify this value for an existing subscription, you must modify the subscription directly. Read only if connected to an existing subscription.',
					),
				subscription_next_transaction_date: day
					.optional()
					.describe(
						'The date for when this subscription will run again. To modify this value for an existing subscription, you must modify the subscription directly. Must be in the future. Read only if connected to an existing subscription.',
					),
				subscription_end_date: day
					.optional()
					.describe(
						'If set, the date this subscription will end. The subscription will not run on this day. Must be in the future. Read only if connected to an existing subscription.',
					),
				shipto: z
					.string()
					.max(100)
					.optional()
					.describe(
						'Used for multiship to assign this item to a specific shipment. This value will be the address name of the shipment.',
					),
				url: z
					.url()
					.max(200)
					.optional()
					.describe(
						'The full item url for the customer to view this item online.',
					),
				image: z
					.url()
					.max(200)
					.optional()
					.describe(
						'The full image url for the customer to view an image of this item online.',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'cartItems.delete': z.strictObject({ item_id: positive }),
	'cartItems.listOptions': z.strictObject({
		item_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'cartItems.addOption': z.strictObject({
		item_id: positive,
		body: z.strictObject({
			name: z.string().max(100).describe('The name of this item option.'),
			value: z.string().max(1024).describe('The value of this item option.'),
			price_mod: z
				.number()
				.optional()
				.describe(
					"The price modifier for this item option. The price of the item in the cart will be adjusted by this amount because of this item option. Added to the price. In the store's currency, such as 19.95, not cents.",
				),
			weight_mod: z
				.number()
				.optional()
				.describe(
					'The weight modifier for this item option. The weight of the item in the cart will be adjusted by this amount because of this item option. Up to three decimal places.',
				),
		}),
	}),
	'cartCoupons.list': z.strictObject({
		cart_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'cartCoupons.apply': z.strictObject({
		cart_id: positive,
		body: z.strictObject({ code: z.string().min(1) }),
	}),
	'cartCoupons.remove': z.strictObject({ applied_coupon_id: positive }),
	'coupons.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'coupons.get': z.strictObject({ coupon_id: positive, zoom: zoom }),
	'coupons.create': z.strictObject({
		store_id: positive,
		body: z.strictObject({
			name: z
				.string()
				.max(50)
				.describe(
					'The name of this coupon. This will be for your own use and displayed to the customer.',
				),
			start_date: day
				.nullable()
				.optional()
				.describe(
					"If you want this coupon's usage to be limited by a time frame or start in the future, add a start date here. To clear it out, set an empty value or use 0000-00-00.",
				),
			end_date: day
				.nullable()
				.optional()
				.describe(
					"If you want this coupon's usage to be limited by a time frame or end in the future, add an end date here. To clear it out, set an empty value or use 0000-00-00.",
				),
			number_of_uses_allowed: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'This is the total number of times this coupon is allowed to be used. This can be helpful for promotions that involve offering a discount to the first 100 customers, as an example, even though more than 100 coupon codes were given out.',
				),
			number_of_uses_allowed_per_customer: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'If each customer is only allowed to use this coupon once, enter 1 here. This is based off of the customer email address, not a payment method, ip address, shipping address or browser cookie. Leave as 0 to ignore this feature. 0 means unlimited.',
				),
			number_of_uses_allowed_per_code: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'If you want to limit the number of uses per individual coupon code, enter that number here. If you want each code to only be used once, enter 1 here. Leave as 0 to ignore this feature. 0 means unlimited.',
				),
			product_code_restrictions: z
				.string()
				.max(5000)
				.optional()
				.describe(
					'This limits which products the coupon will apply to. Enter a comma separated list of product codes or partial product codes, optionally using * as a wild card at the beginning, end, or middle of the value. Empty means every product.',
				),
			item_option_restrictions: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe(
					'This restricts the usage of a coupon code based on an item\'s item_option key and value. So `{"author": ["Agatha*", "*brown"]}` will match the item where item option "author" is "Agatha Christie" or "Dan Brown". null means every product.',
				),
			coupon_discount_type: z
				.enum([
					'quantity_amount',
					'quantity_percentage',
					'price_amount',
					'price_percentage',
				])
				.describe('This specifies what type of discount will be applied.'),
			coupon_discount_details: z
				.string()
				.max(200)
				.describe(
					'This is the string that determines the tiers and amounts that make up your discount. For example, 2-.50|10-3|50-5 means "between 2 and 9 is discounted by .5 per product, 10 and 49 by 3 per product and 50 and over by 5 per product".',
				),
			combinable: z
				.boolean()
				.optional()
				.describe(
					'If this coupon can be combined with other coupons, check this check box. If this box is unchecked, the coupon will not be added to the cart if another coupon is already in the cart.',
				),
			shared_codes_allowed: z
				.boolean()
				.optional()
				.describe(
					'Enables code sharing between coupons. If true, coupon codes from this coupon can also be used by other coupons that also have shared codes enabled.',
				),
			multiple_codes_allowed: z
				.boolean()
				.optional()
				.describe(
					'Set to true if you want to allow your customers to use multiple coupon codes from this coupon on the same order. If false, the customer will see an error if they try to add another coupon code if one for this coupon is already in the cart.',
				),
			exclude_category_discounts: z
				.boolean()
				.optional()
				.describe(
					'Set to true if you want to ensure category discounts are not applied for an order that uses this coupon.',
				),
			exclude_line_item_discounts: z
				.boolean()
				.optional()
				.describe(
					'Set to true if you want to ensure line item discounts are not applied to any products for an order that uses this coupon.',
				),
			is_taxable: z
				.boolean()
				.optional()
				.describe(
					"Set to true to apply taxes before this coupon's discount is applied. Check with your tax professional if you have questions about how you should calculate taxes.",
				),
			customer_auto_apply: z
				.boolean()
				.optional()
				.describe(
					'If this is true, the customer_* restrictions (below) will automatically apply on checkout when a customer authenticates. If false, customers must enter the coupon code themselves.',
				),
			customer_attribute_restrictions: z
				.string()
				.max(2000)
				.optional()
				.describe(
					'A querystring-style filter for auto-applying based on customer attributes. For example, "attributes:name[auto_apply_coupons]=1" would auto-apply this coupon if the customer has a matching attribute. Empty means every customer.',
				),
			customer_subscription_restrictions: z
				.string()
				.max(200)
				.optional()
				.describe(
					"List of product codes, comma-separated. This keys off a customer's active subscription codes. Allows for wildcards like the product code restrictions. Empty means every customer.",
				),
			inclusive_tax_rate: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe(
					'This parameter is used for coupon calculation amount in tax inclusive mode. Must be between 0 and 1.',
				),
		}),
	}),
	'coupons.update': z.strictObject({
		coupon_id: positive,
		body: z
			.strictObject({
				name: z
					.string()
					.max(50)
					.optional()
					.describe(
						'The name of this coupon. This will be for your own use and displayed to the customer.',
					),
				start_date: day
					.nullable()
					.optional()
					.describe(
						"If you want this coupon's usage to be limited by a time frame or start in the future, add a start date here. To clear it out, set an empty value or use 0000-00-00.",
					),
				end_date: day
					.nullable()
					.optional()
					.describe(
						"If you want this coupon's usage to be limited by a time frame or end in the future, add an end date here. To clear it out, set an empty value or use 0000-00-00.",
					),
				number_of_uses_allowed: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'This is the total number of times this coupon is allowed to be used. This can be helpful for promotions that involve offering a discount to the first 100 customers, as an example, even though more than 100 coupon codes were given out.',
					),
				number_of_uses_allowed_per_customer: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'If each customer is only allowed to use this coupon once, enter 1 here. This is based off of the customer email address, not a payment method, ip address, shipping address or browser cookie. Leave as 0 to ignore this feature. 0 means unlimited.',
					),
				number_of_uses_allowed_per_code: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'If you want to limit the number of uses per individual coupon code, enter that number here. If you want each code to only be used once, enter 1 here. Leave as 0 to ignore this feature. 0 means unlimited.',
					),
				product_code_restrictions: z
					.string()
					.max(5000)
					.optional()
					.describe(
						'This limits which products the coupon will apply to. Enter a comma separated list of product codes or partial product codes, optionally using * as a wild card at the beginning, end, or middle of the value. Empty means every product.',
					),
				item_option_restrictions: z
					.record(z.string(), z.json())
					.nullable()
					.optional()
					.describe(
						'This restricts the usage of a coupon code based on an item\'s item_option key and value. So `{"author": ["Agatha*", "*brown"]}` will match the item where item option "author" is "Agatha Christie" or "Dan Brown". null means every product.',
					),
				coupon_discount_type: z
					.enum([
						'quantity_amount',
						'quantity_percentage',
						'price_amount',
						'price_percentage',
					])
					.optional()
					.describe('This specifies what type of discount will be applied.'),
				coupon_discount_details: z
					.string()
					.max(200)
					.optional()
					.describe(
						'This is the string that determines the tiers and amounts that make up your discount. For example, 2-.50|10-3|50-5 means "between 2 and 9 is discounted by .5 per product, 10 and 49 by 3 per product and 50 and over by 5 per product".',
					),
				combinable: z
					.boolean()
					.optional()
					.describe(
						'If this coupon can be combined with other coupons, check this check box. If this box is unchecked, the coupon will not be added to the cart if another coupon is already in the cart.',
					),
				shared_codes_allowed: z
					.boolean()
					.optional()
					.describe(
						'Enables code sharing between coupons. If true, coupon codes from this coupon can also be used by other coupons that also have shared codes enabled.',
					),
				multiple_codes_allowed: z
					.boolean()
					.optional()
					.describe(
						'Set to true if you want to allow your customers to use multiple coupon codes from this coupon on the same order. If false, the customer will see an error if they try to add another coupon code if one for this coupon is already in the cart.',
					),
				exclude_category_discounts: z
					.boolean()
					.optional()
					.describe(
						'Set to true if you want to ensure category discounts are not applied for an order that uses this coupon.',
					),
				exclude_line_item_discounts: z
					.boolean()
					.optional()
					.describe(
						'Set to true if you want to ensure line item discounts are not applied to any products for an order that uses this coupon.',
					),
				is_taxable: z
					.boolean()
					.optional()
					.describe(
						"Set to true to apply taxes before this coupon's discount is applied. Check with your tax professional if you have questions about how you should calculate taxes.",
					),
				customer_auto_apply: z
					.boolean()
					.optional()
					.describe(
						'If this is true, the customer_* restrictions (below) will automatically apply on checkout when a customer authenticates. If false, customers must enter the coupon code themselves.',
					),
				customer_attribute_restrictions: z
					.string()
					.max(2000)
					.optional()
					.describe(
						'A querystring-style filter for auto-applying based on customer attributes. For example, "attributes:name[auto_apply_coupons]=1" would auto-apply this coupon if the customer has a matching attribute. Empty means every customer.',
					),
				customer_subscription_restrictions: z
					.string()
					.max(200)
					.optional()
					.describe(
						"List of product codes, comma-separated. This keys off a customer's active subscription codes. Allows for wildcards like the product code restrictions. Empty means every customer.",
					),
				inclusive_tax_rate: z
					.number()
					.min(0)
					.max(1)
					.optional()
					.describe(
						'This parameter is used for coupon calculation amount in tax inclusive mode. Must be between 0 and 1.',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'coupons.delete': z.strictObject({ coupon_id: positive }),
	'couponCodes.list': z.strictObject({
		coupon_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'couponCodes.create': z.strictObject({
		coupon_id: positive,
		body: z.strictObject({
			code: z
				.string()
				.max(50)
				.describe(
					'The string value of this coupon code which your customer will add to their cart to use this coupon.',
				),
		}),
	}),
	'couponCodes.delete': z.strictObject({ coupon_code_id: positive }),
	'couponCodes.listUses': z.strictObject({
		coupon_code_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'giftCards.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'giftCards.get': z.strictObject({ gift_card_id: positive, zoom: zoom }),
	'giftCards.create': z.strictObject({
		store_id: positive,
		body: z.strictObject({
			name: z
				.string()
				.max(50)
				.describe(
					'The name of this gift card. This will be displayed to the customer, such as "Gift Card" or "Store Credit".',
				),
			currency_code: z
				.string()
				.optional()
				.describe(
					"Currency code for this gift card. Note that gift cards are only usable if the cart's currency matches. The 3 character ISO code for the currency.",
				),
			expires_after: frequency
				.nullable()
				.optional()
				.describe(
					'This determines when the gift card will expire. The format is a number followed by a date type such as d (day), w (week), m (month), or y (year). You can also use .5m for twice a month, as with subscription frequency settings.',
				),
			product_code_restrictions: z
				.string()
				.nullable()
				.optional()
				.describe(
					'If you want to limit which products can use this gift card, you can enter a comma separated list of product codes or partial product codes using * as a wild card at the beginning or end of the value. Empty means every product.',
				),
		}),
	}),
	'giftCards.delete': z.strictObject({ gift_card_id: positive }),
	'giftCardCodes.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'giftCardCodes.get': z.strictObject({
		gift_card_code_id: positive,
		zoom: zoom,
	}),
	'giftCardCodes.create': z.strictObject({
		gift_card_id: positive,
		body: z.strictObject({
			code: z
				.string()
				.regex(/^[^*]+$/, 'Send the whole code')
				.describe(
					'The string value of this gift card code which your customer will add to their cart to use this gift card.',
				),
			current_balance: z
				.number()
				.min(0)
				.describe(
					"Current balance on the gift card. Format: Decimal In the store's currency, such as 19.95, not cents.",
				),
			end_date: z
				.union([day, expiry])
				.nullable()
				.optional()
				.describe(
					'The date when this gift card code will expire. Format: ISO date',
				),
		}),
	}),
	'giftCardCodes.update': z.strictObject({
		gift_card_code_id: positive,
		body: z
			.strictObject({
				current_balance: z
					.number()
					.min(0)
					.optional()
					.describe(
						"Current balance on the gift card. Format: Decimal In the store's currency, such as 19.95, not cents.",
					),
				end_date: z
					.union([day, expiry])
					.nullable()
					.optional()
					.describe(
						'The date when this gift card code will expire. Format: ISO date',
					),
				customer_id: z
					.number()
					.int()
					.positive()
					.nullable()
					.optional()
					.describe(
						'PATCH-only field to link or unlink a gift card code to a customer.',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'giftCardCodes.sendEmail': z.strictObject({ gift_card_code_id: positive }),
	'giftCardCodes.delete': z.strictObject({ gift_card_code_id: positive }),
	'itemCategories.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'itemCategories.get': z.strictObject({
		item_category_id: positive,
		zoom: zoom,
	}),
	'taxes.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'taxes.get': z.strictObject({ tax_id: positive, zoom: zoom }),
	'taxes.update': z.strictObject({
		tax_id: positive,
		body: z
			.strictObject({
				name: z
					.string()
					.max(30)
					.optional()
					.describe(
						'The name of this tax which will be displayed to the customer.',
					),
				country: z
					.string()
					.optional()
					.describe(
						'The country which will be matched against the customer shipping country to determine if a country tax will be applied. Two character ISO 3166-1-alpha-2 code.',
					),
				region: z
					.string()
					.max(20)
					.optional()
					.describe(
						'The region (also known as a state or province) which will be matched against the customer shipping region to determine if a regional tax will be applied. 2 characters if code exists, otherwise.',
					),
				city: z
					.string()
					.max(50)
					.optional()
					.describe(
						'The city which will be matched against the customer shipping city to determine if a local tax will be applied. Required when type is local.',
					),
				is_live: z
					.boolean()
					.optional()
					.describe(
						'Set to true if the tax rate will be determined automatically by the postal code.',
					),
				apply_to_shipping: z
					.boolean()
					.optional()
					.describe(
						'Set to true if the tax rate will also be applied to the shipping costs.',
					),
				rate: z
					.number()
					.positive()
					.optional()
					.describe(
						'The tax rate to be applied for this tax. For 10%, use 10. Greater than 0.',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'downloadables.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'errorEntries.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'errorEntries.update': z.strictObject({
		error_entry_id: positive,
		body: z.strictObject({ hide_error: z.boolean() }),
	}),
	'reports.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'reports.get': z.strictObject({ report_id: positive, zoom: zoom }),
	'reports.create': z.strictObject({
		store_id: positive,
		body: z.strictObject({
			name: z
				.enum(['complete', 'customers', 'customers_ltv', 'transactions'])
				.describe(
					'complete has the transactions, summaries, coupon use and subscription forecast.',
				),
			datetime_start: stamp,
			datetime_end: stamp,
		}),
	}),
	'paymentMethods.listExpiring': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'webhooks.list': z.strictObject({
		store_id: positive,
		limit: paging.limit,
		offset: paging.offset,
		order: paging.order,
		filter: paging.filter,
		zoom: paging.zoom,
	}),
	'webhooks.get': z.strictObject({ webhook_id: positive, zoom: zoom }),
	'webhooks.create': z.strictObject({
		store_id: positive,
		body: z.strictObject({
			name: z.string().min(1).max(255),
			url: z
				.url({ protocol: /^https$/ })
				.refine(
					(v) => !v.includes('***'),
					'Enter the real address. *** stands for a hidden part',
				),
			event_resource: z.enum([
				'transaction',
				'subscription',
				'customer',
				'cart',
				'transaction_log',
				'changelog',
				'subscription_log',
				'subscription_mrr_snapshot',
			]),
			encryption_key: z
				.string()
				.min(16)
				.max(1000)
				.describe('A secret you choose. Foxy signs each delivery with it.'),
			query: z
				.string()
				.max(1000)
				.optional()
				.describe('What to include, such as zoom=items,customer.'),
			format: z.literal('json'),
		}),
	}),
	'webhooks.update': z.strictObject({
		webhook_id: positive,
		body: z
			.strictObject({
				name: z.string().min(1).max(255).optional(),
				url: z
					.url({ protocol: /^https$/ })
					.refine(
						(v) => !v.includes('***'),
						'Enter the real address. *** stands for a hidden part',
					)
					.optional(),
				query: z.string().max(1000).optional(),
				is_active: z
					.union([z.boolean(), z.literal(0), z.literal(1)])
					.optional()
					.describe('Foxy shows 1 or 0 here.'),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'webhooks.delete': z.strictObject({ webhook_id: positive }),
};
export const foxyioEndpointOutputSchemas = {
	'account.get': z.looseObject({
		message: z.string().nullish(),
		related: z.record(z.string(), z.number()),
	}),
	'stores.get': storeRecord,
	'stores.listUsers': page(userRecord),
	'customers.list': page(storeCustomersCustomerRecord),
	'customers.get': storeCustomersCustomerRecord,
	'customers.create': done,
	'customers.update': storeCustomersCustomerRecord,
	'customers.changeEmail': storeCustomersCustomerRecord,
	'customers.delete': done,
	'customers.getPaymentMethod':
		storeCustomersCustomerDefaultPaymentMethodRecord,
	'customerAddresses.list': page(
		storeCustomersCustomerCustomerAddressesCustomerAddressRecord,
	),
	'customerAddresses.get':
		storeCustomersCustomerCustomerAddressesCustomerAddressRecord,
	'customerAddresses.create': done,
	'customerAddresses.update':
		storeCustomersCustomerCustomerAddressesCustomerAddressRecord,
	'customerAddresses.delete': done,
	'storeAttributes.list': page(storeAttributesAttributeRecord),
	'storeAttributes.create': done,
	'storeAttributes.createPublic': done,
	'storeAttributes.update': storeAttributesAttributeRecord,
	'storeAttributes.delete': done,
	'customerAttributes.list': page(storeAttributesAttributeRecord),
	'customerAttributes.create': done,
	'customerAttributes.createPublic': done,
	'customerAttributes.update': storeAttributesAttributeRecord,
	'customerAttributes.delete': done,
	'transactionAttributes.list': page(storeAttributesAttributeRecord),
	'transactionAttributes.create': done,
	'transactionAttributes.createPublic': done,
	'transactionAttributes.update': storeAttributesAttributeRecord,
	'transactionAttributes.delete': done,
	'subscriptionAttributes.list': page(storeAttributesAttributeRecord),
	'subscriptionAttributes.create': done,
	'subscriptionAttributes.createPublic': done,
	'subscriptionAttributes.update': storeAttributesAttributeRecord,
	'subscriptionAttributes.delete': done,
	'transactions.list': page(storeTransactionsTransactionRecord),
	'transactions.get': storeTransactionsTransactionRecord,
	'transactions.update': storeTransactionsTransactionRecord,
	'transactions.capture': done,
	'transactions.void': done,
	'transactions.refund': done,
	'transactions.sendEmails': done,
	'transactions.listItems': page(storeCartsCartItemsItemRecord),
	'transactions.listPayments': page(
		storeTransactionsTransactionPaymentsPaymentRecord,
	),
	'transactions.listShipments': page(
		storeTransactionsTransactionShipmentsShipmentRecord,
	),
	'transactions.listTaxes': page(
		storeTransactionsTransactionAppliedTaxesAppliedTaxRecord,
	),
	'transactions.listDiscounts': page(
		storeTransactionsTransactionDiscountsDiscountRecord,
	),
	'transactions.listCustomFields': page(
		storeTransactionsTransactionCustomFieldsCustomFieldRecord,
	),
	'transactions.listLogs': page(
		storeTransactionsTransactionTransactionLogsTransactionLogDetailRecord,
	),
	'transactions.listBillingAddresses': page(
		storeTransactionsTransactionBillingAddressesBillingAddressRecord,
	),
	'transactionFolders.list': page(transactionFolderRecord),
	'transactionFolders.create': done,
	'transactionFolders.moveTransaction': storeTransactionsTransactionRecord,
	'transactionFolders.delete': done,
	'subscriptions.list': page(storeSubscriptionsSubscriptionRecord),
	'subscriptions.get': storeSubscriptionsSubscriptionRecord,
	'subscriptions.update': storeSubscriptionsSubscriptionRecord,
	'subscriptions.cancel': storeSubscriptionsSubscriptionRecord,
	'subscriptions.keep': storeSubscriptionsSubscriptionRecord,
	'subscriptions.chargePastDue': done,
	'subscriptions.listLogs': page(storeSubscriptionLogsSubscriptionLogRecord),
	'subscriptions.listUpcoming': page(
		storeSubscriptionUpcomingItemsSubscriptionUpcomingItemRecord,
	),
	'subscriptions.getSettings': storeSubscriptionSettingsRecord,
	'subscriptions.listRevenueSnapshots': page(
		storeSubscriptionMrrSnapshotsSubscriptionMrrSnapshotRecord,
	),
	'carts.list': page(storeCartsCartRecord),
	'carts.get': storeCartsCartRecord,
	'carts.create': done,
	'carts.update': storeCartsCartRecord,
	'carts.charge': done,
	'carts.createLink': z.looseObject({
		session_id: z.string().nullish(),
		cart_link: z.string(),
	}),
	'carts.delete': done,
	'cartItems.list': page(storeCartsCartItemsItemRecord),
	'cartItems.add': done,
	'cartItems.update': storeCartsCartItemsItemRecord,
	'cartItems.delete': done,
	'cartItems.listOptions': page(
		storeCartsCartItemsItemItemOptionsItemOptionRecord,
	),
	'cartItems.addOption': done,
	'cartCoupons.list': page(
		storeCartsCartAppliedCouponCodesAppliedCouponCodeRecord,
	),
	'cartCoupons.apply': done,
	'cartCoupons.remove': done,
	'coupons.list': page(storeCouponsCouponRecord),
	'coupons.get': storeCouponsCouponRecord,
	'coupons.create': done,
	'coupons.update': storeCouponsCouponRecord,
	'coupons.delete': done,
	'couponCodes.list': page(storeCouponsCouponCouponCodesCouponCodeRecord),
	'couponCodes.create': done,
	'couponCodes.delete': done,
	'couponCodes.listUses': page(
		storeCouponsCouponCouponCodesCouponCodeCouponCodeTransactionsCouponCodeTransactionRecord,
	),
	'giftCards.list': page(storeGiftCardsGiftCardRecord),
	'giftCards.get': storeGiftCardsGiftCardRecord,
	'giftCards.create': done,
	'giftCards.delete': done,
	'giftCardCodes.list': page(storeGiftCardCodesGiftCardCodeRecord),
	'giftCardCodes.get': storeGiftCardCodesGiftCardCodeRecord,
	'giftCardCodes.create': done,
	'giftCardCodes.update': storeGiftCardCodesGiftCardCodeRecord,
	'giftCardCodes.sendEmail': done,
	'giftCardCodes.delete': done,
	'itemCategories.list': page(storeItemCategoriesItemCategoryRecord),
	'itemCategories.get': storeItemCategoriesItemCategoryRecord,
	'taxes.list': page(storeTaxesTaxRecord),
	'taxes.get': storeTaxesTaxRecord,
	'taxes.update': storeTaxesTaxRecord,
	'downloadables.list': page(storeDownloadablesDownloadableRecord),
	'errorEntries.list': page(storeErrorEntriesErrorEntryRecord),
	'errorEntries.update': storeErrorEntriesErrorEntryRecord,
	'reports.list': page(storeReportsReportRecord),
	'reports.get': storeReportsReportRecord,
	'reports.create': done,
	'paymentMethods.listExpiring': page(
		storePaymentMethodsExpiringPaymentMethodExpiringRecord,
	),
	'webhooks.list': page(storeWebhooksWebhookRecord),
	'webhooks.get': storeWebhooksWebhookRecord,
	'webhooks.create': done,
	'webhooks.update': storeWebhooksWebhookRecord,
	'webhooks.delete': done,
};
