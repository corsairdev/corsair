// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData10: Record<string, () => unknown> = {
	source_type_multibanco: () => ({
		type: 'object',
		properties: {
			entity: { type: 'string', nullable: true },
			reference: { type: 'string', nullable: true },
			refund_account_holder_address_city: { type: 'string', nullable: true },
			refund_account_holder_address_country: { type: 'string', nullable: true },
			refund_account_holder_address_line1: { type: 'string', nullable: true },
			refund_account_holder_address_line2: { type: 'string', nullable: true },
			refund_account_holder_address_postal_code: {
				type: 'string',
				nullable: true,
			},
			refund_account_holder_address_state: { type: 'string', nullable: true },
			refund_account_holder_name: { type: 'string', nullable: true },
			refund_iban: { type: 'string', nullable: true },
		},
	}),
	source_type_p24: () => ({
		type: 'object',
		properties: { reference: { type: 'string', nullable: true } },
	}),
	source_type_sepa_credit_transfer: () => ({
		type: 'object',
		properties: {
			bank_name: { type: 'string', nullable: true },
			bic: { type: 'string', nullable: true },
			iban: { type: 'string', nullable: true },
			refund_account_holder_address_city: { type: 'string', nullable: true },
			refund_account_holder_address_country: { type: 'string', nullable: true },
			refund_account_holder_address_line1: { type: 'string', nullable: true },
			refund_account_holder_address_line2: { type: 'string', nullable: true },
			refund_account_holder_address_postal_code: {
				type: 'string',
				nullable: true,
			},
			refund_account_holder_address_state: { type: 'string', nullable: true },
			refund_account_holder_name: { type: 'string', nullable: true },
			refund_iban: { type: 'string', nullable: true },
		},
	}),
	source_type_sepa_debit: () => ({
		type: 'object',
		properties: {
			bank_code: { type: 'string', nullable: true },
			branch_code: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			fingerprint: { type: 'string', nullable: true },
			last4: { type: 'string', nullable: true },
			mandate_reference: { type: 'string', nullable: true },
			mandate_url: { type: 'string', nullable: true },
		},
	}),
	source_type_sofort: () => ({
		type: 'object',
		properties: {
			bank_code: { type: 'string', nullable: true },
			bank_name: { type: 'string', nullable: true },
			bic: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			iban_last4: { type: 'string', nullable: true },
			preferred_language: { type: 'string', nullable: true },
			statement_descriptor: { type: 'string', nullable: true },
		},
	}),
	source_type_three_d_secure: () => ({
		type: 'object',
		properties: {
			address_line1_check: { type: 'string', nullable: true },
			address_zip_check: { type: 'string', nullable: true },
			authenticated: { type: 'boolean', nullable: true },
			brand: { type: 'string', nullable: true },
			card: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			customer: { type: 'string', nullable: true },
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
	source_type_wechat: () => ({
		type: 'object',
		properties: {
			prepay_id: { type: 'string' },
			qr_code_url: { type: 'string', nullable: true },
			statement_descriptor: { type: 'string' },
		},
	}),
	stackable_discount_with_discount_settings: () => ({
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
	stackable_discount_with_discount_settings_and_discount_end: () => ({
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
	subscription: () => ({
		type: 'object',
		description:
			'Subscriptions allow you to charge a customer on a recurring basis. Related guide: [Creating subscriptions](https://docs.stripe.com/billing/subscriptions/creating)',
		required: [
			'application',
			'application_fee_percent',
			'automatic_tax',
			'billing_cycle_anchor',
			'billing_cycle_anchor_config',
			'billing_mode',
			'billing_schedules',
			'billing_thresholds',
			'cancel_at',
			'cancel_at_period_end',
			'canceled_at',
			'cancellation_details',
			'collection_method',
			'created',
			'currency',
			'customer',
			'customer_account',
			'days_until_due',
			'default_payment_method',
			'default_source',
			'description',
			'discounts',
			'ended_at',
			'id',
			'invoice_settings',
			'items',
			'latest_invoice',
			'livemode',
			'managed_payments',
			'metadata',
			'next_pending_invoice_item_invoice',
			'object',
			'on_behalf_of',
			'pause_collection',
			'payment_settings',
			'pending_invoice_item_interval',
			'pending_setup_intent',
			'pending_update',
			'schedule',
			'start_date',
			'status',
			'test_clock',
			'transfer_data',
			'trial_end',
			'trial_settings',
			'trial_start',
		],
		properties: {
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
				description:
					'ID of the Connect Application that created the subscription.',
			},
			application_fee_percent: {
				type: 'number',
				nullable: true,
				description:
					"A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account.",
			},
			automatic_tax: { $ref: 'subscription_automatic_tax' },
			billing_cycle_anchor: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The reference point that aligns future [billing cycle](https://docs.stripe.com/subscriptions/billing-cycle) dates. It sets the day of week for `week` intervals, the day of month for `month` and `year` intervals, and the month of year for `year` intervals. The timestamp is in UTC format.',
			},
			billing_cycle_anchor_config: {
				nullable: true,
				description:
					'The fixed values used to calculate the `billing_cycle_anchor`.',
				anyOf: [{ $ref: 'subscriptions_resource_billing_cycle_anchor_config' }],
			},
			billing_mode: { $ref: 'subscriptions_resource_billing_mode' },
			billing_schedules: {
				type: 'array',
				description: 'Billing schedules for this subscription.',
				items: { $ref: 'subscriptions_resource_billing_schedules' },
			},
			billing_thresholds: {
				nullable: true,
				description:
					'Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period',
				anyOf: [{ $ref: 'subscription_billing_thresholds' }],
			},
			cancel_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'A date in the future at which the subscription will automatically get canceled',
			},
			cancel_at_period_end: {
				type: 'boolean',
				description:
					'Whether this subscription will (if `status=active`) or did (if `status=canceled`) cancel at the end of the current billing period.',
			},
			canceled_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'If the subscription has been canceled, the date of that cancellation. If the subscription was canceled with `cancel_at_period_end`, `canceled_at` will reflect the time of the most recent update request, not the end of the subscription period when the subscription is automatically moved to a canceled state.',
			},
			cancellation_details: {
				nullable: true,
				description: 'Details about why this subscription was cancelled',
				anyOf: [{ $ref: 'cancellation_details' }],
			},
			collection_method: {
				type: 'string',
				description:
					'Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this subscription at the end of the cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`.',
				enum: ['charge_automatically', 'send_invoice'],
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
				description: 'ID of the customer who owns the subscription.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'ID of the account representing the customer who owns the subscription.',
				maxLength: 5000,
			},
			days_until_due: {
				type: 'integer',
				nullable: true,
				description:
					'Number of days a customer has to pay invoices generated by this subscription. This value will be `null` for subscriptions where `collection_method=charge_automatically`.',
			},
			default_payment_method: {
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
					"ID of the default payment method for the subscription. It must belong to the customer associated with the subscription. This takes precedence over `default_source`. If neither are set, invoices will use the customer's [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) or [default_source](https://docs.stripe.com/api/customers/object#customer_object-default_source).",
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
					"ID of the default payment source for the subscription. It must belong to the customer associated with the subscription and be in a chargeable state. If `default_payment_method` is also set, `default_payment_method` will take precedence. If neither are set, invoices will use the customer's [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) or [default_source](https://docs.stripe.com/api/customers/object#customer_object-default_source).",
			},
			default_tax_rates: {
				type: 'array',
				nullable: true,
				description:
					'The tax rates that will apply to any subscription item that does not have `tax_rates` set. Invoices created will have their `default_tax_rates` populated from the subscription.',
				items: { $ref: 'tax_rate' },
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					"The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.",
				maxLength: 500,
			},
			discounts: {
				type: 'array',
				description:
					'The discounts applied to the subscription. Subscription item discounts are applied before subscription discounts. Use `expand[]=discounts` to expand each discount.',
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
			ended_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'If the subscription has ended, the date the subscription ended.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			invoice_settings: {
				$ref: 'subscriptions_resource_subscription_invoice_settings',
			},
			items: {
				type: 'object',
				description: 'List of subscription items, each with an attached price.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'subscription_item' },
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
			latest_invoice: {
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
					'The most recent invoice this subscription has generated over its lifecycle (for example, when it cycles or is updated).',
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			managed_payments: {
				nullable: true,
				description:
					'Settings for Managed Payments for this Subscription and resulting [Invoices](https://docs.stripe.com/api/invoices/object) and [PaymentIntents](https://docs.stripe.com/api/payment_intents/object).',
				anyOf: [{ $ref: 'smor_resource_managed_payments' }],
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			next_pending_invoice_item_invoice: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Specifies the approximate timestamp on which any pending invoice items will be billed according to the schedule provided at `pending_invoice_item_interval`.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['subscription'],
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
					'The account (if any) the charge was made on behalf of for charges associated with this subscription. See the [Connect documentation](https://docs.stripe.com/connect/subscriptions#on-behalf-of) for details.',
			},
			pause_collection: {
				nullable: true,
				description:
					'If specified, payment collection for this subscription will be paused. Note that the subscription status will be unchanged and will not be updated to `paused`. Learn more about [pausing collection](https://docs.stripe.com/billing/subscriptions/pause-payment).',
				anyOf: [{ $ref: 'subscriptions_resource_pause_collection' }],
			},
			payment_settings: {
				nullable: true,
				description:
					'Payment settings passed on to invoices created by the subscription.',
				anyOf: [{ $ref: 'subscriptions_resource_payment_settings' }],
			},
			pending_invoice_item_interval: {
				nullable: true,
				description:
					'Specifies an interval for how often to bill for any pending invoice items. It is analogous to calling [Create an invoice](https://docs.stripe.com/api/invoices/create) for the given subscription at the specified interval.',
				anyOf: [{ $ref: 'subscription_pending_invoice_item_interval' }],
			},
			pending_setup_intent: {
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
				nullable: true,
				description:
					"You can use this [SetupIntent](https://docs.stripe.com/api/setup_intents) to collect user authentication when creating a subscription without immediate payment or updating a subscription's payment method, allowing you to optimize for off-session payments. Learn more in the [SCA Migration Guide](https://docs.stripe.com/billing/migration/strong-customer-authentication#scenario-2).",
			},
			pending_update: {
				nullable: true,
				description:
					'If specified, [pending updates](https://docs.stripe.com/billing/subscriptions/pending-updates) that will be applied to the subscription once the `latest_invoice` has been paid.',
				anyOf: [{ $ref: 'subscriptions_resource_pending_update' }],
			},
			presentment_details: {
				$ref: 'subscriptions_resource_subscription_presentment_details',
			},
			schedule: {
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
				description: 'The schedule attached to the subscription',
			},
			start_date: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Date when the subscription was first created. The date might differ from the `created` date due to backdating.',
			},
			status: {
				type: 'string',
				description:
					'Possible values are `incomplete`, `incomplete_expired`, `trialing`, `active`, `past_due`, `canceled`, `unpaid`, or `paused`. For `collection_method=charge_automatically` a subscription moves into `incomplete` if the initial payment attempt fails. A subscription in this status can only have metadata and default_source updated. Once the first invoice is paid, the subscription moves into an `active` status. If the first invoice is not paid within 23 hours, the subscription transitions to `incomplete_expired`. This is a terminal status, the open invoice will be voided and no further invoices...',
				enum: [
					'active',
					'canceled',
					'incomplete',
					'incomplete_expired',
					'past_due',
					'paused',
					'trialing',
					'unpaid',
				],
			},
			status_details: { $ref: 'subscriptions_resource_status_details_public' },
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
				description: 'ID of the test clock this subscription belongs to.',
			},
			transfer_data: {
				nullable: true,
				description:
					"The account (if any) the subscription's payments will be attributed to for tax reporting, and where funds from each payment will be transferred to for each of the subscription's invoices.",
				anyOf: [{ $ref: 'subscription_transfer_data' }],
			},
			trial_end: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'If the subscription has a trial, the end of that trial.',
			},
			trial_settings: {
				nullable: true,
				description: 'Settings related to subscription trials.',
				anyOf: [
					{ $ref: 'subscriptions_resource_trial_settings_trial_settings' },
				],
			},
			trial_start: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'If the subscription has a trial, the beginning of that trial.',
			},
		},
	}),
	subscription_automatic_tax: () => ({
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
					'Whether Stripe automatically computes tax on this subscription.',
			},
			liability: {
				nullable: true,
				description:
					"The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.",
				anyOf: [{ $ref: 'connect_account_reference' }],
			},
		},
	}),
	subscription_billing_thresholds: () => ({
		type: 'object',
		description: '',
		required: ['amount_gte', 'reset_billing_cycle_anchor'],
		properties: {
			amount_gte: {
				type: 'integer',
				nullable: true,
				description:
					'Monetary threshold that triggers the subscription to create an invoice',
			},
			reset_billing_cycle_anchor: {
				type: 'boolean',
				nullable: true,
				description:
					'Indicates if the `billing_cycle_anchor` should be reset when a threshold is reached. If true, `billing_cycle_anchor` will be updated to the date/time the threshold was last reached; otherwise, the value will remain unchanged. This value may not be `true` if the subscription contains items with plans that have `aggregate_usage=last_ever`.',
			},
		},
	}),
	subscription_item: () => ({
		type: 'object',
		description:
			'Subscription items allow you to create customer subscriptions with more than one plan, making it easy to represent complex billing relationships.',
		required: [
			'billing_thresholds',
			'created',
			'current_period_end',
			'current_period_start',
			'current_trial',
			'discounts',
			'id',
			'metadata',
			'object',
			'plan',
			'price',
			'subscription',
			'tax_rates',
		],
		properties: {
			billed_until: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The time period the subscription item has been billed for.',
			},
			billing_thresholds: {
				nullable: true,
				description:
					'Define thresholds at which an invoice will be sent, and the related subscription advanced to a new billing period',
				anyOf: [{ $ref: 'subscription_item_billing_thresholds' }],
			},
			created: {
				type: 'integer',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			current_period_end: {
				type: 'integer',
				format: 'unix-time',
				description:
					"The end time of this subscription item's current billing period.",
			},
			current_period_start: {
				type: 'integer',
				format: 'unix-time',
				description:
					"The start time of this subscription item's current billing period.",
			},
			current_trial: {
				nullable: true,
				description:
					'The current trial that is applied to this subscription item.',
				anyOf: [{ $ref: 'subscriptions_trials_resource_current_trial' }],
			},
			discounts: {
				type: 'array',
				description:
					'The discounts applied to the subscription item. Subscription item discounts are applied before subscription discounts. Use `expand[]=discounts` to expand each discount.',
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
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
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
				enum: ['subscription_item'],
			},
			plan: { $ref: 'plan' },
			price: { $ref: 'price' },
			quantity: {
				type: 'integer',
				description:
					'The [quantity](https://docs.stripe.com/subscriptions/quantities) of the plan to which the customer should be subscribed.',
			},
			subscription: {
				type: 'string',
				description: 'The `subscription` this `subscription_item` belongs to.',
				maxLength: 5000,
			},
			tax_rates: {
				type: 'array',
				nullable: true,
				description:
					'The tax rates which apply to this `subscription_item`. When set, the `default_tax_rates` on the subscription do not apply to this `subscription_item`.',
				items: { $ref: 'tax_rate' },
			},
		},
	}),
	subscription_item_billing_thresholds: () => ({
		type: 'object',
		description: '',
		required: ['usage_gte'],
		properties: {
			usage_gte: {
				type: 'integer',
				nullable: true,
				description:
					'Usage threshold that triggers the subscription to create an invoice',
			},
		},
	}),
	subscription_payment_method_options_billie: () => ({
		type: 'object',
		description: '',
		properties: {
			company_details: {
				$ref: 'subscription_payment_method_options_billie_company_details',
			},
		},
	}),
	subscription_payment_method_options_billie_company_details: () => ({
		type: 'object',
		description: '',
		required: ['registered_name', 'registration_number', 'vat'],
		properties: {
			registered_address: {
				$ref: 'subscription_payment_method_options_billie_company_details_registered_address',
			},
			registered_name: {
				type: 'string',
				nullable: true,
				description: 'Company or entity name.',
				maxLength: 5000,
			},
			registration_number: {
				type: 'string',
				nullable: true,
				description:
					'The official registration number for the given registration type.',
				maxLength: 5000,
			},
			registration_type: {
				type: 'string',
				description:
					'Type of registration the company or entity holds in their registered country.',
				enum: [
					'ch_ein',
					'de_hrb',
					'dk_cvr',
					'es_cif',
					'fi_tunnus',
					'fr_siren',
					'fr_siret',
					'it_rea',
					'nl_kvk',
					'no_org_number',
					'no_pno',
					'se_org_number',
					'se_pno',
					'uk_crn',
				],
			},
			vat: {
				type: 'string',
				nullable: true,
				description: 'VAT ID number.',
				maxLength: 5000,
			},
		},
	}),
	subscription_payment_method_options_billie_company_details_registered_address:
		() => ({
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
					description: 'Two-letter country code.',
					maxLength: 5000,
				},
				line1: {
					type: 'string',
					nullable: true,
					description:
						'Address line 1 (for example, street, PO Box, or company name).',
					maxLength: 5000,
				},
				line2: {
					type: 'string',
					nullable: true,
					description:
						'Address line 2 (for example, apartment, suite, unit, or building).',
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
					description: 'State, county, province, or region.',
					maxLength: 5000,
				},
			},
		}),
	subscription_payment_method_options_blik: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'subscription_payment_method_options_mandate_options_blik',
			},
		},
	}),
	subscription_payment_method_options_card: () => ({
		type: 'object',
		description: '',
		required: ['network', 'request_three_d_secure'],
		properties: {
			mandate_options: { $ref: 'invoice_mandate_options_card' },
			network: {
				type: 'string',
				nullable: true,
				description:
					'Selected network to process this Subscription on. Depends on the available networks of the card attached to the Subscription. Can be only set confirm-time.',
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
					'We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.',
				enum: ['any', 'automatic', 'challenge'],
			},
		},
	}),
	subscription_payment_method_options_mandate_options_blik: () => ({
		type: 'object',
		description: '',
		required: ['expires_at'],
		properties: {
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Date when the mandate expires and no further payments will be charged. If not provided, the mandate will be set to be indefinite.',
			},
		},
	}),
	subscription_payment_method_options_mandate_options_pix: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'amount_includes_iof', 'end_date', 'payment_schedule'],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description: 'Amount to be charged for future payments.',
			},
			amount_includes_iof: {
				type: 'string',
				nullable: true,
				description: 'Determines if the amount includes the IOF tax.',
				enum: ['always', 'never'],
			},
			end_date: {
				type: 'string',
				nullable: true,
				description:
					'Date when the mandate expires and no further payments will be charged, in `YYYY-MM-DD`.',
				maxLength: 5000,
			},
			payment_schedule: {
				type: 'string',
				nullable: true,
				description: 'Schedule at which the future payments will be charged.',
				enum: ['halfyearly', 'monthly', 'quarterly', 'weekly', 'yearly'],
			},
		},
	}),
	subscription_payment_method_options_pix: () => ({
		type: 'object',
		description: '',
		properties: {
			expires_after_seconds: {
				type: 'integer',
				description:
					'The number of seconds after PaymentIntent confirmation when the Pix expires (between 60 and 1209600, inclusive). If unspecified, defaults to 14400 seconds (4 hours).',
			},
			mandate_options: {
				$ref: 'subscription_payment_method_options_mandate_options_pix',
			},
		},
	}),
	subscription_payment_method_options_sepa_debit: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	subscription_payment_method_options_upi: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'invoice_payment_method_options_mandate_options_upi',
			},
		},
	}),
	subscription_pending_invoice_item_interval: () => ({
		type: 'object',
		description: '',
		required: ['interval', 'interval_count'],
		properties: {
			interval: {
				type: 'string',
				description:
					'Specifies invoicing frequency. Either `day`, `week`, `month` or `year`.',
				enum: ['day', 'month', 'week', 'year'],
			},
			interval_count: {
				type: 'integer',
				description:
					'The number of intervals between invoices. For example, `interval=month` and `interval_count=3` bills every 3 months. Maximum of one year interval allowed (1 year, 12 months, or 52 weeks).',
			},
		},
	}),
	subscription_schedule: () => ({
		type: 'object',
		description:
			'A subscription schedule allows you to create and manage the lifecycle of a subscription by predefining expected changes. Related guide: [Subscription schedules](https://docs.stripe.com/billing/subscriptions/subscription-schedules)',
		required: [
			'application',
			'billing_mode',
			'canceled_at',
			'completed_at',
			'created',
			'current_phase',
			'customer',
			'customer_account',
			'default_settings',
			'end_behavior',
			'id',
			'livemode',
			'metadata',
			'object',
			'pause_schedules',
			'phases',
			'released_at',
			'released_subscription',
			'status',
			'subscription',
			'test_clock',
		],
		properties: {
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
				description: 'ID of the Connect Application that created the schedule.',
			},
			billing_mode: { $ref: 'subscriptions_resource_billing_mode' },
			canceled_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which the subscription schedule was canceled. Measured in seconds since the Unix epoch.',
			},
			completed_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which the subscription schedule was completed. Measured in seconds since the Unix epoch.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			current_phase: {
				nullable: true,
				description:
					'Object representing the start and end dates for the current phase of the subscription schedule, if it is `active`.',
				anyOf: [{ $ref: 'subscription_schedule_current_phase' }],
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
				description: 'ID of the customer who owns the subscription schedule.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description: 'ID of the account who owns the subscription schedule.',
				maxLength: 5000,
			},
			default_settings: {
				$ref: 'subscription_schedules_resource_default_settings',
			},
			end_behavior: {
				type: 'string',
				description:
					'Behavior of the subscription schedule and underlying subscription when it ends. Possible values are `release` or `cancel` with the default being `release`. `release` will end the subscription schedule and keep the underlying subscription running. `cancel` will end the subscription schedule and cancel the underlying subscription.',
				enum: ['cancel', 'none', 'release', 'renew'],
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
				enum: ['subscription_schedule'],
			},
			pause_schedules: {
				type: 'array',
				description: 'The pause schedules for this subscription schedule.',
				items: { $ref: 'subscription_schedules_resource_pause_schedule' },
			},
			phases: {
				type: 'array',
				description: "Configuration for the subscription schedule's phases.",
				items: { $ref: 'subscription_schedule_phase_configuration' },
			},
			released_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which the subscription schedule was released. Measured in seconds since the Unix epoch.',
			},
			released_subscription: {
				type: 'string',
				nullable: true,
				description:
					'ID of the subscription once managed by the subscription schedule (if it is released).',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'The present status of the subscription schedule. Possible values are `not_started`, `active`, `completed`, `released`, and `canceled`. You can read more about the different states in our [behavior guide](https://docs.stripe.com/billing/subscriptions/subscription-schedules).',
				enum: ['active', 'canceled', 'completed', 'not_started', 'released'],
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
				nullable: true,
				description:
					'ID of the subscription managed by the subscription schedule.',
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
					'ID of the test clock this subscription schedule belongs to.',
			},
		},
	}),
	subscription_schedule_add_invoice_item: () => ({
		type: 'object',
		description:
			'An Add Invoice Item describes the prices and quantities that will be added as pending invoice items when entering a phase.',
		required: [
			'discountable',
			'discounts',
			'metadata',
			'period',
			'price',
			'quantity',
		],
		properties: {
			discountable: {
				type: 'boolean',
				nullable: true,
				description:
					'Controls whether discounts apply to this invoice item. Defaults to true if no value is provided.',
			},
			discounts: {
				type: 'array',
				description:
					'The stackable discounts that will be applied to the item.',
				items: {
					$ref: 'discounts_resource_stackable_discount_with_discount_end',
				},
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			period: { $ref: 'subscription_schedule_add_invoice_item_period' },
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
				description: 'ID of the price used to generate the invoice item.',
			},
			quantity: {
				type: 'integer',
				nullable: true,
				description: 'The quantity of the invoice item.',
			},
			tax_rates: {
				type: 'array',
				nullable: true,
				description:
					'The tax rates which apply to the item. When set, the `default_tax_rates` do not apply to this item.',
				items: { $ref: 'tax_rate' },
			},
		},
	}),
	subscription_schedule_add_invoice_item_period: () => ({
		type: 'object',
		description: '',
		required: ['end', 'start'],
		properties: {
			end: {
				$ref: 'subscription_schedules_resource_invoice_item_period_resource_period_end',
			},
			start: {
				$ref: 'subscription_schedules_resource_invoice_item_period_resource_period_start',
			},
		},
	}),
	subscription_schedule_configuration_item: () => ({
		type: 'object',
		description: 'A phase item describes the price and quantity of a phase.',
		required: ['billing_thresholds', 'discounts', 'metadata', 'plan', 'price'],
		properties: {
			billing_thresholds: {
				nullable: true,
				description:
					'Define thresholds at which an invoice will be sent, and the related subscription advanced to a new billing period',
				anyOf: [{ $ref: 'subscription_item_billing_thresholds' }],
			},
			discounts: {
				type: 'array',
				description:
					'The discounts applied to the subscription item. Subscription item discounts are applied before subscription discounts. Use `expand[]=discounts` to expand each discount.',
				items: { $ref: 'stackable_discount_with_discount_settings' },
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					"Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an item. Metadata on this item will update the underlying subscription item's `metadata` when the phase is entered.",
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			plan: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded plan or deleted_plan object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'ID of the plan to which the customer should be subscribed.',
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
				description:
					'ID of the price to which the customer should be subscribed.',
			},
			quantity: {
				type: 'integer',
				description:
					'Quantity of the plan to which the customer should be subscribed.',
			},
			tax_rates: {
				type: 'array',
				nullable: true,
				description:
					'The tax rates which apply to this `phase_item`. When set, the `default_tax_rates` on the phase do not apply to this `phase_item`.',
				items: { $ref: 'tax_rate' },
			},
		},
	}),
	subscription_schedule_current_phase: () => ({
		type: 'object',
		description: '',
		required: ['end_date', 'start_date'],
		properties: {
			end_date: {
				type: 'integer',
				format: 'unix-time',
				description: 'The end of this phase of the subscription schedule.',
			},
			start_date: {
				type: 'integer',
				format: 'unix-time',
				description: 'The start of this phase of the subscription schedule.',
			},
		},
	}),
	subscription_schedule_phase_configuration: () => ({
		type: 'object',
		description:
			'A phase describes the plans, coupon, and trialing status of a subscription for a predefined time period.',
		required: [
			'add_invoice_items',
			'application_fee_percent',
			'billing_cycle_anchor',
			'billing_thresholds',
			'collection_method',
			'currency',
			'default_payment_method',
			'description',
			'discounts',
			'end_date',
			'invoice_settings',
			'items',
			'metadata',
			'on_behalf_of',
			'proration_behavior',
			'start_date',
			'transfer_data',
			'trial_end',
		],
		properties: {
			add_invoice_items: {
				type: 'array',
				description:
					'A list of prices and quantities that will generate invoice items appended to the next invoice for this phase.',
				items: { $ref: 'subscription_schedule_add_invoice_item' },
			},
			application_fee_percent: {
				type: 'number',
				nullable: true,
				description:
					"A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account during this phase of the schedule.",
			},
			automatic_tax: { $ref: 'schedules_phase_automatic_tax' },
			billing_cycle_anchor: {
				type: 'string',
				nullable: true,
				description:
					'Possible values are `phase_start` or `automatic`. If `phase_start` then billing cycle anchor of the subscription is set to the start of the phase when entering the phase. If `automatic` then the billing cycle anchor is automatically modified as needed when entering the phase. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).',
				enum: ['automatic', 'phase_start'],
			},
			billing_thresholds: {
				nullable: true,
				description:
					'Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period',
				anyOf: [{ $ref: 'subscription_billing_thresholds' }],
			},
			collection_method: {
				type: 'string',
				nullable: true,
				description:
					'Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay the underlying subscription at the end of each billing cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`.',
				enum: ['charge_automatically', 'send_invoice'],
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			default_payment_method: {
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
					"ID of the default payment method for the subscription schedule. It must belong to the customer associated with the subscription schedule. If not set, invoices will use the default payment method in the customer's invoice settings.",
			},
			default_tax_rates: {
				type: 'array',
				nullable: true,
				description:
					'The default tax rates to apply to the subscription during this phase of the subscription schedule.',
				items: { $ref: 'tax_rate' },
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'Subscription description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.',
				maxLength: 5000,
			},
			discounts: {
				type: 'array',
				description:
					'The stackable discounts that will be applied to the subscription on this phase. Subscription item discounts are applied before subscription discounts.',
				items: {
					$ref: 'stackable_discount_with_discount_settings_and_discount_end',
				},
			},
			end_date: {
				type: 'integer',
				format: 'unix-time',
				description: 'The end of this phase of the subscription schedule.',
			},
			invoice_settings: {
				nullable: true,
				description: 'The invoice settings applicable during this phase.',
				anyOf: [
					{ $ref: 'invoice_setting_subscription_schedule_phase_setting' },
				],
			},
			items: {
				type: 'array',
				description:
					'Subscription items to configure the subscription to during this phase of the subscription schedule.',
				items: { $ref: 'subscription_schedule_configuration_item' },
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					"Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to a phase. Metadata on a schedule's phase will update the underlying subscription's `metadata` when the phase is entered. Updating the underlying subscription's `metadata` directly will not affect the current phase's `metadata`.",
				additionalProperties: { type: 'string', maxLength: 500 },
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
					"The account (if any) the charge was made on behalf of for charges associated with the schedule's subscription. See the Connect documentation for details.",
			},
			proration_behavior: {
				type: 'string',
				description:
					'When transitioning phases, controls how prorations are handled (if any). Possible values are `create_prorations`, `none`, and `always_invoice`.',
				enum: ['always_invoice', 'create_prorations', 'none'],
			},
			start_date: {
				type: 'integer',
				format: 'unix-time',
				description: 'The start of this phase of the subscription schedule.',
			},
			transfer_data: {
				nullable: true,
				description:
					"The account (if any) the associated subscription's payments will be attributed to for tax reporting, and where funds from each payment will be transferred to for each of the subscription's invoices.",
				anyOf: [{ $ref: 'subscription_transfer_data' }],
			},
			trial: {
				type: 'boolean',
				description:
					'If set to true the entire phase is counted as a trial and the customer will not be charged for any fees.',
			},
			trial_end: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'When the trial ends within the phase.',
			},
		},
	}),
	subscription_schedules_resource_default_settings: () => ({
		type: 'object',
		description: '',
		required: [
			'application_fee_percent',
			'billing_cycle_anchor',
			'billing_thresholds',
			'collection_method',
			'default_payment_method',
			'description',
			'invoice_settings',
			'on_behalf_of',
			'transfer_data',
		],
		properties: {
			application_fee_percent: {
				type: 'number',
				nullable: true,
				description:
					"A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account during this phase of the schedule.",
			},
			automatic_tax: {
				$ref: 'subscription_schedules_resource_default_settings_automatic_tax',
			},
			billing_cycle_anchor: {
				type: 'string',
				description:
					'Possible values are `phase_start` or `automatic`. If `phase_start` then billing cycle anchor of the subscription is set to the start of the phase when entering the phase. If `automatic` then the billing cycle anchor is automatically modified as needed when entering the phase. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).',
				enum: ['automatic', 'phase_start'],
			},
			billing_thresholds: {
				nullable: true,
				description:
					'Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period',
				anyOf: [{ $ref: 'subscription_billing_thresholds' }],
			},
			collection_method: {
				type: 'string',
				nullable: true,
				description:
					'Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay the underlying subscription at the end of each billing cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`.',
				enum: ['charge_automatically', 'send_invoice'],
			},
			default_payment_method: {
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
					"ID of the default payment method for the subscription schedule. If not set, invoices will use the default payment method in the customer's invoice settings.",
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'Subscription description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.',
				maxLength: 5000,
			},
			invoice_settings: {
				$ref: 'invoice_setting_subscription_schedule_setting',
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
					"The account (if any) the charge was made on behalf of for charges associated with the schedule's subscription. See the Connect documentation for details.",
			},
			transfer_data: {
				nullable: true,
				description:
					"The account (if any) the associated subscription's payments will be attributed to for tax reporting, and where funds from each payment will be transferred to for each of the subscription's invoices.",
				anyOf: [{ $ref: 'subscription_transfer_data' }],
			},
		},
	}),
	subscription_schedules_resource_default_settings_automatic_tax: () => ({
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
	subscription_schedules_resource_invoice_item_period_resource_period_end:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				timestamp: {
					type: 'integer',
					format: 'unix-time',
					description:
						'A precise Unix timestamp for the end of the invoice item period. Must be greater than or equal to `period.start`.',
				},
				type: {
					type: 'string',
					description:
						'Select how to calculate the end of the invoice item period.',
					enum: ['min_item_period_end', 'phase_end', 'timestamp'],
				},
			},
		}),
	subscription_schedules_resource_invoice_item_period_resource_period_start:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				timestamp: {
					type: 'integer',
					format: 'unix-time',
					description:
						'A precise Unix timestamp for the start of the invoice item period. Must be less than or equal to `period.end`.',
				},
				type: {
					type: 'string',
					description:
						'Select how to calculate the start of the invoice item period.',
					enum: ['max_item_period_start', 'phase_start', 'timestamp'],
				},
			},
		}),
	subscription_schedules_resource_pause_schedule: () => ({
		type: 'object',
		description: '',
		required: ['key', 'pause', 'resume'],
		properties: {
			key: {
				type: 'string',
				description: 'A unique identifier for this pause schedule.',
				maxLength: 5000,
			},
			pause: { $ref: 'subscription_schedules_resource_pause_schedule_pause' },
			resume: {
				nullable: true,
				description: 'Details about when and how the subscription resumes.',
				anyOf: [
					{ $ref: 'subscription_schedules_resource_pause_schedule_resume' },
				],
			},
		},
	}),
	subscription_schedules_resource_pause_schedule_bill_for: () => ({
		type: 'object',
		description: '',
		required: ['outstanding_usage_through', 'unused_time_from'],
		properties: {
			outstanding_usage_through: {
				$ref: 'subscription_schedules_resource_pause_schedule_outstanding_usage_through',
			},
			unused_time_from: {
				$ref: 'subscription_schedules_resource_pause_schedule_unused_time_from',
			},
		},
	}),
	subscription_schedules_resource_pause_schedule_outstanding_usage_through:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				type: {
					type: 'string',
					description: 'The type of outstanding usage billing behavior.',
					enum: ['none', 'pause_at'],
				},
			},
		}),
	subscription_schedules_resource_pause_schedule_pause: () => ({
		type: 'object',
		description: '',
		required: ['pause_at', 'settings', 'status'],
		properties: {
			pause_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'Time at which the subscription pauses.',
			},
			settings: {
				nullable: true,
				description: 'Settings controlling billing behavior during the pause.',
				anyOf: [
					{
						$ref: 'subscription_schedules_resource_pause_schedule_pause_settings',
					},
				],
			},
			status: {
				$ref: 'subscription_schedules_resource_pause_schedule_pause_status',
			},
		},
	}),
	subscription_schedules_resource_pause_schedule_pause_settings: () => ({
		type: 'object',
		description: '',
		required: ['bill_for', 'invoicing_behavior', 'type'],
		properties: {
			bill_for: {
				$ref: 'subscription_schedules_resource_pause_schedule_bill_for',
			},
			invoicing_behavior: {
				type: 'string',
				description:
					'Determines how to handle debits and credits when pausing.',
				enum: ['invoice', 'pending_invoice_item'],
			},
			type: {
				type: 'string',
				description: 'The type of pause settings.',
				enum: ['subscription'],
			},
		},
	}),
	subscription_schedules_resource_pause_schedule_pause_status: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			error: {
				$ref: 'subscription_schedules_resource_pause_schedule_status_error',
			},
			type: {
				type: 'string',
				description: 'The lifecycle state of the pause operation.',
				enum: ['error', 'scheduled', 'succeeded'],
			},
		},
	}),
	subscription_schedules_resource_pause_schedule_resume: () => ({
		type: 'object',
		description: '',
		required: ['resume_at', 'settings', 'status'],
		properties: {
			resume_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'Time at which the subscription resumes.',
			},
			settings: {
				$ref: 'subscription_schedules_resource_pause_schedule_resume_settings',
			},
			status: {
				$ref: 'subscription_schedules_resource_pause_schedule_resume_status',
			},
		},
	}),
	subscription_schedules_resource_pause_schedule_resume_settings: () => ({
		type: 'object',
		description: '',
		required: [
			'billing_cycle_anchor',
			'payment_behavior',
			'proration_behavior',
		],
		properties: {
			billing_cycle_anchor: {
				type: 'string',
				description:
					'The billing cycle anchor that applies when the subscription is resumed.',
				enum: ['resume_at', 'unchanged'],
			},
			payment_behavior: {
				type: 'string',
				description:
					"Controls whether Stripe attempts payment on the resumption invoice and how that affects the subscription's status.",
				enum: ['resume_on_payment_attempt', 'resume_on_payment_success'],
			},
			proration_behavior: {
				type: 'string',
				description:
					'Determines how to handle prorations resulting from the billing_cycle_anchor change on resume.',
				enum: ['always_invoice', 'create_prorations', 'none'],
			},
		},
	}),
	subscription_schedules_resource_pause_schedule_resume_status: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			error: {
				$ref: 'subscription_schedules_resource_pause_schedule_status_error',
			},
			type: {
				type: 'string',
				description: 'The lifecycle state of the resume operation.',
				enum: ['error', 'pending', 'requires_action', 'scheduled', 'succeeded'],
			},
		},
	}),
	subscription_schedules_resource_pause_schedule_status_error: () => ({
		type: 'object',
		description: '',
		required: ['message'],
		properties: {
			code: {
				type: 'string',
				description: 'A machine-readable error code.',
				maxLength: 5000,
			},
			message: {
				type: 'string',
				description: 'A description of the error.',
				maxLength: 5000,
			},
		},
	}),
	subscription_schedules_resource_pause_schedule_unused_time_from: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'The type of unused time credit behavior.',
				enum: ['item_current_period_start', 'none', 'pause_at'],
			},
		},
	}),
	subscription_transfer_data: () => ({
		type: 'object',
		description: '',
		required: ['amount_percent', 'destination'],
		properties: {
			amount_percent: {
				type: 'number',
				nullable: true,
				description:
					'A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination.',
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
	subscriptions_resource_billing_cycle_anchor_config: () => ({
		type: 'object',
		description: '',
		required: ['day_of_month', 'hour', 'minute', 'month', 'second'],
		properties: {
			day_of_month: {
				type: 'integer',
				description: 'The day of the month of the billing_cycle_anchor.',
			},
			hour: {
				type: 'integer',
				nullable: true,
				description: 'The hour of the day of the billing_cycle_anchor.',
			},
			minute: {
				type: 'integer',
				nullable: true,
				description: 'The minute of the hour of the billing_cycle_anchor.',
			},
			month: {
				type: 'integer',
				nullable: true,
				description: 'The month to start full cycle billing periods.',
			},
			second: {
				type: 'integer',
				nullable: true,
				description: 'The second of the minute of the billing_cycle_anchor.',
			},
		},
	}),
	subscriptions_resource_billing_mode: () => ({
		type: 'object',
		description: 'The billing mode of the subscription.',
		required: ['flexible', 'type'],
		properties: {
			flexible: {
				nullable: true,
				description: 'Configure behavior for flexible billing mode',
				anyOf: [{ $ref: 'subscriptions_resource_billing_mode_flexible' }],
			},
			type: {
				type: 'string',
				description:
					'Controls how prorations and invoices for subscriptions are calculated and orchestrated.',
				enum: ['classic', 'flexible'],
			},
			updated_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'Details on when the current billing_mode was adopted.',
			},
		},
	}),
	subscriptions_resource_billing_mode_flexible: () => ({
		type: 'object',
		description: '',
		properties: {
			proration_discounts: {
				type: 'string',
				description:
					'Controls how invoices and invoice items display proration amounts and discount amounts.',
				enum: ['included', 'itemized'],
			},
		},
	}),
	subscriptions_resource_billing_schedules: () => ({
		type: 'object',
		description: 'Sets the billing schedule for the subscription.',
		required: ['applies_to', 'bill_until', 'key'],
		properties: {
			applies_to: {
				type: 'array',
				nullable: true,
				description:
					'Specifies which subscription items the billing schedule applies to.',
				items: { $ref: 'subscriptions_resource_billing_schedules_applies_to' },
			},
			bill_until: {
				$ref: 'subscriptions_resource_billing_schedules_bill_until',
			},
			key: {
				type: 'string',
				description: 'Unique identifier for the billing schedule.',
				maxLength: 5000,
			},
		},
	}),
	subscriptions_resource_billing_schedules_applies_to: () => ({
		type: 'object',
		description:
			'Represents the entities that the billing schedule applies to.',
		required: ['price', 'type'],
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
				nullable: true,
				description:
					'The billing schedule will apply to the subscription item with the given price ID.',
			},
			type: {
				type: 'string',
				description:
					'Controls which subscription items the billing schedule applies to.',
				enum: ['price'],
			},
		},
	}),
	subscriptions_resource_billing_schedules_bill_until: () => ({
		type: 'object',
		description: 'Specifies the end of billing period.',
		required: ['computed_timestamp', 'duration', 'timestamp', 'type'],
		properties: {
			computed_timestamp: {
				type: 'integer',
				format: 'unix-time',
				description: 'The timestamp the billing schedule will apply until.',
			},
			duration: {
				nullable: true,
				description: 'Specifies the billing period.',
				anyOf: [
					{
						$ref: 'subscriptions_resource_billing_schedules_bill_until_duration',
					},
				],
			},
			timestamp: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'If specified, the billing schedule will apply until the specified timestamp.',
			},
			type: {
				type: 'string',
				description:
					'Describes how the billing schedule will determine the end date. Either `duration` or `timestamp`.',
				enum: ['duration', 'timestamp'],
			},
		},
	}),
	subscriptions_resource_billing_schedules_bill_until_duration: () => ({
		type: 'object',
		description:
			'Configures the `bill_until` date based on the provided `interval` and `interval_count`.',
		required: ['interval', 'interval_count'],
		properties: {
			interval: {
				type: 'string',
				description:
					'Specifies billing duration. Either `day`, `week`, `month` or `year`.',
				enum: ['day', 'month', 'week', 'year'],
			},
			interval_count: {
				type: 'integer',
				nullable: true,
				description: 'The multiplier applied to the interval.',
			},
		},
	}),
	subscriptions_resource_pause_collection: () => ({
		type: 'object',
		description:
			'The Pause Collection settings determine how we will pause collection for this subscription and for how long the subscription should be paused.',
		required: ['behavior', 'resumes_at'],
		properties: {
			behavior: {
				type: 'string',
				description:
					'The payment collection behavior for this subscription while paused.',
				enum: ['keep_as_draft', 'mark_uncollectible', 'void'],
			},
			resumes_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The time after which the subscription will resume collecting payments.',
			},
		},
	}),
	subscriptions_resource_paused_status_details_public: () => ({
		type: 'object',
		description:
			'Indicates when and why the subscription transitioned to the paused status.',
		required: ['subscription', 'transitioned_at', 'type'],
		properties: {
			subscription: {
				$ref: 'subscriptions_resource_paused_status_details_subscription',
			},
			transitioned_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Unix timestamp in seconds of when the subscription status transitioned to `paused`.',
			},
			type: {
				type: 'string',
				description: 'The type of pause.',
				enum: ['subscription'],
			},
		},
	}),
	subscriptions_resource_paused_status_details_subscription: () => ({
		type: 'object',
		description: 'Information on the `type=subscription` pause.',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'The reason that the subscription was paused.',
				enum: [
					'final_payment_failure',
					'first_payment_failure',
					'pause_requested',
					'system',
					'trial_end_without_payment_method',
				],
			},
		},
	}),
	subscriptions_resource_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: [
			'acss_debit',
			'bancontact',
			'card',
			'customer_balance',
			'konbini',
			'payto',
			'pix',
			'sepa_debit',
			'upi',
			'us_bank_account',
		],
		properties: {
			acss_debit: {
				nullable: true,
				description:
					'This sub-hash contains details about the Canadian pre-authorized debit payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'invoice_payment_method_options_acss_debit' }],
			},
			bancontact: {
				nullable: true,
				description:
					'This sub-hash contains details about the Bancontact payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'invoice_payment_method_options_bancontact' }],
			},
			billie: {
				nullable: true,
				description:
					'This sub-hash contains details about the Billie payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'subscription_payment_method_options_billie' }],
			},
			blik: {
				nullable: true,
				description:
					'This sub-hash contains details about the Blik payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'subscription_payment_method_options_blik' }],
			},
			card: {
				nullable: true,
				description:
					'This sub-hash contains details about the Card payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'subscription_payment_method_options_card' }],
			},
			customer_balance: {
				nullable: true,
				description:
					'This sub-hash contains details about the Bank transfer payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'invoice_payment_method_options_customer_balance' }],
			},
			konbini: {
				nullable: true,
				description:
					'This sub-hash contains details about the Konbini payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'invoice_payment_method_options_konbini' }],
			},
			payto: {
				nullable: true,
				description:
					'This sub-hash contains details about the PayTo payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'invoice_payment_method_options_payto' }],
			},
			pix: {
				nullable: true,
				description:
					'This sub-hash contains details about the Pix payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'subscription_payment_method_options_pix' }],
			},
			sepa_debit: {
				nullable: true,
				description:
					'This sub-hash contains details about the SEPA Direct Debit payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'subscription_payment_method_options_sepa_debit' }],
			},
			upi: {
				nullable: true,
				description:
					'This sub-hash contains details about the UPI payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'subscription_payment_method_options_upi' }],
			},
			us_bank_account: {
				nullable: true,
				description:
					'This sub-hash contains details about the ACH direct debit payment method options to pass to invoices created by the subscription.',
				anyOf: [{ $ref: 'invoice_payment_method_options_us_bank_account' }],
			},
		},
	}),
	subscriptions_resource_payment_settings: () => ({
		type: 'object',
		description: '',
		required: [
			'payment_method_options',
			'payment_method_types',
			'save_default_payment_method',
		],
		properties: {
			payment_method_options: {
				nullable: true,
				description:
					'Payment-method-specific configuration to provide to invoices created by the subscription.',
				anyOf: [{ $ref: 'subscriptions_resource_payment_method_options' }],
			},
			payment_method_types: {
				type: 'array',
				nullable: true,
				description:
					'The list of payment method types to provide to every invoice created by the subscription. If not set, Stripe attempts to automatically determine the types to use by looking at the invoice’s default payment method, the subscription’s default payment method, the customer’s default payment method, and your [invoice template settings](https://dashboard.stripe.com/settings/billing/invoice).',
				items: {
					type: 'string',
					enum: [
						'ach_credit_transfer',
						'ach_debit',
						'acss_debit',
						'affirm',
						'alipay',
						'amazon_pay',
						'au_becs_debit',
						'bacs_debit',
						'bancontact',
						'billie',
						'blik',
						'boleto',
						'card',
						'cashapp',
						'crypto',
						'custom',
						'customer_balance',
						'eps',
						'fpx',
						'giropay',
						'grabpay',
						'ideal',
						'jp_credit_transfer',
						'kakao_pay',
						'klarna',
						'konbini',
						'kr_card',
						'link',
						'mb_way',
						'multibanco',
						'naver_pay',
						'nz_bank_account',
						'p24',
						'pay_by_bank',
						'payco',
						'paynow',
						'paypal',
						'payto',
						'pix',
						'promptpay',
						'revolut_pay',
						'satispay',
						'sepa_credit_transfer',
						'sepa_debit',
						'sequra',
						'sofort',
						'swish',
						'twint',
						'upi',
						'us_bank_account',
						'wechat_pay',
					],
				},
			},
			save_default_payment_method: {
				type: 'string',
				nullable: true,
				description:
					'Configure whether Stripe updates `subscription.default_payment_method` when payment succeeds. Defaults to `off`.',
				enum: ['off', 'on_subscription'],
			},
		},
	}),
	subscriptions_resource_pending_update: () => ({
		type: 'object',
		description:
			'Pending Updates store the changes pending from a previous update that will be applied to the Subscription upon successful payment.',
		required: [
			'billing_cycle_anchor',
			'cancel_at_period_end',
			'discount',
			'discounts',
			'expires_at',
			'metadata',
			'subscription_items',
			'trial_end',
			'trial_from_plan',
		],
		properties: {
			billing_cycle_anchor: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'If the update is applied, determines the date of the first full invoice, and, for plans with `month` or `year` intervals, the day of the month for subsequent invoices. The timestamp is in UTC format.',
			},
			cancel_at_period_end: {
				type: 'boolean',
				nullable: true,
				description:
					'Indicates whether this subscription should cancel at the end of the current period if the update is applied.',
			},
			discount: {
				nullable: true,
				description:
					'The pending subscription-level discount that will be applied when the pending update is applied.',
				anyOf: [{ $ref: 'discount' }],
			},
			discounts: {
				type: 'array',
				nullable: true,
				description:
					'The discounts that will be applied to the subscription when the pending update is applied. Use `expand[]=discounts` to expand each discount.',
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
					'The point after which the changes reflected by this update will be discarded and no longer applied.',
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			subscription_items: {
				type: 'array',
				nullable: true,
				description:
					'List of subscription items, each with an attached plan, that will be set if the update is applied.',
				items: { $ref: 'subscription_item' },
			},
			trial_end: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Unix timestamp representing the end of the trial period the customer will get before being charged for the first time, if the update is applied.',
			},
			trial_from_plan: {
				type: 'boolean',
				nullable: true,
				description:
					"Indicates if a plan's `trial_period_days` should be applied to the subscription. Setting `trial_end` per subscription is preferred, and this defaults to `false`. Setting this flag to `true` together with `trial_end` is not allowed. See [Using trial periods on subscriptions](https://docs.stripe.com/billing/subscriptions/trials/free-trials) to learn more.",
			},
		},
	}),
	subscriptions_resource_status_details_public: () => ({
		type: 'object',
		description: "Describes changes to the subscription's status.",
		required: ['paused'],
		properties: {
			paused: { $ref: 'subscriptions_resource_paused_status_details_public' },
		},
	}),
	subscriptions_resource_subscription_invoice_settings: () => ({
		type: 'object',
		description: '',
		required: [
			'account_tax_ids',
			'custom_fields',
			'description',
			'footer',
			'issuer',
		],
		properties: {
			account_tax_ids: {
				type: 'array',
				nullable: true,
				description:
					'The account tax IDs associated with the subscription. Will be set on invoices generated by the subscription.',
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
				description:
					'A list of up to 4 custom fields to be displayed on the invoice.',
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
				description: 'Footer to be displayed on the invoice.',
				maxLength: 5000,
			},
			issuer: { $ref: 'connect_account_reference' },
		},
	}),
	subscriptions_resource_subscription_presentment_details: () => ({
		type: 'object',
		description: '',
		required: ['presentment_currency'],
		properties: {
			presentment_currency: {
				type: 'string',
				description: 'Currency used for customer payments.',
				maxLength: 5000,
			},
		},
	}),
	subscriptions_resource_trial_settings_end_behavior: () => ({
		type: 'object',
		description: 'Defines how a subscription behaves when a trial ends.',
		required: ['billing_cycle_anchor', 'missing_payment_method'],
		properties: {
			billing_cycle_anchor: {
				type: 'string',
				nullable: true,
				description:
					"Indicates how the subscription's billing cycle anchor is reset when a trial ends. If not set, the default is `now`.",
				enum: ['now', 'unchanged'],
			},
			missing_payment_method: {
				type: 'string',
				description:
					'Indicates how the subscription should change when the trial ends if the user did not provide a payment method.',
				enum: ['cancel', 'create_invoice', 'pause'],
			},
		},
	}),
	subscriptions_resource_trial_settings_trial_settings: () => ({
		type: 'object',
		description:
			'Configures how this subscription behaves during the trial period.',
		required: ['end_behavior'],
		properties: {
			end_behavior: {
				$ref: 'subscriptions_resource_trial_settings_end_behavior',
			},
		},
	}),
	subscriptions_trials_resource_current_trial: () => ({
		type: 'object',
		description: 'The current trial attached to the subscription item.',
		required: ['end_date', 'start_date', 'trial_offer'],
		properties: {
			end_date: {
				type: 'integer',
				format: 'unix-time',
				description: 'The time the current trial ends.',
			},
			start_date: {
				type: 'integer',
				format: 'unix-time',
				description: 'The time the current trial started.',
			},
			trial_offer: {
				type: 'string',
				description: 'The Trial Offer ID applied to the subscription item.',
				maxLength: 5000,
			},
		},
	}),
	subscriptions_trials_resource_end_behavior: () => ({
		type: 'object',
		description: 'Defines how a subscription behaves when a free trial ends.',
		required: ['missing_payment_method'],
		properties: {
			missing_payment_method: {
				type: 'string',
				description:
					'Indicates how the subscription should change when the trial ends if the user did not provide a payment method.',
				enum: ['cancel', 'create_invoice', 'pause'],
			},
		},
	}),
	subscriptions_trials_resource_trial_settings: () => ({
		type: 'object',
		description:
			'Configures how this subscription behaves during the trial period.',
		required: ['end_behavior'],
		properties: {
			end_behavior: { $ref: 'subscriptions_trials_resource_end_behavior' },
		},
	}),
	'tax.association': () => ({
		type: 'object',
		description:
			'A Tax Association exposes the Tax Transactions that Stripe attempted to create on your behalf based on the PaymentIntent input',
		required: [
			'calculation',
			'id',
			'object',
			'payment_intent',
			'tax_transaction_attempts',
		],
		properties: {
			calculation: {
				type: 'string',
				description:
					'The [Tax Calculation](https://docs.stripe.com/api/tax/calculations/object) that was included in PaymentIntent.',
				maxLength: 5000,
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
				enum: ['tax.association'],
			},
			payment_intent: {
				type: 'string',
				description:
					'The [PaymentIntent](https://docs.stripe.com/api/payment_intents/object) that this Tax Association is tracking.',
				maxLength: 5000,
			},
			tax_transaction_attempts: {
				type: 'array',
				nullable: true,
				description:
					'Information about the tax transactions linked to this payment intent',
				items: {
					$ref: 'tax_product_resource_tax_association_transaction_attempts',
				},
			},
		},
	}),
	'tax.calculation': () => ({
		type: 'object',
		description:
			'A Tax Calculation allows you to calculate the tax to collect from your customer. Related guide: [Calculate tax in your custom payment flow](https://docs.stripe.com/tax/custom)',
		required: [
			'amount_total',
			'currency',
			'customer',
			'customer_details',
			'expires_at',
			'id',
			'livemode',
			'object',
			'ship_from_details',
			'shipping_cost',
			'tax_amount_exclusive',
			'tax_amount_inclusive',
			'tax_breakdown',
			'tax_date',
		],
		properties: {
			amount_total: {
				type: 'integer',
				description:
					'Total amount after taxes in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).',
			},
			currency: {
				type: 'string',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				maxLength: 5000,
			},
			customer: {
				type: 'string',
				nullable: true,
				description:
					'The ID of an existing [Customer](https://docs.stripe.com/api/customers/object) used for the resource.',
				maxLength: 5000,
			},
			customer_details: { $ref: 'tax_product_resource_customer_details' },
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Timestamp of date at which the tax calculation will expire.',
			},
			id: {
				type: 'string',
				nullable: true,
				description: 'Unique identifier for the calculation.',
				maxLength: 5000,
			},
			line_items: {
				type: 'object',
				nullable: true,
				description: 'The list of items the customer is purchasing.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'tax.calculation_line_item' },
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
						pattern: '^/v1/tax/calculations/[^/]+/line_items',
					},
				},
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
				enum: ['tax.calculation'],
			},
			ship_from_details: {
				nullable: true,
				description:
					'The details of the ship from location, such as the address.',
				anyOf: [{ $ref: 'tax_product_resource_ship_from_details' }],
			},
			shipping_cost: {
				nullable: true,
				description: 'The shipping cost details for the calculation.',
				anyOf: [{ $ref: 'tax_product_resource_tax_calculation_shipping_cost' }],
			},
			tax_amount_exclusive: {
				type: 'integer',
				description:
					'The amount of tax to be collected on top of the line item prices.',
			},
			tax_amount_inclusive: {
				type: 'integer',
				description:
					'The amount of tax already included in the line item prices.',
			},
			tax_breakdown: {
				type: 'array',
				description:
					'Breakdown of individual tax amounts that add up to the total.',
				items: { $ref: 'tax_product_resource_tax_breakdown' },
			},
			tax_date: {
				type: 'integer',
				format: 'unix-time',
				description:
					"The calculation uses the tax rules and rates that are in effect at this timestamp. You can use a date up to 31 days in the past or up to 31 days in the future. If you use a future date, Stripe doesn't guarantee that the expected tax rules and rate being used match the actual rules and rate that will be in effect on that date. We deploy tax changes before their effective date, but not within a fixed window.",
			},
		},
	}),
	'tax.calculation_line_item': () => ({
		type: 'object',
		description:
			'A Tax Calculation Line Item represents a single item in a tax calculation.',
		required: [
			'amount',
			'amount_tax',
			'id',
			'livemode',
			'metadata',
			'object',
			'performance_location',
			'product',
			'quantity',
			'reference',
			'tax_behavior',
			'tax_code',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The line item amount in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units). If `tax_behavior=inclusive`, then this amount includes taxes. Otherwise, taxes were calculated on top of this amount.',
			},
			amount_tax: {
				type: 'integer',
				description:
					'The amount of tax calculated for this line item, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).',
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
				enum: ['tax.calculation_line_item'],
			},
			performance_location: {
				type: 'string',
				nullable: true,
				description:
					"Indicates the line item represents a performance where the venue location might determine the tax, not the customer address. Leave empty if the tax code doesn't require a tax location. If you provide this value for tax codes with an `optional` location requirement, it overrides the customer address.",
				maxLength: 5000,
			},
			product: {
				type: 'string',
				nullable: true,
				description:
					'The ID of an existing [Product](https://docs.stripe.com/api/products/object).',
				maxLength: 5000,
			},
			quantity: {
				type: 'integer',
				description:
					'The number of units of the item being purchased. For reversals, this is the quantity reversed.',
			},
			reference: {
				type: 'string',
				description: 'A custom identifier for this line item.',
				maxLength: 5000,
			},
			tax_behavior: {
				type: 'string',
				description:
					'Specifies whether the `amount` includes taxes. If `tax_behavior=inclusive`, then the amount includes taxes.',
				enum: ['exclusive', 'inclusive'],
			},
			tax_breakdown: {
				type: 'array',
				nullable: true,
				description: 'Detailed account of taxes relevant to this line item.',
				items: { $ref: 'tax_product_resource_line_item_tax_breakdown' },
			},
			tax_code: {
				type: 'string',
				description:
					'The [tax code](https://docs.stripe.com/tax/tax-categories) ID used for this resource.',
				maxLength: 5000,
			},
		},
	}),
	'tax.location': () => ({
		type: 'object',
		description:
			'Tax locations represent venues for services, tickets, or other product types.',
		required: ['address', 'description', 'id', 'livemode', 'object', 'type'],
		properties: {
			address: { $ref: 'address' },
			description: {
				type: 'string',
				nullable: true,
				description:
					'A descriptive text providing additional context about the tax location. This can include information about the venue, types of events held, services available, or any relevant details for better identification (for example, "A spacious auditorium suitable for large concerts and events.").',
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
				enum: ['tax.location'],
			},
			type: {
				type: 'string',
				description:
					'The type of tax location to be defined. Currently the only option is `performance`.',
				enum: ['performance'],
			},
		},
	}),
	'tax.registration': () => ({
		type: 'object',
		description:
			"A Tax `Registration` lets us know that your business is registered to collect tax on payments within a region, enabling you to [automatically collect tax](https://docs.stripe.com/tax). Stripe doesn't register on your behalf with the relevant authorities when you create a Tax `Registration` object. For more information on how to register to collect tax, see [our guide](https://docs.stripe.com/tax/registering). Related guide: [Using the Registrations API](https://docs.stripe.com/tax/registrations-api)",
		required: [
			'active_from',
			'country',
			'country_options',
			'created',
			'expires_at',
			'id',
			'livemode',
			'object',
			'status',
		],
		properties: {
			active_from: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the registration becomes active. Measured in seconds since the Unix epoch.',
			},
			country: {
				type: 'string',
				description:
					'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
				maxLength: 5000,
			},
			country_options: {
				$ref: 'tax_product_registrations_resource_country_options',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'If set, the registration stops being active at this time. If not set, the registration will be active indefinitely. Measured in seconds since the Unix epoch.',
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
				enum: ['tax.registration'],
			},
			status: {
				type: 'string',
				description:
					'The status of the registration. This field is present for convenience and can be deduced from `active_from` and `expires_at`.',
				enum: ['active', 'expired', 'scheduled'],
			},
		},
	}),
	'tax.settings': () => ({
		type: 'object',
		description:
			'You can use Tax `Settings` to manage configurations used by Stripe Tax calculations. Related guide: [Using the Settings API](https://docs.stripe.com/tax/settings-api)',
		required: [
			'defaults',
			'head_office',
			'livemode',
			'object',
			'status',
			'status_details',
		],
		properties: {
			defaults: { $ref: 'tax_product_resource_tax_settings_defaults' },
			head_office: {
				nullable: true,
				description: 'The place where your business is located.',
				anyOf: [{ $ref: 'tax_product_resource_tax_settings_head_office' }],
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
				enum: ['tax.settings'],
			},
			status: {
				type: 'string',
				description:
					"Whether these settings have the information Stripe Tax needs to calculate tax. It doesn't reflect whether your integration is ready to collect tax.",
				enum: ['active', 'pending'],
			},
			status_details: {
				$ref: 'tax_product_resource_tax_settings_status_details',
			},
		},
	}),
	'tax.transaction': () => ({
		type: 'object',
		description:
			'A Tax Transaction records the tax collected from or refunded to your customer. Related guide: [Calculate tax in your custom payment flow](https://docs.stripe.com/tax/custom#tax-transaction)',
		required: [
			'created',
			'currency',
			'customer',
			'customer_details',
			'id',
			'livemode',
			'metadata',
			'object',
			'posted_at',
			'reference',
			'reversal',
			'ship_from_details',
			'shipping_cost',
			'tax_date',
			'type',
		],
		properties: {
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
				type: 'string',
				nullable: true,
				description:
					'The ID of an existing [Customer](https://docs.stripe.com/api/customers/object) used for the resource.',
				maxLength: 5000,
			},
			customer_details: { $ref: 'tax_product_resource_customer_details' },
			id: {
				type: 'string',
				description: 'Unique identifier for the transaction.',
				maxLength: 5000,
			},
			line_items: {
				type: 'object',
				nullable: true,
				description: 'The tax collected or refunded, by line item.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'tax.transaction_line_item' },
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
						pattern: '^/v1/tax/transactions/[^/]+/line_items',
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
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['tax.transaction'],
			},
			posted_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The Unix timestamp representing when the tax liability is assumed or reduced.',
			},
			reference: {
				type: 'string',
				description: "A custom unique identifier, such as 'myOrder_123'.",
				maxLength: 5000,
			},
			reversal: {
				nullable: true,
				description:
					'If `type=reversal`, contains information about what was reversed.',
				anyOf: [
					{ $ref: 'tax_product_resource_tax_transaction_resource_reversal' },
				],
			},
			ship_from_details: {
				nullable: true,
				description:
					'The details of the ship from location, such as the address.',
				anyOf: [{ $ref: 'tax_product_resource_ship_from_details' }],
			},
			shipping_cost: {
				nullable: true,
				description: 'The shipping cost details for the transaction.',
				anyOf: [{ $ref: 'tax_product_resource_tax_transaction_shipping_cost' }],
			},
			tax_date: {
				type: 'integer',
				format: 'unix-time',
				description:
					"The calculation uses the tax rules and rates that are in effect at this timestamp. You can use a date up to 31 days in the past or up to 31 days in the future. If you use a future date, Stripe doesn't guarantee that the expected tax rules and rate being used match the actual rules and rate that will be in effect on that date. We deploy tax changes before their effective date, but not within a fixed window.",
			},
			type: {
				type: 'string',
				description:
					'If `reversal`, this transaction reverses an earlier transaction.',
				enum: ['reversal', 'transaction'],
			},
		},
	}),
	'tax.transaction_line_item': () => ({
		type: 'object',
		description:
			'A Tax Transaction Line Item represents an individual item in a Tax Transaction.',
		required: [
			'amount',
			'amount_tax',
			'id',
			'livemode',
			'metadata',
			'object',
			'product',
			'quantity',
			'reference',
			'reversal',
			'tax_behavior',
			'tax_code',
			'type',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The line item amount in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units). If `tax_behavior=inclusive`, then this amount includes taxes. Otherwise, taxes were calculated on top of this amount.',
			},
			amount_tax: {
				type: 'integer',
				description:
					'The amount of tax calculated for this line item, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).',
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
				enum: ['tax.transaction_line_item'],
			},
			product: {
				type: 'string',
				nullable: true,
				description:
					'The ID of an existing [Product](https://docs.stripe.com/api/products/object).',
				maxLength: 5000,
			},
			quantity: {
				type: 'integer',
				description:
					'The number of units of the item being purchased. For reversals, this is the quantity reversed.',
			},
			reference: {
				type: 'string',
				description:
					'A custom identifier for this line item in the transaction.',
				maxLength: 5000,
			},
			reversal: {
				nullable: true,
				description:
					'If `type=reversal`, contains information about what was reversed.',
				anyOf: [
					{
						$ref: 'tax_product_resource_tax_transaction_line_item_resource_reversal',
					},
				],
			},
			tax_behavior: {
				type: 'string',
				description:
					'Specifies whether the `amount` includes taxes. If `tax_behavior=inclusive`, then the amount includes taxes.',
				enum: ['exclusive', 'inclusive'],
			},
			tax_code: {
				type: 'string',
				description:
					'The [tax code](https://docs.stripe.com/tax/tax-categories) ID used for this resource.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description:
					'If `reversal`, this line item reverses an earlier transaction.',
				enum: ['reversal', 'transaction'],
			},
		},
	}),
	tax_code: () => ({
		type: 'object',
		description:
			'[Tax codes](https://stripe.com/docs/tax/tax-categories) classify goods and services for tax purposes.',
		required: ['description', 'id', 'name', 'object', 'requirements'],
		properties: {
			description: {
				type: 'string',
				description:
					'A detailed description of which types of products the tax code represents.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			name: {
				type: 'string',
				description: 'A short name for the tax code.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['tax_code'],
			},
			requirements: {
				nullable: true,
				description:
					'An object that describes more information about the tax location required for this tax code. Some tax codes require a [performance location](https://docs.stripe.com/tax/location-sales#required-versus-optional-performance-locations) to calculate tax correctly.',
				anyOf: [{ $ref: 'tax_code_requirements' }],
			},
		},
	}),
	tax_code_requirements: () => ({
		type: 'object',
		description: '',
		required: ['performance_location'],
		properties: {
			performance_location: {
				type: 'string',
				description:
					'Describes whether a performance location is required for a successful tax calculation with a tax code.',
				enum: ['optional', 'required'],
			},
		},
	}),
	tax_i_ds_owner: () => ({
		type: 'object',
		description: '',
		required: ['customer_account', 'type'],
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
				description: 'The account being referenced when `type` is `account`.',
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
				description:
					'The Connect Application being referenced when `type` is `application`.',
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
				description: 'The customer being referenced when `type` is `customer`.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'The Account representing the customer being referenced when `type` is `customer`.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description: 'Type of owner referenced.',
				enum: ['account', 'application', 'customer', 'self'],
			},
		},
	}),
	tax_id: () => ({
		type: 'object',
		description:
			'You can add one or multiple tax IDs to a [customer](https://docs.stripe.com/api/customers) or account. Customer and account tax IDs get displayed on related invoices and credit notes. Related guides: [Customer tax identification numbers](https://docs.stripe.com/billing/taxes/tax-ids), [Account tax IDs](https://docs.stripe.com/invoicing/connect#account-tax-ids)',
		required: [
			'country',
			'created',
			'customer',
			'customer_account',
			'id',
			'livemode',
			'object',
			'owner',
			'type',
			'value',
			'verification',
		],
		properties: {
			country: {
				type: 'string',
				nullable: true,
				description:
					'Two-letter ISO code representing the country of the tax ID.',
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
							'The expanded customer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'ID of the customer.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description: 'ID of the Account representing the customer.',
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
				enum: ['tax_id'],
			},
			owner: {
				nullable: true,
				description: 'The account or customer the tax ID belongs to.',
				anyOf: [{ $ref: 'tax_i_ds_owner' }],
			},
			type: {
				type: 'string',
				description:
					'Type of the tax ID, one of `ad_nrt`, `ae_trn`, `al_tin`, `am_tin`, `ao_tin`, `ar_cuit`, `au_abn`, `au_acn`, `au_arn`, `au_wpn`, `aw_tin`, `az_tin`, `ba_tin`, `bb_tin`, `bd_bin`, `bf_ifu`, `bg_uic`, `bh_vat`, `bj_ifu`, `bo_tin`, `br_cnpj`, `br_cpf`, `bs_tin`, `bw_vat`, `by_tin`, `ca_bn`, `ca_gst_hst`, `ca_pst_bc`, `ca_pst_mb`, `ca_pst_sk`, `ca_qst`, `cd_nif`, `ch_uid`, `ch_vat`, `ci_vat`, `cl_tin`, `cm_niu`, `cn_tin`, `co_nit`, `cr_tin`, `cv_nif`, `cz_dic`, `de_stn`, `do_rcn`, `ec_ruc`, `eg_tin`, `es_cif`, `et_tin`, `eu_oss_vat`, `eu_vat`, `fo_vat`, `fr_siren`, `fr_siret`, `fr_spi`,...',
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
				description: 'Value of the tax ID.',
				maxLength: 5000,
			},
			verification: {
				nullable: true,
				description: 'Tax ID verification information.',
				anyOf: [{ $ref: 'tax_id_verification' }],
			},
		},
	}),
	tax_id_verification: () => ({
		type: 'object',
		description: '',
		required: ['status', 'verified_address', 'verified_name'],
		properties: {
			status: {
				type: 'string',
				description:
					'Verification status, one of `pending`, `verified`, `unverified`, or `unavailable`.',
				enum: ['pending', 'unavailable', 'unverified', 'verified'],
			},
			verified_address: {
				type: 'string',
				nullable: true,
				description: 'Verified address.',
				maxLength: 5000,
			},
			verified_name: {
				type: 'string',
				nullable: true,
				description: 'Verified name.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_registrations_resource_country_options: () => ({
		type: 'object',
		description: '',
		properties: {
			ae: {
				$ref: 'tax_product_registrations_resource_country_options_default_inbound_goods',
			},
			al: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			am: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			ao: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			at: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			au: {
				$ref: 'tax_product_registrations_resource_country_options_default_inbound_goods',
			},
			aw: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			az: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			ba: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			bb: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			bd: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			be: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			bf: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			bg: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			bh: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			bj: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			bs: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			bw: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			by: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			ca: { $ref: 'tax_product_registrations_resource_country_options_canada' },
			cd: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			ch: {
				$ref: 'tax_product_registrations_resource_country_options_default_inbound_goods',
			},
			ci: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			cl: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			cm: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			co: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			cr: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			cv: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			cy: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			cz: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			de: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			dk: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			ec: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			ee: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			eg: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			es: { $ref: 'tax_product_registrations_resource_country_options_spain' },
			et: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			fi: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			fr: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			gb: {
				$ref: 'tax_product_registrations_resource_country_options_default_inbound_goods',
			},
			ge: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			gh: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			gn: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			gr: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			hr: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			hu: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			id: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			ie: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			in: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			is: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			it: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			jp: {
				$ref: 'tax_product_registrations_resource_country_options_default_inbound_goods',
			},
			ke: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			kg: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			kh: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			kr: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			kz: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			la: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			lk: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			lt: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			lu: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			lv: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			ma: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			md: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			me: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			mk: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			mr: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			mt: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			mu: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			mx: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			my: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			ng: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			nl: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			no: {
				$ref: 'tax_product_registrations_resource_country_options_default_inbound_goods',
			},
			np: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			nz: {
				$ref: 'tax_product_registrations_resource_country_options_default_inbound_goods',
			},
			om: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			pe: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			ph: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			pl: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			pt: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			ro: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			rs: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			ru: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			sa: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			se: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			sg: {
				$ref: 'tax_product_registrations_resource_country_options_default_inbound_goods',
			},
			si: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			sk: { $ref: 'tax_product_registrations_resource_country_options_europe' },
			sn: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			sr: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			th: {
				$ref: 'tax_product_registrations_resource_country_options_thailand',
			},
			tj: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			tr: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			tw: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			tz: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			ua: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			ug: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			us: {
				$ref: 'tax_product_registrations_resource_country_options_united_states',
			},
			uy: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			uz: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			vn: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			za: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
			zm: {
				$ref: 'tax_product_registrations_resource_country_options_simplified',
			},
			zw: {
				$ref: 'tax_product_registrations_resource_country_options_default',
			},
		},
	}),
	tax_product_registrations_resource_country_options_ca_province_standard:
		() => ({
			type: 'object',
			description: '',
			required: ['province'],
			properties: {
				province: {
					type: 'string',
					description:
						'Two-letter CA province code ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
					maxLength: 5000,
				},
			},
		}),
	tax_product_registrations_resource_country_options_canada: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			province_standard: {
				$ref: 'tax_product_registrations_resource_country_options_ca_province_standard',
			},
			type: {
				type: 'string',
				description: 'Type of registration in Canada.',
				enum: ['province_standard', 'simplified', 'standard'],
			},
		},
	}),
	tax_product_registrations_resource_country_options_default: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Type of registration in `country`.',
				enum: ['standard'],
			},
		},
	}),
	tax_product_registrations_resource_country_options_default_inbound_goods:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				standard: {
					$ref: 'tax_product_registrations_resource_country_options_default_standard',
				},
				type: {
					type: 'string',
					description: 'Type of registration in `country`.',
					enum: ['standard'],
				},
			},
		}),
	tax_product_registrations_resource_country_options_default_standard: () => ({
		type: 'object',
		description: '',
		required: ['place_of_supply_scheme'],
		properties: {
			place_of_supply_scheme: {
				type: 'string',
				description:
					'Place of supply scheme used in an Default standard registration.',
				enum: ['inbound_goods', 'standard'],
			},
		},
	}),
	tax_product_registrations_resource_country_options_eu_standard: () => ({
		type: 'object',
		description: '',
		required: ['place_of_supply_scheme'],
		properties: {
			place_of_supply_scheme: {
				type: 'string',
				description:
					'Place of supply scheme used in an EU standard registration.',
				enum: ['inbound_goods', 'small_seller', 'standard'],
			},
		},
	}),
	tax_product_registrations_resource_country_options_europe: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			standard: {
				$ref: 'tax_product_registrations_resource_country_options_eu_standard',
			},
			type: {
				type: 'string',
				description: 'Type of registration in an EU country.',
				enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
			},
		},
	}),
	tax_product_registrations_resource_country_options_igic: () => ({
		type: 'object',
		description: '',
		required: ['place_of_supply_scheme'],
		properties: {
			place_of_supply_scheme: {
				type: 'string',
				description: 'Place of supply scheme used in an IGIC registration.',
				enum: ['inbound_goods', 'standard'],
			},
		},
	}),
	tax_product_registrations_resource_country_options_simplified: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Type of registration in `country`.',
				enum: ['simplified'],
			},
		},
	}),
	tax_product_registrations_resource_country_options_spain: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			igic: { $ref: 'tax_product_registrations_resource_country_options_igic' },
			standard: {
				$ref: 'tax_product_registrations_resource_country_options_eu_standard',
			},
			type: {
				type: 'string',
				description: 'Type of registration in ES.',
				enum: ['igic', 'ioss', 'oss_non_union', 'oss_union', 'standard'],
			},
		},
	}),
	tax_product_registrations_resource_country_options_thailand: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description: 'Type of registration in `country`.',
				enum: ['simplified'],
			},
		},
	}),
	tax_product_registrations_resource_country_options_united_states: () => ({
		type: 'object',
		description: '',
		required: ['state', 'type'],
		properties: {
			admissions_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_admissions_tax',
			},
			attendance_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_attendance_tax',
			},
			entertainment_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_entertainment_tax',
			},
			gross_receipts_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_gross_receipts_tax',
			},
			hospitality_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_hospitality_tax',
			},
			local_amusement_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_local_amusement_tax',
			},
			local_lease_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_local_lease_tax',
			},
			luxury_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_luxury_tax',
			},
			mass_transit_parking_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_mass_transit_parking_tax',
			},
			parking_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_parking_tax',
			},
			resort_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_resort_tax',
			},
			state: {
				type: 'string',
				description:
					'Two-letter US state code ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
				maxLength: 5000,
			},
			state_sales_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_state_sales_tax',
			},
			tourism_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_tourism_tax',
			},
			type: {
				type: 'string',
				description: 'Type of registration in the US.',
				enum: [
					'admissions_tax',
					'attendance_tax',
					'digital_excise_tax',
					'entertainment_tax',
					'gross_receipts_tax',
					'hospitality_tax',
					'local_amusement_tax',
					'local_lease_tax',
					'luxury_tax',
					'mass_transit_parking_tax',
					'parking_tax',
					'resort_tax',
					'state_communications_tax',
					'state_retail_delivery_fee',
					'state_sales_tax',
					'tourism_tax',
					'utility_users_tax',
				],
			},
			utility_users_tax: {
				$ref: 'tax_product_registrations_resource_country_options_us_utility_users_tax',
			},
		},
	}),
	tax_product_registrations_resource_country_options_us_admissions_tax: () => ({
		type: 'object',
		description: '',
		required: ['jurisdiction'],
		properties: {
			jurisdiction: {
				type: 'string',
				description:
					'A [jurisdiction code](https://docs.stripe.com/tax/registering?type=admissions_tax#registration-types) representing the local jurisdiction.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_registrations_resource_country_options_us_attendance_tax: () => ({
		type: 'object',
		description: '',
		required: ['jurisdiction'],
		properties: {
			jurisdiction: {
				type: 'string',
				description:
					'A [jurisdiction code](https://docs.stripe.com/tax/registering?type=attendance_tax#registration-types) representing the local jurisdiction.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_registrations_resource_country_options_us_entertainment_tax:
		() => ({
			type: 'object',
			description: '',
			required: ['jurisdiction'],
			properties: {
				jurisdiction: {
					type: 'string',
					description:
						'A [jurisdiction code](https://docs.stripe.com/tax/registering?type=entertainment_tax#registration-types) representing the local jurisdiction.',
					maxLength: 5000,
				},
			},
		}),
	tax_product_registrations_resource_country_options_us_gross_receipts_tax:
		() => ({
			type: 'object',
			description: '',
			required: ['jurisdiction'],
			properties: {
				jurisdiction: {
					type: 'string',
					description:
						'A [jurisdiction code](https://docs.stripe.com/tax/registering?type=gross_receipts_tax#registration-types) representing the local jurisdiction.',
					maxLength: 5000,
				},
			},
		}),
	tax_product_registrations_resource_country_options_us_hospitality_tax:
		() => ({
			type: 'object',
			description: '',
			required: ['jurisdiction'],
			properties: {
				jurisdiction: {
					type: 'string',
					description:
						'A [jurisdiction code](https://docs.stripe.com/tax/registering?type=hospitality_tax#registration-types) representing the local jurisdiction.',
					maxLength: 5000,
				},
			},
		}),
	tax_product_registrations_resource_country_options_us_local_amusement_tax:
		() => ({
			type: 'object',
			description: '',
			required: ['jurisdiction'],
			properties: {
				jurisdiction: {
					type: 'string',
					description:
						'A [FIPS code](https://www.census.gov/library/reference/code-lists/ansi.html) representing the local jurisdiction.',
					maxLength: 5000,
				},
			},
		}),
	tax_product_registrations_resource_country_options_us_local_lease_tax:
		() => ({
			type: 'object',
			description: '',
			required: ['jurisdiction'],
			properties: {
				jurisdiction: {
					type: 'string',
					description:
						'A [FIPS code](https://www.census.gov/library/reference/code-lists/ansi.html) representing the local jurisdiction.',
					maxLength: 5000,
				},
			},
		}),
	tax_product_registrations_resource_country_options_us_luxury_tax: () => ({
		type: 'object',
		description: '',
		required: ['jurisdiction'],
		properties: {
			jurisdiction: {
				type: 'string',
				description:
					'A [jurisdiction code](https://docs.stripe.com/tax/registering?type=luxury_tax#registration-types) representing the local jurisdiction.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_registrations_resource_country_options_us_mass_transit_parking_tax:
		() => ({
			type: 'object',
			description: '',
			required: ['jurisdiction'],
			properties: {
				jurisdiction: {
					type: 'string',
					description:
						'A [jurisdiction code](https://docs.stripe.com/tax/registering?type=mass_transit_parking_tax#registration-types) representing the local jurisdiction.',
					maxLength: 5000,
				},
			},
		}),
	tax_product_registrations_resource_country_options_us_parking_tax: () => ({
		type: 'object',
		description: '',
		required: ['jurisdiction'],
		properties: {
			jurisdiction: {
				type: 'string',
				description:
					'A [jurisdiction code](https://docs.stripe.com/tax/registering?type=parking_tax#registration-types) representing the local jurisdiction.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_registrations_resource_country_options_us_resort_tax: () => ({
		type: 'object',
		description: '',
		required: ['jurisdiction'],
		properties: {
			jurisdiction: {
				type: 'string',
				description:
					'A [jurisdiction code](https://docs.stripe.com/tax/registering?type=resort_tax#registration-types) representing the local jurisdiction.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_registrations_resource_country_options_us_state_sales_tax:
		() => ({
			type: 'object',
			description: '',
			properties: {
				elections: {
					type: 'array',
					description: 'Elections for the state sales tax registration.',
					items: {
						$ref: 'tax_product_registrations_resource_country_options_us_state_sales_tax_election',
					},
				},
			},
		}),
	tax_product_registrations_resource_country_options_us_state_sales_tax_election:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				jurisdiction: {
					type: 'string',
					description:
						'A [FIPS code](https://www.census.gov/library/reference/code-lists/ansi.html) representing the local jurisdiction.',
					maxLength: 5000,
				},
				type: {
					type: 'string',
					description:
						'The type of the election for the state sales tax registration.',
					enum: [
						'local_use_tax',
						'simplified_sellers_use_tax',
						'single_local_use_tax',
					],
				},
			},
		}),
	tax_product_registrations_resource_country_options_us_tourism_tax: () => ({
		type: 'object',
		description: '',
		required: ['jurisdiction'],
		properties: {
			jurisdiction: {
				type: 'string',
				description:
					'A [jurisdiction code](https://docs.stripe.com/tax/registering?type=tourism_tax#registration-types) representing the local jurisdiction.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_registrations_resource_country_options_us_utility_users_tax:
		() => ({
			type: 'object',
			description: '',
			required: ['jurisdiction'],
			properties: {
				jurisdiction: {
					type: 'string',
					description:
						'A [jurisdiction code](https://docs.stripe.com/tax/registering?type=utility_users_tax#registration-types) representing the local jurisdiction.',
					maxLength: 5000,
				},
			},
		}),
	tax_product_resource_customer_details: () => ({
		type: 'object',
		description: '',
		required: [
			'address',
			'address_source',
			'ip_address',
			'tax_ids',
			'taxability_override',
		],
		properties: {
			address: {
				nullable: true,
				description:
					"The customer's postal address (for example, home or business location).",
				anyOf: [{ $ref: 'tax_product_resource_postal_address' }],
			},
			address_source: {
				type: 'string',
				nullable: true,
				description: 'The type of customer address provided.',
				enum: ['billing', 'shipping'],
			},
			ip_address: {
				type: 'string',
				nullable: true,
				description: "The customer's IP address (IPv4 or IPv6).",
				maxLength: 5000,
			},
			tax_ids: {
				type: 'array',
				description: "The customer's tax IDs (for example, EU VAT numbers).",
				items: {
					$ref: 'tax_product_resource_customer_details_resource_tax_id',
				},
			},
			taxability_override: {
				type: 'string',
				description: 'The taxability override used for taxation.',
				enum: ['customer_exempt', 'none', 'reverse_charge'],
			},
		},
	}),
	tax_product_resource_customer_details_resource_tax_id: () => ({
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
				description: 'The value of the tax ID.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_resource_jurisdiction: () => ({
		type: 'object',
		description: '',
		required: ['country', 'display_name', 'level', 'state'],
		properties: {
			country: {
				type: 'string',
				description:
					'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
				maxLength: 5000,
			},
			display_name: {
				type: 'string',
				description:
					'A human-readable name for the jurisdiction imposing the tax.',
				maxLength: 5000,
			},
			level: {
				type: 'string',
				description:
					'Indicates the level of the jurisdiction imposing the tax.',
				enum: ['city', 'country', 'county', 'district', 'state'],
			},
			state: {
				type: 'string',
				nullable: true,
				description:
					'[ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2), without country prefix. For example, "NY" for New York, United States.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_resource_line_item_tax_breakdown: () => ({
		type: 'object',
		description: '',
		required: [
			'amount',
			'jurisdiction',
			'sourcing',
			'tax_rate_details',
			'taxability_reason',
			'taxable_amount',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The amount of tax, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).',
			},
			jurisdiction: { $ref: 'tax_product_resource_jurisdiction' },
			sourcing: {
				type: 'string',
				description:
					"Indicates whether the jurisdiction was determined by the origin (merchant's address) or destination (customer's address).",
				enum: ['destination', 'origin', 'performance'],
			},
			tax_rate_details: {
				nullable: true,
				description:
					'Details regarding the rate for this tax. This field will be `null` when the tax is not imposed, for example if the product is exempt from tax.',
				anyOf: [{ $ref: 'tax_product_resource_line_item_tax_rate_details' }],
			},
			taxability_reason: {
				type: 'string',
				description:
					'The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.',
				enum: [
					'customer_exempt',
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
				description:
					'The amount on which tax is calculated, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).',
			},
		},
	}),
	tax_product_resource_line_item_tax_rate_details: () => ({
		type: 'object',
		description: '',
		required: ['display_name', 'percentage_decimal', 'tax_type'],
		properties: {
			display_name: {
				type: 'string',
				description:
					'A localized display name for tax type, intended to be human-readable. For example, "Local Sales and Use Tax", "Value-added tax (VAT)", or "Umsatzsteuer (USt.)".',
				maxLength: 5000,
			},
			percentage_decimal: {
				type: 'string',
				description:
					'The tax rate percentage as a string. For example, 8.5% is represented as "8.5".',
				maxLength: 5000,
			},
			tax_type: {
				type: 'string',
				description: 'The tax type, such as `vat` or `sales_tax`.',
				enum: [
					'admissions_tax',
					'amusement_tax',
					'attendance_tax',
					'communications_tax',
					'digital_excise_tax',
					'entertainment_tax',
					'get_fund',
					'gross_receipts_tax',
					'gst',
					'hospitality_tax',
					'hst',
					'igst',
					'jct',
					'lease_tax',
					'luxury_tax',
					'mass_transit_parking_tax',
					'nhil',
					'parking_tax',
					'pst',
					'qst',
					'recycling_fee',
					'resort_tax',
					'retail_delivery_fee',
					'rst',
					'sales_tax',
					'service_tax',
					'tourism_tax',
					'utility_users_tax',
					'vat',
				],
			},
		},
	}),
	tax_product_resource_postal_address: () => ({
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
					'State/province as an [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) subdivision code, without country prefix, such as "NY" or "TX".',
				maxLength: 5000,
			},
		},
	}),
	tax_product_resource_ship_from_details: () => ({
		type: 'object',
		description: '',
		required: ['address'],
		properties: { address: { $ref: 'tax_product_resource_postal_address' } },
	}),
	tax_product_resource_tax_association_transaction_attempts: () => ({
		type: 'object',
		description: '',
		required: ['source', 'status'],
		properties: {
			committed: {
				$ref: 'tax_product_resource_tax_association_transaction_attempts_resource_committed',
			},
			errored: {
				$ref: 'tax_product_resource_tax_association_transaction_attempts_resource_errored',
			},
			source: {
				type: 'string',
				description:
					'The source of the tax transaction attempt. This is either a refund or a payment intent.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'The status of the transaction attempt. This can be `errored` or `committed`.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_resource_tax_association_transaction_attempts_resource_committed:
		() => ({
			type: 'object',
			description: '',
			required: ['transaction'],
			properties: {
				transaction: {
					type: 'string',
					description:
						'The [Tax Transaction](https://docs.stripe.com/api/tax/transaction/object)',
					maxLength: 5000,
				},
			},
		}),
	tax_product_resource_tax_association_transaction_attempts_resource_errored:
		() => ({
			type: 'object',
			description: '',
			required: ['reason'],
			properties: {
				reason: {
					type: 'string',
					description: "Details on why we couldn't commit the tax transaction.",
					enum: [
						'another_payment_associated_with_calculation',
						'calculation_expired',
						'currency_mismatch',
						'original_transaction_voided',
						'unique_reference_violation',
					],
				},
			},
		}),
	tax_product_resource_tax_breakdown: () => ({
		type: 'object',
		description: '',
		required: [
			'amount',
			'inclusive',
			'tax_rate_details',
			'taxability_reason',
			'taxable_amount',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The amount of tax, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).',
			},
			inclusive: {
				type: 'boolean',
				description:
					'Specifies whether the tax amount is included in the line item amount.',
			},
			tax_rate_details: { $ref: 'tax_product_resource_tax_rate_details' },
			taxability_reason: {
				type: 'string',
				description:
					'The reasoning behind this tax, for example, if the product is tax exempt. We might extend the possible values for this field to support new tax rules.',
				enum: [
					'customer_exempt',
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
				description:
					'The amount on which tax is calculated, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).',
			},
		},
	}),
	tax_product_resource_tax_calculation_shipping_cost: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'amount_tax', 'tax_behavior', 'tax_code'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The shipping amount in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units). If `tax_behavior=inclusive`, then this amount includes taxes. Otherwise, taxes were calculated on top of this amount.',
			},
			amount_tax: {
				type: 'integer',
				description:
					'The amount of tax calculated for shipping, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).',
			},
			shipping_rate: {
				type: 'string',
				description:
					'The ID of an existing [ShippingRate](https://docs.stripe.com/api/shipping_rates/object).',
				maxLength: 5000,
			},
			tax_behavior: {
				type: 'string',
				description:
					'Specifies whether the `amount` includes taxes. If `tax_behavior=inclusive`, then the amount includes taxes.',
				enum: ['exclusive', 'inclusive'],
			},
			tax_breakdown: {
				type: 'array',
				description: 'Detailed account of taxes relevant to shipping cost.',
				items: { $ref: 'tax_product_resource_line_item_tax_breakdown' },
			},
			tax_code: {
				type: 'string',
				description:
					'The [tax code](https://docs.stripe.com/tax/tax-categories) ID used for shipping.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_resource_tax_rate_details: () => ({
		type: 'object',
		description: '',
		required: [
			'country',
			'flat_amount',
			'percentage_decimal',
			'rate_type',
			'state',
			'tax_type',
		],
		properties: {
			country: {
				type: 'string',
				nullable: true,
				description:
					'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
				maxLength: 5000,
			},
			flat_amount: {
				nullable: true,
				description:
					'The amount of the tax rate when the `rate_type` is `flat_amount`. Tax rates with `rate_type` `percentage` can vary based on the transaction, resulting in this field being `null`. This field exposes the amount and currency of the flat tax rate.',
				anyOf: [{ $ref: 'tax_rate_flat_amount' }],
			},
			percentage_decimal: {
				type: 'string',
				description:
					'The tax rate percentage as a string. For example, 8.5% is represented as `"8.5"`.',
				maxLength: 5000,
			},
			rate_type: {
				type: 'string',
				nullable: true,
				description:
					'Indicates the type of tax rate applied to the taxable amount. This value can be `null` when no tax applies to the location. This field is only present for TaxRates created by Stripe Tax.',
				enum: ['flat_amount', 'percentage'],
			},
			state: {
				type: 'string',
				nullable: true,
				description:
					'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
				maxLength: 5000,
			},
			tax_type: {
				type: 'string',
				nullable: true,
				description: 'The tax type, such as `vat` or `sales_tax`.',
				enum: [
					'admissions_tax',
					'amusement_tax',
					'attendance_tax',
					'communications_tax',
					'digital_excise_tax',
					'entertainment_tax',
					'get_fund',
					'gross_receipts_tax',
					'gst',
					'hospitality_tax',
					'hst',
					'igst',
					'jct',
					'lease_tax',
					'luxury_tax',
					'mass_transit_parking_tax',
					'nhil',
					'parking_tax',
					'pst',
					'qst',
					'recycling_fee',
					'resort_tax',
					'retail_delivery_fee',
					'rst',
					'sales_tax',
					'service_tax',
					'tourism_tax',
					'utility_users_tax',
					'vat',
				],
			},
		},
	}),
	tax_product_resource_tax_settings_defaults: () => ({
		type: 'object',
		description: '',
		required: ['provider', 'tax_behavior', 'tax_code'],
		properties: {
			provider: {
				type: 'string',
				description:
					'The tax calculation provider this account uses. Defaults to `stripe` when not using a [third-party provider](https://docs.stripe.com/tax/third-party-apps).',
				enum: ['anrok', 'avalara', 'sphere', 'stripe'],
			},
			tax_behavior: {
				type: 'string',
				nullable: true,
				description:
					"Default [tax behavior](https://stripe.com/docs/tax/products-prices-tax-categories-tax-behavior#tax-behavior) used to specify whether the price is considered inclusive of taxes or exclusive of taxes. If the item's price has a tax behavior set, it will take precedence over the default tax behavior.",
				enum: ['exclusive', 'inclusive', 'inferred_by_currency'],
			},
			tax_code: {
				type: 'string',
				nullable: true,
				description:
					'Default [tax code](https://stripe.com/docs/tax/tax-categories) used to classify your products and prices.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_resource_tax_settings_head_office: () => ({
		type: 'object',
		description: '',
		required: ['address'],
		properties: { address: { $ref: 'address' } },
	}),
	tax_product_resource_tax_settings_status_details: () => ({
		type: 'object',
		description: '',
		properties: {
			active: {
				$ref: 'tax_product_resource_tax_settings_status_details_resource_active',
			},
			pending: {
				$ref: 'tax_product_resource_tax_settings_status_details_resource_pending',
			},
		},
	}),
	tax_product_resource_tax_settings_status_details_resource_active: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	tax_product_resource_tax_settings_status_details_resource_pending: () => ({
		type: 'object',
		description: '',
		required: ['missing_fields'],
		properties: {
			missing_fields: {
				type: 'array',
				nullable: true,
				description:
					"The list of missing fields that are required to perform calculations. It includes the entry `head_office` when the status is `pending`. It is recommended to set the optional values even if they aren't listed as required for calculating taxes. Calculations can fail if missing fields aren't explicitly provided on every call.",
				items: { type: 'string', maxLength: 5000 },
			},
		},
	}),
	tax_product_resource_tax_transaction_line_item_resource_reversal: () => ({
		type: 'object',
		description: '',
		required: ['original_line_item'],
		properties: {
			original_line_item: {
				type: 'string',
				description:
					'The `id` of the line item to reverse in the original transaction.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_resource_tax_transaction_resource_reversal: () => ({
		type: 'object',
		description: '',
		required: ['original_transaction'],
		properties: {
			original_transaction: {
				type: 'string',
				nullable: true,
				description: 'The `id` of the reversed `Transaction` object.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_resource_tax_transaction_shipping_cost: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'amount_tax', 'tax_behavior', 'tax_code'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The shipping amount in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units). If `tax_behavior=inclusive`, then this amount includes taxes. Otherwise, taxes were calculated on top of this amount.',
			},
			amount_tax: {
				type: 'integer',
				description:
					'The amount of tax calculated for shipping, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).',
			},
			shipping_rate: {
				type: 'string',
				description:
					'The ID of an existing [ShippingRate](https://docs.stripe.com/api/shipping_rates/object).',
				maxLength: 5000,
			},
			tax_behavior: {
				type: 'string',
				description:
					'Specifies whether the `amount` includes taxes. If `tax_behavior=inclusive`, then the amount includes taxes.',
				enum: ['exclusive', 'inclusive'],
			},
			tax_breakdown: {
				type: 'array',
				description:
					'Detailed account of taxes relevant to shipping cost. (It is not populated for the transaction resource object and will be removed in the next API version.)',
				items: { $ref: 'tax_product_resource_line_item_tax_breakdown' },
			},
			tax_code: {
				type: 'string',
				description:
					'The [tax code](https://docs.stripe.com/tax/tax-categories) ID used for shipping.',
				maxLength: 5000,
			},
		},
	}),
	tax_product_tax_details_resource_tax_details: () => ({
		type: 'object',
		description:
			'Tax details contains information about the data that was used to calculate taxes.',
		required: ['performance_location', 'tax_code'],
		properties: {
			performance_location: {
				type: 'string',
				nullable: true,
				description:
					'The ID of a tax location with type `performance`, representing where the performance takes place.',
				maxLength: 5000,
			},
			tax_code: {
				type: 'string',
				nullable: true,
				description:
					'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
				maxLength: 5000,
			},
		},
	}),
};
