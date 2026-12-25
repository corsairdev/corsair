import { z } from 'zod';

// Values Digistore24's reference shows without a shape, or whose shape the customer decides.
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
// Digistore24 can send amounts as numbers or as text.
const numeric = z.union([z.number(), z.string()]);
const text = z.union([z.string(), z.number(), z.boolean()]);
// An empty object arrives as an empty list.
const none = z.array(open).max(0);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// What Digistore24 answers a change with. It documents no fixed fields for most of them.
const Done = z
	.union([
		z.looseObject({ modified: text.nullish(), note: text.nullish() }),
		z.array(open),
		text,
	])
	.nullable();

const Purchase = z.looseObject({
	other_amounts: numeric.nullish(),
	other_vat_amounts: numeric.nullish(),
	id: value.nullish(),
	amount: numeric.nullish(),
	currency: text.nullish(),
	number_of_installments: numeric.nullish(),
	vat_country: text.nullish(),
	vat_amount: numeric.nullish(),
	vat_rate: numeric.nullish(),
	created_at: text.nullish(),
	created_by_id: value.nullish(),
	created_by_name: text.nullish(),
	payplan_id: value.nullish(),
	billing_type: text.nullish(),
	billing_type_msg: text.nullish(),
	billing_status: text.nullish(),
	billing_status_msg: text.nullish(),
	renew_url: text.nullish(),
	receipt_url: text.nullish(),
	invoice_url: text.nullish(),
	has_custom_forms: text.nullish(),
	has_etickets: text.nullish(),
	transaction_list: z
		.array(
			z.looseObject({
				id: value.nullish(),
				amount: numeric.nullish(),
				currency: text.nullish(),
				purchase_id: value.nullish(),
				pay_method: text.nullish(),
				pay_method_msg: text.nullish(),
				created_at: text.nullish(),
				type: text.nullish(),
				type_msg: text.nullish(),
				invoice_url: text.nullish(),
			}),
		)
		.nullish(),
	buyer: z
		.union([
			z.looseObject({
				id: value.nullish(),
				created_at: text.nullish(),
				email: text.nullish(),
				first_name: text.nullish(),
				last_name: text.nullish(),
				salutation: text.nullish(),
				title: text.nullish(),
				company: text.nullish(),
				street: text.nullish(),
				street2: text.nullish(),
				zipcode: text.nullish(),
				city: text.nullish(),
				state: text.nullish(),
				country: text.nullish(),
				phone_no: text.nullish(),
			}),
			none,
		])
		.nullish(),
	billing_address: z
		.union([
			z.looseObject({
				id: value.nullish(),
				created_at: text.nullish(),
				email: text.nullish(),
				first_name: text.nullish(),
				last_name: text.nullish(),
				salutation: text.nullish(),
				title: text.nullish(),
				company: text.nullish(),
				street: text.nullish(),
				street2: text.nullish(),
				zipcode: text.nullish(),
				city: text.nullish(),
				state: text.nullish(),
				country: text.nullish(),
				phone_no: text.nullish(),
			}),
			none,
		])
		.nullish(),
	items: z
		.array(
			z.looseObject({
				product_name: text.nullish(),
				product_id: value.nullish(),
				quantity: numeric.nullish(),
				variant_key: text.nullish(),
				variant_name: text.nullish(),
				false: numeric.nullish(),
				count: numeric.nullish(),
				id: value.nullish(),
			}),
		)
		.nullish(),
	placeholders: z.union([z.record(z.string(), text), z.array(open)]).nullish(),
	license_key: text.nullish(),
	refund_policy: z
		.union([
			z.looseObject({
				purchase_id: value.nullish(),
				reason_code: text.nullish(),
				refund_days: numeric.nullish(),
				is_reminder_allowed: text.nullish(),
				policy_id: value.nullish(),
				product_type_id: value.nullish(),
				delivery_type: text.nullish(),
				checkbox_text: text.nullish(),
			}),
			none,
		])
		.nullish(),
	cancel_policy: text.nullish(),
	can_cancel_before: text.nullish(),
	upsell_no: numeric.nullish(),
	upsell_position: text.nullish(),
});
const GetAffiliateInvite = z.looseObject({
	customer_affiliate_name: text.nullish(),
	customer_to_affiliate_url: text.nullish(),
	customer_affiliate_promo_url: text.nullish(),
});
const GetTracking = z.looseObject({
	utm_params: z
		.union([
			z.looseObject({
				utm_source: text.nullish(),
				utm_medium: text.nullish(),
				utm_campaign: text.nullish(),
				utm_term: text.nullish(),
				utm_content: text.nullish(),
				utm_position: text.nullish(),
			}),
			none,
		])
		.nullish(),
	click_id: value.nullish(),
	sub_ids: z.array(value).nullish(),
	vendor_key: text.nullish(),
	campaign_key: text.nullish(),
});

export const digistore24EndpointInputSchemas = {
	'purchases.addBalance': z.strictObject({
		purchase_id: identifier.describe('The Digistore24 order ID'),
		amount: z
			.number()
			.describe(
				'The balance to be added in the currency of the order. If amount is <0, the balance will be reduced. The balance cannot be less than 0.',
			),
	}),
	'products.copy': z.strictObject({
		product_id: identifier.describe('The ID of the product to be copied'),
		data: z
			.strictObject({
				name_intern: z
					.string()
					.max(63)
					.describe('Internal product name')
					.optional(),
				product_type_id: identifier
					.describe('Product type ID (call getGlobalSettings for valid IDs)')
					.optional(),
				language: z
					.string()
					.describe('Comma separated list of languages (e.g. en,de)')
					.optional(),
				is_active: z
					.enum(['Y', 'N'])
					.describe('Product activation status')
					.optional(),
				product_group_id: identifier.describe('Product group ID').optional(),
				name_de: z.string().max(63).describe('German product name').optional(),
				name_en: z.string().max(63).describe('English product name').optional(),
				name_es: z.string().max(63).describe('Spanish product name').optional(),
			})
			.describe('Array with product properties to change'),
	}),
	'purchases.logAccess': z.strictObject({
		purchase_id: identifier.describe('The ID of the purchase'),
		platform_name: z
			.string()
			.describe('The readable name of the membership area (e.g. vip club)'),
		login_name: z
			.string()
			.describe("The buyer's username for the membership area"),
		login_url: z.string().describe('The URL the buyer used to login'),
		number_of_unlocked_lectures: z
			.number()
			.int()
			.min(0)
			.describe(
				'Number of lectures the member has access to for this purchase',
			),
		total_number_of_lectures: z
			.number()
			.int()
			.min(0)
			.describe('Total number of lectures in the course (unlocked + locked)'),
		login_at: z
			.string()
			.describe("Date time of login. Defaults to 'now'. Use for batch logging.")
			.optional(),
	}),
	'purchases.bill': z.strictObject({
		purchase_id: identifier.describe(
			'The reference order. Must have been made with a payment method that supports rebilling.',
		),
		product_id: identifier.describe('The product ID in Digistore24'),
		payment_plan: z
			.strictObject({
				first_amount: z
					.number()
					.describe('The purchase price or first payment amount')
					.optional(),
				other_amounts: z
					.number()
					.describe(
						'Amount of follow-up payments for subscription/installments',
					)
					.optional(),
				currency: z
					.string()
					.min(3)
					.max(3)
					.describe('Three-character currency code (e.g. EUR or USD)')
					.optional(),
				number_of_installments: z
					.number()
					.int()
					.min(1)
					.describe('Number of payments including the first')
					.optional(),
				first_billing_interval: z
					.string()
					.describe(
						'Time interval between purchase and second installment (e.g. "1_month")',
					)
					.optional(),
				other_billing_intervals: z
					.string()
					.describe('Time interval for second and further payments')
					.optional(),
				test_interval: z
					.string()
					.describe('Test interval before payment starts (e.g. "1_month")')
					.optional(),
				template: z
					.string()
					.describe('ID of payment method used as template')
					.optional(),
				upgrade_type: z
					.enum(['upgrade', 'downgrade'])
					.describe('Type of upgrade handling')
					.optional(),
			})
			.describe('Data for the purchase price/payment plan')
			.optional(),
		tracking: z
			.strictObject({
				custom: z
					.string()
					.describe('Custom value for order reference')
					.optional(),
				affiliate: z.string().describe("Affiliate's Digistore24 ID").optional(),
				campaignkey: z
					.string()
					.describe('Campaign key of the affiliate')
					.optional(),
				trackingkey: z.string().describe("Vendor's tracking key").optional(),
			})
			.describe('Data for tracking')
			.optional(),
		placeholders: z
			.record(z.string(), z.string())
			.describe('Placeholders for product title and description')
			.optional(),
		settings: z
			.strictObject({
				voucher_code: z
					.string()
					.describe('Voucher to apply at payment')
					.optional(),
				quantity: z
					.number()
					.int()
					.min(1)
					.describe('Quantity of the main product')
					.optional(),
				product_country: z
					.string()
					.min(2)
					.max(2)
					.describe('Two-letter country code for the product')
					.optional(),
			})
			.describe('Additional settings for the order form')
			.optional(),
		addons: z
			.array(
				z.strictObject({
					product_id: identifier.describe('Product ID of the addon').optional(),
					first_amount: z
						.number()
						.describe('First payment amount for subscription/installment')
						.optional(),
					other_amounts: z
						.number()
						.describe('Follow-up payment amounts')
						.optional(),
					single_amount: z
						.number()
						.describe('Purchase amount for single payments')
						.optional(),
					quantity: z
						.number()
						.int()
						.min(1)
						.describe('Quantity of the addon')
						.optional(),
					currency: z
						.string()
						.min(3)
						.max(3)
						.describe('Three-character currency code')
						.optional(),
					is_quantity_editable_after_purchase: z
						.enum(['Y', 'N'])
						.describe('Can buyer change quantity after purchase')
						.optional(),
					product_country: z
						.string()
						.min(2)
						.max(2)
						.describe('Two-letter country code for the addon')
						.optional(),
				}),
			)
			.describe('List of add-on products')
			.optional(),
	}),
	'addons.create': z.strictObject({
		data: z
			.strictObject({
				parent_product_id: identifier.describe('ID of the parent product'),
				product_id: identifier.describe('ID of the addon product'),
				billing_type: z
					.string()
					.describe('Billing type for the addon')
					.optional(),
				max_quantity: z
					.number()
					.int()
					.describe('Maximum quantity that can be purchased')
					.optional(),
				max_quantity_type: z
					.string()
					.describe('Type of max quantity restriction')
					.optional(),
				single_amount: z.number().describe('Single payment amount').optional(),
				first_amount: z
					.number()
					.describe('First payment amount for subscriptions')
					.optional(),
				other_amounts: z
					.number()
					.describe('Recurring payment amount for subscriptions')
					.optional(),
				currency: z
					.string()
					.max(3)
					.describe('Currency code (e.g., EUR, USD)')
					.optional(),
				is_active: z
					.enum(['Y', 'N'])
					.describe('Y=addon is active, N=addon is inactive')
					.optional(),
				position: z
					.number()
					.int()
					.describe('Display position of the addon')
					.optional(),
				default_quantity: z
					.number()
					.int()
					.describe('Default quantity pre-selected')
					.optional(),
				is_quantity_change_allowed: z
					.enum(['Y', 'N'])
					.describe('Y=buyer can change quantity, N=fixed quantity')
					.optional(),
				is_quantity_editable: z
					.enum(['Y', 'N'])
					.describe('Y=quantity input is editable, N=not editable')
					.optional(),
				is_discount_enabled: z
					.enum(['Y', 'N'])
					.describe('Y=discounts apply to addon, N=no discounts')
					.optional(),
				has_quantity_discount: z
					.enum(['Y', 'N'])
					.describe('Y=quantity discounts enabled, N=no quantity discounts')
					.optional(),
				discount_unit_prices: z
					.array(
						z.strictObject({
							from_quantity: z.number().int().optional(),
							unit_price_1st: z.number().optional(),
							unit_price_oth: z.number().optional(),
						}),
					)
					.describe('Quantity-based discount pricing tiers')
					.optional(),
			})
			.describe('Addon properties'),
	}),
	'purchases.changeAddons': z.strictObject({
		purchase_id: identifier.describe(
			'The reference order. Must have been made with a payment method that supports rebilling.',
		),
		addons: z
			.array(
				z.strictObject({
					product_id: identifier.describe('Digistore24 product ID'),
					amount: z
						.number()
						.describe('The rebilling amount of the subscription')
						.optional(),
					quantity: z
						.number()
						.int()
						.min(1)
						.describe('Quantity of the addon')
						.optional(),
					is_quantity_editable_after_purchase: z
						.enum(['Y', 'N'])
						.describe('Can buyer change quantity after purchase')
						.optional(),
				}),
			)
			.describe('List of add-on products'),
		tracking: z
			.strictObject({
				custom: z
					.string()
					.describe('Custom value for order reference')
					.optional(),
				affiliate: z.string().describe("Affiliate's Digistore24 ID").optional(),
				campaignkey: z
					.string()
					.describe('Campaign key of the affiliate')
					.optional(),
				trackingkey: z.string().describe("Vendor's tracking key").optional(),
			})
			.describe(
				'Data for tracking. Fields not provided are taken from the initial purchase.',
			)
			.optional(),
		placeholders: z
			.record(z.string(), z.string())
			.describe('Placeholders for product title and description')
			.optional(),
	}),
	'buyUrls.create': z.strictObject({
		product_id: identifier.describe('The ID of the product in Digistore24'),
		buyer: z
			.strictObject({
				email: z.string().optional(),
				salutation: z
					.enum(['M', 'F'])
					.describe('M (male) or F (female)')
					.optional(),
				title: z.string().describe('e.g. "Prof." or "Dr."').optional(),
				last_name: z.string().optional(),
				first_name: z.string().optional(),
				company: z.string().optional(),
				street: z.string().optional(),
				city: z.string().optional(),
				zipcode: z.string().optional(),
				state: z.string().optional(),
				country: z
					.string()
					.min(2)
					.max(2)
					.describe('Two-digit country code')
					.optional(),
				phone_no: z.string().optional(),
				tax_id: identifier.optional(),
				readonly_keys: z
					.enum(['all', 'email', 'email_and_name', 'none'])
					.describe('Indicates which fields are read-only')
					.optional(),
				id: identifier
					.describe('Buyer ID or order ID to use existing address')
					.optional(),
			})
			.describe('Buyer data')
			.optional(),
		payment_plan: z
			.strictObject({
				first_amount: z
					.number()
					.describe('Purchase price or first payment amount')
					.optional(),
				other_amounts: z
					.number()
					.describe('Amount for follow-up payments')
					.optional(),
				currency: z
					.string()
					.min(3)
					.max(3)
					.describe('Three-digit currency code (e.g. EUR or USD)')
					.optional(),
				number_of_installments: z
					.number()
					.int()
					.min(0)
					.describe('Number of payments (1=single payment, 0=subscription)')
					.optional(),
				first_billing_interval: z
					.string()
					.describe('Time interval between purchase and second installment')
					.optional(),
				other_billing_intervals: z
					.string()
					.describe('Time interval for second and further payments')
					.optional(),
				test_interval: z
					.string()
					.describe('Test period before payment starts')
					.optional(),
				template: z
					.string()
					.describe('ID of payment method template')
					.optional(),
				upgrade_order_id: identifier
					.describe('Order ID for upgrade purchase')
					.optional(),
				upgrade_type: z
					.enum(['upgrade', 'downgrade'])
					.describe('Type of upgrade')
					.optional(),
				tax_mode: z
					.enum(['as_set', 'exclude', 'include'])
					.describe('Tax calculation mode')
					.optional(),
			})
			.describe('Purchase price/payment plan data')
			.optional(),
		tracking: z
			.strictObject({
				custom: z
					.string()
					.describe('Custom value for order reference')
					.optional(),
				affiliate: z.string().describe("Affiliate's Digistore24 ID").optional(),
				affiliate_priority: z
					.enum(['email', 'as_set'])
					.describe('Priority for affiliate selection')
					.optional(),
				campaignkey: z
					.string()
					.describe('Campaign key of the affiliate')
					.optional(),
				trackingkey: z.string().describe("Vendor's tracking key").optional(),
				utm_source: z.string().optional(),
				utm_medium: z.string().optional(),
				utm_campaign: z.string().optional(),
				utm_term: z.string().optional(),
				utm_content: z.string().optional(),
			})
			.describe('Tracking data')
			.optional(),
		valid_until: z
			.string()
			.describe(
				"Time period until link becomes invalid. Use 'forever' for no expiration.",
			)
			.optional(),
		urls: z
			.strictObject({
				thankyou_url: z
					.string()
					.describe('Custom thank you page URL')
					.optional(),
				fallback_url: z.string().describe('URL for invalid links').optional(),
				upgrade_error_url: z
					.string()
					.describe('URL for failed upgrades')
					.optional(),
			})
			.describe('Custom URLs')
			.optional(),
		placeholders: z
			.record(z.string(), z.string())
			.describe('Placeholders for product title and description')
			.optional(),
		settings: z
			.strictObject({
				orderform_id: identifier
					.describe(
						"ID of the order form. If omitted, the product's order form is used. Order forms that were not made with the Cart Builder need a user permission, which support can enable.",
					)
					.optional(),
				img: z
					.union([z.string(), z.record(z.string(), z.string())])
					.describe('Product image ID or mapping')
					.optional(),
				affiliate_commission_rate: z
					.number()
					.describe('Affiliate commission percentage')
					.optional(),
				affiliate_commission_fix: z
					.number()
					.describe('Fixed affiliate commission amount')
					.optional(),
				voucher_code: z.string().describe('Voucher code to apply').optional(),
				voucher_1st_rate: z
					.number()
					.describe('Discount percentage on first payment')
					.optional(),
				voucher_oth_rates: z
					.number()
					.describe('Discount percentage on follow-up payments')
					.optional(),
				voucher_1st_amount: z
					.number()
					.describe('Discount amount on first payment')
					.optional(),
				voucher_oth_amounts: z
					.number()
					.describe('Discount amount on follow-up payments')
					.optional(),
				force_rebilling: z
					.boolean()
					.describe('Require payment method supporting automated payments')
					.optional(),
				pay_methods: z
					.array(
						z.enum([
							'paypal',
							'sezzle',
							'creditcard',
							'elv',
							'banktransfer',
							'klarna',
						]),
					)
					.describe('Allowed payment methods')
					.optional(),
			})
			.describe('Additional order form settings')
			.optional(),
		addons: z
			.array(
				z.strictObject({
					product_id: identifier.describe('Product ID of addon').optional(),
					first_amount: z
						.number()
						.describe('First payment amount for subscription/installment')
						.optional(),
					other_amounts: z
						.number()
						.describe('Follow-up payment amounts')
						.optional(),
					single_amount: z
						.number()
						.describe('Purchase amount for single payments')
						.optional(),
					default_quantity: z
						.number()
						.int()
						.min(1)
						.describe('Preselected quantity')
						.optional(),
					max_quantity_type: z
						.enum(['unlimited', 'like_main_item', 'number'])
						.describe('Maximum quantity type')
						.optional(),
					max_quantity: z
						.number()
						.int()
						.min(1)
						.describe('Maximum purchasable quantity')
						.optional(),
					currency: z
						.string()
						.min(3)
						.max(3)
						.describe('Three-character currency code')
						.optional(),
					is_quantity_editable_before_purchase: z
						.enum(['Y', 'N'])
						.describe('Can buyer change quantity before purchase')
						.optional(),
					is_quantity_editable_after_purchase: z
						.enum(['Y', 'N'])
						.describe('Can buyer change quantity after purchase')
						.optional(),
				}),
			)
			.describe('List of add-on products')
			.optional(),
		pricing_conditions: z
			.strictObject({
				v: z.number().int().describe('Format version'),
				products: z.record(
					z.string(),
					z.strictObject({
						price_mode: z
							.enum(['brutto', 'netto'])
							.describe('Whether the amounts include VAT'),
						currency: z
							.string()
							.min(3)
							.max(3)
							.describe('Three-character currency code of all amounts'),
						steps: z
							.array(
								z.strictObject({
									amount: z.string().describe('Decimal unit price'),
									after: z
										.array(z.string())
										.max(12)
										.describe(
											'ISO 8601 intervals of one unit, at most 10 years each, from the previous charge (from the sale for the first), applied in order',
										)
										.optional(),
								}),
							)
							.min(1)
							.max(1000)
							.describe('The charges in the order they fall due'),
						tail: z
							.strictObject({
								every: z.string().describe('ISO 8601 interval between charges'),
								amount: z
									.string()
									.describe('Decimal unit price of each charge'),
								starts_after: z
									.array(z.string())
									.max(12)
									.describe(
										'ISO 8601 intervals from the last step to the first repeating charge',
									)
									.optional(),
								count: z
									.number()
									.int()
									.min(1)
									.max(1000)
									.nullable()
									.describe(
										'Number of repeating charges; null bills until cancelled',
									)
									.optional(),
							})
							.nullable()
							.describe('The repeating part after the last step')
							.optional(),
						starts_not_before: z
							.string()
							.nullable()
							.describe('The first charge never falls before this day')
							.optional(),
						commitment: z
							.strictObject({
								duration: z.string().nullable().optional(),
								ends_on: z.string().nullable().optional(),
								renewal_interval: z.string().nullable().optional(),
							})
							.nullable()
							.describe('Minimum term; set either duration or ends_on')
							.optional(),
						buyer_termination: z
							.enum(['allowed', 'bound_installment', 'bound_fixed_term'])
							.optional(),
						due_date_rule: z.enum(['origin_day_of_month']).optional(),
					}),
				),
			})
			.describe(
				"What each product of the buy URL charges per unit, keyed by product ID (`product_id` or an add-on's). Sent as nested parameters or as one JSON-encoded string of at most 64 KB.",
			)
			.optional(),
	}),
	'images.create': z.strictObject({
		data: z
			.strictObject({
				name: z.string().max(63).describe('Name of the image'),
				'image-url': z
					.string()
					.describe('URL from which Digistore24 copies the image'),
				usage_type: z
					.string()
					.describe(
						"Purpose of the images (e.g. 'product'). See getGlobalSettings() image_usage_type field.",
					)
					.optional(),
				alt_tag: z
					.string()
					.describe('Alternative text for the image')
					.optional(),
			})
			.describe('Image data and properties'),
	}),
	'jointVentures.create': z.strictObject({
		data: z
			.strictObject({
				product_id: identifier.describe(
					'ID of the product for the joint venture',
				),
				partner_id: identifier.describe('User ID of the joint venture partner'),
				commission: z
					.number()
					.describe('Commission rate (0.0 to 1.0) or fixed amount'),
				commission_type: z
					.enum(['rate', 'amount'])
					.describe('rate=percentage commission, amount=fixed commission')
					.optional(),
				is_vendor: z
					.enum(['Y', 'N'])
					.describe('Y=partner is a vendor, N=partner is not a vendor')
					.optional(),
				can_see_order_details: z
					.enum(['Y', 'N'])
					.describe('Y=partner can see order details, N=cannot see details')
					.optional(),
				role: z
					.string()
					.describe('Role of the partner in the joint venture')
					.optional(),
				approval_status: z
					.string()
					.describe('Approval status of the joint venture')
					.optional(),
				approved_at: z
					.string()
					.describe('Date and time of approval')
					.optional(),
				approved_by: z
					.number()
					.int()
					.describe('User ID who approved the joint venture')
					.optional(),
				approval_note: z
					.string()
					.describe('Note about the approval')
					.optional(),
				approval_reject_reason: z
					.string()
					.describe('Reason for rejection if applicable')
					.optional(),
				invoice_vat_rate: z
					.number()
					.describe('VAT rate for invoices')
					.optional(),
				is_invoice_created: z
					.enum(['Y', 'N'])
					.describe('Y=invoice is created, N=no invoice created')
					.optional(),
				invoice_settings_key: z
					.string()
					.describe('Settings key for invoice generation')
					.optional(),
				invoice_description: z
					.string()
					.describe('Description for invoice')
					.optional(),
				invoice_hint: z.string().describe('Hint text for invoice').optional(),
				is_for_1st_payment_only: z
					.enum(['Y', 'N'])
					.describe('Y=commission for first payment only, N=all payments')
					.optional(),
				is_for_new_orders_only: z
					.enum(['Y', 'N'])
					.describe(
						'Y=commission only for orders created after the joint venture, N=all orders',
					)
					.optional(),
			})
			.describe('Joint venture properties'),
	}),
	'etickets.create': z.strictObject({
		buyer: z
			.strictObject({
				email: z.string().optional(),
				title: z.string().optional(),
				salutation: z
					.enum(['m', 'f'])
					.describe('m (male) or f (female)')
					.optional(),
				last_name: z.string().optional(),
				first_name: z.string().optional(),
			})
			.describe('Buyer information'),
		product_id: identifier.describe('The product ID'),
		location_id: identifier.describe(
			'The location ID (see listEticketLocations())',
		),
		template_id: identifier.describe(
			'The template ID (see listEticketTemplates())',
		),
		date: z.string().describe('Event date'),
		days: z
			.number()
			.int()
			.min(1)
			.describe('Number of days of the event')
			.optional(),
		note: z.string().describe('Optional note (e.g. time)').optional(),
		count: z
			.number()
			.int()
			.min(1)
			.describe('Number of etickets to create')
			.optional(),
	}),
	'account.requestFeature': z.strictObject({
		title: z
			.string()
			.min(5)
			.max(150)
			.describe('Short name of the requested feature'),
		description: z
			.string()
			.min(20)
			.max(5000)
			.describe('What the feature should do'),
		use_case: z
			.string()
			.max(2000)
			.describe('What the vendor would use the feature for')
			.optional(),
		may_contact: z
			.boolean()
			.describe(
				'Whether the vendor agrees to be contacted by the Digistore24 product team about this request',
			)
			.optional(),
		original_text: z
			.string()
			.max(8000)
			.describe(
				'The request as the vendor confirmed it, in their own language, when that is not the language of title, description and use case. Send together with original_language.',
			)
			.optional(),
		original_language: z
			.string()
			.describe(
				'Language code of original_text, such as de or pt-BR; a script or a numeric region is accepted too (zh-Hans, es-419). Send together with original_text.',
			)
			.optional(),
	}),
	'paymentPlans.create': z.strictObject({
		product_id: identifier.describe('Product ID to add the payment plan to'),
		data: z
			.strictObject({
				first_amount: z.number().describe('Amount of first payment'),
				first_billing_interval: z
					.string()
					.describe(
						'Interval between purchase and second payment (e.g., 1_month, 14_day)',
					)
					.optional(),
				currency: z
					.string()
					.min(3)
					.max(3)
					.describe('Three-character currency code (e.g., EUR, USD)'),
				other_amounts: z
					.number()
					.describe('Amount for follow-up payments')
					.optional(),
				other_billing_intervals: z
					.string()
					.describe('Interval for follow-up payments (e.g., 1_month, 1_week)')
					.optional(),
				number_of_installments: z
					.number()
					.int()
					.min(0)
					.describe(
						'Number of installments (0=subscription, 1=single payment, >=2=installment)',
					)
					.optional(),
				test_interval: z
					.string()
					.describe('Test/trial period interval (e.g., 7_day, 14_day)')
					.optional(),
				start_payplan_at: z
					.string()
					.describe('Fixed start date for the payment plan')
					.optional(),
				is_active: z
					.enum(['Y', 'N'])
					.describe('Y=payment plan is active, N=inactive')
					.optional(),
				position: z
					.number()
					.int()
					.describe('Display position of the payment plan')
					.optional(),
				cancel_policy: z
					.enum([
						'6m_0',
						'6m_6m',
						'6m_12m',
						'12m_0',
						'12m_3m',
						'12m_6m',
						'12m_12m',
						'24m_0',
						'24m_6m',
						'24m_12m',
					])
					.describe('Minimum term policy')
					.optional(),
				is_for_sale: z
					.string()
					.describe('Sale type (all, new, upgrade, or comma-separated list)')
					.optional(),
				is_switching_allowed: z
					.enum(['Y', 'N'])
					.describe('Y=buyers can switch to this plan, N=no switching')
					.optional(),
				can_buyer_terminate_installments: z
					.enum(['Y', 'N', 'N_subscription'])
					.describe(
						'Y=buyer can terminate, N=cannot terminate, N_subscription=cannot terminate subscription',
					)
					.optional(),
				is_discount_enabled: z
					.enum(['Y', 'N'])
					.describe('Y=quantity discounts enabled, N=no quantity discounts')
					.optional(),
				discount_unit_prices: z
					.array(
						z.strictObject({
							from_quantity: z
								.number()
								.int()
								.describe('Minimum quantity for this tier')
								.optional(),
							unit_price_1st: z
								.number()
								.describe('Unit price for first payment')
								.optional(),
							unit_price_oth: z
								.number()
								.describe('Unit price for recurring payments')
								.optional(),
						}),
					)
					.describe('Quantity-based discount pricing tiers')
					.optional(),
			})
			.describe('Payment plan properties'),
	}),
	'products.create': z.strictObject({
		data: z
			.strictObject({
				name_intern: z
					.string()
					.max(63)
					.describe('Internal product name')
					.optional(),
				name_de: z.string().max(63).describe('German product name').optional(),
				name_en: z.string().max(63).describe('English product name').optional(),
				name_es: z.string().max(63).describe('Spanish product name').optional(),
				description_de: z
					.string()
					.describe('German product description (filtered HTML)')
					.optional(),
				description_en: z
					.string()
					.describe('English product description (filtered HTML)')
					.optional(),
				description_es: z
					.string()
					.describe('Spanish product description (filtered HTML)')
					.optional(),
				description_thankyou_page_de: z
					.string()
					.describe('German thank you page description (filtered HTML)')
					.optional(),
				description_thankyou_page_en: z
					.string()
					.describe('English thank you page description (filtered HTML)')
					.optional(),
				description_thankyou_page_es: z
					.string()
					.describe('Spanish thank you page description (filtered HTML)')
					.optional(),
				access_instructions_de: z
					.string()
					.describe(
						'German access (usage) instructions shown to the buyer after purchase (filtered HTML)',
					)
					.optional(),
				access_instructions_en: z
					.string()
					.describe(
						'English access (usage) instructions shown to the buyer after purchase (filtered HTML)',
					)
					.optional(),
				access_instructions_es: z
					.string()
					.describe(
						'Spanish access (usage) instructions shown to the buyer after purchase (filtered HTML)',
					)
					.optional(),
				optin_text_de: z
					.string()
					.describe('German opt-in checkbox text')
					.optional(),
				optin_text_en: z
					.string()
					.describe('English opt-in checkbox text')
					.optional(),
				optin_text_es: z
					.string()
					.describe('Spanish opt-in checkbox text')
					.optional(),
				currency: z
					.string()
					.describe(
						'Currency code or comma-separated list (e.g., EUR, USD,EUR)',
					)
					.optional(),
				salespage_url: z
					.string()
					.max(255)
					.describe('Sales page URL')
					.optional(),
				upsell_salespage_url: z
					.string()
					.max(255)
					.describe('Upsell sales page URL')
					.optional(),
				thankyou_url: z
					.string()
					.max(255)
					.describe('Thank you page URL')
					.optional(),
				upsell_thankyou_page_url: z
					.string()
					.max(255)
					.describe('Upsell thank you page URL')
					.optional(),
				upsell_freeflow_thankyou_url: z
					.string()
					.max(255)
					.describe('Free upsell flow thank you page URL')
					.optional(),
				image_id: identifier.describe('ID of product image').optional(),
				file_vault_id: identifier
					.nullable()
					.describe('ID of one of your file vaults, which buyers download from')
					.optional(),
				image_url: z.string().max(255).describe('Product image URL').optional(),
				product_type_id: identifier
					.describe('Product type ID (see getGlobalSettings product_types)')
					.optional(),
				product_group_id: identifier
					.describe('Product group/folder ID')
					.optional(),
				orderform_id: identifier.describe('Order form ID to use').optional(),
				social_proof_id: identifier
					.describe('Social proof bubble ID')
					.optional(),
				approval_status: z
					.enum(['new', 'pending'])
					.describe('Product approval status')
					.optional(),
				language: z
					.string()
					.describe('Language code or comma-separated list (e.g., de, en,de)')
					.optional(),
				country: z.string().describe('Country code').optional(),
				buyer_type: z
					.enum(['consumer', 'business'])
					.describe('consumer=prices include VAT, business=prices exclude VAT')
					.optional(),
				note: z.string().describe('Internal note').optional(),
				tag: z
					.string()
					.max(127)
					.describe(
						'Comma-separated tags for internal filtering. Each entry is trimmed; the characters & # " \' ; \\ plus tabs and line breaks are stripped, empty entries and duplicates removed.',
					)
					.optional(),
				stop_sales_at: z
					.string()
					.describe('Date and time to stop sales')
					.optional(),
				support_note_html: z
					.string()
					.describe('Support note HTML (network access only)')
					.optional(),
				use_community: z
					.enum(['Y', 'N'])
					.describe('Y=use community, N=no community')
					.optional(),
				community_share: z
					.number()
					.describe('Community share rate in percent')
					.optional(),
				affiliate_commission: z
					.number()
					.describe('Affiliate commission rate in percent')
					.optional(),
				affiliate_commission_fix: z
					.number()
					.describe('Fixed affiliate commission amount')
					.optional(),
				affiliate_commission_cur: z
					.string()
					.max(3)
					.describe('Currency for fixed affiliate commission')
					.optional(),
				is_affiliation_auto_accepted: z
					.enum(['Y', 'N'])
					.describe('Y=auto-accept affiliates, N=manual approval')
					.optional(),
				is_address_input_mandatory: z
					.enum(['Y', 'N'])
					.describe(
						'Y=buyer must always enter address, N=only when required for delivery',
					)
					.optional(),
				has_addr_salutation: z
					.enum(['Y', 'N'])
					.describe('Y=show salutation field, N=hide salutation')
					.optional(),
				is_vat_shown: z
					.enum(['Y', 'N'])
					.describe('Y=show VAT on order form, N=hide VAT')
					.optional(),
				add_order_data_to_thankyou_page_url: z
					.enum(['Y', 'N'])
					.describe('Y=add order data to thankyou URL, N=no order data added')
					.optional(),
				add_order_data_to_upsell_sales_page_url: z
					.enum(['N', 'Y', 'Y_previous_upsell'])
					.describe(
						'N=no order data, Y=add order data to upsell sales page URL, Y_previous_upsell=also add the order data of the previous upsell purchase. An empty value is rejected.',
					)
					.optional(),
				add_order_data_to_upsell_thankyou_page_url: z
					.string()
					.describe('Policy for adding order data to upsell thank you page URL')
					.optional(),
				redirect_to_custom_upsell_thankyou_page: z
					.string()
					.describe('Policy for redirecting to custom upsell thank you page')
					.optional(),
				encrypt_order_data_of_thankyou_page_url: z
					.string()
					.describe('Encryption option for thank you page order data')
					.optional(),
				encrypt_order_data_of_upsell_thankyou_page_url: z
					.string()
					.describe('Encryption option for upsell thank you page order data')
					.optional(),
				is_addon_thankyou_url_enabled: z
					.enum(['Y', 'N'])
					.describe('Y=enable addon thank you URL, N=disabled')
					.optional(),
				is_free_upsell_started: z
					.enum(['Y', 'N'])
					.describe('Y=free upsell started, N=not started')
					.optional(),
				is_free_upsell_enabled: z
					.enum(['Y', 'N'])
					.describe('Y=free upsell enabled, N=disabled')
					.optional(),
				is_free_upsell_stopped: z
					.enum(['Y', 'N'])
					.describe('Y=free upsell stopped, N=not stopped')
					.optional(),
				is_upsell_double_purchase_prevented: z
					.enum(['Y', 'N'])
					.describe('Y=prevent double upsell purchase, N=allow')
					.optional(),
				is_optin_checkbox_shown: z
					.enum(['Y', 'N'])
					.describe('Y=show opt-in checkbox, N=hide')
					.optional(),
				max_quantity: z
					.number()
					.int()
					.describe('Maximum quantity that can be purchased')
					.optional(),
				default_quantity: z
					.number()
					.int()
					.describe('Default quantity pre-selected on order form')
					.optional(),
				is_phone_no_input_shown: z
					.enum(['Y', 'N'])
					.describe('Y=show phone number input, N=hide')
					.optional(),
				is_phone_no_mandatory: z
					.enum(['Y', 'N'])
					.describe('Y=phone number required, N=optional')
					.optional(),
				is_title_input_shown: z
					.enum(['Y', 'N'])
					.describe('Y=show title input, N=hide')
					.optional(),
				is_name_shown_on_bank_statement: z
					.enum(['Y', 'N'])
					.describe('Y=show product name on bank statement, N=hide')
					.optional(),
				is_search_engine_allowed: z
					.enum(['Y', 'N'])
					.describe('Y=allow search engines, N=block')
					.optional(),
				do_ask_for_company_by_default: z
					.enum(['Y', 'N'])
					.describe('Y=ask for company by default, N=hide company field')
					.optional(),
				is_voucher_input_hidden: z
					.enum(['Y', 'N'])
					.describe('Y=hide voucher input, N=show voucher input')
					.optional(),
				pay_methods: z
					.string()
					.describe(
						'Comma-separated list of payment methods (e.g., paypal,creditcard)',
					)
					.optional(),
				notify_payment_emails: z
					.string()
					.describe('Comma-separated email addresses for payment notifications')
					.optional(),
				notify_refund_emails: z
					.string()
					.describe('Comma-separated email addresses for refund notifications')
					.optional(),
				notify_chargeback_emails: z
					.string()
					.describe(
						'Comma-separated email addresses for chargeback notifications',
					)
					.optional(),
				notify_missed_payment_emails: z
					.string()
					.describe(
						'Comma-separated email addresses for missed payment notifications',
					)
					.optional(),
				notify_rebilling_start_stop_emails: z
					.string()
					.describe(
						'Comma-separated email addresses for rebilling start/stop notifications',
					)
					.optional(),
				notify_rebilling_payment_emails: z
					.string()
					.describe(
						'Comma-separated email addresses for rebilling payment notifications',
					)
					.optional(),
				notify_affiliate_emails: z
					.string()
					.describe(
						'Comma-separated email addresses for affiliate notifications',
					)
					.optional(),
				notify_addons_for: z
					.string()
					.describe('Notification policy for addons')
					.optional(),
				service_interval: z
					.string()
					.describe('Service interval type')
					.optional(),
				service_date: z.string().describe('Service date').optional(),
				is_active: z
					.enum(['Y', 'N'])
					.describe('Y=product is active, N=product is inactive')
					.optional(),
			})
			.describe('Product properties'),
	}),
	'productGroups.create': z.strictObject({
		data: z
			.strictObject({
				name: z.string().max(31).describe('Product group name'),
				position: z
					.number()
					.int()
					.describe('Display order position')
					.optional(),
				is_shown_as_tab: z
					.enum(['Y', 'N'])
					.describe(
						'Whether the group is displayed as a tab in the product list',
					)
					.optional(),
			})
			.describe('Product group properties'),
	}),
	'shipping.create': z.strictObject({
		name: z
			.string()
			.max(63)
			.describe('Name of the shipping cost policy')
			.optional(),
		position: z.number().int().describe('Display position').optional(),
		is_active: z.boolean().describe('Whether the policy is active').optional(),
		for_product_ids: identifier
			.describe('Comma separated list of product IDs this policy applies to')
			.optional(),
		for_countries: z
			.string()
			.describe('Comma separated list of ISO country codes (e.g. US,DE)')
			.optional(),
		for_currencies: z
			.string()
			.describe('Comma separated list of currency codes (e.g. USD,EUR)')
			.optional(),
		fee_type: z
			.enum(['total_fee', 'fee_per_unit'])
			.describe('Type of fee calculation')
			.optional(),
		billing_cycle: z
			.enum(['once', 'monthly'])
			.describe('When the shipping fee is charged')
			.optional(),
		currency: z
			.string()
			.describe('Currency code for the fees (e.g. USD)')
			.optional(),
		scale_level_count: z
			.number()
			.int()
			.min(1)
			.max(5)
			.describe('Number of discount levels (1-5)')
			.optional(),
		scale_1_amount: z.number().describe('Base shipping cost amount').optional(),
		scale_2_from: z
			.number()
			.int()
			.describe('Number of items for second discount level')
			.optional(),
		scale_2_amount: z
			.number()
			.describe('Shipping cost for scale_2_from or more items')
			.optional(),
		scale_3_from: z
			.number()
			.int()
			.describe('Number of items for third discount level')
			.optional(),
		scale_3_amount: z
			.number()
			.describe('Shipping cost for scale_3_from or more items')
			.optional(),
		scale_4_from: z
			.number()
			.int()
			.describe('Number of items for fourth discount level')
			.optional(),
		scale_4_amount: z
			.number()
			.describe('Shipping cost for scale_4_from or more items')
			.optional(),
		scale_5_from: z
			.number()
			.int()
			.describe('Number of items for fifth discount level')
			.optional(),
		scale_5_amount: z
			.number()
			.describe('Shipping cost for scale_5_from or more items')
			.optional(),
		label_en: z
			.string()
			.max(63)
			.describe('Label on the order form, language en')
			.optional(),
		label_de: z
			.string()
			.max(63)
			.describe('Label on the order form, language de')
			.optional(),
		label_es: z
			.string()
			.max(63)
			.describe('Label on the order form, language es')
			.optional(),
	}),
	'conversionTools.createSocialProof': z.strictObject({
		data: z
			.strictObject({
				name: z.string().describe('Name of the social proof widget'),
				type: z
					.enum(['iframe', 'dropin'])
					.describe('Widget type - iframe or dropin'),
				product_ids: identifier
					.describe('Comma-separated list of product IDs to show purchases for')
					.optional(),
				is_active: z
					.enum(['Y', 'N'])
					.describe('Y=widget is active, N=widget is inactive')
					.optional(),
				authkey: z
					.string()
					.describe('Authentication key for the widget')
					.optional(),
				css_border_color: z
					.string()
					.describe('CSS color for the border')
					.optional(),
				css_header_color: z
					.string()
					.describe('CSS color for the header text')
					.optional(),
				css_header_bg_color: z
					.string()
					.describe('CSS background color for the header')
					.optional(),
				css_bg_color: z
					.string()
					.describe('CSS background color for the widget')
					.optional(),
				css_name_color: z
					.string()
					.describe('CSS color for buyer names')
					.optional(),
				css_country_color: z
					.string()
					.describe('CSS color for country names')
					.optional(),
				css_box_shadow_color: z
					.string()
					.describe('CSS color for box shadow')
					.optional(),
				is_country_name_shown: z
					.enum(['Y', 'N'])
					.describe('Y=show country name, N=hide country name')
					.optional(),
				is_custom_css_used: z
					.enum(['Y', 'N'])
					.describe('Y=use custom CSS, N=use default styling')
					.optional(),
				custom_css: z.string().describe('Custom CSS for the widget').optional(),
				width: z.number().int().describe('Widget width in pixels').optional(),
				height: z.number().int().describe('Widget height in pixels').optional(),
				columns: z
					.number()
					.int()
					.describe('Number of columns for display')
					.optional(),
				api_url_type: z.string().describe('Type of API URL to use').optional(),
				time_show: z
					.number()
					.int()
					.describe('Time in ms to show each notification')
					.optional(),
				time_hide: z
					.number()
					.int()
					.describe('Time in ms to hide between notifications')
					.optional(),
				time_wait_1st: z
					.number()
					.int()
					.describe('Time in ms to wait before first notification')
					.optional(),
				max_show_count: z
					.number()
					.int()
					.describe('Maximum number of notifications to show')
					.optional(),
				style: z.string().describe('Widget style preset').optional(),
				buyername_format: z
					.string()
					.describe('Format for displaying buyer names')
					.optional(),
				headline_de: z.string().describe('German headline text').optional(),
				headline_en: z.string().describe('English headline text').optional(),
				footline_de: z.string().describe('German footline text').optional(),
				footline_en: z.string().describe('English footline text').optional(),
			})
			.describe('Social proof bubble properties'),
	}),
	'upgrades.create': z.strictObject({
		name: z.string().describe('Name of the new upgrade'),
		to_product_id: identifier.describe(
			'The product ID being sold as the upgrade',
		),
		upgrade_from: z
			.string()
			.describe(
				'Comma-separated list of product IDs that can be upgraded from. Changes take effect immediately.',
			)
			.optional(),
		downgrade_from: z
			.string()
			.describe(
				'Comma-separated list of product IDs that can be downgraded from. Changes take effect next billing period.',
			)
			.optional(),
		special_offer_for: z
			.string()
			.describe(
				'Comma-separated list of product IDs eligible for special member offers',
			)
			.optional(),
		fallback_product_id: identifier
			.nullable()
			.describe('Product ID to offer if upgrade is not possible')
			.optional(),
		is_active: z
			.enum(['Y', 'N'])
			.describe('Whether the upgrade is active and purchasable')
			.optional(),
		buyer_readonly_keys: z
			.enum(['none', 'email', 'email_and_name', 'all'])
			.describe(
				'Determines which buyer data fields are protected: * none - All fields editable * email - Only email protected * email_and_name - Email and name protected * all - All fields protected',
			)
			.optional(),
	}),
	'upsells.createButton': z.strictObject({
		data: z
			.strictObject({
				name: z.string().describe('Name of the upsell buy button widget'),
				is_active: z
					.enum(['Y', 'N'])
					.describe('Y=widget is active, N=widget is inactive')
					.optional(),
				base_template: z
					.enum(['light', 'dark'])
					.describe('Base template style for the widget')
					.optional(),
				custom_css: z
					.string()
					.describe('Custom CSS for styling the widget')
					.optional(),
				not_buy_button_label: z
					.string()
					.describe(
						'Label for the "no thanks" button (supports language suffixes like _de, _en)',
					)
					.optional(),
				preview_product_id: identifier
					.describe('Product ID to use for preview')
					.optional(),
			})
			.describe('Upsell buy button properties'),
	}),
	'purchases.upgrade': z.strictObject({
		purchase_ids: identifier.describe(
			'Comma-separated list of purchase IDs. One matching purchase will be selected for upgrade.',
		),
		upgrade_id: identifier.describe(
			'ID of the upgrade to apply. Can be numeric ID (NNN) or ID with authkey (NNN-XXXXXXX).',
		),
		payment_plan_id: identifier
			.describe(
				'ID or index (starting with 1) of the payment plan to apply to the new purchase',
			)
			.optional(),
		quantities: z
			.record(z.string(), z.number().int().min(1))
			.describe(
				'Quantities for main product and addons. Keys can be either: - Item positions (starting with 1) - Product IDs',
			)
			.optional(),
	}),
	'vouchers.create': z.strictObject({
		code: z.string().describe('The voucher code'),
		product_ids: identifier
			.describe('Comma-separated list of product IDs this voucher applies to')
			.optional(),
		valid_from: z
			.string()
			.describe(
				'Point in time from when the code becomes valid (e.g. 2017-12-31 12:00:00)',
			)
			.optional(),
		expires_at: z
			.string()
			.describe('Point in time when the code becomes invalid')
			.optional(),
		first_rate: z
			.number()
			.describe(
				'Discount percentage on first payment (subscriptions/installments) or single payment',
			)
			.optional(),
		other_rates: z
			.number()
			.describe(
				'Discount percentage on follow-up payments (subscriptions/installments)',
			)
			.optional(),
		first_amount: z
			.number()
			.describe('Fixed discount amount on first/single payment')
			.optional(),
		other_amounts: z
			.number()
			.describe('Fixed discount amount on follow-up payments')
			.optional(),
		currency: z
			.string()
			.describe('Currency code for the fixed discount amounts')
			.optional(),
		is_count_limited: z
			.boolean()
			.describe('Whether the number of uses is limited')
			.optional(),
		count_left: z
			.number()
			.int()
			.describe('Number of remaining uses if is_count_limited is true')
			.optional(),
		upgrade_policy: z
			.enum(['valid', 'other_only', 'not_valid'])
			.describe(
				'How the code is used for upgrades: * valid - voucher fully usable * other_only - only discount on follow-up installments * not_valid - voucher not usable',
			)
			.optional(),
	}),
	'marketplace.create': z.strictObject({
		main_product_id: identifier.describe(
			'ID of the main product the entry is created for',
		),
		headline: z
			.string()
			.min(3)
			.describe(
				'Headline of the marketplace entry (at least 3 characters, not purely numeric)',
			),
		description: z
			.string()
			.describe('Description text in HTML format')
			.optional(),
		product_ids: identifier
			.describe(
				'Comma-separated list of additional product IDs included in the entry',
			)
			.optional(),
		additional_affiliation_product_ids: identifier
			.describe(
				'Comma-separated list of product IDs available for additional affiliation',
			)
			.optional(),
		product_category_id: identifier
			.describe('Primary category ID of the marketplace entry')
			.optional(),
		first_other_product_category_id: identifier
			.describe('First additional category ID')
			.optional(),
		second_other_product_category_id: identifier
			.describe('Second additional category ID')
			.optional(),
		support_url: z
			.string()
			.describe('URL where buyers can get support')
			.optional(),
		image_id: identifier
			.describe('ID of the image to display for the entry')
			.optional(),
		is_price_msg_overriden: z
			.boolean()
			.describe(
				'Whether price_msg_override is used instead of the auto-generated price text',
			)
			.optional(),
		price_msg_override: z
			.string()
			.max(127)
			.describe(
				'Manually entered price text (required when is_price_msg_overriden is enabled)',
			)
			.optional(),
		notify_error_emails: z
			.string()
			.describe(
				'Comma-separated list of email addresses notified about entry errors',
			)
			.optional(),
		is_active: z
			.boolean()
			.describe('Whether the marketplace entry is active')
			.optional(),
		language: z
			.string()
			.describe(
				'Two-letter language code (e.g. "de" or "en"); defaults to the account language',
			)
			.optional(),
	}),
	'buyUrls.delete': z.strictObject({
		id: identifier.describe('ID of the BuyUrl object to delete'),
	}),
	'images.delete': z.strictObject({
		image_id: identifier.describe('ID of the image to delete'),
	}),
	'orderForms.delete': z.strictObject({
		orderform_id: identifier.describe('ID of the order form to delete'),
	}),
	'paymentPlans.delete': z.strictObject({
		paymentplan_id: identifier.describe('ID of the payment plan to delete'),
	}),
	'products.delete': z.strictObject({
		product_id: identifier.describe('ID of the product to delete'),
	}),
	'productGroups.delete': z.strictObject({
		product_group_id: identifier.describe('ID of the product group to delete'),
	}),
	'shipping.delete': z.strictObject({
		policy_id: identifier.describe('ID of the shipping cost policy to delete'),
	}),
	'upgrades.delete': z.strictObject({
		upgrade_id: identifier.describe('ID of the upgrade to delete'),
	}),
	'upsells.deleteAll': z.strictObject({
		product_id: identifier.describe(
			'ID of the product whose upsells should be deleted',
		),
	}),
	'vouchers.delete': z.strictObject({
		code: z.string().describe('The voucher code or voucher ID to delete'),
	}),
	'marketplace.delete': z.strictObject({
		entry_id: identifier.describe('ID of the marketplace entry to delete'),
	}),
	'affiliates.getCommission': z.strictObject({
		affiliate_id: identifier.describe('ID, name or email of the affiliate'),
		product_ids: identifier
			.describe('Comma-separated list of product IDs or "all" for all products')
			.optional(),
	}),
	'buyers.get': z.strictObject({
		buyer_id: identifier.describe('ID of the buyer to retrieve'),
	}),
	'deliveries.get': z.strictObject({
		delivery_id: identifier.describe('ID of the delivery to retrieve'),
	}),
	'deliveries.setInProgress': z.strictObject({
		delivery_id: identifier.describe('ID of the delivery to retrieve'),
	}),
	'etickets.get': z.strictObject({
		eticket_id: identifier.describe('20-digit numeric e-ticket ID'),
	}),
	'etickets.getSettings': z.strictObject({}),
	'account.getSettings': z.strictObject({}),
	'images.get': z.strictObject({
		image_id: identifier.describe('Alphanumeric ID of the image'),
	}),
	'marketplace.get': z.strictObject({
		entry_id: identifier.describe('ID of the marketplace entry to retrieve'),
	}),
	'serviceProofs.get': z.strictObject({
		service_proof_id: identifier.describe(
			'Numeric ID of the service proof request',
		),
	}),
	'orderForms.get': z.strictObject({
		orderform_id: identifier.describe('ID of the order form to retrieve'),
	}),
	'orderForms.getOptions': z.strictObject({}),
	'products.get': z.strictObject({
		product_id: identifier.describe('Numeric ID of the product to retrieve'),
	}),
	'products.listAddons': z.strictObject({
		product_id: identifier.describe('ID of the product'),
		active_only: z
			.boolean()
			.describe('If true, only active addons are returned. Defaults to true.')
			.optional(),
	}),
	'products.listSplitTests': z.strictObject({
		product_id: identifier.describe('Numeric ID of the entry product'),
		position: z
			.string()
			.describe(
				'`initial` or an upsell path (pattern `[yn]{1,5}`). Empty returns every position.',
			)
			.optional(),
		show_paused: z
			.enum(['Y', 'N'])
			.describe('Include paused split tests')
			.optional(),
	}),
	'productGroups.get': z.strictObject({
		product_group_id: identifier.describe(
			'ID of the product group to retrieve',
		),
	}),
	'shipping.get': z.strictObject({
		policy_id: identifier.describe(
			'ID of the shipping cost policy to retrieve',
		),
	}),
	'purchases.get': z.strictObject({
		purchase_id: identifier.describe(
			'Single Digistore24 order ID or comma-separated list of order IDs',
		),
	}),
	'purchases.getAffiliateInvite': z.strictObject({
		purchase_id: identifier.describe(
			'Single Digistore24 order ID or comma-separated list of order IDs',
		),
	}),
	'purchases.getTracking': z.strictObject({
		purchase_id: identifier.describe(
			'Single Digistore24 order ID or comma-separated list of order IDs',
		),
	}),
	'purchases.listDownloads': z.strictObject({
		purchase_id: identifier.describe(
			'Single Digistore24 order ID or comma-separated list of order IDs',
		),
	}),
	'affiliates.getReferrer': z.strictObject({
		affiliate_id: identifier.describe(
			'ID of the affiliate to check for referral',
		),
	}),
	'upgrades.getSmart': z.strictObject({
		smartupgrade_id: identifier.describe('ID of the smart upgrade to retrieve'),
		purchase_id: identifier
			.describe('Single purchase ID or comma-separated list of purchase IDs')
			.optional(),
	}),
	'upgrades.get': z.strictObject({
		upgrade_id: identifier.describe('Numeric ID of the upgrade to retrieve'),
		order_ids: identifier
			.describe(
				'Comma-separated list of order IDs to check upgrade possibility',
			)
			.optional(),
	}),
	'upsells.get': z.strictObject({
		product_id: identifier.describe('ID of the product to get upsells for'),
	}),
	'account.me': z.strictObject({}),
	'vouchers.get': z.strictObject({
		code: z
			.string()
			.describe('The voucher code that the buyer enters on the order form'),
	}),
	'webhooks.delete': z.strictObject({
		domain_id: identifier.describe('Used to delete the IPN connection'),
	}),
	'webhooks.get': z.strictObject({
		domain_id: identifier
			.describe(
				'Domain ID specified when creating the connection using ipnSetup',
			)
			.optional(),
	}),
	'webhooks.create': z.strictObject({
		ipn_url: z
			.string()
			.describe('URL where Digistore24 sends the IPN notification'),
		name: z
			.string()
			.describe('The name listed on Digistore (e.g. your platform name)'),
		product_ids: identifier.describe(
			'"all" or a comma-separated list of product IDs',
		),
		domain_id: identifier
			.describe(
				'Used to delete the IPN connection and ensure uniqueness. Usually your platform name',
			)
			.optional(),
		categories: z
			.string()
			.describe('Comma separated list of transaction categories')
			.optional(),
		transactions: z
			.string()
			.describe('Comma-separated list of transaction types')
			.optional(),
		timing: z
			.enum(['before_thankyou', 'delayed'])
			.describe('Controls when the IPN notification is sent')
			.optional(),
		sha_passphrase: z
			.string()
			.max(63)
			.describe(
				'Password for signing parameters. Use "random" for auto-generated 30-char password',
			)
			.optional(),
		newsletter_send_policy: z
			.enum([
				'end_policy_send_always',
				'end_if_not_optout',
				'end_if_optout',
				'end_if_optin',
			])
			.describe('Controls when to send IPN based on newsletter opt-in status')
			.optional(),
	}),
	'account.listAccess': z.strictObject({}),
	'buyers.list': z.strictObject({
		page_no: z
			.number()
			.int()
			.min(1)
			.describe('Page number for pagination (starts at 1)')
			.optional(),
		page_size: z
			.number()
			.int()
			.min(1)
			.describe('Number of buyers per page')
			.optional(),
	}),
	'buyUrls.list': z.strictObject({}),
	'affiliates.listCommissions': z.strictObject({
		from: z
			.string()
			.describe(
				'Start time for commission list (e.g. "2014-02-28 23:11:24", "now", "-3d", "start")',
			)
			.optional(),
		to: z.string().describe('End time for commission list').optional(),
		page_no: z
			.number()
			.int()
			.min(1)
			.describe('Page number for pagination (starts at 1)')
			.optional(),
		page_size: z
			.number()
			.int()
			.min(0)
			.describe('Number of items per page (0 for all entries)')
			.optional(),
		transaction_type: z
			.string()
			.describe('Filter by transaction types')
			.optional(),
		commission_type: z
			.string()
			.describe('Filter by commission types')
			.optional(),
		purchase_id: identifier
			.describe('Filter by specific purchase ID')
			.optional(),
	}),
	'conversionTools.list': z.strictObject({
		type: z
			.string()
			.describe('Types of conversion tools to list (comma-separated)'),
	}),
	'reference.listCountries': z.strictObject({}),
	'reference.listCurrencies': z.strictObject({
		convert_to: z
			.string()
			.describe(
				'Optional list of currencies to get exchange rates for (e.g. "EUR", "EUR,USD,CHF", or "all")',
			)
			.optional(),
	}),
	'etickets.listLocations': z.strictObject({}),
	'orderForms.listCustomRecords': z.strictObject({
		purchase_id: identifier
			.describe('Optional Digistore24 order ID to filter records')
			.optional(),
	}),
	'etickets.listTemplates': z.strictObject({}),
	'serviceProofs.list': z.strictObject({
		search: z
			.strictObject({
				purchase_id: identifier.describe('Filter by purchase ID').optional(),
				product_id: identifier.describe('Filter by product ID').optional(),
				delivery_type: z
					.enum(['digital', 'shipping', 'service', 'event', 'download'])
					.describe('Filter by delivery type')
					.optional(),
				approval_status: z
					.enum(['new', 'pending', 'approved', 'rejected'])
					.describe('Filter by approval status')
					.optional(),
				request_status: z
					.enum(['pending', 'proof_provided', 'exec_refund'])
					.describe('Filter by request status')
					.optional(),
			})
			.describe('Search criteria for filtering requests')
			.optional(),
	}),
	'deliveries.list': z.strictObject({
		search: z
			.strictObject({
				purchase_id: identifier.describe('Filter by order ID').optional(),
				from: z.string().describe('Start date for filtering').optional(),
				to: z.string().describe('End date for filtering').optional(),
				type: z
					.string()
					.describe('Comma separated list of delivery types')
					.optional(),
				same_address_as: z
					.string()
					.describe(
						'Lists all deliveries shipped to the same address as the given delivery_id',
					)
					.optional(),
				is_processed: z
					.boolean()
					.describe('Filter by processed status')
					.optional(),
				is_test_order: z
					.enum(['Y', 'N'])
					.describe('Filter test/real orders')
					.optional(),
			})
			.describe('Search criteria for filtering deliveries')
			.optional(),
	}),
	'etickets.list': z.strictObject({
		search: z
			.strictObject({
				owner_id: identifier
					.describe('Comma-separated list of vendor IDs whose tickets to find')
					.optional(),
				purchase_id: identifier.describe('Filter by purchase ID').optional(),
				first_name: z.string().describe('Filter by first name').optional(),
				last_name: z.string().describe('Filter by last name').optional(),
				email: z.string().describe('Filter by email').optional(),
				template_id: identifier
					.describe('Comma-separated list of e-ticket template IDs')
					.optional(),
				location_id: identifier
					.describe('Comma-separated list of e-ticket location IDs')
					.optional(),
				date: z
					.string()
					.describe(
						"Date when the ticket should be valid (e.g. 2017-12-31 or 'today')",
					)
					.optional(),
			})
			.describe('Search criteria for filtering e-tickets')
			.optional(),
	}),
	'images.list': z.strictObject({
		usage_type: z
			.string()
			.describe(
				"Purpose of the images (e.g. 'product'). See getGlobalSettings() image_usage_type field",
			),
	}),
	'invoices.list': z.strictObject({
		purchase_id: identifier.describe(
			'The ID of the purchase. Must belong to the Digistore account associated with the API key, unless the key has cross-account read access (class `network`).',
		),
	}),
	'marketplace.list': z.strictObject({
		sort_by: z
			.string()
			.describe('Sorting criteria for marketplace entries')
			.optional(),
	}),
	'orderForms.list': z.strictObject({}),
	'purchases.listByEmail': z.strictObject({
		email: z.string().describe("The buyer's email address"),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Maximum number of purchases to show')
			.optional(),
	}),
	'paymentPlans.list': z.strictObject({
		product_id: identifier.describe('The Digistore24 product ID'),
	}),
	'payouts.list': z.strictObject({}),
	'productGroups.list': z.strictObject({}),
	'shipping.list': z.strictObject({}),
	'products.list': z.strictObject({
		sort_by: z
			.enum(['name', 'group'])
			.describe('Sort products by name or product group')
			.optional(),
		show_deleted: z
			.enum(['Y', 'N'])
			.describe(
				"Include deleted products. By default deleted products are left out of the response. Set to `Y` to include them; each product's `is_deleted` field tells them apart.",
			)
			.optional(),
		merchant_id: identifier
			.describe(
				'Read the products of another account. Only permitted for API keys with cross-account read access (classes `network` and `network_ai`). Defaults to the account owning the API key.',
			)
			.optional(),
	}),
	'products.listTypes': z.strictObject({}),
	'purchases.list': z.strictObject({
		from: z
			.string()
			.describe(
				'Start time for purchase list (e.g. "2014-02-28 23:11:24", "now", "-3d", "start")',
			)
			.optional(),
		to: z.string().describe('End time for purchase list').optional(),
		search: z
			.strictObject({
				role: z
					.string()
					.describe('Filter by role (vendor,affiliate,other - comma separated)')
					.optional(),
				product_id: identifier
					.describe('Filter by product IDs (comma separated)')
					.optional(),
				first_name: z
					.string()
					.describe('Filter by buyer first name')
					.optional(),
				last_name: z.string().describe('Filter by buyer last name').optional(),
				email: z.string().describe('Filter by buyer email').optional(),
				has_affiliate: z
					.boolean()
					.describe('Filter purchases with/without affiliate')
					.optional(),
				affiliate_name: z
					.string()
					.describe('Filter by affiliate name')
					.optional(),
				order_type: z
					.enum(['live', 'test'])
					.describe('Filter by order type')
					.optional(),
				pay_method: z
					.string()
					.describe('Filter by payment methods (comma separated)')
					.optional(),
				billing_type: z
					.string()
					.describe('Filter by billing types (comma separated)')
					.optional(),
				transaction_type: z
					.string()
					.describe('Filter by transaction types (comma separated)')
					.optional(),
				currency: z.string().describe('Filter by currency').optional(),
				purchase_id: identifier
					.describe('Filter by purchase IDs (comma separated)')
					.optional(),
			})
			.describe('Search criteria')
			.optional(),
		sort_by: z
			.enum(['date', 'earning', 'amount'])
			.describe('Sort criteria')
			.optional(),
		sort_order: z.enum(['asc', 'desc']).describe('Sort order').optional(),
		load_transactions: z
			.boolean()
			.describe('Include transaction list for each purchase')
			.optional(),
		page_no: z
			.number()
			.int()
			.min(1)
			.describe('Page number (starts at 1)')
			.optional(),
		page_size: z
			.number()
			.int()
			.min(1)
			.describe('Number of items per page')
			.optional(),
		merchant_id: identifier
			.describe(
				'List the purchases of another account. Only permitted for API keys with cross-account read access (class `network`). Defaults to the account owning the API key.',
			)
			.optional(),
	}),
	'rebilling.listStatusChanges': z.strictObject({
		from: z
			.string()
			.describe(
				'Start time for the query (e.g. "2014-02-28 23:11:24", "now", "-3d", "start")',
			)
			.optional(),
		to: z.string().describe('End time for the query').optional(),
		page_no: z
			.number()
			.int()
			.min(1)
			.describe('Page number, starting at 1')
			.optional(),
		page_size: z
			.number()
			.int()
			.min(1)
			.describe('Number of entries per page')
			.optional(),
	}),
	'upgrades.listSmart': z.strictObject({}),
	'transactions.list': z.strictObject({
		from: z
			.string()
			.describe(
				'Point of time to filter transaction creation date from. Examples: - "2014-02-28 23:11:24" - "2021-10-08T07:20:11-05:00" (ISO 8601) - "now" for current time - "-3d" for 3 days ago - "start" for first available date',
			)
			.optional(),
		to: z
			.string()
			.describe('Point of time to filter transaction creation date to')
			.optional(),
		search: z
			.strictObject({
				role: z
					.string()
					.describe(
						'Filter by role (vendor, affiliate, other). Comma-separated for multiple.',
					)
					.optional(),
				product_id: identifier
					.describe('Filter by product ID(s). Comma-separated for multiple.')
					.optional(),
				first_name: z
					.string()
					.describe('Filter by buyer first name')
					.optional(),
				last_name: z.string().describe('Filter by buyer last name').optional(),
				email: z.string().describe('Filter by buyer email').optional(),
				has_affiliate: z
					.boolean()
					.describe('Filter transactions with/without affiliate')
					.optional(),
				affiliate_name: z
					.string()
					.describe('Filter by affiliate name')
					.optional(),
				pay_method: z
					.string()
					.describe(
						'Filter by payment method(s). Comma-separated for multiple.',
					)
					.optional(),
				billing_type: z
					.string()
					.describe('Filter by billing type(s). Comma-separated for multiple.')
					.optional(),
				transaction_type: z
					.string()
					.describe(
						'Filter by transaction type(s) (payment, refund, chargeback, refund_request)',
					)
					.optional(),
				currency: z.string().describe('Filter by currency code').optional(),
				purchase_id: identifier
					.describe('Filter by purchase ID(s). Comma-separated for multiple.')
					.optional(),
			})
			.describe('Search criteria')
			.optional(),
		sort_by: z
			.enum(['date', 'earning', 'amount'])
			.describe('Field to sort results by')
			.optional(),
		sort_order: z.enum(['asc', 'desc']).describe('Sort direction').optional(),
		page_no: z
			.number()
			.int()
			.min(1)
			.describe('Page number (starts at 1)')
			.optional(),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Number of entries per page')
			.optional(),
	}),
	'upgrades.list': z.strictObject({}),
	'vouchers.list': z.strictObject({}),
	'affiliates.getForEmail': z.strictObject({
		email: z.string().describe('The email address of the future buyer'),
	}),
	'purchases.chargeRebilling': z.strictObject({
		purchase_id: identifier.describe(
			'The ID of the purchase to trigger rebilling payment for',
		),
	}),
	'account.ping': z.strictObject({}),
	'purchases.refundPart': z.strictObject({
		purchase_id: identifier.describe('The purchase ID'),
		amount: z
			.number()
			.positive()
			.describe(
				'The amount to refund. Must not be higher than a payment amount.',
			),
	}),
	'purchases.refund': z.strictObject({
		purchase_id: identifier.describe('The purchase ID'),
		force: z
			.boolean()
			.describe(
				'If false (default), the refund will only be processed if the refund policy allows it. If true, the refund will be attempted anyway.',
			)
			.optional(),
		request_date: z
			.string()
			.describe(
				'If given, apply refund policies based on the given date. Use this if there is a delay between refund request by the buyer and processing time.',
			)
			.optional(),
	}),
	'transactions.refund': z.strictObject({
		transaction_id: identifier.describe(
			'Transaction ID from transactions.list, not the order ID',
		),
		force: z
			.boolean()
			.describe(
				'If false (default), the refund will only be processed if the refund policy allows it. If true, the refund will be attempted anyway.',
			)
			.optional(),
		request_date: z
			.string()
			.describe(
				'If given, apply refund policies based on the given date. Use this if there is a delay between refund request by the buyer and processing time.',
			)
			.optional(),
	}),
	'affiliates.getTrackingScript': z.strictObject({
		affiliate_input: z
			.string()
			.describe(
				'The name of the HTML form input field to be updated with the affiliate name',
			)
			.optional(),
		campaignkey_input: z
			.string()
			.describe(
				'The name of the HTML form input field to be updated with the campaign key',
			)
			.optional(),
		trackingkey_input: z
			.string()
			.describe(
				'The name of the HTML form input field to be updated with the tracking key',
			)
			.optional(),
		callback: z
			.string()
			.describe(
				'The name of a JavaScript function that is called up with the transferred data',
			)
			.optional(),
	}),
	'transactions.reportFraud': z.strictObject({
		transaction_id: identifier.describe(
			'Transaction ID from transactions.list, not the order ID',
		),
		who: z
			.enum(['buyer', 'affiliate', 'buyer,affiliate'])
			.describe('Specifies who is being reported as fraud'),
		comment: z
			.string()
			.describe('Explanation of why this is considered a fraud order'),
	}),
	'marketplace.requestApproval': z.strictObject({
		entry_id: identifier.describe(
			'ID of the marketplace entry to submit for approval',
		),
	}),
	'invoices.resend': z.strictObject({
		purchase_id: identifier.describe('The Digistore24 order ID'),
	}),
	'purchases.resendConfirmation': z.strictObject({
		purchase_id: identifier.describe('The Digistore24 order ID'),
	}),
	'affiliates.setForEmail': z.strictObject({
		email: z.string().describe('The email address of the future buyer'),
		affiliate: z.string().describe("The affiliate's Digistore24 ID"),
		campaignkey: z.string().describe("The affiliate's campaign key").optional(),
		trackingkey: z.string().describe('Your tracking key').optional(),
		click_id: identifier
			.describe("Your affiliate's click ID (for their S2S postback connection)")
			.optional(),
	}),
	'affiliates.setReferrer': z.strictObject({
		referrer_id: identifier.describe('The partner bringing affiliates'),
		affiliate_id: identifier.describe(
			'The affiliate possibly referred by the partner',
		),
		commission: z
			.number()
			.describe(
				'The percentage of the affiliate commission the vendor will pay to the referring partner',
			)
			.optional(),
	}),
	'purchases.startRebilling': z.strictObject({
		purchase_id: identifier.describe('The Digistore24 order ID'),
	}),
	'affiliates.getTopList': z.strictObject({
		from: z.string().describe('Start month for the report (e.g., 2015-01)'),
		to: z.string().describe('End month for the report (e.g., 2015-12)'),
		affiliate: z
			.string()
			.describe('Digistore id of a specific affiliate (optional)')
			.optional(),
		currency: z
			.string()
			.describe(
				'Currency code to show the revenue for (e.g., USD, EUR, GBP, CHF, PLN)',
			)
			.optional(),
	}),
	'stats.getClicksAndEarnings': z.strictObject({
		from: z
			.string()
			.describe(
				"Start date in RFC3339 format (e.g., 2024-01-01T00:00:00+00:00) or 'today'",
			),
		to: z
			.string()
			.describe(
				"End date in RFC3339 format (e.g., 2024-01-31T23:59:59+00:00) or 'today'",
			),
		interval: z
			.enum(['hour', 'day', 'week', 'month', 'quarter', 'year'])
			.describe('Time interval for grouping data')
			.optional(),
		viewRole: z
			.array(z.enum(['affiliate', 'vendor']))
			.describe('Only these roles, one or both')
			.optional(),
		dateType: z
			.enum(['promoclick', 'transaction', 'order'])
			.describe('Type of date to use for filtering')
			.optional(),
		currency: z
			.string()
			.describe('Currency code to filter by (e.g., EUR, USD)')
			.optional(),
		convertCurrencies: z
			.boolean()
			.describe('Whether to convert all amounts to the specified currency')
			.optional(),
	}),
	'stats.getDailyAmounts': z.strictObject({
		from: z
			.string()
			.describe(
				"Start date for the report. Can be a date string, 'now', or a relative time like '-7d'.",
			)
			.optional(),
		to: z
			.string()
			.describe(
				"End date for the report. Can be a date string, 'now', or a relative time.",
			)
			.optional(),
	}),
	'payouts.getExpected': z.strictObject({
		api_version: z
			.string()
			.describe(
				'Release date of the response shape to use. Every endpoint accepts it; only the endpoints that reference this parameter change their response for any of the dates below.',
			)
			.optional(),
	}),
	'marketplace.getStats': z.strictObject({
		language: z
			.string()
			.describe(
				'Language code (e.g., "de" - for a list of languages, see getGlobalSettings)',
			)
			.optional(),
	}),
	'stats.getSales': z.strictObject({
		period: z
			.enum(['day', 'week', 'month', 'quarter', 'year'])
			.describe('The time period for grouping sales data')
			.optional(),
		from: z
			.string()
			.describe('Start date for the statistics (e.g., 2017-12-31)')
			.optional(),
		to: z.string().describe('End date for the statistics').optional(),
	}),
	'stats.getSummary': z.strictObject({}),
	'purchases.stopRebilling': z.strictObject({
		purchase_id: identifier.describe('The Digistore24 order ID'),
		force: z
			.boolean()
			.describe(
				'If possible, a rebilling is canceled immediately. If a minimum duration is specified, this will be adhered to by default (for force=false), meaning that it will be canceled at the end of the minimum duration. If force=true, it will be canceled immediately.',
			)
			.optional(),
		ignore_refund_possibility: z
			.boolean()
			.describe(
				'If false (default), the purchase is cancelled effective immediately if a refund is possible. If true, the cancellation becomes effective at the end of the regular cancellation period. The parameter is ignored if force=true.',
			)
			.optional(),
	}),
	'addons.update': z.strictObject({
		addon_id: identifier.describe('ID of the addon to update'),
		billing_type: z.string().describe('Billing type for the addon').optional(),
		max_quantity: z
			.number()
			.int()
			.describe('Maximum quantity that can be purchased')
			.optional(),
		max_quantity_type: z
			.string()
			.describe('Type of max quantity restriction')
			.optional(),
		single_amount: z.number().describe('Single payment amount').optional(),
		first_amount: z
			.number()
			.describe('First payment amount for subscriptions')
			.optional(),
		other_amounts: z
			.number()
			.describe('Recurring payment amount for subscriptions')
			.optional(),
		currency: z
			.string()
			.max(3)
			.describe('Currency code (e.g., EUR, USD)')
			.optional(),
		is_active: z
			.enum(['Y', 'N'])
			.describe('Y=addon is active, N=addon is inactive')
			.optional(),
		position: z
			.number()
			.int()
			.describe('Display position of the addon')
			.optional(),
		default_quantity: z
			.number()
			.int()
			.describe('Default quantity pre-selected')
			.optional(),
		is_quantity_change_allowed: z
			.enum(['Y', 'N'])
			.describe('Y=buyer can change quantity, N=fixed quantity')
			.optional(),
		is_quantity_editable: z
			.enum(['Y', 'N'])
			.describe('Y=quantity input is editable, N=not editable')
			.optional(),
		is_discount_enabled: z
			.enum(['Y', 'N'])
			.describe('Y=discounts apply to addon, N=no discounts')
			.optional(),
		has_quantity_discount: z
			.enum(['Y', 'N'])
			.describe('Y=quantity discounts enabled, N=no quantity discounts')
			.optional(),
		discount_unit_prices: z
			.array(
				z.strictObject({
					from_quantity: z.number().int().optional(),
					unit_price_1st: z.number().optional(),
					unit_price_oth: z.number().optional(),
				}),
			)
			.describe('Quantity-based discount pricing tiers')
			.optional(),
	}),
	'affiliates.setCommission': z.strictObject({
		affiliate_id: identifier.describe('The ID or the name of the affiliate'),
		product_ids: identifier.describe(
			'Comma-separated list of your product IDs for which the commission should be changed, or "all" for all products with an existing affiliation. IDs of products you do not own are ignored;',
		),
		data: z
			.strictObject({
				commission_rate: z
					.number()
					.describe('Percentage of the affiliate commission (0 to 100)')
					.optional(),
				commission_fix: z
					.number()
					.describe('Fixed commission amount (in commission_currency)')
					.optional(),
				commission_currency: z
					.string()
					.describe('Currency of the fixed commission amount')
					.optional(),
				is_on_first_pmnt_only: z
					.boolean()
					.describe(
						'Whether the fixed commission is paid on the first payment only',
					)
					.optional(),
				approval_status: z
					.enum(['new', 'approved', 'rejected', 'pending'])
					.describe('Approval status of the affiliation')
					.optional(),
				can_overpay: z
					.enum(['N', 'N_per_unit', 'Y', 'Y_per_unit'])
					.describe(
						'Whether the affiliate may earn more than the product price. Only accepted if overpaying affiliates is enabled for your account.',
					)
					.optional(),
			})
			.describe(
				'The values to set. At least one is required unless the call creates a missing affiliation.',
			)
			.optional(),
	}),
	'buyers.update': z.strictObject({
		buyer_id: identifier.describe(
			'The buyer ID, as returned by e.g. getPurchase',
		),
		email: z.string().describe("Buyer's email address").optional(),
		first_name: z.string().describe("Buyer's first name").optional(),
		last_name: z.string().describe("Buyer's last name").optional(),
		salutation: z
			.enum(['', 'M', 'F'])
			.describe("Buyer's salutation (empty, M or F)")
			.optional(),
		title: z.string().describe("Buyer's title").optional(),
		company: z.string().describe("Buyer's company name").optional(),
		street_name: z.string().describe('Street name').optional(),
		street_number: z.string().describe('Street number').optional(),
		phone_number: z
			.string()
			.describe('Phone number (can be overwritten with an empty string)')
			.optional(),
		city: z.string().describe('City').optional(),
		zipcode: z.string().describe('ZIP/Postal code').optional(),
		state: z.string().describe('State/Province').optional(),
		country: z
			.string()
			.describe('Two-digit ISO country code (e.g., DE or AT)')
			.optional(),
	}),
	'deliveries.update': z.strictObject({
		delivery_id: identifier.describe('The ID of the delivery to update'),
		notify_via_email: z
			.boolean()
			.describe(
				'Whether to notify the buyer via email about the delivery update',
			)
			.optional(),
		data: z
			.strictObject({
				type: z
					.enum([
						'request',
						'in_progress',
						'delivery',
						'partial_delivery',
						'return',
						'cancel',
					])
					.describe('The type of delivery status')
					.optional(),
				is_shipped: z
					.boolean()
					.describe(
						"Y = The product has been shipped (type is set to 'delivery'), N = The delivery was cancelled (type is set to 'cancel')",
					)
					.optional(),
				quantity_delivered: z
					.number()
					.int()
					.describe('Sets the delivery quantity to the given value')
					.optional(),
				add_quantity_delivered: z
					.number()
					.int()
					.describe('Adds the given value to the delivery quantity')
					.optional(),
				is_shipped_by_reseller_from: z
					.string()
					.describe(
						'If you are a fulfillment center, set this parameter to your code if is_shippment_by_reseller_id is set for a delivery',
					)
					.optional(),
			})
			.optional(),
		tracking: z
			.array(
				z.strictObject({
					parcel_service: z
						.string()
						.max(31)
						.describe(
							'The carrier identifier. Free text (lowercased; max 31 ascii characters). For known carriers (see https://www.digistore24.com/support/parcel_services) the tracking URL is derived automatically.',
						)
						.optional(),
					parcel_service_name: z
						.string()
						.max(63)
						.describe(
							'Optional display name of the carrier, shown in the buyer notification email (e.g. "FedEx Ground"). Defaults to a label derived from parcel_service.',
						)
						.optional(),
					tracking_id: identifier
						.describe('The tracking ID for the shipment')
						.optional(),
					tracking_url: z
						.string()
						.describe(
							'Tracking link for this shipment. Required to show buyers a tracking link when parcel_service is not a known carrier; overrides the derived URL for known carriers.',
						)
						.optional(),
					expect_delivery_at: z
						.string()
						.describe('Expected delivery date')
						.optional(),
					quantity: z
						.number()
						.int()
						.describe(
							'Quantity of items in this tracking entry (default is all items)',
						)
						.optional(),
					operation: z
						.enum(['create_or_update', 'delete'])
						.describe('Operation to perform on the tracking information')
						.optional(),
				}),
			)
			.describe('List of tracking information')
			.optional(),
	}),
	'jointVentures.update': z.strictObject({
		joint_venture_id: identifier.describe('ID of the joint venture to update'),
		commission: z
			.number()
			.describe('Commission rate in percent or fixed amount')
			.optional(),
		commission_type: z
			.enum(['rate', 'amount'])
			.describe('rate=percentage commission, amount=fixed commission')
			.optional(),
		is_vendor: z
			.enum(['Y', 'N'])
			.describe('Y=partner is a vendor, N=partner is not a vendor')
			.optional(),
		can_see_order_details: z
			.enum(['Y', 'N'])
			.describe('Y=partner can see order details, N=cannot see details')
			.optional(),
		role: z
			.string()
			.describe('Role of the partner in the joint venture')
			.optional(),
		approval_status: z
			.string()
			.describe('Approval status of the joint venture')
			.optional(),
		approved_at: z.string().describe('Date and time of approval').optional(),
		approved_by: z
			.number()
			.int()
			.describe('User ID who approved the joint venture')
			.optional(),
		approval_note: z.string().describe('Note about the approval').optional(),
		approval_reject_reason: z
			.string()
			.describe('Reason for rejection if applicable')
			.optional(),
		invoice_vat_rate: z.number().describe('VAT rate for invoices').optional(),
		is_invoice_created: z
			.enum(['Y', 'N'])
			.describe('Y=invoice is created, N=no invoice created')
			.optional(),
		invoice_settings_key: z
			.string()
			.describe('Settings key for invoice generation')
			.optional(),
		invoice_description: z
			.string()
			.describe('Description for invoice')
			.optional(),
		invoice_hint: z.string().describe('Hint text for invoice').optional(),
		is_for_1st_payment_only: z
			.enum(['Y', 'N'])
			.describe('Y=commission for first payment only, N=all payments')
			.optional(),
		is_for_new_orders_only: z
			.enum(['Y', 'N'])
			.describe(
				'Y=commission only for orders created after the joint venture, N=all orders',
			)
			.optional(),
	}),
	'orderForms.update': z.strictObject({
		orderform_id: identifier.describe('The ID of the order form to update'),
		name: z.string().describe('Name of the order form').optional(),
		product_id: identifier
			.describe('ID of the product associated with this order form')
			.optional(),
		paymentplan_id: identifier
			.describe('ID of the payment plan to use')
			.optional(),
		is_active: z
			.boolean()
			.describe('Whether the order form is active')
			.optional(),
		is_default: z
			.boolean()
			.describe('Whether this is the default order form for the product')
			.optional(),
		theme: z.string().describe('Theme of the order form').optional(),
		language: z
			.string()
			.describe('Language code for the order form')
			.optional(),
		custom_css: z.string().describe('Custom CSS for the order form').optional(),
		custom_js: z
			.string()
			.describe('Custom JavaScript for the order form')
			.optional(),
		custom_html: z
			.string()
			.describe('Custom HTML for the order form')
			.optional(),
		custom_fields: z
			.array(z.record(z.string(), open))
			.describe('Custom fields configuration')
			.optional(),
		upsell_settings: z
			.record(z.string(), open)
			.describe('Settings for upsells')
			.optional(),
	}),
	'paymentPlans.update': z.strictObject({
		paymentplan_id: identifier.describe('ID of the payment plan to update'),
		first_amount: z.number().describe('Amount of first payment').optional(),
		first_billing_interval: z
			.string()
			.describe(
				'Interval between purchase and second payment (e.g., 1_month, 14_day)',
			)
			.optional(),
		currency: z
			.string()
			.min(3)
			.max(3)
			.describe('Three-character currency code (e.g., EUR, USD)')
			.optional(),
		other_amounts: z
			.number()
			.describe('Amount for follow-up payments')
			.optional(),
		other_billing_intervals: z
			.string()
			.describe('Interval for follow-up payments (e.g., 1_month, 1_week)')
			.optional(),
		number_of_installments: z
			.number()
			.int()
			.min(0)
			.describe(
				'Number of installments (0=subscription, 1=single payment, >=2=installment)',
			)
			.optional(),
		test_interval: z
			.string()
			.describe('Test/trial period interval (e.g., 7_day, 14_day)')
			.optional(),
		start_payplan_at: z
			.string()
			.describe('Fixed start date for the payment plan')
			.optional(),
		is_active: z
			.enum(['Y', 'N'])
			.describe('Y=payment plan is active, N=inactive')
			.optional(),
		position: z
			.number()
			.int()
			.describe('Display position of the payment plan')
			.optional(),
		cancel_policy: z
			.enum([
				'6m_0',
				'6m_6m',
				'6m_12m',
				'12m_0',
				'12m_3m',
				'12m_6m',
				'12m_12m',
				'24m_0',
				'24m_6m',
				'24m_12m',
			])
			.describe('Minimum term policy')
			.optional(),
		is_for_sale: z
			.string()
			.describe('Sale type (all, new, upgrade, or comma-separated list)')
			.optional(),
		is_switching_allowed: z
			.enum(['Y', 'N'])
			.describe('Y=buyers can switch to this plan, N=no switching')
			.optional(),
		can_buyer_terminate_installments: z
			.enum(['Y', 'N', 'N_subscription'])
			.describe(
				'Y=buyer can terminate, N=cannot terminate, N_subscription=cannot terminate subscription',
			)
			.optional(),
		is_discount_enabled: z
			.enum(['Y', 'N'])
			.describe('Y=quantity discounts enabled, N=no quantity discounts')
			.optional(),
		discount_unit_prices: z
			.array(
				z.strictObject({
					from_quantity: z
						.number()
						.int()
						.describe('Minimum quantity for this tier')
						.optional(),
					unit_price_1st: z
						.number()
						.describe('Unit price for first payment')
						.optional(),
					unit_price_oth: z
						.number()
						.describe('Unit price for recurring payments')
						.optional(),
				}),
			)
			.describe('Quantity-based discount pricing tiers')
			.optional(),
	}),
	'products.update': z.strictObject({
		product_id: identifier.describe('ID of the product to update'),
		name_intern: z
			.string()
			.max(63)
			.describe('Internal product name')
			.optional(),
		name_de: z.string().max(63).describe('German product name').optional(),
		name_en: z.string().max(63).describe('English product name').optional(),
		name_es: z.string().max(63).describe('Spanish product name').optional(),
		description_de: z
			.string()
			.describe('German product description (filtered HTML)')
			.optional(),
		description_en: z
			.string()
			.describe('English product description (filtered HTML)')
			.optional(),
		description_es: z
			.string()
			.describe('Spanish product description (filtered HTML)')
			.optional(),
		description_thankyou_page_de: z
			.string()
			.describe('German thank you page description (filtered HTML)')
			.optional(),
		description_thankyou_page_en: z
			.string()
			.describe('English thank you page description (filtered HTML)')
			.optional(),
		description_thankyou_page_es: z
			.string()
			.describe('Spanish thank you page description (filtered HTML)')
			.optional(),
		access_instructions_de: z
			.string()
			.describe(
				'German access (usage) instructions shown to the buyer after purchase (filtered HTML)',
			)
			.optional(),
		access_instructions_en: z
			.string()
			.describe(
				'English access (usage) instructions shown to the buyer after purchase (filtered HTML)',
			)
			.optional(),
		access_instructions_es: z
			.string()
			.describe(
				'Spanish access (usage) instructions shown to the buyer after purchase (filtered HTML)',
			)
			.optional(),
		optin_text_de: z
			.string()
			.describe('German opt-in checkbox text')
			.optional(),
		optin_text_en: z
			.string()
			.describe('English opt-in checkbox text')
			.optional(),
		optin_text_es: z
			.string()
			.describe('Spanish opt-in checkbox text')
			.optional(),
		currency: z
			.string()
			.describe('Currency code or comma-separated list (e.g., EUR, USD,EUR)')
			.optional(),
		salespage_url: z.string().max(255).describe('Sales page URL').optional(),
		upsell_salespage_url: z
			.string()
			.max(255)
			.describe('Upsell sales page URL')
			.optional(),
		thankyou_url: z.string().max(255).describe('Thank you page URL').optional(),
		upsell_thankyou_page_url: z
			.string()
			.max(255)
			.describe('Upsell thank you page URL')
			.optional(),
		upsell_freeflow_thankyou_url: z
			.string()
			.max(255)
			.describe('Free upsell flow thank you page URL')
			.optional(),
		image_id: identifier.describe('ID of product image').optional(),
		file_vault_id: identifier
			.nullable()
			.describe(
				"ID of the file vault buyers download from; must belong to the product's owner. Empty unlinks it.",
			)
			.optional(),
		image_url: z.string().max(255).describe('Product image URL').optional(),
		product_type_id: identifier
			.describe('Product type ID (see getGlobalSettings product_types)')
			.optional(),
		product_group_id: identifier.describe('Product group/folder ID').optional(),
		orderform_id: identifier.describe('Order form ID to use').optional(),
		social_proof_id: identifier.describe('Social proof bubble ID').optional(),
		approval_status: z
			.enum(['new', 'pending'])
			.describe('Product approval status')
			.optional(),
		language: z
			.string()
			.describe('Language code or comma-separated list (e.g., de, en,de)')
			.optional(),
		country: z.string().describe('Country code').optional(),
		buyer_type: z
			.enum(['consumer', 'business'])
			.describe('consumer=prices include VAT, business=prices exclude VAT')
			.optional(),
		note: z.string().describe('Internal note').optional(),
		tag: z
			.string()
			.max(127)
			.describe(
				'Comma-separated tags for internal filtering. Each entry is trimmed; the characters & # " \' ; \\ plus tabs and line breaks are stripped, empty entries and duplicates removed.',
			)
			.optional(),
		stop_sales_at: z
			.string()
			.describe('Date and time to stop sales')
			.optional(),
		support_note_html: z
			.string()
			.describe('Support note HTML (network access only)')
			.optional(),
		use_community: z
			.enum(['Y', 'N'])
			.describe('Y=use community, N=no community')
			.optional(),
		community_share: z
			.number()
			.describe('Community share rate in percent')
			.optional(),
		affiliate_commission: z
			.number()
			.describe('Affiliate commission rate in percent')
			.optional(),
		affiliate_commission_fix: z
			.number()
			.describe('Fixed affiliate commission amount')
			.optional(),
		affiliate_commission_cur: z
			.string()
			.max(3)
			.describe('Currency for fixed affiliate commission')
			.optional(),
		is_affiliation_auto_accepted: z
			.enum(['Y', 'N'])
			.describe('Y=auto-accept affiliates, N=manual approval')
			.optional(),
		is_address_input_mandatory: z
			.enum(['Y', 'N'])
			.describe(
				'Y=buyer must always enter address, N=only when required for delivery',
			)
			.optional(),
		has_addr_salutation: z
			.enum(['Y', 'N'])
			.describe('Y=show salutation field, N=hide salutation')
			.optional(),
		is_vat_shown: z
			.enum(['Y', 'N'])
			.describe('Y=show VAT on order form, N=hide VAT')
			.optional(),
		add_order_data_to_thankyou_page_url: z
			.enum(['Y', 'N'])
			.describe('Y=add order data to thankyou URL, N=no order data added')
			.optional(),
		add_order_data_to_upsell_sales_page_url: z
			.enum(['N', 'Y', 'Y_previous_upsell'])
			.describe(
				'N=no order data, Y=add order data to upsell sales page URL, Y_previous_upsell=also add the order data of the previous upsell purchase. An empty value is rejected.',
			)
			.optional(),
		add_order_data_to_upsell_thankyou_page_url: z
			.string()
			.describe('Policy for adding order data to upsell thank you page URL')
			.optional(),
		redirect_to_custom_upsell_thankyou_page: z
			.string()
			.describe('Policy for redirecting to custom upsell thank you page')
			.optional(),
		encrypt_order_data_of_thankyou_page_url: z
			.string()
			.describe('Encryption option for thank you page order data')
			.optional(),
		encrypt_order_data_of_upsell_thankyou_page_url: z
			.string()
			.describe('Encryption option for upsell thank you page order data')
			.optional(),
		is_addon_thankyou_url_enabled: z
			.enum(['Y', 'N'])
			.describe('Y=enable addon thank you URL, N=disabled')
			.optional(),
		is_free_upsell_started: z
			.enum(['Y', 'N'])
			.describe('Y=free upsell started, N=not started')
			.optional(),
		is_free_upsell_enabled: z
			.enum(['Y', 'N'])
			.describe('Y=free upsell enabled, N=disabled')
			.optional(),
		is_free_upsell_stopped: z
			.enum(['Y', 'N'])
			.describe('Y=free upsell stopped, N=not stopped')
			.optional(),
		is_upsell_double_purchase_prevented: z
			.enum(['Y', 'N'])
			.describe('Y=prevent double upsell purchase, N=allow')
			.optional(),
		is_optin_checkbox_shown: z
			.enum(['Y', 'N'])
			.describe('Y=show opt-in checkbox, N=hide')
			.optional(),
		max_quantity: z
			.number()
			.int()
			.describe('Maximum quantity that can be purchased')
			.optional(),
		default_quantity: z
			.number()
			.int()
			.describe('Default quantity pre-selected on order form')
			.optional(),
		is_phone_no_input_shown: z
			.enum(['Y', 'N'])
			.describe('Y=show phone number input, N=hide')
			.optional(),
		is_phone_no_mandatory: z
			.enum(['Y', 'N'])
			.describe('Y=phone number required, N=optional')
			.optional(),
		is_title_input_shown: z
			.enum(['Y', 'N'])
			.describe('Y=show title input, N=hide')
			.optional(),
		is_name_shown_on_bank_statement: z
			.enum(['Y', 'N'])
			.describe('Y=show product name on bank statement, N=hide')
			.optional(),
		is_search_engine_allowed: z
			.enum(['Y', 'N'])
			.describe('Y=allow search engines, N=block')
			.optional(),
		do_ask_for_company_by_default: z
			.enum(['Y', 'N'])
			.describe('Y=ask for company by default, N=hide company field')
			.optional(),
		is_voucher_input_hidden: z
			.enum(['Y', 'N'])
			.describe('Y=hide voucher input, N=show voucher input')
			.optional(),
		pay_methods: z
			.string()
			.describe(
				'Comma-separated list of payment methods (e.g., paypal,creditcard)',
			)
			.optional(),
		notify_payment_emails: z
			.string()
			.describe('Comma-separated email addresses for payment notifications')
			.optional(),
		notify_refund_emails: z
			.string()
			.describe('Comma-separated email addresses for refund notifications')
			.optional(),
		notify_chargeback_emails: z
			.string()
			.describe('Comma-separated email addresses for chargeback notifications')
			.optional(),
		notify_missed_payment_emails: z
			.string()
			.describe(
				'Comma-separated email addresses for missed payment notifications',
			)
			.optional(),
		notify_rebilling_start_stop_emails: z
			.string()
			.describe(
				'Comma-separated email addresses for rebilling start/stop notifications',
			)
			.optional(),
		notify_rebilling_payment_emails: z
			.string()
			.describe(
				'Comma-separated email addresses for rebilling payment notifications',
			)
			.optional(),
		notify_affiliate_emails: z
			.string()
			.describe('Comma-separated email addresses for affiliate notifications')
			.optional(),
		notify_addons_for: z
			.string()
			.describe('Notification policy for addons')
			.optional(),
		service_interval: z.string().describe('Service interval type').optional(),
		service_date: z.string().describe('Service date').optional(),
		is_active: z
			.enum(['Y', 'N'])
			.describe('Y=product is active, N=product is inactive')
			.optional(),
	}),
	'productGroups.update': z.strictObject({
		product_group_id: identifier.describe(
			'The ID of the product group to update',
		),
		name: z
			.string()
			.max(31)
			.describe('Product group name. Maximum 31 characters.')
			.optional(),
		position: z.number().int().describe('The display order.').optional(),
		is_shown_as_tab: z
			.boolean()
			.describe('If true, the group is displayed as a tab in the product list.')
			.optional(),
	}),
	'purchases.update': z.strictObject({
		purchase_id: identifier.describe('The ID of the purchase to update'),
		tracking_param: z.string().describe("The vendor's tracking key").optional(),
		custom: z.string().describe('The custom field').optional(),
		unlock_invoices: z
			.boolean()
			.describe(
				'If true, access to order details and invoices will be granted to the buyer. Invoice and order details links will then work again. By default, access expires after 3 years.',
			)
			.optional(),
		next_payment_at: z
			.string()
			.describe(
				"Extend the rebilling payment interval. Use this to grant the buyer a payment pause. It's not possible to shorten the payment intervals.",
			)
			.optional(),
	}),
	'serviceProofs.answer': z.strictObject({
		service_proof_id: identifier.describe(
			'The ID of the service proof request to update',
		),
		data: z.strictObject({
			request_status: z
				.enum(['proof_provided', 'exec_refund'])
				.describe(
					'Status of the request - either providing proof or executing the refund',
				),
			message: z
				.string()
				.describe(
					'Additional message or explanation about the proof or refund decision',
				)
				.optional(),
		}),
		files: z
			.array(
				z.strictObject({
					url: z.string().describe('Download URL for file contents'),
					filename: z
						.string()
						.describe('Optional filename for the file')
						.optional(),
				}),
			)
			.describe('Array of files that serve as proof of service delivery')
			.optional(),
	}),
	'shipping.update': z.strictObject({
		policy_id: identifier.describe(
			'The ID of the shipping cost policy to update',
		),
		name: z
			.string()
			.max(63)
			.describe('Name of the shipping cost policy')
			.optional(),
		position: z
			.number()
			.int()
			.describe('Display position of the policy')
			.optional(),
		is_active: z.boolean().describe('Whether the policy is active').optional(),
		for_product_ids: identifier
			.describe(
				'Comma-separated list of product IDs this policy applies to. Default is "all"',
			)
			.optional(),
		for_countries: z
			.string()
			.describe(
				'Comma-separated list of two-character ISO country codes this policy applies to (e.g., US,CA,UK). Default is "all"',
			)
			.optional(),
		for_currencies: z
			.string()
			.describe(
				'Comma-separated list of three-character currency codes this policy applies to (e.g., USD,EUR). Default is "all"',
			)
			.optional(),
		fee_type: z
			.enum(['total_fee', 'fee_per_unit'])
			.describe('Type of fee calculation')
			.optional(),
		billing_cycle: z
			.enum(['once', 'monthly'])
			.describe('When the shipping fee is charged')
			.optional(),
		currency: z
			.string()
			.describe('Currency of the shipping fees (e.g., USD, EUR)')
			.optional(),
		scale_level_count: z
			.number()
			.int()
			.min(1)
			.max(5)
			.describe('Number of discount levels (1-5)')
			.optional(),
		scale_1_amount: z
			.number()
			.describe('Shipping cost amount for the first level')
			.optional(),
		scale_2_from: z
			.number()
			.int()
			.describe('Number of items for second discount level')
			.optional(),
		scale_2_amount: z
			.number()
			.describe('Shipping cost amount for scale_2_from or more items')
			.optional(),
		scale_3_from: z
			.number()
			.int()
			.describe('Number of items for third discount level')
			.optional(),
		scale_3_amount: z
			.number()
			.describe('Shipping cost amount for scale_3_from or more items')
			.optional(),
		scale_4_from: z
			.number()
			.int()
			.describe('Number of items for fourth discount level')
			.optional(),
		scale_4_amount: z
			.number()
			.describe('Shipping cost amount for scale_4_from or more items')
			.optional(),
		scale_5_from: z
			.number()
			.int()
			.describe('Number of items for fifth discount level')
			.optional(),
		scale_5_amount: z
			.number()
			.describe('Shipping cost amount for scale_5_from or more items')
			.optional(),
		label_en: z
			.string()
			.max(63)
			.describe('Label on the order form, language en')
			.optional(),
		label_de: z
			.string()
			.max(63)
			.describe('Label on the order form, language de')
			.optional(),
		label_es: z
			.string()
			.max(63)
			.describe('Label on the order form, language es')
			.optional(),
	}),
	'conversionTools.updateSocialProof': z.strictObject({
		social_proof_id: identifier.describe(
			'ID of the social proof widget to update',
		),
		name: z.string().describe('Name of the social proof widget').optional(),
		product_ids: identifier
			.describe('Comma-separated list of product IDs to show purchases for')
			.optional(),
		is_active: z
			.enum(['Y', 'N'])
			.describe('Y=widget is active, N=widget is inactive')
			.optional(),
		authkey: z
			.string()
			.describe('Authentication key for the widget')
			.optional(),
		css_border_color: z
			.string()
			.describe('CSS color for the border')
			.optional(),
		css_header_color: z
			.string()
			.describe('CSS color for the header text')
			.optional(),
		css_header_bg_color: z
			.string()
			.describe('CSS background color for the header')
			.optional(),
		css_bg_color: z
			.string()
			.describe('CSS background color for the widget')
			.optional(),
		css_name_color: z.string().describe('CSS color for buyer names').optional(),
		css_country_color: z
			.string()
			.describe('CSS color for country names')
			.optional(),
		css_box_shadow_color: z
			.string()
			.describe('CSS color for box shadow')
			.optional(),
		is_country_name_shown: z
			.enum(['Y', 'N'])
			.describe('Y=show country name, N=hide country name')
			.optional(),
		is_custom_css_used: z
			.enum(['Y', 'N'])
			.describe('Y=use custom CSS, N=use default styling')
			.optional(),
		custom_css: z.string().describe('Custom CSS for the widget').optional(),
		width: z.number().int().describe('Widget width in pixels').optional(),
		height: z.number().int().describe('Widget height in pixels').optional(),
		columns: z
			.number()
			.int()
			.describe('Number of columns for display')
			.optional(),
		api_url_type: z.string().describe('Type of API URL to use').optional(),
		time_show: z
			.number()
			.int()
			.describe('Time in ms to show each notification')
			.optional(),
		time_hide: z
			.number()
			.int()
			.describe('Time in ms to hide between notifications')
			.optional(),
		time_wait_1st: z
			.number()
			.int()
			.describe('Time in ms to wait before first notification')
			.optional(),
		max_show_count: z
			.number()
			.int()
			.describe('Maximum number of notifications to show')
			.optional(),
		style: z.string().describe('Widget style preset').optional(),
		buyername_format: z
			.string()
			.describe('Format for displaying buyer names')
			.optional(),
		headline_de: z.string().describe('German headline text').optional(),
		headline_en: z.string().describe('English headline text').optional(),
		footline_de: z.string().describe('German footline text').optional(),
		footline_en: z.string().describe('English footline text').optional(),
	}),
	'upsells.replace': z.strictObject({
		product_id: identifier.describe('The numerical ID of the product'),
		positions: z
			.record(z.string(), identifier)
			.describe('Product ID per position, as upsells.get returns them'),
	}),
	'upsells.updateButton': z.strictObject({
		upsell_buy_button_id: identifier.describe(
			'ID of the upsell buy button widget to update',
		),
		name: z
			.string()
			.describe('Name of the upsell buy button widget')
			.optional(),
		is_active: z
			.enum(['Y', 'N'])
			.describe('Y=widget is active, N=widget is inactive')
			.optional(),
		base_template: z
			.enum(['light', 'dark'])
			.describe('Base template style for the widget')
			.optional(),
		custom_css: z
			.string()
			.describe('Custom CSS for styling the widget')
			.optional(),
		not_buy_button_label: z
			.string()
			.describe(
				'Label for the "no thanks" button (supports language suffixes like _de, _en)',
			)
			.optional(),
		preview_product_id: identifier
			.describe('Product ID to use for preview')
			.optional(),
	}),
	'vouchers.update': z.strictObject({
		code: z.string().describe('The voucher code or voucher ID to update'),
		product_ids: identifier
			.describe(
				'"all" or a comma-separated list of product IDs for which this voucher code is valid',
			)
			.optional(),
		valid_from: z
			.string()
			.describe(
				'Time from when the code is valid (e.g. 2017-12-31 12:00:00). Leave empty to remove a start time.',
			)
			.optional(),
		expires_at: z
			.string()
			.describe(
				'Time when the code becomes invalid. Leave empty to remove an end time.',
			)
			.optional(),
		first_rate: z
			.number()
			.describe(
				'The discount in percent on the first payment (for subscription and installment payments) or on the purchase amount for a single payment',
			)
			.optional(),
		other_rates: z
			.number()
			.describe(
				'The discount in percent on the follow-up payments (for subscription and installment payments)',
			)
			.optional(),
		first_amount: z
			.number()
			.describe(
				'The discount as a fixed amount on the first payment/single payment',
			)
			.optional(),
		other_amounts: z
			.number()
			.describe('The discount as a fixed amount on the follow-up payments')
			.optional(),
		currency: z
			.string()
			.describe('Currency of the discount amounts')
			.optional(),
		is_count_limited: z
			.boolean()
			.describe(
				'For FALSE (default), the code can be used without limit. For TRUE, usage is limited.',
			)
			.optional(),
		count_left: z
			.number()
			.int()
			.describe(
				'If is_count_limited is TRUE, the number of times it can still be used. Default is 1.',
			)
			.optional(),
		upgrade_policy: z
			.enum(['valid', 'other_only', 'not_valid'])
			.describe('Determines how the code is used for upgrades')
			.optional(),
	}),
	'products.setLegalDetails': z.strictObject({
		productId: segment.describe(
			'ID of the product to update legal requirements for',
		),
		deliverable_type: z
			.number()
			.int()
			.describe(
				'Deliverable type ID. Use the `/deliverable-types` endpoint to retrieve available deliverable types.',
			)
			.optional(),
		manufacturer_street: z
			.string()
			.nullable()
			.describe(
				'Manufacturer street address (required for deliverable types 65 and 66)',
			)
			.optional(),
		manufacturer_house_number: z
			.string()
			.nullable()
			.describe(
				'Manufacturer house number (required for deliverable types 65 and 66)',
			)
			.optional(),
		manufacturer_additional_address: z
			.string()
			.nullable()
			.describe('Additional address information')
			.optional(),
		manufacturer_zip_code: z
			.string()
			.nullable()
			.describe(
				'Manufacturer zip code (required for deliverable types 65 and 66)',
			)
			.optional(),
		manufacturer_city: z
			.string()
			.nullable()
			.describe('Manufacturer city (required for deliverable types 65 and 66)')
			.optional(),
		manufacturer_email: z
			.string()
			.nullable()
			.describe(
				'Manufacturer email address (required for deliverable types 65 and 66)',
			)
			.optional(),
		safety_information: z
			.string()
			.nullable()
			.describe('Safety information (required for deliverable type 66)')
			.optional(),
	}),
	'products.listDeliverableTypes': z.strictObject({}),
	'affiliates.validate': z.strictObject({
		affiliate_name: z.string().describe('The Digistore24 ID of the affiliate'),
		product_ids: identifier.describe(
			'One or more product IDs, separated by commas (e.g., 11,22,33,44). All product IDs must belong to the same vendor.',
		),
	}),
	'vouchers.validate': z.strictObject({
		code: z.string().describe('The voucher code or voucher ID to validate'),
	}),
	'etickets.redeem': z.strictObject({
		eticket_id: identifier.describe(
			'The e-ticket serial number or ID to validate',
		),
		template_id: identifier.describe(
			'The template ID or comma-separated list of template IDs',
		),
		location_id: identifier.describe(
			'The location ID or comma-separated list of location IDs',
		),
		date: z
			.string()
			.describe(
				'The date or comma-separated list of dates to validate against (default is current date)',
			)
			.optional(),
		seperator: z
			.string()
			.describe('The separator character used in the response message')
			.optional(),
	}),
	'licenses.validate': z.strictObject({
		purchase_id: identifier.describe(
			'The purchase ID to validate the license key against',
		),
		license_key: z.string().describe('The license key to validate'),
	}),
	'account.getOnboardingStatus': z.strictObject({
		data: z
			.strictObject({
				vendor_id: identifier
					.describe(
						"Vendor user ID. Defaults to 'current' (authenticated user).",
					)
					.optional(),
				siteowner_id: identifier
					.describe(
						"Siteowner ID for seller contract check. Defaults to 'current'.",
					)
					.optional(),
			})
			.describe('Account status query parameters')
			.optional(),
	}),
} as const;

export const digistore24EndpointOutputSchemas = {
	'purchases.addBalance': z
		.union([
			z.looseObject({
				old_balance: numeric.nullish(),
				new_balance: numeric.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'products.copy': z
		.union([z.looseObject({ product_id: value.nullish() }), z.array(open)])
		.nullable(),
	'purchases.logAccess': Done,
	'purchases.bill': z
		.union([
			z.looseObject({
				created_purchase_id: value.nullish(),
				payment_status: text.nullish(),
				payment_status_msg: text.nullish(),
				billing_status: text.nullish(),
				billing_status_msg: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'addons.create': z
		.union([z.looseObject({ addon_id: value.nullish() }), z.array(open)])
		.nullable(),
	'purchases.changeAddons': z
		.union([
			z.looseObject({
				created_purchase_id: value.nullish(),
				payment_status: text.nullish(),
				payment_status_msg: text.nullish(),
				billing_status: text.nullish(),
				billing_status_msg: text.nullish(),
				pay_url: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'buyUrls.create': z
		.union([
			z.looseObject({
				id: value.nullish(),
				url: text.nullish(),
				valid_until: text.nullish(),
				upgrade_status: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'images.create': z
		.union([
			z.looseObject({ image_id: value.nullish(), image_url: text.nullish() }),
			z.array(open),
		])
		.nullable(),
	'jointVentures.create': z
		.union([
			z.looseObject({ joint_venture_id: value.nullish() }),
			z.array(open),
		])
		.nullable(),
	'etickets.create': z
		.union([
			z.looseObject({
				etickets: z
					.array(
						z.looseObject({
							id: value.nullish(),
							url: text.nullish(),
							email: text.nullish(),
						}),
					)
					.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'account.requestFeature': z
		.union([
			z.looseObject({ feature_request_id: value.nullish() }),
			z.array(open),
		])
		.nullable(),
	'paymentPlans.create': z
		.union([
			z.looseObject({
				paymentplan_id: value.nullish(),
				rendered_texts: z
					.union([
						z.looseObject({
							headline: text.nullish(),
							description: text.nullish(),
							footnote: text.nullish(),
						}),
						none,
					])
					.nullish(),
				plan: z.union([z.record(z.string(), open), z.array(open)]).nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'products.create': z
		.union([z.looseObject({ product_id: value.nullish() }), z.array(open)])
		.nullable(),
	'productGroups.create': z
		.union([
			z.looseObject({ product_group_id: value.nullish() }),
			z.array(open),
		])
		.nullable(),
	'shipping.create': z
		.union([z.looseObject({ policy_id: value.nullish() }), z.array(open)])
		.nullable(),
	'conversionTools.createSocialProof': z
		.union([z.looseObject({ social_proof_id: value.nullish() }), z.array(open)])
		.nullable(),
	'upgrades.create': z
		.union([z.looseObject({ upgrade_id: value.nullish() }), z.array(open)])
		.nullable(),
	'upsells.createButton': z
		.union([
			z.looseObject({ upsell_buy_button_id: value.nullish() }),
			z.array(open),
		])
		.nullable(),
	'purchases.upgrade': z
		.union([
			z.looseObject({
				new_purchase: z
					.union([
						z.looseObject({
							id: value.nullish(),
							billing_status: text.nullish(),
							paid_amount: numeric.nullish(),
							next_payment_at: text.nullish(),
							next_amount: numeric.nullish(),
							currency: text.nullish(),
						}),
						none,
					])
					.nullish(),
				upgrade_info: z
					.union([
						z.looseObject({
							upgrade_type: text.nullish(),
							upgrade_amount_left: numeric.nullish(),
							upgrade_amount_total: numeric.nullish(),
							upgraded_purchase_id: value.nullish(),
						}),
						none,
					])
					.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'vouchers.create': z
		.union([
			z.looseObject({
				discount_code_id: value.nullish(),
				code: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'marketplace.create': z
		.union([
			z.looseObject({
				id: value.nullish(),
				main_product_id: value.nullish(),
				merchant_id: value.nullish(),
				all_product_ids: z.array(value).nullish(),
				approval_status: text.nullish(),
				approval_status_msg: text.nullish(),
				obstacles: z
					.array(
						z.looseObject({ code: text.nullish(), message: text.nullish() }),
					)
					.nullish(),
				price: numeric.nullish(),
				currency: text.nullish(),
				price_msg: text.nullish(),
				is_price_msg_overriden: text.nullish(),
				headline: text.nullish(),
				description: text.nullish(),
				language: text.nullish(),
				image_id: value.nullish(),
				support_url: text.nullish(),
				created_at: text.nullish(),
				product_created_at: text.nullish(),
				product_category_id: value.nullish(),
				product_category: text.nullish(),
				first_other_product_category_id: value.nullish(),
				first_other_product_category: text.nullish(),
				second_other_product_category_id: value.nullish(),
				second_other_product_category: text.nullish(),
				affiliate_share: numeric.nullish(),
				stats_is_valid: text.nullish(),
				stats_updated_at: text.nullish(),
				stats_seller_rank: numeric.nullish(),
				stats_seller_rank_category: numeric.nullish(),
				stats_stars: numeric.nullish(),
				stats_affiliate_profit_visitor: numeric.nullish(),
				stats_affiliate_profit_sale: numeric.nullish(),
				stats_count_orders_w_aff: numeric.nullish(),
				stats_cancel_rate: numeric.nullish(),
				stats_revenue: numeric.nullish(),
				stats_count_affiliates_with_sales: numeric.nullish(),
				stats_conversion_rate: numeric.nullish(),
				stats_count_orders: numeric.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'buyUrls.delete': Done,
	'images.delete': Done,
	'orderForms.delete': Done,
	'paymentPlans.delete': Done,
	'products.delete': Done,
	'productGroups.delete': Done,
	'shipping.delete': Done,
	'upgrades.delete': Done,
	'upsells.deleteAll': z
		.union([z.looseObject({ is_modified: text.nullish() }), z.array(open)])
		.nullable(),
	'vouchers.delete': Done,
	'marketplace.delete': z
		.union([z.looseObject({ modified: text.nullish() }), z.array(open)])
		.nullable(),
	'affiliates.getCommission': z.looseObject({
		commissions: z
			.array(
				z.looseObject({
					commission_rate: numeric.nullish(),
					commission_fix: numeric.nullish(),
					commission_currency: text.nullish(),
					approval_status: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'buyers.get': z.looseObject({
		buyer: z
			.union([
				z.looseObject({
					id: value.nullish(),
					address_id: value.nullish(),
					created_at: text.nullish(),
					email: text.nullish(),
					first_name: text.nullish(),
					last_name: text.nullish(),
					salutation: text.nullish(),
					title: text.nullish(),
					company: text.nullish(),
					street: text.nullish(),
					street_name: text.nullish(),
					street_number: text.nullish(),
					zipcode: text.nullish(),
					city: text.nullish(),
					state: text.nullish(),
					country: text.nullish(),
					phone_no: text.nullish(),
				}),
				none,
			])
			.nullish(),
	}),
	'deliveries.get': z.looseObject({
		delivery: z
			.union([
				z.looseObject({
					delivery_address: z
						.union([
							z.looseObject({
								title: text.nullish(),
								salutation: text.nullish(),
								company: text.nullish(),
								first_name: text.nullish(),
								last_name: text.nullish(),
								street: text.nullish(),
								street2: text.nullish(),
								street_number: text.nullish(),
								city: text.nullish(),
								state: text.nullish(),
								zipcode: text.nullish(),
								country: text.nullish(),
								email: text.nullish(),
								phone_no: text.nullish(),
								tax_id: value.nullish(),
								country_name: text.nullish(),
							}),
							none,
						])
						.nullish(),
					delivery_type: text.nullish(),
					product_type_name: text.nullish(),
					invoice_url: text.nullish(),
					delivery_slip_url: text.nullish(),
					tracking: z
						.array(
							z.looseObject({
								delivery_id: value.nullish(),
								parcel_service_type: text.nullish(),
								service_label: text.nullish(),
								tracking_id: value.nullish(),
								tracking_url: text.nullish(),
								quantity: numeric.nullish(),
								ipn_config_id: value.nullish(),
							}),
						)
						.nullish(),
					quantity_total: numeric.nullish(),
					id: value.nullish(),
					purchase_id: value.nullish(),
					purchase_created_at: text.nullish(),
					purchase_item_id: value.nullish(),
					buyer_address_id: value.nullish(),
					type: text.nullish(),
					processed_at: text.nullish(),
					processed_by: text.nullish(),
					product_id: value.nullish(),
					product_name: text.nullish(),
					product_type_id: value.nullish(),
					variant_label: text.nullish(),
					variant_name: text.nullish(),
					variant_key: text.nullish(),
					variant_id: value.nullish(),
					quantity_delivered: numeric.nullish(),
					is_shippment_by_reseller_id: value.nullish(),
					is_test_order: text.nullish(),
				}),
				none,
			])
			.nullish(),
		is_set_in_progress: text.nullish(),
		set_in_progress_fail_reason: text.nullish(),
	}),
	'deliveries.setInProgress': z.looseObject({
		delivery: z
			.union([
				z.looseObject({
					delivery_address: z
						.union([
							z.looseObject({
								title: text.nullish(),
								salutation: text.nullish(),
								company: text.nullish(),
								first_name: text.nullish(),
								last_name: text.nullish(),
								street: text.nullish(),
								street2: text.nullish(),
								street_number: text.nullish(),
								city: text.nullish(),
								state: text.nullish(),
								zipcode: text.nullish(),
								country: text.nullish(),
								email: text.nullish(),
								phone_no: text.nullish(),
								tax_id: value.nullish(),
								country_name: text.nullish(),
							}),
							none,
						])
						.nullish(),
					delivery_type: text.nullish(),
					product_type_name: text.nullish(),
					invoice_url: text.nullish(),
					delivery_slip_url: text.nullish(),
					tracking: z
						.array(
							z.looseObject({
								delivery_id: value.nullish(),
								parcel_service_type: text.nullish(),
								service_label: text.nullish(),
								tracking_id: value.nullish(),
								tracking_url: text.nullish(),
								quantity: numeric.nullish(),
								ipn_config_id: value.nullish(),
							}),
						)
						.nullish(),
					quantity_total: numeric.nullish(),
					id: value.nullish(),
					purchase_id: value.nullish(),
					purchase_created_at: text.nullish(),
					purchase_item_id: value.nullish(),
					buyer_address_id: value.nullish(),
					type: text.nullish(),
					processed_at: text.nullish(),
					processed_by: text.nullish(),
					product_id: value.nullish(),
					product_name: text.nullish(),
					product_type_id: value.nullish(),
					variant_label: text.nullish(),
					variant_name: text.nullish(),
					variant_key: text.nullish(),
					variant_id: value.nullish(),
					quantity_delivered: numeric.nullish(),
					is_shippment_by_reseller_id: value.nullish(),
					is_test_order: text.nullish(),
				}),
				none,
			])
			.nullish(),
		is_set_in_progress: text.nullish(),
		set_in_progress_fail_reason: text.nullish(),
	}),
	'etickets.get': z.looseObject({
		eticket: z
			.union([
				z.looseObject({
					download_url: text.nullish(),
					duration: text.nullish(),
					date_id: value.nullish(),
					date: text.nullish(),
					hint: text.nullish(),
					location_id: value.nullish(),
					template_id: value.nullish(),
					id: value.nullish(),
					purchase_item_id: value.nullish(),
					false: numeric.nullish(),
					count: numeric.nullish(),
					email: text.nullish(),
					first_name: text.nullish(),
					last_name: text.nullish(),
					salutation: text.nullish(),
					title: text.nullish(),
					language: text.nullish(),
					used_at: text.nullish(),
					is_blocked: text.nullish(),
					note: text.nullish(),
					product_id: value.nullish(),
				}),
				none,
			])
			.nullish(),
	}),
	'etickets.getSettings': z.looseObject({
		eticket_owners: z
			.union([z.record(z.string(), text), z.array(open)])
			.nullish(),
		eticket_templates: z
			.union([
				z.record(
					z.string(),
					z.union([z.record(z.string(), text), z.array(open)]),
				),
				z.array(open),
			])
			.nullish(),
		eticket_locations: z
			.union([
				z.record(
					z.string(),
					z.union([z.record(z.string(), text), z.array(open)]),
				),
				z.array(open),
			])
			.nullish(),
	}),
	'account.getSettings': z.looseObject({
		image_metas: z
			.union([
				z.record(
					z.string(),
					z.looseObject({
						label: text.nullish(),
						limits: z
							.union([
								z.looseObject({
									max_file_size_kb: numeric.nullish(),
									min_width: numeric.nullish(),
									max_width: numeric.nullish(),
									min_height: numeric.nullish(),
									max_height: numeric.nullish(),
								}),
								none,
							])
							.nullish(),
						limits_msg: text.nullish(),
					}),
				),
				z.array(open),
			])
			.nullish(),
		types: z
			.union([
				z.record(
					z.string(),
					z.union([z.record(z.string(), text), z.array(open)]),
				),
				z.array(open),
			])
			.nullish(),
	}),
	'images.get': z.looseObject({
		image: z
			.union([
				z.looseObject({
					id: value.nullish(),
					url: text.nullish(),
					type: text.nullish(),
					properties: z
						.union([z.record(z.string(), open), z.array(open)])
						.nullish(),
				}),
				none,
			])
			.nullish(),
	}),
	'marketplace.get': z.looseObject({
		id: value.nullish(),
		main_product_id: value.nullish(),
		all_product_ids: z.array(value).nullish(),
		approval_status: text.nullish(),
		approval_status_msg: text.nullish(),
		price: numeric.nullish(),
		currency: text.nullish(),
		price_msg: text.nullish(),
		language: text.nullish(),
		is_price_msg_overriden: text.nullish(),
		product_category_id: value.nullish(),
		product_category: text.nullish(),
		headline: text.nullish(),
		description: text.nullish(),
		affiliate_share: numeric.nullish(),
		product_created_at: text.nullish(),
		stats_is_valid: text.nullish(),
		stats_updated_at: text.nullish(),
		stats_seller_rank: numeric.nullish(),
		stats_seller_rank_category: numeric.nullish(),
		stats_stars: numeric.nullish(),
		stats_affiliate_profit_visitor: numeric.nullish(),
		stats_affiliate_profit_sale: numeric.nullish(),
		stats_count_orders_w_aff: numeric.nullish(),
		stats_cancel_rate: numeric.nullish(),
		stats_revenue: numeric.nullish(),
		stats_count_affiliates_with_sales: numeric.nullish(),
		stats_conversion_rate: numeric.nullish(),
		stats_count_orders: numeric.nullish(),
	}),
	'serviceProofs.get': z.looseObject({
		service_proof_request: z
			.union([
				z.looseObject({
					id: value.nullish(),
					purchase_id: value.nullish(),
					status: text.nullish(),
					created_at: text.nullish(),
					due_date: text.nullish(),
					notes: text.nullish(),
				}),
				none,
			])
			.nullish(),
	}),
	'orderForms.get': z.looseObject({
		orderform: z.union([z.record(z.string(), open), z.array(open)]).nullish(),
	}),
	'orderForms.getOptions': z.looseObject({
		placeholders: z
			.union([
				z.looseObject({
					images: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
					other: z.union([z.record(z.string(), text), z.array(open)]).nullish(),
				}),
				none,
			])
			.nullish(),
		options: z
			.union([
				z.looseObject({
					image: z
						.union([
							z.looseObject({
								orderform_header: z
									.union([z.record(z.string(), text), z.array(open)])
									.nullish(),
								orderform_favicon: z
									.union([z.record(z.string(), text), z.array(open)])
									.nullish(),
								orderform_widget_tab: z
									.union([z.record(z.string(), text), z.array(open)])
									.nullish(),
							}),
							none,
						])
						.nullish(),
					background_style: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
					step_count: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
					tab_style: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
					shipping_position: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
					summary_positions: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
					refund_waiver_position: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
					flex_elements_order: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
					orderbump_position: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
					product: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
				}),
				none,
			])
			.nullish(),
		form_metas: z.union([z.record(z.string(), open), z.array(open)]).nullish(),
	}),
	'products.get': z.looseObject({
		name_intern: text.nullish(),
		name_de: text.nullish(),
		name_en: text.nullish(),
		name_es: text.nullish(),
		description_de: text.nullish(),
		description_en: text.nullish(),
		description_es: text.nullish(),
		description_thankyou_page_de: text.nullish(),
		description_thankyou_page_en: text.nullish(),
		description_thankyou_page_es: text.nullish(),
		access_instructions_de: text.nullish(),
		access_instructions_en: text.nullish(),
		access_instructions_es: text.nullish(),
		optin_text_de: text.nullish(),
		optin_text_en: text.nullish(),
		optin_text_es: text.nullish(),
		currency: text.nullish(),
		salespage_url: text.nullish(),
		upsell_salespage_url: text.nullish(),
		thankyou_url: text.nullish(),
		upsell_thankyou_page_url: text.nullish(),
		upsell_freeflow_thankyou_url: text.nullish(),
		image_id: value.nullish(),
		file_vault_id: value.nullish(),
		image_url: text.nullish(),
		product_type_id: value.nullish(),
		product_group_id: value.nullish(),
		orderform_id: value.nullish(),
		social_proof_id: value.nullish(),
		approval_status: text.nullish(),
		language: text.nullish(),
		country: text.nullish(),
		buyer_type: text.nullish(),
		note: text.nullish(),
		tag: text.nullish(),
		stop_sales_at: text.nullish(),
		support_note_html: text.nullish(),
		use_community: text.nullish(),
		community_share: numeric.nullish(),
		affiliate_commission: numeric.nullish(),
		affiliate_commission_fix: numeric.nullish(),
		affiliate_commission_cur: text.nullish(),
		is_affiliation_auto_accepted: text.nullish(),
		is_address_input_mandatory: text.nullish(),
		has_addr_salutation: text.nullish(),
		is_vat_shown: text.nullish(),
		add_order_data_to_thankyou_page_url: text.nullish(),
		add_order_data_to_upsell_sales_page_url: text.nullish(),
		add_order_data_to_upsell_thankyou_page_url: text.nullish(),
		redirect_to_custom_upsell_thankyou_page: text.nullish(),
		encrypt_order_data_of_thankyou_page_url: text.nullish(),
		encrypt_order_data_of_upsell_thankyou_page_url: text.nullish(),
		is_addon_thankyou_url_enabled: text.nullish(),
		is_free_upsell_started: text.nullish(),
		is_free_upsell_enabled: text.nullish(),
		is_free_upsell_stopped: text.nullish(),
		is_upsell_double_purchase_prevented: text.nullish(),
		is_optin_checkbox_shown: text.nullish(),
		max_quantity: numeric.nullish(),
		default_quantity: numeric.nullish(),
		is_phone_no_input_shown: text.nullish(),
		is_phone_no_mandatory: text.nullish(),
		is_title_input_shown: text.nullish(),
		is_name_shown_on_bank_statement: text.nullish(),
		is_search_engine_allowed: text.nullish(),
		do_ask_for_company_by_default: text.nullish(),
		is_voucher_input_hidden: text.nullish(),
		pay_methods: text.nullish(),
		notify_payment_emails: text.nullish(),
		notify_refund_emails: text.nullish(),
		notify_chargeback_emails: text.nullish(),
		notify_missed_payment_emails: text.nullish(),
		notify_rebilling_start_stop_emails: text.nullish(),
		notify_rebilling_payment_emails: text.nullish(),
		notify_affiliate_emails: text.nullish(),
		notify_addons_for: text.nullish(),
		service_interval: text.nullish(),
		service_date: text.nullish(),
		is_active: text.nullish(),
		id: value.nullish(),
		name: text.nullish(),
		product_group_name: text.nullish(),
		units_left: text.nullish(),
		is_deleted: text.nullish(),
		created_at: text.nullish(),
		modified_at: text.nullish(),
		is_upgrade: text.nullish(),
		fallback_url_if_is_upgrade: text.nullish(),
		image_name: text.nullish(),
	}),
	'products.listAddons': z.looseObject({
		product_id: value.nullish(),
		addons: z
			.array(
				z.looseObject({
					id: value.nullish(),
					product_id: value.nullish(),
					parent_product_id: value.nullish(),
					billing_type: text.nullish(),
					single_amount: numeric.nullish(),
					first_amount: numeric.nullish(),
					other_amounts: numeric.nullish(),
					currency: text.nullish(),
					max_quantity: numeric.nullish(),
					default_quantity: numeric.nullish(),
					is_quantity_editable: text.nullish(),
					position: numeric.nullish(),
					language: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'products.listSplitTests': z.looseObject({
		splittests: z
			.array(
				z.looseObject({
					id: value.nullish(),
					entry_product_id: value.nullish(),
					position: text.nullish(),
					started_at: text.nullish(),
					is_paused: text.nullish(),
					is_running: text.nullish(),
					variant_type: text.nullish(),
					variant_count: numeric.nullish(),
					variants: z
						.array(
							z.looseObject({
								id: value.nullish(),
								type: text.nullish(),
								title: text.nullish(),
								weight: numeric.nullish(),
								value: text.nullish(),
								product_id: value.nullish(),
								orderform_id: value.nullish(),
								salespage_id: value.nullish(),
								changed_at: z.array(numeric).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'productGroups.get': z.looseObject({
		product_group: z
			.union([z.record(z.string(), open), z.array(open)])
			.nullish(),
	}),
	'shipping.get': z.looseObject({
		policy: z.union([z.record(z.string(), open), z.array(open)]).nullish(),
	}),
	'purchases.get': Purchase,
	'purchases.getAffiliateInvite': GetAffiliateInvite,
	'purchases.getTracking': GetTracking,
	'purchases.listDownloads': z.looseObject({
		downloads: z
			.union([
				z.record(
					z.string(),
					z.union([
						z.record(
							z.string(),
							z.array(
								z.looseObject({
									url: text.nullish(),
									downloads_total: numeric.nullish(),
									downloads_tries: numeric.nullish(),
									is_access_granted: text.nullish(),
									is_purchase_paid: text.nullish(),
									headline: text.nullish(),
									instructions: text.nullish(),
									file_name: text.nullish(),
									file_ext: text.nullish(),
									file_size: numeric.nullish(),
									download_until: text.nullish(),
								}),
							),
						),
						z.array(open),
					]),
				),
				z.array(open),
			])
			.nullish(),
	}),
	'affiliates.getReferrer': z.looseObject({
		affiliate_id: value.nullish(),
		affiliate_name: text.nullish(),
		referrer_id: value.nullish(),
		referrer_name: text.nullish(),
		commission: numeric.nullish(),
		created_at: text.nullish(),
		created_by: numeric.nullish(),
	}),
	'upgrades.getSmart': z.union([z.record(z.string(), open), z.array(open)]),
	'upgrades.get': z.looseObject({
		item: z
			.union([
				z.looseObject({
					upgrade_url: text.nullish(),
					to_product_name: text.nullish(),
					id: value.nullish(),
					name: text.nullish(),
					to_product_id: value.nullish(),
					is_active: text.nullish(),
					authkey: text.nullish(),
					fallback_product_id: value.nullish(),
					buyer_readonly_keys: text.nullish(),
					upgrade_types: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
				}),
				none,
			])
			.nullish(),
		check: z
			.union([
				z.looseObject({
					is_upgrade_possible: text.nullish(),
					is_one_click_payment_possible: text.nullish(),
					possible_upgrade_type: text.nullish(),
				}),
				none,
			])
			.nullish(),
	}),
	'upsells.get': z.looseObject({
		product_id: value.nullish(),
		upsells: z.union([z.record(z.string(), numeric), z.array(open)]).nullish(),
		product_options: z
			.union([z.record(z.string(), open), z.array(open)])
			.nullish(),
	}),
	'account.me': z.looseObject({
		user_id: value.nullish(),
		user_name: text.nullish(),
		granted_roles: text.nullish(),
		granted_roles_msg: text.nullish(),
	}),
	'vouchers.get': z.looseObject({
		coupon: z
			.union([
				z.looseObject({
					first_rate: numeric.nullish(),
					other_rates: numeric.nullish(),
					id: value.nullish(),
					code: text.nullish(),
					valid_until: text.nullish(),
					expires_at: text.nullish(),
					product_ids: value.nullish(),
					first_amount: numeric.nullish(),
					other_amounts: numeric.nullish(),
					upgrade_policy: text.nullish(),
					is_count_limited: text.nullish(),
					count_left: numeric.nullish(),
					currency: text.nullish(),
				}),
				none,
			])
			.nullish(),
	}),
	'webhooks.delete': Done,
	'webhooks.get': z.union([z.record(z.string(), open), z.array(open)]),
	'webhooks.create': Done,
	'account.listAccess': z.looseObject({
		by_me: z
			.array(
				z.looseObject({
					id: value.nullish(),
					owner_id: value.nullish(),
					accessor_id: value.nullish(),
					permissions: text.nullish(),
					permissions_msg: text.nullish(),
					created_at: text.nullish(),
					modified_at: text.nullish(),
					can_see_non_affiliate_purchases: text.nullish(),
					can_approve_affiliations: text.nullish(),
					can_see_edit_marketplace_link: text.nullish(),
					can_edit_products: text.nullish(),
					can_edit_affiliate_commissions: text.nullish(),
					can_read_mail_history: text.nullish(),
					can_approve_purchases: text.nullish(),
					can_edit_purchases_approval_policy: text.nullish(),
					can_give_permissions: text.nullish(),
					can_see_revenue: text.nullish(),
					can_edit_discount_vouchers: text.nullish(),
					can_csv_export: text.nullish(),
				}),
			)
			.nullish(),
		to_me: z
			.array(
				z.looseObject({
					id: value.nullish(),
					owner_id: value.nullish(),
					accessor_id: value.nullish(),
					permissions: text.nullish(),
					permissions_msg: text.nullish(),
					created_at: text.nullish(),
					modified_at: text.nullish(),
					can_see_non_affiliate_purchases: text.nullish(),
					can_approve_affiliations: text.nullish(),
					can_see_edit_marketplace_link: text.nullish(),
					can_edit_products: text.nullish(),
					can_edit_affiliate_commissions: text.nullish(),
					can_read_mail_history: text.nullish(),
					can_approve_purchases: text.nullish(),
					can_edit_purchases_approval_policy: text.nullish(),
					can_give_permissions: text.nullish(),
					can_see_revenue: text.nullish(),
					can_edit_discount_vouchers: text.nullish(),
					can_csv_export: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'buyers.list': z.looseObject({
		page_no: numeric.nullish(),
		page_size: numeric.nullish(),
		item_count: numeric.nullish(),
		page_count: numeric.nullish(),
		items: z
			.array(
				z.looseObject({
					id: value.nullish(),
					address_id: value.nullish(),
					created_at: text.nullish(),
					email: text.nullish(),
					first_name: text.nullish(),
					last_name: text.nullish(),
					salutation: text.nullish(),
					title: text.nullish(),
					company: text.nullish(),
					street: text.nullish(),
					street_name: text.nullish(),
					street_number: text.nullish(),
					zipcode: text.nullish(),
					city: text.nullish(),
					state: text.nullish(),
					country: text.nullish(),
					phone_no: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'buyUrls.list': z.looseObject({
		items: z
			.array(
				z.looseObject({
					id: value.nullish(),
					product_id: value.nullish(),
					url: text.nullish(),
					created_at: text.nullish(),
					modified_at: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'affiliates.listCommissions': z.looseObject({
		page_no: numeric.nullish(),
		page_size: numeric.nullish(),
		item_count: numeric.nullish(),
		page_count: numeric.nullish(),
		items: z
			.array(
				z.looseObject({
					id: value.nullish(),
					created_at: text.nullish(),
					amount: numeric.nullish(),
					currency: text.nullish(),
					reason: text.nullish(),
					schedule_payout_at: text.nullish(),
					transaction_id: value.nullish(),
					purchase_id: value.nullish(),
				}),
			)
			.nullish(),
	}),
	'conversionTools.list': z.looseObject({
		smartupgrades: z
			.array(
				z.looseObject({
					id: value.nullish(),
					name: text.nullish(),
					authkey: text.nullish(),
					created_at: text.nullish(),
					is_custom_css_used: text.nullish(),
					custom_css: text.nullish(),
					upgrade_to_product_id: value.nullish(),
					product_ids: value.nullish(),
				}),
			)
			.nullish(),
	}),
	'reference.listCountries': z.union([
		z.record(z.string(), text),
		z.array(open),
	]),
	'reference.listCurrencies': z.union([
		z.array(
			z.looseObject({
				id: value.nullish(),
				code: text.nullish(),
				symbol: text.nullish(),
				min_price: numeric.nullish(),
				max_price: numeric.nullish(),
				name: text.nullish(),
			}),
		),
		z.looseObject({}),
	]),
	'etickets.listLocations': z.union([
		z.array(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				address: text.nullish(),
			}),
		),
		z.looseObject({}),
	]),
	'orderForms.listCustomRecords': z.looseObject({
		records: z
			.array(
				z.looseObject({
					form_id: value.nullish(),
					id: value.nullish(),
					purchase_id: value.nullish(),
					purchase_item_id: value.nullish(),
					product_id: value.nullish(),
					form_no: numeric.nullish(),
					form_count: numeric.nullish(),
					data: z.union([z.record(z.string(), text), z.array(open)]).nullish(),
					address: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'etickets.listTemplates': z.union([
		z.array(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				created_at: text.nullish(),
				modified_at: text.nullish(),
			}),
		),
		z.looseObject({}),
	]),
	'serviceProofs.list': z.union([
		z.array(
			z.looseObject({
				id: value.nullish(),
				purchase_id: value.nullish(),
				product_id: value.nullish(),
				delivery_type: text.nullish(),
				approval_status: text.nullish(),
				request_status: text.nullish(),
				created_at: text.nullish(),
				modified_at: text.nullish(),
			}),
		),
		z.looseObject({}),
	]),
	'deliveries.list': z.looseObject({
		delivery: z
			.array(
				z.looseObject({
					delivery_address: z
						.union([
							z.looseObject({
								title: text.nullish(),
								salutation: text.nullish(),
								company: text.nullish(),
								first_name: text.nullish(),
								last_name: text.nullish(),
								street: text.nullish(),
								street2: text.nullish(),
								street_number: text.nullish(),
								city: text.nullish(),
								state: text.nullish(),
								zipcode: text.nullish(),
								country: text.nullish(),
								email: text.nullish(),
								phone_no: text.nullish(),
								tax_id: value.nullish(),
								country_name: text.nullish(),
							}),
							none,
						])
						.nullish(),
					delivery_type: text.nullish(),
					product_type_name: text.nullish(),
					tracking: z
						.array(
							z.looseObject({
								delivery_id: value.nullish(),
								parcel_service_type: text.nullish(),
								service_label: text.nullish(),
								tracking_id: value.nullish(),
								tracking_url: text.nullish(),
								quantity: numeric.nullish(),
								ipn_config_id: value.nullish(),
							}),
						)
						.nullish(),
					quantity_total: numeric.nullish(),
					id: value.nullish(),
					purchase_id: value.nullish(),
					purchase_created_at: text.nullish(),
					purchase_item_id: value.nullish(),
					buyer_address_id: value.nullish(),
					type: text.nullish(),
					processed_at: text.nullish(),
					processed_by: text.nullish(),
					product_id: value.nullish(),
					product_name: text.nullish(),
					product_type_id: value.nullish(),
					variant_label: text.nullish(),
					variant_name: text.nullish(),
					variant_key: text.nullish(),
					variant_id: value.nullish(),
					quantity_delivered: numeric.nullish(),
					is_shippment_by_reseller_id: value.nullish(),
					is_test_order: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'etickets.list': z.looseObject({
		etickets: z
			.array(
				z.looseObject({
					download_url: text.nullish(),
					duration: text.nullish(),
					date_id: value.nullish(),
					date: text.nullish(),
					hint: text.nullish(),
					location_id: value.nullish(),
					template_id: value.nullish(),
					id: value.nullish(),
					purchase_item_id: value.nullish(),
					false: numeric.nullish(),
					count: numeric.nullish(),
					email: text.nullish(),
					first_name: text.nullish(),
					last_name: text.nullish(),
					salutation: text.nullish(),
					title: text.nullish(),
					language: text.nullish(),
					used_at: text.nullish(),
					is_blocked: text.nullish(),
					note: text.nullish(),
					product_id: value.nullish(),
				}),
			)
			.nullish(),
	}),
	'images.list': z.looseObject({
		images: z
			.array(
				z.looseObject({
					url: text.nullish(),
					file_extension: text.nullish(),
					id: value.nullish(),
					name: text.nullish(),
					approval_status: text.nullish(),
					usage_type: text.nullish(),
					alt_tag: text.nullish(),
					width: numeric.nullish(),
					height: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	'invoices.list': z.looseObject({
		purchase_id: value.nullish(),
		invoice_list: z
			.array(
				z.looseObject({
					invoice_url: text.nullish(),
					invoice_label: text.nullish(),
					invoice_id: value.nullish(),
					invoice_date: text.nullish(),
					pay_method: text.nullish(),
					pay_method_msg: text.nullish(),
					purchase_id: value.nullish(),
					type: text.nullish(),
					amount: text.nullish(),
					currency: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'marketplace.list': z.looseObject({
		entries: z
			.array(
				z.looseObject({ id: value.nullish(), stats_stars: numeric.nullish() }),
			)
			.nullish(),
	}),
	'orderForms.list': z.union([
		z.array(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				created_at: text.nullish(),
				modified_at: text.nullish(),
			}),
		),
		z.looseObject({}),
	]),
	'purchases.listByEmail': z.union([
		z.array(
			z.looseObject({
				id: value.nullish(),
				created_at: text.nullish(),
				amount: numeric.nullish(),
				currency: text.nullish(),
				payplan_id: value.nullish(),
				status: text.nullish(),
			}),
		),
		z.looseObject({}),
	]),
	'paymentPlans.list': z.union([
		z.array(
			z.looseObject({
				id: value.nullish(),
				product_id: value.nullish(),
				name: text.nullish(),
				created_at: text.nullish(),
				modified_at: text.nullish(),
			}),
		),
		z.looseObject({}),
	]),
	'payouts.list': z.looseObject({
		payout_list: z
			.array(
				z.looseObject({
					credit_note_url: text.nullish(),
					commission_list_url: text.nullish(),
					reseller_name: text.nullish(),
					reseller_id: value.nullish(),
					id: value.nullish(),
					created_at: text.nullish(),
					processed_at: text.nullish(),
					vat_rate: numeric.nullish(),
					vat_regulation: text.nullish(),
					currency: text.nullish(),
					payout_method: text.nullish(),
					vendor_gross_amount: numeric.nullish(),
					vendor_net_amount: numeric.nullish(),
					vendor_vat_amount: numeric.nullish(),
					affiliate_gross_amount: numeric.nullish(),
					affiliate_net_amount: numeric.nullish(),
					affiliate_vat_amount: numeric.nullish(),
					fee_amount: numeric.nullish(),
					fee_vat_amount: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	'productGroups.list': z.union([
		z.array(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				created_at: text.nullish(),
				modified_at: text.nullish(),
			}),
		),
		z.looseObject({}),
	]),
	'shipping.list': z.union([
		z.array(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				created_at: text.nullish(),
				modified_at: text.nullish(),
				rules: z
					.array(z.union([z.record(z.string(), open), z.array(open)]))
					.nullish(),
			}),
		),
		z.looseObject({}),
	]),
	'products.list': z.union([
		z.array(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				note: text.nullish(),
				tag: text.nullish(),
				language: text.nullish(),
				product_group_id: value.nullish(),
				product_group_name: text.nullish(),
				units_left: text.nullish(),
				is_deleted: text.nullish(),
				created_at: text.nullish(),
				modified_at: text.nullish(),
				is_upgrade: text.nullish(),
				fallback_url_if_is_upgrade: text.nullish(),
			}),
		),
		z.looseObject({}),
	]),
	'products.listTypes': z.looseObject({
		product_types: z
			.array(
				z.looseObject({
					id: value.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					selection_label: text.nullish(),
					is_active: text.nullish(),
					position: text.nullish(),
					delivery_type: text.nullish(),
					delivery_type_msg: text.nullish(),
					has_custom_service_interval: text.nullish(),
					is_product_country_required: text.nullish(),
					is_eticket_country_the_product_country: text.nullish(),
					is_eticket_date_the_service_date: text.nullish(),
					country_select_label: text.nullish(),
					country_options: z
						.union([
							z.union([z.record(z.string(), text), z.array(open)]),
							z.array(open),
						])
						.nullish(),
					checkbox_text: text.nullish(),
					waiver_text: text.nullish(),
					requirements: z
						.union([
							z.looseObject({
								bucket: text.nullish(),
								requires_permission: flag.nullish(),
								requires_phone: flag.nullish(),
								distance_learning_policy: text.nullish(),
								gpsr_affected: flag.nullish(),
								forces_manual_approval: flag.nullish(),
								country: text.nullish(),
								delivery_rule: text.nullish(),
								required_documents: z.array(text).nullish(),
								handoff: text.nullish(),
								allowed_pricing_models: z.array(text).nullish(),
								default_pricing_model: text.nullish(),
								waiver_text: text.nullish(),
								consent_text: text.nullish(),
							}),
							none,
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'purchases.list': z.looseObject({
		from: text.nullish(),
		to: text.nullish(),
		page_size: numeric.nullish(),
		page_no: numeric.nullish(),
		page_count: numeric.nullish(),
		item_count: numeric.nullish(),
		purchase_list: z
			.array(
				z.looseObject({
					other_amounts: numeric.nullish(),
					other_vat_amounts: numeric.nullish(),
					id: value.nullish(),
					amount: numeric.nullish(),
					currency: text.nullish(),
					number_of_installments: numeric.nullish(),
					vat_country: text.nullish(),
					vat_amount: numeric.nullish(),
					vat_rate: numeric.nullish(),
					created_at: text.nullish(),
					created_by_id: value.nullish(),
					created_by_name: text.nullish(),
					payplan_id: value.nullish(),
					billing_type: text.nullish(),
					billing_type_msg: text.nullish(),
					billing_status: text.nullish(),
					billing_status_msg: text.nullish(),
					renew_url: text.nullish(),
					receipt_url: text.nullish(),
					invoice_url: text.nullish(),
					has_custom_forms: text.nullish(),
					has_etickets: text.nullish(),
					transaction_list: z
						.array(
							z.looseObject({
								id: value.nullish(),
								amount: numeric.nullish(),
								currency: text.nullish(),
								purchase_id: value.nullish(),
								pay_method: text.nullish(),
								pay_method_msg: text.nullish(),
								created_at: text.nullish(),
								type: text.nullish(),
								type_msg: text.nullish(),
								invoice_url: text.nullish(),
							}),
						)
						.nullish(),
					buyer: z
						.union([
							z.looseObject({
								id: value.nullish(),
								created_at: text.nullish(),
								email: text.nullish(),
								first_name: text.nullish(),
								last_name: text.nullish(),
								salutation: text.nullish(),
								title: text.nullish(),
								company: text.nullish(),
								street: text.nullish(),
								street2: text.nullish(),
								zipcode: text.nullish(),
								city: text.nullish(),
								state: text.nullish(),
								country: text.nullish(),
								phone_no: text.nullish(),
							}),
							none,
						])
						.nullish(),
					billing_address: z
						.union([
							z.looseObject({
								id: value.nullish(),
								created_at: text.nullish(),
								email: text.nullish(),
								first_name: text.nullish(),
								last_name: text.nullish(),
								salutation: text.nullish(),
								title: text.nullish(),
								company: text.nullish(),
								street: text.nullish(),
								street2: text.nullish(),
								zipcode: text.nullish(),
								city: text.nullish(),
								state: text.nullish(),
								country: text.nullish(),
								phone_no: text.nullish(),
							}),
							none,
						])
						.nullish(),
					items: z
						.array(
							z.looseObject({
								product_name: text.nullish(),
								product_id: value.nullish(),
								quantity: numeric.nullish(),
								variant_key: text.nullish(),
								variant_name: text.nullish(),
								false: numeric.nullish(),
								count: numeric.nullish(),
								id: value.nullish(),
							}),
						)
						.nullish(),
					placeholders: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
					license_key: text.nullish(),
					refund_policy: z
						.union([
							z.looseObject({
								purchase_id: value.nullish(),
								reason_code: text.nullish(),
								refund_days: numeric.nullish(),
								is_reminder_allowed: text.nullish(),
								policy_id: value.nullish(),
								product_type_id: value.nullish(),
								delivery_type: text.nullish(),
								checkbox_text: text.nullish(),
							}),
							none,
						])
						.nullish(),
					cancel_policy: text.nullish(),
					can_cancel_before: text.nullish(),
					upsell_no: numeric.nullish(),
					upsell_position: text.nullish(),
					click_id: value.nullish(),
					sub_ids: z
						.union([
							z.looseObject({
								sid1: text.nullish(),
								sid2: text.nullish(),
								sid3: text.nullish(),
								sid4: text.nullish(),
								sid5: text.nullish(),
							}),
							none,
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'rebilling.listStatusChanges': z.looseObject({
		from: text.nullish(),
		to: text.nullish(),
		items: z
			.array(
				z.looseObject({
					id: value.nullish(),
					purchase_id: value.nullish(),
					created_at: text.nullish(),
					pay_sequence_no: numeric.nullish(),
					type: text.nullish(),
					type_msg: text.nullish(),
				}),
			)
			.nullish(),
		page_size: numeric.nullish(),
		page_no: numeric.nullish(),
		page_count: numeric.nullish(),
		item_count: numeric.nullish(),
	}),
	'upgrades.listSmart': z.looseObject({
		smartupgrades: z
			.array(
				z.looseObject({
					id: value.nullish(),
					name: text.nullish(),
					authkey: text.nullish(),
					created_at: text.nullish(),
					is_custom_css_used: text.nullish(),
					custom_css: text.nullish(),
					upgrade_to_product_id: value.nullish(),
					product_ids: value.nullish(),
				}),
			)
			.nullish(),
	}),
	'transactions.list': z.looseObject({
		from: text.nullish(),
		to: text.nullish(),
		page_size: numeric.nullish(),
		page_no: numeric.nullish(),
		page_count: numeric.nullish(),
		summary: z
			.union([
				z.looseObject({
					amounts: z
						.union([
							z.record(
								z.string(),
								z.looseObject({
									count: numeric.nullish(),
									total_amount: numeric.nullish(),
									vat_amount: numeric.nullish(),
									earned_amount: numeric.nullish(),
								}),
							),
							z.array(open),
						])
						.nullish(),
					count: numeric.nullish(),
				}),
				none,
			])
			.nullish(),
		transaction_list: z
			.array(
				z.looseObject({
					id: value.nullish(),
					purchase_id: value.nullish(),
					amount: numeric.nullish(),
					currency: text.nullish(),
					transaction_type: text.nullish(),
					transaction_type_msg: text.nullish(),
					created_at: text.nullish(),
					created_by_id: value.nullish(),
					created_by_name: text.nullish(),
					payplan_id: value.nullish(),
					buyer: z
						.union([
							z.looseObject({
								id: value.nullish(),
								email: text.nullish(),
								first_name: text.nullish(),
								last_name: text.nullish(),
							}),
							none,
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'upgrades.list': z.looseObject({
		upgrades: z
			.array(
				z.looseObject({
					upgrade_url: text.nullish(),
					id: value.nullish(),
					name: text.nullish(),
					to_product_id: value.nullish(),
					is_active: text.nullish(),
					authkey: text.nullish(),
					fallback_product_id: value.nullish(),
					buyer_readonly_keys: text.nullish(),
					upgrade_types: z
						.union([z.record(z.string(), text), z.array(open)])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'vouchers.list': z.looseObject({
		coupons: z
			.array(
				z.looseObject({
					id: value.nullish(),
					code: text.nullish(),
					valid_until: text.nullish(),
					expires_at: text.nullish(),
					product_ids: value.nullish(),
					first_rate: numeric.nullish(),
					other_rates: numeric.nullish(),
					first_amount: numeric.nullish(),
					other_amounts: numeric.nullish(),
					upgrade_policy: text.nullish(),
					is_count_limited: text.nullish(),
					count_left: numeric.nullish(),
					currency: text.nullish(),
					is_discarding_early_bird: text.nullish(),
				}),
			)
			.nullish(),
		are_returned_data_public: text.nullish(),
	}),
	'affiliates.getForEmail': z.looseObject({
		affiliate_name: text.nullish(),
		affiliate_id: value.nullish(),
		campaignkey: text.nullish(),
		trackingkey: text.nullish(),
		click_id: value.nullish(),
		promoclick_at: text.nullish(),
	}),
	'purchases.chargeRebilling': z
		.union([
			z.looseObject({
				purchase_id: value.nullish(),
				payment_status: text.nullish(),
				payment_message: text.nullish(),
				billing_status: text.nullish(),
				payment_data_update_url: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'account.ping': z.looseObject({ server_time: text.nullish() }),
	'purchases.refundPart': Done,
	'purchases.refund': Done,
	'transactions.refund': z
		.union([
			z.looseObject({
				status: text.nullish(),
				modified: text.nullish(),
				note: text.nullish(),
				pending_reason: text.nullish(),
				pending_reason_msg: text.nullish(),
				pending_until: text.nullish(),
				action_url: text.nullish(),
				error_reason: text.nullish(),
				processed_at: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'affiliates.getTrackingScript': z.looseObject({
		script_code: text.nullish(),
		script_url: text.nullish(),
	}),
	'transactions.reportFraud': z
		.union([
			z.looseObject({
				buyer_status: text.nullish(),
				buyer_message: text.nullish(),
				buyer_code: text.nullish(),
				affiliate_status: text.nullish(),
				affiliate_message: text.nullish(),
				affiliate_code: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'marketplace.requestApproval': z
		.union([
			z.looseObject({
				id: value.nullish(),
				main_product_id: value.nullish(),
				merchant_id: value.nullish(),
				all_product_ids: z.array(value).nullish(),
				approval_status: text.nullish(),
				approval_status_msg: text.nullish(),
				obstacles: z
					.array(
						z.looseObject({ code: text.nullish(), message: text.nullish() }),
					)
					.nullish(),
				price: numeric.nullish(),
				currency: text.nullish(),
				price_msg: text.nullish(),
				is_price_msg_overriden: text.nullish(),
				headline: text.nullish(),
				description: text.nullish(),
				language: text.nullish(),
				image_id: value.nullish(),
				support_url: text.nullish(),
				created_at: text.nullish(),
				product_created_at: text.nullish(),
				product_category_id: value.nullish(),
				product_category: text.nullish(),
				first_other_product_category_id: value.nullish(),
				first_other_product_category: text.nullish(),
				second_other_product_category_id: value.nullish(),
				second_other_product_category: text.nullish(),
				affiliate_share: numeric.nullish(),
				stats_is_valid: text.nullish(),
				stats_updated_at: text.nullish(),
				stats_seller_rank: numeric.nullish(),
				stats_seller_rank_category: numeric.nullish(),
				stats_stars: numeric.nullish(),
				stats_affiliate_profit_visitor: numeric.nullish(),
				stats_affiliate_profit_sale: numeric.nullish(),
				stats_count_orders_w_aff: numeric.nullish(),
				stats_cancel_rate: numeric.nullish(),
				stats_revenue: numeric.nullish(),
				stats_count_affiliates_with_sales: numeric.nullish(),
				stats_conversion_rate: numeric.nullish(),
				stats_count_orders: numeric.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'invoices.resend': z
		.union([
			z.looseObject({ status: text.nullish(), note: text.nullish() }),
			z.array(open),
		])
		.nullable(),
	'purchases.resendConfirmation': z
		.union([
			z.looseObject({ modified: text.nullish(), note: text.nullish() }),
			z.array(open),
		])
		.nullable(),
	'affiliates.setForEmail': Done,
	'affiliates.setReferrer': z
		.union([
			z.looseObject({
				action: text.nullish(),
				affiliate_id: value.nullish(),
				affiliate_name: text.nullish(),
				referrer_id: value.nullish(),
				referrer_name: text.nullish(),
				commission: numeric.nullish(),
				created_at: text.nullish(),
				created_by: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'purchases.startRebilling': z
		.union([
			z.looseObject({
				modified: text.nullish(),
				note: text.nullish(),
				billing_status: text.nullish(),
				billing_status_msg: text.nullish(),
				next_payment_at: text.nullish(),
				rebilling_active: text.nullish(),
				rebilling_start_url: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'affiliates.getTopList': z.looseObject({
		top_list: z
			.array(
				z.looseObject({
					affiliate_id: value.nullish(),
					affiliate_name: text.nullish(),
					currency: text.nullish(),
					brutto_amount: numeric.nullish(),
					netto_amount: numeric.nullish(),
					payment_amount: numeric.nullish(),
					refund_amount: numeric.nullish(),
					chargeback_amount: numeric.nullish(),
					cancellation_amount: numeric.nullish(),
					affiliate_amount: numeric.nullish(),
					merchant_amount: numeric.nullish(),
					refund_quota: numeric.nullish(),
					chargeback_quota: numeric.nullish(),
					cancellation_quota: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	'stats.getClicksAndEarnings': z.looseObject({
		totals: z
			.union([
				z.looseObject({
					funnelVisitors: numeric.nullish(),
					orderFormVisitors: numeric.nullish(),
					earnings: numeric.nullish(),
				}),
				none,
			])
			.nullish(),
		rows: z
			.union([
				z.record(
					z.string(),
					z.union([
						z.record(
							z.string(),
							z.looseObject({
								funnelVisitors: numeric.nullish(),
								orderFormVisitors: numeric.nullish(),
								earnings: numeric.nullish(),
							}),
						),
						z.array(open),
					]),
				),
				z.array(open),
			])
			.nullish(),
	}),
	'stats.getDailyAmounts': z.looseObject({
		amount_list: z
			.array(
				z.looseObject({
					day: text.nullish(),
					currency: text.nullish(),
					vendor_share_amount: numeric.nullish(),
					vendor_brutto_amount: numeric.nullish(),
					vendor_netto_amount: numeric.nullish(),
					affiliate_share_amount: numeric.nullish(),
					affiliate_brutto_amount: numeric.nullish(),
					affiliate_netto_amount: numeric.nullish(),
					other_share_amount: numeric.nullish(),
					other_brutto_amount: numeric.nullish(),
					other_netto_amount: numeric.nullish(),
					total_share_amount: numeric.nullish(),
					total_brutto_amount: numeric.nullish(),
					total_netto_amount: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	'payouts.getExpected': z.looseObject({
		total_earnings: z
			.union([z.record(z.string(), numeric), z.array(open)])
			.nullish(),
		paidout_amount: z
			.union([z.record(z.string(), numeric), z.array(open)])
			.nullish(),
		pending_amount: z
			.union([z.record(z.string(), numeric), z.array(open)])
			.nullish(),
		pending_payout_amount: z
			.union([z.record(z.string(), numeric), z.array(open)])
			.nullish(),
		future_amounts: z
			.union([
				z.record(
					z.string(),
					z.union([
						z.record(
							z.string(),
							z.looseObject({
								amount: numeric.nullish(),
								can_payout: text.nullish(),
								treshold: numeric.nullish(),
								note: text.nullish(),
							}),
						),
						z.array(open),
					]),
				),
				z.array(open),
			])
			.nullish(),
		by_reseller: z
			.array(
				z.looseObject({
					reseller_id: value.nullish(),
					reseller_name: text.nullish(),
					total_earnings: z
						.union([z.record(z.string(), numeric), z.array(open)])
						.nullish(),
					paidout_amount: z
						.union([z.record(z.string(), numeric), z.array(open)])
						.nullish(),
					pending_amount: z
						.union([z.record(z.string(), numeric), z.array(open)])
						.nullish(),
					pending_payout_amount: z
						.union([z.record(z.string(), numeric), z.array(open)])
						.nullish(),
					future_amounts: z
						.union([
							z.record(
								z.string(),
								z.union([
									z.record(
										z.string(),
										z.looseObject({
											amount: numeric.nullish(),
											can_payout: text.nullish(),
											treshold: numeric.nullish(),
											note: text.nullish(),
										}),
									),
									z.array(open),
								]),
							),
							z.array(open),
						])
						.nullish(),
				}),
			)
			.nullish(),
		note: z
			.union([
				z.looseObject({
					message: text.nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: text.nullish(),
								url: text.nullish(),
								message: text.nullish(),
							}),
						)
						.nullish(),
				}),
				none,
			])
			.nullish(),
		call_duration_ms: z
			.union([z.record(z.string(), numeric), z.array(open)])
			.nullish(),
	}),
	'marketplace.getStats': z.union([z.record(z.string(), open), z.array(open)]),
	'stats.getSales': z.looseObject({
		amounts: z
			.union([
				z.record(
					z.string(),
					z.array(
						z.looseObject({
							from: text.nullish(),
							to: text.nullish(),
							vendor_share_amount: numeric.nullish(),
							vendor_brutto_amount: numeric.nullish(),
							vendor_netto_amount: numeric.nullish(),
							affiliate_share_amount: numeric.nullish(),
							affiliate_brutto_amount: numeric.nullish(),
							affiliate_netto_amount: numeric.nullish(),
							other_share_amount: numeric.nullish(),
							other_brutto_amount: numeric.nullish(),
							other_netto_amount: numeric.nullish(),
							total_share_amount: numeric.nullish(),
							total_brutto_amount: numeric.nullish(),
							total_netto_amount: numeric.nullish(),
						}),
					),
				),
				z.array(open),
			])
			.nullish(),
		from: text.nullish(),
		to: text.nullish(),
		period: text.nullish(),
	}),
	'stats.getSummary': z.looseObject({
		for: z
			.union([
				z.looseObject({
					all: z
						.union([
							z.looseObject({
								from: text.nullish(),
								to: text.nullish(),
								amounts: z
									.union([
										z.record(
											z.string(),
											z.looseObject({
												vendor_share_amount: numeric.nullish(),
												vendor_brutto_amount: numeric.nullish(),
												vendor_netto_amount: numeric.nullish(),
												affiliate_share_amount: numeric.nullish(),
												affiliate_brutto_amount: numeric.nullish(),
												affiliate_netto_amount: numeric.nullish(),
												other_share_amount: numeric.nullish(),
												other_brutto_amount: numeric.nullish(),
												other_netto_amount: numeric.nullish(),
												total_share_amount: numeric.nullish(),
												total_brutto_amount: numeric.nullish(),
												total_netto_amount: numeric.nullish(),
											}),
										),
										z.array(open),
									])
									.nullish(),
								precentages: z
									.union([z.record(z.string(), open), z.array(open)])
									.nullish(),
								references: z
									.union([z.record(z.string(), open), z.array(open)])
									.nullish(),
							}),
							none,
						])
						.nullish(),
					year: z.union([z.record(z.string(), open), z.array(open)]).nullish(),
					quarter: z
						.union([z.record(z.string(), open), z.array(open)])
						.nullish(),
					month: z.union([z.record(z.string(), open), z.array(open)]).nullish(),
					week: z.union([z.record(z.string(), open), z.array(open)]).nullish(),
					day: z.union([z.record(z.string(), open), z.array(open)]).nullish(),
				}),
				none,
			])
			.nullish(),
		call_duration_ms: z
			.union([
				z.looseObject({
					amount_for_all: numeric.nullish(),
					amount_for_year: numeric.nullish(),
					amount_for_quarter: numeric.nullish(),
					amount_for_month: numeric.nullish(),
					amount_for_week: numeric.nullish(),
					amount_for_day: numeric.nullish(),
					percentages: numeric.nullish(),
					total_call: numeric.nullish(),
				}),
				none,
			])
			.nullish(),
	}),
	'purchases.stopRebilling': z
		.union([
			z.looseObject({
				modified: text.nullish(),
				note: text.nullish(),
				code: text.nullish(),
				billing_status: text.nullish(),
				billing_status_msg: text.nullish(),
				next_payment_at: text.nullish(),
				rebilling_active: text.nullish(),
				is_cancelled_now: text.nullish(),
				is_cancelled_later: text.nullish(),
				can_cancel_before: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'addons.update': z
		.union([z.looseObject({ modified: text.nullish() }), z.array(open)])
		.nullable(),
	'affiliates.setCommission': z
		.union([
			z.looseObject({
				modified: text.nullish(),
				affiliate_id: value.nullish(),
				created_product_ids: z.array(value).nullish(),
				not_create_reasons: z
					.union([z.record(z.string(), text), z.array(open)])
					.nullish(),
				modified_product_ids: z.array(value).nullish(),
				unmodified_product_ids: z.array(value).nullish(),
				readonly_product_ids: z.array(value).nullish(),
				hint: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'buyers.update': z
		.union([z.looseObject({ is_modified: text.nullish() }), z.array(open)])
		.nullable(),
	'deliveries.update': z
		.union([z.looseObject({ is_modified: text.nullish() }), z.array(open)])
		.nullable(),
	'jointVentures.update': z
		.union([z.looseObject({ modified: text.nullish() }), z.array(open)])
		.nullable(),
	'orderForms.update': z
		.union([z.looseObject({ is_modified: text.nullish() }), z.array(open)])
		.nullable(),
	'paymentPlans.update': z
		.union([
			z.looseObject({
				modified: text.nullish(),
				rendered_texts: z
					.union([
						z.looseObject({
							headline: text.nullish(),
							description: text.nullish(),
							footnote: text.nullish(),
						}),
						none,
					])
					.nullish(),
				plan: z.union([z.record(z.string(), open), z.array(open)]).nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'products.update': z
		.union([z.looseObject({ modified: text.nullish() }), z.array(open)])
		.nullable(),
	'productGroups.update': z
		.union([z.looseObject({ is_modified: text.nullish() }), z.array(open)])
		.nullable(),
	'purchases.update': z
		.union([z.looseObject({ is_modified: text.nullish() }), z.array(open)])
		.nullable(),
	'serviceProofs.answer': z
		.union([z.looseObject({ is_modified: text.nullish() }), z.array(open)])
		.nullable(),
	'shipping.update': z
		.union([z.looseObject({ is_modified: text.nullish() }), z.array(open)])
		.nullable(),
	'conversionTools.updateSocialProof': z
		.union([z.looseObject({ modified: text.nullish() }), z.array(open)])
		.nullable(),
	'upsells.replace': z
		.union([z.looseObject({ is_modified: text.nullish() }), z.array(open)])
		.nullable(),
	'upsells.updateButton': z
		.union([z.looseObject({ modified: text.nullish() }), z.array(open)])
		.nullable(),
	'vouchers.update': z
		.union([
			z.looseObject({
				discount_code_id: value.nullish(),
				code: text.nullish(),
				modified: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'products.setLegalDetails': z
		.union([
			z.looseObject({
				product_id: value.nullish(),
				deliverable_type: numeric.nullish(),
				manufacturer_street: text.nullish(),
				manufacturer_house_number: text.nullish(),
				manufacturer_additional_address: text.nullish(),
				manufacturer_zip_code: text.nullish(),
				manufacturer_city: text.nullish(),
				manufacturer_email: text.nullish(),
				safety_information: text.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'products.listDeliverableTypes': z.union([
		z.array(
			z.looseObject({
				id: value.nullish(),
				name_de: text.nullish(),
				name_en: text.nullish(),
				name_fr: text.nullish(),
				name_es: text.nullish(),
			}),
		),
		z.looseObject({}),
	]),
	'affiliates.validate': z.looseObject({
		have_affiliation: text.nullish(),
		affiliation_status: text.nullish(),
		invalid_affiliate_name: flag.nullish(),
		affiliation_status_msg: text.nullish(),
		invite_url: text.nullish(),
		valid_product_ids: value.nullish(),
		invalid_product_ids: value.nullish(),
		affiliate_email: text.nullish(),
	}),
	'vouchers.validate': z.looseObject({
		status: text.nullish(),
		status_msg: text.nullish(),
		currency: text.nullish(),
		coupon_id: value.nullish(),
		amount_left: numeric.nullish(),
		amount_total: numeric.nullish(),
		is_test_payment: text.nullish(),
	}),
	'etickets.redeem': z
		.union([
			z.looseObject({
				status: text.nullish(),
				msg: text.nullish(),
				eticket_location_id: value.nullish(),
				eticket_template_id: value.nullish(),
				eticket_date: text.nullish(),
				is_eticket_valid_for_different_event: text.nullish(),
				valid_ticket_count: numeric.nullish(),
				used_ticket_count: numeric.nullish(),
			}),
			z.array(open),
		])
		.nullable(),
	'licenses.validate': z.looseObject({
		is_license_valid: text.nullish(),
		is_license_key_found: text.nullish(),
		purchase_id: value.nullish(),
		license_key: text.nullish(),
		product_id: value.nullish(),
		product_name: text.nullish(),
		billing_tatus: text.nullish(),
		billing_tatus_msg: text.nullish(),
		last_payment_at: text.nullish(),
		last_payment_at_msg: text.nullish(),
		next_payment_at: text.nullish(),
		next_payment_at_msg: text.nullish(),
		last_transaction_type: text.nullish(),
		last_transaction_type_msg: text.nullish(),
		paid_until: text.nullish(),
		paid_until_msg: text.nullish(),
	}),
	'account.getOnboardingStatus': z.looseObject({
		email_verified: flag.nullish(),
		has_payout_method: flag.nullish(),
		has_tax_info: flag.nullish(),
		has_seller_contract: flag.nullish(),
	}),
} as const;
