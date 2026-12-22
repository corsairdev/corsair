// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData0: Record<string, () => unknown> = {
	account: () => ({
		type: 'object',
		description:
			'For new integrations, we recommend using the [Accounts v2 API](https://docs.stripe.com/api/v2/core/accounts), in place of /v1/accounts and /v1/customers to represent a user. This is an object representing a Stripe account. You can retrieve it to see properties on the account like its current requirements or if the account is enabled to make live charges or receive payouts. For accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts, the properties below...',
		required: ['id', 'object'],
		properties: {
			business_profile: {
				nullable: true,
				description: 'Business information about the account.',
				anyOf: [{ $ref: 'account_business_profile' }],
			},
			business_type: {
				type: 'string',
				nullable: true,
				description: 'The business type.',
				enum: ['company', 'government_entity', 'individual', 'non_profit'],
			},
			capabilities: { $ref: 'account_capabilities' },
			charges_enabled: {
				type: 'boolean',
				description: 'Whether the account can process charges.',
			},
			company: { $ref: 'legal_entity_company' },
			controller: { $ref: 'account_unification_account_controller' },
			country: {
				type: 'string',
				description: "The account's country.",
				maxLength: 5000,
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the account was connected. Measured in seconds since the Unix epoch.',
			},
			default_currency: {
				type: 'string',
				description:
					"Three-letter ISO currency code representing the default currency for the account. This must be a currency that [Stripe supports in the account's country](https://stripe.com/docs/payouts).",
				maxLength: 5000,
			},
			details_submitted: {
				type: 'boolean',
				description:
					'Whether account details have been submitted. Accounts with Stripe Dashboard access, which includes Standard accounts, cannot receive payouts before this is true. Accounts where this is false should be directed to [an onboarding flow](https://docs.stripe.com/connect/onboarding) to finish submitting account details.',
			},
			email: {
				type: 'string',
				nullable: true,
				description:
					"An email address associated with the account. It's not used for authentication and Stripe doesn't market to this field without explicit approval from the platform.",
				maxLength: 5000,
			},
			external_accounts: {
				type: 'object',
				description:
					'External accounts (bank accounts and debit cards) currently attached to this account. External accounts are only returned for requests where `controller[is_controller]` is true.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description:
							'The list contains all external accounts that have been attached to the Stripe account. These may be bank accounts or cards.',
						items: { $ref: 'external_account' },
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
			future_requirements: { $ref: 'account_future_requirements' },
			groups: {
				nullable: true,
				description: 'The groups associated with the account.',
				anyOf: [{ $ref: 'account_group_membership' }],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			individual: { $ref: 'person' },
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
				enum: ['account'],
			},
			payouts_enabled: {
				type: 'boolean',
				description: 'Whether the funds in this account can be paid out.',
			},
			requirements: { $ref: 'account_requirements' },
			settings: {
				nullable: true,
				description:
					'Options for customizing how the account functions within Stripe.',
				anyOf: [{ $ref: 'account_settings' }],
			},
			tos_acceptance: { $ref: 'account_tos_acceptance' },
			type: {
				type: 'string',
				description:
					'The Stripe account type. Can be `standard`, `express`, `custom`, or `none`.',
				enum: ['custom', 'express', 'none', 'standard'],
			},
		},
	}),
	account_annual_revenue: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'currency', 'fiscal_year_end'],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description:
					'A non-negative integer representing the amount in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
			},
			currency: {
				type: 'string',
				format: 'currency',
				nullable: true,
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			fiscal_year_end: {
				type: 'string',
				nullable: true,
				description:
					'The close-out date of the preceding fiscal year in ISO 8601 format. E.g. 2023-12-31 for the 31st of December, 2023.',
				maxLength: 5000,
			},
		},
	}),
	account_bacs_debit_payments_settings: () => ({
		type: 'object',
		description: '',
		required: ['display_name', 'service_user_number'],
		properties: {
			display_name: {
				type: 'string',
				nullable: true,
				description:
					'The Bacs Direct Debit display name for this account. For payments made with Bacs Direct Debit, this name appears on the mandate as the statement descriptor. Mobile banking apps display it as the name of the business. To use custom branding, set the Bacs Direct Debit Display Name during or right after creation. Custom branding incurs an additional monthly fee for the platform. The fee appears 5 business days after requesting Bacs. If you don\'t set the display name before requesting Bacs capability, it\'s automatically set as "Stripe" and the account is onboarded to Stripe branding, which is...',
				maxLength: 5000,
			},
			service_user_number: {
				type: 'string',
				nullable: true,
				description:
					'The Bacs Direct Debit Service user number for this account. For payments made with Bacs Direct Debit, this number is a unique identifier of the account with our banking partners.',
				maxLength: 5000,
			},
		},
	}),
	account_branding_settings: () => ({
		type: 'object',
		description: '',
		required: ['icon', 'logo', 'primary_color', 'secondary_color'],
		properties: {
			icon: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) An icon for the account. Must be square and at least 128px x 128px.',
			},
			logo: {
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
					"(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) A logo for the account that will be used in Checkout instead of the icon and without the account's name next to it if provided. Must be at least 128px x 128px.",
			},
			primary_color: {
				type: 'string',
				nullable: true,
				description:
					'A CSS hex color value representing the primary branding color for this account',
				maxLength: 5000,
			},
			secondary_color: {
				type: 'string',
				nullable: true,
				description:
					'A CSS hex color value representing the secondary branding color for this account',
				maxLength: 5000,
			},
		},
	}),
	account_business_profile: () => ({
		type: 'object',
		description: '',
		required: [
			'mcc',
			'minority_owned_business_designation',
			'name',
			'specified_commercial_transactions_act_url',
			'support_address',
			'support_email',
			'support_phone',
			'support_url',
			'url',
		],
		properties: {
			annual_revenue: {
				nullable: true,
				description:
					"The applicant's gross annual revenue for its preceding fiscal year.",
				anyOf: [{ $ref: 'account_annual_revenue' }],
			},
			estimated_worker_count: {
				type: 'integer',
				nullable: true,
				description:
					'An estimated upper bound of employees, contractors, vendors, etc. currently working for the business.',
			},
			mcc: {
				type: 'string',
				nullable: true,
				description:
					'[The merchant category code for the account](https://docs.stripe.com/connect/setting-mcc). MCCs are used to classify businesses based on the goods or services they provide.',
				maxLength: 5000,
			},
			minority_owned_business_designation: {
				type: 'array',
				nullable: true,
				description:
					'Whether the business is a minority-owned, women-owned, and/or LGBTQI+ -owned business.',
				items: {
					type: 'string',
					enum: [
						'lgbtqi_owned_business',
						'minority_owned_business',
						'none_of_these_apply',
						'prefer_not_to_answer',
						'women_owned_business',
					],
				},
			},
			monthly_estimated_revenue: { $ref: 'account_monthly_estimated_revenue' },
			name: {
				type: 'string',
				nullable: true,
				description: 'The customer-facing business name.',
				maxLength: 5000,
			},
			product_description: {
				type: 'string',
				nullable: true,
				description:
					"Internal-only description of the product sold or service provided by the business. It's used by Stripe for risk and underwriting purposes.",
				maxLength: 40000,
			},
			specified_commercial_transactions_act_url: {
				type: 'string',
				nullable: true,
				description:
					"A link to the business's publicly available terms related to the Specified Commercial Transaction Act. Only used for accounts in Japan.",
				maxLength: 5000,
			},
			support_address: {
				nullable: true,
				description:
					'A publicly available mailing address for sending support issues to.',
				anyOf: [{ $ref: 'address' }],
			},
			support_email: {
				type: 'string',
				nullable: true,
				description:
					'A publicly available email address for sending support issues to.',
				maxLength: 5000,
			},
			support_phone: {
				type: 'string',
				nullable: true,
				description:
					'A publicly available phone number to call with support issues.',
				maxLength: 5000,
			},
			support_url: {
				type: 'string',
				nullable: true,
				description:
					'A publicly available website for handling support issues.',
				maxLength: 5000,
			},
			url: {
				type: 'string',
				nullable: true,
				description: "The business's publicly available website.",
				maxLength: 5000,
			},
		},
	}),
	account_capabilities: () => ({
		type: 'object',
		description: '',
		properties: {
			acss_debit_payments: {
				type: 'string',
				description:
					'The status of the Canadian pre-authorized debits payments capability of the account, or whether the account can directly process Canadian pre-authorized debits charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			affirm_payments: {
				type: 'string',
				description:
					'The status of the Affirm capability of the account, or whether the account can directly process Affirm charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			afterpay_clearpay_payments: {
				type: 'string',
				description:
					'The status of the Afterpay Clearpay capability of the account, or whether the account can directly process Afterpay Clearpay charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			alma_payments: {
				type: 'string',
				description:
					'The status of the Alma capability of the account, or whether the account can directly process Alma payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			amazon_pay_payments: {
				type: 'string',
				description:
					'The status of the AmazonPay capability of the account, or whether the account can directly process AmazonPay payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			app_distribution: {
				type: 'string',
				description:
					'The status of the `app_distribution` capability of the account, or whether the platform can distribute apps to other accounts.',
				enum: ['active', 'inactive', 'pending'],
			},
			au_becs_debit_payments: {
				type: 'string',
				description:
					'The status of the BECS Direct Debit (AU) payments capability of the account, or whether the account can directly process BECS Direct Debit (AU) charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			bacs_debit_payments: {
				type: 'string',
				description:
					'The status of the Bacs Direct Debits payments capability of the account, or whether the account can directly process Bacs Direct Debits charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			bancontact_payments: {
				type: 'string',
				description:
					'The status of the Bancontact payments capability of the account, or whether the account can directly process Bancontact charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			bank_transfer_payments: {
				type: 'string',
				description:
					'The status of the customer_balance payments capability of the account, or whether the account can directly process customer_balance charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			billie_payments: {
				type: 'string',
				description:
					'The status of the Billie capability of the account, or whether the account can directly process Billie payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			bizum_payments: {
				type: 'string',
				description:
					'The status of the Bizum capability of the account, or whether the account can directly process Bizum payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			blik_payments: {
				type: 'string',
				description:
					'The status of the blik payments capability of the account, or whether the account can directly process blik charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			blik_recurring_payments: {
				type: 'string',
				description:
					'The status of the BLIK recurring payments capability of the account, or whether the account can accept recurring and subscription BLIK payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			boleto_payments: {
				type: 'string',
				description:
					'The status of the boleto payments capability of the account, or whether the account can directly process boleto charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			card_issuing: {
				type: 'string',
				description:
					'The status of the card issuing capability of the account, or whether you can use Issuing to distribute funds on cards',
				enum: ['active', 'inactive', 'pending'],
			},
			card_payments: {
				type: 'string',
				description:
					'The status of the card payments capability of the account, or whether the account can directly process credit and debit card charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			cartes_bancaires_payments: {
				type: 'string',
				description:
					'The status of the Cartes Bancaires payments capability of the account, or whether the account can directly process Cartes Bancaires card charges in EUR currency.',
				enum: ['active', 'inactive', 'pending'],
			},
			cashapp_payments: {
				type: 'string',
				description:
					'The status of the Cash App Pay capability of the account, or whether the account can directly process Cash App Pay payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			crypto_payments: {
				type: 'string',
				description:
					'The status of the Crypto capability of the account, or whether the account can directly process Crypto payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			eps_payments: {
				type: 'string',
				description:
					'The status of the EPS payments capability of the account, or whether the account can directly process EPS charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			fpx_payments: {
				type: 'string',
				description:
					'The status of the FPX payments capability of the account, or whether the account can directly process FPX charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			gb_bank_transfer_payments: {
				type: 'string',
				description:
					'The status of the GB customer_balance payments (GBP currency) capability of the account, or whether the account can directly process GB customer_balance charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			giropay_payments: {
				type: 'string',
				description:
					'The status of the giropay payments capability of the account, or whether the account can directly process giropay charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			grabpay_payments: {
				type: 'string',
				description:
					'The status of the GrabPay payments capability of the account, or whether the account can directly process GrabPay charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			ideal_payments: {
				type: 'string',
				description:
					'The status of the iDEAL payments capability of the account, or whether the account can directly process iDEAL charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			india_international_payments: {
				type: 'string',
				description:
					'The status of the india_international_payments capability of the account, or whether the account can process international charges (non INR) in India.',
				enum: ['active', 'inactive', 'pending'],
			},
			jcb_payments: {
				type: 'string',
				description:
					'The status of the JCB payments capability of the account, or whether the account (Japan only) can directly process JCB credit card charges in JPY currency.',
				enum: ['active', 'inactive', 'pending'],
			},
			jp_bank_transfer_payments: {
				type: 'string',
				description:
					'The status of the Japanese customer_balance payments (JPY currency) capability of the account, or whether the account can directly process Japanese customer_balance charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			kakao_pay_payments: {
				type: 'string',
				description:
					'The status of the KakaoPay capability of the account, or whether the account can directly process KakaoPay payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			klarna_payments: {
				type: 'string',
				description:
					'The status of the Klarna payments capability of the account, or whether the account can directly process Klarna charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			konbini_payments: {
				type: 'string',
				description:
					'The status of the konbini payments capability of the account, or whether the account can directly process konbini charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			kr_card_payments: {
				type: 'string',
				description:
					'The status of the KrCard capability of the account, or whether the account can directly process KrCard payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			legacy_payments: {
				type: 'string',
				description:
					'The status of the legacy payments capability of the account.',
				enum: ['active', 'inactive', 'pending'],
			},
			link_payments: {
				type: 'string',
				description:
					'The status of the link_payments capability of the account, or whether the account can directly process Link charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			mb_way_payments: {
				type: 'string',
				description:
					'The status of the MB WAY payments capability of the account, or whether the account can directly process MB WAY charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			mobilepay_payments: {
				type: 'string',
				description:
					'The status of the MobilePay capability of the account, or whether the account can directly process MobilePay charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			multibanco_payments: {
				type: 'string',
				description:
					'The status of the Multibanco payments capability of the account, or whether the account can directly process Multibanco charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			mx_bank_transfer_payments: {
				type: 'string',
				description:
					'The status of the Mexican customer_balance payments (MXN currency) capability of the account, or whether the account can directly process Mexican customer_balance charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			naver_pay_payments: {
				type: 'string',
				description:
					'The status of the NaverPay capability of the account, or whether the account can directly process NaverPay payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			nz_bank_account_becs_debit_payments: {
				type: 'string',
				description:
					'The status of the New Zealand BECS Direct Debit payments capability of the account, or whether the account can directly process New Zealand BECS Direct Debit charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			oxxo_payments: {
				type: 'string',
				description:
					'The status of the OXXO payments capability of the account, or whether the account can directly process OXXO charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			p24_payments: {
				type: 'string',
				description:
					'The status of the P24 payments capability of the account, or whether the account can directly process P24 charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			pay_by_bank_payments: {
				type: 'string',
				description:
					'The status of the pay_by_bank payments capability of the account, or whether the account can directly process pay_by_bank charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			payco_payments: {
				type: 'string',
				description:
					'The status of the Payco capability of the account, or whether the account can directly process Payco payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			paynow_payments: {
				type: 'string',
				description:
					'The status of the paynow payments capability of the account, or whether the account can directly process paynow charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			paypay_payments: {
				type: 'string',
				description:
					'The status of the Paypay capability of the account, or whether the account can directly process Paypay payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			payto_payments: {
				type: 'string',
				description:
					'The status of the PayTo capability of the account, or whether the account can directly process PayTo charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			pix_payments: {
				type: 'string',
				description:
					'The status of the pix payments capability of the account, or whether the account can directly process pix charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			promptpay_payments: {
				type: 'string',
				description:
					'The status of the promptpay payments capability of the account, or whether the account can directly process promptpay charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			revolut_pay_payments: {
				type: 'string',
				description:
					'The status of the RevolutPay capability of the account, or whether the account can directly process RevolutPay payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			samsung_pay_payments: {
				type: 'string',
				description:
					'The status of the SamsungPay capability of the account, or whether the account can directly process SamsungPay payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			satispay_payments: {
				type: 'string',
				description:
					'The status of the Satispay capability of the account, or whether the account can directly process Satispay payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			scalapay_payments: {
				type: 'string',
				description:
					'The status of the Scalapay capability of the account, or whether the account can directly process Scalapay payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			sepa_bank_transfer_payments: {
				type: 'string',
				description:
					'The status of the SEPA customer_balance payments (EUR currency) capability of the account, or whether the account can directly process SEPA customer_balance charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			sepa_debit_payments: {
				type: 'string',
				description:
					'The status of the SEPA Direct Debits payments capability of the account, or whether the account can directly process SEPA Direct Debits charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			sequra_payments: {
				type: 'string',
				description:
					'The status of the SeQura capability of the account, or whether the account can directly process SeQura payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			sofort_payments: {
				type: 'string',
				description:
					'The status of the Sofort payments capability of the account, or whether the account can directly process Sofort charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			sunbit_payments: {
				type: 'string',
				description:
					'The status of the Sunbit capability of the account, or whether the account can directly process Sunbit payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			swish_payments: {
				type: 'string',
				description:
					'The status of the Swish capability of the account, or whether the account can directly process Swish payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			tax_reporting_us_1099_k: {
				type: 'string',
				description:
					'The status of the tax reporting 1099-K (US) capability of the account.',
				enum: ['active', 'inactive', 'pending'],
			},
			tax_reporting_us_1099_misc: {
				type: 'string',
				description:
					'The status of the tax reporting 1099-MISC (US) capability of the account.',
				enum: ['active', 'inactive', 'pending'],
			},
			transfers: {
				type: 'string',
				description:
					'The status of the transfers capability of the account, or whether your platform can transfer funds to the account.',
				enum: ['active', 'inactive', 'pending'],
			},
			treasury: {
				type: 'string',
				description:
					'The status of the banking capability, or whether the account can have bank accounts.',
				enum: ['active', 'inactive', 'pending'],
			},
			twint_payments: {
				type: 'string',
				description:
					'The status of the TWINT capability of the account, or whether the account can directly process TWINT charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			upi_payments: {
				type: 'string',
				description:
					'The status of the upi payments capability of the account, or whether the account can directly process upi charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			us_bank_account_ach_payments: {
				type: 'string',
				description:
					'The status of the US bank account ACH payments capability of the account, or whether the account can directly process US bank account charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			us_bank_transfer_payments: {
				type: 'string',
				description:
					'The status of the US customer_balance payments (USD currency) capability of the account, or whether the account can directly process US customer_balance charges.',
				enum: ['active', 'inactive', 'pending'],
			},
			wero_payments: {
				type: 'string',
				description:
					'The status of the Wero capability of the account, or whether the account can directly process Wero payments.',
				enum: ['active', 'inactive', 'pending'],
			},
			zip_payments: {
				type: 'string',
				description:
					'The status of the Zip capability of the account, or whether the account can directly process Zip charges.',
				enum: ['active', 'inactive', 'pending'],
			},
		},
	}),
	account_capability_future_requirements: () => ({
		type: 'object',
		description: '',
		required: [
			'alternatives',
			'current_deadline',
			'currently_due',
			'disabled_reason',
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
					'Fields that are due and can be resolved by providing the corresponding alternative fields instead. Multiple alternatives can reference the same `original_fields_due`. When this happens, any of these alternatives can serve as a pathway for attempting to resolve the fields. Additionally, providing `original_fields_due` again also serves as a pathway for attempting to resolve the fields.',
				items: { $ref: 'account_requirements_alternative' },
			},
			current_deadline: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					"Date on which `future_requirements` becomes the main `requirements` hash and `future_requirements` becomes empty. After the transition, `currently_due` requirements may immediately become `past_due`, but the account may also be given a grace period depending on the capability's enablement state prior to transitioning.",
			},
			currently_due: {
				type: 'array',
				description:
					'Fields that need to be resolved to keep the capability enabled. If not resolved by `future_requirements[current_deadline]`, these fields will transition to the main `requirements` hash.',
				items: { type: 'string', maxLength: 5000 },
			},
			disabled_reason: {
				type: 'string',
				nullable: true,
				description:
					'This is typed as an enum for consistency with `requirements.disabled_reason`, but it safe to assume `future_requirements.disabled_reason` is null because fields in `future_requirements` will never disable the account.',
				enum: [
					'other',
					'paused.inactivity',
					'pending.onboarding',
					'pending.review',
					'platform_disabled',
					'platform_paused',
					'rejected.inactivity',
					'rejected.other',
					'rejected.unsupported_business',
					'requirements.fields_needed',
				],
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
					'Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well.',
				items: { type: 'string', maxLength: 5000 },
			},
			past_due: {
				type: 'array',
				description:
					"Fields that haven't been resolved by `requirements.current_deadline`. These fields need to be resolved to enable the capability on the account. `future_requirements.past_due` is a subset of `requirements.past_due`.",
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
	account_capability_requirements: () => ({
		type: 'object',
		description: '',
		required: [
			'alternatives',
			'current_deadline',
			'currently_due',
			'disabled_reason',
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
					'Fields that are due and can be resolved by providing the corresponding alternative fields instead. Multiple alternatives can reference the same `original_fields_due`. When this happens, any of these alternatives can serve as a pathway for attempting to resolve the fields. Additionally, providing `original_fields_due` again also serves as a pathway for attempting to resolve the fields.',
				items: { $ref: 'account_requirements_alternative' },
			},
			current_deadline: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The date by which all required account information must be both submitted and verified. This includes fields listed in `currently_due` as well as those in `pending_verification`. If any required information is missing or unverified by this date, the account may be disabled. Note that `current_deadline` may change if additional `currently_due` requirements are requested.',
			},
			currently_due: {
				type: 'array',
				description:
					'Fields that need to be resolved to keep the capability enabled. If not resolved by `current_deadline`, these fields will appear in `past_due` as well, and the capability is disabled.',
				items: { type: 'string', maxLength: 5000 },
			},
			disabled_reason: {
				type: 'string',
				nullable: true,
				description:
					'Description of why the capability is disabled. [Learn more about handling verification issues](https://docs.stripe.com/connect/handling-api-verification).',
				enum: [
					'other',
					'paused.inactivity',
					'pending.onboarding',
					'pending.review',
					'platform_disabled',
					'platform_paused',
					'rejected.inactivity',
					'rejected.other',
					'rejected.unsupported_business',
					'requirements.fields_needed',
				],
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
					'Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well, and `current_deadline` becomes set.',
				items: { type: 'string', maxLength: 5000 },
			},
			past_due: {
				type: 'array',
				description:
					"Fields that haven't been resolved by `current_deadline`. These fields need to be resolved to enable the capability on the account.",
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
	account_card_issuing_settings: () => ({
		type: 'object',
		description: '',
		properties: {
			tos_acceptance: { $ref: 'card_issuing_account_terms_of_service' },
		},
	}),
	account_card_payments_settings: () => ({
		type: 'object',
		description: '',
		required: [
			'statement_descriptor_prefix',
			'statement_descriptor_prefix_kana',
			'statement_descriptor_prefix_kanji',
		],
		properties: {
			decline_on: { $ref: 'account_decline_charge_on' },
			statement_descriptor_prefix: {
				type: 'string',
				nullable: true,
				description:
					'The default text that appears on credit card statements when a charge is made. This field prefixes any dynamic `statement_descriptor` specified on the charge. `statement_descriptor_prefix` is useful for maximizing descriptor space for the dynamic portion.',
				maxLength: 5000,
			},
			statement_descriptor_prefix_kana: {
				type: 'string',
				nullable: true,
				description:
					'The Kana variation of the default text that appears on credit card statements when a charge is made (Japan only). This field prefixes any dynamic `statement_descriptor_suffix_kana` specified on the charge. `statement_descriptor_prefix_kana` is useful for maximizing descriptor space for the dynamic portion.',
				maxLength: 5000,
			},
			statement_descriptor_prefix_kanji: {
				type: 'string',
				nullable: true,
				description:
					'The Kanji variation of the default text that appears on credit card statements when a charge is made (Japan only). This field prefixes any dynamic `statement_descriptor_suffix_kanji` specified on the charge. `statement_descriptor_prefix_kanji` is useful for maximizing descriptor space for the dynamic portion.',
				maxLength: 5000,
			},
		},
	}),
	account_dashboard_settings: () => ({
		type: 'object',
		description: '',
		required: ['display_name', 'timezone'],
		properties: {
			display_name: {
				type: 'string',
				nullable: true,
				description:
					'The display name for this account. This is used on the Stripe Dashboard to differentiate between accounts.',
				maxLength: 5000,
			},
			timezone: {
				type: 'string',
				nullable: true,
				description:
					'The timezone used in the Stripe Dashboard for this account. A list of possible time zone values is maintained at the [IANA Time Zone Database](http://www.iana.org/time-zones).',
				maxLength: 5000,
			},
		},
	}),
	account_decline_charge_on: () => ({
		type: 'object',
		description: '',
		required: ['avs_failure', 'cvc_failure'],
		properties: {
			avs_failure: {
				type: 'boolean',
				description:
					'Whether Stripe automatically declines charges with an incorrect ZIP or postal code. This setting only applies when a ZIP or postal code is provided and they fail bank verification.',
			},
			cvc_failure: {
				type: 'boolean',
				description:
					'Whether Stripe automatically declines charges with an incorrect CVC. This setting only applies when a CVC is provided and it fails bank verification.',
			},
		},
	}),
	account_future_requirements: () => ({
		type: 'object',
		description: '',
		required: [
			'alternatives',
			'current_deadline',
			'currently_due',
			'disabled_reason',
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
			current_deadline: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Date on which `future_requirements` becomes the main `requirements` hash and `future_requirements` becomes empty. After the transition, `currently_due` requirements may immediately become `past_due`, but the account may also be given a grace period depending on its enablement state prior to transitioning.',
			},
			currently_due: {
				type: 'array',
				nullable: true,
				description:
					'Fields that need to be resolved to keep the account enabled. If not resolved by `future_requirements[current_deadline]`, these fields will transition to the main `requirements` hash.',
				items: { type: 'string', maxLength: 5000 },
			},
			disabled_reason: {
				type: 'string',
				nullable: true,
				description:
					'This is typed as an enum for consistency with `requirements.disabled_reason`.',
				enum: [
					'action_required.requested_capabilities',
					'listed',
					'other',
					'platform_paused',
					'rejected.fraud',
					'rejected.incomplete_verification',
					'rejected.listed',
					'rejected.other',
					'rejected.platform_fraud',
					'rejected.platform_other',
					'rejected.platform_terms_of_service',
					'rejected.terms_of_service',
					'requirements.past_due',
					'requirements.pending_verification',
					'under_review',
				],
			},
			errors: {
				type: 'array',
				nullable: true,
				description:
					'Fields that are `currently_due` and need to be collected again because validation or verification failed.',
				items: { $ref: 'account_requirements_error' },
			},
			eventually_due: {
				type: 'array',
				nullable: true,
				description:
					'Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well.',
				items: { type: 'string', maxLength: 5000 },
			},
			past_due: {
				type: 'array',
				nullable: true,
				description:
					"Fields that haven't been resolved by `requirements.current_deadline`. These fields need to be resolved to enable the capability on the account. `future_requirements.past_due` is a subset of `requirements.past_due`.",
				items: { type: 'string', maxLength: 5000 },
			},
			pending_verification: {
				type: 'array',
				nullable: true,
				description:
					'Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`. Fields might appear in `eventually_due`, `currently_due`, `past_due` or `alternatives` and in `pending_verification` if one verification fails but another is still pending.',
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	account_group_membership: () => ({
		type: 'object',
		description: '',
		required: ['payments_pricing'],
		properties: {
			payments_pricing: {
				type: 'string',
				nullable: true,
				description:
					'The group the account is in to determine their payments pricing, and null if the account is on customized pricing. [See the Platform pricing tool documentation](https://docs.stripe.com/connect/platform-pricing-tools) for details.',
				maxLength: 5000,
			},
		},
	}),
	account_invoices_settings: () => ({
		type: 'object',
		description: '',
		required: ['default_account_tax_ids', 'hosted_payment_method_save'],
		properties: {
			default_account_tax_ids: {
				type: 'array',
				nullable: true,
				description:
					'The list of default Account Tax IDs to automatically include on invoices. Account Tax IDs get added when an invoice is finalized.',
				items: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded tax_id object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
				},
			},
			hosted_payment_method_save: {
				type: 'string',
				nullable: true,
				description:
					'Whether to save the payment method after a payment is completed for a one-time invoice or a subscription invoice when the customer already has a default payment method on the hosted invoice page.',
				enum: ['always', 'never', 'offer'],
			},
		},
	}),
	account_link: () => ({
		type: 'object',
		description:
			'Account Links are the means by which a Connect platform grants a connected account permission to access Stripe-hosted applications, such as Connect Onboarding. Related guide: [Connect Onboarding](https://docs.stripe.com/connect/custom/hosted-onboarding)',
		required: ['created', 'expires_at', 'object', 'url'],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'The timestamp at which this account link will expire.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['account_link'],
			},
			url: {
				type: 'string',
				description: 'The URL for the account link.',
				maxLength: 5000,
			},
		},
	}),
	account_monthly_estimated_revenue: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'currency'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
		},
	}),
	account_payments_settings: () => ({
		type: 'object',
		description: '',
		required: [
			'statement_descriptor',
			'statement_descriptor_kana',
			'statement_descriptor_kanji',
			'statement_descriptor_prefix_kana',
			'statement_descriptor_prefix_kanji',
		],
		properties: {
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					'The default text that appears on credit card statements when a charge is made. This field prefixes any dynamic `statement_descriptor` specified on the charge.',
				maxLength: 5000,
			},
			statement_descriptor_kana: {
				type: 'string',
				nullable: true,
				description:
					'The Kana variation of `statement_descriptor` used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).',
				maxLength: 5000,
			},
			statement_descriptor_kanji: {
				type: 'string',
				nullable: true,
				description:
					'The Kanji variation of `statement_descriptor` used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).',
				maxLength: 5000,
			},
			statement_descriptor_prefix_kana: {
				type: 'string',
				nullable: true,
				description:
					'The Kana variation of `statement_descriptor_prefix` used for card charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).',
				maxLength: 5000,
			},
			statement_descriptor_prefix_kanji: {
				type: 'string',
				nullable: true,
				description:
					'The Kanji variation of `statement_descriptor_prefix` used for card charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).',
				maxLength: 5000,
			},
		},
	}),
	account_payout_settings: () => ({
		type: 'object',
		description: '',
		required: ['debit_negative_balances', 'schedule', 'statement_descriptor'],
		properties: {
			debit_negative_balances: {
				type: 'boolean',
				description:
					'A Boolean indicating if Stripe should try to reclaim negative balances from an attached bank account. See [Understanding Connect account balances](https://docs.stripe.com/connect/account-balances) for details. The default value is `false` when [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts, otherwise `true`.',
			},
			schedule: { $ref: 'transfer_schedule' },
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					"The text that appears on the bank account statement for payouts. If not set, this defaults to the platform's bank descriptor as set in the Dashboard.",
				maxLength: 5000,
			},
		},
	}),
	account_paypay_payments_settings: () => ({
		type: 'object',
		description: '',
		properties: {
			additional_files: {
				type: 'array',
				description:
					'Additional files that are required to support the onboarding process of your business.',
				items: { type: 'string', maxLength: 5000 },
			},
			goods_type: {
				type: 'string',
				description:
					'The type of goods your business sells. Use `digital_content` if you sell digital content. Use `other` for all other types of goods or services.',
				enum: ['digital_content', 'other'],
			},
			site: { $ref: 'account_paypay_site_settings' },
		},
	}),
	account_paypay_site_accessible_settings: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	account_paypay_site_in_development_settings: () => ({
		type: 'object',
		description: '',
		required: ['username'],
		properties: {
			password_provided: {
				type: 'boolean',
				description:
					'Field to indicate that the website password has been provided.',
			},
			username: {
				type: 'string',
				nullable: true,
				description: "The username needed to access your business's website.",
				maxLength: 5000,
			},
		},
	}),
	account_paypay_site_restricted_settings: () => ({
		type: 'object',
		description: '',
		required: ['payment_flow_file'],
		properties: {
			payment_flow_file: {
				type: 'string',
				nullable: true,
				description: 'File explaining the payment flow for your business.',
				maxLength: 5000,
			},
		},
	}),
	account_paypay_site_settings: () => ({
		type: 'object',
		description: '',
		properties: {
			accessible: { $ref: 'account_paypay_site_accessible_settings' },
			in_development: { $ref: 'account_paypay_site_in_development_settings' },
			restricted: { $ref: 'account_paypay_site_restricted_settings' },
			type: {
				type: 'string',
				description: "The status of your business's website.",
				enum: ['accessible', 'in_development', 'restricted'],
			},
		},
	}),
	account_requirements: () => ({
		type: 'object',
		description: '',
		required: [
			'alternatives',
			'current_deadline',
			'currently_due',
			'disabled_reason',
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
			current_deadline: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Date by which the fields in `currently_due` must be collected to keep the account enabled. These fields may disable the account sooner if the next threshold is reached before they are collected.',
			},
			currently_due: {
				type: 'array',
				nullable: true,
				description:
					'Fields that need to be resolved to keep the account enabled. If not resolved by `current_deadline`, these fields will appear in `past_due` as well, and the account will be disabled.',
				items: { type: 'string', maxLength: 5000 },
			},
			disabled_reason: {
				type: 'string',
				nullable: true,
				description:
					'If the account is disabled, this enum describes why. [Learn more about handling verification issues](https://docs.stripe.com/connect/handling-api-verification).',
				enum: [
					'action_required.requested_capabilities',
					'listed',
					'other',
					'platform_paused',
					'rejected.fraud',
					'rejected.incomplete_verification',
					'rejected.listed',
					'rejected.other',
					'rejected.platform_fraud',
					'rejected.platform_other',
					'rejected.platform_terms_of_service',
					'rejected.terms_of_service',
					'requirements.past_due',
					'requirements.pending_verification',
					'under_review',
				],
			},
			errors: {
				type: 'array',
				nullable: true,
				description:
					'Fields that are `currently_due` and need to be collected again because validation or verification failed.',
				items: { $ref: 'account_requirements_error' },
			},
			eventually_due: {
				type: 'array',
				nullable: true,
				description:
					'Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well, and `current_deadline` becomes set.',
				items: { type: 'string', maxLength: 5000 },
			},
			past_due: {
				type: 'array',
				nullable: true,
				description:
					"Fields that haven't been resolved by `current_deadline`. These fields need to be resolved to enable the account.",
				items: { type: 'string', maxLength: 5000 },
			},
			pending_verification: {
				type: 'array',
				nullable: true,
				description:
					'Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`. Fields might appear in `eventually_due`, `currently_due`, `past_due` or `alternatives` and in `pending_verification` if one verification fails but another is still pending.',
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	account_requirements_alternative: () => ({
		type: 'object',
		description: '',
		required: ['alternative_fields_due', 'original_fields_due'],
		properties: {
			alternative_fields_due: {
				type: 'array',
				description:
					'Fields that can be provided to resolve all fields in `original_fields_due`.',
				items: { type: 'string', maxLength: 5000 },
			},
			original_fields_due: {
				type: 'array',
				description:
					'Fields that are due and can be resolved by providing all fields in `alternative_fields_due`.',
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	account_requirements_error: () => ({
		type: 'object',
		description: '',
		required: ['code', 'reason', 'requirement'],
		properties: {
			code: {
				type: 'string',
				description: 'The code for the type of error.',
				enum: [
					'external_request',
					'information_missing',
					'invalid_address_city_state_postal_code',
					'invalid_address_cmra_address',
					'invalid_address_highway_contract_box',
					'invalid_address_private_mailbox',
					'invalid_address_registered_agent_address',
					'invalid_business_profile_name',
					'invalid_business_profile_name_denylisted',
					'invalid_company_name_denylisted',
					'invalid_dob_age_over_maximum',
					'invalid_dob_age_under_18',
					'invalid_dob_age_under_minimum',
					'invalid_product_description_length',
					'invalid_product_description_url_match',
					'invalid_representative_country',
					'invalid_signator',
					'invalid_statement_descriptor_business_mismatch',
					'invalid_statement_descriptor_denylisted',
					'invalid_statement_descriptor_length',
					'invalid_statement_descriptor_prefix_denylisted',
					'invalid_statement_descriptor_prefix_mismatch',
					'invalid_street_address',
					'invalid_tax_id',
					'invalid_tax_id_format',
					'invalid_tos_acceptance',
					'invalid_url_denylisted',
					'invalid_url_format',
					'invalid_url_length',
					'invalid_url_web_presence_detected',
					'invalid_url_website_business_information_mismatch',
					'invalid_url_website_empty',
					'invalid_url_website_inaccessible',
					'invalid_url_website_inaccessible_geoblocked',
					'invalid_url_website_inaccessible_password_protected',
					'invalid_url_website_incomplete',
					'invalid_url_website_incomplete_cancellation_policy',
					'invalid_url_website_incomplete_customer_service_details',
					'invalid_url_website_incomplete_legal_restrictions',
					'invalid_url_website_incomplete_refund_policy',
					'invalid_url_website_incomplete_return_policy',
					'invalid_url_website_incomplete_terms_and_conditions',
					'invalid_url_website_incomplete_under_construction',
					'invalid_url_website_other',
					'invalid_value_other',
					'unsupported_business_type',
					'verification_directors_mismatch',
					'verification_document_address_mismatch',
					'verification_document_address_missing',
					'verification_document_corrupt',
					'verification_document_country_not_supported',
					'verification_document_directors_mismatch',
					'verification_document_dob_mismatch',
					'verification_document_duplicate_type',
					'verification_document_expired',
					'verification_document_failed_copy',
					'verification_document_failed_greyscale',
					'verification_document_failed_other',
					'verification_document_failed_test_mode',
					'verification_document_fraudulent',
					'verification_document_id_number_mismatch',
					'verification_document_id_number_missing',
					'verification_document_incomplete',
					'verification_document_invalid',
					'verification_document_issue_or_expiry_date_missing',
					'verification_document_manipulated',
					'verification_document_missing_back',
					'verification_document_missing_front',
					'verification_document_name_mismatch',
					'verification_document_name_missing',
					'verification_document_nationality_mismatch',
					'verification_document_not_readable',
					'verification_document_not_signed',
					'verification_document_not_uploaded',
					'verification_document_photo_mismatch',
					'verification_document_too_large',
					'verification_document_type_not_supported',
					'verification_extraneous_directors',
					'verification_failed_address_match',
					'verification_failed_authorizer_authority',
					'verification_failed_business_iec_number',
					'verification_failed_document_match',
					'verification_failed_id_number_match',
					'verification_failed_keyed_identity',
					'verification_failed_keyed_match',
					'verification_failed_name_match',
					'verification_failed_other',
					'verification_failed_representative_authority',
					'verification_failed_residential_address',
					'verification_failed_tax_id_match',
					'verification_failed_tax_id_not_issued',
					'verification_legal_entity_structure_mismatch',
					'verification_missing_directors',
					'verification_missing_executives',
					'verification_missing_owners',
					'verification_rejected_ownership_exemption_reason',
					'verification_requires_additional_memorandum_of_associations',
					'verification_requires_additional_proof_of_registration',
					'verification_supportability',
				],
			},
			reason: {
				type: 'string',
				description:
					'An informative message that indicates the error type and provides additional details about the error.',
				maxLength: 5000,
			},
			requirement: {
				type: 'string',
				description:
					'The specific user onboarding requirement field (in the requirements hash) that needs to be resolved.',
				maxLength: 5000,
			},
		},
	}),
	account_sepa_debit_payments_settings: () => ({
		type: 'object',
		description: '',
		properties: {
			creditor_id: {
				type: 'string',
				description:
					'SEPA creditor identifier that identifies the company making the payment.',
				maxLength: 5000,
			},
		},
	}),
	account_session: () => ({
		type: 'object',
		description:
			'An AccountSession allows a Connect platform to grant access to a connected account in Connect embedded components. We recommend that you create an AccountSession each time you need to display an embedded component to your user. Do not save AccountSessions to your database as they expire relatively quickly, and cannot be used more than once. Related guide: [Connect embedded components](https://docs.stripe.com/connect/get-started-connect-embedded-components)',
		required: [
			'account',
			'client_secret',
			'components',
			'expires_at',
			'livemode',
			'object',
		],
		properties: {
			account: {
				type: 'string',
				description: 'The ID of the account the AccountSession was created for',
				maxLength: 5000,
			},
			client_secret: {
				type: 'string',
				description:
					'The client secret of this AccountSession. Used on the client to set up secure access to the given `account`. The client secret can be used to provide access to `account` from your frontend. It should not be stored, logged, or exposed to anyone other than the connected account. Make sure that you have TLS enabled on any page that includes the client secret. Refer to our docs to [setup Connect embedded components](https://docs.stripe.com/connect/get-started-connect-embedded-components) and learn about how `client_secret` should be handled.',
				maxLength: 5000,
			},
			components: {
				$ref: 'connect_embedded_account_session_create_components',
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'The timestamp at which this AccountSession will expire.',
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
				enum: ['account_session'],
			},
		},
	}),
	account_settings: () => ({
		type: 'object',
		description: '',
		required: ['branding', 'card_payments', 'dashboard', 'payments'],
		properties: {
			bacs_debit_payments: { $ref: 'account_bacs_debit_payments_settings' },
			branding: { $ref: 'account_branding_settings' },
			card_issuing: { $ref: 'account_card_issuing_settings' },
			card_payments: { $ref: 'account_card_payments_settings' },
			dashboard: { $ref: 'account_dashboard_settings' },
			invoices: { $ref: 'account_invoices_settings' },
			payments: { $ref: 'account_payments_settings' },
			payouts: { $ref: 'account_payout_settings' },
			paypay_payments: { $ref: 'account_paypay_payments_settings' },
			sepa_debit_payments: { $ref: 'account_sepa_debit_payments_settings' },
			treasury: { $ref: 'account_treasury_settings' },
		},
	}),
	account_terms_of_service: () => ({
		type: 'object',
		description: '',
		required: ['date', 'ip'],
		properties: {
			date: {
				type: 'integer',
				nullable: true,
				description:
					'The Unix timestamp marking when the account representative accepted the service agreement.',
			},
			ip: {
				type: 'string',
				nullable: true,
				description:
					'The IP address from which the account representative accepted the service agreement.',
				maxLength: 5000,
			},
			user_agent: {
				type: 'string',
				description:
					'The user agent of the browser from which the account representative accepted the service agreement.',
				maxLength: 5000,
			},
		},
	}),
	account_tos_acceptance: () => ({
		type: 'object',
		description: '',
		properties: {
			date: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The Unix timestamp marking when the account representative accepted their service agreement',
			},
			ip: {
				type: 'string',
				nullable: true,
				description:
					'The IP address from which the account representative accepted their service agreement',
				maxLength: 5000,
			},
			service_agreement: {
				type: 'string',
				description: "The user's service agreement type",
				maxLength: 5000,
			},
			user_agent: {
				type: 'string',
				nullable: true,
				description:
					'The user agent of the browser from which the account representative accepted their service agreement',
				maxLength: 5000,
			},
		},
	}),
	account_treasury_settings: () => ({
		type: 'object',
		description: '',
		properties: { tos_acceptance: { $ref: 'account_terms_of_service' } },
	}),
	account_unification_account_controller: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			fees: { $ref: 'account_unification_account_controller_fees' },
			is_controller: {
				type: 'boolean',
				description:
					'`true` if the Connect application retrieving the resource controls the account and can therefore exercise [platform controls](https://docs.stripe.com/connect/platform-controls-for-standard-accounts). Otherwise, this field is null.',
			},
			losses: { $ref: 'account_unification_account_controller_losses' },
			requirement_collection: {
				type: 'string',
				description:
					'A value indicating responsibility for collecting requirements on this account. Only returned when the Connect application retrieving the resource controls the account.',
				enum: ['application', 'stripe'],
			},
			stripe_dashboard: {
				$ref: 'account_unification_account_controller_stripe_dashboard',
			},
			type: {
				type: 'string',
				description:
					'The controller type. Can be `application`, if a Connect application controls the account, or `account`, if the account controls itself.',
				enum: ['account', 'application'],
			},
		},
	}),
	account_unification_account_controller_fees: () => ({
		type: 'object',
		description: '',
		required: ['payer'],
		properties: {
			payer: {
				type: 'string',
				description:
					'A value indicating the responsible payer of a bundle of Stripe fees for pricing-control eligible products on this account. Learn more about [fee behavior on connected accounts](https://docs.stripe.com/connect/direct-charges-fee-payer-behavior).',
				enum: [
					'account',
					'application',
					'application_custom',
					'application_express',
				],
			},
		},
	}),
	account_unification_account_controller_losses: () => ({
		type: 'object',
		description: '',
		required: ['payments'],
		properties: {
			payments: {
				type: 'string',
				description:
					"A value indicating who is liable when this account can't pay back negative balances from payments.",
				enum: ['application', 'stripe'],
			},
		},
	}),
	account_unification_account_controller_stripe_dashboard: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description:
					'A value indicating the Stripe dashboard this account has access to independent of the Connect application.',
				enum: ['express', 'full', 'none'],
			},
		},
	}),
	address: () => ({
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
	address_api_resource_terminal: () => ({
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
	amazon_pay_underlying_payment_method_funding_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			card: { $ref: 'payment_method_details_passthrough_card' },
			type: {
				type: 'string',
				nullable: true,
				description: 'funding type of the underlying payment method.',
				enum: ['card'],
			},
		},
	}),
	api_errors: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			advice_code: {
				type: 'string',
				description:
					'For card errors resulting from a card issuer decline, a short string indicating [how to proceed with an error](https://docs.stripe.com/declines/card#retrying-issuer-declines) if they provide one.',
				maxLength: 5000,
			},
			charge: {
				type: 'string',
				description: 'For card errors, the ID of the failed charge.',
				maxLength: 5000,
			},
			code: {
				type: 'string',
				description:
					'For some errors that could be handled programmatically, a short string indicating the [error code](https://docs.stripe.com/error-codes) reported.',
				enum: [
					'account_closed',
					'account_country_invalid_address',
					'account_error_country_change_requires_additional_steps',
					'account_information_mismatch',
					'account_invalid',
					'account_number_invalid',
					'account_token_required_for_v2_account',
					'acss_debit_session_incomplete',
					'action_blocked',
					'alipay_upgrade_required',
					'amount_too_large',
					'amount_too_small',
					'anomalous_money_movement_request',
					'api_key_expired',
					'application_fees_not_allowed',
					'approval_required',
					'authentication_failure',
					'authentication_required',
					'balance_insufficient',
					'balance_invalid_parameter',
					'bank_account_bad_routing_numbers',
					'bank_account_declined',
					'bank_account_exists',
					'bank_account_restricted',
					'bank_account_unusable',
					'bank_account_unverified',
					'bank_account_verification_failed',
					'billing_invalid_mandate',
					'bitcoin_upgrade_required',
					'capability_not_active',
					'capture_charge_authorization_expired',
					'capture_unauthorized_payment',
					'card_decline_rate_limit_exceeded',
					'card_declined',
					'cardholder_phone_number_required',
					'charge_already_captured',
					'charge_already_refunded',
					'charge_disputed',
					'charge_exceeds_source_limit',
					'charge_exceeds_transaction_limit',
					'charge_expired_for_capture',
					'charge_invalid_parameter',
					'charge_not_refundable',
					'clearing_code_unsupported',
					'country_code_invalid',
					'country_unsupported',
					'coupon_expired',
					'customer_max_payment_methods',
					'customer_max_subscriptions',
					'customer_session_expired',
					'customer_tax_location_invalid',
					'debit_not_authorized',
					'dispute_evidence_page_limit_exceeded',
					'email_invalid',
					'expired_card',
					'expired_payment_method',
					'failed_tax_calculation',
					'financial_account_balance_does_not_support_currency',
					'financial_account_capability_not_enabled',
					'financial_account_capability_restricted',
					'financial_connections_account_inactive',
					'financial_connections_account_pending_account_numbers',
					'financial_connections_account_unavailable_account_numbers',
					'financial_connections_consent_locale_invalid',
					'financial_connections_consent_locale_unsupported',
					'financial_connections_no_successful_transaction_refresh',
					'forwarding_api_inactive',
					'forwarding_api_invalid_parameter',
					'forwarding_api_retryable_upstream_error',
					'forwarding_api_upstream_connection_error',
					'forwarding_api_upstream_connection_timeout',
					'forwarding_api_upstream_error',
					'idempotency_key_in_use',
					'inactive_api_operation_confirmation_required',
					'incorrect_address',
					'incorrect_cvc',
					'incorrect_number',
					'incorrect_postal_code',
					'incorrect_zip',
					'india_recurring_payment_mandate_canceled',
					'instant_payouts_config_disabled',
					'instant_payouts_currency_disabled',
					'instant_payouts_limit_exceeded',
					'instant_payouts_unsupported',
					'insufficient_funds',
					'intent_invalid_state',
					'intent_verification_method_missing',
					'invalid_canceled_subscription_fields',
					'invalid_card_type',
					'invalid_characters',
					'invalid_charge_amount',
					'invalid_cvc',
					'invalid_expiry_month',
					'invalid_expiry_year',
					'invalid_mandate_reference_prefix_format',
					'invalid_number',
					'invalid_source_usage',
					'invalid_tax_location',
					'invoice_no_customer_line_items',
					'invoice_no_payment_method_types',
					'invoice_no_subscription_line_items',
					'invoice_not_editable',
					'invoice_on_behalf_of_not_editable',
					'invoice_payment_intent_requires_action',
					'invoice_upcoming_none',
					'livemode_mismatch',
					'lock_timeout',
					'missing',
					'no_account',
					'not_allowed_on_standard_account',
					'out_of_inventory',
					'ownership_declaration_not_allowed',
					'parameter_invalid_empty',
					'parameter_invalid_integer',
					'parameter_invalid_string_blank',
					'parameter_invalid_string_empty',
					'parameter_missing',
					'parameter_unknown',
					'parameters_exclusive',
					'payment_evaluation_on_api_version_not_supported',
					'payment_intent_action_required',
					'payment_intent_authentication_failure',
					'payment_intent_incompatible_payment_method',
					'payment_intent_invalid_parameter',
					'payment_intent_konbini_rejected_confirmation_number',
					'payment_intent_mandate_invalid',
					'payment_intent_payment_attempt_expired',
					'payment_intent_payment_attempt_failed',
					'payment_intent_rate_limit_exceeded',
					'payment_intent_unexpected_state',
					'payment_method_bank_account_already_verified',
					'payment_method_bank_account_blocked',
					'payment_method_billing_details_address_missing',
					'payment_method_configuration_failures',
					'payment_method_currency_mismatch',
					'payment_method_customer_decline',
					'payment_method_invalid_parameter',
					'payment_method_invalid_parameter_testmode',
					'payment_method_microdeposit_failed',
					'payment_method_microdeposit_processing_error',
					'payment_method_microdeposit_verification_amounts_invalid',
					'payment_method_microdeposit_verification_amounts_mismatch',
					'payment_method_microdeposit_verification_attempts_exceeded',
					'payment_method_microdeposit_verification_descriptor_code_mismatch',
					'payment_method_microdeposit_verification_timeout',
					'payment_method_not_available',
					'payment_method_provider_decline',
					'payment_method_provider_timeout',
					'payment_method_restricted',
					'payment_method_unactivated',
					'payment_method_unexpected_state',
					'payment_method_unsupported_type',
					'payout_reconciliation_not_ready',
					'payouts_limit_exceeded',
					'payouts_not_allowed',
					'platform_account_required',
					'platform_api_key_expired',
					'postal_code_invalid',
					'processing_error',
					'product_inactive',
					'progressive_onboarding_limit_exceeded',
					'rate_limit',
					'refer_to_customer',
					'refund_disputed_payment',
					'request_blocked',
					'resource_already_exists',
					'resource_missing',
					'return_intent_already_processed',
					'routing_number_invalid',
					'secret_key_required',
					'sepa_unsupported_account',
					'service_period_coupon_with_metered_tiered_item_unsupported',
					'setup_attempt_failed',
					'setup_intent_authentication_failure',
					'setup_intent_invalid_parameter',
					'setup_intent_mandate_invalid',
					'setup_intent_mobile_wallet_unsupported',
					'setup_intent_setup_attempt_expired',
					'setup_intent_unexpected_state',
					'shipping_address_invalid',
					'shipping_calculation_failed',
					'siret_invalid',
					'sku_inactive',
					'smart_disputes_not_available',
					'state_unsupported',
					'status_transition_invalid',
					'storer_capability_missing',
					'storer_capability_not_active',
					'stripe_tax_inactive',
					'subscription_update_trial_after_billing_cycle_anchor',
					'tax_id_invalid',
					'tax_id_prohibited',
					'taxes_calculation_failed',
					'terminal_location_country_unsupported',
					'terminal_reader_busy',
					'terminal_reader_hardware_fault',
					'terminal_reader_invalid_location_for_activation',
					'terminal_reader_invalid_location_for_payment',
					'terminal_reader_offline',
					'terminal_reader_timeout',
					'testmode_charges_only',
					'three_d_secure_authentication_not_supported',
					'three_d_secure_authentication_upstream_error',
					'tls_version_unsupported',
					'token_already_used',
					'token_card_network_invalid',
					'token_in_use',
					'transfer_source_balance_parameters_mismatch',
					'transfers_not_allowed',
					'url_invalid',
				],
				maxLength: 5000,
			},
			decline_code: {
				type: 'string',
				description:
					"For card errors resulting from a card issuer decline, a short string indicating the [card issuer's reason for the decline](https://docs.stripe.com/declines#issuer-declines) if they provide one.",
				maxLength: 5000,
			},
			doc_url: {
				type: 'string',
				description:
					'A URL to more information about the [error code](https://docs.stripe.com/error-codes) reported.',
				maxLength: 5000,
			},
			message: {
				type: 'string',
				description:
					'A human-readable message providing more details about the error. For card errors, these messages can be shown to your users.',
				maxLength: 40000,
			},
			network_advice_code: {
				type: 'string',
				description:
					'For card errors resulting from a card issuer decline, a 2 digit code which indicates the advice given to merchant by the card network on how to proceed with an error.',
				maxLength: 5000,
			},
			network_decline_code: {
				type: 'string',
				description:
					'For payments declined by the network, an alphanumeric code which indicates the reason the payment failed.',
				maxLength: 5000,
			},
			param: {
				type: 'string',
				description:
					'If the error is parameter-specific, the parameter related to the error. For example, you can use this to display a message near the correct form field.',
				maxLength: 5000,
			},
			payment_intent: { $ref: 'payment_intent' },
			payment_method: { $ref: 'payment_method' },
			payment_method_type: {
				type: 'string',
				description:
					'If the error is specific to the type of payment method, the payment method type that had a problem. This field is only populated for invoice-related errors.',
				maxLength: 5000,
			},
			request_log_url: {
				type: 'string',
				description: 'A URL to the request log entry in your dashboard.',
				maxLength: 5000,
			},
			setup_intent: { $ref: 'setup_intent' },
			source: { $ref: 'payment_source' },
			type: {
				type: 'string',
				description:
					'The type of error returned. One of `api_error`, `card_error`, `idempotency_error`, or `invalid_request_error`',
				enum: [
					'api_error',
					'card_error',
					'idempotency_error',
					'invalid_request_error',
				],
			},
		},
	}),
	app_service_resource_install_content_security_policy: () => ({
		type: 'object',
		description: '',
		required: ['connect_src', 'image_src'],
		properties: {
			connect_src: {
				type: 'array',
				description: 'The URLs that the app can make network requests to.',
				items: { type: 'string', maxLength: 5000 },
			},
			image_src: {
				type: 'array',
				description: 'The URLs that the app can load images from.',
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	apple_pay_domain: () => ({
		type: 'object',
		description: '',
		required: ['created', 'domain_name', 'id', 'livemode', 'object'],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			domain_name: { type: 'string', maxLength: 5000 },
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
				enum: ['apple_pay_domain'],
			},
		},
	}),
	application_fee: () => ({
		type: 'object',
		description:
			'When you collect a transaction fee on top of a charge made for your user (using [Connect](https://docs.stripe.com/connect)), an `Application Fee` object is created in your account. You can list, retrieve, and refund application fees. Related guide: [Collecting application fees](https://docs.stripe.com/connect/direct-charges#collect-fees)',
		required: [
			'account',
			'amount',
			'amount_refunded',
			'application',
			'balance_transaction',
			'charge',
			'created',
			'currency',
			'fee_source',
			'id',
			'livemode',
			'object',
			'originating_transaction',
			'refunded',
			'refunds',
		],
		properties: {
			account: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded account object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'ID of the Stripe account this fee was taken from.',
			},
			amount: {
				type: 'integer',
				description: 'Amount earned, in cents (or local equivalent).',
			},
			amount_refunded: {
				type: 'integer',
				description:
					'Amount in cents (or local equivalent) refunded (can be less than the amount attribute on the fee if a partial refund was issued)',
			},
			application: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded application object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'ID of the Connect application that earned the fee.',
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
					'Balance transaction that describes the impact of this collected application fee on your account balance (not including refunds).',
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
				description:
					'ID of the charge that the application fee was taken from.',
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
			fee_source: {
				nullable: true,
				description:
					'Polymorphic source of the application fee. Includes the ID of the object the application fee was created from.',
				anyOf: [{ $ref: 'platform_earning_fee_source' }],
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
				enum: ['application_fee'],
			},
			originating_transaction: {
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
				nullable: true,
				description:
					'ID of the corresponding charge on the platform account, if this fee was the result of a charge using the `destination` parameter.',
			},
			refunded: {
				type: 'boolean',
				description:
					'Whether the fee has been fully refunded. If the fee is only partially refunded, this attribute will still be false.',
			},
			refunds: {
				type: 'object',
				description: 'A list of refunds that have been applied to the fee.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'fee_refund' },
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
		},
	}),
	'apps.install': () => ({
		type: 'object',
		description:
			"An app install represents a Stripe App that is installed on an account. It reports the permissions, content security policy entries, and endpoints that the installing account has authorized, along with any that the app's latest version requests but the account has not authorized yet. Use the Install API to install, reauthorize, and uninstall apps, and to check the state of existing installs.",
		required: [
			'account',
			'app',
			'approval_required',
			'auth_code',
			'channel',
			'content_security_policy_granted',
			'content_security_policy_pending',
			'created',
			'created_by',
			'endpoints_granted',
			'endpoints_pending',
			'id',
			'livemode',
			'object',
			'permissions_granted',
			'permissions_pending',
			'status',
		],
		properties: {
			account: {
				type: 'string',
				description: 'The ID of the account that the app install belongs to.',
				maxLength: 5000,
			},
			app: {
				type: 'string',
				description: 'The ID of the app installed.',
				maxLength: 5000,
			},
			approval_required: {
				type: 'boolean',
				description:
					'Whether the installer must authorize pending permissions, content security policy entries, or endpoints. For private apps, `approval_required` stays `false`; creating or reauthorizing the install through the API installs the newest completed upload and grants its permissions.',
			},
			auth_code: {
				type: 'string',
				nullable: true,
				description: 'The authorization code for an oauth app install.',
				maxLength: 5000,
			},
			channel: {
				type: 'string',
				description:
					'The distribution channel associated with the app install.',
				enum: ['private_live', 'private_test', 'public', 'review', 'testing'],
			},
			content_security_policy_granted: {
				$ref: 'app_service_resource_install_content_security_policy',
			},
			content_security_policy_pending: {
				$ref: 'app_service_resource_install_content_security_policy',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			created_by: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the embedding platform that created the install, if applicable.',
				maxLength: 5000,
			},
			endpoints_granted: {
				type: 'array',
				description: 'The endpoint URLs authorized by the installer.',
				items: { type: 'string', maxLength: 5000 },
			},
			endpoints_pending: {
				type: 'array',
				description:
					'The endpoint URLs requested by the latest app version that the installer has not authorized.',
				items: { type: 'string', maxLength: 5000 },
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
				enum: ['apps.install'],
			},
			permissions_granted: {
				type: 'array',
				description: 'The permissions authorized by the installer.',
				items: { type: 'string', maxLength: 5000 },
			},
			permissions_pending: {
				type: 'array',
				description:
					'The permissions requested by the latest app version that the installer has not authorized.',
				items: { type: 'string', maxLength: 5000 },
			},
			status: {
				type: 'string',
				description: 'The status of the app install.',
				enum: [
					'install_failed',
					'installed',
					'installing',
					'uninstall_failed',
					'uninstalling',
				],
			},
		},
	}),
	'apps.secret': () => ({
		type: 'object',
		description:
			"Secret Store is an API that allows Stripe Apps developers to securely persist secrets for use by UI Extensions and app backends. The primary resource in Secret Store is a `secret`. Other apps can't view secrets created by an app. Additionally, secrets are scoped to provide further permission control. All Dashboard users and the app backend share `account` scoped secrets. Use the `account` scope for secrets that don't change per-user, like a third-party API key. A `user` scoped secret is accessible by the app backend and one specific Dashboard user. Use the `user` scope for per-user secrets...",
		required: [
			'created',
			'expires_at',
			'id',
			'livemode',
			'name',
			'object',
			'scope',
		],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			deleted: {
				type: 'boolean',
				description: 'If true, indicates that this secret has been deleted',
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The Unix timestamp for the expiry time of the secret, after which the secret deletes.',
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
			name: {
				type: 'string',
				description: "A name for the secret that's unique within the scope.",
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['apps.secret'],
			},
			payload: {
				type: 'string',
				nullable: true,
				description: 'The plaintext secret value to be stored.',
				maxLength: 5000,
			},
			scope: { $ref: 'secret_service_resource_scope' },
		},
	}),
	automatic_tax: () => ({
		type: 'object',
		description: '',
		required: ['disabled_reason', 'enabled', 'liability', 'provider', 'status'],
		properties: {
			disabled_reason: {
				type: 'string',
				nullable: true,
				description:
					'If Stripe disabled automatic tax, this enum describes why.',
				enum: [
					'finalization_requires_location_inputs',
					'finalization_system_error',
				],
			},
			enabled: {
				type: 'boolean',
				description:
					'Whether Stripe automatically computes tax on this invoice. Note that incompatible invoice items (invoice items with manually specified [tax rates](https://docs.stripe.com/api/tax_rates), negative amounts, or `tax_behavior=unspecified`) cannot be added to automatic tax invoices.',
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
					'The status of the most recent automated tax calculation for this invoice.',
				enum: ['complete', 'failed', 'requires_location_inputs'],
			},
		},
	}),
	balance_settings: () => ({
		type: 'object',
		description:
			'Options for customizing account balances and payout settings for a Stripe platform’s connected accounts.',
		required: ['object', 'payments'],
		properties: {
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['balance_settings'],
			},
			payments: { $ref: 'balance_settings_resource_payments' },
		},
	}),
	balance_settings_resource_automatic_transfer_rule: () => ({
		type: 'object',
		description: '',
		required: ['payout_method', 'transfer_up_to_amount', 'type'],
		properties: {
			payout_method: {
				type: 'string',
				description:
					'The ID of the FinancialAccount that funds will be transferred to during automatic transfers.',
				maxLength: 5000,
			},
			transfer_up_to_amount: {
				type: 'integer',
				nullable: true,
				description:
					'The maximum amount in minor units to transfer to the FinancialAccount. Only applicable when `type` is `transfer_up_to_amount`.',
			},
			type: {
				type: 'string',
				description: 'The type of automatic transfer rule.',
				enum: ['transfer_all', 'transfer_up_to_amount'],
			},
		},
	}),
	balance_settings_resource_payments: () => ({
		type: 'object',
		description: '',
		required: ['debit_negative_balances', 'payouts', 'settlement_timing'],
		properties: {
			debit_negative_balances: {
				type: 'boolean',
				nullable: true,
				description:
					'A Boolean indicating if Stripe should try to reclaim negative balances from an attached bank account. See [Understanding Connect account balances](https://docs.stripe.com/connect/account-balances) for details. The default value is `false` when [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts, otherwise `true`.',
			},
			payouts: {
				nullable: true,
				description: "Settings specific to the account's payouts.",
				anyOf: [{ $ref: 'balance_settings_resource_payouts' }],
			},
			settlement_timing: {
				$ref: 'balance_settings_resource_settlement_timing',
			},
		},
	}),
	balance_settings_resource_payout_schedule: () => ({
		type: 'object',
		description: '',
		required: ['interval'],
		properties: {
			interval: {
				type: 'string',
				nullable: true,
				description:
					'How frequently funds will be paid out. One of `manual` (payouts only created via API call), `daily`, `weekly`, or `monthly`.',
				enum: ['daily', 'manual', 'monthly', 'weekly'],
			},
			monthly_payout_days: {
				type: 'array',
				description:
					'The day of the month funds will be paid out. Only shown if `interval` is monthly. Payouts scheduled between the 29th and 31st of the month are sent on the last day of shorter months.',
				items: { type: 'integer' },
			},
			weekly_payout_days: {
				type: 'array',
				description:
					'The days of the week when available funds are paid out, specified as an array, for example, [`monday`, `tuesday`]. Only shown if `interval` is weekly.',
				items: {
					type: 'string',
					enum: ['friday', 'monday', 'thursday', 'tuesday', 'wednesday'],
				},
			},
		},
	}),
	balance_settings_resource_payouts: () => ({
		type: 'object',
		description: '',
		required: [
			'automatic_transfer_rules_by_currency',
			'minimum_balance_by_currency',
			'schedule',
			'statement_descriptor',
			'status',
		],
		properties: {
			automatic_transfer_rules_by_currency: {
				type: 'object',
				nullable: true,
				description:
					'Configures per-currency rules for automatically transferring funds from the payments balance to a FinancialAccount.',
				additionalProperties: {
					type: 'array',
					items: { $ref: 'balance_settings_resource_automatic_transfer_rule' },
				},
			},
			minimum_balance_by_currency: {
				type: 'object',
				nullable: true,
				description:
					'The minimum balance amount to retain per currency after automatic payouts. Only funds that exceed these amounts are paid out. Learn more about the [minimum balances for automatic payouts](https://docs.stripe.com/payouts/minimum-balances-for-automatic-payouts).',
				additionalProperties: { type: 'integer' },
			},
			schedule: {
				nullable: true,
				description:
					'Details on when funds from charges are available, and when they are paid out to an external account. See our [Setting Bank and Debit Card Payouts](https://docs.stripe.com/connect/bank-transfers#payout-information) documentation for details.',
				anyOf: [{ $ref: 'balance_settings_resource_payout_schedule' }],
			},
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					"The text that appears on the bank account statement for payouts. If not set, this defaults to the platform's bank descriptor as set in the Dashboard.",
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description: 'Whether the funds in this account can be paid out.',
				enum: ['disabled', 'enabled'],
			},
		},
	}),
	balance_settings_resource_settlement_timing: () => ({
		type: 'object',
		description: '',
		required: ['delay_days', 'start_of_day'],
		properties: {
			delay_days: {
				type: 'integer',
				description:
					'The number of days charge funds are held before becoming available.',
			},
			delay_days_override: {
				type: 'integer',
				description:
					'The number of days charge funds are held before becoming available. If present, overrides the default, or minimum available, for the account.',
			},
			start_of_day: {
				nullable: true,
				description:
					'Customized start of day configuration for automatic payouts to group and send payments in local timezones with a customized day starting time. For details, see our [Customized start of day](https://docs.stripe.com/connect/customized-start-of-day) documentation.',
				anyOf: [{ $ref: 'balance_settings_resource_start_of_day' }],
			},
		},
	}),
	balance_settings_resource_start_of_day: () => ({
		type: 'object',
		description: '',
		required: ['hour', 'minutes', 'timezone'],
		properties: {
			hour: {
				type: 'integer',
				description:
					'Hour at which the customized start of day begins according to the given timezone. Must be a [supported customized start of day hour](https://docs.stripe.com/connect/customized-start-of-day#available-timezones-and-cutoffs).',
			},
			minutes: {
				type: 'integer',
				description:
					'Minutes at which the customized start of day begins according to the given timezone. Must be either 0 or 30.',
			},
			timezone: {
				type: 'string',
				description:
					'Timezone for the customized start of day. Must be a [supported customized start of day timezone](https://docs.stripe.com/connect/customized-start-of-day#available-timezones-and-cutoffs).',
				maxLength: 5000,
			},
		},
	}),
	balance_transaction: () => ({
		type: 'object',
		description:
			'Balance transactions represent funds moving through your Stripe account. Stripe creates them for every type of transaction that enters or leaves your Stripe account balance. Related guide: [Balance transaction types](https://docs.stripe.com/reports/balance-transaction-types)',
		required: [
			'amount',
			'available_on',
			'balance_type',
			'created',
			'currency',
			'description',
			'exchange_rate',
			'fee',
			'fee_details',
			'id',
			'net',
			'object',
			'reporting_category',
			'source',
			'status',
			'type',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'Gross amount of this transaction (in cents (or local equivalent)). A positive value represents funds charged to another party, and a negative value represents funds sent to another party.',
			},
			available_on: {
				type: 'integer',
				format: 'unix-time',
				description:
					"The date that the transaction's net funds become available in the Stripe balance.",
			},
			balance_type: {
				type: 'string',
				description: 'The balance that this transaction impacts.',
				enum: [
					'issuing',
					'payments',
					'refund_and_dispute_prefunding',
					'risk_reserved',
				],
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
			exchange_rate: {
				type: 'number',
				nullable: true,
				description:
					"The exchange rate used for this transaction, if applicable. Multiplying the source `amount` by the `exchange_rate` gives the destination `amount`, both in their currencies' smallest units. For example, `1000` EUR cents converts to `1234` USD cents at `1.234`. For a zero-decimal currency such as JPY, `1000` JPY converts to `640` USD cents (6.40 USD) at `0.64`, equivalent to `0.0064` USD per JPY. For JPY to USD, the API multiplier is 100 times the whole-unit rate because JPY amounts use yen and USD amounts use cents.",
			},
			fee: {
				type: 'integer',
				description:
					'Fees (in cents (or local equivalent)) paid for this transaction. Represented as a positive integer when assessed.',
			},
			fee_details: {
				type: 'array',
				description:
					'Detailed breakdown of fees (in cents (or local equivalent)) paid for this transaction.',
				items: { $ref: 'fee' },
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			net: {
				type: 'integer',
				description:
					'Net impact to a Stripe balance (in cents (or local equivalent)). A positive value represents incrementing a Stripe balance, and a negative value decrementing a Stripe balance. You can calculate the net impact of a transaction on a balance by `amount` - `fee`',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['balance_transaction'],
			},
			reporting_category: {
				type: 'string',
				description:
					'Learn more about how [reporting categories](https://stripe.com/docs/reports/reporting-categories) can help you understand balance transactions from an accounting perspective.',
				maxLength: 5000,
			},
			source: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded balance_transaction_source object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'This transaction relates to the Stripe object.',
			},
			status: {
				type: 'string',
				description:
					"The transaction's net funds status in the Stripe balance, which are either `available` or `pending`.",
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description:
					'Transaction type: `tax_fund`, `adjustment`, `advance`, `advance_funding`, `anticipation_repayment`, `application_fee`, `application_fee_refund`, `charge`, `climate_order_purchase`, `climate_order_refund`, `connect_collection_transfer`, `contribution`, `inbound_transfer`, `inbound_transfer_reversal`, `issuing_authorization_hold`, `issuing_authorization_release`, `issuing_dispute`, `issuing_dispute_provisional_credit`, `issuing_dispute_provisional_credit_reversal`, `issuing_transaction`, `obligation_outbound`, `obligation_reversal_inbound`, `payment`, `payment_failure_refund`,...',
				enum: [
					'adjustment',
					'advance',
					'advance_funding',
					'anticipation_repayment',
					'application_fee',
					'application_fee_refund',
					'charge',
					'climate_order_purchase',
					'climate_order_refund',
					'connect_collection_transfer',
					'contribution',
					'fee_credit_funding',
					'inbound_transfer',
					'inbound_transfer_reversal',
					'issuing_authorization_hold',
					'issuing_authorization_release',
					'issuing_dispute',
					'issuing_dispute_provisional_credit',
					'issuing_dispute_provisional_credit_reversal',
					'issuing_transaction',
					'obligation_outbound',
					'obligation_reversal_inbound',
					'payment',
					'payment_failure_refund',
					'payment_network_reserve_hold',
					'payment_network_reserve_release',
					'payment_refund',
					'payment_reversal',
					'payment_unreconciled',
					'payout',
					'payout_cancel',
					'payout_failure',
					'payout_minimum_balance_hold',
					'payout_minimum_balance_release',
					'refund',
					'refund_failure',
					'reserve_hold',
					'reserve_release',
					'reserve_transaction',
					'reserved_funds',
					'stripe_balance_payment_debit',
					'stripe_balance_payment_debit_reversal',
					'stripe_fee',
					'stripe_fx_fee',
					'tax_fee',
					'tax_fund',
					'topup',
					'topup_reversal',
					'transfer',
					'transfer_cancel',
					'transfer_failure',
					'transfer_refund',
				],
			},
		},
	}),
	bank_account: () => ({
		type: 'object',
		description:
			'These bank accounts are payment methods on `Customer` objects. On the other hand [External Accounts](https://docs.stripe.com/api#external_accounts) are transfer destinations on `Account` objects for connected accounts. They can be bank accounts or debit cards as well, and are documented in the links above. Related guide: [Bank debits and transfers](https://docs.stripe.com/payments/bank-debits-transfers)',
		required: [
			'account_holder_name',
			'account_holder_type',
			'account_type',
			'bank_name',
			'country',
			'currency',
			'fingerprint',
			'id',
			'last4',
			'object',
			'routing_number',
			'status',
		],
		properties: {
			account: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded account object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The account this bank account belongs to. Only applicable on Accounts (not customers or recipients) This property is only available when returned as an [External Account](https://docs.stripe.com/api/external_account_bank_accounts/object) where [controller.is_controller](https://docs.stripe.com/api/accounts/object#account_object-controller-is_controller) is `true`.',
			},
			account_holder_name: {
				type: 'string',
				nullable: true,
				description:
					'The name of the person or business that owns the bank account.',
				maxLength: 5000,
			},
			account_holder_type: {
				type: 'string',
				nullable: true,
				description:
					'The type of entity that holds the account. This can be either `individual` or `company`.',
				maxLength: 5000,
			},
			account_type: {
				type: 'string',
				nullable: true,
				description:
					'The bank account type. This can only be `checking` or `savings` in most countries. In Japan, this can only be `futsu` or `toza`.',
				maxLength: 5000,
			},
			available_payout_methods: {
				type: 'array',
				nullable: true,
				description:
					'A set of available payout methods for this bank account. Only values from this set should be passed as the `method` when creating a payout.',
				items: { type: 'string', enum: ['instant', 'standard'] },
			},
			bank_name: {
				type: 'string',
				nullable: true,
				description:
					'Name of the bank associated with the routing number (e.g., `WELLS FARGO`).',
				maxLength: 5000,
			},
			country: {
				type: 'string',
				description:
					'Two-letter ISO code representing the country the bank account is located in.',
				maxLength: 5000,
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO code for the currency](https://stripe.com/docs/payouts) paid out to the bank account.',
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
				description:
					'The ID of the customer that the bank account is associated with.',
			},
			default_for_currency: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether this bank account is the default external account for its currency.',
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.',
				maxLength: 5000,
			},
			future_requirements: {
				nullable: true,
				description:
					'Information about the [upcoming new requirements for the bank account](https://docs.stripe.com/connect/custom-accounts/future-requirements), including what information needs to be collected, and by when.',
				anyOf: [{ $ref: 'external_account_requirements' }],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				description: 'The last four digits of the bank account number.',
				maxLength: 5000,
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
				enum: ['bank_account'],
			},
			requirements: {
				nullable: true,
				description:
					'Information about the requirements for the bank account, including what information needs to be collected.',
				anyOf: [{ $ref: 'external_account_requirements' }],
			},
			routing_number: {
				type: 'string',
				nullable: true,
				description: 'The routing transit number for the bank account.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					"For bank accounts, possible values are `new`, `validated`, `verified`, `verification_failed`, `tokenized_account_number_deactivated` or `errored`. A bank account that hasn't had any activity or validation performed is `new`. If Stripe can determine that the bank account exists, its status will be `validated`. Note that there often isn’t enough information to know (e.g., for smaller credit unions), and the validation is not always run. If customer bank account verification has succeeded, the bank account status will be `verified`. If the verification failed for any reason, such as...",
				maxLength: 5000,
			},
		},
	}),
	bank_connections_resource_account_number_details: () => ({
		type: 'object',
		description: '',
		required: [
			'expected_expiry_date',
			'identifier_type',
			'status',
			'supported_networks',
		],
		properties: {
			expected_expiry_date: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'When the account number is expected to expire, if applicable.',
			},
			identifier_type: {
				type: 'string',
				description: 'The type of account number associated with the account.',
				enum: ['account_number', 'tokenized_account_number'],
			},
			status: {
				type: 'string',
				description:
					'Whether the account number is currently active and usable for transactions.',
				enum: ['deactivated', 'expired', 'pending', 'transactable'],
			},
			supported_networks: {
				type: 'array',
				description:
					'The payment networks that the account number can be used for.',
				items: { type: 'string', enum: ['ach'] },
			},
		},
	}),
	bank_connections_resource_account_status_details: () => ({
		type: 'object',
		description: '',
		properties: {
			active: {
				$ref: 'bank_connections_resource_account_status_details_api_resource_active_status_details',
			},
		},
	}),
	bank_connections_resource_account_status_details_api_resource_active_status_details:
		() => ({
			type: 'object',
			description: '',
			required: ['action', 'cause', 'expected_deactivation_date'],
			properties: {
				action: {
					type: 'string',
					description: 'The action (if any) to proactively relink the Account.',
					enum: ['none', 'relink_required'],
				},
				cause: {
					type: 'string',
					description: 'The underlying cause of the Account becoming inactive.',
					enum: ['access_expired', 'institution_requirement', 'unspecified'],
				},
				expected_deactivation_date: {
					type: 'integer',
					format: 'unix-time',
					description:
						'When the Account is expected to become inactive, if applicable.',
				},
			},
		}),
	bank_connections_resource_accountholder: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			account: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded account object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The ID of the Stripe account that this account belongs to. Only available when `account_holder.type` is `account`.',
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
					'The ID for an Account representing a customer that this account belongs to. Only available when `account_holder.type` is `customer`.',
			},
			customer_account: { type: 'string', maxLength: 5000 },
			type: {
				type: 'string',
				description: 'Type of account holder that this account belongs to.',
				enum: ['account', 'customer'],
			},
		},
	}),
	bank_connections_resource_balance: () => ({
		type: 'object',
		description: '',
		required: ['as_of', 'current', 'type'],
		properties: {
			as_of: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The time that the external institution calculated this balance. Measured in seconds since the Unix epoch.',
			},
			cash: {
				$ref: 'bank_connections_resource_balance_api_resource_cash_balance',
			},
			credit: {
				$ref: 'bank_connections_resource_balance_api_resource_credit_balance',
			},
			current: {
				type: 'object',
				description:
					'The balances owed to (or by) the account holder, before subtracting any outbound pending transactions or adding any inbound pending transactions. Each key is a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Each value is a integer amount. A positive amount indicates money owed to the account holder. A negative amount indicates money owed by the account holder.',
				additionalProperties: { type: 'integer' },
			},
			type: {
				type: 'string',
				description:
					'The `type` of the balance. An additional hash is included on the balance with a name matching this value.',
				enum: ['cash', 'credit'],
			},
		},
	}),
	bank_connections_resource_balance_api_resource_cash_balance: () => ({
		type: 'object',
		description: '',
		required: ['available'],
		properties: {
			available: {
				type: 'object',
				nullable: true,
				description:
					'The funds available to the account holder. Typically this is the current balance after subtracting any outbound pending transactions and adding any inbound pending transactions. Each key is a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Each value is a integer amount. A positive amount indicates money owed to the account holder. A negative amount indicates money owed by the account holder.',
				additionalProperties: { type: 'integer' },
			},
		},
	}),
	bank_connections_resource_balance_api_resource_credit_balance: () => ({
		type: 'object',
		description: '',
		required: ['used'],
		properties: {
			used: {
				type: 'object',
				nullable: true,
				description:
					'The credit that has been used by the account holder. Each key is a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Each value is a integer amount. A positive amount indicates money owed to the account holder. A negative amount indicates money owed by the account holder.',
				additionalProperties: { type: 'integer' },
			},
		},
	}),
	bank_connections_resource_balance_refresh: () => ({
		type: 'object',
		description: '',
		required: ['last_attempted_at', 'next_refresh_available_at', 'status'],
		properties: {
			last_attempted_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The time at which the last refresh attempt was initiated. Measured in seconds since the Unix epoch.',
			},
			next_refresh_available_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which the next balance refresh can be initiated. This value will be `null` when `status` is `pending`. Measured in seconds since the Unix epoch.',
			},
			status: {
				type: 'string',
				description: 'The status of the last refresh attempt.',
				enum: ['failed', 'pending', 'succeeded'],
			},
		},
	}),
	bank_connections_resource_link_account_session_filters: () => ({
		type: 'object',
		description: '',
		required: ['account_subcategories', 'country'],
		properties: {
			account_subcategories: {
				type: 'array',
				nullable: true,
				description:
					'Restricts the Session to subcategories of accounts that can be linked. Valid subcategories are: `checking`, `savings`, `mortgage`, `line_of_credit`, `credit_card`.',
				items: {
					type: 'string',
					enum: [
						'checking',
						'credit_card',
						'line_of_credit',
						'mortgage',
						'savings',
					],
				},
			},
			country: {
				type: 'string',
				nullable: true,
				description: 'Country from which to filter accounts.',
				maxLength: 5000,
			},
			require_payment_method_support: {
				type: 'string',
				description:
					'Whether the Session should require that linked accounts support payments and retrieve account numbers before completion.',
				enum: ['all', 'at_least_one', 'none'],
			},
		},
	}),
	bank_connections_resource_link_account_session_limits: () => ({
		type: 'object',
		description: '',
		required: ['accounts'],
		properties: {
			accounts: {
				type: 'integer',
				description:
					'The number of accounts that can be linked in this Session.',
			},
		},
	}),
	bank_connections_resource_link_account_session_manual_entry: () => ({
		type: 'object',
		description: '',
		properties: {
			mode: {
				type: 'string',
				description:
					'Controls how manual entry of bank account details is presented to the user.',
				enum: ['automatic', 'disabled'],
			},
		},
	}),
	bank_connections_resource_ownership_refresh: () => ({
		type: 'object',
		description: '',
		required: ['last_attempted_at', 'next_refresh_available_at', 'status'],
		properties: {
			last_attempted_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The time at which the last refresh attempt was initiated. Measured in seconds since the Unix epoch.',
			},
			next_refresh_available_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which the next ownership refresh can be initiated. This value will be `null` when `status` is `pending`. Measured in seconds since the Unix epoch.',
			},
			status: {
				type: 'string',
				description: 'The status of the last refresh attempt.',
				enum: ['failed', 'pending', 'succeeded'],
			},
		},
	}),
	bank_connections_resource_transaction_refresh: () => ({
		type: 'object',
		description: '',
		required: [
			'id',
			'last_attempted_at',
			'next_refresh_available_at',
			'status',
		],
		properties: {
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			last_attempted_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The time at which the last refresh attempt was initiated. Measured in seconds since the Unix epoch.',
			},
			next_refresh_available_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which the next transaction refresh can be initiated. This value will be `null` when `status` is `pending`. Measured in seconds since the Unix epoch.',
			},
			status: {
				type: 'string',
				description: 'The status of the last refresh attempt.',
				enum: ['failed', 'pending', 'succeeded'],
			},
		},
	}),
	bank_connections_resource_transaction_resource_status_transitions: () => ({
		type: 'object',
		description: '',
		required: ['posted_at', 'void_at'],
		properties: {
			posted_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which this transaction posted. Measured in seconds since the Unix epoch.',
			},
			void_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which this transaction was voided. Measured in seconds since the Unix epoch.',
			},
		},
	}),
	'billing.alert': () => ({
		type: 'object',
		description:
			'A billing alert is a resource that notifies you when a certain usage threshold on a meter is crossed. For example, you might create a billing alert to notify you when a certain user made 100 API requests.',
		required: [
			'alert_type',
			'id',
			'livemode',
			'object',
			'status',
			'title',
			'usage_threshold',
		],
		properties: {
			alert_type: {
				type: 'string',
				description: 'Defines the type of the alert.',
				enum: ['usage_threshold'],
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
				enum: ['billing.alert'],
			},
			status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the alert. This can be active, inactive or archived.',
				enum: ['active', 'archived', 'inactive'],
			},
			title: {
				type: 'string',
				description: 'Title of the alert.',
				maxLength: 5000,
			},
			usage_threshold: {
				nullable: true,
				description:
					'Encapsulates configuration of the alert to monitor usage on a specific [Billing Meter](https://docs.stripe.com/api/billing/meter).',
				anyOf: [{ $ref: 'thresholds_resource_usage_threshold_config' }],
			},
		},
	}),
	'billing.credit_balance_summary': () => ({
		type: 'object',
		description:
			'Indicates the billing credit balance for billing credits granted to a customer.',
		required: [
			'balances',
			'customer',
			'customer_account',
			'livemode',
			'object',
		],
		properties: {
			balances: {
				type: 'array',
				description:
					'The billing credit balances. One entry per credit grant currency. If a customer only has credit grants in a single currency, then this will have a single balance entry.',
				items: { $ref: 'credit_balance' },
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
				description: 'The customer the balance is for.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description: 'The account the balance is for.',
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
				enum: ['billing.credit_balance_summary'],
			},
		},
	}),
	'billing.credit_balance_transaction': () => ({
		type: 'object',
		description:
			'A credit balance transaction is a resource representing a transaction (either a credit or a debit) against an existing credit grant.',
		required: [
			'created',
			'credit',
			'credit_grant',
			'debit',
			'effective_at',
			'id',
			'livemode',
			'object',
			'test_clock',
			'type',
		],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			credit: {
				nullable: true,
				description:
					'Credit details for this credit balance transaction. Only present if type is `credit`.',
				anyOf: [{ $ref: 'billing_credit_grants_resource_balance_credit' }],
			},
			credit_grant: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded billing.credit_grant object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The credit grant associated with this credit balance transaction.',
			},
			debit: {
				nullable: true,
				description:
					'Debit details for this credit balance transaction. Only present if type is `debit`.',
				anyOf: [{ $ref: 'billing_credit_grants_resource_balance_debit' }],
			},
			effective_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'The effective time of this credit balance transaction.',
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
				enum: ['billing.credit_balance_transaction'],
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
				description:
					'ID of the test clock this credit balance transaction belongs to.',
			},
			type: {
				type: 'string',
				nullable: true,
				description:
					'The type of credit balance transaction (credit or debit).',
				enum: ['credit', 'debit'],
			},
		},
	}),
	'billing.credit_grant': () => ({
		type: 'object',
		description:
			'A credit grant is an API resource that documents the allocation of some billing credits to a customer. Related guide: [Billing credits](https://docs.stripe.com/billing/subscriptions/usage-based/billing-credits)',
		required: [
			'amount',
			'applicability_config',
			'category',
			'created',
			'customer',
			'customer_account',
			'effective_at',
			'expires_at',
			'id',
			'livemode',
			'metadata',
			'name',
			'object',
			'priority',
			'test_clock',
			'updated',
			'voided_at',
		],
		properties: {
			amount: { $ref: 'billing_credit_grants_resource_amount' },
			applicability_config: {
				$ref: 'billing_credit_grants_resource_applicability_config',
			},
			category: {
				type: 'string',
				description:
					"The category of this credit grant. This is for tracking purposes and isn't displayed to the customer.",
				enum: ['paid', 'promotional'],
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
				description: 'ID of the customer receiving the billing credits.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'ID of the account representing the customer receiving the billing credits',
				maxLength: 5000,
			},
			effective_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					"The time when the billing credits become effective-when they're eligible for use.",
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					"The time when the billing credits expire. If not present, the billing credits don't expire.",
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
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			name: {
				type: 'string',
				nullable: true,
				description: 'A descriptive name shown in dashboard.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['billing.credit_grant'],
			},
			priority: {
				type: 'integer',
				nullable: true,
				description:
					'The priority for applying this credit grant. The highest priority is 0 and the lowest is 100.',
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
				description: 'ID of the test clock this credit grant belongs to.',
			},
			updated: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was last updated. Measured in seconds since the Unix epoch.',
			},
			voided_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					"The time when this credit grant was voided. If not present, the credit grant hasn't been voided.",
			},
		},
	}),
	'billing.feedback_option': () => ({
		type: 'object',
		description:
			'A feedback option is a reason you can present to customers when they cancel a subscription through the customer portal. Configure the set of options a customer can choose from on a [portal configuration](https://docs.stripe.com/api/customer_portal/configuration). Related guide: [Customer management](https://docs.stripe.com/customer-management)',
		required: [
			'description',
			'id',
			'livemode',
			'object',
			'status',
			'status_transitions',
		],
		properties: {
			description: {
				type: 'string',
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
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
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['billing.feedback_option'],
			},
			status: {
				type: 'string',
				description: "The feedback option's status.",
				enum: ['active', 'inactive'],
			},
			status_transitions: { $ref: 'feedback_options_status_transitions' },
		},
	}),
	'billing.meter': () => ({
		type: 'object',
		description:
			'Meters specify how to aggregate meter events over a billing period. Meter events represent the actions that customers take in your system. Meters attach to prices and form the basis of the bill. Related guide: [Usage based billing](https://docs.stripe.com/billing/subscriptions/usage-based)',
		required: [
			'created',
			'customer_mapping',
			'default_aggregation',
			'display_name',
			'event_name',
			'event_time_window',
			'id',
			'livemode',
			'object',
			'status',
			'status_transitions',
			'updated',
			'value_settings',
		],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			customer_mapping: {
				$ref: 'billing_meter_resource_customer_mapping_settings',
			},
			default_aggregation: {
				$ref: 'billing_meter_resource_aggregation_settings',
			},
			display_name: {
				type: 'string',
				description: "The meter's name.",
				maxLength: 5000,
			},
			event_name: {
				type: 'string',
				description:
					'The name of the meter event to record usage for. Corresponds with the `event_name` field on meter events.',
				maxLength: 5000,
			},
			event_time_window: {
				type: 'string',
				nullable: true,
				description:
					'The time window which meter events have been pre-aggregated for, if any.',
				enum: ['day', 'hour'],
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
				enum: ['billing.meter'],
			},
			status: {
				type: 'string',
				description: "The meter's status.",
				enum: ['active', 'inactive'],
			},
			status_transitions: {
				$ref: 'billing_meter_resource_billing_meter_status_transitions',
			},
			updated: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was last updated. Measured in seconds since the Unix epoch.',
			},
			value_settings: { $ref: 'billing_meter_resource_billing_meter_value' },
		},
	}),
	'billing.meter_event': () => ({
		type: 'object',
		description:
			'Meter events represent actions that customers take in your system. You can use meter events to bill a customer based on their usage. Meter events are associated with billing meters, which define both the contents of the event’s payload and how to aggregate those events.',
		required: [
			'created',
			'event_name',
			'identifier',
			'livemode',
			'object',
			'payload',
			'timestamp',
		],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			event_name: {
				type: 'string',
				description:
					'The name of the meter event. Corresponds with the `event_name` field on a meter.',
				maxLength: 100,
			},
			identifier: {
				type: 'string',
				description: 'A unique identifier for the event.',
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
				enum: ['billing.meter_event'],
			},
			payload: {
				type: 'object',
				description:
					"The payload of the event. This contains the fields corresponding to a meter's `customer_mapping.event_payload_key` (default is `stripe_customer_id`) and `value_settings.event_payload_key` (default is `value`). Read more about the [payload](https://docs.stripe.com/billing/subscriptions/usage-based/meters/configure#meter-configuration-attributes).",
				additionalProperties: { type: 'string', maxLength: 100 },
			},
			timestamp: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The timestamp passed in when creating the event. Measured in seconds since the Unix epoch.',
			},
		},
	}),
	'billing.meter_event_adjustment': () => ({
		type: 'object',
		description:
			'A billing meter event adjustment is a resource that allows you to cancel a meter event. For example, you might create a billing meter event adjustment to cancel a meter event that was created in error or attached to the wrong customer.',
		required: ['cancel', 'event_name', 'livemode', 'object', 'status', 'type'],
		properties: {
			cancel: {
				nullable: true,
				description: 'Specifies which event to cancel.',
				anyOf: [
					{
						$ref: 'billing_meter_resource_billing_meter_event_adjustment_cancel',
					},
				],
			},
			event_name: {
				type: 'string',
				description:
					'The name of the meter event. Corresponds with the `event_name` field on a meter.',
				maxLength: 100,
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
				enum: ['billing.meter_event_adjustment'],
			},
			status: {
				type: 'string',
				description: "The meter event adjustment's status.",
				enum: ['complete', 'pending'],
			},
			type: {
				type: 'string',
				description:
					'Specifies whether to cancel a single event or a range of events for a time period. Time period cancellation is not supported yet.',
				enum: ['cancel'],
			},
		},
	}),
	'billing.meter_event_summary': () => ({
		type: 'object',
		description:
			"A billing meter event summary represents an aggregated view of a customer's billing meter events within a specified timeframe. It indicates how much usage was accrued by a customer for that period. Note: Meters events are aggregated asynchronously so the meter event summaries provide an eventually consistent view of the reported usage.",
		required: [
			'aggregated_value',
			'end_time',
			'id',
			'livemode',
			'meter',
			'object',
			'start_time',
		],
		properties: {
			aggregated_value: {
				type: 'number',
				description:
					'Aggregated value of all the events within `start_time` (inclusive) and `end_time` (inclusive). The aggregation strategy is defined on meter via `default_aggregation`.',
			},
			end_time: {
				type: 'integer',
				format: 'unix-time',
				description:
					'End timestamp for this event summary (exclusive). Must be aligned with minute boundaries.',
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
			meter: {
				type: 'string',
				description: 'The meter associated with this event summary.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['billing.meter_event_summary'],
			},
			start_time: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Start timestamp for this event summary (inclusive). Must be aligned with minute boundaries.',
			},
		},
	}),
	billing_bill_resource_invoice_item_parents_invoice_item_parent: () => ({
		type: 'object',
		description: '',
		required: ['subscription_details', 'type'],
		properties: {
			subscription_details: {
				nullable: true,
				description:
					'Details about the subscription that generated this invoice item',
				anyOf: [
					{
						$ref: 'billing_bill_resource_invoice_item_parents_invoice_item_subscription_parent',
					},
				],
			},
			type: {
				type: 'string',
				description: 'The type of parent that generated this invoice item',
				enum: ['subscription_details'],
			},
		},
	}),
	billing_bill_resource_invoice_item_parents_invoice_item_subscription_parent:
		() => ({
			type: 'object',
			description: '',
			required: ['subscription'],
			properties: {
				subscription: {
					type: 'string',
					description: 'The subscription that generated this invoice item',
					maxLength: 5000,
				},
				subscription_item: {
					type: 'string',
					description: 'The subscription item that generated this invoice item',
					maxLength: 5000,
				},
			},
		}),
	billing_bill_resource_invoicing_lines_common_credited_items: () => ({
		type: 'object',
		description: '',
		required: ['invoice', 'invoice_line_items'],
		properties: {
			invoice: {
				type: 'string',
				description: 'Invoice containing the credited invoice line items',
				maxLength: 5000,
			},
			invoice_line_items: {
				type: 'array',
				description: 'Credited invoice line items',
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	billing_bill_resource_invoicing_lines_common_proration_details: () => ({
		type: 'object',
		description: '',
		required: ['credited_items'],
		properties: {
			credited_items: {
				nullable: true,
				description:
					'For a credit proration `line_item`, the original debit line_items to which the credit proration applies.',
				anyOf: [
					{
						$ref: 'billing_bill_resource_invoicing_lines_common_credited_items',
					},
				],
			},
		},
	}),
	billing_bill_resource_invoicing_lines_parents_invoice_line_item_invoice_item_parent:
		() => ({
			type: 'object',
			description: '',
			required: [
				'invoice_item',
				'proration',
				'proration_details',
				'subscription',
			],
			properties: {
				invoice_item: {
					type: 'string',
					description: 'The invoice item that generated this line item',
					maxLength: 5000,
				},
				proration: {
					type: 'boolean',
					description: 'Whether this is a proration',
				},
				proration_details: {
					nullable: true,
					description: 'Additional details for proration line items',
					anyOf: [
						{
							$ref: 'billing_bill_resource_invoicing_lines_common_proration_details',
						},
					],
				},
				subscription: {
					type: 'string',
					nullable: true,
					description: 'The subscription that the invoice item belongs to',
					maxLength: 5000,
				},
			},
		}),
	billing_bill_resource_invoicing_lines_parents_invoice_line_item_parent:
		() => ({
			type: 'object',
			description: '',
			required: ['invoice_item_details', 'subscription_item_details', 'type'],
			properties: {
				invoice_item_details: {
					nullable: true,
					description:
						'Details about the invoice item that generated this line item',
					anyOf: [
						{
							$ref: 'billing_bill_resource_invoicing_lines_parents_invoice_line_item_invoice_item_parent',
						},
					],
				},
				subscription_item_details: {
					nullable: true,
					description:
						'Details about the subscription item that generated this line item',
					anyOf: [
						{
							$ref: 'billing_bill_resource_invoicing_lines_parents_invoice_line_item_subscription_item_parent',
						},
					],
				},
				type: {
					type: 'string',
					description: 'The type of parent that generated this line item',
					enum: ['invoice_item_details', 'subscription_item_details'],
				},
			},
		}),
	billing_bill_resource_invoicing_lines_parents_invoice_line_item_subscription_item_parent:
		() => ({
			type: 'object',
			description: '',
			required: [
				'invoice_item',
				'proration',
				'proration_details',
				'subscription',
				'subscription_item',
			],
			properties: {
				invoice_item: {
					type: 'string',
					nullable: true,
					description: 'The invoice item that generated this line item',
					maxLength: 5000,
				},
				proration: {
					type: 'boolean',
					description: 'Whether this is a proration',
				},
				proration_details: {
					nullable: true,
					description: 'Additional details for proration line items',
					anyOf: [
						{
							$ref: 'billing_bill_resource_invoicing_lines_common_proration_details',
						},
					],
				},
				subscription: {
					type: 'string',
					nullable: true,
					description: 'The subscription that the subscription item belongs to',
					maxLength: 5000,
				},
				subscription_item: {
					type: 'string',
					description: 'The subscription item that generated this line item',
					maxLength: 5000,
				},
			},
		}),
	billing_bill_resource_invoicing_parents_invoice_parent: () => ({
		type: 'object',
		description: '',
		required: ['quote_details', 'subscription_details', 'type'],
		properties: {
			quote_details: {
				nullable: true,
				description: 'Details about the quote that generated this invoice',
				anyOf: [
					{
						$ref: 'billing_bill_resource_invoicing_parents_invoice_quote_parent',
					},
				],
			},
			subscription_details: {
				nullable: true,
				description:
					'Details about the subscription that generated this invoice',
				anyOf: [
					{
						$ref: 'billing_bill_resource_invoicing_parents_invoice_subscription_parent',
					},
				],
			},
			type: {
				type: 'string',
				description: 'The type of parent that generated this invoice',
				enum: ['quote_details', 'subscription_details'],
			},
		},
	}),
	billing_bill_resource_invoicing_parents_invoice_quote_parent: () => ({
		type: 'object',
		description: '',
		required: ['quote'],
		properties: {
			quote: {
				type: 'string',
				description: 'The quote that generated this invoice',
				maxLength: 5000,
			},
		},
	}),
	billing_bill_resource_invoicing_parents_invoice_subscription_parent: () => ({
		type: 'object',
		description: '',
		required: ['metadata', 'subscription'],
		properties: {
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) defined as subscription metadata when an invoice is created. Becomes an immutable snapshot of the subscription metadata at the time of invoice finalization. *Note: This attribute is populated only for invoices created on or after June 29, 2023.*',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			subscription: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded subscription object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The subscription that generated this invoice',
			},
			subscription_proration_date: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Only set for upcoming invoices that preview prorations. The time used to calculate prorations.',
			},
		},
	}),
	billing_bill_resource_invoicing_pricing_pricing: () => ({
		type: 'object',
		description: '',
		required: ['type', 'unit_amount_decimal'],
		properties: {
			price_details: {
				$ref: 'billing_bill_resource_invoicing_pricing_pricing_price_details',
			},
			type: {
				type: 'string',
				description: 'The type of the pricing details.',
				enum: ['price_details'],
			},
			unit_amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'The unit amount (in the `currency` specified) of the item which contains a decimal value with at most 12 decimal places.',
			},
		},
	}),
	billing_bill_resource_invoicing_pricing_pricing_price_details: () => ({
		type: 'object',
		description: '',
		required: ['price', 'product'],
		properties: {
			price: {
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
				description: 'The ID of the price this item is associated with.',
			},
			product: {
				type: 'string',
				description: 'The ID of the product this item is associated with.',
				maxLength: 5000,
			},
		},
	}),
	billing_bill_resource_invoicing_taxes_tax: () => ({
		type: 'object',
		description: '',
		required: [
			'amount',
			'tax_behavior',
			'tax_rate_details',
			'taxability_reason',
			'taxable_amount',
			'type',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'The amount of the tax, in cents (or local equivalent).',
			},
			tax_behavior: {
				type: 'string',
				description: 'Whether this tax is inclusive or exclusive.',
				enum: ['exclusive', 'inclusive'],
			},
			tax_rate_details: {
				nullable: true,
				description:
					'Additional details about the tax rate. Only present when `type` is `tax_rate_details`.',
				anyOf: [
					{ $ref: 'billing_bill_resource_invoicing_taxes_tax_rate_details' },
				],
			},
			taxability_reason: {
				type: 'string',
				description:
					'The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.',
				enum: [
					'customer_exempt',
					'not_available',
					'not_collecting',
					'not_subject_to_tax',
					'not_supported',
					'portion_product_exempt',
					'portion_reduced_rated',
					'portion_standard_rated',
					'product_exempt',
					'product_exempt_holiday',
					'proportionally_rated',
					'reduced_rated',
					'reverse_charge',
					'standard_rated',
					'taxable_basis_reduced',
					'zero_rated',
				],
			},
			taxable_amount: {
				type: 'integer',
				nullable: true,
				description:
					'The amount on which tax is calculated, in cents (or local equivalent).',
			},
			type: {
				type: 'string',
				description: 'The type of tax information.',
				enum: ['tax_rate_details'],
			},
		},
	}),
	billing_bill_resource_invoicing_taxes_tax_rate_details: () => ({
		type: 'object',
		description: '',
		required: ['tax_rate'],
		properties: {
			tax_rate: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded tax_rate object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'ID of the tax rate',
			},
		},
	}),
	billing_clocks_resource_status_details_advancing_status_details: () => ({
		type: 'object',
		description: '',
		required: ['target_frozen_time'],
		properties: {
			target_frozen_time: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The `frozen_time` that the Test Clock is advancing towards.',
			},
		},
	}),
	billing_clocks_resource_status_details_status_details: () => ({
		type: 'object',
		description: '',
		properties: {
			advancing: {
				$ref: 'billing_clocks_resource_status_details_advancing_status_details',
			},
		},
	}),
	billing_credit_grants_resource_amount: () => ({
		type: 'object',
		description: '',
		required: ['monetary', 'type'],
		properties: {
			monetary: {
				nullable: true,
				description: 'The monetary amount.',
				anyOf: [{ $ref: 'billing_credit_grants_resource_monetary_amount' }],
			},
			type: {
				type: 'string',
				description:
					'The type of this amount. We currently only support `monetary` billing credits.',
				enum: ['monetary'],
			},
		},
	}),
	billing_credit_grants_resource_applicability_config: () => ({
		type: 'object',
		description: '',
		required: ['scope'],
		properties: { scope: { $ref: 'billing_credit_grants_resource_scope' } },
	}),
	billing_credit_grants_resource_applicable_price: () => ({
		type: 'object',
		description: '',
		required: ['id'],
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
		},
	}),
	billing_credit_grants_resource_balance_credit: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'credits_application_invoice_voided', 'type'],
		properties: {
			amount: { $ref: 'billing_credit_grants_resource_amount' },
			credits_application_invoice_voided: {
				nullable: true,
				description:
					'Details of the invoice to which the reinstated credits were originally applied. Only present if `type` is `credits_application_invoice_voided`.',
				anyOf: [
					{
						$ref: 'billing_credit_grants_resource_balance_credits_application_invoice_voided',
					},
				],
			},
			type: {
				type: 'string',
				description: 'The type of credit transaction.',
				enum: ['credits_application_invoice_voided', 'credits_granted'],
			},
		},
	}),
	billing_credit_grants_resource_balance_credits_application_invoice_voided:
		() => ({
			type: 'object',
			description: '',
			required: ['invoice', 'invoice_line_item'],
			properties: {
				invoice: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded invoice object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
					description:
						'The invoice to which the reinstated billing credits were originally applied.',
				},
				invoice_line_item: {
					type: 'string',
					description:
						'The invoice line item to which the reinstated billing credits were originally applied.',
					maxLength: 5000,
				},
			},
		}),
	billing_credit_grants_resource_balance_credits_applied: () => ({
		type: 'object',
		description: '',
		required: ['invoice', 'invoice_line_item'],
		properties: {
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
				description: 'The invoice to which the billing credits were applied.',
			},
			invoice_line_item: {
				type: 'string',
				description:
					'The invoice line item to which the billing credits were applied.',
				maxLength: 5000,
			},
		},
	}),
	billing_credit_grants_resource_balance_debit: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'credits_applied', 'type'],
		properties: {
			amount: { $ref: 'billing_credit_grants_resource_amount' },
			credits_applied: {
				nullable: true,
				description:
					'Details of how the billing credits were applied to an invoice. Only present if `type` is `credits_applied`.',
				anyOf: [
					{ $ref: 'billing_credit_grants_resource_balance_credits_applied' },
				],
			},
			type: {
				type: 'string',
				description: 'The type of debit transaction.',
				enum: ['credits_applied', 'credits_expired', 'credits_voided'],
			},
		},
	}),
	billing_credit_grants_resource_monetary_amount: () => ({
		type: 'object',
		description: '',
		required: ['currency', 'value'],
		properties: {
			currency: {
				type: 'string',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				maxLength: 5000,
			},
			value: {
				type: 'integer',
				description: 'A positive integer representing the amount.',
			},
		},
	}),
	billing_credit_grants_resource_scope: () => ({
		type: 'object',
		description: '',
		properties: {
			price_type: {
				type: 'string',
				description:
					'The price type that credit grants can apply to. We currently only support the `metered` price type. This refers to prices that have a [Billing Meter](https://docs.stripe.com/api/billing/meter) attached to them. Cannot be used in combination with `prices`.',
				enum: ['metered'],
			},
			prices: {
				type: 'array',
				description:
					'The prices that credit grants can apply to. We currently only support `metered` prices. This refers to prices that have a [Billing Meter](https://docs.stripe.com/api/billing/meter) attached to them. Cannot be used in combination with `price_type`.',
				items: { $ref: 'billing_credit_grants_resource_applicable_price' },
			},
		},
	}),
};
