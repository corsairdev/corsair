// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData8: Record<string, () => unknown> = {
	payment_method_paypay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_payto: () => ({
		type: 'object',
		description: '',
		required: ['bsb_number', 'last4', 'pay_id'],
		properties: {
			bsb_number: {
				type: 'string',
				nullable: true,
				description: 'Bank-State-Branch number of the bank account.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'Last four digits of the bank account number.',
				maxLength: 5000,
			},
			pay_id: {
				type: 'string',
				nullable: true,
				description: 'The PayID alias for the bank account.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_pix: () => ({
		type: 'object',
		description: '',
		properties: {
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular Pix account. You can use this attribute to check whether two Pix accounts are the same.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_promptpay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_revolut_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_samsung_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_satispay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_scalapay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_sepa_debit: () => ({
		type: 'object',
		description: '',
		required: [
			'bank_code',
			'branch_code',
			'country',
			'fingerprint',
			'generated_from',
			'last4',
		],
		properties: {
			bank_code: {
				type: 'string',
				nullable: true,
				description: 'Bank code of bank associated with the bank account.',
				maxLength: 5000,
			},
			branch_code: {
				type: 'string',
				nullable: true,
				description: 'Branch code of bank associated with the bank account.',
				maxLength: 5000,
			},
			country: {
				type: 'string',
				nullable: true,
				description:
					'Two-letter ISO code representing the country the bank account is located in.',
				maxLength: 5000,
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.',
				maxLength: 5000,
			},
			generated_from: {
				nullable: true,
				description:
					'Information about the object that generated this PaymentMethod.',
				anyOf: [{ $ref: 'sepa_debit_generated_from' }],
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'Last four characters of the IBAN.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_sequra: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_sofort: () => ({
		type: 'object',
		description: '',
		required: ['country'],
		properties: {
			country: {
				type: 'string',
				nullable: true,
				description:
					'Two-letter ISO code representing the country the bank account is located in.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_sunbit: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_swish: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_twint: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_upi: () => ({
		type: 'object',
		description: '',
		required: ['vpa'],
		properties: {
			vpa: {
				type: 'string',
				nullable: true,
				description: "Customer's unique Virtual Payment Address",
				maxLength: 5000,
			},
		},
	}),
	payment_method_us_bank_account: () => ({
		type: 'object',
		description: '',
		required: [
			'account_holder_type',
			'account_type',
			'bank_name',
			'financial_connections_account',
			'fingerprint',
			'last4',
			'networks',
			'routing_number',
			'status_details',
		],
		properties: {
			account_holder_type: {
				type: 'string',
				nullable: true,
				description: 'Account holder type: individual or company.',
				enum: ['company', 'individual'],
			},
			account_type: {
				type: 'string',
				nullable: true,
				description:
					'Account type: checkings or savings. Defaults to checking if omitted.',
				enum: ['checking', 'savings'],
			},
			bank_name: {
				type: 'string',
				nullable: true,
				description: 'The name of the bank.',
				maxLength: 5000,
			},
			financial_connections_account: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the Financial Connections Account used to create the payment method.',
				maxLength: 5000,
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'Last four digits of the bank account number.',
				maxLength: 5000,
			},
			networks: {
				nullable: true,
				description:
					'Contains information about US bank account networks that can be used.',
				anyOf: [{ $ref: 'us_bank_account_networks' }],
			},
			routing_number: {
				type: 'string',
				nullable: true,
				description: 'Routing number of the bank account.',
				maxLength: 5000,
			},
			status_details: {
				nullable: true,
				description:
					'Contains information about the future reusability of this PaymentMethod.',
				anyOf: [{ $ref: 'payment_method_us_bank_account_status_details' }],
			},
		},
	}),
	payment_method_us_bank_account_blocked: () => ({
		type: 'object',
		description: '',
		required: ['network_code', 'reason'],
		properties: {
			network_code: {
				type: 'string',
				nullable: true,
				description: 'The ACH network code that resulted in this block.',
				enum: [
					'R02',
					'R03',
					'R04',
					'R05',
					'R07',
					'R08',
					'R10',
					'R11',
					'R16',
					'R20',
					'R29',
					'R31',
				],
			},
			reason: {
				type: 'string',
				nullable: true,
				description:
					"The reason why this PaymentMethod's fingerprint has been blocked",
				enum: [
					'bank_account_closed',
					'bank_account_frozen',
					'bank_account_invalid_details',
					'bank_account_restricted',
					'bank_account_unusable',
					'debit_not_authorized',
					'tokenized_account_number_deactivated',
				],
			},
		},
	}),
	payment_method_us_bank_account_status_details: () => ({
		type: 'object',
		description: '',
		properties: { blocked: { $ref: 'payment_method_us_bank_account_blocked' } },
	}),
	payment_method_wechat_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_zip: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_pages_checkout_session_adaptive_pricing: () => ({
		type: 'object',
		description: '',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'If enabled, Adaptive Pricing is available on [eligible sessions](https://docs.stripe.com/payments/currencies/localize-prices/adaptive-pricing?payment-ui=stripe-hosted#restrictions).',
			},
		},
	}),
	payment_pages_checkout_session_after_expiration: () => ({
		type: 'object',
		description: '',
		required: ['recovery'],
		properties: {
			recovery: {
				nullable: true,
				description:
					'When set, configuration used to recover the Checkout Session on expiry.',
				anyOf: [
					{ $ref: 'payment_pages_checkout_session_after_expiration_recovery' },
				],
			},
		},
	}),
	payment_pages_checkout_session_after_expiration_recovery: () => ({
		type: 'object',
		description: '',
		required: ['allow_promotion_codes', 'enabled', 'expires_at', 'url'],
		properties: {
			allow_promotion_codes: {
				type: 'boolean',
				description:
					'Enables user redeemable promotion codes on the recovered Checkout Sessions. Defaults to `false`',
			},
			enabled: {
				type: 'boolean',
				description:
					'If `true`, a recovery url will be generated to recover this Checkout Session if it expires before a transaction is completed. It will be attached to the Checkout Session object upon expiration.',
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'The timestamp at which the recovery URL will expire.',
			},
			url: {
				type: 'string',
				nullable: true,
				description:
					'URL that creates a new Checkout Session when clicked that is a copy of this expired Checkout Session',
				maxLength: 5000,
			},
		},
	}),
	payment_pages_checkout_session_automatic_tax: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'liability', 'provider', 'status'],
		properties: {
			address_collection_precision: {
				type: 'string',
				nullable: true,
				description:
					'Controls how much address information Checkout collects when automatic tax is enabled.',
				enum: ['full', 'minimal'],
			},
			enabled: {
				type: 'boolean',
				description:
					'Indicates whether automatic tax is enabled for the session',
			},
			liability: {
				nullable: true,
				description:
					"The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.",
				anyOf: [{ $ref: 'connect_account_reference' }],
			},
			provider: {
				type: 'string',
				nullable: true,
				description: 'The tax provider powering automatic tax.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				nullable: true,
				description:
					'The status of the most recent automated tax calculation for this session.',
				enum: ['complete', 'failed', 'requires_location_inputs'],
			},
		},
	}),
	payment_pages_checkout_session_branding_settings: () => ({
		type: 'object',
		description: '',
		required: [
			'background_color',
			'border_style',
			'button_color',
			'display_name',
			'font_family',
			'icon',
			'logo',
		],
		properties: {
			background_color: {
				type: 'string',
				description:
					'A hex color value starting with `#` representing the background color for the Checkout Session.',
				maxLength: 5000,
			},
			border_style: {
				type: 'string',
				description:
					'The border style for the Checkout Session. Must be one of `rounded`, `rectangular`, or `pill`.',
				enum: ['pill', 'rectangular', 'rounded'],
			},
			button_color: {
				type: 'string',
				description:
					'A hex color value starting with `#` representing the button color for the Checkout Session.',
				maxLength: 5000,
			},
			display_name: {
				type: 'string',
				description: 'The display name shown on the Checkout Session.',
				maxLength: 5000,
			},
			font_family: {
				type: 'string',
				description:
					'The font family for the Checkout Session. Must be one of the [supported font families](https://docs.stripe.com/payments/checkout/customization/appearance?payment-ui=stripe-hosted#font-compatibility).',
				maxLength: 5000,
			},
			icon: {
				nullable: true,
				description:
					'The icon for the Checkout Session. You cannot set both `logo` and `icon`.',
				anyOf: [
					{ $ref: 'payment_pages_checkout_session_branding_settings_icon' },
				],
			},
			logo: {
				nullable: true,
				description:
					'The logo for the Checkout Session. You cannot set both `logo` and `icon`.',
				anyOf: [
					{ $ref: 'payment_pages_checkout_session_branding_settings_logo' },
				],
			},
		},
	}),
	payment_pages_checkout_session_branding_settings_icon: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			file: {
				type: 'string',
				description:
					'The ID of a [File upload](https://stripe.com/docs/api/files) representing the icon. Purpose must be `business_icon`. Required if `type` is `file` and disallowed otherwise.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description:
					'The type of image for the icon. Must be one of `file` or `url`.',
				enum: ['file', 'url'],
			},
			url: {
				type: 'string',
				description: 'The URL of the image. Present when `type` is `url`.',
				maxLength: 5000,
			},
		},
	}),
	payment_pages_checkout_session_branding_settings_logo: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			file: {
				type: 'string',
				description:
					'The ID of a [File upload](https://stripe.com/docs/api/files) representing the logo. Purpose must be `business_logo`. Required if `type` is `file` and disallowed otherwise.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description:
					'The type of image for the logo. Must be one of `file` or `url`.',
				enum: ['file', 'url'],
			},
			url: {
				type: 'string',
				description: 'The URL of the image. Present when `type` is `url`.',
				maxLength: 5000,
			},
		},
	}),
	payment_pages_checkout_session_business_name: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'optional'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Indicates whether business name collection is enabled for the session',
			},
			optional: {
				type: 'boolean',
				description:
					'Whether the customer is required to complete the field before completing the Checkout Session. Defaults to `false`.',
			},
		},
	}),
	payment_pages_checkout_session_checkout_address_details: () => ({
		type: 'object',
		description: '',
		required: ['address', 'name'],
		properties: {
			address: { $ref: 'address' },
			name: { type: 'string', description: 'Customer name.', maxLength: 5000 },
		},
	}),
	payment_pages_checkout_session_collected_information: () => ({
		type: 'object',
		description: '',
		required: ['business_name', 'individual_name', 'shipping_details'],
		properties: {
			business_name: {
				type: 'string',
				nullable: true,
				description: 'Customer’s business name for this Checkout Session',
				maxLength: 5000,
			},
			individual_name: {
				type: 'string',
				nullable: true,
				description: 'Customer’s individual name for this Checkout Session',
				maxLength: 5000,
			},
			shipping_details: {
				nullable: true,
				description: 'Shipping information for this Checkout Session.',
				anyOf: [
					{ $ref: 'payment_pages_checkout_session_checkout_address_details' },
				],
			},
		},
	}),
	payment_pages_checkout_session_consent: () => ({
		type: 'object',
		description: '',
		required: ['promotions', 'terms_of_service'],
		properties: {
			promotions: {
				type: 'string',
				nullable: true,
				description:
					'If `opt_in`, the customer consents to receiving promotional communications from the merchant about this Checkout Session.',
				enum: ['opt_in', 'opt_out'],
			},
			terms_of_service: {
				type: 'string',
				nullable: true,
				description:
					"If `accepted`, the customer in this Checkout Session has agreed to the merchant's terms of service.",
				enum: ['accepted'],
			},
		},
	}),
	payment_pages_checkout_session_consent_collection: () => ({
		type: 'object',
		description: '',
		required: [
			'payment_method_reuse_agreement',
			'promotions',
			'terms_of_service',
		],
		properties: {
			payment_method_reuse_agreement: {
				nullable: true,
				description:
					'If set to `hidden`, it will hide legal text related to the reuse of a payment method.',
				anyOf: [
					{
						$ref: 'payment_pages_checkout_session_payment_method_reuse_agreement',
					},
				],
			},
			promotions: {
				type: 'string',
				nullable: true,
				description:
					"If set to `auto`, enables the collection of customer consent for promotional communications. The Checkout Session will determine whether to display an option to opt into promotional communication from the merchant depending on the customer's locale. Only available to US merchants and US customers.",
				enum: ['auto', 'none'],
			},
			terms_of_service: {
				type: 'string',
				nullable: true,
				description:
					'If set to `required`, it requires customers to accept the terms of service before being able to pay.',
				enum: ['none', 'required'],
			},
		},
	}),
	payment_pages_checkout_session_currency_conversion: () => ({
		type: 'object',
		description: '',
		required: ['amount_subtotal', 'amount_total', 'fx_rate', 'source_currency'],
		properties: {
			amount_subtotal: {
				type: 'integer',
				description:
					'Total of all items in source currency before discounts or taxes are applied.',
			},
			amount_total: {
				type: 'integer',
				description:
					'Total of all items in source currency after discounts and taxes are applied.',
			},
			fx_rate: {
				type: 'string',
				format: 'decimal',
				description:
					'Exchange rate used to convert source currency amounts to customer currency amounts',
			},
			source_currency: {
				type: 'string',
				description:
					'Creation currency of the CheckoutSession before localization',
				maxLength: 5000,
			},
		},
	}),
	payment_pages_checkout_session_custom_fields: () => ({
		type: 'object',
		description: '',
		required: ['key', 'label', 'optional', 'type'],
		properties: {
			dropdown: {
				$ref: 'payment_pages_checkout_session_custom_fields_dropdown',
			},
			key: {
				type: 'string',
				description:
					'String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.',
				maxLength: 5000,
			},
			label: { $ref: 'payment_pages_checkout_session_custom_fields_label' },
			numeric: { $ref: 'payment_pages_checkout_session_custom_fields_numeric' },
			optional: {
				type: 'boolean',
				description:
					'Whether the customer is required to complete the field before completing the Checkout Session. Defaults to `false`.',
			},
			text: { $ref: 'payment_pages_checkout_session_custom_fields_text' },
			type: {
				type: 'string',
				description: 'The type of the field.',
				enum: ['dropdown', 'numeric', 'text'],
			},
		},
	}),
	payment_pages_checkout_session_custom_fields_dropdown: () => ({
		type: 'object',
		description: '',
		required: ['default_value', 'options', 'value'],
		properties: {
			default_value: {
				type: 'string',
				nullable: true,
				description: 'The value that pre-fills on the payment page.',
				maxLength: 5000,
			},
			options: {
				type: 'array',
				description:
					'The options available for the customer to select. Up to 200 options allowed.',
				items: { $ref: 'payment_pages_checkout_session_custom_fields_option' },
			},
			value: {
				type: 'string',
				nullable: true,
				description:
					'The option selected by the customer. This will be the `value` for the option.',
				maxLength: 5000,
			},
		},
	}),
	payment_pages_checkout_session_custom_fields_label: () => ({
		type: 'object',
		description: '',
		required: ['custom', 'type'],
		properties: {
			custom: {
				type: 'string',
				nullable: true,
				description:
					'Custom text for the label, displayed to the customer. Up to 100 characters.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description: 'The type of the label.',
				enum: ['custom'],
			},
		},
	}),
	payment_pages_checkout_session_custom_fields_numeric: () => ({
		type: 'object',
		description: '',
		required: ['default_value', 'maximum_length', 'minimum_length', 'value'],
		properties: {
			default_value: {
				type: 'string',
				nullable: true,
				description: 'The value that pre-fills the field on the payment page.',
				maxLength: 5000,
			},
			maximum_length: {
				type: 'integer',
				nullable: true,
				description:
					"The maximum character length constraint for the customer's input.",
			},
			minimum_length: {
				type: 'integer',
				nullable: true,
				description:
					"The minimum character length requirement for the customer's input.",
			},
			value: {
				type: 'string',
				nullable: true,
				description:
					'The value entered by the customer, containing only digits.',
				maxLength: 5000,
			},
		},
	}),
	payment_pages_checkout_session_custom_fields_option: () => ({
		type: 'object',
		description: '',
		required: ['label', 'value'],
		properties: {
			label: {
				type: 'string',
				description:
					'The label for the option, displayed to the customer. Up to 100 characters.',
				maxLength: 5000,
			},
			value: {
				type: 'string',
				description:
					'The value for this option, not displayed to the customer, used by your integration to reconcile the option selected by the customer. Must be unique to this option, alphanumeric, and up to 100 characters.',
				maxLength: 5000,
			},
		},
	}),
	payment_pages_checkout_session_custom_fields_text: () => ({
		type: 'object',
		description: '',
		required: ['default_value', 'maximum_length', 'minimum_length', 'value'],
		properties: {
			default_value: {
				type: 'string',
				nullable: true,
				description: 'The value that pre-fills the field on the payment page.',
				maxLength: 5000,
			},
			maximum_length: {
				type: 'integer',
				nullable: true,
				description:
					"The maximum character length constraint for the customer's input.",
			},
			minimum_length: {
				type: 'integer',
				nullable: true,
				description:
					"The minimum character length requirement for the customer's input.",
			},
			value: {
				type: 'string',
				nullable: true,
				description: 'The value entered by the customer.',
				maxLength: 5000,
			},
		},
	}),
	payment_pages_checkout_session_custom_text: () => ({
		type: 'object',
		description: '',
		required: [
			'after_submit',
			'shipping_address',
			'submit',
			'terms_of_service_acceptance',
		],
		properties: {
			after_submit: {
				nullable: true,
				description:
					'Custom text that should be displayed after the payment confirmation button.',
				anyOf: [
					{ $ref: 'payment_pages_checkout_session_custom_text_position' },
				],
			},
			shipping_address: {
				nullable: true,
				description:
					'Custom text that should be displayed alongside shipping address collection.',
				anyOf: [
					{ $ref: 'payment_pages_checkout_session_custom_text_position' },
				],
			},
			submit: {
				nullable: true,
				description:
					'Custom text that should be displayed alongside the payment confirmation button.',
				anyOf: [
					{ $ref: 'payment_pages_checkout_session_custom_text_position' },
				],
			},
			terms_of_service_acceptance: {
				nullable: true,
				description:
					'Custom text that should be displayed in place of the default terms of service agreement text.',
				anyOf: [
					{ $ref: 'payment_pages_checkout_session_custom_text_position' },
				],
			},
		},
	}),
	payment_pages_checkout_session_custom_text_position: () => ({
		type: 'object',
		description: '',
		required: ['message'],
		properties: {
			message: {
				type: 'string',
				description: 'Text can be up to 1200 characters in length.',
				maxLength: 1200,
			},
		},
	}),
	payment_pages_checkout_session_customer_details: () => ({
		type: 'object',
		description: '',
		required: [
			'address',
			'business_name',
			'email',
			'individual_name',
			'name',
			'phone',
			'tax_exempt',
			'tax_ids',
		],
		properties: {
			address: {
				nullable: true,
				description:
					"The customer's address after a completed Checkout Session. Note: This property is populated only for sessions on or after March 30, 2022.",
				anyOf: [{ $ref: 'address' }],
			},
			business_name: {
				type: 'string',
				nullable: true,
				description:
					"The customer's business name after a completed Checkout Session.",
				maxLength: 150,
			},
			email: {
				type: 'string',
				nullable: true,
				description:
					'The email associated with the Customer, if one exists, on the Checkout Session after a completed Checkout Session or at time of session expiry. Otherwise, if the customer has consented to promotional content, this value is the most recent valid email provided by the customer on the Checkout form.',
				maxLength: 5000,
			},
			individual_name: {
				type: 'string',
				nullable: true,
				description:
					"The customer's individual name after a completed Checkout Session.",
				maxLength: 150,
			},
			name: {
				type: 'string',
				nullable: true,
				description:
					"The customer's name after a completed Checkout Session. Note: This property is populated only for sessions on or after March 30, 2022.",
				maxLength: 5000,
			},
			phone: {
				type: 'string',
				nullable: true,
				description:
					"The customer's phone number after a completed Checkout Session.",
				maxLength: 5000,
			},
			tax_exempt: {
				type: 'string',
				nullable: true,
				description:
					'The customer’s tax exempt status after a completed Checkout Session.',
				enum: ['exempt', 'none', 'reverse'],
			},
			tax_ids: {
				type: 'array',
				nullable: true,
				description:
					'The customer’s tax IDs after a completed Checkout Session.',
				items: { $ref: 'payment_pages_checkout_session_tax_id' },
			},
		},
	}),
	payment_pages_checkout_session_discount: () => ({
		type: 'object',
		description: '',
		required: ['coupon', 'promotion_code'],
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
				description: 'Coupon attached to the Checkout Session.',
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
				description: 'Promotion code attached to the Checkout Session.',
			},
		},
	}),
	payment_pages_checkout_session_individual_name: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'optional'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Indicates whether individual name collection is enabled for the session',
			},
			optional: {
				type: 'boolean',
				description:
					'Whether the customer is required to complete the field before completing the Checkout Session. Defaults to `false`.',
			},
		},
	}),
	payment_pages_checkout_session_invoice_creation: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'invoice_data'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Indicates whether invoice creation is enabled for the Checkout Session.',
			},
			invoice_data: { $ref: 'payment_pages_checkout_session_invoice_settings' },
		},
	}),
	payment_pages_checkout_session_invoice_settings: () => ({
		type: 'object',
		description: '',
		required: [
			'account_tax_ids',
			'custom_fields',
			'description',
			'footer',
			'issuer',
			'metadata',
			'rendering_options',
		],
		properties: {
			account_tax_ids: {
				type: 'array',
				nullable: true,
				description: 'The account tax IDs associated with the invoice.',
				items: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded tax_id or deleted_tax_id object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
				},
			},
			custom_fields: {
				type: 'array',
				nullable: true,
				description: 'Custom fields displayed on the invoice.',
				items: { $ref: 'invoice_setting_custom_field' },
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			footer: {
				type: 'string',
				nullable: true,
				description: 'Footer displayed on the invoice.',
				maxLength: 5000,
			},
			issuer: {
				nullable: true,
				description:
					'The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.',
				anyOf: [{ $ref: 'connect_account_reference' }],
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			rendering_options: {
				nullable: true,
				description: 'Options for invoice PDF rendering.',
				anyOf: [{ $ref: 'invoice_setting_checkout_rendering_options' }],
			},
		},
	}),
	payment_pages_checkout_session_managed_payments: () => ({
		type: 'object',
		description: '',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					"Set to `true` to enable [Managed Payments](https://docs.stripe.com/payments/managed-payments), Stripe's merchant of record solution, for this session.",
			},
		},
	}),
	payment_pages_checkout_session_name_collection: () => ({
		type: 'object',
		description: '',
		properties: {
			business: { $ref: 'payment_pages_checkout_session_business_name' },
			individual: { $ref: 'payment_pages_checkout_session_individual_name' },
		},
	}),
	payment_pages_checkout_session_optional_item: () => ({
		type: 'object',
		description: '',
		required: ['adjustable_quantity', 'price', 'quantity'],
		properties: {
			adjustable_quantity: {
				nullable: true,
				anyOf: [
					{
						$ref: 'payment_pages_checkout_session_optional_item_adjustable_quantity',
					},
				],
			},
			price: { type: 'string', maxLength: 5000 },
			quantity: { type: 'integer' },
		},
	}),
	payment_pages_checkout_session_optional_item_adjustable_quantity: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'maximum', 'minimum'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Set to true if the quantity can be adjusted to any non-negative integer.',
			},
			maximum: {
				type: 'integer',
				nullable: true,
				description:
					'The maximum quantity of this item the customer can purchase. By default this value is 99. You can specify a value up to 999999.',
			},
			minimum: {
				type: 'integer',
				nullable: true,
				description:
					'The minimum quantity of this item the customer must purchase, if they choose to purchase it. Because this item is optional, the customer will always be able to remove it from their order, even if the `minimum` configured here is greater than 0. By default this value is 0.',
			},
		},
	}),
	payment_pages_checkout_session_payment_method_reuse_agreement: () => ({
		type: 'object',
		description: '',
		required: ['position'],
		properties: {
			position: {
				type: 'string',
				description:
					"Determines the position and visibility of the payment method reuse agreement in the UI. When set to `auto`, Stripe's defaults will be used. When set to `hidden`, the payment method reuse agreement text will always be hidden in the UI.",
				enum: ['auto', 'hidden'],
			},
		},
	}),
	payment_pages_checkout_session_permissions: () => ({
		type: 'object',
		description: '',
		required: ['update_shipping_details'],
		properties: {
			update_shipping_details: {
				type: 'string',
				nullable: true,
				description:
					'Determines which entity is allowed to update the shipping details. Default is `client_only`. Stripe Checkout client will automatically update the shipping details. If set to `server_only`, only your server is allowed to update the shipping details. This parameter is only supported when `ui_mode=elements`.',
				enum: ['client_only', 'server_only'],
			},
		},
	}),
	payment_pages_checkout_session_phone_number_collection: () => ({
		type: 'object',
		description: '',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Indicates whether phone number collection is enabled for the session',
			},
		},
	}),
	payment_pages_checkout_session_saved_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: [
			'allow_redisplay_filters',
			'payment_method_remove',
			'payment_method_save',
		],
		properties: {
			allow_redisplay_filters: {
				type: 'array',
				nullable: true,
				description:
					'Uses the `allow_redisplay` value of each saved payment method to filter the set presented to a returning customer. By default, only saved payment methods with ’allow_redisplay: ‘always’ are shown in Checkout.',
				items: { type: 'string', enum: ['always', 'limited', 'unspecified'] },
			},
			payment_method_remove: {
				type: 'string',
				nullable: true,
				description:
					'Enable customers to choose if they wish to remove their saved payment methods. Disabled by default.',
				enum: ['disabled', 'enabled'],
			},
			payment_method_save: {
				type: 'string',
				nullable: true,
				description:
					'Enable customers to choose if they wish to save their payment method for future use. Disabled by default.',
				enum: ['disabled', 'enabled'],
			},
		},
	}),
	payment_pages_checkout_session_shipping_address_collection: () => ({
		type: 'object',
		description: '',
		required: ['allowed_countries'],
		properties: {
			allowed_countries: {
				type: 'array',
				description:
					'An array of two-letter ISO country codes representing which countries Checkout should provide as options for shipping locations. Unsupported country codes: `AS, CX, CC, CU, HM, IR, KP, MH, FM, NF, MP, PW, SY, UM, VI`.',
				items: {
					type: 'string',
					enum: [
						'AC',
						'AD',
						'AE',
						'AF',
						'AG',
						'AI',
						'AL',
						'AM',
						'AO',
						'AQ',
						'AR',
						'AT',
						'AU',
						'AW',
						'AX',
						'AZ',
						'BA',
						'BB',
						'BD',
						'BE',
						'BF',
						'BG',
						'BH',
						'BI',
						'BJ',
						'BL',
						'BM',
						'BN',
						'BO',
						'BQ',
						'BR',
						'BS',
						'BT',
						'BV',
						'BW',
						'BY',
						'BZ',
						'CA',
						'CD',
						'CF',
						'CG',
						'CH',
						'CI',
						'CK',
						'CL',
						'CM',
						'CN',
						'CO',
						'CR',
						'CV',
						'CW',
						'CY',
						'CZ',
						'DE',
						'DJ',
						'DK',
						'DM',
						'DO',
						'DZ',
						'EC',
						'EE',
						'EG',
						'EH',
						'ER',
						'ES',
						'ET',
						'FI',
						'FJ',
						'FK',
						'FO',
						'FR',
						'GA',
						'GB',
						'GD',
						'GE',
						'GF',
						'GG',
						'GH',
						'GI',
						'GL',
						'GM',
						'GN',
						'GP',
						'GQ',
						'GR',
						'GS',
						'GT',
						'GU',
						'GW',
						'GY',
						'HK',
						'HN',
						'HR',
						'HT',
						'HU',
						'ID',
						'IE',
						'IL',
						'IM',
						'IN',
						'IO',
						'IQ',
						'IS',
						'IT',
						'JE',
						'JM',
						'JO',
						'JP',
						'KE',
						'KG',
						'KH',
						'KI',
						'KM',
						'KN',
						'KR',
						'KW',
						'KY',
						'KZ',
						'LA',
						'LB',
						'LC',
						'LI',
						'LK',
						'LR',
						'LS',
						'LT',
						'LU',
						'LV',
						'LY',
						'MA',
						'MC',
						'MD',
						'ME',
						'MF',
						'MG',
						'MK',
						'ML',
						'MM',
						'MN',
						'MO',
						'MQ',
						'MR',
						'MS',
						'MT',
						'MU',
						'MV',
						'MW',
						'MX',
						'MY',
						'MZ',
						'NA',
						'NC',
						'NE',
						'NG',
						'NI',
						'NL',
						'NO',
						'NP',
						'NR',
						'NU',
						'NZ',
						'OM',
						'PA',
						'PE',
						'PF',
						'PG',
						'PH',
						'PK',
						'PL',
						'PM',
						'PN',
						'PR',
						'PS',
						'PT',
						'PY',
						'QA',
						'RE',
						'RO',
						'RS',
						'RU',
						'RW',
						'SA',
						'SB',
						'SC',
						'SD',
						'SE',
						'SG',
						'SH',
						'SI',
						'SJ',
						'SK',
						'SL',
						'SM',
						'SN',
						'SO',
						'SR',
						'SS',
						'ST',
						'SV',
						'SX',
						'SZ',
						'TA',
						'TC',
						'TD',
						'TF',
						'TG',
						'TH',
						'TJ',
						'TK',
						'TL',
						'TM',
						'TN',
						'TO',
						'TR',
						'TT',
						'TV',
						'TW',
						'TZ',
						'UA',
						'UG',
						'US',
						'UY',
						'UZ',
						'VA',
						'VC',
						'VE',
						'VG',
						'VN',
						'VU',
						'WF',
						'WS',
						'XK',
						'YE',
						'YT',
						'ZA',
						'ZM',
						'ZW',
						'ZZ',
					],
				},
			},
		},
	}),
	payment_pages_checkout_session_shipping_cost: () => ({
		type: 'object',
		description: '',
		required: [
			'amount_subtotal',
			'amount_tax',
			'amount_total',
			'shipping_rate',
		],
		properties: {
			amount_subtotal: {
				type: 'integer',
				description:
					'Total shipping cost before any discounts or taxes are applied.',
			},
			amount_tax: {
				type: 'integer',
				description:
					'Total tax amount applied due to shipping costs. If no tax was applied, defaults to 0.',
			},
			amount_total: {
				type: 'integer',
				description:
					'Total shipping cost after discounts and taxes are applied.',
			},
			shipping_rate: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded shipping_rate object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The ID of the ShippingRate for this order.',
			},
			taxes: {
				type: 'array',
				description: 'The taxes applied to the shipping rate.',
				items: { $ref: 'line_items_tax_amount' },
			},
		},
	}),
	payment_pages_checkout_session_shipping_option: () => ({
		type: 'object',
		description: '',
		required: ['shipping_amount', 'shipping_rate'],
		properties: {
			shipping_amount: {
				type: 'integer',
				description:
					'A non-negative integer in cents representing how much to charge.',
			},
			shipping_rate: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded shipping_rate object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The shipping rate.',
			},
		},
	}),
	payment_pages_checkout_session_tax_id: () => ({
		type: 'object',
		description: '',
		required: ['type', 'value'],
		properties: {
			type: {
				type: 'string',
				description:
					'The type of the tax ID, one of `ad_nrt`, `ar_cuit`, `eu_vat`, `bo_tin`, `br_cnpj`, `br_cpf`, `cn_tin`, `co_nit`, `cr_tin`, `do_rcn`, `ec_ruc`, `eu_oss_vat`, `hr_oib`, `pe_ruc`, `ro_tin`, `rs_pib`, `sv_nit`, `uy_ruc`, `ve_rif`, `vn_tin`, `gb_vat`, `nz_gst`, `au_abn`, `au_arn`, `in_gst`, `no_vat`, `no_voec`, `za_vat`, `ch_vat`, `mx_rfc`, `sg_uen`, `ru_inn`, `ru_kpp`, `ca_bn`, `hk_br`, `es_cif`, `pl_nip`, `it_cf`, `fo_vat`, `gi_tin`, `py_ruc`, `tw_vat`, `th_vat`, `jp_cn`, `jp_rn`, `jp_trn`, `li_uid`, `li_vat`, `lk_vat`, `my_itn`, `us_ein`, `kr_brn`, `ca_qst`, `ca_gst_hst`, `ca_pst_bc`,...',
				enum: [
					'ad_nrt',
					'ae_trn',
					'al_tin',
					'am_tin',
					'ao_tin',
					'ar_cuit',
					'au_abn',
					'au_acn',
					'au_arn',
					'au_wpn',
					'aw_tin',
					'az_tin',
					'ba_tin',
					'bb_tin',
					'bd_bin',
					'bf_ifu',
					'bg_uic',
					'bh_vat',
					'bj_ifu',
					'bo_tin',
					'br_cnpj',
					'br_cpf',
					'bs_tin',
					'bw_vat',
					'by_tin',
					'ca_bn',
					'ca_gst_hst',
					'ca_pst_bc',
					'ca_pst_mb',
					'ca_pst_sk',
					'ca_qst',
					'cd_nif',
					'ch_uid',
					'ch_vat',
					'ci_vat',
					'cl_tin',
					'cm_niu',
					'cn_tin',
					'co_nit',
					'cr_tin',
					'cv_nif',
					'cz_dic',
					'de_stn',
					'do_rcn',
					'ec_ruc',
					'eg_tin',
					'es_cif',
					'et_tin',
					'eu_oss_vat',
					'eu_vat',
					'fo_vat',
					'fr_siren',
					'fr_siret',
					'fr_spi',
					'gb_vat',
					'ge_vat',
					'gh_tin',
					'gi_tin',
					'gn_nif',
					'hk_br',
					'hr_oib',
					'hu_tin',
					'ic_nif',
					'id_npwp',
					'il_vat',
					'in_gst',
					'is_kt',
					'is_vat',
					'it_cf',
					'jp_cn',
					'jp_rn',
					'jp_trn',
					'ke_pin',
					'kg_tin',
					'kh_tin',
					'kr_brn',
					'kz_bin',
					'la_tin',
					'li_uid',
					'li_vat',
					'lk_vat',
					'ma_vat',
					'md_cf',
					'md_vat',
					'me_pib',
					'mk_vat',
					'mr_nif',
					'mu_vat',
					'mx_rfc',
					'my_frp',
					'my_itn',
					'my_sst',
					'mz_nuit',
					'ng_tin',
					'no_vat',
					'no_voec',
					'np_pan',
					'nz_bn',
					'nz_gst',
					'om_vat',
					'pe_ruc',
					'ph_tin',
					'pl_nip',
					'pt_nif',
					'py_ruc',
					'ro_tin',
					'rs_pib',
					'ru_inn',
					'ru_kpp',
					'sa_vat',
					'sg_gst',
					'sg_uen',
					'si_tin',
					'sm_coe',
					'sn_ninea',
					'sr_fin',
					'sv_nit',
					'th_vat',
					'tj_tin',
					'tr_tin',
					'tt_bir',
					'tt_vat',
					'tw_vat',
					'tz_vat',
					'ua_vat',
					'ug_tin',
					'unknown',
					'us_ein',
					'uy_ruc',
					'uz_tin',
					'uz_vat',
					've_rif',
					'vn_tin',
					'za_vat',
					'zm_tin',
					'zw_tin',
				],
			},
			value: {
				type: 'string',
				nullable: true,
				description: 'The value of the tax ID.',
				maxLength: 5000,
			},
		},
	}),
	payment_pages_checkout_session_tax_id_collection: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'required'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Indicates whether tax ID collection is enabled for the session',
			},
			required: {
				type: 'string',
				description:
					'Indicates whether a tax ID is required on the payment page',
				enum: ['if_supported', 'never'],
			},
		},
	}),
	payment_pages_checkout_session_total_details: () => ({
		type: 'object',
		description: '',
		required: ['amount_discount', 'amount_shipping', 'amount_tax'],
		properties: {
			amount_discount: {
				type: 'integer',
				description: 'This is the sum of all the discounts.',
			},
			amount_shipping: {
				type: 'integer',
				nullable: true,
				description: 'This is the sum of all the shipping amounts.',
			},
			amount_tax: {
				type: 'integer',
				description: 'This is the sum of all the tax amounts.',
			},
			breakdown: {
				$ref: 'payment_pages_checkout_session_total_details_resource_breakdown',
			},
		},
	}),
	payment_pages_checkout_session_total_details_resource_breakdown: () => ({
		type: 'object',
		description: '',
		required: ['discounts', 'taxes'],
		properties: {
			discounts: {
				type: 'array',
				description: 'The aggregated discounts.',
				items: { $ref: 'line_items_discount_amount' },
			},
			taxes: {
				type: 'array',
				description: 'The aggregated tax amounts by rate.',
				items: { $ref: 'line_items_tax_amount' },
			},
		},
	}),
	payment_pages_private_card_payment_method_options_resource_restrictions:
		() => ({
			type: 'object',
			description: '',
			properties: {
				brands_blocked: {
					type: 'array',
					description:
						"The card brands to block. If a customer enters or selects a card belonging to a blocked brand, they can't complete the payment.",
					items: {
						type: 'string',
						enum: [
							'american_express',
							'discover_global_network',
							'mastercard',
							'visa',
						],
					},
				},
				funding_types_blocked: {
					type: 'array',
					description:
						'Card funding types to block for this Checkout Session. Supported values are `credit`, `debit`, and `prepaid`.',
					items: { type: 'string', enum: ['credit', 'debit', 'prepaid'] },
				},
			},
		}),
	payment_record: () => ({
		type: 'object',
		description:
			'A Payment Record is a resource that allows you to represent payments that occur on- or off-Stripe. For example, you can create a Payment Record to model a payment made on a different payment processor, in order to mark an Invoice as paid and a Subscription as active. Payment Records consist of one or more Payment Attempt Records, which represent individual attempts made on a payment network.',
		required: [
			'amount',
			'amount_authorized',
			'amount_canceled',
			'amount_failed',
			'amount_guaranteed',
			'amount_refunded',
			'amount_requested',
			'application',
			'created',
			'customer_details',
			'customer_presence',
			'description',
			'id',
			'latest_payment_attempt_record',
			'livemode',
			'metadata',
			'object',
			'payment_method_details',
			'processor_details',
			'reported_by',
			'shipping_details',
		],
		properties: {
			amount: { $ref: 'payments_primitives_payment_records_resource_amount' },
			amount_authorized: {
				$ref: 'payments_primitives_payment_records_resource_amount',
			},
			amount_canceled: {
				$ref: 'payments_primitives_payment_records_resource_amount',
			},
			amount_failed: {
				$ref: 'payments_primitives_payment_records_resource_amount',
			},
			amount_guaranteed: {
				$ref: 'payments_primitives_payment_records_resource_amount',
			},
			amount_refunded: {
				$ref: 'payments_primitives_payment_records_resource_amount',
			},
			amount_requested: {
				$ref: 'payments_primitives_payment_records_resource_amount',
			},
			application: {
				type: 'string',
				nullable: true,
				description:
					'ID of the Connect application that created the PaymentRecord.',
				maxLength: 5000,
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			customer_details: {
				nullable: true,
				description: 'Customer information for this payment.',
				anyOf: [
					{
						$ref: 'payments_primitives_payment_records_resource_customer_details',
					},
				],
			},
			customer_presence: {
				type: 'string',
				nullable: true,
				description:
					'Indicates whether the customer was present in your checkout flow during this payment.',
				enum: ['off_session', 'on_session'],
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			latest_payment_attempt_record: {
				type: 'string',
				nullable: true,
				description:
					'ID of the latest Payment Attempt Record attached to this Payment Record.',
				maxLength: 5000,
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
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['payment_record'],
			},
			payment_method_details: {
				nullable: true,
				description:
					'Information about the Payment Method debited for this payment.',
				anyOf: [
					{
						$ref: 'payments_primitives_payment_records_resource_payment_method_details',
					},
				],
			},
			processor_details: {
				$ref: 'payments_primitives_payment_records_resource_processor_details',
			},
			reported_by: {
				type: 'string',
				description: 'Indicates who reported the payment.',
				enum: ['self', 'stripe'],
			},
			shipping_details: {
				nullable: true,
				description: 'Shipping information for this payment.',
				anyOf: [
					{
						$ref: 'payments_primitives_payment_records_resource_shipping_details',
					},
				],
			},
		},
	}),
	payment_source: () => ({
		anyOf: [
			{ $ref: 'account' },
			{ $ref: 'bank_account' },
			{ $ref: 'card' },
			{ $ref: 'source' },
		],
	}),
	payments_primitives_payment_records_resource_address: () => ({
		type: 'object',
		description: 'A representation of a physical address.',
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
	payments_primitives_payment_records_resource_amount: () => ({
		type: 'object',
		description:
			'A representation of an amount of money, consisting of an amount and a currency.',
		required: ['currency', 'value'],
		properties: {
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			value: {
				type: 'integer',
				description:
					"A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.",
			},
		},
	}),
	payments_primitives_payment_records_resource_billing_details: () => ({
		type: 'object',
		description: 'Billing details used by the customer for this payment.',
		required: ['address', 'email', 'name', 'phone'],
		properties: {
			address: { $ref: 'payments_primitives_payment_records_resource_address' },
			email: {
				type: 'string',
				nullable: true,
				description: 'The billing email associated with the method of payment.',
				maxLength: 5000,
			},
			name: {
				type: 'string',
				nullable: true,
				description: 'The billing name associated with the method of payment.',
				maxLength: 5000,
			},
			phone: {
				type: 'string',
				nullable: true,
				description:
					'The billing phone number associated with the method of payment.',
				maxLength: 5000,
			},
		},
	}),
	payments_primitives_payment_records_resource_customer_details: () => ({
		type: 'object',
		description: 'Information about the customer for this payment.',
		required: ['customer', 'email', 'name', 'phone'],
		properties: {
			customer: {
				type: 'string',
				nullable: true,
				description: 'ID of the Stripe Customer associated with this payment.',
				maxLength: 5000,
			},
			email: {
				type: 'string',
				nullable: true,
				description: "The customer's email address.",
				maxLength: 5000,
			},
			name: {
				type: 'string',
				nullable: true,
				description: "The customer's name.",
				maxLength: 5000,
			},
			phone: {
				type: 'string',
				nullable: true,
				description: "The customer's phone number.",
				maxLength: 5000,
			},
		},
	}),
	payments_primitives_payment_records_resource_payment_method_alma_details_resource_installments:
		() => ({
			type: 'object',
			description: '',
			required: ['count'],
			properties: {
				count: { type: 'integer', description: 'The number of installments.' },
			},
		}),
	payments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				card: {
					$ref: 'payments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding_resource_funding_card',
				},
				type: {
					type: 'string',
					nullable: true,
					description: 'funding type of the underlying payment method.',
					enum: ['card'],
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding_resource_funding_card:
		() => ({
			type: 'object',
			description: '',
			required: [
				'brand',
				'country',
				'exp_month',
				'exp_year',
				'funding',
				'last4',
			],
			properties: {
				brand: {
					type: 'string',
					nullable: true,
					description:
						'Card brand. Can be `American Express`, `Cartes Bancaires`, `Diners Club`, `Discover`, `Eftpos Australia`, `Girocard`, `JCB`, `MasterCard`, `UnionPay`, `Visa`, or `Unknown`.',
					maxLength: 5000,
				},
				country: {
					type: 'string',
					nullable: true,
					description:
						"Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.",
					maxLength: 5000,
				},
				exp_month: {
					type: 'integer',
					nullable: true,
					description:
						"Two-digit number representing the card's expiration month.",
				},
				exp_year: {
					type: 'integer',
					nullable: true,
					description:
						"Four-digit number representing the card's expiration year.",
				},
				funding: {
					type: 'string',
					nullable: true,
					description:
						'Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.',
					maxLength: 5000,
				},
				last4: {
					type: 'string',
					nullable: true,
					description: 'The last four digits of the card.',
					maxLength: 5000,
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_card_details:
		() => ({
			type: 'object',
			description: 'Details of the card used for this payment attempt.',
			required: [
				'authorization_code',
				'brand',
				'checks',
				'country',
				'exp_month',
				'exp_year',
				'funding',
				'installments',
				'last4',
				'network',
				'network_advice_code',
				'network_decline_code',
				'network_transaction_id',
				'stored_credential_usage',
				'three_d_secure',
				'wallet',
			],
			properties: {
				authorization_code: {
					type: 'string',
					nullable: true,
					description: 'The authorization code of the payment.',
					maxLength: 5000,
				},
				brand: {
					type: 'string',
					nullable: true,
					description:
						'Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.',
					enum: [
						'amex',
						'cartes_bancaires',
						'diners',
						'discover',
						'eftpos_au',
						'interac',
						'jcb',
						'link',
						'mastercard',
						'unionpay',
						'unknown',
						'visa',
					],
				},
				capture_before: {
					type: 'integer',
					format: 'unix-time',
					description:
						'When using manual capture, a future timestamp at which the charge will be automatically refunded if uncaptured.',
				},
				checks: {
					nullable: true,
					description:
						'Check results by Card networks on Card address and CVC at time of payment.',
					anyOf: [
						{
							$ref: 'payments_primitives_payment_records_resource_payment_method_card_details_resource_checks',
						},
					],
				},
				country: {
					type: 'string',
					nullable: true,
					description:
						"Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.",
					maxLength: 5000,
				},
				description: {
					type: 'string',
					nullable: true,
					description:
						'A high-level description of the type of cards issued in this range.',
					maxLength: 5000,
				},
				exp_month: {
					type: 'integer',
					nullable: true,
					description:
						"Two-digit number representing the card's expiration month.",
				},
				exp_year: {
					type: 'integer',
					nullable: true,
					description:
						"Four-digit number representing the card's expiration year.",
				},
				fingerprint: {
					type: 'string',
					nullable: true,
					description:
						'Uniquely identifies this particular card number. You can use this attribute to check whether two customers who’ve signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number. *As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*',
					maxLength: 5000,
				},
				funding: {
					type: 'string',
					nullable: true,
					description:
						'Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.',
					enum: ['credit', 'debit', 'prepaid', 'unknown'],
				},
				iin: {
					type: 'string',
					nullable: true,
					description: 'Issuer identification number of the card.',
					maxLength: 5000,
				},
				installments: {
					nullable: true,
					description: 'Installment details for this payment.',
					anyOf: [
						{
							$ref: 'payments_primitives_payment_records_resource_payment_method_card_details_resource_installments',
						},
					],
				},
				issuer: {
					type: 'string',
					nullable: true,
					description: "The name of the card's issuing bank.",
					maxLength: 5000,
				},
				last4: {
					type: 'string',
					nullable: true,
					description: 'The last four digits of the card.',
					maxLength: 5000,
				},
				moto: {
					type: 'boolean',
					nullable: true,
					description:
						'True if this payment was marked as MOTO and out of scope for SCA.',
				},
				network: {
					type: 'string',
					nullable: true,
					description:
						'Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.',
					enum: [
						'amex',
						'cartes_bancaires',
						'diners',
						'discover',
						'eftpos_au',
						'interac',
						'jcb',
						'link',
						'mastercard',
						'unionpay',
						'unknown',
						'visa',
					],
				},
				network_advice_code: {
					type: 'string',
					nullable: true,
					description:
						'Advice code from the card network for the failed payment.',
					maxLength: 5000,
				},
				network_decline_code: {
					type: 'string',
					nullable: true,
					description:
						'Decline code from the card network for the failed payment.',
					maxLength: 5000,
				},
				network_token: {
					nullable: true,
					description:
						'If this card has network token credentials, this contains the details of the network token credentials.',
					anyOf: [
						{
							$ref: 'payments_primitives_payment_records_resource_payment_method_card_details_resource_network_token',
						},
					],
				},
				network_transaction_id: {
					type: 'string',
					nullable: true,
					description:
						'This is used by the financial networks to identify a transaction. Visa calls this the Transaction ID, Mastercard calls this the Trace ID, and American Express calls this the Acquirer Reference Data. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.',
					maxLength: 5000,
				},
				stored_credential_usage: {
					type: 'string',
					nullable: true,
					description:
						'The transaction type that was passed for an off-session, Merchant-Initiated transaction, one of `recurring` or `unscheduled`.',
					enum: ['installment', 'recurring', 'unscheduled'],
				},
				three_d_secure: {
					nullable: true,
					description:
						'Populated if this transaction used 3D Secure authentication.',
					anyOf: [
						{
							$ref: 'payments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure',
						},
					],
				},
				wallet: {
					nullable: true,
					description:
						'If this Card is part of a card wallet, this contains the details of the card wallet.',
					anyOf: [
						{
							$ref: 'payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet',
						},
					],
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_card_details_resource_checks:
		() => ({
			type: 'object',
			description: '',
			required: [
				'address_line1_check',
				'address_postal_code_check',
				'cvc_check',
			],
			properties: {
				address_line1_check: {
					type: 'string',
					nullable: true,
					description:
						'If you provide a value for `address.line1`, the check result is one of `pass`, `fail`, `unavailable`, or `unchecked`.',
					enum: ['fail', 'pass', 'unavailable', 'unchecked'],
				},
				address_postal_code_check: {
					type: 'string',
					nullable: true,
					description:
						'If you provide an address postal code, the check result is one of `pass`, `fail`, `unavailable`, or `unchecked`.',
					enum: ['fail', 'pass', 'unavailable', 'unchecked'],
				},
				cvc_check: {
					type: 'string',
					nullable: true,
					description:
						'If you provide a CVC, the check results is one of `pass`, `fail`, `unavailable`, or `unchecked`.',
					enum: ['fail', 'pass', 'unavailable', 'unchecked'],
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_card_details_resource_installment_plan:
		() => ({
			type: 'object',
			description: '',
			required: ['count', 'interval', 'type'],
			properties: {
				count: {
					type: 'integer',
					nullable: true,
					description:
						'For `fixed_count` installment plans, this is the number of installment payments your customer will make to their credit card.',
				},
				interval: {
					type: 'string',
					nullable: true,
					description:
						'For `fixed_count` installment plans, this is the interval between installment payments your customer will make to their credit card. One of `month`.',
					enum: ['month'],
				},
				type: {
					type: 'string',
					description:
						'Type of installment plan, one of `fixed_count`, `revolving`, or `bonus`.',
					enum: ['bonus', 'fixed_count', 'revolving'],
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_card_details_resource_installments:
		() => ({
			type: 'object',
			description: '',
			required: ['plan'],
			properties: {
				plan: {
					nullable: true,
					description: 'Installment plan selected for the payment.',
					anyOf: [
						{
							$ref: 'payments_primitives_payment_records_resource_payment_method_card_details_resource_installment_plan',
						},
					],
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_card_details_resource_network_token:
		() => ({
			type: 'object',
			description: '',
			required: ['used'],
			properties: {
				used: {
					type: 'boolean',
					description:
						'Indicates if Stripe used a network token, either user provided or Stripe managed when processing the transaction.',
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure:
		() => ({
			type: 'object',
			description: '',
			required: [
				'authentication_flow',
				'electronic_commerce_indicator',
				'exemption_indicator',
				'exemption_indicator_applied',
				'result',
				'result_reason',
				'version',
			],
			properties: {
				authentication_flow: {
					type: 'string',
					nullable: true,
					description:
						'For authenticated transactions: Indicates how the issuing bank authenticated the customer.',
					enum: ['challenge', 'frictionless'],
				},
				electronic_commerce_indicator: {
					type: 'string',
					nullable: true,
					description:
						'The Electronic Commerce Indicator (ECI). A protocol-level field indicating what degree of authentication was performed.',
					enum: ['01', '02', '03', '04', '05', '06', '07'],
				},
				exemption_indicator: {
					type: 'string',
					nullable: true,
					description:
						'The exemption requested via 3DS and accepted by the issuer at authentication time.',
					enum: ['low_risk', 'none'],
				},
				exemption_indicator_applied: {
					type: 'boolean',
					nullable: true,
					description:
						"Whether Stripe requested the value of `exemption_indicator` in the transaction. This will depend on the outcome of Stripe's internal risk assessment.",
				},
				result: {
					type: 'string',
					nullable: true,
					description: 'Indicates the outcome of 3D Secure authentication.',
					enum: [
						'attempt_acknowledged',
						'authenticated',
						'data_share_only',
						'exempted',
						'failed',
						'not_supported',
						'processing_error',
					],
				},
				result_reason: {
					type: 'string',
					nullable: true,
					description:
						'Additional information about why 3D Secure succeeded or failed, based on the `result`.',
					enum: [
						'abandoned',
						'bypassed',
						'canceled',
						'card_not_enrolled',
						'network_not_supported',
						'protocol_error',
						'rejected',
					],
				},
				version: {
					type: 'string',
					nullable: true,
					description: 'The version of 3D Secure that was used.',
					enum: ['1.0.2', '2.1.0', '2.2.0', '2.3.0', '2.3.1'],
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				apple_pay: {
					$ref: 'payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_apple_pay',
				},
				dynamic_last4: {
					type: 'string',
					description:
						'(For tokenized numbers only.) The last four digits of the device account number.',
					maxLength: 5000,
				},
				google_pay: {
					$ref: 'payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_google_pay',
				},
				link: {
					$ref: 'payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_link',
				},
				type: {
					type: 'string',
					description:
						'The type of the card wallet, one of `apple_pay`, `google_pay`, or `link`. An additional hash is included on the Wallet subhash with a name matching this value. It contains additional information specific to the card wallet type.',
					maxLength: 5000,
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_apple_pay:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				type: {
					type: 'string',
					description:
						'Type of the apple_pay transaction, one of `apple_pay` or `apple_pay_later`.',
					maxLength: 5000,
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_google_pay:
		() => ({ type: 'object', description: '', properties: {} }),
	payments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_link:
		() => ({ type: 'object', description: '', properties: {} }),
	payments_primitives_payment_records_resource_payment_method_custom_details:
		() => ({
			type: 'object',
			description:
				'Custom Payment Methods represent Payment Method types not modeled directly in the Stripe API. This resource consists of details about the custom payment method used for this payment attempt.',
			required: ['display_name', 'type'],
			properties: {
				display_name: {
					type: 'string',
					description:
						'Display name for the custom (user-defined) payment method type used to make this payment.',
					maxLength: 5000,
				},
				type: {
					type: 'string',
					nullable: true,
					description:
						'The custom payment method type associated with this payment.',
					maxLength: 5000,
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_details: () => ({
		type: 'object',
		description:
			'Details about the Payment Method used in this payment attempt.',
		required: ['billing_details', 'payment_method', 'type'],
		properties: {
			ach_credit_transfer: {
				$ref: 'payment_method_details_ach_credit_transfer',
			},
			ach_debit: { $ref: 'payment_method_details_ach_debit' },
			acss_debit: { $ref: 'payment_method_details_payment_record_acss_debit' },
			affirm: { $ref: 'payment_method_details_payment_record_affirm' },
			afterpay_clearpay: {
				$ref: 'payment_method_details_payment_record_afterpay_clearpay',
			},
			alipay: { $ref: 'payment_method_details_payment_record_alipay' },
			alma: { $ref: 'payment_method_details_payment_record_alma' },
			amazon_pay: { $ref: 'payment_method_details_payment_record_amazon_pay' },
			au_becs_debit: {
				$ref: 'payment_method_details_payment_record_au_becs_debit',
			},
			bacs_debit: { $ref: 'payment_method_details_payment_record_bacs_debit' },
			bancontact: { $ref: 'payment_method_details_payment_record_bancontact' },
			billie: { $ref: 'payment_method_details_payment_record_billie' },
			billing_details: {
				nullable: true,
				description:
					'The billing details associated with the method of payment.',
				anyOf: [
					{
						$ref: 'payments_primitives_payment_records_resource_billing_details',
					},
				],
			},
			bizum: { $ref: 'payment_method_details_payment_record_bizum' },
			blik: { $ref: 'payment_method_details_payment_record_blik' },
			boleto: { $ref: 'payment_method_details_payment_record_boleto' },
			card: {
				$ref: 'payments_primitives_payment_records_resource_payment_method_card_details',
			},
			card_present: { $ref: 'payment_method_details_card_present' },
			cashapp: { $ref: 'payment_method_details_payment_record_cashapp' },
			crypto: { $ref: 'payment_method_details_crypto' },
			custom: {
				$ref: 'payments_primitives_payment_records_resource_payment_method_custom_details',
			},
			customer_balance: { $ref: 'payment_method_details_customer_balance' },
			eps: { $ref: 'payment_method_details_payment_record_eps' },
			fpx: { $ref: 'payment_method_details_fpx' },
			giropay: { $ref: 'payment_method_details_payment_record_giropay' },
			grabpay: { $ref: 'payment_method_details_grabpay' },
			ideal: { $ref: 'payment_method_details_payment_record_ideal' },
			interac_present: { $ref: 'payment_method_details_interac_present' },
			kakao_pay: { $ref: 'payment_method_details_payment_record_kakao_pay' },
			klarna: { $ref: 'payment_method_details_payment_record_klarna' },
			konbini: { $ref: 'payment_method_details_payment_record_konbini' },
			kr_card: { $ref: 'payment_method_details_kr_card' },
			link: { $ref: 'payment_method_details_payment_record_link' },
			mb_way: { $ref: 'payment_method_details_payment_record_mb_way' },
			mobilepay: { $ref: 'payment_method_details_payment_record_mobilepay' },
			momo: { $ref: 'payment_method_details_payment_record_momo' },
			multibanco: { $ref: 'payment_method_details_payment_record_multibanco' },
			naver_pay: { $ref: 'payment_method_details_payment_record_naver_pay' },
			nz_bank_account: {
				$ref: 'payment_method_details_payment_record_nz_bank_account',
			},
			oxxo: { $ref: 'payment_method_details_payment_record_oxxo' },
			p24: { $ref: 'payment_method_details_payment_record_p24' },
			pay_by_bank: {
				$ref: 'payment_method_details_payment_record_pay_by_bank',
			},
			payco: { $ref: 'payment_method_details_payment_record_payco' },
			payment_method: {
				type: 'string',
				nullable: true,
				description:
					'ID of the Stripe PaymentMethod used to make this payment.',
				maxLength: 5000,
			},
			paynow: { $ref: 'payment_method_details_payment_record_paynow' },
			paypal: { $ref: 'payment_method_details_paypal' },
			paypay: { $ref: 'payment_method_details_payment_record_paypay' },
			payto: { $ref: 'payment_method_details_payment_record_payto' },
			pix: { $ref: 'payment_method_details_payment_record_pix' },
			promptpay: { $ref: 'payment_method_details_payment_record_promptpay' },
			revolut_pay: {
				$ref: 'payment_method_details_payment_record_revolut_pay',
			},
			samsung_pay: {
				$ref: 'payment_method_details_payment_record_samsung_pay',
			},
			satispay: { $ref: 'payment_method_details_payment_record_satispay' },
			scalapay: { $ref: 'payment_method_details_payment_record_scalapay' },
			sepa_credit_transfer: {
				$ref: 'payment_method_details_sepa_credit_transfer',
			},
			sepa_debit: { $ref: 'payment_method_details_payment_record_sepa_debit' },
			sequra: { $ref: 'payment_method_details_payment_record_sequra' },
			sofort: { $ref: 'payment_method_details_payment_record_sofort' },
			stripe_account: { $ref: 'payment_method_details_stripe_account' },
			sunbit: { $ref: 'payment_method_details_payment_record_sunbit' },
			swish: { $ref: 'payment_method_details_payment_record_swish' },
			twint: { $ref: 'payment_method_details_payment_record_twint' },
			type: {
				type: 'string',
				description:
					'The type of transaction-specific details of the payment method used in the payment. See [PaymentMethod.type](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type) for the full list of possible types. An additional hash is included on `payment_method_details` with a name matching this value. It contains information specific to the payment method.',
				maxLength: 5000,
			},
			upi: { $ref: 'payment_method_details_payment_record_upi' },
			us_bank_account: {
				$ref: 'payment_method_details_payment_record_us_bank_account',
			},
			wechat: { $ref: 'payment_method_details_wechat' },
			wechat_pay: { $ref: 'payment_method_details_payment_record_wechat_pay' },
			zip: { $ref: 'payment_method_details_payment_record_zip' },
		},
	}),
	payments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details:
		() => ({
			type: 'object',
			description: '',
			required: ['address'],
			properties: {
				address: {
					nullable: true,
					description: "The payer's address",
					anyOf: [
						{
							$ref: 'payments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details_resource_payer_details_address',
						},
					],
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details_resource_payer_details_address:
		() => ({
			type: 'object',
			description: '',
			required: ['country'],
			properties: {
				country: {
					type: 'string',
					nullable: true,
					description: 'The payer address country',
					maxLength: 5000,
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_konbini_details_resource_store:
		() => ({
			type: 'object',
			description: '',
			required: ['chain'],
			properties: {
				chain: {
					type: 'string',
					nullable: true,
					description:
						'The name of the convenience store chain where the payment was completed.',
					enum: ['familymart', 'lawson', 'ministop', 'seicomart'],
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_mobilepay_details_resource_card:
		() => ({
			type: 'object',
			description: '',
			required: ['brand', 'country', 'exp_month', 'exp_year', 'last4'],
			properties: {
				brand: {
					type: 'string',
					nullable: true,
					description: 'Brand of the card used in the transaction',
					maxLength: 5000,
				},
				country: {
					type: 'string',
					nullable: true,
					description:
						'Two-letter ISO code representing the country of the card',
					maxLength: 5000,
				},
				exp_month: {
					type: 'integer',
					nullable: true,
					description:
						"Two digit number representing the card's expiration month",
				},
				exp_year: {
					type: 'integer',
					nullable: true,
					description:
						"Two digit number representing the card's expiration year",
				},
				last4: {
					type: 'string',
					nullable: true,
					description: 'The last 4 digits of the card',
					maxLength: 5000,
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				card: {
					$ref: 'payments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding_resource_funding_card',
				},
				type: {
					type: 'string',
					nullable: true,
					description: 'Funding type of the underlying payment method.',
					enum: ['card'],
				},
			},
		}),
	payments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding_resource_funding_card:
		() => ({
			type: 'object',
			description: '',
			required: [
				'brand',
				'country',
				'exp_month',
				'exp_year',
				'funding',
				'last4',
			],
			properties: {
				brand: {
					type: 'string',
					nullable: true,
					description:
						'Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.',
					maxLength: 5000,
				},
				country: {
					type: 'string',
					nullable: true,
					description:
						"Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.",
					maxLength: 5000,
				},
				exp_month: {
					type: 'integer',
					nullable: true,
					description:
						"Two-digit number representing the card's expiration month.",
				},
				exp_year: {
					type: 'integer',
					nullable: true,
					description:
						"Four-digit number representing the card's expiration year.",
				},
				funding: {
					type: 'string',
					nullable: true,
					description:
						'Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.',
					maxLength: 5000,
				},
				last4: {
					type: 'string',
					nullable: true,
					description: 'The last four digits of the card.',
					maxLength: 5000,
				},
			},
		}),
	payments_primitives_payment_records_resource_processor_details: () => ({
		type: 'object',
		description: 'Processor information associated with this payment.',
		required: ['type'],
		properties: {
			custom: {
				$ref: 'payments_primitives_payment_records_resource_processor_details_resource_custom_details',
			},
			type: {
				type: 'string',
				description: 'The processor used for this payment attempt.',
				enum: ['custom'],
			},
		},
	}),
	payments_primitives_payment_records_resource_processor_details_resource_custom_details:
		() => ({
			type: 'object',
			description:
				'Custom processors represent payment processors not modeled directly in the Stripe API. This resource consists of details about the custom processor used for this payment attempt.',
			required: ['payment_reference'],
			properties: {
				payment_reference: {
					type: 'string',
					nullable: true,
					description:
						'An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.',
					maxLength: 5000,
				},
			},
		}),
	payments_primitives_payment_records_resource_shipping_details: () => ({
		type: 'object',
		description:
			"The customer's shipping information associated with this payment.",
		required: ['address', 'name', 'phone'],
		properties: {
			address: { $ref: 'payments_primitives_payment_records_resource_address' },
			name: {
				type: 'string',
				nullable: true,
				description: "The shipping recipient's name.",
				maxLength: 5000,
			},
			phone: {
				type: 'string',
				nullable: true,
				description: "The shipping recipient's phone number.",
				maxLength: 5000,
			},
		},
	}),
	payout: () => ({
		type: 'object',
		description:
			'A `Payout` object is created when you receive funds from Stripe, or when you initiate a payout to either a bank account or debit card of a [connected Stripe account](https://docs.stripe.com/docs/connect/bank-debit-card-payouts). You can retrieve individual payouts, and list all payouts. Payouts are made on [varying schedules](https://docs.stripe.com/docs/connect/manage-payout-schedule), depending on your country and industry. Related guide: [Receiving payouts](https://docs.stripe.com/payouts)',
		required: [
			'amount',
			'application_fee',
			'application_fee_amount',
			'arrival_date',
			'automatic',
			'balance_transaction',
			'created',
			'currency',
			'description',
			'destination',
			'failure_balance_transaction',
			'failure_code',
			'failure_message',
			'id',
			'livemode',
			'metadata',
			'method',
			'object',
			'original_payout',
			'payout_method',
			'reconciliation_status',
			'reversed_by',
			'source_type',
			'statement_descriptor',
			'status',
			'trace_id',
			'type',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The amount (in cents (or local equivalent)) that transfers to your bank account or debit card.',
			},
			application_fee: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded application_fee object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The application fee (if any) for the payout. [See the Connect documentation](https://docs.stripe.com/connect/instant-payouts#monetization-and-fees) for details.',
			},
			application_fee_amount: {
				type: 'integer',
				nullable: true,
				description:
					'The amount of the application fee (if any) requested for the payout. [See the Connect documentation](https://docs.stripe.com/connect/instant-payouts#monetization-and-fees) for details.',
			},
			arrival_date: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Date that you can expect the payout to arrive in the bank. This factors in delays to account for weekends or bank holidays.',
			},
			automatic: {
				type: 'boolean',
				description:
					"Returns `true` if the payout is created by an [automated payout schedule](https://docs.stripe.com/payouts#payout-schedule) and `false` if it's [requested manually](https://stripe.com/docs/payouts#manual-payouts).",
			},
			balance_transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded balance_transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'ID of the balance transaction that describes the impact of this payout on your account balance.',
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
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			destination: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded external_account or deleted_external_account object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'ID of the bank account or card the payout is sent to.',
			},
			failure_balance_transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded balance_transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'If the payout fails or cancels, this is the ID of the balance transaction that reverses the initial balance transaction and returns the funds from the failed payout back in your balance.',
			},
			failure_code: {
				type: 'string',
				nullable: true,
				description:
					'Error code that provides a reason for a payout failure, if available.',
				maxLength: 5000,
			},
			failure_message: {
				type: 'string',
				nullable: true,
				description:
					'Message that provides the reason for a payout failure, if available.',
				maxLength: 5000,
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
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			method: {
				type: 'string',
				description:
					'The method used to send this payout, which can be `standard` or `instant`. `instant` is supported for payouts to debit cards and bank accounts in certain countries. Learn more about [bank support for Instant Payouts](https://stripe.com/docs/payouts/instant-payouts-banks).',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['payout'],
			},
			original_payout: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payout object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'If the payout reverses another, this is the ID of the original payout.',
			},
			payout_method: {
				type: 'string',
				nullable: true,
				description: 'ID of the v2 FinancialAccount the funds are sent to.',
				maxLength: 5000,
			},
			reconciliation_status: {
				type: 'string',
				description:
					'If `completed`, you can use the [Balance Transactions API](https://docs.stripe.com/api/balance_transactions/list#balance_transaction_list-payout) to list all balance transactions that are paid out in this payout.',
				enum: ['completed', 'in_progress', 'not_applicable'],
			},
			reversed_by: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payout object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'If the payout reverses, this is the ID of the payout that reverses this payout.',
			},
			source_type: {
				type: 'string',
				description:
					'The source balance this payout came from, which can be one of the following: `card`, `fpx`, or `bank_account`.',
				maxLength: 5000,
			},
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					"Extra information about a payout that displays on the user's bank statement.",
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					"Current status of the payout: `paid`, `pending`, `in_transit`, `canceled` or `failed`. A payout is `pending` until it's submitted to the bank, when it becomes `in_transit`. The status changes to `paid` if the transaction succeeds, or to `failed` or `canceled` (within 5 business days). Some payouts that fail might initially show as `paid`, then change to `failed`.",
				maxLength: 5000,
			},
			trace_id: {
				nullable: true,
				description:
					'A value that generates from the beneficiary\'s bank that allows users to track payouts with their bank. Banks might call this a "reference number" or something similar.',
				anyOf: [{ $ref: 'payouts_trace_id' }],
			},
			type: {
				type: 'string',
				description: 'Can be `bank_account` or `card`.',
				enum: ['bank_account', 'card'],
			},
		},
	}),
	payouts_trace_id: () => ({
		type: 'object',
		description: '',
		required: ['status', 'value'],
		properties: {
			status: {
				type: 'string',
				description:
					'Possible values are `pending`, `supported`, and `unsupported`. When `payout.status` is `pending` or `in_transit`, this will be `pending`. When the payout transitions to `paid`, `failed`, or `canceled`, this status will become `supported` or `unsupported` shortly after in most cases. In some cases, this may appear as `pending` for up to 10 days after `arrival_date` until transitioning to `supported` or `unsupported`.',
				maxLength: 5000,
			},
			value: {
				type: 'string',
				nullable: true,
				description:
					'The trace ID value if `trace_id.status` is `supported`, otherwise `nil`.',
				maxLength: 5000,
			},
		},
	}),
	paypal_seller_protection: () => ({
		type: 'object',
		description: '',
		required: ['dispute_categories', 'status'],
		properties: {
			dispute_categories: {
				type: 'array',
				nullable: true,
				description:
					'An array of conditions that are covered for the transaction, if applicable.',
				items: { type: 'string', enum: ['fraudulent', 'product_not_received'] },
			},
			status: {
				type: 'string',
				description:
					"Indicates whether the transaction is eligible for PayPal's seller protection.",
				enum: ['eligible', 'not_eligible', 'partially_eligible'],
			},
		},
	}),
	person: () => ({
		type: 'object',
		description:
			'This is an object representing a person associated with a Stripe account. A platform can only access a subset of data in a person for an account where [account.controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`, which includes Standard and Express accounts, after creating an Account Link or Account Session to start Connect onboarding. See the [Standard onboarding](https://docs.stripe.com/connect/standard-accounts) or [Express onboarding](https://docs.stripe.com/connect/express-accounts) documentation...',
		required: ['created', 'id', 'object'],
		properties: {
			account: {
				type: 'string',
				description: 'The account the person is associated with.',
				maxLength: 5000,
			},
			additional_tos_acceptances: { $ref: 'person_additional_tos_acceptances' },
			address: { $ref: 'address' },
			address_kana: {
				nullable: true,
				description: "The Kana variation of the person's address (Japan only).",
				anyOf: [{ $ref: 'legal_entity_japan_address' }],
			},
			address_kanji: {
				nullable: true,
				description:
					"The Kanji variation of the person's address (Japan only).",
				anyOf: [{ $ref: 'legal_entity_japan_address' }],
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			dob: { $ref: 'legal_entity_dob' },
			email: {
				type: 'string',
				nullable: true,
				description:
					"The person's email address. Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
				maxLength: 5000,
			},
			first_name: {
				type: 'string',
				nullable: true,
				description:
					"The person's first name. Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
				maxLength: 5000,
			},
			first_name_kana: {
				type: 'string',
				nullable: true,
				description:
					"The Kana variation of the person's first name (Japan only). Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
				maxLength: 5000,
			},
			first_name_kanji: {
				type: 'string',
				nullable: true,
				description:
					"The Kanji variation of the person's first name (Japan only). Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
				maxLength: 5000,
			},
			full_name_aliases: {
				type: 'array',
				description:
					'A list of alternate names or aliases that the person is known by. Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.',
				items: { type: 'string', maxLength: 5000 },
			},
			future_requirements: {
				nullable: true,
				description:
					'Information about the [upcoming new requirements for this person](https://docs.stripe.com/connect/custom-accounts/future-requirements), including what information needs to be collected, and by when.',
				anyOf: [{ $ref: 'person_future_requirements' }],
			},
			gender: {
				type: 'string',
				nullable: true,
				description: "The person's gender.",
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			id_number_provided: {
				type: 'boolean',
				description:
					"Whether the person's `id_number` was provided. True if either the full ID number was provided or if only the required part of the ID number was provided (ex. last four of an individual's SSN for the US indicated by `ssn_last_4_provided`).",
			},
			id_number_secondary_provided: {
				type: 'boolean',
				description: "Whether the person's `id_number_secondary` was provided.",
			},
			last_name: {
				type: 'string',
				nullable: true,
				description:
					"The person's last name. Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
				maxLength: 5000,
			},
			last_name_kana: {
				type: 'string',
				nullable: true,
				description:
					"The Kana variation of the person's last name (Japan only). Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
				maxLength: 5000,
			},
			last_name_kanji: {
				type: 'string',
				nullable: true,
				description:
					"The Kanji variation of the person's last name (Japan only). Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
				maxLength: 5000,
			},
			maiden_name: {
				type: 'string',
				nullable: true,
				description: "The person's maiden name.",
				maxLength: 5000,
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			nationality: {
				type: 'string',
				nullable: true,
				description: 'The country where the person is a national.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['person'],
			},
			phone: {
				type: 'string',
				nullable: true,
				description: "The person's phone number.",
				maxLength: 5000,
			},
			political_exposure: {
				type: 'string',
				description:
					'Indicates if the person or any of their representatives, family members, or other closely related persons, declares that they hold or have held an important public job or function, in any jurisdiction.',
				enum: ['existing', 'none'],
			},
			registered_address: { $ref: 'address' },
			relationship: { $ref: 'person_relationship' },
			requirements: {
				nullable: true,
				description:
					'Information about the requirements for this person, including what information needs to be collected, and by when.',
				anyOf: [{ $ref: 'person_requirements' }],
			},
			ssn_last_4_provided: {
				type: 'boolean',
				description:
					"Whether the last four digits of the person's Social Security number have been provided (U.S. only).",
			},
			us_cfpb_data: {
				nullable: true,
				description: 'Demographic data related to the person.',
				anyOf: [{ $ref: 'person_us_cfpb_data' }],
			},
			verification: { $ref: 'legal_entity_person_verification' },
		},
	}),
	person_additional_tos_acceptance: () => ({
		type: 'object',
		description: '',
		required: ['date', 'ip', 'user_agent'],
		properties: {
			date: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The Unix timestamp marking when the legal guardian accepted the service agreement.',
			},
			ip: {
				type: 'string',
				nullable: true,
				description:
					'The IP address from which the legal guardian accepted the service agreement.',
				maxLength: 5000,
			},
			user_agent: {
				type: 'string',
				nullable: true,
				description:
					'The user agent of the browser from which the legal guardian accepted the service agreement.',
				maxLength: 5000,
			},
		},
	}),
	person_additional_tos_acceptances: () => ({
		type: 'object',
		description: '',
		required: ['account'],
		properties: {
			account: {
				nullable: true,
				description:
					"Details on the legal guardian's acceptance of the main Stripe service agreement.",
				anyOf: [{ $ref: 'person_additional_tos_acceptance' }],
			},
		},
	}),
	person_ethnicity_details: () => ({
		type: 'object',
		description: '',
		required: ['ethnicity', 'ethnicity_other'],
		properties: {
			ethnicity: {
				type: 'array',
				nullable: true,
				description: 'The persons ethnicity',
				items: {
					type: 'string',
					enum: [
						'cuban',
						'hispanic_or_latino',
						'mexican',
						'not_hispanic_or_latino',
						'other_hispanic_or_latino',
						'prefer_not_to_answer',
						'puerto_rican',
					],
				},
			},
			ethnicity_other: {
				type: 'string',
				nullable: true,
				description: 'Please specify your origin, when other is selected.',
				maxLength: 5000,
			},
		},
	}),
	person_future_requirements: () => ({
		type: 'object',
		description: '',
		required: [
			'alternatives',
			'currently_due',
			'errors',
			'eventually_due',
			'past_due',
			'pending_verification',
		],
		properties: {
			alternatives: {
				type: 'array',
				nullable: true,
				description:
					'Fields that are due and can be resolved by providing the corresponding alternative fields instead. Many alternatives can list the same `original_fields_due`, and any of these alternatives can serve as a pathway for attempting to resolve the fields again. Re-providing `original_fields_due` also serves as a pathway for attempting to resolve the fields again.',
				items: { $ref: 'account_requirements_alternative' },
			},
			currently_due: {
				type: 'array',
				description:
					"Fields that need to be resolved to keep the person's account enabled. If not resolved by the account's `future_requirements[current_deadline]`, these fields will transition to the main `requirements` hash, and may immediately become `past_due`, but the account may also be given a grace period depending on the account's enablement state prior to transition.",
				items: { type: 'string', maxLength: 5000 },
			},
			errors: {
				type: 'array',
				description:
					'Fields that are `currently_due` and need to be collected again because validation or verification failed.',
				items: { $ref: 'account_requirements_error' },
			},
			eventually_due: {
				type: 'array',
				description:
					"Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well, and the account's `future_requirements[current_deadline]` becomes set.",
				items: { type: 'string', maxLength: 5000 },
			},
			past_due: {
				type: 'array',
				description:
					"Fields that haven't been resolved by the account's `requirements.current_deadline`. These fields need to be resolved to enable the person's account. `future_requirements.past_due` is a subset of `requirements.past_due`.",
				items: { type: 'string', maxLength: 5000 },
			},
			pending_verification: {
				type: 'array',
				description:
					'Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`. Fields might appear in `eventually_due`, `currently_due`, `past_due` or `alternatives` and in `pending_verification` if one verification fails but another is still pending.',
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	person_race_details: () => ({
		type: 'object',
		description: '',
		required: ['race', 'race_other'],
		properties: {
			race: {
				type: 'array',
				nullable: true,
				description: 'The persons race.',
				items: {
					type: 'string',
					enum: [
						'african_american',
						'american_indian_or_alaska_native',
						'asian',
						'asian_indian',
						'black_or_african_american',
						'chinese',
						'ethiopian',
						'filipino',
						'guamanian_or_chamorro',
						'haitian',
						'jamaican',
						'japanese',
						'korean',
						'native_hawaiian',
						'native_hawaiian_or_other_pacific_islander',
						'nigerian',
						'other_asian',
						'other_black_or_african_american',
						'other_pacific_islander',
						'prefer_not_to_answer',
						'samoan',
						'somali',
						'vietnamese',
						'white',
					],
				},
			},
			race_other: {
				type: 'string',
				nullable: true,
				description: 'Please specify your race, when other is selected.',
				maxLength: 5000,
			},
		},
	}),
	person_relationship: () => ({
		type: 'object',
		description: '',
		required: [
			'authorizer',
			'director',
			'executive',
			'legal_guardian',
			'owner',
			'percent_ownership',
			'representative',
			'title',
		],
		properties: {
			authorizer: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the person is the authorizer of the account's representative.",
			},
			director: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the person is a director of the account's legal entity. Directors are typically members of the governing board of the company, or responsible for ensuring the company meets its regulatory obligations.",
			},
			executive: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the person has significant responsibility to control, manage, or direct the organization.',
			},
			legal_guardian: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the person is the legal guardian of the account's representative.",
			},
			owner: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the person is an owner of the account’s legal entity.',
			},
			percent_ownership: {
				type: 'number',
				nullable: true,
				description:
					"The percent owned by the person of the account's legal entity.",
			},
			representative: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the person is authorized as the primary representative of the account. This is the person nominated by the business to provide information about themselves, and general information about the account. There can only be one representative at any given time. At the time the account is created, this person should be set to the person responsible for opening the account.',
			},
			title: {
				type: 'string',
				nullable: true,
				description: "The person's title (e.g., CEO, Support Engineer).",
				maxLength: 5000,
			},
		},
	}),
	person_requirements: () => ({
		type: 'object',
		description: '',
		required: [
			'alternatives',
			'currently_due',
			'errors',
			'eventually_due',
			'past_due',
			'pending_verification',
		],
		properties: {
			alternatives: {
				type: 'array',
				nullable: true,
				description:
					'Fields that are due and can be resolved by providing the corresponding alternative fields instead. Many alternatives can list the same `original_fields_due`, and any of these alternatives can serve as a pathway for attempting to resolve the fields again. Re-providing `original_fields_due` also serves as a pathway for attempting to resolve the fields again.',
				items: { $ref: 'account_requirements_alternative' },
			},
			currently_due: {
				type: 'array',
				description:
					"Fields that need to be resolved to keep the person's account enabled. If not resolved by the account's `current_deadline`, these fields will appear in `past_due` as well, and the account is disabled.",
				items: { type: 'string', maxLength: 5000 },
			},
			errors: {
				type: 'array',
				description:
					'Fields that are `currently_due` and need to be collected again because validation or verification failed.',
				items: { $ref: 'account_requirements_error' },
			},
			eventually_due: {
				type: 'array',
				description:
					"Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well, and the account's `current_deadline` becomes set.",
				items: { type: 'string', maxLength: 5000 },
			},
			past_due: {
				type: 'array',
				description:
					"Fields that haven't been resolved by `current_deadline`. These fields need to be resolved to enable the person's account.",
				items: { type: 'string', maxLength: 5000 },
			},
			pending_verification: {
				type: 'array',
				description:
					'Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`. Fields might appear in `eventually_due`, `currently_due`, `past_due` or `alternatives` and in `pending_verification` if one verification fails but another is still pending.',
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	person_us_cfpb_data: () => ({
		type: 'object',
		description: '',
		required: ['ethnicity_details', 'race_details', 'self_identified_gender'],
		properties: {
			ethnicity_details: {
				nullable: true,
				description: 'The persons ethnicity details',
				anyOf: [{ $ref: 'person_ethnicity_details' }],
			},
			race_details: {
				nullable: true,
				description: 'The persons race details',
				anyOf: [{ $ref: 'person_race_details' }],
			},
			self_identified_gender: {
				type: 'string',
				nullable: true,
				description: 'The persons self-identified gender',
				maxLength: 5000,
			},
		},
	}),
	plan: () => ({
		type: 'object',
		description:
			'You can now model subscriptions more flexibly using the [Prices API](https://docs.stripe.com/api#prices). It replaces the Plans API and is backwards compatible to simplify your migration. Plans define the base price, currency, and billing cycle for recurring purchases of products. [Products](https://docs.stripe.com/api#products) help you track inventory or provisioning, and plans help you track pricing. Different physical goods or levels of service should be represented by products, and pricing options should be represented by plans. This approach lets you change prices without having to...',
		required: [
			'active',
			'amount',
			'amount_decimal',
			'billing_scheme',
			'created',
			'currency',
			'id',
			'interval',
			'interval_count',
			'livemode',
			'metadata',
			'meter',
			'nickname',
			'object',
			'product',
			'tiers_mode',
			'transform_usage',
			'trial_period_days',
			'usage_type',
		],
		properties: {
			active: {
				type: 'boolean',
				description: 'Whether the plan can be used for new purchases.',
			},
			amount: {
				type: 'integer',
				nullable: true,
				description:
					'The unit amount in cents (or local equivalent) to be charged, represented as a whole integer if possible. Only set if `billing_scheme=per_unit`.',
			},
			amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'The unit amount in cents (or local equivalent) to be charged, represented as a decimal string with at most 12 decimal places. Only set if `billing_scheme=per_unit`.',
			},
			billing_scheme: {
				type: 'string',
				description:
					'Describes how to compute the price per period. Either `per_unit` or `tiered`. `per_unit` indicates that the fixed amount (specified in `amount`) will be charged per unit in `quantity` (for plans with `usage_type=licensed`), or per unit of total usage (for plans with `usage_type=metered`). `tiered` indicates that the unit pricing will be computed using a tiering strategy as defined using the `tiers` and `tiers_mode` attributes.',
				enum: ['per_unit', 'tiered'],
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
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			interval: {
				type: 'string',
				description:
					'The frequency at which a subscription is billed. One of `day`, `week`, `month` or `year`.',
				enum: ['day', 'month', 'week', 'year'],
			},
			interval_count: {
				type: 'integer',
				description:
					'The number of intervals (specified in the `interval` attribute) between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months.',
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
			meter: {
				type: 'string',
				nullable: true,
				description: 'The meter tracking the usage of a metered price',
				maxLength: 5000,
			},
			nickname: {
				type: 'string',
				nullable: true,
				description: 'A brief description of the plan, hidden from customers.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['plan'],
			},
			product: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded product or deleted_product object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The product whose pricing this plan determines.',
			},
			tiers: {
				type: 'array',
				description:
					'Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.',
				items: { $ref: 'plan_tier' },
			},
			tiers_mode: {
				type: 'string',
				nullable: true,
				description:
					'Defines if the tiering price should be `graduated` or `volume` based. In `volume`-based tiering, the maximum quantity within a period determines the per unit price. In `graduated` tiering, pricing can change as the quantity grows.',
				enum: ['graduated', 'volume'],
			},
			transform_usage: {
				nullable: true,
				description:
					'Apply a transformation to the reported usage or set quantity before computing the amount billed. Cannot be combined with `tiers`.',
				anyOf: [{ $ref: 'transform_usage' }],
			},
			trial_period_days: {
				type: 'integer',
				nullable: true,
				description:
					'Default number of trial days when subscribing a customer to this plan using [`trial_from_plan=true`](https://docs.stripe.com/api#create_subscription-trial_from_plan).',
			},
			usage_type: {
				type: 'string',
				description:
					'Configures how the quantity per period should be determined. Can be either `metered` or `licensed`. `licensed` automatically bills the `quantity` set when adding it to a subscription. `metered` aggregates the total usage based on usage records. Defaults to `licensed`.',
				enum: ['licensed', 'metered'],
			},
		},
	}),
	plan_tier: () => ({
		type: 'object',
		description: '',
		required: [
			'flat_amount',
			'flat_amount_decimal',
			'unit_amount',
			'unit_amount_decimal',
			'up_to',
		],
		properties: {
			flat_amount: {
				type: 'integer',
				nullable: true,
				description: 'Price for the entire tier.',
			},
			flat_amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'Same as `flat_amount`, but contains a decimal value with at most 12 decimal places.',
			},
			unit_amount: {
				type: 'integer',
				nullable: true,
				description: 'Per unit price for units relevant to the tier.',
			},
			unit_amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'Same as `unit_amount`, but contains a decimal value with at most 12 decimal places.',
			},
			up_to: {
				type: 'integer',
				nullable: true,
				description:
					'Up to and including to this quantity will be contained in the tier.',
			},
		},
	}),
	platform_earning_fee_source: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			charge: {
				type: 'string',
				description: 'Charge ID that created this application fee.',
				maxLength: 5000,
			},
			payout: {
				type: 'string',
				description: 'Payout ID that created this application fee.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description: 'Type of object that created the application fee.',
				enum: ['charge', 'payout'],
			},
		},
	}),
	portal_after_expiration: () => ({
		type: 'object',
		description: '',
		required: ['customer_login', 'type'],
		properties: {
			customer_login: {
				nullable: true,
				description:
					'Configuration for authenticating the customer after the session expires.',
				anyOf: [{ $ref: 'portal_after_expiration_customer_login' }],
			},
			type: {
				type: 'string',
				description: 'The behavior to apply when the session expires.',
				enum: ['customer_login'],
			},
		},
	}),
	portal_after_expiration_customer_login: () => ({
		type: 'object',
		description: '',
		required: ['expires_at'],
		properties: {
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The time after which the customer can no longer recover this session.',
			},
		},
	}),
	portal_business_profile: () => ({
		type: 'object',
		description: '',
		required: ['headline', 'privacy_policy_url', 'terms_of_service_url'],
		properties: {
			headline: {
				type: 'string',
				nullable: true,
				description: 'The messaging shown to customers in the portal.',
				maxLength: 5000,
			},
			privacy_policy_url: {
				type: 'string',
				nullable: true,
				description:
					'A link to the business’s publicly available privacy policy.',
				maxLength: 5000,
			},
			terms_of_service_url: {
				type: 'string',
				nullable: true,
				description:
					'A link to the business’s publicly available terms of service.',
				maxLength: 5000,
			},
		},
	}),
	portal_customer_update: () => ({
		type: 'object',
		description: '',
		required: ['allowed_updates', 'enabled'],
		properties: {
			allowed_updates: {
				type: 'array',
				description:
					'The types of customer updates that are supported. When empty, customers are not updateable.',
				items: {
					type: 'string',
					enum: ['address', 'email', 'name', 'phone', 'shipping', 'tax_id'],
				},
			},
			enabled: {
				type: 'boolean',
				description: 'Whether the feature is enabled.',
			},
		},
	}),
	portal_features: () => ({
		type: 'object',
		description: '',
		required: [
			'customer_update',
			'invoice_history',
			'payment_method_update',
			'subscription_cancel',
			'subscription_pause',
			'subscription_update',
		],
		properties: {
			customer_update: { $ref: 'portal_customer_update' },
			invoice_history: { $ref: 'portal_invoice_list' },
			payment_method_update: { $ref: 'portal_payment_method_update' },
			subscription_cancel: { $ref: 'portal_subscription_cancel' },
			subscription_pause: { $ref: 'portal_subscription_pause' },
			subscription_update: { $ref: 'portal_subscription_update' },
		},
	}),
	portal_flows_after_completion_hosted_confirmation: () => ({
		type: 'object',
		description: '',
		required: ['custom_message'],
		properties: {
			custom_message: {
				type: 'string',
				nullable: true,
				description:
					'A custom message to display to the customer after the flow is completed.',
				maxLength: 5000,
			},
		},
	}),
	portal_flows_after_completion_redirect: () => ({
		type: 'object',
		description: '',
		required: ['return_url'],
		properties: {
			return_url: {
				type: 'string',
				description:
					'The URL the customer will be redirected to after the flow is completed.',
				maxLength: 5000,
			},
		},
	}),
	portal_flows_coupon_offer: () => ({
		type: 'object',
		description: '',
		required: ['coupon'],
		properties: {
			coupon: {
				type: 'string',
				description: 'The ID of the coupon to be offered.',
				maxLength: 5000,
			},
		},
	}),
	portal_flows_flow: () => ({
		type: 'object',
		description: '',
		required: [
			'after_completion',
			'customer_update',
			'subscription_cancel',
			'subscription_pause',
			'subscription_update',
			'subscription_update_confirm',
			'type',
		],
		properties: {
			after_completion: { $ref: 'portal_flows_flow_after_completion' },
			customer_update: {
				nullable: true,
				description: 'Configuration when `flow.type=customer_update`.',
				anyOf: [{ $ref: 'portal_flows_flow_customer_update' }],
			},
			subscription_cancel: {
				nullable: true,
				description: 'Configuration when `flow.type=subscription_cancel`.',
				anyOf: [{ $ref: 'portal_flows_flow_subscription_cancel' }],
			},
			subscription_pause: {
				nullable: true,
				description: 'Configuration when `flow.type=subscription_pause`.',
				anyOf: [{ $ref: 'portal_flows_flow_subscription_pause' }],
			},
			subscription_update: {
				nullable: true,
				description: 'Configuration when `flow.type=subscription_update`.',
				anyOf: [{ $ref: 'portal_flows_flow_subscription_update' }],
			},
			subscription_update_confirm: {
				nullable: true,
				description:
					'Configuration when `flow.type=subscription_update_confirm`.',
				anyOf: [{ $ref: 'portal_flows_flow_subscription_update_confirm' }],
			},
			type: {
				type: 'string',
				description: 'Type of flow that the customer will go through.',
				enum: [
					'customer_update',
					'payment_method_update',
					'subscription_cancel',
					'subscription_pause',
					'subscription_update',
					'subscription_update_confirm',
				],
			},
		},
	}),
	portal_flows_flow_after_completion: () => ({
		type: 'object',
		description: '',
		required: ['hosted_confirmation', 'redirect', 'type'],
		properties: {
			hosted_confirmation: {
				nullable: true,
				description:
					'Configuration when `after_completion.type=hosted_confirmation`.',
				anyOf: [{ $ref: 'portal_flows_after_completion_hosted_confirmation' }],
			},
			redirect: {
				nullable: true,
				description: 'Configuration when `after_completion.type=redirect`.',
				anyOf: [{ $ref: 'portal_flows_after_completion_redirect' }],
			},
			type: {
				type: 'string',
				description:
					'The specified type of behavior after the flow is completed.',
				enum: ['hosted_confirmation', 'portal_homepage', 'redirect'],
			},
		},
	}),
	portal_flows_flow_customer_update: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	portal_flows_flow_subscription_cancel: () => ({
		type: 'object',
		description: '',
		required: ['retention', 'subscription'],
		properties: {
			retention: {
				nullable: true,
				description:
					'Specify a retention strategy to be used in the cancellation flow.',
				anyOf: [{ $ref: 'portal_flows_retention' }],
			},
			subscription: {
				type: 'string',
				description: 'The ID of the subscription to be canceled.',
				maxLength: 5000,
			},
		},
	}),
	portal_flows_flow_subscription_pause: () => ({
		type: 'object',
		description: '',
		required: ['subscription'],
		properties: {
			subscription: {
				type: 'string',
				description: 'The ID of the subscription to be paused.',
				maxLength: 5000,
			},
		},
	}),
	portal_flows_flow_subscription_update: () => ({
		type: 'object',
		description: '',
		required: ['subscription'],
		properties: {
			subscription: {
				type: 'string',
				description: 'The ID of the subscription to be updated.',
				maxLength: 5000,
			},
		},
	}),
	portal_flows_flow_subscription_update_confirm: () => ({
		type: 'object',
		description: '',
		required: ['discounts', 'items', 'subscription'],
		properties: {
			discounts: {
				type: 'array',
				nullable: true,
				description:
					'The coupon or promotion code to apply to this subscription update.',
				items: { $ref: 'portal_flows_subscription_update_confirm_discount' },
			},
			items: {
				type: 'array',
				description:
					'The [subscription item](https://docs.stripe.com/api/subscription_items) to be updated through this flow. Currently, only up to one may be specified and subscriptions with multiple items are not updatable.',
				items: { $ref: 'portal_flows_subscription_update_confirm_item' },
			},
			subscription: {
				type: 'string',
				description: 'The ID of the subscription to be updated.',
				maxLength: 5000,
			},
		},
	}),
	portal_flows_retention: () => ({
		type: 'object',
		description: '',
		required: ['coupon_offer', 'type'],
		properties: {
			coupon_offer: {
				nullable: true,
				description: 'Configuration when `retention.type=coupon_offer`.',
				anyOf: [{ $ref: 'portal_flows_coupon_offer' }],
			},
			type: {
				type: 'string',
				description: 'Type of retention strategy that will be used.',
				enum: ['coupon_offer'],
			},
		},
	}),
	portal_flows_subscription_update_confirm_discount: () => ({
		type: 'object',
		description: '',
		required: ['coupon', 'promotion_code'],
		properties: {
			coupon: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the coupon to apply to this subscription update.',
				maxLength: 5000,
			},
			promotion_code: {
				type: 'string',
				nullable: true,
				description:
					'The ID of a promotion code to apply to this subscription update.',
				maxLength: 5000,
			},
		},
	}),
	portal_flows_subscription_update_confirm_item: () => ({
		type: 'object',
		description: '',
		required: ['id', 'price'],
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the [subscription item](https://docs.stripe.com/api/subscriptions/object#subscription_object-items-data-id) to be updated.',
				maxLength: 5000,
			},
			price: {
				type: 'string',
				nullable: true,
				description:
					"The price the customer should subscribe to through this flow. The price must also be included in the configuration's [`features.subscription_update.products`](https://docs.stripe.com/api/customer_portal/configuration#portal_configuration_object-features-subscription_update-products).",
				maxLength: 5000,
			},
			quantity: {
				type: 'integer',
				description:
					'[Quantity](https://docs.stripe.com/subscriptions/quantities) for this item that the customer should subscribe to through this flow.',
			},
		},
	}),
	portal_invoice_list: () => ({
		type: 'object',
		description: '',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the feature is enabled.',
			},
		},
	}),
	portal_login_page: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'url'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'If `true`, a shareable `url` will be generated that will take your customers to a hosted login page for the customer portal. If `false`, the previously generated `url`, if any, will be deactivated.',
			},
			url: {
				type: 'string',
				nullable: true,
				description:
					'A shareable URL to the hosted portal login page. Your customers will be able to log in with their [email](https://docs.stripe.com/api/customers/object#customer_object-email) and receive a link to their customer portal.',
				maxLength: 5000,
			},
		},
	}),
	portal_payment_method_update: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'payment_method_configuration'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the feature is enabled.',
			},
			payment_method_configuration: {
				type: 'string',
				nullable: true,
				description:
					'The [Payment Method Configuration](https://docs.stripe.com/api/payment_method_configurations) to use for this portal session. When specified, customers will be able to update their payment method to one of the options specified by the payment method configuration. If not set, the default payment method configuration is used.',
				maxLength: 5000,
			},
		},
	}),
	portal_resource_schedule_update_at_period_end: () => ({
		type: 'object',
		description: '',
		required: ['conditions'],
		properties: {
			conditions: {
				type: 'array',
				description:
					'List of conditions. When any condition is true, an update will be scheduled at the end of the current period.',
				items: {
					$ref: 'portal_resource_schedule_update_at_period_end_condition',
				},
			},
		},
	}),
	portal_resource_schedule_update_at_period_end_condition: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'The type of condition.',
				enum: ['decreasing_item_amount', 'shortening_interval'],
			},
		},
	}),
	portal_subscription_cancel: () => ({
		type: 'object',
		description: '',
		required: ['cancellation_reason', 'enabled', 'mode', 'proration_behavior'],
		properties: {
			cancellation_reason: { $ref: 'portal_subscription_cancellation_reason' },
			enabled: {
				type: 'boolean',
				description: 'Whether the feature is enabled.',
			},
			mode: {
				type: 'string',
				description:
					'Whether to cancel subscriptions immediately or at the end of the billing period.',
				enum: ['at_period_end', 'immediately'],
			},
			proration_behavior: {
				type: 'string',
				description:
					'Whether to create prorations when canceling subscriptions. Possible values are `none` and `create_prorations`.',
				enum: ['always_invoice', 'create_prorations', 'none'],
			},
		},
	}),
	portal_subscription_cancellation_reason: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'feedback_options', 'options'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the feature is enabled.',
			},
			feedback_options: {
				type: 'array',
				nullable: true,
				description:
					'The IDs of custom feedback options configured for this cancellation reason.',
				items: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded billing.feedback_option object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
				},
			},
			options: {
				type: 'array',
				description:
					'Which cancellation reasons will be given as options to the customer.',
				items: {
					type: 'string',
					enum: [
						'customer_service',
						'low_quality',
						'missing_features',
						'other',
						'switched_service',
						'too_complex',
						'too_expensive',
						'unused',
					],
				},
			},
		},
	}),
	portal_subscription_pause: () => ({
		type: 'object',
		description: '',
		required: ['duration', 'enabled'],
		properties: {
			duration: { $ref: 'portal_subscription_pause_duration' },
			enabled: {
				type: 'boolean',
				description:
					'Whether the feature is enabled. Customers can only pause subscriptions in the [redesigned customer portal](https://docs.stripe.com/customer-management).',
			},
		},
	}),
	portal_subscription_pause_duration: () => ({
		type: 'object',
		description: '',
		required: ['interval_options', 'type'],
		properties: {
			interval_options: {
				type: 'array',
				description: 'The preset pause durations customers can choose from.',
				items: { $ref: 'portal_subscription_pause_interval_option' },
			},
			type: {
				type: 'string',
				description:
					'Whether subscriptions can be paused indefinitely or for a preset duration.',
				enum: ['indefinite', 'interval_options'],
			},
		},
	}),
	portal_subscription_pause_interval_option: () => ({
		type: 'object',
		description: '',
		required: ['interval', 'interval_count'],
		properties: {
			interval: {
				type: 'string',
				description:
					'Specifies the pause duration unit. Either `day`, `week`, `month`, or `year`.',
				enum: ['day', 'month', 'week', 'year'],
			},
			interval_count: {
				type: 'integer',
				description:
					'The number of intervals in the pause duration. The maximum duration is three years.',
			},
		},
	}),
	portal_subscription_update: () => ({
		type: 'object',
		description: '',
		required: [
			'billing_cycle_anchor',
			'default_allowed_updates',
			'enabled',
			'proration_behavior',
			'schedule_at_period_end',
			'trial_update_behavior',
		],
		properties: {
			billing_cycle_anchor: {
				type: 'string',
				nullable: true,
				description:
					"Determines the value to use for the billing cycle anchor on subscription updates. Valid values are `now` or `unchanged`, and the default value is `unchanged`. Setting the value to `now` resets the subscription's billing cycle anchor to the current time (in UTC). For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).",
				enum: ['now', 'unchanged'],
			},
			default_allowed_updates: {
				type: 'array',
				description:
					'The types of subscription updates that are supported for items listed in the `products` attribute. When empty, subscriptions are not updateable.',
				items: {
					type: 'string',
					enum: ['price', 'promotion_code', 'quantity'],
				},
			},
			enabled: {
				type: 'boolean',
				description: 'Whether the feature is enabled.',
			},
			products: {
				type: 'array',
				nullable: true,
				description:
					'The list of up to 10 products that support subscription updates.',
				items: { $ref: 'portal_subscription_update_product' },
			},
			proration_behavior: {
				type: 'string',
				description:
					"Determines how to handle prorations resulting from subscription updates. Valid values are `none`, `create_prorations`, and `always_invoice`. Defaults to a value of `none` if you don't set it during creation.",
				enum: ['always_invoice', 'create_prorations', 'none'],
			},
			schedule_at_period_end: {
				$ref: 'portal_resource_schedule_update_at_period_end',
			},
			trial_update_behavior: {
				type: 'string',
				description:
					"Determines how handle updates to trialing subscriptions. Valid values are `end_trial` and `continue_trial`. Defaults to a value of `end_trial` if you don't set it during creation.",
				enum: ['continue_trial', 'end_trial'],
			},
		},
	}),
	portal_subscription_update_product: () => ({
		type: 'object',
		description: '',
		required: ['adjustable_quantity', 'prices', 'product'],
		properties: {
			adjustable_quantity: {
				$ref: 'portal_subscription_update_product_adjustable_quantity',
			},
			prices: {
				type: 'array',
				description:
					'The list of price IDs which, when subscribed to, a subscription can be updated.',
				items: { type: 'string', maxLength: 5000 },
			},
			product: {
				type: 'string',
				description: 'The product ID.',
				maxLength: 5000,
			},
		},
	}),
	portal_subscription_update_product_adjustable_quantity: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'maximum', 'minimum'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'If true, the quantity can be adjusted to any non-negative integer.',
			},
			maximum: {
				type: 'integer',
				nullable: true,
				description: 'The maximum quantity that can be set for the product.',
			},
			minimum: {
				type: 'integer',
				description: 'The minimum quantity that can be set for the product.',
			},
		},
	}),
	price: () => ({
		type: 'object',
		description:
			'Prices define the unit cost, currency, and (optional) billing cycle for both recurring and one-time purchases of products. [Products](https://docs.stripe.com/api#products) help you track inventory or provisioning, and prices help you track payment terms. Different physical goods or levels of service should be represented by products, and pricing options should be represented by prices. This approach lets you change prices without having to change your provisioning scheme. For example, you might have a single "gold" product that has prices for $10/month, $100/year, and €9 once. Related...',
		required: [
			'active',
			'billing_scheme',
			'created',
			'currency',
			'custom_unit_amount',
			'id',
			'livemode',
			'lookup_key',
			'metadata',
			'nickname',
			'object',
			'product',
			'recurring',
			'tax_behavior',
			'tiers_mode',
			'transform_quantity',
			'type',
			'unit_amount',
			'unit_amount_decimal',
		],
		properties: {
			active: {
				type: 'boolean',
				description: 'Whether the price can be used for new purchases.',
			},
			billing_scheme: {
				type: 'string',
				description:
					'Describes how to compute the price per period. Either `per_unit` or `tiered`. `per_unit` indicates that the fixed amount (specified in `unit_amount` or `unit_amount_decimal`) will be charged per unit in `quantity` (for prices with `usage_type=licensed`), or per unit of total usage (for prices with `usage_type=metered`). `tiered` indicates that the unit pricing will be computed using a tiering strategy as defined using the `tiers` and `tiers_mode` attributes.',
				enum: ['per_unit', 'tiered'],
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
			currency_options: {
				type: 'object',
				description:
					'Prices defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).',
				additionalProperties: { $ref: 'currency_option' },
			},
			custom_unit_amount: {
				nullable: true,
				description:
					'When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.',
				anyOf: [{ $ref: 'custom_unit_amount' }],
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
				nullable: true,
				description:
					'A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.',
				maxLength: 5000,
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			nickname: {
				type: 'string',
				nullable: true,
				description: 'A brief description of the price, hidden from customers.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['price'],
			},
			product: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded product or deleted_product object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The ID of the product this price is associated with.',
			},
			recurring: {
				nullable: true,
				description:
					'The recurring components of a price such as `interval` and `usage_type`.',
				anyOf: [{ $ref: 'recurring' }],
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
			tiers_mode: {
				type: 'string',
				nullable: true,
				description:
					'Defines if the tiering price should be `graduated` or `volume` based. In `volume`-based tiering, the maximum quantity within a period determines the per unit price. In `graduated` tiering, pricing can change as the quantity grows.',
				enum: ['graduated', 'volume'],
			},
			transform_quantity: {
				nullable: true,
				description:
					'Apply a transformation to the reported usage or set quantity before computing the amount billed. Cannot be combined with `tiers`.',
				anyOf: [{ $ref: 'transform_quantity' }],
			},
			type: {
				type: 'string',
				description:
					'One of `one_time` or `recurring` depending on whether the price is for a one-time purchase or a recurring (subscription) purchase.',
				enum: ['one_time', 'recurring'],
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
	price_tier: () => ({
		type: 'object',
		description: '',
		required: [
			'flat_amount',
			'flat_amount_decimal',
			'unit_amount',
			'unit_amount_decimal',
			'up_to',
		],
		properties: {
			flat_amount: {
				type: 'integer',
				nullable: true,
				description: 'Price for the entire tier.',
			},
			flat_amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'Same as `flat_amount`, but contains a decimal value with at most 12 decimal places.',
			},
			unit_amount: {
				type: 'integer',
				nullable: true,
				description: 'Per unit price for units relevant to the tier.',
			},
			unit_amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'Same as `unit_amount`, but contains a decimal value with at most 12 decimal places.',
			},
			up_to: {
				type: 'integer',
				nullable: true,
				description:
					'Up to and including to this quantity will be contained in the tier.',
			},
		},
	}),
	product: () => ({
		type: 'object',
		description:
			'Products describe the specific goods or services you offer to your customers. For example, you might offer a Standard and Premium version of your goods or service; each version would be a separate Product. They can be used in conjunction with [Prices](https://docs.stripe.com/api#prices) to configure pricing in Payment Links, Checkout, and Subscriptions. Related guides: [Set up a subscription](https://docs.stripe.com/billing/subscriptions/set-up-subscription), [share a Payment Link](https://docs.stripe.com/payment-links), [accept payments with...',
		required: [
			'active',
			'created',
			'description',
			'id',
			'images',
			'livemode',
			'marketing_features',
			'metadata',
			'name',
			'object',
			'package_dimensions',
			'shippable',
			'tax_details',
			'type',
			'updated',
			'url',
		],
		properties: {
			active: {
				type: 'boolean',
				description: 'Whether the product is currently available for purchase.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			default_price: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded price object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the [Price](https://docs.stripe.com/api/prices) object that is the default price for this product.',
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					"The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.",
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			images: {
				type: 'array',
				description:
					'A list of up to 8 URLs of images for this product, meant to be displayable to the customer.',
				items: { type: 'string', maxLength: 5000 },
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			marketing_features: {
				type: 'array',
				description:
					'A list of up to 15 marketing features for this product. These are displayed in [pricing tables](https://docs.stripe.com/payments/checkout/pricing-table).',
				items: { $ref: 'product_marketing_feature' },
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			name: {
				type: 'string',
				description:
					"The product's name, meant to be displayable to the customer.",
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['product'],
			},
			package_dimensions: {
				nullable: true,
				description: 'The dimensions of this product for shipping purposes.',
				anyOf: [{ $ref: 'package_dimensions' }],
			},
			shippable: {
				type: 'boolean',
				nullable: true,
				description: 'Whether this product is shipped (i.e., physical goods).',
			},
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					"Extra information about a product which will appear on your customer's credit card statement. In the case that multiple products are billed at once, the first statement descriptor will be used. Only used for subscription payments.",
				maxLength: 5000,
			},
			tax_code: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded tax_code object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
			},
			tax_details: {
				nullable: true,
				description:
					'Tax details for this product, including the [tax code](https://docs.stripe.com/tax/tax-codes) and an optional performance location.',
				anyOf: [{ $ref: 'tax_product_tax_details_resource_tax_details' }],
			},
			type: {
				type: 'string',
				description:
					'The type of the product. The product is either of type `good`, which is eligible for use with Orders and SKUs, or `service`, which is eligible for use with Subscriptions and Plans.',
				enum: ['good', 'service'],
			},
			unit_label: {
				type: 'string',
				nullable: true,
				description:
					"A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.",
				maxLength: 5000,
			},
			updated: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was last updated. Measured in seconds since the Unix epoch.',
			},
			url: {
				type: 'string',
				nullable: true,
				description: 'A URL of a publicly-accessible webpage for this product.',
				maxLength: 2048,
			},
		},
	}),
	'product_catalog.trial_offer': () => ({
		type: 'object',
		description:
			'Trial offers let you define free or paid introductory pricing for a subscription item. A TrialOffer specifies the price to charge during the trial, how many billing intervals the trial lasts, and what price the subscription item transitions to when the trial ends. You attach a TrialOffer to a subscription item using `items[current_trial][trial_offer]` when creating or updating a subscription.',
		required: [
			'active',
			'duration',
			'end_behavior',
			'id',
			'livemode',
			'nickname',
			'object',
			'price',
		],
		properties: {
			active: {
				type: 'boolean',
				description:
					'Whether the trial offer is active. Set to false to archive the trial offer.',
			},
			duration: {
				$ref: 'product_catalog_impl_endpoints_trial_offer_resource_trial_offer_duration',
			},
			end_behavior: {
				$ref: 'product_catalog_impl_endpoints_trial_offer_resource_trial_offer_end_behavior',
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
			nickname: {
				type: 'string',
				nullable: true,
				description:
					'A brief description of the trial offer, hidden from customers.',
				maxLength: 255,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['product_catalog.trial_offer'],
			},
			price: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded price or deleted_price object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The price during the trial offer.',
			},
		},
	}),
	product_catalog_impl_endpoints_trial_offer_resource_relative_duration:
		() => ({
			type: 'object',
			description: '',
			required: ['iterations'],
			properties: {
				iterations: {
					type: 'integer',
					description:
						"The number of iterations of the price's interval for this trial offer.",
				},
			},
		}),
	product_catalog_impl_endpoints_trial_offer_resource_transition: () => ({
		type: 'object',
		description: '',
		required: ['price'],
		properties: {
			price: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded price or deleted_price object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The new price to use at the end of the trial offer period.',
			},
		},
	}),
	product_catalog_impl_endpoints_trial_offer_resource_trial_offer_duration:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				relative: {
					$ref: 'product_catalog_impl_endpoints_trial_offer_resource_relative_duration',
				},
				type: {
					type: 'string',
					description: 'The type of trial offer duration.',
					enum: ['relative'],
				},
			},
		}),
	product_catalog_impl_endpoints_trial_offer_resource_trial_offer_end_behavior:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				transition: {
					$ref: 'product_catalog_impl_endpoints_trial_offer_resource_transition',
				},
				type: {
					type: 'string',
					description: 'The type of behavior when the trial offer ends.',
					enum: ['transition'],
				},
			},
		}),
	product_feature: () => ({
		type: 'object',
		description:
			'A product_feature represents an attachment between a feature and a product. When a product is purchased that has a feature attached, Stripe will create an entitlement to the feature for the purchasing customer.',
		required: ['entitlement_feature', 'id', 'livemode', 'object'],
		properties: {
			entitlement_feature: { $ref: 'entitlements.feature' },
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
				enum: ['product_feature'],
			},
		},
	}),
	product_marketing_feature: () => ({
		type: 'object',
		description: '',
		properties: {
			loss_message: {
				type: 'string',
				description:
					'Optional text that describes what a customer loses by canceling, shown for this marketing feature in the Customer Portal cancellation flow. Up to 80 characters long. If you omit it when you update `marketing_features`, Stripe keeps the message stored for the feature with the same name. Duplicate names are matched in order. Set it to an empty string to remove the override. When no override is stored, eligible cancellation flows use the marketing feature name. A renamed feature is treated as a new feature, so send the message again to keep it.',
				maxLength: 5000,
			},
			name: {
				type: 'string',
				description: 'The marketing feature name. Up to 80 characters long.',
				maxLength: 5000,
			},
		},
	}),
	promotion_code: () => ({
		type: 'object',
		description:
			'A Promotion Code represents a customer-redeemable code for an underlying promotion. You can create multiple codes for a single promotion. If you enable promotion codes in your [customer portal configuration](https://docs.stripe.com/customer-management/configure-portal), then customers can redeem a code themselves when updating a subscription in the portal. Customers can also view the currently active promotion codes and coupons on each of their subscriptions in the portal.',
		required: [
			'active',
			'code',
			'created',
			'customer',
			'customer_account',
			'expires_at',
			'id',
			'livemode',
			'max_redemptions',
			'metadata',
			'object',
			'promotion',
			'restrictions',
			'times_redeemed',
		],
		properties: {
			active: {
				type: 'boolean',
				description:
					'Whether the promotion code is currently active. A promotion code is only active if the coupon is also valid.',
			},
			code: {
				type: 'string',
				description:
					'The customer-facing code. Regardless of case, this code must be unique across all active promotion codes for each customer. Valid characters are lower case letters (a-z), upper case letters (A-Z), digits (0-9), and dashes (-).',
				maxLength: 5000,
			},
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
							'The expanded customer or deleted_customer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The customer who can use this promotion code.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'The account representing the customer who can use this promotion code.',
				maxLength: 5000,
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Date at which the promotion code can no longer be redeemed.',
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
					'Maximum number of times this promotion code can be redeemed.',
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
				enum: ['promotion_code'],
			},
			promotion: { $ref: 'promotion_codes_resource_promotion' },
			restrictions: { $ref: 'promotion_codes_resource_restrictions' },
			times_redeemed: {
				type: 'integer',
				description: 'Number of times this promotion code has been used.',
			},
		},
	}),
	promotion_code_currency_option: () => ({
		type: 'object',
		description: '',
		required: ['minimum_amount'],
		properties: {
			minimum_amount: {
				type: 'integer',
				description:
					'Minimum amount required to redeem this Promotion Code into a Coupon (e.g., a purchase must be $100 or more to work).',
			},
		},
	}),
	promotion_codes_resource_promotion: () => ({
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
				description:
					'If promotion `type` is `coupon`, the coupon for this promotion.',
			},
			type: {
				type: 'string',
				description: 'The type of promotion.',
				enum: ['coupon'],
			},
		},
	}),
	promotion_codes_resource_restrictions: () => ({
		type: 'object',
		description: '',
		required: [
			'first_time_transaction',
			'minimum_amount',
			'minimum_amount_currency',
		],
		properties: {
			currency_options: {
				type: 'object',
				description:
					'Promotion code restrictions defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).',
				additionalProperties: { $ref: 'promotion_code_currency_option' },
			},
			first_time_transaction: {
				type: 'boolean',
				description:
					'A Boolean indicating if the Promotion Code should only be redeemed for Customers without any successful payments or invoices',
			},
			minimum_amount: {
				type: 'integer',
				nullable: true,
				description:
					'Minimum amount required to redeem this Promotion Code into a Coupon (e.g., a purchase must be $100 or more to work).',
			},
			minimum_amount_currency: {
				type: 'string',
				nullable: true,
				description:
					'Three-letter [ISO code](https://stripe.com/docs/currencies) for minimum_amount',
				maxLength: 5000,
			},
		},
	}),
	proration_details: () => ({
		type: 'object',
		description: '',
		required: ['credited_items', 'discount_amounts'],
		properties: {
			credited_items: {
				nullable: true,
				description:
					'For a credit proration, links to the debit that the credit applies to. The reference is to an invoice item if the debit was pending when the credit was created, and to invoice line items if the debit was already invoiced.',
				anyOf: [{ $ref: 'invoice_item_proration_credited_items' }],
			},
			discount_amounts: {
				type: 'array',
				description:
					'Discount amounts applied when the proration was created. This field is only populated for prorations created from subscriptions with `billing_mode=flexible`.',
				items: { $ref: 'discounts_resource_discount_amount' },
			},
		},
	}),
};
