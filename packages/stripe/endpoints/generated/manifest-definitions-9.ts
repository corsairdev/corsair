// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData9: Record<string, () => unknown> = {
	quote: () => ({
		type: 'object',
		description:
			"A Quote is a way to model prices that you'd like to provide to a customer. Once accepted, it will automatically create an invoice, subscription or subscription schedule.",
		required: [
			'amount_subtotal',
			'amount_total',
			'application',
			'application_fee_amount',
			'application_fee_percent',
			'automatic_tax',
			'collection_method',
			'computed',
			'created',
			'currency',
			'customer',
			'customer_account',
			'description',
			'discounts',
			'expires_at',
			'footer',
			'from_quote',
			'header',
			'id',
			'invoice',
			'invoice_settings',
			'livemode',
			'metadata',
			'number',
			'object',
			'on_behalf_of',
			'status',
			'status_transitions',
			'subscription',
			'subscription_data',
			'subscription_schedule',
			'test_clock',
			'total_details',
			'transfer_data',
		],
		properties: {
			amount_subtotal: {
				type: 'integer',
				description: 'Total before any discounts or taxes are applied.',
			},
			amount_total: {
				type: 'integer',
				description: 'Total after discounts and taxes are applied.',
			},
			application: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded application or deleted_application object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'ID of the Connect Application that created the quote.',
			},
			application_fee_amount: {
				type: 'integer',
				nullable: true,
				description:
					"The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. Only applicable if there are no line items with recurring prices on the quote.",
			},
			application_fee_percent: {
				type: 'number',
				nullable: true,
				description:
					"A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. Only applicable if there are line items with recurring prices on the quote.",
			},
			automatic_tax: { $ref: 'quotes_resource_automatic_tax' },
			collection_method: {
				type: 'string',
				description:
					'Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay invoices at the end of the subscription cycle or on finalization using the default payment method attached to the subscription or customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically`.',
				enum: ['charge_automatically', 'send_invoice'],
			},
			computed: { $ref: 'quotes_resource_computed' },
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
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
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
				description:
					"The customer who received this quote. A customer is required to finalize the quote. Once specified, you can't change it.",
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					"The account representing the customer who received this quote. A customer or account is required to finalize the quote. Once specified, you can't change it.",
				maxLength: 5000,
			},
			default_tax_rates: {
				type: 'array',
				description: 'The tax rates applied to this quote.',
				items: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded tax_rate object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
				},
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'A description that will be displayed on the quote PDF.',
				maxLength: 5000,
			},
			discounts: {
				type: 'array',
				description: 'The discounts applied to this quote.',
				items: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded discount object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
				},
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The date on which the quote will be canceled if in `open` or `draft` status. Measured in seconds since the Unix epoch.',
			},
			footer: {
				type: 'string',
				nullable: true,
				description: 'A footer that will be displayed on the quote PDF.',
				maxLength: 5000,
			},
			from_quote: {
				nullable: true,
				description:
					'Details of the quote that was cloned. See the [cloning documentation](https://docs.stripe.com/quotes/clone) for more details.',
				anyOf: [{ $ref: 'quotes_resource_from_quote' }],
			},
			header: {
				type: 'string',
				nullable: true,
				description: 'A header that will be displayed on the quote PDF.',
				maxLength: 5000,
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
							'The expanded invoice or deleted_invoice object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The invoice that was created from this quote.',
			},
			invoice_settings: { $ref: 'invoice_setting_quote_setting' },
			line_items: {
				type: 'object',
				description: 'A list of items the customer is being quoted for.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'item' },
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
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			number: {
				type: 'string',
				nullable: true,
				description:
					'A unique number that identifies this particular quote. This number is assigned once the quote is [finalized](https://docs.stripe.com/quotes/overview#finalize).',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['quote'],
			},
			on_behalf_of: {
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
					'The account on behalf of which to charge. See the [Connect documentation](https://support.stripe.com/questions/sending-invoices-on-behalf-of-connected-accounts) for details.',
			},
			status: {
				type: 'string',
				description: 'The status of the quote.',
				enum: ['accepted', 'canceled', 'draft', 'open'],
			},
			status_transitions: { $ref: 'quotes_resource_status_transitions' },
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
				nullable: true,
				description:
					'The subscription that was created or updated from this quote.',
			},
			subscription_data: {
				$ref: 'quotes_resource_subscription_data_subscription_data',
			},
			subscription_schedule: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded subscription_schedule object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The subscription schedule that was created or updated from this quote.',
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
				description: 'ID of the test clock this quote belongs to.',
			},
			total_details: { $ref: 'quotes_resource_total_details' },
			transfer_data: {
				nullable: true,
				description:
					'The account (if any) the payments will be attributed to for tax reporting, and where funds from each payment will be transferred to for each of the invoices.',
				anyOf: [{ $ref: 'quotes_resource_transfer_data' }],
			},
		},
	}),
	quotes_resource_automatic_tax: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'liability', 'provider', 'status'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Automatically calculate taxes',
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
					'The status of the most recent automated tax calculation for this quote.',
				enum: ['complete', 'failed', 'requires_location_inputs'],
			},
		},
	}),
	quotes_resource_computed: () => ({
		type: 'object',
		description: '',
		required: ['recurring', 'upfront'],
		properties: {
			recurring: {
				nullable: true,
				description:
					'The definitive totals and line items the customer will be charged on a recurring basis. Takes into account the line items with recurring prices and discounts with `duration=forever` coupons only. Defaults to `null` if no inputted line items with recurring prices.',
				anyOf: [{ $ref: 'quotes_resource_recurring' }],
			},
			upfront: { $ref: 'quotes_resource_upfront' },
		},
	}),
	quotes_resource_from_quote: () => ({
		type: 'object',
		description: '',
		required: ['is_revision', 'quote'],
		properties: {
			is_revision: {
				type: 'boolean',
				description: 'Whether this quote is a revision of a different quote.',
			},
			quote: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded quote object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The quote that was cloned.',
			},
		},
	}),
	quotes_resource_recurring: () => ({
		type: 'object',
		description: '',
		required: [
			'amount_subtotal',
			'amount_total',
			'interval',
			'interval_count',
			'total_details',
		],
		properties: {
			amount_subtotal: {
				type: 'integer',
				description: 'Total before any discounts or taxes are applied.',
			},
			amount_total: {
				type: 'integer',
				description: 'Total after discounts and taxes are applied.',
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
			total_details: { $ref: 'quotes_resource_total_details' },
		},
	}),
	quotes_resource_status_transitions: () => ({
		type: 'object',
		description: '',
		required: ['accepted_at', 'canceled_at', 'finalized_at'],
		properties: {
			accepted_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The time that the quote was accepted. Measured in seconds since Unix epoch.',
			},
			canceled_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The time that the quote was canceled. Measured in seconds since Unix epoch.',
			},
			finalized_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The time that the quote was finalized. Measured in seconds since Unix epoch.',
			},
		},
	}),
	quotes_resource_subscription_data_billing_mode: () => ({
		type: 'object',
		description: 'The billing mode of the quote.',
		required: ['type'],
		properties: {
			flexible: { $ref: 'subscriptions_resource_billing_mode_flexible' },
			type: {
				type: 'string',
				description:
					'Controls how prorations and invoices for subscriptions are calculated and orchestrated.',
				enum: ['classic', 'flexible'],
			},
		},
	}),
	quotes_resource_subscription_data_subscription_data: () => ({
		type: 'object',
		description: '',
		required: [
			'billing_mode',
			'description',
			'effective_date',
			'metadata',
			'trial_period_days',
		],
		properties: {
			billing_mode: { $ref: 'quotes_resource_subscription_data_billing_mode' },
			description: {
				type: 'string',
				nullable: true,
				description:
					"The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.",
				maxLength: 5000,
			},
			effective_date: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'When creating a new subscription, the date of which the subscription schedule will start after the quote is accepted. This date is ignored if it is in the past when the quote is accepted. Measured in seconds since the Unix epoch.',
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					"Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will set metadata on the subscription or subscription schedule when the quote is accepted. If a recurring price is included in `line_items`, this field will be passed to the resulting subscription's `metadata` field. If `subscription_data.effective_date` is used, this field will be passed to the resulting subscription schedule's `phases.metadata` field. Unlike object-level metadata, this field is declarative. Updates will clear prior values.",
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			trial_period_days: {
				type: 'integer',
				nullable: true,
				description:
					'Integer representing the number of trial period days before the customer is charged for the first time.',
			},
		},
	}),
	quotes_resource_total_details: () => ({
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
			breakdown: { $ref: 'quotes_resource_total_details_resource_breakdown' },
		},
	}),
	quotes_resource_total_details_resource_breakdown: () => ({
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
	quotes_resource_transfer_data: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'amount_percent', 'destination'],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description:
					'The amount in cents (or local equivalent) that will be transferred to the destination account when the invoice is paid. By default, the entire amount is transferred to the destination.',
			},
			amount_percent: {
				type: 'number',
				nullable: true,
				description:
					'A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount will be transferred to the destination.',
			},
			destination: {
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
					'The account where funds from the payment will be transferred to upon payment success.',
			},
		},
	}),
	quotes_resource_upfront: () => ({
		type: 'object',
		description: '',
		required: ['amount_subtotal', 'amount_total', 'total_details'],
		properties: {
			amount_subtotal: {
				type: 'integer',
				description: 'Total before any discounts or taxes are applied.',
			},
			amount_total: {
				type: 'integer',
				description: 'Total after discounts and taxes are applied.',
			},
			line_items: {
				type: 'object',
				description:
					'The line items that will appear on the next invoice after this quote is accepted. This does not include pending invoice items that exist on the customer but may still be included in the next invoice.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'item' },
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
			total_details: { $ref: 'quotes_resource_total_details' },
		},
	}),
	'radar.early_fraud_warning': () => ({
		type: 'object',
		description:
			'An early fraud warning indicates that the card issuer has notified us that a charge may be fraudulent. Related guide: [Early fraud warnings](https://docs.stripe.com/disputes/measuring#early-fraud-warnings)',
		required: [
			'actionable',
			'charge',
			'created',
			'fraud_type',
			'id',
			'livemode',
			'object',
		],
		properties: {
			actionable: {
				type: 'boolean',
				description:
					'An EFW is actionable if it has not received a dispute and has not been fully refunded. You may wish to proactively refund a charge that receives an EFW, in order to avoid receiving a dispute later.',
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
					'ID of the charge this early fraud warning is for, optionally expanded.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			fraud_type: {
				type: 'string',
				description:
					'The type of fraud labelled by the issuer. One of `card_never_received`, `fraudulent_card_application`, `made_with_counterfeit_card`, `made_with_lost_card`, `made_with_stolen_card`, `misc`, `unauthorized_use_of_card`.',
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
				enum: ['radar.early_fraud_warning'],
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
				description:
					'ID of the Payment Intent this early fraud warning is for, optionally expanded.',
			},
		},
	}),
	'radar.payment_evaluation': () => ({
		type: 'object',
		description:
			'Payment Evaluations represent the risk lifecycle of an externally processed payment. It includes the Radar risk score from Stripe, payment outcome taken by the merchant or processor, and any post transaction events, such as refunds or disputes. See the [Radar API guide](https://docs.stripe.com/radar/multiprocessor) for integration steps.',
		required: [
			'created_at',
			'id',
			'livemode',
			'metadata',
			'object',
			'recommended_action',
			'signals',
		],
		properties: {
			client_device_metadata_details: {
				$ref: 'insights_resources_payment_evaluation_client_device_metadata',
			},
			created_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			customer_details: {
				$ref: 'insights_resources_payment_evaluation_customer_details',
			},
			events: {
				type: 'array',
				description:
					'Event information associated with the payment evaluation, such as refunds, dispute, early fraud warnings, or user interventions.',
				items: { $ref: 'insights_resources_payment_evaluation_event' },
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
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['radar.payment_evaluation'],
			},
			outcome: {
				nullable: true,
				description: 'Indicates the final outcome for the payment evaluation.',
				anyOf: [{ $ref: 'insights_resources_payment_evaluation_outcome' }],
			},
			payment_details: {
				$ref: 'insights_resources_payment_evaluation_payment_details',
			},
			recommended_action: {
				type: 'string',
				description:
					'Recommended action for this payment based on its evaluated signals and rules.',
				enum: ['block', 'continue'],
			},
			signals: { $ref: 'insights_resources_payment_evaluation_signals' },
		},
	}),
	'radar.value_list': () => ({
		type: 'object',
		description:
			'Value lists allow you to group values together which can then be referenced in rules. Related guide: [Default Stripe lists](https://docs.stripe.com/radar/lists#managing-list-items)',
		required: [
			'alias',
			'created',
			'created_by',
			'id',
			'item_type',
			'list_items',
			'livemode',
			'metadata',
			'name',
			'object',
		],
		properties: {
			alias: {
				type: 'string',
				description: 'The name of the value list for use in rules.',
				maxLength: 5000,
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			created_by: {
				type: 'string',
				description:
					'The name or email address of the user who created this value list.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			item_type: {
				type: 'string',
				description:
					'The type of items in the value list. One of `card_fingerprint`, `card_bin`, `crypto_fingerprint`, `email`, `ip_address`, `country`, `string`, `case_sensitive_string`, `customer_id`, `account`, `sepa_debit_fingerprint`, or `us_bank_account_fingerprint`.',
				enum: [
					'account',
					'card_bin',
					'card_fingerprint',
					'case_sensitive_string',
					'country',
					'crypto_fingerprint',
					'customer_id',
					'email',
					'ip_address',
					'sepa_debit_fingerprint',
					'string',
					'us_bank_account_fingerprint',
				],
			},
			list_items: {
				type: 'object',
				description: 'List of items contained within this value list.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'radar.value_list_item' },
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
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			name: {
				type: 'string',
				description: 'The name of the value list.',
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
	'radar.value_list_item': () => ({
		type: 'object',
		description:
			'Value list items allow you to add specific values to a given Radar value list, which can then be used in rules. Related guide: [Managing list items](https://docs.stripe.com/radar/lists#managing-list-items)',
		required: [
			'created',
			'created_by',
			'id',
			'livemode',
			'object',
			'value',
			'value_list',
		],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			created_by: {
				type: 'string',
				description:
					'The name or email address of the user who added this item to the value list.',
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
				enum: ['radar.value_list_item'],
			},
			value: {
				type: 'string',
				description: 'The value of the item.',
				maxLength: 5000,
			},
			value_list: {
				type: 'string',
				description: 'The identifier of the value list this item belongs to.',
				maxLength: 5000,
			},
		},
	}),
	radar_radar_options: () => ({
		type: 'object',
		description:
			'Options to configure Radar. See [Radar Session](https://docs.stripe.com/radar/radar-session) for more information.',
		properties: {
			session: {
				type: 'string',
				description:
					'A [Radar Session](https://docs.stripe.com/radar/radar-session) is a snapshot of the browser metadata and device details that help Radar make more accurate predictions on your payments.',
				maxLength: 5000,
			},
		},
	}),
	radar_review_resource_location: () => ({
		type: 'object',
		description: '',
		required: ['city', 'country', 'latitude', 'longitude', 'region'],
		properties: {
			city: {
				type: 'string',
				nullable: true,
				description: 'The city where the payment originated.',
				maxLength: 5000,
			},
			country: {
				type: 'string',
				nullable: true,
				description:
					'Two-letter ISO code representing the country where the payment originated.',
				maxLength: 5000,
			},
			latitude: {
				type: 'number',
				nullable: true,
				description: 'The geographic latitude where the payment originated.',
			},
			longitude: {
				type: 'number',
				nullable: true,
				description: 'The geographic longitude where the payment originated.',
			},
			region: {
				type: 'string',
				nullable: true,
				description:
					'The state/county/province/region where the payment originated.',
				maxLength: 5000,
			},
		},
	}),
	radar_review_resource_session: () => ({
		type: 'object',
		description: '',
		required: ['browser', 'device', 'platform', 'version'],
		properties: {
			browser: {
				type: 'string',
				nullable: true,
				description:
					'The browser used in this browser session (e.g., `Chrome`).',
				maxLength: 5000,
			},
			device: {
				type: 'string',
				nullable: true,
				description:
					'Information about the device used for the browser session (e.g., `Samsung SM-G930T`).',
				maxLength: 5000,
			},
			platform: {
				type: 'string',
				nullable: true,
				description:
					'The platform for the browser session (e.g., `Macintosh`).',
				maxLength: 5000,
			},
			version: {
				type: 'string',
				nullable: true,
				description:
					'The version for the browser session (e.g., `61.0.3163.100`).',
				maxLength: 5000,
			},
		},
	}),
	received_payment_method_details_financial_account: () => ({
		type: 'object',
		description: '',
		required: ['id', 'network'],
		properties: {
			id: {
				type: 'string',
				description: 'The FinancialAccount ID.',
				maxLength: 5000,
			},
			network: {
				type: 'string',
				description:
					'The rails the ReceivedCredit was sent over. A FinancialAccount can only send funds over `stripe`.',
				enum: ['stripe'],
			},
		},
	}),
	recurring: () => ({
		type: 'object',
		description: '',
		required: [
			'interval',
			'interval_count',
			'meter',
			'trial_period_days',
			'usage_type',
		],
		properties: {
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
			meter: {
				type: 'string',
				nullable: true,
				description: 'The meter tracking the usage of a metered price',
				maxLength: 5000,
			},
			trial_period_days: {
				type: 'integer',
				nullable: true,
				description:
					'Default number of trial days when subscribing a customer to this price using [`trial_from_plan=true`](https://docs.stripe.com/api#create_subscription-trial_from_plan).',
			},
			usage_type: {
				type: 'string',
				description:
					'Configures how the quantity per period should be determined. Can be either `metered` or `licensed`. `licensed` automatically bills the `quantity` set when adding it to a subscription. `metered` aggregates the total usage based on usage records. Defaults to `licensed`.',
				enum: ['licensed', 'metered'],
			},
		},
	}),
	refund: () => ({
		type: 'object',
		description:
			"Refund objects allow you to refund a previously created charge that isn't refunded yet. Funds are refunded to the credit or debit card that's initially charged. Related guide: [Refunds](https://docs.stripe.com/refunds)",
		required: [
			'amount',
			'application',
			'balance_transaction',
			'charge',
			'created',
			'currency',
			'customer',
			'customer_account',
			'id',
			'metadata',
			'object',
			'payment_intent',
			'payment_method',
			'reason',
			'receipt_number',
			'source_transfer_reversal',
			'status',
			'transfer_reversal',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount, in cents (or local equivalent).',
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
				nullable: true,
				description:
					'ID of the Connect application that created the refund. This can differ from the application on the associated Charge or PaymentIntent. A null value does not necessarily mean the refund was created without a Connect application.',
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
					'Balance transaction that describes the impact on your account balance.',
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
				nullable: true,
				description: "ID of the charge that's refunded.",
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
				nullable: true,
				description: 'ID of the customer of this refund.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description: 'ID of the account of this refund.',
				maxLength: 5000,
			},
			description: {
				type: 'string',
				description:
					'An arbitrary string attached to the object. You can use this for displaying to users (available on non-card refunds only).',
				maxLength: 5000,
			},
			destination_details: { $ref: 'refund_destination_details' },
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
				description:
					'After the refund fails, this balance transaction describes the adjustment made on your account balance that reverses the initial balance transaction.',
			},
			failure_reason: {
				type: 'string',
				description:
					'Provides the reason for the refund failure. Possible values are: `lost_or_stolen_card`, `expired_or_canceled_card`, `charge_for_pending_refund_disputed`, `insufficient_funds`, `declined`, `merchant_request`, or `unknown`.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			instructions_email: {
				type: 'string',
				description:
					'For payment methods without native refund support (for example, Konbini, PromptPay), provide an email address for the customer to receive refund instructions.',
				maxLength: 5000,
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			next_action: { $ref: 'refund_next_action' },
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['refund'],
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
				description: "ID of the PaymentIntent that's refunded.",
			},
			payment_method: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_method object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'ID of the payment method associated with this refund.',
			},
			pending_reason: {
				type: 'string',
				description:
					'Provides the reason for why the refund is pending. Possible values are: `processing`, `insufficient_funds`, or `charge_pending`.',
				enum: ['charge_pending', 'insufficient_funds', 'processing'],
			},
			presentment_details: {
				$ref: 'payment_flows_payment_intent_presentment_details',
			},
			reason: {
				type: 'string',
				nullable: true,
				description:
					'Reason for the refund, which is either user-provided (`duplicate`, `fraudulent`, or `requested_by_customer`) or generated by Stripe internally (`expired_uncaptured_charge`).',
				enum: [
					'duplicate',
					'expired_uncaptured_charge',
					'fraudulent',
					'requested_by_customer',
				],
			},
			receipt_number: {
				type: 'string',
				nullable: true,
				description:
					'This is the transaction number that appears on email receipts sent for this refund.',
				maxLength: 5000,
			},
			source_transfer_reversal: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded transfer_reversal object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					"The transfer reversal that's associated with the refund. Only present if the charge came from another Stripe account.",
			},
			status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the refund. This can be `pending`, `requires_action`, `succeeded`, `failed`, or `canceled`. Learn more about [failed refunds](https://docs.stripe.com/refunds#failed-refunds).',
				maxLength: 5000,
			},
			transfer_reversal: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded transfer_reversal object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'This refers to the transfer reversal object if the accompanying transfer reverses. This is only applicable if the charge was created using the destination parameter.',
			},
		},
	}),
	refund_destination_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			affirm: { $ref: 'destination_details_unimplemented' },
			afterpay_clearpay: {
				$ref: 'refund_destination_details_afterpay_clearpay',
			},
			alipay: { $ref: 'destination_details_unimplemented' },
			alma: { $ref: 'destination_details_unimplemented' },
			amazon_pay: { $ref: 'destination_details_unimplemented' },
			au_bank_transfer: { $ref: 'destination_details_unimplemented' },
			bizum: { $ref: 'refund_destination_details_bizum' },
			blik: { $ref: 'refund_destination_details_blik' },
			br_bank_transfer: { $ref: 'refund_destination_details_br_bank_transfer' },
			card: { $ref: 'refund_destination_details_card' },
			cashapp: { $ref: 'destination_details_unimplemented' },
			crypto: { $ref: 'refund_destination_details_crypto' },
			customer_cash_balance: { $ref: 'destination_details_unimplemented' },
			eps: { $ref: 'destination_details_unimplemented' },
			eu_bank_transfer: { $ref: 'refund_destination_details_eu_bank_transfer' },
			gb_bank_transfer: { $ref: 'refund_destination_details_gb_bank_transfer' },
			giropay: { $ref: 'destination_details_unimplemented' },
			grabpay: { $ref: 'destination_details_unimplemented' },
			jp_bank_transfer: { $ref: 'refund_destination_details_jp_bank_transfer' },
			klarna: { $ref: 'refund_destination_details_klarna' },
			mb_way: { $ref: 'refund_destination_details_mb_way' },
			multibanco: { $ref: 'refund_destination_details_multibanco' },
			mx_bank_transfer: { $ref: 'refund_destination_details_mx_bank_transfer' },
			nz_bank_transfer: { $ref: 'destination_details_unimplemented' },
			p24: { $ref: 'refund_destination_details_p24' },
			paynow: { $ref: 'destination_details_unimplemented' },
			paypal: { $ref: 'refund_destination_details_paypal' },
			pix: { $ref: 'destination_details_unimplemented' },
			revolut: { $ref: 'destination_details_unimplemented' },
			scalapay: { $ref: 'destination_details_unimplemented' },
			sofort: { $ref: 'destination_details_unimplemented' },
			swish: { $ref: 'refund_destination_details_swish' },
			th_bank_transfer: { $ref: 'refund_destination_details_th_bank_transfer' },
			twint: { $ref: 'destination_details_unimplemented' },
			type: {
				type: 'string',
				description:
					'The type of transaction-specific details of the payment method used in the refund (e.g., `card`). An additional hash is included on `destination_details` with a name matching this value. It contains information specific to the refund transaction.',
				maxLength: 5000,
			},
			upi: { $ref: 'refund_destination_details_upi' },
			us_bank_transfer: { $ref: 'refund_destination_details_us_bank_transfer' },
			wechat_pay: { $ref: 'destination_details_unimplemented' },
			zip: { $ref: 'destination_details_unimplemented' },
		},
	}),
	refund_destination_details_afterpay_clearpay: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_bizum: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_blik: () => ({
		type: 'object',
		description: '',
		required: ['network_decline_code', 'reference', 'reference_status'],
		properties: {
			network_decline_code: {
				type: 'string',
				nullable: true,
				description:
					'For refunds declined by the network, a decline code provided by the network which indicates the reason the refund failed.',
				maxLength: 5000,
			},
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_br_bank_transfer: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_card: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			reference: {
				type: 'string',
				description: 'Value of the reference number assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				description:
					'Status of the reference number on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
			reference_type: {
				type: 'string',
				description: 'Type of the reference number assigned to the refund.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description:
					'The type of refund. This can be `refund`, `reversal`, or `pending`.',
				enum: ['pending', 'refund', 'reversal'],
			},
		},
	}),
	refund_destination_details_crypto: () => ({
		type: 'object',
		description: '',
		required: ['reference'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The transaction hash of the refund.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_eu_bank_transfer: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_gb_bank_transfer: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_jp_bank_transfer: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_klarna: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_mb_way: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_multibanco: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_mx_bank_transfer: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_p24: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_paypal: () => ({
		type: 'object',
		description: '',
		required: ['network_decline_code', 'reference', 'reference_status'],
		properties: {
			network_decline_code: {
				type: 'string',
				nullable: true,
				description:
					'For refunds declined by the network, a decline code provided by the network which indicates the reason the refund failed.',
				maxLength: 5000,
			},
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_swish: () => ({
		type: 'object',
		description: '',
		required: ['network_decline_code', 'reference', 'reference_status'],
		properties: {
			network_decline_code: {
				type: 'string',
				nullable: true,
				description:
					'For refunds declined by the network, a decline code provided by the network which indicates the reason the refund failed.',
				maxLength: 5000,
			},
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_th_bank_transfer: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_upi: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_destination_details_us_bank_transfer: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'reference_status'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description: 'The reference assigned to the refund.',
				maxLength: 5000,
			},
			reference_status: {
				type: 'string',
				nullable: true,
				description:
					'Status of the reference on the refund. This can be `pending`, `available` or `unavailable`.',
				maxLength: 5000,
			},
		},
	}),
	refund_next_action: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			display_details: { $ref: 'refund_next_action_display_details' },
			type: {
				type: 'string',
				description: 'Type of the next action to perform.',
				maxLength: 5000,
			},
		},
	}),
	refund_next_action_display_details: () => ({
		type: 'object',
		description: '',
		required: ['email_sent', 'expires_at'],
		properties: {
			email_sent: { $ref: 'email_sent' },
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'The expiry timestamp.',
			},
		},
	}),
	'reporting.report_run': () => ({
		type: 'object',
		description:
			'The Report Run object represents an instance of a report type generated with specific run parameters. Once the object is created, Stripe begins processing the report. When the report has finished running, it will give you a reference to a file where you can retrieve your results. For an overview, see [API Access to Reports](https://docs.stripe.com/reporting/statements/api). Note that certain report types can only be run based on your live-mode data (not test-mode data), and will error when queried without a [live-mode API key](https://docs.stripe.com/keys#test-live-modes).',
		required: [
			'created',
			'error',
			'id',
			'livemode',
			'object',
			'parameters',
			'report_type',
			'result',
			'status',
			'succeeded_at',
		],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			error: {
				type: 'string',
				nullable: true,
				description:
					'If something should go wrong during the run, a message about the failure (populated when `status=failed`).',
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
					'`true` if the report is run on live mode data and `false` if it is run on test mode data.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['reporting.report_run'],
			},
			parameters: {
				$ref: 'financial_reporting_finance_report_run_run_parameters',
			},
			report_type: {
				type: 'string',
				description:
					'The ID of the [report type](https://docs.stripe.com/reports/report-types) to run, such as `"balance.summary.1"`.',
				maxLength: 5000,
			},
			result: {
				nullable: true,
				description:
					'The file object representing the result of the report run (populated when `status=succeeded`).',
				anyOf: [{ $ref: 'file' }],
			},
			status: {
				type: 'string',
				description:
					'Status of this report run. This will be `pending` when the run is initially created. When the run finishes, this will be set to `succeeded` and the `result` field will be populated. Rarely, we may encounter an error, at which point this will be set to `failed` and the `error` field will be populated.',
				maxLength: 5000,
			},
			succeeded_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Timestamp at which this run successfully finished (populated when `status=succeeded`). Measured in seconds since the Unix epoch.',
			},
		},
	}),
	'reporting.report_type': () => ({
		type: 'object',
		description:
			'The Report Type resource corresponds to a particular type of report, such as the "Activity summary" or "Itemized payouts" reports. These objects are identified by an ID belonging to a set of enumerated values. See [API Access to Reports documentation](https://docs.stripe.com/reporting/statements/api) for those Report Type IDs, along with required and optional parameters. Note that certain report types can only be run based on your live-mode data (not test-mode data), and will error when queried without a [live-mode API key](https://docs.stripe.com/keys#test-live-modes).',
		required: [
			'data_available_end',
			'data_available_start',
			'default_columns',
			'id',
			'livemode',
			'name',
			'object',
			'updated',
			'version',
		],
		properties: {
			data_available_end: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Most recent time for which this Report Type is available. Measured in seconds since the Unix epoch.',
			},
			data_available_start: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Earliest time for which this Report Type is available. Measured in seconds since the Unix epoch.',
			},
			default_columns: {
				type: 'array',
				nullable: true,
				description:
					"List of column names that are included by default when this Report Type gets run. (If the Report Type doesn't support the `columns` parameter, this will be null.)",
				items: { type: 'string', maxLength: 5000 },
			},
			id: {
				type: 'string',
				description:
					'The [ID of the Report Type](https://docs.stripe.com/reporting/statements/api#available-report-types), such as `balance.summary.1`.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			name: {
				type: 'string',
				description: 'Human-readable name of the Report Type',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['reporting.report_type'],
			},
			updated: {
				type: 'integer',
				format: 'unix-time',
				description:
					'When this Report Type was latest updated. Measured in seconds since the Unix epoch.',
			},
			version: {
				type: 'integer',
				description:
					'Version of the Report Type. Different versions report with the same ID will have the same purpose, but may take different run parameters or have different result schemas.',
			},
		},
	}),
	review: () => ({
		type: 'object',
		description:
			'Reviews can be used to supplement automated fraud detection with human expertise. Learn more about [Radar](https://docs.stripe.com/radar) and reviewing payments [here](https://docs.stripe.com/radar/reviews).',
		required: [
			'billing_zip',
			'charge',
			'closed_reason',
			'created',
			'id',
			'ip_address',
			'ip_address_location',
			'livemode',
			'object',
			'open',
			'opened_reason',
			'reason',
			'session',
		],
		properties: {
			billing_zip: {
				type: 'string',
				nullable: true,
				description: 'The ZIP or postal code of the card used, if applicable.',
				maxLength: 5000,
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
				nullable: true,
				description: 'The charge associated with this review.',
			},
			closed_reason: {
				type: 'string',
				nullable: true,
				description:
					'The reason the review was closed, or null if it has not yet been closed. One of `approved`, `refunded`, `refunded_as_fraud`, `disputed`, `redacted`, `canceled`, `payment_never_settled`, or `acknowledged`.',
				enum: [
					'acknowledged',
					'approved',
					'canceled',
					'disputed',
					'payment_never_settled',
					'redacted',
					'refunded',
					'refunded_as_fraud',
				],
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			ip_address: {
				type: 'string',
				nullable: true,
				description: 'The IP address where the payment originated.',
				maxLength: 5000,
			},
			ip_address_location: {
				nullable: true,
				description:
					'Information related to the location of the payment. Note that this information is an approximation and attempts to locate the nearest population center - it should not be used to determine a specific address.',
				anyOf: [{ $ref: 'radar_review_resource_location' }],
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
				enum: ['review'],
			},
			open: {
				type: 'boolean',
				description: 'If `true`, the review needs action.',
			},
			opened_reason: {
				type: 'string',
				description:
					'The reason the review was opened. One of `rule` or `manual`.',
				enum: ['manual', 'rule'],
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
				description:
					'The PaymentIntent ID associated with this review, if one exists.',
			},
			reason: {
				type: 'string',
				description:
					'The reason the review is currently open or closed. One of `rule`, `manual`, `approved`, `refunded`, `refunded_as_fraud`, `disputed`, `redacted`, `canceled`, `payment_never_settled`, or `acknowledged`.',
				maxLength: 5000,
			},
			session: {
				nullable: true,
				description:
					'Information related to the browsing session of the user who initiated the payment.',
				anyOf: [{ $ref: 'radar_review_resource_session' }],
			},
		},
	}),
	revolut_pay_underlying_payment_method_funding_details: () => ({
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
	scheduled_query_run: () => ({
		type: 'object',
		description:
			"If you have [scheduled a Sigma query](https://docs.stripe.com/sigma/scheduled-queries), you'll receive a `sigma.scheduled_query_run.created` webhook each time the query runs. The webhook contains a `ScheduledQueryRun` object, which you can use to retrieve the query results.",
		required: [
			'created',
			'data_load_time',
			'file',
			'id',
			'livemode',
			'object',
			'result_available_until',
			'sql',
			'status',
			'title',
		],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			data_load_time: {
				type: 'integer',
				format: 'unix-time',
				description:
					'When the query was run, Sigma contained a snapshot of your Stripe data at this time.',
			},
			error: { $ref: 'sigma_scheduled_query_run_error' },
			file: {
				nullable: true,
				description: 'The file object representing the results of the query.',
				anyOf: [{ $ref: 'file' }],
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
				enum: ['scheduled_query_run'],
			},
			result_available_until: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the result expires and is no longer available for download.',
			},
			sql: {
				type: 'string',
				description: 'SQL for the query.',
				maxLength: 100000,
			},
			status: {
				type: 'string',
				description:
					"The query's execution status, which will be `completed` for successful runs, and `canceled`, `failed`, or `timed_out` otherwise.",
				maxLength: 5000,
			},
			title: {
				type: 'string',
				description: 'Title of the query.',
				maxLength: 5000,
			},
		},
	}),
	schedules_phase_automatic_tax: () => ({
		type: 'object',
		description: '',
		required: ['disabled_reason', 'enabled', 'liability'],
		properties: {
			disabled_reason: {
				type: 'string',
				nullable: true,
				description:
					'If Stripe disabled automatic tax, this enum describes why.',
				enum: ['requires_location_inputs'],
			},
			enabled: {
				type: 'boolean',
				description:
					'Whether Stripe automatically computes tax on invoices created during this phase.',
			},
			liability: {
				nullable: true,
				description:
					"The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.",
				anyOf: [{ $ref: 'connect_account_reference' }],
			},
		},
	}),
	secret_service_resource_scope: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'The secret scope type.',
				enum: ['account', 'user'],
			},
			user: {
				type: 'string',
				description: 'The user ID, if type is set to "user"',
				maxLength: 5000,
			},
		},
	}),
	sepa_debit_generated_from: () => ({
		type: 'object',
		description: '',
		required: ['charge', 'setup_attempt'],
		properties: {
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
				nullable: true,
				description:
					'The ID of the Charge that generated this PaymentMethod, if any.',
			},
			setup_attempt: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded setup_attempt object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the SetupAttempt that generated this PaymentMethod, if any.',
			},
		},
	}),
	setup_attempt: () => ({
		type: 'object',
		description:
			'A SetupAttempt describes one attempted confirmation of a SetupIntent, whether that confirmation is successful or unsuccessful. You can use SetupAttempts to inspect details of a specific attempt at setting up a payment method using a SetupIntent.',
		required: [
			'application',
			'created',
			'customer',
			'customer_account',
			'flow_directions',
			'id',
			'livemode',
			'object',
			'on_behalf_of',
			'payment_method',
			'payment_method_details',
			'setup_error',
			'setup_intent',
			'status',
			'usage',
		],
		properties: {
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
				nullable: true,
				description:
					'The value of [application](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-application) on the SetupIntent at the time of this confirmation.',
			},
			attach_to_self: {
				type: 'boolean',
				description:
					"If present, the SetupIntent's payment method will be attached to the in-context Stripe Account. It can only be used for this Stripe Account’s own money movement flows like InboundTransfer and OutboundTransfers. It cannot be set to true when setting up a PaymentMethod for a Customer, and defaults to false when attaching a PaymentMethod to a Customer.",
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
				description:
					'The value of [customer](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-customer) on the SetupIntent at the time of this confirmation.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'The value of [customer_account](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-customer_account) on the SetupIntent at the time of this confirmation.',
				maxLength: 5000,
			},
			flow_directions: {
				type: 'array',
				nullable: true,
				description:
					'Indicates the directions of money movement for which this payment method is intended to be used. Include `inbound` if you intend to use the payment method as the origin to pull funds from. Include `outbound` if you intend to use the payment method as the destination to send funds to. You can include both if you intend to use the payment method for both purposes.',
				items: { type: 'string', enum: ['inbound', 'outbound'] },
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
				enum: ['setup_attempt'],
			},
			on_behalf_of: {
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
					'The value of [on_behalf_of](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-on_behalf_of) on the SetupIntent at the time of this confirmation.',
			},
			payment_method: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_method object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'ID of the payment method used with this SetupAttempt.',
			},
			payment_method_details: { $ref: 'setup_attempt_payment_method_details' },
			setup_error: {
				nullable: true,
				description:
					'The error encountered during this attempt to confirm the SetupIntent, if any.',
				anyOf: [{ $ref: 'api_errors' }],
			},
			setup_intent: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded setup_intent object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'ID of the SetupIntent that this attempt belongs to.',
			},
			status: {
				type: 'string',
				description:
					'Status of this SetupAttempt, one of `requires_confirmation`, `requires_action`, `processing`, `succeeded`, `failed`, or `abandoned`.',
				maxLength: 5000,
			},
			usage: {
				type: 'string',
				description:
					'The value of [usage](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-usage) on the SetupIntent at the time of this confirmation, one of `off_session` or `on_session`.',
				maxLength: 5000,
			},
		},
	}),
	setup_attempt_payment_method_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			acss_debit: { $ref: 'setup_attempt_payment_method_details_acss_debit' },
			amazon_pay: { $ref: 'setup_attempt_payment_method_details_amazon_pay' },
			au_becs_debit: {
				$ref: 'setup_attempt_payment_method_details_au_becs_debit',
			},
			bacs_debit: { $ref: 'setup_attempt_payment_method_details_bacs_debit' },
			bancontact: { $ref: 'setup_attempt_payment_method_details_bancontact' },
			blik: { $ref: 'setup_attempt_payment_method_details_blik' },
			boleto: { $ref: 'setup_attempt_payment_method_details_boleto' },
			card: { $ref: 'setup_attempt_payment_method_details_card' },
			card_present: {
				$ref: 'setup_attempt_payment_method_details_card_present',
			},
			cashapp: { $ref: 'setup_attempt_payment_method_details_cashapp' },
			ideal: { $ref: 'setup_attempt_payment_method_details_ideal' },
			kakao_pay: { $ref: 'setup_attempt_payment_method_details_kakao_pay' },
			klarna: { $ref: 'setup_attempt_payment_method_details_klarna' },
			kr_card: { $ref: 'setup_attempt_payment_method_details_kr_card' },
			link: { $ref: 'setup_attempt_payment_method_details_link' },
			naver_pay: { $ref: 'setup_attempt_payment_method_details_naver_pay' },
			nz_bank_account: {
				$ref: 'setup_attempt_payment_method_details_nz_bank_account',
			},
			paypal: { $ref: 'setup_attempt_payment_method_details_paypal' },
			payto: { $ref: 'setup_attempt_payment_method_details_payto' },
			pix: { $ref: 'setup_attempt_payment_method_details_pix' },
			revolut_pay: { $ref: 'setup_attempt_payment_method_details_revolut_pay' },
			satispay: {
				$ref: 'payment_flows_private_payment_methods_satispay_setup_attempt_details',
			},
			sepa_debit: { $ref: 'setup_attempt_payment_method_details_sepa_debit' },
			sofort: { $ref: 'setup_attempt_payment_method_details_sofort' },
			twint: { $ref: 'setup_attempt_payment_method_details_twint' },
			type: {
				type: 'string',
				description:
					'The type of the payment method used in the SetupIntent (e.g., `card`). An additional hash is included on `payment_method_details` with a name matching this value. It contains confirmation-specific information for the payment method.',
				maxLength: 5000,
			},
			upi: { $ref: 'setup_attempt_payment_method_details_upi' },
			us_bank_account: {
				$ref: 'setup_attempt_payment_method_details_us_bank_account',
			},
		},
	}),
	setup_attempt_payment_method_details_acss_debit: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_amazon_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_au_becs_debit: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_bacs_debit: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_bancontact: () => ({
		type: 'object',
		description: '',
		required: [
			'bank_code',
			'bank_name',
			'bic',
			'generated_sepa_debit',
			'generated_sepa_debit_mandate',
			'iban_last4',
			'preferred_language',
			'verified_name',
		],
		properties: {
			bank_code: {
				type: 'string',
				nullable: true,
				description: 'Bank code of bank associated with the bank account.',
				maxLength: 5000,
			},
			bank_name: {
				type: 'string',
				nullable: true,
				description: 'Name of the bank associated with the bank account.',
				maxLength: 5000,
			},
			bic: {
				type: 'string',
				nullable: true,
				description:
					'Bank Identifier Code of the bank associated with the bank account.',
				maxLength: 5000,
			},
			generated_sepa_debit: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_method object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.',
			},
			generated_sepa_debit_mandate: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded mandate object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The mandate for the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.',
			},
			iban_last4: {
				type: 'string',
				nullable: true,
				description: 'Last four characters of the IBAN.',
				maxLength: 5000,
			},
			preferred_language: {
				type: 'string',
				nullable: true,
				description:
					'Preferred language of the Bancontact authorization page that the customer is redirected to. Can be one of `en`, `de`, `fr`, or `nl`',
				enum: ['de', 'en', 'fr', 'nl'],
			},
			verified_name: {
				type: 'string',
				nullable: true,
				description:
					"Owner's verified full name. Values are verified or provided by Bancontact directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				maxLength: 5000,
			},
		},
	}),
	setup_attempt_payment_method_details_blik: () => ({
		type: 'object',
		description: '',
		properties: {
			buyer_id: {
				type: 'string',
				nullable: true,
				description:
					'A unique and immutable identifier assigned by BLIK to every buyer.',
				maxLength: 5000,
			},
		},
	}),
	setup_attempt_payment_method_details_boleto: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_card: () => ({
		type: 'object',
		description: '',
		required: [
			'brand',
			'checks',
			'country',
			'exp_month',
			'exp_year',
			'funding',
			'last4',
			'network',
			'three_d_secure',
			'wallet',
		],
		properties: {
			brand: {
				type: 'string',
				nullable: true,
				description:
					'Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.',
				maxLength: 5000,
			},
			checks: {
				nullable: true,
				description:
					'Check results by Card networks on Card address and CVC at the time of authorization',
				anyOf: [{ $ref: 'setup_attempt_payment_method_details_card_checks' }],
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
					'A high-level description of the type of cards issued in this range. (For internal use only and not typically available in standard API requests.)',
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
				maxLength: 5000,
			},
			iin: {
				type: 'string',
				nullable: true,
				description:
					'Issuer identification number of the card. (For internal use only and not typically available in standard API requests.)',
				maxLength: 5000,
			},
			issuer: {
				type: 'string',
				nullable: true,
				description:
					"The name of the card's issuing bank. (For internal use only and not typically available in standard API requests.)",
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
				description:
					'True if this payment was marked as MOTO and out of scope for SCA.',
			},
			network: {
				type: 'string',
				nullable: true,
				description:
					'Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.',
				maxLength: 5000,
			},
			three_d_secure: {
				nullable: true,
				description:
					'Populated if this authorization used 3D Secure authentication.',
				anyOf: [{ $ref: 'three_d_secure_details' }],
			},
			wallet: {
				nullable: true,
				description:
					'If this Card is part of a card wallet, this contains the details of the card wallet.',
				anyOf: [{ $ref: 'setup_attempt_payment_method_details_card_wallet' }],
			},
		},
	}),
	setup_attempt_payment_method_details_card_checks: () => ({
		type: 'object',
		description: '',
		required: ['address_line1_check', 'address_postal_code_check', 'cvc_check'],
		properties: {
			address_line1_check: {
				type: 'string',
				nullable: true,
				description:
					'If an address line1 was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.',
				maxLength: 5000,
			},
			address_postal_code_check: {
				type: 'string',
				nullable: true,
				description:
					'If an address postal code was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.',
				maxLength: 5000,
			},
			cvc_check: {
				type: 'string',
				nullable: true,
				description:
					'If a CVC was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.',
				maxLength: 5000,
			},
		},
	}),
	setup_attempt_payment_method_details_card_present: () => ({
		type: 'object',
		description: '',
		required: ['generated_card', 'offline'],
		properties: {
			generated_card: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_method object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the Card PaymentMethod which was generated by this SetupAttempt.',
			},
			offline: {
				nullable: true,
				description: 'Details about payments collected offline.',
				anyOf: [{ $ref: 'payment_method_details_card_present_offline' }],
			},
		},
	}),
	setup_attempt_payment_method_details_card_wallet: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			apple_pay: { $ref: 'payment_method_details_card_wallet_apple_pay' },
			google_pay: { $ref: 'payment_method_details_card_wallet_google_pay' },
			type: {
				type: 'string',
				description:
					'The type of the card wallet, one of `apple_pay`, `google_pay`, or `link`. An additional hash is included on the Wallet subhash with a name matching this value. It contains additional information specific to the card wallet type.',
				enum: ['apple_pay', 'google_pay', 'link'],
			},
		},
	}),
	setup_attempt_payment_method_details_cashapp: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_ideal: () => ({
		type: 'object',
		description: '',
		required: [
			'bank',
			'bic',
			'generated_sepa_debit',
			'generated_sepa_debit_mandate',
			'iban_last4',
			'verified_name',
		],
		properties: {
			bank: {
				type: 'string',
				nullable: true,
				description:
					"The customer's bank. Can be one of `abn_amro`, `adyen`, `asn_bank`, `bunq`, `buut`, `finom`, `handelsbanken`, `ing`, `knab`, `mollie`, `moneyou`, `n26`, `nn`, `rabobank`, `regiobank`, `revolut`, `sns_bank`, `triodos_bank`, `van_lanschot`, or `yoursafe`.",
				enum: [
					'abn_amro',
					'adyen',
					'asn_bank',
					'bunq',
					'buut',
					'finom',
					'handelsbanken',
					'ing',
					'knab',
					'mollie',
					'moneyou',
					'n26',
					'nn',
					'rabobank',
					'regiobank',
					'revolut',
					'sns_bank',
					'triodos_bank',
					'van_lanschot',
					'yoursafe',
				],
			},
			bic: {
				type: 'string',
				nullable: true,
				description: "The Bank Identifier Code of the customer's bank.",
				enum: [
					'ABNANL2A',
					'ADYBNL2A',
					'ASNBNL21',
					'BITSNL2A',
					'BUNQNL2A',
					'BUUTNL2A',
					'FNOMNL22',
					'FVLBNL22',
					'HANDNL2A',
					'INGBNL2A',
					'KNABNL2H',
					'MLLENL2A',
					'MOYONL21',
					'NNBANL2G',
					'NTSBDEB1',
					'RABONL2U',
					'RBRBNL21',
					'REVOIE23',
					'REVOLT21',
					'SNSBNL2A',
					'TRIONL2U',
				],
			},
			generated_sepa_debit: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_method object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.',
			},
			generated_sepa_debit_mandate: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded mandate object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The mandate for the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.',
			},
			iban_last4: {
				type: 'string',
				nullable: true,
				description: 'Last four characters of the IBAN.',
				maxLength: 5000,
			},
			verified_name: {
				type: 'string',
				nullable: true,
				description:
					"Owner's verified full name. Values are verified or provided by iDEAL directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				maxLength: 5000,
			},
		},
	}),
	setup_attempt_payment_method_details_kakao_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_klarna: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_kr_card: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_link: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_naver_pay: () => ({
		type: 'object',
		description: '',
		properties: {
			buyer_id: {
				type: 'string',
				description:
					'Uniquely identifies this particular Naver Pay account. You can use this attribute to check whether two Naver Pay accounts are the same.',
				maxLength: 5000,
			},
		},
	}),
	setup_attempt_payment_method_details_nz_bank_account: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_paypal: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_payto: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_pix: () => ({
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
	setup_attempt_payment_method_details_revolut_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_sepa_debit: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_sofort: () => ({
		type: 'object',
		description: '',
		required: [
			'bank_code',
			'bank_name',
			'bic',
			'generated_sepa_debit',
			'generated_sepa_debit_mandate',
			'iban_last4',
			'preferred_language',
			'verified_name',
		],
		properties: {
			bank_code: {
				type: 'string',
				nullable: true,
				description: 'Bank code of bank associated with the bank account.',
				maxLength: 5000,
			},
			bank_name: {
				type: 'string',
				nullable: true,
				description: 'Name of the bank associated with the bank account.',
				maxLength: 5000,
			},
			bic: {
				type: 'string',
				nullable: true,
				description:
					'Bank Identifier Code of the bank associated with the bank account.',
				maxLength: 5000,
			},
			generated_sepa_debit: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_method object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.',
			},
			generated_sepa_debit_mandate: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded mandate object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The mandate for the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.',
			},
			iban_last4: {
				type: 'string',
				nullable: true,
				description: 'Last four characters of the IBAN.',
				maxLength: 5000,
			},
			preferred_language: {
				type: 'string',
				nullable: true,
				description:
					'Preferred language of the Sofort authorization page that the customer is redirected to. Can be one of `en`, `de`, `fr`, or `nl`',
				enum: ['de', 'en', 'fr', 'nl'],
			},
			verified_name: {
				type: 'string',
				nullable: true,
				description:
					"Owner's verified full name. Values are verified or provided by Sofort directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				maxLength: 5000,
			},
		},
	}),
	setup_attempt_payment_method_details_twint: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_upi: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_attempt_payment_method_details_us_bank_account: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_intent: () => ({
		type: 'object',
		description:
			"A SetupIntent guides you through the process of setting up and saving a customer's payment credentials for future payments. For example, you can use a SetupIntent to set up and save your customer's card without immediately collecting a payment. Later, you can use [PaymentIntents](https://docs.stripe.com/api#payment_intents) to drive the payment flow. Create a SetupIntent when you're ready to collect your customer's payment credentials. Don't maintain long-lived, unconfirmed SetupIntents because they might not be valid. The SetupIntent transitions through multiple...",
		required: [
			'allowed_payment_method_types',
			'application',
			'automatic_payment_methods',
			'cancellation_reason',
			'client_secret',
			'created',
			'customer',
			'description',
			'excluded_payment_method_types',
			'id',
			'last_setup_error',
			'latest_attempt',
			'livemode',
			'mandate',
			'metadata',
			'next_action',
			'object',
			'on_behalf_of',
			'payment_method',
			'payment_method_configuration_details',
			'payment_method_options',
			'payment_method_types',
			'single_use_mandate',
			'status',
			'usage',
		],
		properties: {
			allowed_payment_method_types: {
				type: 'array',
				nullable: true,
				description:
					'The list of payment method types to allow for this SetupIntent. Stripe will only use methods in this list when determining the payment methods to offer.',
				items: {
					type: 'string',
					enum: [
						'acss_debit',
						'affirm',
						'afterpay_clearpay',
						'alipay',
						'alma',
						'amazon_pay',
						'au_becs_debit',
						'bacs_debit',
						'bancontact',
						'billie',
						'bizum',
						'blik',
						'boku_promptpay',
						'boleto',
						'capchase_pay',
						'card',
						'card_present',
						'cashapp',
						'check_scan',
						'click_to_pay',
						'crypto',
						'customer_balance',
						'demo_pay',
						'duitnow',
						'dummy_auth_push',
						'dummy_passthrough_card',
						'edenred',
						'eps',
						'fpx',
						'gcash',
						'getbalance',
						'gift_card',
						'giropay',
						'gopay',
						'grabpay',
						'id_bank_transfer',
						'ideal',
						'interac_present',
						'kakao_pay',
						'klarna',
						'knet',
						'konbini',
						'kr_card',
						'kr_market',
						'kriya',
						'link',
						'mb_way',
						'mobilepay',
						'momo',
						'mondu',
						'multibanco',
						'naver_pay',
						'netbanking',
						'ng_bank',
						'ng_bank_transfer',
						'ng_card',
						'ng_market',
						'ng_ussd',
						'ng_wallet',
						'nz_bank_account',
						'octopus',
						'oxxo',
						'p24',
						'paper_check',
						'pay_by_bank',
						'payco',
						'paynow',
						'paypal',
						'paypay',
						'payto',
						'pix',
						'promptpay',
						'qris',
						'rechnung',
						'revolut_pay',
						'samsung_pay',
						'satispay',
						'scalapay',
						'sepa_debit',
						'sequra',
						'shop_pay',
						'shopeepay',
						'sofort',
						'south_korea_market',
						'stripe_balance',
						'sunbit',
						'swish',
						'tamara',
						'test_pay',
						'touch_n_go',
						'truemoney',
						'twint',
						'upi',
						'us_bank_account',
						'us_cash_voucher',
						'vipps',
						'wechat_pay',
						'wero',
						'zip',
					],
				},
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
				nullable: true,
				description:
					'ID of the Connect application that created the SetupIntent.',
			},
			attach_to_self: {
				type: 'boolean',
				description:
					"If present, the SetupIntent's payment method will be attached to the in-context Stripe Account. It can only be used for this Stripe Account’s own money movement flows like InboundTransfer and OutboundTransfers. It cannot be set to true when setting up a PaymentMethod for a Customer, and defaults to false when attaching a PaymentMethod to a Customer.",
			},
			automatic_payment_methods: {
				nullable: true,
				description:
					'Settings for dynamic payment methods compatible with this Setup Intent',
				anyOf: [
					{ $ref: 'payment_flows_automatic_payment_methods_setup_intent' },
				],
			},
			cancellation_reason: {
				type: 'string',
				nullable: true,
				description:
					'Reason for cancellation of this SetupIntent, one of `abandoned`, `requested_by_customer`, or `duplicate`.',
				enum: ['abandoned', 'duplicate', 'requested_by_customer'],
			},
			client_secret: {
				type: 'string',
				nullable: true,
				description:
					'The client secret of this SetupIntent. Used for client-side retrieval using a publishable key. The client secret can be used to complete payment setup from your frontend. It should not be stored, logged, or exposed to anyone other than the customer. Make sure that you have TLS enabled on any page that includes the client secret.',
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
				description:
					"ID of the Customer this SetupIntent belongs to, if one exists. If present, the SetupIntent's payment method will be attached to the Customer on successful setup. Payment methods attached to other Customers cannot be used with this SetupIntent.",
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					"ID of the Account this SetupIntent belongs to, if one exists. If present, the SetupIntent's payment method will be attached to the Account on successful setup. Payment methods attached to other Accounts cannot be used with this SetupIntent.",
				maxLength: 5000,
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			excluded_payment_method_types: {
				type: 'array',
				nullable: true,
				description:
					'Payment method types that are excluded from this SetupIntent.',
				items: {
					type: 'string',
					enum: [
						'acss_debit',
						'affirm',
						'afterpay_clearpay',
						'alipay',
						'alma',
						'amazon_pay',
						'au_becs_debit',
						'bacs_debit',
						'bancontact',
						'billie',
						'bizum',
						'blik',
						'boleto',
						'card',
						'cashapp',
						'crypto',
						'customer_balance',
						'eps',
						'fpx',
						'giropay',
						'grabpay',
						'ideal',
						'kakao_pay',
						'klarna',
						'konbini',
						'kr_card',
						'mb_way',
						'mobilepay',
						'multibanco',
						'naver_pay',
						'nz_bank_account',
						'oxxo',
						'p24',
						'pay_by_bank',
						'payco',
						'paynow',
						'paypal',
						'paypay',
						'payto',
						'pix',
						'promptpay',
						'revolut_pay',
						'samsung_pay',
						'satispay',
						'scalapay',
						'sepa_debit',
						'sequra',
						'sofort',
						'sunbit',
						'swish',
						'twint',
						'upi',
						'us_bank_account',
						'wechat_pay',
						'zip',
					],
				},
			},
			flow_directions: {
				type: 'array',
				nullable: true,
				description:
					'Indicates the directions of money movement for which this payment method is intended to be used. Include `inbound` if you intend to use the payment method as the origin to pull funds from. Include `outbound` if you intend to use the payment method as the destination to send funds to. You can include both if you intend to use the payment method for both purposes.',
				items: { type: 'string', enum: ['inbound', 'outbound'] },
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			last_setup_error: {
				nullable: true,
				description:
					'The error encountered in the previous SetupIntent confirmation.',
				anyOf: [{ $ref: 'api_errors' }],
			},
			latest_attempt: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded setup_attempt object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The most recent SetupAttempt for this SetupIntent.',
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			managed_payments: {
				nullable: true,
				anyOf: [{ $ref: 'smor_resource_managed_payments' }],
			},
			mandate: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded mandate object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'ID of the multi use Mandate generated by the SetupIntent.',
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			next_action: {
				nullable: true,
				description:
					'If present, this property tells you what actions you need to take in order for your customer to continue payment setup.',
				anyOf: [{ $ref: 'setup_intent_next_action' }],
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['setup_intent'],
			},
			on_behalf_of: {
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
				description: 'The account (if any) for which the setup is intended.',
			},
			payment_method: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_method object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					"ID of the payment method used with this SetupIntent. If the payment method is `card_present` and isn't a digital wallet, then the [generated_card](https://docs.stripe.com/api/setup_attempts/object#setup_attempt_object-payment_method_details-card_present-generated_card) associated with the `latest_attempt` is attached to the Customer instead.",
			},
			payment_method_configuration_details: {
				nullable: true,
				description:
					'Information about the [payment method configuration](https://docs.stripe.com/api/payment_method_configurations) used for this Setup Intent.',
				anyOf: [
					{
						$ref: 'payment_method_config_biz_payment_method_configuration_details',
					},
				],
			},
			payment_method_options: {
				nullable: true,
				description:
					'Payment method-specific configuration for this SetupIntent.',
				anyOf: [{ $ref: 'setup_intent_payment_method_options' }],
			},
			payment_method_types: {
				type: 'array',
				description:
					'The list of payment method types (e.g. card) that this SetupIntent is allowed to set up. A list of valid payment method types can be found [here](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type).',
				items: { type: 'string', maxLength: 5000 },
			},
			single_use_mandate: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded mandate object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'ID of the single_use Mandate generated by the SetupIntent.',
			},
			status: {
				type: 'string',
				description:
					'[Status](https://docs.stripe.com/payments/intents#intent-statuses) of this SetupIntent, one of `requires_payment_method`, `requires_confirmation`, `requires_action`, `processing`, `canceled`, or `succeeded`.',
				enum: [
					'canceled',
					'processing',
					'requires_action',
					'requires_confirmation',
					'requires_payment_method',
					'succeeded',
				],
			},
			usage: {
				type: 'string',
				description:
					'Indicates how the payment method is intended to be used in the future. Use `on_session` if you intend to only reuse the payment method when the customer is in your checkout flow. Use `off_session` if your customer may or may not be in your checkout flow. If not provided, this value defaults to `off_session`.',
				maxLength: 5000,
			},
		},
	}),
	setup_intent_next_action: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			blik_authorize: { $ref: 'payment_intent_next_action_blik_authorize' },
			cashapp_handle_redirect_or_display_qr_code: {
				$ref: 'payment_intent_next_action_cashapp_handle_redirect_or_display_qr_code',
			},
			pix_display_qr_code: {
				$ref: 'setup_intent_next_action_pix_display_qr_code',
			},
			redirect_to_url: { $ref: 'setup_intent_next_action_redirect_to_url' },
			type: {
				type: 'string',
				description:
					'Type of the next action to perform. Refer to the other child attributes under `next_action` for available values. Examples include: `redirect_to_url`, `use_stripe_sdk`, `alipay_handle_redirect`, `oxxo_display_details`, or `verify_with_microdeposits`.',
				maxLength: 5000,
			},
			upi_handle_redirect_or_display_qr_code: {
				$ref: 'payment_intent_next_action_upi_handle_redirect_or_display_qr_code',
			},
			use_stripe_sdk: {
				type: 'object',
				description:
					'When confirming a SetupIntent with Stripe.js, Stripe.js depends on the contents of this dictionary to invoke authentication flows. The shape of the contents is subject to change and is only intended to be used by Stripe.js.',
				additionalProperties: true,
			},
			verify_with_microdeposits: {
				$ref: 'setup_intent_next_action_verify_with_microdeposits',
			},
		},
	}),
	setup_intent_next_action_pix_display_qr_code: () => ({
		type: 'object',
		description: '',
		required: [
			'data',
			'expires_at',
			'hosted_instructions_url',
			'image_url_png',
			'image_url_svg',
		],
		properties: {
			data: {
				type: 'string',
				description:
					'The raw data string used to generate QR code, it should be used together with QR code library.',
				maxLength: 5000,
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'The date (unix timestamp) when the PIX expires.',
			},
			hosted_instructions_url: {
				type: 'string',
				description:
					'The URL to the hosted pix instructions page, which allows customers to view the pix QR code.',
				maxLength: 5000,
			},
			image_url_png: {
				type: 'string',
				description: 'The image_url_png string used to render png QR code',
				maxLength: 5000,
			},
			image_url_svg: {
				type: 'string',
				description: 'The image_url_svg string used to render svg QR code',
				maxLength: 5000,
			},
		},
	}),
	setup_intent_next_action_redirect_to_url: () => ({
		type: 'object',
		description: '',
		required: ['return_url', 'url'],
		properties: {
			return_url: {
				type: 'string',
				nullable: true,
				description:
					'If the customer does not exit their browser while authenticating, they will be redirected to this specified URL after completion.',
				maxLength: 5000,
			},
			url: {
				type: 'string',
				nullable: true,
				description:
					'The URL you must redirect your customer to in order to authenticate.',
				maxLength: 5000,
			},
		},
	}),
	setup_intent_next_action_verify_with_microdeposits: () => ({
		type: 'object',
		description: '',
		required: ['arrival_date', 'hosted_verification_url', 'microdeposit_type'],
		properties: {
			arrival_date: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The timestamp when the microdeposits are expected to land. Null for instant microdeposits.',
			},
			hosted_verification_url: {
				type: 'string',
				description:
					'The URL for the hosted verification page, which allows customers to verify their bank account.',
				maxLength: 5000,
			},
			microdeposit_type: {
				type: 'string',
				nullable: true,
				description:
					'The type of the microdeposit sent to the customer. Used to distinguish between different verification methods.',
				enum: ['amounts', 'descriptor_code'],
			},
		},
	}),
	setup_intent_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			acss_debit: { $ref: 'setup_intent_payment_method_options_acss_debit' },
			amazon_pay: { $ref: 'setup_intent_payment_method_options_amazon_pay' },
			bacs_debit: { $ref: 'setup_intent_payment_method_options_bacs_debit' },
			bizum: { $ref: 'setup_intent_payment_method_options_bizum' },
			blik: { $ref: 'setup_intent_payment_method_options_blik' },
			card: { $ref: 'setup_intent_payment_method_options_card' },
			card_present: {
				$ref: 'setup_intent_payment_method_options_card_present',
			},
			klarna: { $ref: 'setup_intent_payment_method_options_klarna' },
			link: { $ref: 'setup_intent_payment_method_options_link' },
			paypal: { $ref: 'setup_intent_payment_method_options_paypal' },
			payto: { $ref: 'setup_intent_payment_method_options_payto' },
			pix: { $ref: 'setup_intent_payment_method_options_pix' },
			sepa_debit: { $ref: 'setup_intent_payment_method_options_sepa_debit' },
			upi: { $ref: 'setup_intent_payment_method_options_upi' },
			us_bank_account: {
				$ref: 'setup_intent_payment_method_options_us_bank_account',
			},
		},
	}),
	setup_intent_payment_method_options_acss_debit: () => ({
		type: 'object',
		description: '',
		required: ['currency'],
		properties: {
			currency: {
				type: 'string',
				nullable: true,
				description: 'Currency supported by the bank account',
				enum: ['cad', 'usd'],
			},
			mandate_options: {
				$ref: 'setup_intent_payment_method_options_mandate_options_acss_debit',
			},
			verification_method: {
				type: 'string',
				description:
					'Bank account verification method. The default value is `automatic`.',
				enum: ['automatic', 'instant', 'microdeposits'],
			},
		},
	}),
	setup_intent_payment_method_options_amazon_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_intent_payment_method_options_bacs_debit: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'setup_intent_payment_method_options_mandate_options_bacs_debit',
			},
		},
	}),
	setup_intent_payment_method_options_bizum: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_intent_payment_method_options_blik: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'setup_intent_payment_method_options_mandate_options_blik',
			},
		},
	}),
	setup_intent_payment_method_options_card: () => ({
		type: 'object',
		description: '',
		required: ['mandate_options', 'network', 'request_three_d_secure'],
		properties: {
			mandate_options: {
				nullable: true,
				description:
					'Configuration options for setting up an eMandate for cards issued in India.',
				anyOf: [
					{ $ref: 'setup_intent_payment_method_options_card_mandate_options' },
				],
			},
			network: {
				type: 'string',
				nullable: true,
				description:
					'Selected network to process this SetupIntent on. Depends on the available networks of the card attached to the setup intent. Can be only set confirm-time.',
				enum: [
					'amex',
					'cartes_bancaires',
					'diners',
					'discover',
					'eftpos_au',
					'girocard',
					'interac',
					'jcb',
					'link',
					'mastercard',
					'unionpay',
					'unknown',
					'visa',
				],
			},
			request_three_d_secure: {
				type: 'string',
				nullable: true,
				description:
					'We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. If not provided, this value defaults to `automatic`. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.',
				enum: ['any', 'automatic', 'challenge'],
			},
			setup_credential_usage: {
				type: 'string',
				description:
					'Set to indicate the future transaction type usage for the card being set up.',
				enum: ['installment', 'recurring', 'unscheduled'],
			},
		},
	}),
	setup_intent_payment_method_options_card_mandate_options: () => ({
		type: 'object',
		description: '',
		required: [
			'amount',
			'amount_type',
			'currency',
			'description',
			'end_date',
			'interval',
			'interval_count',
			'reference',
			'start_date',
			'supported_types',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'Amount to be charged for future payments, specified in the presentment currency.',
			},
			amount_type: {
				type: 'string',
				description:
					'One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.',
				enum: ['fixed', 'maximum'],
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
					'A description of the mandate or subscription that is meant to be displayed to the customer.',
				maxLength: 200,
			},
			end_date: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'End date of the mandate or subscription. If not provided, the mandate will be active until canceled. If provided, end date should be after start date.',
			},
			interval: {
				type: 'string',
				description:
					'Specifies payment frequency. One of `day`, `week`, `month`, `year`, or `sporadic`.',
				enum: ['day', 'month', 'sporadic', 'week', 'year'],
			},
			interval_count: {
				type: 'integer',
				nullable: true,
				description:
					'The number of intervals between payments. For example, `interval=month` and `interval_count=3` indicates one payment every three months. Maximum of one year interval allowed (1 year, 12 months, or 52 weeks). This parameter is optional when `interval=sporadic`.',
			},
			reference: {
				type: 'string',
				description: 'Unique identifier for the mandate or subscription.',
				maxLength: 80,
			},
			start_date: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Start date of the mandate or subscription. Start date should not be lesser than yesterday.',
			},
			supported_types: {
				type: 'array',
				nullable: true,
				description:
					'Specifies the type of mandates supported. Possible values are `india`.',
				items: { type: 'string', enum: ['india'] },
			},
		},
	}),
	setup_intent_payment_method_options_card_present: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	setup_intent_payment_method_options_klarna: () => ({
		type: 'object',
		description: '',
		required: ['currency', 'preferred_locale'],
		properties: {
			currency: {
				type: 'string',
				format: 'currency',
				nullable: true,
				description:
					'The currency of the setup intent. Three letter ISO currency code.',
			},
			preferred_locale: {
				type: 'string',
				nullable: true,
				description:
					'Preferred locale of the Klarna checkout page that the customer is redirected to.',
				maxLength: 5000,
			},
		},
	}),
	setup_intent_payment_method_options_link: () => ({
		type: 'object',
		description: '',
		required: ['persistent_token'],
		properties: {
			persistent_token: {
				type: 'string',
				nullable: true,
				description:
					'[Deprecated] This is a legacy parameter that no longer has any function.',
				maxLength: 5000,
			},
		},
	}),
	setup_intent_payment_method_options_mandate_options_acss_debit: () => ({
		type: 'object',
		description: '',
		required: ['interval_description', 'payment_schedule', 'transaction_type'],
		properties: {
			custom_mandate_url: {
				type: 'string',
				description: 'A URL for custom mandate text',
				maxLength: 5000,
			},
			default_for: {
				type: 'array',
				description:
					'List of Stripe products where this mandate can be selected automatically.',
				items: { type: 'string', enum: ['invoice', 'subscription'] },
			},
			interval_description: {
				type: 'string',
				nullable: true,
				description:
					"Description of the interval. Only required if the 'payment_schedule' parameter is 'interval' or 'combined'.",
				maxLength: 5000,
			},
			payment_schedule: {
				type: 'string',
				nullable: true,
				description: 'Payment schedule for the mandate.',
				enum: ['combined', 'interval', 'sporadic'],
			},
			transaction_type: {
				type: 'string',
				nullable: true,
				description: 'Transaction type of the mandate.',
				enum: ['business', 'personal'],
			},
		},
	}),
	setup_intent_payment_method_options_mandate_options_bacs_debit: () => ({
		type: 'object',
		description: '',
		properties: {
			reference_prefix: {
				type: 'string',
				description:
					"Prefix used to generate the Mandate reference. Must be at most 12 characters long. Must consist of only uppercase letters, numbers, spaces, or the following special characters: '/', '_', '-', '&', '.'. Cannot begin with 'DDIC' or 'STRIPE'.",
				maxLength: 5000,
			},
		},
	}),
	setup_intent_payment_method_options_mandate_options_blik: () => ({
		type: 'object',
		description: '',
		required: ['expires_at', 'type'],
		properties: {
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'Date at which the mandate expires.',
			},
			type: {
				type: 'string',
				nullable: true,
				description: 'Type of the mandate.',
				enum: ['off_session'],
			},
		},
	}),
	setup_intent_payment_method_options_mandate_options_payto: () => ({
		type: 'object',
		description: '',
		required: [
			'amount',
			'amount_type',
			'end_date',
			'payment_schedule',
			'payments_per_period',
			'purpose',
			'start_date',
		],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description:
					'Amount that will be collected. It is required when `amount_type` is `fixed`.',
			},
			amount_type: {
				type: 'string',
				nullable: true,
				description:
					'The type of amount that will be collected. The amount charged must be exact or up to the value of `amount` param for `fixed` or `maximum` type respectively. Defaults to `maximum`.',
				enum: ['fixed', 'maximum'],
			},
			end_date: {
				type: 'string',
				nullable: true,
				description:
					'Date, in YYYY-MM-DD format, after which payments will not be collected. Defaults to no end date.',
				maxLength: 5000,
			},
			payment_schedule: {
				type: 'string',
				nullable: true,
				description:
					'The periodicity at which payments will be collected. Defaults to `adhoc`.',
				enum: [
					'adhoc',
					'annual',
					'daily',
					'fortnightly',
					'monthly',
					'quarterly',
					'semi_annual',
					'weekly',
				],
			},
			payments_per_period: {
				type: 'integer',
				nullable: true,
				description:
					'The number of payments that will be made during a payment period. Defaults to 1 except for when `payment_schedule` is `adhoc`. In that case, it defaults to no limit.',
			},
			purpose: {
				type: 'string',
				nullable: true,
				description:
					'The purpose for which payments are made. Has a default value based on your merchant category code.',
				enum: [
					'dependant_support',
					'government',
					'loan',
					'mortgage',
					'other',
					'pension',
					'personal',
					'retail',
					'salary',
					'tax',
					'utility',
				],
			},
			start_date: {
				type: 'string',
				nullable: true,
				description:
					'Date, in YYYY-MM-DD format, from which payments will be collected. Defaults to confirmation time.',
				maxLength: 5000,
			},
		},
	}),
	setup_intent_payment_method_options_mandate_options_sepa_debit: () => ({
		type: 'object',
		description: '',
		properties: {
			reference_prefix: {
				type: 'string',
				description:
					"Prefix used to generate the Mandate reference. Must be at most 12 characters long. Must consist of only uppercase letters, numbers, spaces, or the following special characters: '/', '_', '-', '&', '.'. Cannot begin with 'STRIPE'.",
				maxLength: 5000,
			},
		},
	}),
	setup_intent_payment_method_options_paypal: () => ({
		type: 'object',
		description: '',
		required: ['billing_agreement_id'],
		properties: {
			billing_agreement_id: {
				type: 'string',
				nullable: true,
				description:
					'The PayPal Billing Agreement ID (BAID). This is an ID generated by PayPal which represents the mandate between the merchant and the customer.',
				maxLength: 5000,
			},
		},
	}),
	setup_intent_payment_method_options_payto: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'setup_intent_payment_method_options_mandate_options_payto',
			},
		},
	}),
	setup_intent_payment_method_options_pix: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: { $ref: 'payment_method_options_mandate_options_pix' },
		},
	}),
	setup_intent_payment_method_options_sepa_debit: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'setup_intent_payment_method_options_mandate_options_sepa_debit',
			},
		},
	}),
	setup_intent_payment_method_options_upi: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: { $ref: 'payment_method_options_mandate_options_upi' },
		},
	}),
	setup_intent_payment_method_options_us_bank_account: () => ({
		type: 'object',
		description: '',
		properties: {
			financial_connections: { $ref: 'linked_account_options_common' },
			mandate_options: {
				$ref: 'payment_method_options_us_bank_account_mandate_options',
			},
			verification_method: {
				type: 'string',
				description:
					'Bank account verification method. The default value is `automatic`.',
				enum: ['automatic', 'instant', 'microdeposits'],
			},
		},
	}),
	shipping: () => ({
		type: 'object',
		description: '',
		properties: {
			address: { $ref: 'address' },
			carrier: {
				type: 'string',
				nullable: true,
				description:
					'The delivery service that shipped a physical product, such as Fedex, UPS, USPS, etc.',
				maxLength: 5000,
			},
			name: { type: 'string', description: 'Recipient name.', maxLength: 5000 },
			phone: {
				type: 'string',
				nullable: true,
				description: 'Recipient phone (including extension).',
				maxLength: 5000,
			},
			tracking_number: {
				type: 'string',
				nullable: true,
				description:
					'The tracking number for a physical product, obtained from the delivery service. If multiple tracking numbers were generated for this purchase, please separate them with commas.',
				maxLength: 5000,
			},
		},
	}),
	shipping_rate: () => ({
		type: 'object',
		description:
			'Shipping rates describe the price of shipping presented to your customers and applied to a purchase. For more information, see [Charge for shipping](https://docs.stripe.com/payments/during-payment/charge-shipping).',
		required: [
			'active',
			'created',
			'delivery_estimate',
			'display_name',
			'id',
			'livemode',
			'metadata',
			'object',
			'tax_behavior',
			'tax_code',
			'type',
		],
		properties: {
			active: {
				type: 'boolean',
				description:
					'Whether the shipping rate can be used for new purchases. Defaults to `true`.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			delivery_estimate: {
				nullable: true,
				description:
					'The estimated range for how long shipping will take, meant to be displayable to the customer. This will appear on CheckoutSessions.',
				anyOf: [{ $ref: 'shipping_rate_delivery_estimate' }],
			},
			display_name: {
				type: 'string',
				nullable: true,
				description:
					'The name of the shipping rate, meant to be displayable to the customer. This will appear on CheckoutSessions.',
				maxLength: 5000,
			},
			fixed_amount: { $ref: 'shipping_rate_fixed_amount' },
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
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['shipping_rate'],
			},
			tax_behavior: {
				type: 'string',
				nullable: true,
				description:
					'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.',
				enum: ['exclusive', 'inclusive', 'unspecified'],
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
					'A [tax code](https://docs.stripe.com/tax/tax-categories) ID. The Shipping tax code is `txcd_92010001`.',
			},
			type: {
				type: 'string',
				description: 'The type of calculation to use on the shipping rate.',
				enum: ['fixed_amount'],
			},
		},
	}),
	shipping_rate_currency_option: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'tax_behavior'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'A non-negative integer in cents representing how much to charge.',
			},
			tax_behavior: {
				type: 'string',
				description:
					'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.',
				enum: ['exclusive', 'inclusive', 'unspecified'],
			},
		},
	}),
	shipping_rate_delivery_estimate: () => ({
		type: 'object',
		description: '',
		required: ['maximum', 'minimum'],
		properties: {
			maximum: {
				nullable: true,
				description:
					'The upper bound of the estimated range. If empty, represents no upper bound i.e., infinite.',
				anyOf: [{ $ref: 'shipping_rate_delivery_estimate_bound' }],
			},
			minimum: {
				nullable: true,
				description:
					'The lower bound of the estimated range. If empty, represents no lower bound.',
				anyOf: [{ $ref: 'shipping_rate_delivery_estimate_bound' }],
			},
		},
	}),
	shipping_rate_delivery_estimate_bound: () => ({
		type: 'object',
		description: '',
		required: ['unit', 'value'],
		properties: {
			unit: {
				type: 'string',
				description: 'A unit of time.',
				enum: ['business_day', 'day', 'hour', 'month', 'week'],
			},
			value: { type: 'integer', description: 'Must be greater than 0.' },
		},
	}),
	shipping_rate_fixed_amount: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'currency'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'A non-negative integer in cents representing how much to charge.',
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
					'Shipping rates defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).',
				additionalProperties: { $ref: 'shipping_rate_currency_option' },
			},
		},
	}),
	sigma_scheduled_query_run_error: () => ({
		type: 'object',
		description: '',
		required: ['message'],
		properties: {
			message: {
				type: 'string',
				description: 'Information about the run failure.',
				maxLength: 5000,
			},
		},
	}),
	smor_resource_managed_payments: () => ({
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
	source: () => ({
		type: 'object',
		description:
			"`Source` objects allow you to accept a variety of payment methods. They represent a customer's payment instrument, and can be used with the Stripe API just like a `Card` object: once chargeable, they can be charged, or can be attached to customers. This API is deprecated. Use the [PaymentMethods API](https://docs.stripe.com/api/payment_methods) instead. Related guides: [Sources API](https://docs.stripe.com/sources) and [Sources & Customers](https://docs.stripe.com/sources/customers).",
		required: [
			'allow_redisplay',
			'amount',
			'client_secret',
			'created',
			'currency',
			'flow',
			'id',
			'livemode',
			'metadata',
			'object',
			'owner',
			'statement_descriptor',
			'status',
			'type',
			'usage',
		],
		properties: {
			ach_credit_transfer: { $ref: 'source_type_ach_credit_transfer' },
			ach_debit: { $ref: 'source_type_ach_debit' },
			acss_debit: { $ref: 'source_type_acss_debit' },
			alipay: { $ref: 'source_type_alipay' },
			allow_redisplay: {
				type: 'string',
				nullable: true,
				description:
					'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to “unspecified”.',
				enum: ['always', 'limited', 'unspecified'],
			},
			amount: {
				type: 'integer',
				nullable: true,
				description:
					'A positive integer in the smallest currency unit (that is, 100 cents for $1.00, or 1 for ¥1, Japanese Yen being a zero-decimal currency) representing the total amount associated with the source. This is the amount for which the source will be chargeable once ready. Required for `single_use` sources.',
			},
			au_becs_debit: { $ref: 'source_type_au_becs_debit' },
			bancontact: { $ref: 'source_type_bancontact' },
			card: { $ref: 'source_type_card' },
			card_present: { $ref: 'source_type_card_present' },
			client_secret: {
				type: 'string',
				description:
					'The client secret of the source. Used for client-side retrieval using a publishable key.',
				maxLength: 5000,
			},
			code_verification: { $ref: 'source_code_verification_flow' },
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
					'Three-letter [ISO code for the currency](https://stripe.com/docs/currencies) associated with the source. This is the currency for which the source will be chargeable once ready. Required for `single_use` sources.',
			},
			customer: {
				type: 'string',
				description:
					'The ID of the customer to which this source is attached. This will not be present when the source has not been attached to a customer.',
				maxLength: 5000,
			},
			eps: { $ref: 'source_type_eps' },
			flow: {
				type: 'string',
				description:
					'The authentication `flow` of the source. `flow` is one of `redirect`, `receiver`, `code_verification`, `none`.',
				maxLength: 5000,
			},
			giropay: { $ref: 'source_type_giropay' },
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			ideal: { $ref: 'source_type_ideal' },
			klarna: { $ref: 'source_type_klarna' },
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
			multibanco: { $ref: 'source_type_multibanco' },
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['source'],
			},
			owner: {
				nullable: true,
				description:
					'Information about the owner of the payment instrument that may be used or required by particular source types.',
				anyOf: [{ $ref: 'source_owner' }],
			},
			p24: { $ref: 'source_type_p24' },
			receiver: { $ref: 'source_receiver_flow' },
			redirect: { $ref: 'source_redirect_flow' },
			sepa_credit_transfer: { $ref: 'source_type_sepa_credit_transfer' },
			sepa_debit: { $ref: 'source_type_sepa_debit' },
			sofort: { $ref: 'source_type_sofort' },
			source_order: { $ref: 'source_order' },
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					"Extra information about a source. This will appear on your customer's statement every time you charge the source.",
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'The status of the source, one of `canceled`, `chargeable`, `consumed`, `failed`, or `pending`. Only `chargeable` sources can be used to create a charge.',
				maxLength: 5000,
			},
			three_d_secure: { $ref: 'source_type_three_d_secure' },
			type: {
				type: 'string',
				description:
					'The `type` of the source. The `type` is a payment method, one of `ach_credit_transfer`, `ach_debit`, `alipay`, `bancontact`, `card`, `card_present`, `eps`, `giropay`, `ideal`, `multibanco`, `klarna`, `p24`, `sepa_debit`, `sofort`, `three_d_secure`, or `wechat`. An additional hash is included on the source with a name matching this value. It contains additional information specific to the [payment method](https://docs.stripe.com/sources) used.',
				enum: [
					'ach_credit_transfer',
					'ach_debit',
					'acss_debit',
					'alipay',
					'au_becs_debit',
					'bancontact',
					'card',
					'card_present',
					'eps',
					'giropay',
					'ideal',
					'klarna',
					'multibanco',
					'p24',
					'sepa_credit_transfer',
					'sepa_debit',
					'sofort',
					'three_d_secure',
					'wechat',
				],
			},
			usage: {
				type: 'string',
				nullable: true,
				description:
					'Either `reusable` or `single_use`. Whether this source should be reusable or not. Some source types may or may not be reusable by construction, while others may leave the option at creation. If an incompatible value is passed, an error will be returned.',
				maxLength: 5000,
			},
			wechat: { $ref: 'source_type_wechat' },
		},
	}),
	source_code_verification_flow: () => ({
		type: 'object',
		description: '',
		required: ['attempts_remaining', 'status'],
		properties: {
			attempts_remaining: {
				type: 'integer',
				description:
					'The number of attempts remaining to authenticate the source object with a verification code.',
			},
			status: {
				type: 'string',
				description:
					'The status of the code verification, either `pending` (awaiting verification, `attempts_remaining` should be greater than 0), `succeeded` (successful verification) or `failed` (failed verification, cannot be verified anymore as `attempts_remaining` should be 0).',
				maxLength: 5000,
			},
		},
	}),
	source_order: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'currency', 'items'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'A positive integer in the smallest currency unit (that is, 100 cents for $1.00, or 1 for ¥1, Japanese Yen being a zero-decimal currency) representing the total amount for the order.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			email: {
				type: 'string',
				description: 'The email address of the customer placing the order.',
				maxLength: 5000,
			},
			items: {
				type: 'array',
				nullable: true,
				description: 'List of items constituting the order.',
				items: { $ref: 'source_order_item' },
			},
			shipping: { $ref: 'shipping' },
		},
	}),
	source_order_item: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'currency', 'description', 'parent', 'type'],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description: 'The amount (price) for this order item.',
			},
			currency: {
				type: 'string',
				nullable: true,
				description:
					'This currency of this order item. Required when `amount` is present.',
				maxLength: 5000,
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'Human-readable description for this order item.',
				maxLength: 5000,
			},
			parent: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the associated object for this line item. Expandable if not null (e.g., expandable to a SKU).',
				maxLength: 5000,
			},
			quantity: {
				type: 'integer',
				description:
					'The quantity of this order item. When type is `sku`, this is the number of instances of the SKU to be ordered.',
			},
			type: {
				type: 'string',
				nullable: true,
				description:
					'The type of this order item. Must be `sku`, `tax`, or `shipping`.',
				maxLength: 5000,
			},
		},
	}),
	source_owner: () => ({
		type: 'object',
		description: '',
		required: [
			'address',
			'email',
			'name',
			'phone',
			'verified_address',
			'verified_email',
			'verified_name',
			'verified_phone',
		],
		properties: {
			address: {
				nullable: true,
				description: "Owner's address.",
				anyOf: [{ $ref: 'address' }],
			},
			email: {
				type: 'string',
				nullable: true,
				description: "Owner's email address.",
				maxLength: 5000,
			},
			name: {
				type: 'string',
				nullable: true,
				description: "Owner's full name.",
				maxLength: 5000,
			},
			phone: {
				type: 'string',
				nullable: true,
				description: "Owner's phone number (including extension).",
				maxLength: 5000,
			},
			verified_address: {
				nullable: true,
				description:
					"Verified owner's address. Verified values are verified or provided by the payment method directly (and if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				anyOf: [{ $ref: 'address' }],
			},
			verified_email: {
				type: 'string',
				nullable: true,
				description:
					"Verified owner's email address. Verified values are verified or provided by the payment method directly (and if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				maxLength: 5000,
			},
			verified_name: {
				type: 'string',
				nullable: true,
				description:
					"Verified owner's full name. Verified values are verified or provided by the payment method directly (and if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				maxLength: 5000,
			},
			verified_phone: {
				type: 'string',
				nullable: true,
				description:
					"Verified owner's phone number (including extension). Verified values are verified or provided by the payment method directly (and if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				maxLength: 5000,
			},
		},
	}),
	source_receiver_flow: () => ({
		type: 'object',
		description: '',
		required: [
			'address',
			'amount_charged',
			'amount_received',
			'amount_returned',
			'refund_attributes_method',
			'refund_attributes_status',
		],
		properties: {
			address: {
				type: 'string',
				nullable: true,
				description:
					'The address of the receiver source. This is the value that should be communicated to the customer to send their funds to.',
				maxLength: 5000,
			},
			amount_charged: {
				type: 'integer',
				description:
					"The total amount that was moved to your balance. This is almost always equal to the amount charged. In rare cases when customers deposit excess funds and we are unable to refund those, those funds get moved to your balance and show up in amount_charged as well. The amount charged is expressed in the source's currency.",
			},
			amount_received: {
				type: 'integer',
				description:
					"The total amount received by the receiver source. `amount_received = amount_returned + amount_charged` should be true for consumed sources unless customers deposit excess funds. The amount received is expressed in the source's currency.",
			},
			amount_returned: {
				type: 'integer',
				description:
					"The total amount that was returned to the customer. The amount returned is expressed in the source's currency.",
			},
			refund_attributes_method: {
				type: 'string',
				description:
					'Type of refund attribute method, one of `email`, `manual`, or `none`.',
				maxLength: 5000,
			},
			refund_attributes_status: {
				type: 'string',
				description:
					'Type of refund attribute status, one of `missing`, `requested`, or `available`.',
				maxLength: 5000,
			},
		},
	}),
	source_redirect_flow: () => ({
		type: 'object',
		description: '',
		required: ['failure_reason', 'return_url', 'status', 'url'],
		properties: {
			failure_reason: {
				type: 'string',
				nullable: true,
				description:
					'The failure reason for the redirect, either `user_abort` (the customer aborted or dropped out of the redirect flow), `declined` (the authentication failed or the transaction was declined), or `processing_error` (the redirect failed due to a technical error). Present only if the redirect status is `failed`.',
				maxLength: 5000,
			},
			return_url: {
				type: 'string',
				description:
					'The URL you provide to redirect the customer to after they authenticated their payment.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'The status of the redirect, either `pending` (ready to be used by your customer to authenticate the transaction), `succeeded` (successful authentication, cannot be reused) or `not_required` (redirect should not be used) or `failed` (failed authentication, cannot be reused).',
				maxLength: 5000,
			},
			url: {
				type: 'string',
				description:
					'The URL provided to you to redirect a customer to as part of a `redirect` authentication flow.',
				maxLength: 2048,
			},
		},
	}),
	source_transaction: () => ({
		type: 'object',
		description:
			'Some payment methods have no required amount that a customer must send. Customers can be instructed to send any amount, and it can be made up of multiple transactions. As such, sources can have multiple associated transactions.',
		required: [
			'amount',
			'created',
			'currency',
			'id',
			'livemode',
			'object',
			'source',
			'status',
			'type',
		],
		properties: {
			ach_credit_transfer: {
				$ref: 'source_transaction_ach_credit_transfer_data',
			},
			amount: {
				type: 'integer',
				description:
					'A positive integer in the smallest currency unit (that is, 100 cents for $1.00, or 1 for ¥1, Japanese Yen being a zero-decimal currency) representing the amount your customer has pushed to the receiver.',
			},
			chf_credit_transfer: {
				$ref: 'source_transaction_chf_credit_transfer_data',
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
			gbp_credit_transfer: {
				$ref: 'source_transaction_gbp_credit_transfer_data',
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
				enum: ['source_transaction'],
			},
			paper_check: { $ref: 'source_transaction_paper_check_data' },
			sepa_credit_transfer: {
				$ref: 'source_transaction_sepa_credit_transfer_data',
			},
			source: {
				type: 'string',
				description: 'The ID of the source this transaction is attached to.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'The status of the transaction, one of `succeeded`, `pending`, or `failed`.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description: 'The type of source this transaction is attached to.',
				enum: [
					'ach_credit_transfer',
					'ach_debit',
					'alipay',
					'bancontact',
					'card',
					'card_present',
					'eps',
					'giropay',
					'ideal',
					'klarna',
					'multibanco',
					'p24',
					'sepa_debit',
					'sofort',
					'three_d_secure',
					'wechat',
				],
			},
		},
	}),
	source_transaction_ach_credit_transfer_data: () => ({
		type: 'object',
		description: '',
		properties: {
			customer_data: {
				type: 'string',
				description: 'Customer data associated with the transfer.',
				maxLength: 5000,
			},
			fingerprint: {
				type: 'string',
				description: 'Bank account fingerprint associated with the transfer.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				description:
					'Last 4 digits of the account number associated with the transfer.',
				maxLength: 5000,
			},
			routing_number: {
				type: 'string',
				description: 'Routing number associated with the transfer.',
				maxLength: 5000,
			},
		},
	}),
	source_transaction_chf_credit_transfer_data: () => ({
		type: 'object',
		description: '',
		properties: {
			reference: {
				type: 'string',
				description: 'Reference associated with the transfer.',
				maxLength: 5000,
			},
			sender_address_country: {
				type: 'string',
				description: "Sender's country address.",
				maxLength: 5000,
			},
			sender_address_line1: {
				type: 'string',
				description: "Sender's line 1 address.",
				maxLength: 5000,
			},
			sender_iban: {
				type: 'string',
				description: "Sender's bank account IBAN.",
				maxLength: 5000,
			},
			sender_name: {
				type: 'string',
				description: "Sender's name.",
				maxLength: 5000,
			},
		},
	}),
	source_transaction_gbp_credit_transfer_data: () => ({
		type: 'object',
		description: '',
		properties: {
			fingerprint: {
				type: 'string',
				description:
					'Bank account fingerprint associated with the Stripe owned bank account receiving the transfer.',
				maxLength: 5000,
			},
			funding_method: {
				type: 'string',
				description:
					'The credit transfer rails the sender used to push this transfer. The possible rails are: Faster Payments, BACS, CHAPS, and wire transfers. Currently only Faster Payments is supported.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				description:
					'Last 4 digits of sender account number associated with the transfer.',
				maxLength: 5000,
			},
			reference: {
				type: 'string',
				description: 'Sender entered arbitrary information about the transfer.',
				maxLength: 5000,
			},
			sender_account_number: {
				type: 'string',
				description: 'Sender account number associated with the transfer.',
				maxLength: 5000,
			},
			sender_name: {
				type: 'string',
				description: 'Sender name associated with the transfer.',
				maxLength: 5000,
			},
			sender_sort_code: {
				type: 'string',
				description: 'Sender sort code associated with the transfer.',
				maxLength: 5000,
			},
		},
	}),
	source_transaction_paper_check_data: () => ({
		type: 'object',
		description: '',
		properties: {
			available_at: {
				type: 'string',
				description:
					'Time at which the deposited funds will be available for use. Measured in seconds since the Unix epoch.',
				maxLength: 5000,
			},
			invoices: {
				type: 'string',
				description:
					'Comma-separated list of invoice IDs associated with the paper check.',
				maxLength: 5000,
			},
		},
	}),
	source_transaction_sepa_credit_transfer_data: () => ({
		type: 'object',
		description: '',
		properties: {
			reference: {
				type: 'string',
				description: 'Reference associated with the transfer.',
				maxLength: 5000,
			},
			sender_iban: {
				type: 'string',
				description: "Sender's bank account IBAN.",
				maxLength: 5000,
			},
			sender_name: {
				type: 'string',
				description: "Sender's name.",
				maxLength: 5000,
			},
		},
	}),
	source_type_ach_credit_transfer: () => ({
		type: 'object',
		properties: {
			account_number: { type: 'string', nullable: true },
			bank_name: { type: 'string', nullable: true },
			fingerprint: { type: 'string', nullable: true },
			refund_account_holder_name: { type: 'string', nullable: true },
			refund_account_holder_type: { type: 'string', nullable: true },
			refund_routing_number: { type: 'string', nullable: true },
			routing_number: { type: 'string', nullable: true },
			swift_code: { type: 'string', nullable: true },
		},
	}),
	source_type_ach_debit: () => ({
		type: 'object',
		properties: {
			bank_name: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			fingerprint: { type: 'string', nullable: true },
			last4: { type: 'string', nullable: true },
			routing_number: { type: 'string', nullable: true },
			type: { type: 'string', nullable: true },
		},
	}),
	source_type_acss_debit: () => ({
		type: 'object',
		properties: {
			bank_address_city: { type: 'string', nullable: true },
			bank_address_line_1: { type: 'string', nullable: true },
			bank_address_line_2: { type: 'string', nullable: true },
			bank_address_postal_code: { type: 'string', nullable: true },
			bank_name: { type: 'string', nullable: true },
			category: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			fingerprint: { type: 'string', nullable: true },
			last4: { type: 'string', nullable: true },
			routing_number: { type: 'string', nullable: true },
		},
	}),
	source_type_alipay: () => ({
		type: 'object',
		properties: {
			data_string: { type: 'string', nullable: true },
			native_url: { type: 'string', nullable: true },
			statement_descriptor: { type: 'string', nullable: true },
		},
	}),
	source_type_au_becs_debit: () => ({
		type: 'object',
		properties: {
			bsb_number: { type: 'string', nullable: true },
			fingerprint: { type: 'string', nullable: true },
			last4: { type: 'string', nullable: true },
		},
	}),
	source_type_bancontact: () => ({
		type: 'object',
		properties: {
			bank_code: { type: 'string', nullable: true },
			bank_name: { type: 'string', nullable: true },
			bic: { type: 'string', nullable: true },
			iban_last4: { type: 'string', nullable: true },
			preferred_language: { type: 'string', nullable: true },
			statement_descriptor: { type: 'string', nullable: true },
		},
	}),
	source_type_card: () => ({
		type: 'object',
		properties: {
			address_line1_check: { type: 'string', nullable: true },
			address_zip_check: { type: 'string', nullable: true },
			brand: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			cvc_check: { type: 'string', nullable: true },
			description: { type: 'string' },
			dynamic_last4: { type: 'string', nullable: true },
			exp_month: { type: 'integer', nullable: true },
			exp_year: { type: 'integer', nullable: true },
			fingerprint: { type: 'string' },
			funding: { type: 'string', nullable: true },
			iin: { type: 'string' },
			issuer: { type: 'string' },
			last4: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			three_d_secure: { type: 'string' },
			tokenization_method: { type: 'string', nullable: true },
		},
	}),
	source_type_card_present: () => ({
		type: 'object',
		properties: {
			application_cryptogram: { type: 'string' },
			application_preferred_name: { type: 'string' },
			authorization_code: { type: 'string', nullable: true },
			authorization_response_code: { type: 'string' },
			brand: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			cvm_type: { type: 'string' },
			data_type: { type: 'string', nullable: true },
			dedicated_file_name: { type: 'string' },
			description: { type: 'string' },
			emv_auth_data: { type: 'string' },
			evidence_customer_signature: { type: 'string', nullable: true },
			evidence_transaction_certificate: { type: 'string', nullable: true },
			exp_month: { type: 'integer', nullable: true },
			exp_year: { type: 'integer', nullable: true },
			fingerprint: { type: 'string' },
			funding: { type: 'string', nullable: true },
			iin: { type: 'string' },
			issuer: { type: 'string' },
			last4: { type: 'string', nullable: true },
			pos_device_id: { type: 'string', nullable: true },
			pos_entry_mode: { type: 'string' },
			read_method: { type: 'string', nullable: true },
			reader: { type: 'string', nullable: true },
			terminal_verification_results: { type: 'string' },
			transaction_status_information: { type: 'string' },
		},
	}),
	source_type_eps: () => ({
		type: 'object',
		properties: {
			reference: { type: 'string', nullable: true },
			statement_descriptor: { type: 'string', nullable: true },
		},
	}),
	source_type_giropay: () => ({
		type: 'object',
		properties: {
			bank_code: { type: 'string', nullable: true },
			bank_name: { type: 'string', nullable: true },
			bic: { type: 'string', nullable: true },
			statement_descriptor: { type: 'string', nullable: true },
		},
	}),
	source_type_ideal: () => ({
		type: 'object',
		properties: {
			bank: { type: 'string', nullable: true },
			bic: { type: 'string', nullable: true },
			iban_last4: { type: 'string', nullable: true },
			statement_descriptor: { type: 'string', nullable: true },
		},
	}),
	source_type_klarna: () => ({
		type: 'object',
		properties: {
			background_image_url: { type: 'string' },
			client_token: { type: 'string', nullable: true },
			first_name: { type: 'string' },
			last_name: { type: 'string' },
			locale: { type: 'string' },
			logo_url: { type: 'string' },
			page_title: { type: 'string' },
			pay_later_asset_urls_descriptive: { type: 'string' },
			pay_later_asset_urls_standard: { type: 'string' },
			pay_later_name: { type: 'string' },
			pay_later_redirect_url: { type: 'string' },
			pay_now_asset_urls_descriptive: { type: 'string' },
			pay_now_asset_urls_standard: { type: 'string' },
			pay_now_name: { type: 'string' },
			pay_now_redirect_url: { type: 'string' },
			pay_over_time_asset_urls_descriptive: { type: 'string' },
			pay_over_time_asset_urls_standard: { type: 'string' },
			pay_over_time_name: { type: 'string' },
			pay_over_time_redirect_url: { type: 'string' },
			payment_method_categories: { type: 'string' },
			purchase_country: { type: 'string' },
			purchase_type: { type: 'string' },
			redirect_url: { type: 'string' },
			shipping_delay: { type: 'integer' },
			shipping_first_name: { type: 'string' },
			shipping_last_name: { type: 'string' },
		},
	}),
};
