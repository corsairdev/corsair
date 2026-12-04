// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData2: Record<string, () => unknown> = {
	connect_embedded_account_session_create_components: () => ({
		type: 'object',
		description: '',
		required: [
			'account_management',
			'account_onboarding',
			'balance_report',
			'balances',
			'disputes_list',
			'documents',
			'financial_account',
			'financial_account_transactions',
			'instant_payouts_promotion',
			'issuing_card',
			'issuing_cards_list',
			'notification_banner',
			'payment_details',
			'payment_disputes',
			'payment_method_settings',
			'payments',
			'payout_details',
			'payout_reconciliation_report',
			'payouts',
			'payouts_list',
			'reporting_chart',
			'tax_registrations',
			'tax_settings',
			'terminal_hardware_orders',
			'terminal_hardware_shop',
		],
		properties: {
			account_management: { $ref: 'connect_embedded_account_config_claim' },
			account_onboarding: { $ref: 'connect_embedded_account_config_claim' },
			balance_report: { $ref: 'connect_embedded_base_config_claim' },
			balances: { $ref: 'connect_embedded_payouts_config' },
			disputes_list: { $ref: 'connect_embedded_disputes_list_config' },
			documents: { $ref: 'connect_embedded_base_config_claim' },
			financial_account: {
				$ref: 'connect_embedded_financial_account_config_claim',
			},
			financial_account_transactions: {
				$ref: 'connect_embedded_financial_account_transactions_config_claim',
			},
			instant_payouts_promotion: {
				$ref: 'connect_embedded_instant_payouts_promotion_config',
			},
			issuing_card: { $ref: 'connect_embedded_issuing_card_config_claim' },
			issuing_cards_list: {
				$ref: 'connect_embedded_issuing_cards_list_config_claim',
			},
			notification_banner: {
				$ref: 'connect_embedded_notification_banner_config',
			},
			payment_details: { $ref: 'connect_embedded_payments_config_claim' },
			payment_disputes: { $ref: 'connect_embedded_payment_disputes_config' },
			payment_method_settings: {
				$ref: 'connect_embedded_payment_method_settings_config_claim',
			},
			payments: { $ref: 'connect_embedded_payments_config_claim' },
			payout_details: { $ref: 'connect_embedded_base_config_claim' },
			payout_reconciliation_report: {
				$ref: 'connect_embedded_base_config_claim',
			},
			payouts: { $ref: 'connect_embedded_payouts_config' },
			payouts_list: { $ref: 'connect_embedded_base_config_claim' },
			reporting_chart: { $ref: 'connect_embedded_base_config' },
			tax_registrations: { $ref: 'connect_embedded_base_config_claim' },
			tax_settings: { $ref: 'connect_embedded_base_config_claim' },
			terminal_hardware_orders: { $ref: 'connect_embedded_base_config' },
			terminal_hardware_shop: { $ref: 'connect_embedded_base_config' },
		},
	}),
	connect_embedded_base_config: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_base_features' },
		},
	}),
	connect_embedded_base_config_claim: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_base_features' },
		},
	}),
	connect_embedded_base_features: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	connect_embedded_disputes_list_config: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_disputes_list_features' },
		},
	}),
	connect_embedded_disputes_list_features: () => ({
		type: 'object',
		description: '',
		required: [
			'capture_payments',
			'destination_on_behalf_of_charge_management',
			'dispute_management',
			'refund_management',
			'smart_disputes_management',
		],
		properties: {
			capture_payments: {
				type: 'boolean',
				description:
					'Whether to allow capturing and cancelling payment intents. This is `true` by default.',
			},
			destination_on_behalf_of_charge_management: {
				type: 'boolean',
				description:
					'Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.',
			},
			dispute_management: {
				type: 'boolean',
				description:
					'Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.',
			},
			refund_management: {
				type: 'boolean',
				description:
					'Whether sending refunds is enabled. This is `true` by default.',
			},
			smart_disputes_management: {
				type: 'boolean',
				description:
					'Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.',
			},
		},
	}),
	connect_embedded_financial_account_config_claim: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_financial_account_features' },
		},
	}),
	connect_embedded_financial_account_features: () => ({
		type: 'object',
		description: '',
		required: [
			'disable_stripe_user_authentication',
			'external_account_collection',
			'send_money',
			'transfer_balance',
		],
		properties: {
			disable_stripe_user_authentication: {
				type: 'boolean',
				description:
					"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
			},
			external_account_collection: {
				type: 'boolean',
				description:
					'Whether external account collection is enabled. This feature can only be `false` for accounts where you’re responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.',
			},
			send_money: {
				type: 'boolean',
				description: 'Whether to allow sending money.',
			},
			transfer_balance: {
				type: 'boolean',
				description: 'Whether to allow transferring balance.',
			},
		},
	}),
	connect_embedded_financial_account_transactions_config_claim: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: {
				$ref: 'connect_embedded_financial_account_transactions_features',
			},
		},
	}),
	connect_embedded_financial_account_transactions_features: () => ({
		type: 'object',
		description: '',
		required: ['card_spend_dispute_management'],
		properties: {
			card_spend_dispute_management: {
				type: 'boolean',
				description: 'Whether to allow card spend dispute management features.',
			},
		},
	}),
	connect_embedded_instant_payouts_promotion_config: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_instant_payouts_promotion_features' },
		},
	}),
	connect_embedded_instant_payouts_promotion_features: () => ({
		type: 'object',
		description: '',
		required: [
			'disable_stripe_user_authentication',
			'external_account_collection',
			'instant_payouts',
		],
		properties: {
			disable_stripe_user_authentication: {
				type: 'boolean',
				description:
					"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
			},
			external_account_collection: {
				type: 'boolean',
				description:
					'Whether external account collection is enabled. This feature can only be `false` for accounts where you’re responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.',
			},
			instant_payouts: {
				type: 'boolean',
				description:
					'Whether to allow creation of instant payouts. The default value is `enabled` when Stripe is responsible for negative account balances, and `use_dashboard_rules` otherwise.',
			},
		},
	}),
	connect_embedded_issuing_card_config_claim: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_issuing_card_features' },
		},
	}),
	connect_embedded_issuing_card_features: () => ({
		type: 'object',
		description: '',
		required: [
			'card_management',
			'card_spend_dispute_management',
			'cardholder_management',
			'spend_control_management',
		],
		properties: {
			card_management: {
				type: 'boolean',
				description: 'Whether to allow card management features.',
			},
			card_spend_dispute_management: {
				type: 'boolean',
				description: 'Whether to allow card spend dispute management features.',
			},
			cardholder_management: {
				type: 'boolean',
				description: 'Whether to allow cardholder management features.',
			},
			spend_control_management: {
				type: 'boolean',
				description: 'Whether to allow spend control management features.',
			},
		},
	}),
	connect_embedded_issuing_cards_list_config_claim: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_issuing_cards_list_features' },
		},
	}),
	connect_embedded_issuing_cards_list_features: () => ({
		type: 'object',
		description: '',
		required: [
			'card_management',
			'card_spend_dispute_management',
			'cardholder_management',
			'disable_stripe_user_authentication',
			'spend_control_management',
		],
		properties: {
			card_management: {
				type: 'boolean',
				description: 'Whether to allow card management features.',
			},
			card_spend_dispute_management: {
				type: 'boolean',
				description: 'Whether to allow card spend dispute management features.',
			},
			cardholder_management: {
				type: 'boolean',
				description: 'Whether to allow cardholder management features.',
			},
			disable_stripe_user_authentication: {
				type: 'boolean',
				description:
					"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
			},
			spend_control_management: {
				type: 'boolean',
				description: 'Whether to allow spend control management features.',
			},
		},
	}),
	connect_embedded_notification_banner_config: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_notification_banner_features' },
		},
	}),
	connect_embedded_notification_banner_features: () => ({
		type: 'object',
		description: '',
		required: [
			'disable_stripe_user_authentication',
			'external_account_collection',
		],
		properties: {
			disable_stripe_user_authentication: {
				type: 'boolean',
				description:
					"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
			},
			external_account_collection: {
				type: 'boolean',
				description:
					'Whether external account collection is enabled. This feature can only be `false` for accounts where you’re responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.',
			},
		},
	}),
	connect_embedded_payment_disputes_config: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_payment_disputes_features' },
		},
	}),
	connect_embedded_payment_disputes_features: () => ({
		type: 'object',
		description: '',
		required: [
			'destination_on_behalf_of_charge_management',
			'dispute_management',
			'refund_management',
			'smart_disputes_management',
		],
		properties: {
			destination_on_behalf_of_charge_management: {
				type: 'boolean',
				description:
					'Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.',
			},
			dispute_management: {
				type: 'boolean',
				description:
					'Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.',
			},
			refund_management: {
				type: 'boolean',
				description:
					'Whether sending refunds is enabled. This is `true` by default.',
			},
			smart_disputes_management: {
				type: 'boolean',
				description:
					'Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.',
			},
		},
	}),
	connect_embedded_payment_method_settings_config_claim: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_payment_method_settings_features' },
		},
	}),
	connect_embedded_payment_method_settings_features: () => ({
		type: 'object',
		description: '',
		required: ['disable_stripe_user_authentication'],
		properties: {
			disable_stripe_user_authentication: {
				type: 'boolean',
				description:
					'Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. This is `false` by default.',
			},
		},
	}),
	connect_embedded_payments_config_claim: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_payments_features' },
		},
	}),
	connect_embedded_payments_features: () => ({
		type: 'object',
		description: '',
		required: [
			'capture_payments',
			'destination_on_behalf_of_charge_management',
			'dispute_management',
			'refund_management',
			'smart_disputes_management',
		],
		properties: {
			capture_payments: {
				type: 'boolean',
				description:
					'Whether to allow capturing and cancelling payment intents. This is `true` by default.',
			},
			destination_on_behalf_of_charge_management: {
				type: 'boolean',
				description:
					'Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.',
			},
			dispute_management: {
				type: 'boolean',
				description:
					'Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.',
			},
			refund_management: {
				type: 'boolean',
				description:
					'Whether sending refunds is enabled. This is `true` by default.',
			},
			smart_disputes_management: {
				type: 'boolean',
				description:
					'Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.',
			},
		},
	}),
	connect_embedded_payouts_config: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_payouts_features' },
		},
	}),
	connect_embedded_payouts_features: () => ({
		type: 'object',
		description: '',
		required: [
			'disable_stripe_user_authentication',
			'edit_payout_schedule',
			'external_account_collection',
			'instant_payouts',
			'standard_payouts',
		],
		properties: {
			disable_stripe_user_authentication: {
				type: 'boolean',
				description:
					"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
			},
			edit_payout_schedule: {
				type: 'boolean',
				description:
					'Whether to allow payout schedule to be changed. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.',
			},
			external_account_collection: {
				type: 'boolean',
				description:
					'Whether external account collection is enabled. This feature can only be `false` for accounts where you’re responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.',
			},
			instant_payouts: {
				type: 'boolean',
				description:
					'Whether to allow creation of instant payouts. The default value is `enabled` when Stripe is responsible for negative account balances, and `use_dashboard_rules` otherwise.',
			},
			standard_payouts: {
				type: 'boolean',
				description:
					'Whether to allow creation of standard payouts. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.',
			},
		},
	}),
	country_spec: () => ({
		type: 'object',
		description:
			"Stripe needs to collect certain pieces of information about each account created. These requirements can differ depending on the account's country. The Country Specs API makes these rules available to your integration. You can also view the information from this API call as [an online guide](https://docs.stripe.com/docs/connect/required-verification-information).",
		required: [
			'default_currency',
			'id',
			'object',
			'supported_bank_account_currencies',
			'supported_payment_currencies',
			'supported_payment_methods',
			'supported_transfer_countries',
			'verification_fields',
		],
		properties: {
			default_currency: {
				type: 'string',
				description:
					'The default currency for this country. This applies to both payment methods and bank accounts.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description:
					'Unique identifier for the object. Represented as the ISO country code for this country.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['country_spec'],
			},
			supported_bank_account_currencies: {
				type: 'object',
				description:
					'Currencies that can be accepted in the specific country (for transfers).',
				additionalProperties: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			supported_payment_currencies: {
				type: 'array',
				description:
					'Currencies that can be accepted in the specified country (for payments).',
				items: { type: 'string', maxLength: 5000 },
			},
			supported_payment_methods: {
				type: 'array',
				description:
					'Payment methods available in the specified country. You may need to enable some payment methods (e.g., [ACH](https://stripe.com/docs/ach)) on your account before they appear in this list. The `stripe` payment method refers to [charging through your platform](https://stripe.com/docs/connect/destination-charges).',
				items: { type: 'string', maxLength: 5000 },
			},
			supported_transfer_countries: {
				type: 'array',
				description:
					'Countries that can accept transfers from the specified country.',
				items: { type: 'string', maxLength: 5000 },
			},
			verification_fields: { $ref: 'country_spec_verification_fields' },
		},
	}),
	country_spec_verification_field_details: () => ({
		type: 'object',
		description: '',
		required: ['additional', 'minimum'],
		properties: {
			additional: {
				type: 'array',
				description:
					'Additional fields which are only required for some users.',
				items: { type: 'string', maxLength: 5000 },
			},
			minimum: {
				type: 'array',
				description: 'Fields which every account must eventually provide.',
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	country_spec_verification_fields: () => ({
		type: 'object',
		description: '',
		required: ['company', 'individual'],
		properties: {
			company: { $ref: 'country_spec_verification_field_details' },
			individual: { $ref: 'country_spec_verification_field_details' },
		},
	}),
	coupon: () => ({
		type: 'object',
		description:
			"A coupon defines a fixed or custom discount. Fixed discounts take a percentage or amount off, while [custom coupons](https://docs.stripe.com/billing/subscriptions/script-coupons) use scripts to calculate discounts dynamically for subscriptions and invoices. You can apply coupons to customers' [subscriptions](https://docs.stripe.com/api#subscriptions), [invoices](https://docs.stripe.com/api#invoices), [Checkout Sessions](https://docs.stripe.com/api/checkout/sessions), [quotes](https://docs.stripe.com/api#quotes), and other supported billing objects. The optional...",
		required: [
			'amount_off',
			'created',
			'currency',
			'duration',
			'duration_in_months',
			'id',
			'livemode',
			'max_redemptions',
			'metadata',
			'name',
			'object',
			'percent_off',
			'redeem_by',
			'times_redeemed',
			'valid',
		],
		properties: {
			amount_off: {
				type: 'integer',
				nullable: true,
				description:
					'Amount (in the `currency` specified) that will be taken off the subtotal of any invoices for this customer.',
			},
			applies_to: { $ref: 'coupon_applies_to' },
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				nullable: true,
				description:
					'If `amount_off` has been set, the three-letter [ISO code for the currency](https://stripe.com/docs/currencies) of the amount to take off.',
			},
			currency_options: {
				type: 'object',
				description:
					'Coupons defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).',
				additionalProperties: { $ref: 'coupon_currency_option' },
			},
			duration: {
				type: 'string',
				description:
					'One of `forever`, `once`, or `repeating`. Describes how long a customer who applies this coupon will get the discount.',
				enum: ['forever', 'once', 'repeating'],
			},
			duration_in_months: {
				type: 'integer',
				nullable: true,
				description:
					'If `duration` is `repeating`, the number of months the coupon applies. Null if coupon `duration` is `forever` or `once`.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			max_redemptions: {
				type: 'integer',
				nullable: true,
				description:
					'Maximum number of times this coupon can be redeemed, in total, across all customers, before it is no longer valid.',
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			name: {
				type: 'string',
				nullable: true,
				description:
					'Name of the coupon displayed to customers on for instance invoices or receipts.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['coupon'],
			},
			percent_off: {
				type: 'number',
				nullable: true,
				description:
					'Percent that will be taken off the subtotal of any invoices for this customer for the duration of the coupon. For example, a coupon with percent_off of 50 will make a $ (or local equivalent)100 invoice $ (or local equivalent)50 instead.',
			},
			redeem_by: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'Date after which the coupon can no longer be redeemed.',
			},
			times_redeemed: {
				type: 'integer',
				description:
					'Number of times this coupon has been applied to a customer.',
			},
			valid: {
				type: 'boolean',
				description:
					'Taking account of the above properties, whether this coupon can still be applied to a customer.',
			},
		},
	}),
	coupon_applies_to: () => ({
		type: 'object',
		description: '',
		required: ['products'],
		properties: {
			products: {
				type: 'array',
				description: 'A list of product IDs this coupon applies to',
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	coupon_currency_option: () => ({
		type: 'object',
		description: '',
		required: ['amount_off'],
		properties: {
			amount_off: {
				type: 'integer',
				description:
					'Amount (in the `currency` specified) that will be taken off the subtotal of any invoices for this customer.',
			},
		},
	}),
	credit_balance: () => ({
		type: 'object',
		description: '',
		required: ['available_balance', 'ledger_balance'],
		properties: {
			available_balance: { $ref: 'billing_credit_grants_resource_amount' },
			ledger_balance: { $ref: 'billing_credit_grants_resource_amount' },
		},
	}),
	credit_note: () => ({
		type: 'object',
		description:
			"Issue a credit note to adjust an invoice's amount after the invoice is finalized. Related guide: [Credit notes](https://docs.stripe.com/billing/invoices/credit-notes)",
		required: [
			'amount',
			'amount_shipping',
			'created',
			'currency',
			'customer',
			'customer_account',
			'customer_balance_transaction',
			'discount_amount',
			'discount_amounts',
			'effective_at',
			'id',
			'invoice',
			'lines',
			'livemode',
			'memo',
			'metadata',
			'number',
			'object',
			'out_of_band_amount',
			'pdf',
			'post_payment_amount',
			'pre_payment_amount',
			'pretax_credit_amounts',
			'reason',
			'refunds',
			'shipping_cost',
			'status',
			'subtotal',
			'subtotal_excluding_tax',
			'total',
			'total_excluding_tax',
			'total_taxes',
			'type',
			'voided_at',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The integer amount in cents (or local equivalent) representing the total amount of the credit note, including tax.',
			},
			amount_shipping: {
				type: 'integer',
				description: 'This is the sum of all the shipping amounts.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			customer: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded customer or deleted_customer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'ID of the customer.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description: 'ID of the account representing the customer.',
				maxLength: 5000,
			},
			customer_balance_transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded customer_balance_transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'Customer balance transaction related to this credit note.',
			},
			discount_amount: {
				type: 'integer',
				description:
					'The integer amount in cents (or local equivalent) representing the total amount of discount that was credited.',
			},
			discount_amounts: {
				type: 'array',
				description:
					'The aggregate amounts calculated per discount for all line items.',
				items: { $ref: 'discounts_resource_discount_amount' },
			},
			effective_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					"The date when this credit note is in effect. Same as `created` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the credit note PDF.",
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			invoice: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded invoice object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'ID of the invoice.',
			},
			lines: {
				type: 'object',
				description: 'Line items that make up the credit note',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'credit_note_line_item' },
					},
					has_more: {
						type: 'boolean',
						description:
							'True if this list has another page of items after this one that can be fetched.',
					},
					object: {
						type: 'string',
						description:
							"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
						enum: ['list'],
					},
					url: {
						type: 'string',
						description: 'The URL where this list can be accessed.',
						maxLength: 5000,
					},
				},
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			memo: {
				type: 'string',
				nullable: true,
				description:
					'Customer-facing text that appears on the credit note PDF.',
				maxLength: 5000,
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			number: {
				type: 'string',
				description:
					'A unique number that identifies this particular credit note and appears on the PDF of the credit note and its associated invoice.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['credit_note'],
			},
			out_of_band_amount: {
				type: 'integer',
				nullable: true,
				description: 'Amount that was credited outside of Stripe.',
			},
			pdf: {
				type: 'string',
				description: 'The link to download the PDF of the credit note.',
				maxLength: 5000,
			},
			post_payment_amount: {
				type: 'integer',
				description:
					"The amount of the credit note that was refunded to the customer, credited to the customer's balance, credited outside of Stripe, or any combination thereof.",
			},
			pre_payment_amount: {
				type: 'integer',
				description:
					"The amount of the credit note by which the invoice's `amount_remaining` and `amount_due` were reduced.",
			},
			pretax_credit_amounts: {
				type: 'array',
				description:
					'The pretax credit amounts (ex: discount, credit grants, etc) for all line items.',
				items: { $ref: 'credit_notes_pretax_credit_amount' },
			},
			reason: {
				type: 'string',
				nullable: true,
				description:
					'Reason for issuing this credit note, one of `duplicate`, `fraudulent`, `order_change`, or `product_unsatisfactory`',
				enum: [
					'duplicate',
					'fraudulent',
					'order_change',
					'product_unsatisfactory',
				],
			},
			refunds: {
				type: 'array',
				description: 'Refunds related to this credit note.',
				items: { $ref: 'credit_note_refund' },
			},
			shipping_cost: {
				nullable: true,
				description:
					'The details of the cost of shipping, including the ShippingRate applied to the invoice.',
				anyOf: [{ $ref: 'invoices_resource_shipping_cost' }],
			},
			status: {
				type: 'string',
				description:
					'Status of this credit note, one of `issued` or `void`. Learn more about [voiding credit notes](https://docs.stripe.com/billing/invoices/credit-notes#voiding).',
				enum: ['issued', 'void'],
			},
			subtotal: {
				type: 'integer',
				description:
					'The integer amount in cents (or local equivalent) representing the amount of the credit note, excluding exclusive tax and invoice level discounts.',
			},
			subtotal_excluding_tax: {
				type: 'integer',
				nullable: true,
				description:
					'The integer amount in cents (or local equivalent) representing the amount of the credit note, excluding all tax and invoice level discounts.',
			},
			total: {
				type: 'integer',
				description:
					'The integer amount in cents (or local equivalent) representing the total amount of the credit note, including tax and all discount.',
			},
			total_excluding_tax: {
				type: 'integer',
				nullable: true,
				description:
					'The integer amount in cents (or local equivalent) representing the total amount of the credit note, excluding tax, but including discounts.',
			},
			total_taxes: {
				type: 'array',
				nullable: true,
				description: 'The aggregate tax information for all line items.',
				items: { $ref: 'billing_bill_resource_invoicing_taxes_tax' },
			},
			type: {
				type: 'string',
				description:
					'Type of this credit note, one of `pre_payment` or `post_payment`. A `pre_payment` credit note means it was issued when the invoice was open. A `post_payment` credit note means it was issued when the invoice was paid.',
				enum: ['mixed', 'post_payment', 'pre_payment'],
			},
			voided_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'The time that the credit note was voided.',
			},
		},
	}),
	credit_note_line_item: () => ({
		type: 'object',
		description: 'The credit note line item object',
		required: [
			'amount',
			'description',
			'discount_amount',
			'discount_amounts',
			'id',
			'livemode',
			'metadata',
			'object',
			'pretax_credit_amounts',
			'quantity',
			'tax_rates',
			'taxes',
			'type',
			'unit_amount',
			'unit_amount_decimal',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The integer amount in cents (or local equivalent) representing the gross amount being credited for this line item, excluding (exclusive) tax and discounts.',
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'Description of the item being credited.',
				maxLength: 5000,
			},
			discount_amount: {
				type: 'integer',
				description:
					'The integer amount in cents (or local equivalent) representing the discount being credited for this line item.',
			},
			discount_amounts: {
				type: 'array',
				description:
					'The amount of discount calculated per discount for this line item',
				items: { $ref: 'discounts_resource_discount_amount' },
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			invoice_line_item: {
				type: 'string',
				description: 'ID of the invoice line item being credited',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['credit_note_line_item'],
			},
			pretax_credit_amounts: {
				type: 'array',
				description:
					'The pretax credit amounts (ex: discount, credit grants, etc) for this line item.',
				items: { $ref: 'credit_notes_pretax_credit_amount' },
			},
			quantity: {
				type: 'integer',
				nullable: true,
				description: 'The number of units of product being credited.',
			},
			tax_rates: {
				type: 'array',
				description: 'The tax rates which apply to the line item.',
				items: { $ref: 'tax_rate' },
			},
			taxes: {
				type: 'array',
				nullable: true,
				description: 'The tax information of the line item.',
				items: { $ref: 'billing_bill_resource_invoicing_taxes_tax' },
			},
			type: {
				type: 'string',
				description:
					'The type of the credit note line item, one of `invoice_line_item` or `custom_line_item`. When the type is `invoice_line_item` there is an additional `invoice_line_item` property on the resource the value of which is the id of the credited line item on the invoice.',
				enum: ['custom_line_item', 'invoice_line_item'],
			},
			unit_amount: {
				type: 'integer',
				nullable: true,
				description: 'The cost of each unit of product being credited.',
			},
			unit_amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'Same as `unit_amount`, but contains a decimal value with at most 12 decimal places.',
			},
		},
	}),
	credit_note_refund: () => ({
		type: 'object',
		description: '',
		required: ['amount_refunded', 'payment_record_refund', 'refund', 'type'],
		properties: {
			amount_refunded: {
				type: 'integer',
				description:
					'Amount of the refund that applies to this credit note, in cents (or local equivalent).',
			},
			payment_record_refund: {
				nullable: true,
				description:
					'The PaymentRecord refund details associated with this credit note refund.',
				anyOf: [{ $ref: 'credit_notes_payment_record_refund' }],
			},
			refund: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded refund object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'ID of the refund.',
			},
			type: {
				type: 'string',
				nullable: true,
				description:
					'Type of the refund, one of `refund` or `payment_record_refund`.',
				enum: ['payment_record_refund', 'refund'],
			},
		},
	}),
	credit_notes_payment_record_refund: () => ({
		type: 'object',
		description: '',
		required: ['payment_record', 'refund_group'],
		properties: {
			payment_record: {
				type: 'string',
				description: 'ID of the payment record.',
				maxLength: 5000,
			},
			refund_group: {
				type: 'string',
				description: 'ID of the refund group.',
				maxLength: 5000,
			},
		},
	}),
	credit_notes_pretax_credit_amount: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'type'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The amount, in cents (or local equivalent), of the pretax credit amount.',
			},
			credit_balance_transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded billing.credit_balance_transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The credit balance transaction that was applied to get this pretax credit amount.',
			},
			discount: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded discount or deleted_discount object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The discount that was applied to get this pretax credit amount.',
			},
			type: {
				type: 'string',
				description: 'Type of the pretax credit amount referenced.',
				enum: ['credit_balance_transaction', 'discount'],
			},
		},
	}),
	credited_items_invoice_line_items: () => ({
		type: 'object',
		description: '',
		required: ['invoice', 'invoice_line_items'],
		properties: {
			invoice: {
				type: 'string',
				description: 'The invoice id for the debited line item(s).',
				maxLength: 5000,
			},
			invoice_line_items: {
				type: 'array',
				description:
					'IDs of the debited invoice line item(s) on the invoice that correspond to the credit proration.',
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	currency_option: () => ({
		type: 'object',
		description: '',
		required: [
			'custom_unit_amount',
			'tax_behavior',
			'unit_amount',
			'unit_amount_decimal',
		],
		properties: {
			custom_unit_amount: {
				nullable: true,
				description:
					'When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.',
				anyOf: [{ $ref: 'custom_unit_amount' }],
			},
			tax_behavior: {
				type: 'string',
				nullable: true,
				description:
					'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
				enum: ['exclusive', 'inclusive', 'unspecified'],
			},
			tiers: {
				type: 'array',
				description:
					'Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.',
				items: { $ref: 'price_tier' },
			},
			unit_amount: {
				type: 'integer',
				nullable: true,
				description:
					'The unit amount in cents (or local equivalent) to be charged, represented as a whole integer if possible. Only set if `billing_scheme=per_unit`.',
			},
			unit_amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'The unit amount in cents (or local equivalent) to be charged, represented as a decimal string with at most 12 decimal places. Only set if `billing_scheme=per_unit`.',
			},
		},
	}),
	custom_logo: () => ({
		type: 'object',
		description: '',
		required: ['content_type', 'url'],
		properties: {
			content_type: {
				type: 'string',
				nullable: true,
				description:
					'Content type of the Dashboard-only CustomPaymentMethodType logo.',
				maxLength: 5000,
			},
			url: {
				type: 'string',
				description: 'URL of the Dashboard-only CustomPaymentMethodType logo.',
				maxLength: 5000,
			},
		},
	}),
	custom_unit_amount: () => ({
		type: 'object',
		description: '',
		required: ['maximum', 'minimum', 'preset'],
		properties: {
			maximum: {
				type: 'integer',
				nullable: true,
				description:
					'The maximum unit amount the customer can specify for this item.',
			},
			minimum: {
				type: 'integer',
				nullable: true,
				description:
					'The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.',
			},
			preset: {
				type: 'integer',
				nullable: true,
				description:
					'The starting unit amount which can be updated by the customer.',
			},
		},
	}),
	customer: () => ({
		type: 'object',
		description:
			'This object represents a customer of your business. Use it to [create recurring charges](https://docs.stripe.com/invoicing/customer), [save payment](https://docs.stripe.com/payments/save-during-payment) and contact information, and track payments that belong to the same customer.',
		required: [
			'created',
			'default_source',
			'description',
			'email',
			'id',
			'livemode',
			'object',
			'shipping',
		],
		properties: {
			address: {
				nullable: true,
				description: "The customer's billing address.",
				anyOf: [{ $ref: 'address' }],
			},
			balance: {
				type: 'integer',
				description:
					"The current balance, if any, that's stored on the customer in their default currency. If negative, the customer has credit to apply to their next invoice. If positive, the customer has an amount owed that's added to their next invoice. The balance only considers amounts that Stripe hasn't successfully applied to any invoice. It doesn't reflect unpaid invoices. This balance is only taken into account after invoices finalize. For multi-currency balances, see [invoice_credit_balance](https://docs.stripe.com/api/customers/object#customer_object-invoice_credit_balance).",
			},
			business_name: {
				type: 'string',
				description: "The customer's business name.",
				maxLength: 150,
			},
			cash_balance: {
				nullable: true,
				description:
					'The current funds being held by Stripe on behalf of the customer. You can apply these funds towards payment intents when the source is "cash_balance". The `settings[reconciliation_mode]` field describes if these funds apply to these payment intents manually or automatically.',
				anyOf: [{ $ref: 'cash_balance' }],
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				nullable: true,
				description:
					'Three-letter [ISO code for the currency](https://stripe.com/docs/currencies) the customer can be charged in for recurring billing purposes.',
				maxLength: 5000,
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'The ID of an Account representing a customer. You can use this ID with any v1 API that accepts a customer_account parameter.',
				maxLength: 5000,
			},
			default_source: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_source object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'ID of the default payment source for the customer. If you use payment methods created through the PaymentMethods API, see the [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) field instead.',
			},
			delinquent: {
				type: 'boolean',
				nullable: true,
				description:
					"Tracks the most recent state change on any invoice belonging to the customer. Paying an invoice or marking it uncollectible via the API will set this field to false. An automatic payment failure or passing the `invoice.due_date` will set this field to `true`. If an invoice becomes uncollectible by [dunning](https://docs.stripe.com/billing/automatic-collection), `delinquent` doesn't reset to `false`. If you care whether the customer has paid their most recent subscription invoice, use `subscription.status` instead. Paying or marking uncollectible any customer invoice regardless of whether...",
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			discount: {
				nullable: true,
				description:
					'Describes the current discount active on the customer, if there is one.',
				anyOf: [{ $ref: 'discount' }],
			},
			email: {
				type: 'string',
				nullable: true,
				description: "The customer's email address.",
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			individual_name: {
				type: 'string',
				description: "The customer's individual name.",
				maxLength: 150,
			},
			invoice_credit_balance: {
				type: 'object',
				description:
					"The current multi-currency balances, if any, that's stored on the customer. If positive in a currency, the customer has a credit to apply to their next invoice denominated in that currency. If negative, the customer has an amount owed that's added to their next invoice denominated in that currency. These balances don't apply to unpaid invoices. They solely track amounts that Stripe hasn't successfully applied to any invoice. Stripe only applies a balance in a specific currency to an invoice after that invoice (which is in the same currency) finalizes.",
				additionalProperties: { type: 'integer' },
			},
			invoice_prefix: {
				type: 'string',
				nullable: true,
				description:
					'The prefix for the customer used to generate unique invoice numbers.',
				maxLength: 5000,
			},
			invoice_settings: { $ref: 'invoice_setting_customer_setting' },
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			name: {
				type: 'string',
				nullable: true,
				description: "The customer's full name or business name.",
				maxLength: 5000,
			},
			next_invoice_sequence: {
				type: 'integer',
				description:
					"The suffix of the customer's next invoice number (for example, 0001). When the account uses account level sequencing, this parameter is ignored in API requests and the field omitted in API responses.",
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['customer'],
			},
			phone: {
				type: 'string',
				nullable: true,
				description: "The customer's phone number.",
				maxLength: 5000,
			},
			preferred_locales: {
				type: 'array',
				nullable: true,
				description:
					"The customer's preferred locales (languages), ordered by preference.",
				items: { type: 'string', maxLength: 5000 },
			},
			shipping: {
				nullable: true,
				description:
					'Mailing and shipping address for the customer. Appears on invoices emailed to this customer.',
				anyOf: [{ $ref: 'shipping' }],
			},
			sources: {
				type: 'object',
				description: "The customer's payment sources, if any.",
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'payment_source' },
					},
					has_more: {
						type: 'boolean',
						description:
							'True if this list has another page of items after this one that can be fetched.',
					},
					object: {
						type: 'string',
						description:
							"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
						enum: ['list'],
					},
					url: {
						type: 'string',
						description: 'The URL where this list can be accessed.',
						maxLength: 5000,
					},
				},
			},
			subscriptions: {
				type: 'object',
				description: "The customer's current subscriptions, if any.",
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'subscription' },
					},
					has_more: {
						type: 'boolean',
						description:
							'True if this list has another page of items after this one that can be fetched.',
					},
					object: {
						type: 'string',
						description:
							"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
						enum: ['list'],
					},
					url: {
						type: 'string',
						description: 'The URL where this list can be accessed.',
						maxLength: 5000,
					},
				},
			},
			tax: { $ref: 'customer_tax' },
			tax_exempt: {
				type: 'string',
				nullable: true,
				description:
					'Describes the customer\'s tax exemption status, which is `none`, `exempt`, or `reverse`. When set to `reverse`, invoice and receipt PDFs include the following text: **"Reverse charge"**.',
				enum: ['exempt', 'none', 'reverse'],
			},
			tax_ids: {
				type: 'object',
				description: "The customer's tax IDs.",
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'tax_id' },
					},
					has_more: {
						type: 'boolean',
						description:
							'True if this list has another page of items after this one that can be fetched.',
					},
					object: {
						type: 'string',
						description:
							"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
						enum: ['list'],
					},
					url: {
						type: 'string',
						description: 'The URL where this list can be accessed.',
						maxLength: 5000,
					},
				},
			},
			test_clock: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded test_helpers.test_clock object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'ID of the test clock that this customer belongs to.',
			},
		},
	}),
	customer_acceptance: () => ({
		type: 'object',
		description: '',
		required: ['accepted_at', 'type'],
		properties: {
			accepted_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'The time that the customer accepts the mandate.',
			},
			offline: { $ref: 'offline_acceptance' },
			online: { $ref: 'online_acceptance' },
			type: {
				type: 'string',
				description:
					'The mandate includes the type of customer acceptance information, such as: `online` or `offline`.',
				enum: ['offline', 'online'],
			},
		},
	}),
	customer_balance_customer_balance_settings: () => ({
		type: 'object',
		description: '',
		required: ['reconciliation_mode', 'using_merchant_default'],
		properties: {
			reconciliation_mode: {
				type: 'string',
				description:
					'The configuration for how funds that land in the customer cash balance are reconciled.',
				enum: ['automatic', 'manual'],
			},
			using_merchant_default: {
				type: 'boolean',
				description:
					"A flag to indicate if reconciliation mode returned is the user's default or is specific to this customer cash balance",
			},
		},
	}),
	customer_balance_resource_cash_balance_transaction_resource_adjusted_for_overdraft:
		() => ({
			type: 'object',
			description: '',
			required: ['balance_transaction', 'linked_transaction'],
			properties: {
				balance_transaction: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded balance_transaction object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
					description:
						'The [Balance Transaction](https://docs.stripe.com/api/balance_transactions/object) that corresponds to funds taken out of your Stripe balance.',
				},
				linked_transaction: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded customer_cash_balance_transaction object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
					description:
						'The [Cash Balance Transaction](https://docs.stripe.com/api/cash_balance_transactions/object) that brought the customer balance negative, triggering the clawback of funds.',
				},
			},
		}),
	customer_balance_resource_cash_balance_transaction_resource_applied_to_payment_transaction:
		() => ({
			type: 'object',
			description: '',
			required: ['payment_intent'],
			properties: {
				payment_intent: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded payment_intent object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
					description:
						'The [Payment Intent](https://docs.stripe.com/api/payment_intents/object) that funds were applied to.',
				},
			},
		}),
	customer_balance_resource_cash_balance_transaction_resource_funded_transaction:
		() => ({
			type: 'object',
			description: '',
			required: ['bank_transfer'],
			properties: {
				bank_transfer: {
					$ref: 'customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer',
				},
			},
		}),
	customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer:
		() => ({
			type: 'object',
			description: '',
			required: ['reference', 'type'],
			properties: {
				eu_bank_transfer: {
					$ref: 'customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_eu_bank_transfer',
				},
				gb_bank_transfer: {
					$ref: 'customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_gb_bank_transfer',
				},
				jp_bank_transfer: {
					$ref: 'customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_jp_bank_transfer',
				},
				reference: {
					type: 'string',
					nullable: true,
					description:
						'The user-supplied reference field on the bank transfer.',
					maxLength: 5000,
				},
				type: {
					type: 'string',
					description:
						'The funding method type used to fund the customer balance. Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.',
					enum: [
						'eu_bank_transfer',
						'gb_bank_transfer',
						'jp_bank_transfer',
						'mx_bank_transfer',
						'us_bank_transfer',
					],
				},
				us_bank_transfer: {
					$ref: 'customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_us_bank_transfer',
				},
			},
		}),
	customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_eu_bank_transfer:
		() => ({
			type: 'object',
			description: '',
			required: ['bic', 'iban_last4', 'sender_name'],
			properties: {
				bic: {
					type: 'string',
					nullable: true,
					description: 'The BIC of the bank of the sender of the funding.',
					maxLength: 5000,
				},
				iban_last4: {
					type: 'string',
					nullable: true,
					description:
						'The last 4 digits of the IBAN of the sender of the funding.',
					maxLength: 5000,
				},
				sender_name: {
					type: 'string',
					nullable: true,
					description:
						'The full name of the sender, as supplied by the sending bank.',
					maxLength: 5000,
				},
			},
		}),
	customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_gb_bank_transfer:
		() => ({
			type: 'object',
			description: '',
			required: ['account_number_last4', 'sender_name', 'sort_code'],
			properties: {
				account_number_last4: {
					type: 'string',
					nullable: true,
					description:
						'The last 4 digits of the account number of the sender of the funding.',
					maxLength: 5000,
				},
				sender_name: {
					type: 'string',
					nullable: true,
					description:
						'The full name of the sender, as supplied by the sending bank.',
					maxLength: 5000,
				},
				sort_code: {
					type: 'string',
					nullable: true,
					description: 'The sort code of the bank of the sender of the funding',
					maxLength: 5000,
				},
			},
		}),
	customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_jp_bank_transfer:
		() => ({
			type: 'object',
			description: '',
			required: ['sender_bank', 'sender_branch', 'sender_name'],
			properties: {
				sender_bank: {
					type: 'string',
					nullable: true,
					description: 'The name of the bank of the sender of the funding.',
					maxLength: 5000,
				},
				sender_branch: {
					type: 'string',
					nullable: true,
					description:
						'The name of the bank branch of the sender of the funding.',
					maxLength: 5000,
				},
				sender_name: {
					type: 'string',
					nullable: true,
					description:
						'The full name of the sender, as supplied by the sending bank.',
					maxLength: 5000,
				},
			},
		}),
	customer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_us_bank_transfer:
		() => ({
			type: 'object',
			description: '',
			required: ['sender_name'],
			properties: {
				network: {
					type: 'string',
					description: 'The banking network used for this funding.',
					enum: ['ach', 'domestic_wire_us', 'fednow', 'rtp', 'swift'],
				},
				sender_name: {
					type: 'string',
					nullable: true,
					description:
						'The full name of the sender, as supplied by the sending bank.',
					maxLength: 5000,
				},
			},
		}),
	customer_balance_resource_cash_balance_transaction_resource_refunded_from_payment_transaction:
		() => ({
			type: 'object',
			description: '',
			required: ['refund'],
			properties: {
				refund: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded refund object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
					description:
						"The [Refund](https://docs.stripe.com/api/refunds/object) that moved these funds into the customer's cash balance.",
				},
			},
		}),
	customer_balance_resource_cash_balance_transaction_resource_transferred_to_balance:
		() => ({
			type: 'object',
			description: '',
			required: ['balance_transaction'],
			properties: {
				balance_transaction: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded balance_transaction object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
					description:
						'The [Balance Transaction](https://docs.stripe.com/api/balance_transactions/object) that corresponds to funds transferred to your Stripe balance.',
				},
			},
		}),
	customer_balance_resource_cash_balance_transaction_resource_unapplied_from_payment_transaction:
		() => ({
			type: 'object',
			description: '',
			required: ['payment_intent'],
			properties: {
				payment_intent: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded payment_intent object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
					description:
						'The [Payment Intent](https://docs.stripe.com/api/payment_intents/object) that funds were unapplied from.',
				},
			},
		}),
	customer_balance_transaction: () => ({
		type: 'object',
		description:
			"Each customer has a [Balance](https://docs.stripe.com/api/customers/object#customer_object-balance) value, which denotes a debit or credit that's automatically applied to their next invoice upon finalization. You may modify the value directly by using the [update customer API](https://docs.stripe.com/api/customers/update), or by creating a Customer Balance Transaction, which increments or decrements the customer's `balance` by the specified `amount`. Related guide: [Customer balance](https://docs.stripe.com/billing/customer/balance)",
		required: [
			'amount',
			'checkout_session',
			'created',
			'credit_note',
			'currency',
			'customer',
			'customer_account',
			'description',
			'ending_balance',
			'id',
			'invoice',
			'livemode',
			'metadata',
			'object',
			'type',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					"The amount of the transaction. A negative value is a credit for the customer's balance, and a positive value is a debit to the customer's `balance`.",
			},
			checkout_session: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded checkout.session object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the checkout session (if any) that created the transaction.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			credit_note: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded credit_note object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the credit note (if any) related to the transaction.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			customer: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded customer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The ID of the customer the transaction belongs to.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'The ID of an Account representing a customer that the transaction belongs to.',
				maxLength: 5000,
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			ending_balance: {
				type: 'integer',
				description:
					"The customer's `balance` after the transaction was applied. A negative value decreases the amount due on the customer's next invoice. A positive value increases the amount due on the customer's next invoice.",
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			invoice: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded invoice object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the invoice (if any) related to the transaction.',
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['customer_balance_transaction'],
			},
			type: {
				type: 'string',
				description:
					'Transaction type: `adjustment`, `applied_to_invoice`, `credit_note`, `initial`, `invoice_overpaid`, `invoice_too_large`, `invoice_too_small`, `unspent_receiver_credit`, `unapplied_from_invoice`, `checkout_session_subscription_payment`, or `checkout_session_subscription_payment_canceled`. See the [Customer Balance page](https://docs.stripe.com/billing/customer/balance#types) to learn more about transaction types.',
				enum: [
					'adjustment',
					'applied_to_invoice',
					'checkout_session_subscription_payment',
					'checkout_session_subscription_payment_canceled',
					'credit_note',
					'initial',
					'invoice_overpaid',
					'invoice_too_large',
					'invoice_too_small',
					'migration',
					'unapplied_from_invoice',
					'unspent_receiver_credit',
				],
			},
		},
	}),
	customer_cash_balance_transaction: () => ({
		type: 'object',
		description:
			'Customers with certain payments enabled have a cash balance, representing funds that were paid by the customer to a merchant, but have not yet been allocated to a payment. Cash Balance Transactions represent when funds are moved into or out of this balance. This includes funding by the customer, allocation to payments, and refunds to the customer.',
		required: [
			'created',
			'currency',
			'customer',
			'customer_account',
			'ending_balance',
			'id',
			'livemode',
			'net_amount',
			'object',
			'type',
		],
		properties: {
			adjusted_for_overdraft: {
				$ref: 'customer_balance_resource_cash_balance_transaction_resource_adjusted_for_overdraft',
			},
			applied_to_payment: {
				$ref: 'customer_balance_resource_cash_balance_transaction_resource_applied_to_payment_transaction',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				maxLength: 5000,
			},
			customer: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded customer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The customer whose available cash balance changed as a result of this transaction.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'The ID of an Account representing a customer whose available cash balance changed as a result of this transaction.',
				maxLength: 5000,
			},
			ending_balance: {
				type: 'integer',
				description:
					'The total available cash balance for the specified currency after this transaction was applied. Represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
			},
			funded: {
				$ref: 'customer_balance_resource_cash_balance_transaction_resource_funded_transaction',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			net_amount: {
				type: 'integer',
				description:
					'The amount by which the cash balance changed, represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). A positive value represents funds being added to the cash balance, a negative value represents funds being removed from the cash balance.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['customer_cash_balance_transaction'],
			},
			refunded_from_payment: {
				$ref: 'customer_balance_resource_cash_balance_transaction_resource_refunded_from_payment_transaction',
			},
			transferred_to_balance: {
				$ref: 'customer_balance_resource_cash_balance_transaction_resource_transferred_to_balance',
			},
			type: {
				type: 'string',
				description:
					'The type of the cash balance transaction. New types may be added in future. See [Customer Balance](https://docs.stripe.com/payments/customer-balance#types) to learn more about these types.',
				enum: [
					'adjusted_for_overdraft',
					'applied_to_payment',
					'funded',
					'funding_reversed',
					'refunded_from_payment',
					'return_canceled',
					'return_initiated',
					'transferred_to_balance',
					'unapplied_from_payment',
				],
			},
			unapplied_from_payment: {
				$ref: 'customer_balance_resource_cash_balance_transaction_resource_unapplied_from_payment_transaction',
			},
		},
	}),
	customer_session: () => ({
		type: 'object',
		description:
			"A Customer Session allows you to grant Stripe's frontend SDKs (like Stripe.js) client-side access control over a Customer. Related guides: [Customer Session with the Payment Element](https://docs.stripe.com/payments/accept-a-payment-deferred?platform=web&type=payment#save-payment-methods), [Customer Session with the Pricing Table](https://docs.stripe.com/payments/checkout/pricing-table#customer-session), [Customer Session with the Buy Button](https://docs.stripe.com/payment-links/buy-button#pass-an-existing-customer).",
		required: [
			'client_secret',
			'created',
			'customer',
			'customer_account',
			'expires_at',
			'livemode',
			'object',
		],
		properties: {
			client_secret: {
				type: 'string',
				description:
					'The client secret of this Customer Session. Used on the client to set up secure access to the given `customer`. The client secret can be used to provide access to `customer` from your frontend. It should not be stored, logged, or exposed to anyone other than the relevant customer. Make sure that you have TLS enabled on any page that includes the client secret.',
				maxLength: 5000,
			},
			components: { $ref: 'customer_session_resource_components' },
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			customer: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded customer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The Customer the Customer Session was created for.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description: 'The Account that the Customer Session was created for.',
				maxLength: 5000,
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The timestamp at which this Customer Session will expire.',
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['customer_session'],
			},
		},
	}),
	customer_session_resource_components: () => ({
		type: 'object',
		description:
			'Configuration for the components supported by this Customer Session.',
		required: [
			'active_entitlements',
			'buy_button',
			'customer_portal',
			'customer_sheet',
			'mobile_payment_element',
			'payment_element',
			'pricing_table',
		],
		properties: {
			active_entitlements: {
				$ref: 'customer_session_resource_components_resource_active_entitlements',
			},
			buy_button: {
				$ref: 'customer_session_resource_components_resource_buy_button',
			},
			customer_portal: {
				$ref: 'customer_session_resource_components_resource_customer_portal',
			},
			customer_sheet: {
				$ref: 'customer_session_resource_components_resource_customer_sheet',
			},
			mobile_payment_element: {
				$ref: 'customer_session_resource_components_resource_mobile_payment_element',
			},
			payment_element: {
				$ref: 'customer_session_resource_components_resource_payment_element',
			},
			pricing_table: {
				$ref: 'customer_session_resource_components_resource_pricing_table',
			},
		},
	}),
	customer_session_resource_components_resource_active_entitlements: () => ({
		type: 'object',
		description:
			'This hash contains whether the active entitlements is enabled.',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the active entitlements is enabled.',
			},
		},
	}),
	customer_session_resource_components_resource_buy_button: () => ({
		type: 'object',
		description: 'This hash contains whether the buy button is enabled.',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the buy button is enabled.',
			},
		},
	}),
	customer_session_resource_components_resource_customer_portal: () => ({
		type: 'object',
		description: 'This hash contains whether the customer portal is enabled.',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the customer portal is enabled.',
			},
		},
	}),
	customer_session_resource_components_resource_customer_sheet: () => ({
		type: 'object',
		description:
			'This hash contains whether the customer sheet is enabled and the features it supports.',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the customer sheet is enabled.',
			},
			features: {
				nullable: true,
				description:
					'This hash defines whether the customer sheet supports certain features.',
				anyOf: [
					{
						$ref: 'customer_session_resource_components_resource_customer_sheet_resource_features',
					},
				],
			},
		},
	}),
	customer_session_resource_components_resource_customer_sheet_resource_features:
		() => ({
			type: 'object',
			description:
				'This hash contains the features the customer sheet supports.',
			required: [
				'payment_method_allow_redisplay_filters',
				'payment_method_remove',
			],
			properties: {
				payment_method_allow_redisplay_filters: {
					type: 'array',
					nullable: true,
					description:
						'A list of [`allow_redisplay`](https://docs.stripe.com/api/payment_methods/object#payment_method_object-allow_redisplay) values that controls which saved payment methods the customer sheet displays by filtering to only show payment methods with an `allow_redisplay` value that is present in this list. If not specified, defaults to ["always"]. In order to display all saved payment methods, specify ["always", "limited", "unspecified"].',
					items: { type: 'string', enum: ['always', 'limited', 'unspecified'] },
				},
				payment_method_remove: {
					type: 'string',
					nullable: true,
					description:
						'Controls whether the customer sheet displays the option to remove a saved payment method." Allowing buyers to remove their saved payment methods impacts subscriptions that depend on that payment method. Removing the payment method detaches the [`customer` object](https://docs.stripe.com/api/payment_methods/object#payment_method_object-customer) from that [PaymentMethod](https://docs.stripe.com/api/payment_methods).',
					enum: ['disabled', 'enabled'],
				},
			},
		}),
	customer_session_resource_components_resource_mobile_payment_element: () => ({
		type: 'object',
		description:
			'This hash contains whether the mobile payment element is enabled and the features it supports.',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the mobile payment element is enabled.',
			},
			features: {
				nullable: true,
				description:
					'This hash defines whether the mobile payment element supports certain features.',
				anyOf: [
					{
						$ref: 'customer_session_resource_components_resource_mobile_payment_element_resource_features',
					},
				],
			},
		},
	}),
	customer_session_resource_components_resource_mobile_payment_element_resource_features:
		() => ({
			type: 'object',
			description:
				'This hash contains the features the mobile payment element supports.',
			required: [
				'payment_method_allow_redisplay_filters',
				'payment_method_redisplay',
				'payment_method_remove',
				'payment_method_save',
				'payment_method_save_allow_redisplay_override',
			],
			properties: {
				payment_method_allow_redisplay_filters: {
					type: 'array',
					nullable: true,
					description:
						'A list of [`allow_redisplay`](https://docs.stripe.com/api/payment_methods/object#payment_method_object-allow_redisplay) values that controls which saved payment methods the mobile payment element displays by filtering to only show payment methods with an `allow_redisplay` value that is present in this list. If not specified, defaults to ["always"]. In order to display all saved payment methods, specify ["always", "limited", "unspecified"].',
					items: { type: 'string', enum: ['always', 'limited', 'unspecified'] },
				},
				payment_method_redisplay: {
					type: 'string',
					nullable: true,
					description:
						'Controls whether or not the mobile payment element shows saved payment methods.',
					enum: ['disabled', 'enabled'],
				},
				payment_method_remove: {
					type: 'string',
					nullable: true,
					description:
						'Controls whether the mobile payment element displays the option to remove a saved payment method." Allowing buyers to remove their saved payment methods impacts subscriptions that depend on that payment method. Removing the payment method detaches the [`customer` object](https://docs.stripe.com/api/payment_methods/object#payment_method_object-customer) from that [PaymentMethod](https://docs.stripe.com/api/payment_methods).',
					enum: ['disabled', 'enabled'],
				},
				payment_method_save: {
					type: 'string',
					nullable: true,
					description:
						"Controls whether the mobile payment element displays a checkbox offering to save a new payment method. If a customer checks the box, the [`allow_redisplay`](https://docs.stripe.com/api/payment_methods/object#payment_method_object-allow_redisplay) value on the PaymentMethod is set to `'always'` at confirmation time. For PaymentIntents, the [`setup_future_usage`](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-setup_future_usage) value is also set to the value defined in `payment_method_save_usage`.",
					enum: ['disabled', 'enabled'],
				},
				payment_method_save_allow_redisplay_override: {
					type: 'string',
					nullable: true,
					description:
						'Allows overriding the value of allow_override when saving a new payment method when payment_method_save is set to disabled. Use values: "always", "limited", or "unspecified". If not specified, defaults to `nil` (no override value).',
					enum: ['always', 'limited', 'unspecified'],
				},
			},
		}),
	customer_session_resource_components_resource_payment_element: () => ({
		type: 'object',
		description:
			'This hash contains whether the Payment Element is enabled and the features it supports.',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the Payment Element is enabled.',
			},
			features: {
				nullable: true,
				description:
					'This hash defines whether the Payment Element supports certain features.',
				anyOf: [
					{
						$ref: 'customer_session_resource_components_resource_payment_element_resource_features',
					},
				],
			},
		},
	}),
	customer_session_resource_components_resource_payment_element_resource_features:
		() => ({
			type: 'object',
			description:
				'This hash contains the features the Payment Element supports.',
			required: [
				'payment_method_allow_redisplay_filters',
				'payment_method_redisplay',
				'payment_method_redisplay_limit',
				'payment_method_remove',
				'payment_method_save',
				'payment_method_save_usage',
			],
			properties: {
				payment_method_allow_redisplay_filters: {
					type: 'array',
					description:
						'A list of [`allow_redisplay`](https://docs.stripe.com/api/payment_methods/object#payment_method_object-allow_redisplay) values that controls which saved payment methods the Payment Element displays by filtering to only show payment methods with an `allow_redisplay` value that is present in this list. If not specified, defaults to ["always"]. In order to display all saved payment methods, specify ["always", "limited", "unspecified"].',
					items: { type: 'string', enum: ['always', 'limited', 'unspecified'] },
				},
				payment_method_redisplay: {
					type: 'string',
					description:
						'Controls whether or not the Payment Element shows saved payment methods. This parameter defaults to `disabled`.',
					enum: ['disabled', 'enabled'],
				},
				payment_method_redisplay_limit: {
					type: 'integer',
					nullable: true,
					description:
						'Determines the max number of saved payment methods for the Payment Element to display. This parameter defaults to `3`. The maximum redisplay limit is `10`.',
				},
				payment_method_remove: {
					type: 'string',
					description:
						'Controls whether the Payment Element displays the option to remove a saved payment method. This parameter defaults to `disabled`. Allowing buyers to remove their saved payment methods impacts subscriptions that depend on that payment method. Removing the payment method detaches the [`customer` object](https://docs.stripe.com/api/payment_methods/object#payment_method_object-customer) from that [PaymentMethod](https://docs.stripe.com/api/payment_methods).',
					enum: ['disabled', 'enabled'],
				},
				payment_method_save: {
					type: 'string',
					description:
						"Controls whether the Payment Element displays a checkbox offering to save a new payment method. This parameter defaults to `disabled`. If a customer checks the box, the [`allow_redisplay`](https://docs.stripe.com/api/payment_methods/object#payment_method_object-allow_redisplay) value on the PaymentMethod is set to `'always'` at confirmation time. For PaymentIntents, the [`setup_future_usage`](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-setup_future_usage) value is also set to the value defined in `payment_method_save_usage`.",
					enum: ['disabled', 'enabled'],
				},
				payment_method_save_usage: {
					type: 'string',
					nullable: true,
					description:
						'When using PaymentIntents and the customer checks the save checkbox, this field determines the [`setup_future_usage`](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-setup_future_usage) value used to confirm the PaymentIntent. When using SetupIntents, directly configure the [`usage`](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-usage) value on SetupIntent creation.',
					enum: ['off_session', 'on_session'],
				},
			},
		}),
	customer_session_resource_components_resource_pricing_table: () => ({
		type: 'object',
		description: 'This hash contains whether the pricing table is enabled.',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the pricing table is enabled.',
			},
		},
	}),
	customer_tax: () => ({
		type: 'object',
		description: '',
		required: ['automatic_tax', 'ip_address', 'location', 'provider'],
		properties: {
			automatic_tax: {
				type: 'string',
				description:
					'Surfaces if automatic tax computation is possible given the current customer location information.',
				enum: [
					'failed',
					'not_collecting',
					'supported',
					'unrecognized_location',
				],
			},
			ip_address: {
				type: 'string',
				nullable: true,
				description:
					'A recent IP address of the customer used for tax reporting and tax location inference.',
				maxLength: 5000,
			},
			location: {
				nullable: true,
				description: 'The identified tax location of the customer.',
				anyOf: [{ $ref: 'customer_tax_location' }],
			},
			provider: {
				type: 'string',
				description:
					'The tax calculation provider used for location resolution. Defaults to `stripe` when not using a [third-party provider](https://docs.stripe.com/tax/third-party-apps).',
				enum: ['anrok', 'avalara', 'sphere', 'stripe'],
			},
		},
	}),
	customer_tax_location: () => ({
		type: 'object',
		description: '',
		required: ['country', 'source', 'state'],
		properties: {
			country: {
				type: 'string',
				description: 'The identified tax country of the customer.',
				maxLength: 5000,
			},
			source: {
				type: 'string',
				description: "The data source used to infer the customer's location.",
				enum: [
					'billing_address',
					'ip_address',
					'payment_method',
					'shipping_destination',
				],
			},
			state: {
				type: 'string',
				nullable: true,
				description:
					'The identified tax state, county, province, or region of the customer.',
				maxLength: 5000,
			},
		},
	}),
	deleted_account: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['account'],
			},
		},
	}),
	deleted_apple_pay_domain: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['apple_pay_domain'],
			},
		},
	}),
	deleted_bank_account: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			currency: {
				type: 'string',
				nullable: true,
				description:
					'Three-letter [ISO code for the currency](https://stripe.com/docs/payouts) paid out to the bank account.',
				maxLength: 5000,
			},
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['bank_account'],
			},
		},
	}),
	deleted_card: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			currency: {
				type: 'string',
				nullable: true,
				description:
					'Three-letter [ISO code for the currency](https://stripe.com/docs/payouts) paid out to the bank account.',
				maxLength: 5000,
			},
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['card'],
			},
		},
	}),
	deleted_coupon: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['coupon'],
			},
		},
	}),
	deleted_discount: () => ({
		type: 'object',
		description: '',
		required: [
			'checkout_session',
			'customer',
			'customer_account',
			'deleted',
			'id',
			'invoice',
			'invoice_item',
			'object',
			'promotion_code',
			'source',
			'start',
			'subscription',
			'subscription_item',
		],
		properties: {
			checkout_session: {
				type: 'string',
				nullable: true,
				description:
					'The Checkout session that this coupon is applied to, if it is applied to a particular session in payment mode. Not present for subscription mode.',
				maxLength: 5000,
			},
			customer: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded customer or deleted_customer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The ID of the customer associated with this discount.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the account representing the customer associated with this discount.',
				maxLength: 5000,
			},
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description:
					"The ID of the discount object. Discounts can't be fetched by ID. Use `expand[]=discounts` in API calls to expand discount IDs in an array.",
				maxLength: 5000,
			},
			invoice: {
				type: 'string',
				nullable: true,
				description:
					"The invoice that the discount's coupon was applied to, if it was applied directly to a particular invoice.",
				maxLength: 5000,
			},
			invoice_item: {
				type: 'string',
				nullable: true,
				description:
					"The invoice item `id` (or invoice line item `id` for invoice line items of type='subscription') that the discount's coupon was applied to, if it was applied directly to a particular invoice item or invoice line item.",
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['discount'],
			},
			promotion_code: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded promotion_code object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The promotion code applied to create this discount.',
			},
			source: { $ref: 'discount_source' },
			start: {
				type: 'integer',
				format: 'unix-time',
				description: 'Date that the coupon was applied.',
			},
			subscription: {
				type: 'string',
				nullable: true,
				description:
					'The subscription that this coupon is applied to, if it is applied to a particular subscription.',
				maxLength: 5000,
			},
			subscription_item: {
				type: 'string',
				nullable: true,
				description:
					'The subscription item that this coupon is applied to, if it is applied to a particular subscription item.',
				maxLength: 5000,
			},
		},
	}),
	deleted_external_account: () => ({
		anyOf: [{ $ref: 'deleted_bank_account' }, { $ref: 'deleted_card' }],
	}),
	deleted_invoice: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['invoice'],
			},
		},
	}),
	deleted_invoiceitem: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['invoiceitem'],
			},
		},
	}),
	deleted_payment_source: () => ({
		anyOf: [{ $ref: 'deleted_bank_account' }, { $ref: 'deleted_card' }],
	}),
	deleted_person: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['person'],
			},
		},
	}),
	deleted_plan: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['plan'],
			},
		},
	}),
	deleted_product: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['product'],
			},
		},
	}),
	deleted_product_feature: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['product_feature'],
			},
		},
	}),
	'deleted_radar.value_list': () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['radar.value_list'],
			},
		},
	}),
	'deleted_radar.value_list_item': () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['radar.value_list_item'],
			},
		},
	}),
	deleted_subscription_item: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['subscription_item'],
			},
		},
	}),
	deleted_tax_id: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['tax_id'],
			},
		},
	}),
	'deleted_terminal.configuration': () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['terminal.configuration'],
			},
		},
	}),
	'deleted_terminal.location': () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['terminal.location'],
			},
		},
	}),
	'deleted_terminal.reader': () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'device_type', 'id', 'object', 'serial_number'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			device_type: {
				type: 'string',
				description: 'Device type of the reader.',
				enum: [
					'bbpos_chipper2x',
					'bbpos_wisepad3',
					'bbpos_wisepos_e',
					'mobile_phone_reader',
					'simulated_stripe_s700',
					'simulated_stripe_s710',
					'simulated_stripe_t600',
					'simulated_verifone_m425',
					'simulated_verifone_p630',
					'simulated_verifone_ux700',
					'simulated_verifone_v660p',
					'simulated_wisepos_e',
					'stripe_m2',
					'stripe_s700',
					'stripe_s700_devkit',
					'stripe_s710',
					'stripe_s710_devkit',
					'stripe_t600',
					'stripe_t600_devkit',
					'verifone_P400',
					'verifone_m425',
					'verifone_p630',
					'verifone_ux700',
					'verifone_ux700_devkit',
					'verifone_v660p',
					'verifone_v660p_devkit',
				],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['terminal.reader'],
			},
			serial_number: {
				type: 'string',
				description: 'Serial number of the reader.',
				maxLength: 5000,
			},
		},
	}),
	'deleted_test_helpers.test_clock': () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['test_helpers.test_clock'],
			},
		},
	}),
	deleted_webhook_endpoint: () => ({
		type: 'object',
		description: '',
		required: ['deleted', 'id', 'object'],
		properties: {
			deleted: {
				type: 'boolean',
				description: 'Always true for a deleted object',
				enum: [true],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['webhook_endpoint'],
			},
		},
	}),
	destination_details_unimplemented: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	discount: () => ({
		type: 'object',
		description:
			'A discount represents the actual application of a [coupon](https://docs.stripe.com/api#coupons) or [promotion code](https://docs.stripe.com/api#promotion_codes). It contains information about when the discount began, when it will end, and what it is applied to. Related guide: [Applying discounts to subscriptions](https://docs.stripe.com/billing/subscriptions/discounts)',
		required: [
			'checkout_session',
			'customer',
			'customer_account',
			'end',
			'id',
			'invoice',
			'invoice_item',
			'object',
			'promotion_code',
			'source',
			'start',
			'subscription',
			'subscription_item',
		],
		properties: {
			checkout_session: {
				type: 'string',
				nullable: true,
				description:
					'The Checkout session that this coupon is applied to, if it is applied to a particular session in payment mode. Not present for subscription mode.',
				maxLength: 5000,
			},
			customer: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded customer or deleted_customer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The ID of the customer associated with this discount.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the account representing the customer associated with this discount.',
				maxLength: 5000,
			},
			end: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'If the coupon has a duration of `repeating`, the date that this discount will end. If the coupon has a duration of `once` or `forever`, this attribute will be null.',
			},
			id: {
				type: 'string',
				description:
					"The ID of the discount object. Discounts can't be fetched by ID. Use `expand[]=discounts` in API calls to expand discount IDs in an array.",
				maxLength: 5000,
			},
			invoice: {
				type: 'string',
				nullable: true,
				description:
					"The invoice that the discount's coupon was applied to, if it was applied directly to a particular invoice.",
				maxLength: 5000,
			},
			invoice_item: {
				type: 'string',
				nullable: true,
				description:
					"The invoice item `id` (or invoice line item `id` for invoice line items of type='subscription') that the discount's coupon was applied to, if it was applied directly to a particular invoice item or invoice line item.",
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['discount'],
			},
			promotion_code: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded promotion_code object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The promotion code applied to create this discount.',
			},
			source: { $ref: 'discount_source' },
			start: {
				type: 'integer',
				format: 'unix-time',
				description: 'Date that the coupon was applied.',
			},
			subscription: {
				type: 'string',
				nullable: true,
				description:
					'The subscription that this coupon is applied to, if it is applied to a particular subscription.',
				maxLength: 5000,
			},
			subscription_item: {
				type: 'string',
				nullable: true,
				description:
					'The subscription item that this coupon is applied to, if it is applied to a particular subscription item.',
				maxLength: 5000,
			},
		},
	}),
	discount_source: () => ({
		type: 'object',
		description: '',
		required: ['coupon', 'type'],
		properties: {
			coupon: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded coupon object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The coupon that was redeemed to create this discount.',
			},
			type: {
				type: 'string',
				description: 'The source type of the discount.',
				enum: ['coupon'],
			},
		},
	}),
	discounts_resource_discount_amount: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'discount'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The amount, in cents (or local equivalent), of the discount.',
			},
			discount: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded discount or deleted_discount object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The discount that was applied to get this discount amount.',
			},
		},
	}),
	discounts_resource_stackable_discount_with_discount_end: () => ({
		type: 'object',
		description: '',
		required: ['coupon', 'discount', 'promotion_code'],
		properties: {
			coupon: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded coupon object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'ID of the coupon to create a new discount for.',
			},
			discount: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded discount object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'ID of an existing discount on the object (or one of its ancestors) to reuse.',
			},
			promotion_code: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded promotion_code object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'ID of the promotion code to create a new discount for.',
			},
		},
	}),
	dispute: () => ({
		type: 'object',
		description:
			'A dispute occurs when a customer questions your charge with their card issuer. When this happens, you have the opportunity to respond to the dispute with evidence that shows that the charge is legitimate. Related guide: [Disputes and fraud](https://docs.stripe.com/disputes)',
		required: [
			'amount',
			'balance_transactions',
			'charge',
			'created',
			'currency',
			'enhanced_eligibility_types',
			'evidence',
			'evidence_details',
			'id',
			'intended_submission_method',
			'is_charge_refundable',
			'livemode',
			'metadata',
			'object',
			'payment_intent',
			'reason',
			'status',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'Disputed amount. Usually the amount of the charge, but it can differ (usually because of currency fluctuation or because only part of the order is disputed).',
			},
			balance_transactions: {
				type: 'array',
				description:
					'List of balance transactions that show funds withdrawn and reinstated to your Stripe account as a result of this dispute.',
				items: { $ref: 'balance_transaction' },
			},
			charge: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded charge object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: "ID of the charge that's disputed.",
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			enhanced_eligibility_types: {
				type: 'array',
				description:
					'List of eligibility types that are included in `enhanced_evidence`.',
				items: {
					type: 'string',
					enum: [
						'mastercard_compliance',
						'visa_compelling_evidence_3',
						'visa_compliance',
					],
				},
			},
			evidence: { $ref: 'dispute_evidence' },
			evidence_details: { $ref: 'dispute_evidence_details' },
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			intended_submission_method: {
				type: 'string',
				nullable: true,
				description: 'Intended submission method for the dispute.',
				enum: [
					'manual',
					'prefer_manual',
					'prefer_smart_disputes',
					'smart_disputes',
				],
			},
			is_charge_refundable: {
				type: 'boolean',
				description:
					"If true, it's still possible to refund the disputed payment. After the payment has been fully refunded, no further funds are withdrawn from your Stripe account as a result of this dispute.",
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			network_reason_code: {
				type: 'string',
				nullable: true,
				description: 'Network-dependent reason code for the dispute.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['dispute'],
			},
			payment_intent: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_intent object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: "ID of the PaymentIntent that's disputed.",
			},
			payment_method_details: { $ref: 'dispute_payment_method_details' },
			reason: {
				type: 'string',
				description:
					'Reason given by cardholder for dispute. Possible values are `bank_cannot_process`, `check_returned`, `credit_not_processed`, `customer_initiated`, `debit_not_authorized`, `duplicate`, `fraudulent`, `general`, `incorrect_account_details`, `insufficient_funds`, `noncompliant`, `product_not_received`, `product_unacceptable`, `subscription_canceled`, or `unrecognized`. Learn more about [dispute reasons](https://docs.stripe.com/disputes/categories).',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'The current status of a dispute. Possible values include:`warning_needs_response`, `warning_under_review`, `warning_closed`, `needs_response`, `under_review`, `appeal_needs_response`, `appeal_under_review`, `won`, `lost`, or `prevented`.',
				enum: [
					'appeal_needs_response',
					'appeal_under_review',
					'lost',
					'needs_response',
					'prevented',
					'under_review',
					'warning_closed',
					'warning_needs_response',
					'warning_under_review',
					'won',
				],
			},
		},
	}),
	dispute_appeal: () => ({
		type: 'object',
		description: '',
		properties: { card: { $ref: 'dispute_appeal_card' } },
	}),
	dispute_appeal_card: () => ({
		type: 'object',
		description: '',
		properties: {
			reason_for_filing: {
				type: 'string',
				description: 'The reason for filing the appeal.',
				maxLength: 20000,
			},
			supporting_files: {
				type: 'array',
				description:
					'One or more document IDs returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `dispute_evidence` to support the appeal.',
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	dispute_enhanced_eligibility: () => ({
		type: 'object',
		description: '',
		properties: {
			mastercard_compliance: {
				$ref: 'dispute_enhanced_eligibility_mastercard_compliance',
			},
			visa_compelling_evidence_3: {
				$ref: 'dispute_enhanced_eligibility_visa_compelling_evidence3',
			},
			visa_compliance: { $ref: 'dispute_enhanced_eligibility_visa_compliance' },
		},
	}),
	dispute_enhanced_eligibility_mastercard_compliance: () => ({
		type: 'object',
		description: '',
		required: ['status'],
		properties: {
			status: {
				type: 'string',
				description: 'Mastercard compliance eligibility status.',
				enum: ['fee_acknowledged', 'requires_fee_acknowledgement'],
			},
		},
	}),
	dispute_enhanced_eligibility_visa_compelling_evidence3: () => ({
		type: 'object',
		description: '',
		required: ['required_actions', 'status'],
		properties: {
			required_actions: {
				type: 'array',
				description:
					'List of actions required to qualify dispute for Visa Compelling Evidence 3.0 evidence submission.',
				items: {
					type: 'string',
					enum: [
						'missing_customer_identifiers',
						'missing_disputed_transaction_description',
						'missing_merchandise_or_services',
						'missing_prior_undisputed_transaction_description',
						'missing_prior_undisputed_transactions',
					],
				},
			},
			status: {
				type: 'string',
				description: 'Visa Compelling Evidence 3.0 eligibility status.',
				enum: ['not_qualified', 'qualified', 'requires_action'],
			},
		},
	}),
	dispute_enhanced_eligibility_visa_compliance: () => ({
		type: 'object',
		description: '',
		required: ['status'],
		properties: {
			status: {
				type: 'string',
				description: 'Visa compliance eligibility status.',
				enum: ['fee_acknowledged', 'requires_fee_acknowledgement'],
			},
		},
	}),
	dispute_enhanced_evidence: () => ({
		type: 'object',
		description: '',
		properties: {
			mastercard_compliance: {
				$ref: 'dispute_enhanced_evidence_mastercard_compliance',
			},
			visa_compelling_evidence_3: {
				$ref: 'dispute_enhanced_evidence_visa_compelling_evidence3',
			},
			visa_compliance: { $ref: 'dispute_enhanced_evidence_visa_compliance' },
		},
	}),
	dispute_enhanced_evidence_mastercard_compliance: () => ({
		type: 'object',
		description: '',
		required: ['fee_acknowledged'],
		properties: {
			fee_acknowledged: {
				type: 'boolean',
				description:
					'A field acknowledging the fee incurred when countering a Mastercard compliance dispute. If this field is set to true, evidence can be submitted for the compliance dispute.',
			},
		},
	}),
	dispute_enhanced_evidence_visa_compelling_evidence3: () => ({
		type: 'object',
		description: '',
		required: ['disputed_transaction', 'prior_undisputed_transactions'],
		properties: {
			disputed_transaction: {
				nullable: true,
				description:
					'Disputed transaction details for Visa Compelling Evidence 3.0 evidence submission.',
				anyOf: [
					{ $ref: 'dispute_visa_compelling_evidence3_disputed_transaction' },
				],
			},
			prior_undisputed_transactions: {
				type: 'array',
				description:
					'List of exactly two prior undisputed transaction objects for Visa Compelling Evidence 3.0 evidence submission.',
				items: {
					$ref: 'dispute_visa_compelling_evidence3_prior_undisputed_transaction',
				},
			},
		},
	}),
	dispute_enhanced_evidence_visa_compliance: () => ({
		type: 'object',
		description: '',
		required: ['fee_acknowledged'],
		properties: {
			fee_acknowledged: {
				type: 'boolean',
				description:
					'A field acknowledging the fee incurred when countering a Visa compliance dispute. If this field is set to true, evidence can be submitted for the compliance dispute. Stripe collects a 500 USD (or local equivalent) amount to cover the network costs associated with resolving compliance disputes. Stripe refunds the 500 USD network fee if you win the dispute.',
			},
		},
	}),
	dispute_evidence: () => ({
		type: 'object',
		description: '',
		required: [
			'access_activity_log',
			'appeal',
			'billing_address',
			'cancellation_policy',
			'cancellation_policy_disclosure',
			'cancellation_rebuttal',
			'customer_communication',
			'customer_email_address',
			'customer_name',
			'customer_purchase_ip',
			'customer_signature',
			'duplicate_charge_documentation',
			'duplicate_charge_explanation',
			'duplicate_charge_id',
			'enhanced_evidence',
			'product_description',
			'receipt',
			'refund_policy',
			'refund_policy_disclosure',
			'refund_refusal_explanation',
			'service_date',
			'service_documentation',
			'shipping_address',
			'shipping_carrier',
			'shipping_date',
			'shipping_documentation',
			'shipping_tracking_number',
			'uncategorized_file',
			'uncategorized_text',
		],
		properties: {
			access_activity_log: {
				type: 'string',
				nullable: true,
				description:
					'Any server or activity logs showing proof that the customer accessed or downloaded the purchased digital product. This information should include IP addresses, corresponding timestamps, and any detailed recorded activity.',
				maxLength: 150000,
			},
			appeal: {
				nullable: true,
				description: 'Appeal evidence submitted during the appeal stage.',
				anyOf: [{ $ref: 'dispute_appeal' }],
			},
			billing_address: {
				type: 'string',
				nullable: true,
				description: 'The billing address provided by the customer.',
				maxLength: 5000,
			},
			cancellation_policy: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded file object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Your subscription cancellation policy, as shown to the customer.',
			},
			cancellation_policy_disclosure: {
				type: 'string',
				nullable: true,
				description:
					'An explanation of how and when the customer was shown your refund policy prior to purchase.',
				maxLength: 150000,
			},
			cancellation_rebuttal: {
				type: 'string',
				nullable: true,
				description:
					"A justification for why the customer's subscription was not canceled.",
				maxLength: 150000,
			},
			customer_communication: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded file object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any communication with the customer that you feel is relevant to your case. Examples include emails proving that the customer received the product or service, or demonstrating their use of or satisfaction with the product or service.',
			},
			customer_email_address: {
				type: 'string',
				nullable: true,
				description: 'The email address of the customer.',
				maxLength: 5000,
			},
			customer_name: {
				type: 'string',
				nullable: true,
				description: 'The name of the customer.',
				maxLength: 5000,
			},
			customer_purchase_ip: {
				type: 'string',
				nullable: true,
				description:
					'The IP address that the customer used when making the purchase.',
				maxLength: 5000,
			},
			customer_signature: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded file object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					"(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) A relevant document or contract showing the customer's signature.",
			},
			duplicate_charge_documentation: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded file object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation for the prior charge that can uniquely identify the charge, such as a receipt, shipping label, work order, etc. This document should be paired with a similar document from the disputed payment that proves the two payments are separate.',
			},
			duplicate_charge_explanation: {
				type: 'string',
				nullable: true,
				description:
					'An explanation of the difference between the disputed charge versus the prior charge that appears to be a duplicate.',
				maxLength: 150000,
			},
			duplicate_charge_id: {
				type: 'string',
				nullable: true,
				description:
					'The Stripe ID for the prior charge which appears to be a duplicate of the disputed charge.',
				maxLength: 5000,
			},
			enhanced_evidence: { $ref: 'dispute_enhanced_evidence' },
			product_description: {
				type: 'string',
				nullable: true,
				description: 'A description of the product or service that was sold.',
				maxLength: 150000,
			},
			receipt: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded file object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any receipt or message sent to the customer notifying them of the charge.',
			},
			refund_policy: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded file object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Your refund policy, as shown to the customer.',
			},
			refund_policy_disclosure: {
				type: 'string',
				nullable: true,
				description:
					'Documentation demonstrating that the customer was shown your refund policy prior to purchase.',
				maxLength: 150000,
			},
			refund_refusal_explanation: {
				type: 'string',
				nullable: true,
				description:
					'A justification for why the customer is not entitled to a refund.',
				maxLength: 150000,
			},
			service_date: {
				type: 'string',
				nullable: true,
				description:
					'The date on which the customer received or began receiving the purchased service, in a clear human-readable format.',
				maxLength: 5000,
			},
			service_documentation: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded file object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation showing proof that a service was provided to the customer. This could include a copy of a signed contract, work order, or other form of written agreement.',
			},
			shipping_address: {
				type: 'string',
				nullable: true,
				description:
					'The address to which a physical product was shipped. You should try to include as complete address information as possible.',
				maxLength: 5000,
			},
			shipping_carrier: {
				type: 'string',
				nullable: true,
				description:
					'The delivery service that shipped a physical product, such as Fedex, UPS, USPS, etc. If multiple carriers were used for this purchase, please separate them with commas.',
				maxLength: 5000,
			},
			shipping_date: {
				type: 'string',
				nullable: true,
				description:
					'The date on which a physical product began its route to the shipping address, in a clear human-readable format.',
				maxLength: 5000,
			},
			shipping_documentation: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded file object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					"(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation showing proof that a product was shipped to the customer at the same address the customer provided to you. This could include a copy of the shipment receipt, shipping label, etc. It should show the customer's full shipping address, if possible.",
			},
			shipping_tracking_number: {
				type: 'string',
				nullable: true,
				description:
					'The tracking number for a physical product, obtained from the delivery service. If multiple tracking numbers were generated for this purchase, please separate them with commas.',
				maxLength: 5000,
			},
			uncategorized_file: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded file object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any additional evidence or statements.',
			},
			uncategorized_text: {
				type: 'string',
				nullable: true,
				description: 'Any additional evidence or statements.',
				maxLength: 150000,
			},
		},
	}),
	dispute_evidence_details: () => ({
		type: 'object',
		description: '',
		required: [
			'due_by',
			'enhanced_eligibility',
			'has_evidence',
			'past_due',
			'submission_count',
			'submission_method',
		],
		properties: {
			due_by: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					"Date by which evidence must be submitted in order to successfully challenge dispute. Will be 0 if the customer's bank or credit card company doesn't allow a response for this particular dispute.",
			},
			enhanced_eligibility: { $ref: 'dispute_enhanced_eligibility' },
			has_evidence: {
				type: 'boolean',
				description: 'Whether evidence has been staged for this dispute.',
			},
			past_due: {
				type: 'boolean',
				description:
					'Whether the last evidence submission was submitted past the due date. Defaults to `false` if no evidence submissions have occurred. If `true`, then delivery of the latest evidence is *not* guaranteed.',
			},
			submission_count: {
				type: 'integer',
				description:
					'The number of times evidence has been submitted. Typically, you may only submit evidence once.',
			},
			submission_method: {
				type: 'string',
				description:
					'Whether the dispute was submitted manually, with Smart Disputes, or not submitted.',
				enum: ['manual', 'not_submitted', 'smart_disputes'],
			},
		},
	}),
	dispute_payment_method_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			amazon_pay: { $ref: 'dispute_payment_method_details_amazon_pay' },
			card: { $ref: 'dispute_payment_method_details_card' },
			klarna: { $ref: 'dispute_payment_method_details_klarna' },
			paypal: { $ref: 'dispute_payment_method_details_paypal' },
			type: {
				type: 'string',
				description: 'Payment method type.',
				enum: ['amazon_pay', 'card', 'klarna', 'paypal'],
			},
		},
	}),
	dispute_payment_method_details_amazon_pay: () => ({
		type: 'object',
		description: '',
		required: ['dispute_type'],
		properties: {
			dispute_type: {
				type: 'string',
				nullable: true,
				description: 'The AmazonPay dispute type, chargeback or claim',
				enum: ['chargeback', 'claim'],
			},
		},
	}),
	dispute_payment_method_details_card: () => ({
		type: 'object',
		description: '',
		required: ['brand', 'case_type', 'network', 'network_reason_code'],
		properties: {
			brand: {
				type: 'string',
				description:
					'Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.',
				maxLength: 5000,
			},
			case_type: {
				type: 'string',
				description:
					'The type of dispute opened. Different case types may have varying fees and financial impact.',
				enum: ['block', 'chargeback', 'compliance', 'inquiry', 'resolution'],
			},
			network: {
				type: 'string',
				description:
					'Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.',
				maxLength: 5000,
			},
			network_reason_code: {
				type: 'string',
				nullable: true,
				description:
					"The card network's specific dispute reason code, which maps to one of Stripe's primary dispute categories to simplify response guidance. The [Network code map](https://stripe.com/docs/disputes/categories#network-code-map) lists all available dispute reason codes by network.",
				maxLength: 5000,
			},
		},
	}),
	dispute_payment_method_details_klarna: () => ({
		type: 'object',
		description: '',
		required: ['reason_code'],
		properties: {
			chargeback_loss_reason_code: {
				type: 'string',
				description:
					"Chargeback loss reason mapped by Stripe from Klarna's chargeback loss reason",
				maxLength: 5000,
			},
			reason_code: {
				type: 'string',
				nullable: true,
				description: 'The reason for the dispute as defined by Klarna',
				maxLength: 5000,
			},
		},
	}),
	dispute_payment_method_details_paypal: () => ({
		type: 'object',
		description: '',
		required: ['case_id', 'reason_code'],
		properties: {
			case_id: {
				type: 'string',
				nullable: true,
				description: 'The ID of the dispute in PayPal.',
				maxLength: 5000,
			},
			reason_code: {
				type: 'string',
				nullable: true,
				description: 'The reason for the dispute as defined by PayPal',
				maxLength: 5000,
			},
		},
	}),
	dispute_transaction_shipping_address: () => ({
		type: 'object',
		description: '',
		required: ['city', 'country', 'line1', 'line2', 'postal_code', 'state'],
		properties: {
			city: {
				type: 'string',
				nullable: true,
				description: 'City, district, suburb, town, or village.',
				maxLength: 5000,
			},
			country: {
				type: 'string',
				nullable: true,
				description:
					'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
				maxLength: 5000,
			},
			line1: {
				type: 'string',
				nullable: true,
				description:
					'Address line 1, such as the street, PO Box, or company name.',
				maxLength: 5000,
			},
			line2: {
				type: 'string',
				nullable: true,
				description:
					'Address line 2, such as the apartment, suite, unit, or building.',
				maxLength: 5000,
			},
			postal_code: {
				type: 'string',
				nullable: true,
				description: 'ZIP or postal code.',
				maxLength: 5000,
			},
			state: {
				type: 'string',
				nullable: true,
				description:
					'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
				maxLength: 5000,
			},
		},
	}),
	dispute_visa_compelling_evidence3_disputed_transaction: () => ({
		type: 'object',
		description: '',
		required: [
			'customer_account_id',
			'customer_device_fingerprint',
			'customer_device_id',
			'customer_email_address',
			'customer_purchase_ip',
			'merchandise_or_services',
			'product_description',
			'shipping_address',
		],
		properties: {
			customer_account_id: {
				type: 'string',
				nullable: true,
				description:
					'User Account ID used to log into business platform. Must be recognizable by the user.',
				maxLength: 5000,
			},
			customer_device_fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Unique identifier of the cardholder’s device derived from a combination of at least two hardware and software attributes. Must be at least 20 characters.',
				maxLength: 5000,
			},
			customer_device_id: {
				type: 'string',
				nullable: true,
				description:
					'Unique identifier of the cardholder’s device such as a device serial number (e.g., International Mobile Equipment Identity [IMEI]). Must be at least 15 characters.',
				maxLength: 5000,
			},
			customer_email_address: {
				type: 'string',
				nullable: true,
				description: 'The email address of the customer.',
				maxLength: 5000,
			},
			customer_purchase_ip: {
				type: 'string',
				nullable: true,
				description:
					'The IP address that the customer used when making the purchase.',
				maxLength: 5000,
			},
			merchandise_or_services: {
				type: 'string',
				nullable: true,
				description: 'Categorization of disputed payment.',
				enum: ['merchandise', 'services'],
			},
			product_description: {
				type: 'string',
				nullable: true,
				description: 'A description of the product or service that was sold.',
				maxLength: 150000,
			},
			shipping_address: {
				nullable: true,
				description:
					'The address to which a physical product was shipped. All fields are required for Visa Compelling Evidence 3.0 evidence submission.',
				anyOf: [{ $ref: 'dispute_transaction_shipping_address' }],
			},
		},
	}),
	dispute_visa_compelling_evidence3_prior_undisputed_transaction: () => ({
		type: 'object',
		description: '',
		required: [
			'charge',
			'customer_account_id',
			'customer_device_fingerprint',
			'customer_device_id',
			'customer_email_address',
			'customer_purchase_ip',
			'product_description',
			'shipping_address',
		],
		properties: {
			charge: {
				type: 'string',
				description:
					'Stripe charge ID for the Visa Compelling Evidence 3.0 eligible prior charge.',
				maxLength: 5000,
			},
			customer_account_id: {
				type: 'string',
				nullable: true,
				description:
					'User Account ID used to log into business platform. Must be recognizable by the user.',
				maxLength: 5000,
			},
			customer_device_fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Unique identifier of the cardholder’s device derived from a combination of at least two hardware and software attributes. Must be at least 20 characters.',
				maxLength: 5000,
			},
			customer_device_id: {
				type: 'string',
				nullable: true,
				description:
					'Unique identifier of the cardholder’s device such as a device serial number (e.g., International Mobile Equipment Identity [IMEI]). Must be at least 15 characters.',
				maxLength: 5000,
			},
			customer_email_address: {
				type: 'string',
				nullable: true,
				description: 'The email address of the customer.',
				maxLength: 5000,
			},
			customer_purchase_ip: {
				type: 'string',
				nullable: true,
				description:
					'The IP address that the customer used when making the purchase.',
				maxLength: 5000,
			},
			product_description: {
				type: 'string',
				nullable: true,
				description: 'A description of the product or service that was sold.',
				maxLength: 150000,
			},
			shipping_address: {
				nullable: true,
				description:
					'The address to which a physical product was shipped. All fields are required for Visa Compelling Evidence 3.0 evidence submission.',
				anyOf: [{ $ref: 'dispute_transaction_shipping_address' }],
			},
		},
	}),
	email_sent: () => ({
		type: 'object',
		description: '',
		required: ['email_sent_at', 'email_sent_to'],
		properties: {
			email_sent_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'The timestamp when the email was sent.',
			},
			email_sent_to: {
				type: 'string',
				description: "The recipient's email address.",
				maxLength: 5000,
			},
		},
	}),
	'entitlements.active_entitlement': () => ({
		type: 'object',
		description:
			'An active entitlement describes access to a feature for a customer.',
		required: ['feature', 'id', 'livemode', 'lookup_key', 'object'],
		properties: {
			feature: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded entitlements.feature object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The [Feature](https://docs.stripe.com/api/entitlements/feature) that the customer is entitled to.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			lookup_key: {
				type: 'string',
				description:
					'A unique key you provide as your own system identifier. This may be up to 80 characters.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['entitlements.active_entitlement'],
			},
		},
	}),
	'entitlements.feature': () => ({
		type: 'object',
		description:
			'A feature represents a monetizable ability or functionality in your system. Features can be assigned to products, and when those products are purchased, Stripe will create an entitlement to the feature for the purchasing customer.',
		required: [
			'active',
			'id',
			'livemode',
			'lookup_key',
			'metadata',
			'name',
			'object',
		],
		properties: {
			active: {
				type: 'boolean',
				description:
					'Inactive features cannot be attached to new products and will not be returned from the features list endpoint.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			lookup_key: {
				type: 'string',
				description:
					'A unique key you provide as your own system identifier. This may be up to 80 characters.',
				maxLength: 5000,
			},
			metadata: {
				type: 'object',
				description:
					'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			name: {
				type: 'string',
				description:
					"The feature's name, for your own purpose, not meant to be displayable to the customer.",
				maxLength: 80,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['entitlements.feature'],
			},
		},
	}),
	ephemeral_key: () => ({
		type: 'object',
		description:
			"Ephemeral keys give the SDKs (like Stripe's mobile SDKs and Issuing Elements) temporary, scoped access to a specific resource, such as a Customer, Issuing Card, or Identity VerificationSession, without exposing your secret API key. Related guides: [Using Issuing Elements](https://docs.stripe.com/issuing/elements).",
		required: ['created', 'expires', 'id', 'livemode', 'object'],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			expires: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the key will expire. Measured in seconds since the Unix epoch.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['ephemeral_key'],
			},
			secret: {
				type: 'string',
				description:
					"The key's secret. You can use this value to make authorized requests to the Stripe API.",
				maxLength: 5000,
			},
		},
	}),
};
