// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData3: Record<string, () => unknown> = {
	event: () => ({
		type: 'object',
		description:
			"Snapshot events allow you to track and react to activity in your Stripe integration. When the state of another API resource changes, Stripe creates an `Event` object that contains all the relevant information associated with that action, including the affected API resource. For example, a successful payment triggers a `charge.succeeded` event, which contains the `Charge` in the event's data property. Some actions trigger multiple events. For example, if you create a new subscription for a customer, it triggers both a `customer.subscription.created` event and a `charge.succeeded` event....",
		required: [
			'api_version',
			'created',
			'data',
			'id',
			'livemode',
			'object',
			'pending_webhooks',
			'request',
			'type',
		],
		properties: {
			account: {
				type: 'string',
				description: 'The connected account that originates the event.',
				maxLength: 5000,
			},
			api_version: {
				type: 'string',
				nullable: true,
				description:
					'The Stripe API version used to render `data` when the event was created. The contents of `data` never change, so this value remains static regardless of the API version currently in use. This property is populated only for events created on or after October 31, 2014.',
				maxLength: 5000,
			},
			context: {
				type: 'string',
				description:
					'Authentication context needed to fetch the event or related object.',
				maxLength: 5000,
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			data: { $ref: 'notification_event_data' },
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
				enum: ['event'],
			},
			pending_webhooks: {
				type: 'integer',
				description:
					"Number of webhooks that haven't been successfully delivered (for example, to return a 20x response). This count can include deliveries to endpoints that belong to Connect platforms or apps with access to your account. These endpoints don't appear when you list your account's webhook endpoints or event destinations. To see the delivery status for each endpoint, view the event in [Workbench](https://docs.stripe.com/workbench/overview#events).",
			},
			request: {
				nullable: true,
				description: 'Information on the API request that triggers the event.',
				anyOf: [{ $ref: 'notification_event_request' }],
			},
			type: {
				type: 'string',
				description:
					'Description of the event (for example, `invoice.created` or `charge.refunded`).',
				enum: [
					'account.application.authorized',
					'account.application.deauthorized',
					'account.external_account.created',
					'account.external_account.deleted',
					'account.external_account.updated',
					'account.updated',
					'application_fee.created',
					'application_fee.refund.updated',
					'application_fee.refunded',
					'apps.install.created',
					'apps.install.deleted',
					'apps.install.updated',
					'balance.available',
					'balance_settings.updated',
					'billing.alert.triggered',
					'billing.credit_balance_transaction.created',
					'billing.credit_grant.created',
					'billing.credit_grant.updated',
					'billing.meter.created',
					'billing.meter.deactivated',
					'billing.meter.reactivated',
					'billing.meter.updated',
					'billing_portal.configuration.created',
					'billing_portal.configuration.updated',
					'billing_portal.session.created',
					'capability.updated',
					'cash_balance.funds_available',
					'charge.captured',
					'charge.dispute.closed',
					'charge.dispute.created',
					'charge.dispute.funds_reinstated',
					'charge.dispute.funds_withdrawn',
					'charge.dispute.updated',
					'charge.expired',
					'charge.failed',
					'charge.pending',
					'charge.refund.updated',
					'charge.refunded',
					'charge.succeeded',
					'charge.updated',
					'checkout.session.async_payment_failed',
					'checkout.session.async_payment_succeeded',
					'checkout.session.completed',
					'checkout.session.expired',
					'climate.order.canceled',
					'climate.order.created',
					'climate.order.delayed',
					'climate.order.delivered',
					'climate.order.product_substituted',
					'climate.product.created',
					'climate.product.pricing_updated',
					'coupon.created',
					'coupon.deleted',
					'coupon.updated',
					'credit_note.created',
					'credit_note.updated',
					'credit_note.voided',
					'customer.created',
					'customer.deleted',
					'customer.discount.created',
					'customer.discount.deleted',
					'customer.discount.updated',
					'customer.source.created',
					'customer.source.deleted',
					'customer.source.expiring',
					'customer.source.updated',
					'customer.subscription.created',
					'customer.subscription.deleted',
					'customer.subscription.paused',
					'customer.subscription.pending_update_applied',
					'customer.subscription.pending_update_expired',
					'customer.subscription.resumed',
					'customer.subscription.trial_will_end',
					'customer.subscription.updated',
					'customer.tax_id.created',
					'customer.tax_id.deleted',
					'customer.tax_id.updated',
					'customer.updated',
					'customer_cash_balance_transaction.created',
					'entitlements.active_entitlement_summary.updated',
					'file.created',
					'financial_connections.account.account_numbers_updated',
					'financial_connections.account.created',
					'financial_connections.account.deactivated',
					'financial_connections.account.disconnected',
					'financial_connections.account.expected_deactivation_date_updated',
					'financial_connections.account.reactivated',
					'financial_connections.account.refreshed_balance',
					'financial_connections.account.refreshed_ownership',
					'financial_connections.account.refreshed_transactions',
					'financial_connections.account.supported_payment_method_types_updated',
					'financial_connections.account.upcoming_account_number_expiry',
					'financial_connections.account.upcoming_deactivation',
					'financial_connections.authorization.expected_deactivation_date_updated',
					'financial_connections.authorization.upcoming_deactivation',
					'identity.verification_session.canceled',
					'identity.verification_session.created',
					'identity.verification_session.processing',
					'identity.verification_session.redacted',
					'identity.verification_session.requires_input',
					'identity.verification_session.verified',
					'invoice.created',
					'invoice.deleted',
					'invoice.finalization_failed',
					'invoice.finalized',
					'invoice.marked_uncollectible',
					'invoice.overdue',
					'invoice.overpaid',
					'invoice.paid',
					'invoice.payment_action_required',
					'invoice.payment_attempt_required',
					'invoice.payment_failed',
					'invoice.payment_succeeded',
					'invoice.sent',
					'invoice.upcoming',
					'invoice.updated',
					'invoice.voided',
					'invoice.will_be_due',
					'invoice_payment.paid',
					'invoiceitem.created',
					'invoiceitem.deleted',
					'issuing_authorization.created',
					'issuing_authorization.request',
					'issuing_authorization.updated',
					'issuing_card.created',
					'issuing_card.updated',
					'issuing_cardholder.created',
					'issuing_cardholder.updated',
					'issuing_dispute.closed',
					'issuing_dispute.created',
					'issuing_dispute.funds_reinstated',
					'issuing_dispute.funds_rescinded',
					'issuing_dispute.submitted',
					'issuing_dispute.updated',
					'issuing_personalization_design.activated',
					'issuing_personalization_design.deactivated',
					'issuing_personalization_design.rejected',
					'issuing_personalization_design.updated',
					'issuing_token.created',
					'issuing_token.updated',
					'issuing_transaction.created',
					'issuing_transaction.purchase_details_receipt_updated',
					'issuing_transaction.updated',
					'mandate.updated',
					'payment_intent.amount_capturable_updated',
					'payment_intent.canceled',
					'payment_intent.created',
					'payment_intent.partially_funded',
					'payment_intent.payment_failed',
					'payment_intent.processing',
					'payment_intent.requires_action',
					'payment_intent.succeeded',
					'payment_link.created',
					'payment_link.updated',
					'payment_method.attached',
					'payment_method.automatically_updated',
					'payment_method.detached',
					'payment_method.updated',
					'payout.canceled',
					'payout.created',
					'payout.failed',
					'payout.paid',
					'payout.reconciliation_completed',
					'payout.updated',
					'person.created',
					'person.deleted',
					'person.updated',
					'plan.created',
					'plan.deleted',
					'plan.updated',
					'price.created',
					'price.deleted',
					'price.updated',
					'product.created',
					'product.deleted',
					'product.updated',
					'promotion_code.created',
					'promotion_code.updated',
					'quote.accepted',
					'quote.canceled',
					'quote.created',
					'quote.finalized',
					'radar.early_fraud_warning.created',
					'radar.early_fraud_warning.updated',
					'refund.created',
					'refund.failed',
					'refund.updated',
					'reporting.report_run.failed',
					'reporting.report_run.succeeded',
					'reporting.report_type.updated',
					'reserve.hold.created',
					'reserve.hold.updated',
					'reserve.plan.created',
					'reserve.plan.disabled',
					'reserve.plan.expired',
					'reserve.plan.updated',
					'reserve.release.created',
					'review.closed',
					'review.opened',
					'setup_intent.canceled',
					'setup_intent.created',
					'setup_intent.requires_action',
					'setup_intent.setup_failed',
					'setup_intent.succeeded',
					'sigma.scheduled_query_run.created',
					'source.canceled',
					'source.chargeable',
					'source.failed',
					'source.mandate_notification',
					'source.refund_attributes_required',
					'source.transaction.created',
					'source.transaction.updated',
					'subscription_schedule.aborted',
					'subscription_schedule.canceled',
					'subscription_schedule.completed',
					'subscription_schedule.created',
					'subscription_schedule.expiring',
					'subscription_schedule.released',
					'subscription_schedule.updated',
					'tax.settings.updated',
					'tax_rate.created',
					'tax_rate.updated',
					'terminal.reader.action_failed',
					'terminal.reader.action_succeeded',
					'terminal.reader.action_updated',
					'test_helpers.test_clock.advancing',
					'test_helpers.test_clock.created',
					'test_helpers.test_clock.deleted',
					'test_helpers.test_clock.internal_failure',
					'test_helpers.test_clock.ready',
					'three_d_secure.authentication.canceled',
					'three_d_secure.authentication.challenge_started',
					'three_d_secure.authentication.errored',
					'three_d_secure.authentication.failed',
					'three_d_secure.authentication.requires_challenge',
					'three_d_secure.authentication.requires_submission',
					'three_d_secure.authentication.succeeded',
					'topup.canceled',
					'topup.created',
					'topup.failed',
					'topup.reversed',
					'topup.succeeded',
					'transfer.created',
					'transfer.reversed',
					'transfer.updated',
					'treasury.credit_reversal.created',
					'treasury.credit_reversal.posted',
					'treasury.debit_reversal.completed',
					'treasury.debit_reversal.created',
					'treasury.debit_reversal.initial_credit_granted',
					'treasury.financial_account.closed',
					'treasury.financial_account.created',
					'treasury.financial_account.features_status_updated',
					'treasury.inbound_transfer.canceled',
					'treasury.inbound_transfer.created',
					'treasury.inbound_transfer.failed',
					'treasury.inbound_transfer.succeeded',
					'treasury.outbound_payment.canceled',
					'treasury.outbound_payment.created',
					'treasury.outbound_payment.expected_arrival_date_updated',
					'treasury.outbound_payment.failed',
					'treasury.outbound_payment.posted',
					'treasury.outbound_payment.returned',
					'treasury.outbound_payment.tracking_details_updated',
					'treasury.outbound_transfer.canceled',
					'treasury.outbound_transfer.created',
					'treasury.outbound_transfer.expected_arrival_date_updated',
					'treasury.outbound_transfer.failed',
					'treasury.outbound_transfer.posted',
					'treasury.outbound_transfer.returned',
					'treasury.outbound_transfer.tracking_details_updated',
					'treasury.received_credit.created',
					'treasury.received_credit.failed',
					'treasury.received_credit.succeeded',
					'treasury.received_debit.created',
				],
				maxLength: 5000,
			},
		},
	}),
	exchange_rate: () => ({
		type: 'object',
		description:
			'[Deprecated] The `ExchangeRate` APIs are deprecated. Please use the [FX Quotes API](https://docs.stripe.com/payments/currencies/localize-prices/fx-quotes-api) instead. `ExchangeRate` objects allow you to determine the rates that Stripe is currently using to convert from one currency to another. Since this number is variable throughout the day, there are various reasons why you might want to know the current rate (for example, to dynamically price an item for a user with a default payment in a foreign currency). Please refer to our [Exchange Rates API](https://docs.stripe.com/fx-rates)...',
		required: ['id', 'object', 'rates'],
		properties: {
			id: {
				type: 'string',
				description:
					'Unique identifier for the object. Represented as the three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) in lowercase.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['exchange_rate'],
			},
			rates: {
				type: 'object',
				description:
					'Hash where the keys are supported currencies and the values are the exchange rate at which the base id currency converts to the key currency.',
				additionalProperties: { type: 'number' },
			},
		},
	}),
	external_account: () => ({
		anyOf: [{ $ref: 'bank_account' }, { $ref: 'card' }],
	}),
	external_account_requirements: () => ({
		type: 'object',
		description: '',
		required: ['currently_due', 'errors', 'past_due', 'pending_verification'],
		properties: {
			currently_due: {
				type: 'array',
				nullable: true,
				description:
					'Fields that need to be resolved to keep the external account enabled. If not resolved by `current_deadline`, these fields will appear in `past_due` as well, and the account is disabled.',
				items: { type: 'string', maxLength: 5000 },
			},
			errors: {
				type: 'array',
				nullable: true,
				description:
					'Fields that are `currently_due` and need to be collected again because validation or verification failed.',
				items: { $ref: 'account_requirements_error' },
			},
			past_due: {
				type: 'array',
				nullable: true,
				description:
					"Fields that haven't been resolved by `current_deadline`. These fields need to be resolved to enable the external account.",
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
	fee: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'application', 'currency', 'description', 'type'],
		properties: {
			amount: { type: 'integer', description: 'Amount of the fee, in cents.' },
			application: {
				type: 'string',
				nullable: true,
				description: 'ID of the Connect application that earned the fee.',
				maxLength: 5000,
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
			type: {
				type: 'string',
				description:
					'Type of the fee, one of: `application_fee`, `payment_method_passthrough_fee`, `stripe_fee`, `tax`, or `withheld_tax`.',
				maxLength: 5000,
			},
		},
	}),
	fee_refund: () => ({
		type: 'object',
		description:
			'`Application Fee Refund` objects allow you to refund an application fee that has previously been created but not yet refunded. Funds will be refunded to the Stripe account from which the fee was originally collected. Related guide: [Refunding application fees](https://docs.stripe.com/connect/destination-charges#refunding-app-fee)',
		required: [
			'amount',
			'balance_transaction',
			'created',
			'currency',
			'fee',
			'id',
			'metadata',
			'object',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount, in cents (or local equivalent).',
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
			fee: {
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
				description: 'ID of the application fee that was refunded.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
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
				enum: ['fee_refund'],
			},
		},
	}),
	feedback_options_status_transitions: () => ({
		type: 'object',
		description: '',
		required: ['deactivated_at'],
		properties: {
			deactivated_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The time the feedback option was deactivated, if any. Measured in seconds since Unix epoch.',
			},
		},
	}),
	file: () => ({
		type: 'object',
		description:
			"This object represents files hosted on Stripe's servers. You can upload files with the [create file](https://docs.stripe.com/api#create_file) request (for example, when uploading dispute evidence). Stripe also creates files independently (for example, the results of a [Sigma scheduled query](#scheduled_queries)). Related guide: [File upload guide](https://docs.stripe.com/file-upload)",
		required: [
			'created',
			'expires_at',
			'filename',
			'id',
			'object',
			'purpose',
			'size',
			'title',
			'type',
			'url',
		],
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
				nullable: true,
				description:
					"The file expires and isn't available at this time in epoch seconds.",
			},
			filename: {
				type: 'string',
				nullable: true,
				description: 'The suitable name for saving the file to a filesystem.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			links: {
				type: 'object',
				nullable: true,
				description:
					'A list of [file links](https://docs.stripe.com/api#file_links) that point at this file.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'file_link' },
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
						pattern: '^/v1/file_links',
					},
				},
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['file'],
			},
			purpose: {
				type: 'string',
				description:
					'The [purpose](https://docs.stripe.com/file-upload#uploading-a-file) of the uploaded file.',
				enum: [
					'account_requirement',
					'additional_verification',
					'business_icon',
					'business_logo',
					'customer_signature',
					'dispute_evidence',
					'document_provider_identity_document',
					'finance_report_run',
					'financial_account_statement',
					'identity_document',
					'identity_document_downloadable',
					'issuing_regulatory_reporting',
					'pci_document',
					'platform_terms_of_service',
					'selfie',
					'sigma_scheduled_query',
					'tax_document_user_upload',
					'terminal_android_apk',
					'terminal_reader_splashscreen',
					'terminal_wifi_certificate',
					'terminal_wifi_private_key',
				],
			},
			size: {
				type: 'integer',
				description: 'The size of the file object in bytes.',
			},
			title: {
				type: 'string',
				nullable: true,
				description: 'A suitable title for the document.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				nullable: true,
				description:
					'The returned file type (for example, `csv`, `pdf`, `jpg`, or `png`).',
				maxLength: 5000,
			},
			url: {
				type: 'string',
				nullable: true,
				description:
					'Use your live secret API key to download the file from this URL.',
				maxLength: 5000,
			},
		},
	}),
	file_link: () => ({
		type: 'object',
		description:
			'To share the contents of a `File` object with non-Stripe users, you can create a `FileLink`. `FileLink`s contain a URL that you can use to retrieve the contents of the file without authentication.',
		required: [
			'created',
			'expired',
			'expires_at',
			'file',
			'id',
			'livemode',
			'metadata',
			'object',
			'url',
		],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			expired: {
				type: 'boolean',
				description: 'Returns if the link is already expired.',
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'Time that the link expires.',
			},
			file: {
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
				description: 'The file object this link points to.',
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
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['file_link'],
			},
			url: {
				type: 'string',
				nullable: true,
				description: 'The publicly accessible URL to download the file.',
				maxLength: 5000,
			},
		},
	}),
	'financial_connections.account': () => ({
		type: 'object',
		description:
			'A Financial Connections Account represents an account that exists outside of Stripe, to which you have been granted some degree of access.',
		required: [
			'account_holder',
			'account_numbers',
			'balance',
			'balance_refresh',
			'category',
			'created',
			'display_name',
			'id',
			'institution_name',
			'last4',
			'livemode',
			'object',
			'ownership',
			'ownership_refresh',
			'permissions',
			'status',
			'subcategory',
			'subscriptions',
			'supported_payment_method_types',
			'transaction_refresh',
		],
		properties: {
			account_holder: {
				nullable: true,
				description: 'The account holder that this account belongs to.',
				anyOf: [{ $ref: 'bank_connections_resource_accountholder' }],
			},
			account_numbers: {
				type: 'array',
				nullable: true,
				description: 'Details about the account numbers.',
				items: { $ref: 'bank_connections_resource_account_number_details' },
			},
			balance: {
				nullable: true,
				description: "The most recent information about the account's balance.",
				anyOf: [{ $ref: 'bank_connections_resource_balance' }],
			},
			balance_refresh: {
				nullable: true,
				description:
					'The state of the most recent attempt to refresh the account balance.',
				anyOf: [{ $ref: 'bank_connections_resource_balance_refresh' }],
			},
			category: {
				type: 'string',
				description:
					'The type of the account. Account category is further divided in `subcategory`.',
				enum: ['cash', 'credit', 'investment', 'other'],
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			display_name: {
				type: 'string',
				nullable: true,
				description:
					'A human-readable name that has been assigned to this account, either by the account holder or by the institution.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			institution_name: {
				type: 'string',
				description: 'The name of the institution that holds this account.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description:
					'The last 4 digits of the account number. If present, this will be 4 numeric characters.',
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
				enum: ['financial_connections.account'],
			},
			ownership: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded financial_connections.account_ownership object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the [Financial Connections Account Ownership](https://docs.stripe.com/api/financial_connections/ownership) object associated with this account.',
			},
			ownership_refresh: {
				nullable: true,
				description:
					'The state of the most recent attempt to refresh the account owners.',
				anyOf: [{ $ref: 'bank_connections_resource_ownership_refresh' }],
			},
			permissions: {
				type: 'array',
				nullable: true,
				description: 'The list of permissions granted by this account.',
				items: {
					type: 'string',
					enum: ['balances', 'ownership', 'payment_method', 'transactions'],
				},
			},
			status: {
				type: 'string',
				description: 'The status of the link to the account.',
				enum: ['active', 'disconnected', 'inactive'],
			},
			status_details: {
				$ref: 'bank_connections_resource_account_status_details',
			},
			subcategory: {
				type: 'string',
				description:
					'If `category` is `cash`, one of: - `checking` - `savings` - `other` If `category` is `credit`, one of: - `mortgage` - `line_of_credit` - `credit_card` - `other` If `category` is `investment` or `other`, this will be `other`.',
				enum: [
					'checking',
					'credit_card',
					'line_of_credit',
					'mortgage',
					'other',
					'savings',
				],
			},
			subscriptions: {
				type: 'array',
				nullable: true,
				description:
					'The list of data refresh subscriptions requested on this account.',
				items: { type: 'string', enum: ['transactions'] },
			},
			supported_payment_method_types: {
				type: 'array',
				description:
					'The [PaymentMethod type](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type)(s) that can be created from this account.',
				items: { type: 'string', enum: ['link', 'us_bank_account'] },
			},
			transaction_refresh: {
				nullable: true,
				description:
					'The state of the most recent attempt to refresh the account transactions.',
				anyOf: [{ $ref: 'bank_connections_resource_transaction_refresh' }],
			},
		},
	}),
	'financial_connections.account_owner': () => ({
		type: 'object',
		description: 'Describes an owner of an account.',
		required: [
			'email',
			'id',
			'name',
			'object',
			'ownership',
			'phone',
			'raw_address',
			'refreshed_at',
		],
		properties: {
			email: {
				type: 'string',
				nullable: true,
				description: 'The email address of the owner.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			name: {
				type: 'string',
				description: 'The full name of the owner.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['financial_connections.account_owner'],
			},
			ownership: {
				type: 'string',
				description: 'The ownership object that this owner belongs to.',
				maxLength: 5000,
			},
			phone: {
				type: 'string',
				nullable: true,
				description: 'The raw phone number of the owner.',
				maxLength: 5000,
			},
			raw_address: {
				type: 'string',
				nullable: true,
				description: 'The raw physical address of the owner.',
				maxLength: 5000,
			},
			refreshed_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'The timestamp of the refresh that updated this owner.',
			},
		},
	}),
	'financial_connections.session': () => ({
		type: 'object',
		description:
			'A Financial Connections Session is the secure way to programmatically launch the client-side Stripe.js modal that lets your users link their accounts.',
		required: [
			'account_holder',
			'accounts',
			'client_secret',
			'id',
			'livemode',
			'object',
			'permissions',
			'prefetch',
		],
		properties: {
			account_holder: {
				nullable: true,
				description:
					'The account holder for whom accounts are collected in this session.',
				anyOf: [{ $ref: 'bank_connections_resource_accountholder' }],
			},
			accounts: {
				type: 'object',
				description:
					'The accounts that were collected as part of this Session.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'financial_connections.account' },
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
						pattern: '^/v1/financial_connections/accounts',
					},
				},
			},
			bank_account_token: { $ref: 'token' },
			client_secret: {
				type: 'string',
				nullable: true,
				description:
					'A value that will be passed to the client to launch the authentication flow.',
				maxLength: 5000,
			},
			filters: {
				$ref: 'bank_connections_resource_link_account_session_filters',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			limits: { $ref: 'bank_connections_resource_link_account_session_limits' },
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			manual_entry: {
				$ref: 'bank_connections_resource_link_account_session_manual_entry',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['financial_connections.session'],
			},
			permissions: {
				type: 'array',
				description:
					'Permissions requested for accounts collected during this session.',
				items: {
					type: 'string',
					enum: ['balances', 'ownership', 'payment_method', 'transactions'],
				},
			},
			prefetch: {
				type: 'array',
				nullable: true,
				description:
					'Data features requested to be retrieved upon account creation.',
				items: {
					type: 'string',
					enum: ['balances', 'ownership', 'transactions'],
				},
			},
			return_url: {
				type: 'string',
				description:
					'For webview integrations only. Upon completing OAuth login in the native browser, the user will be redirected to this URL to return to your app.',
				maxLength: 5000,
			},
		},
	}),
	'financial_connections.transaction': () => ({
		type: 'object',
		description:
			'A Transaction represents a real transaction that affects a Financial Connections Account balance.',
		required: [
			'account',
			'amount',
			'currency',
			'description',
			'id',
			'livemode',
			'object',
			'status',
			'status_transitions',
			'transacted_at',
			'transaction_refresh',
			'updated',
		],
		properties: {
			account: {
				type: 'string',
				description:
					'The ID of the Financial Connections Account this transaction belongs to.',
				maxLength: 5000,
			},
			amount: {
				type: 'integer',
				description:
					'The amount of this transaction, in cents (or local equivalent).',
			},
			currency: {
				type: 'string',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				maxLength: 5000,
			},
			description: {
				type: 'string',
				description: 'The description of this transaction.',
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
				enum: ['financial_connections.transaction'],
			},
			status: {
				type: 'string',
				description: 'The status of the transaction.',
				enum: ['pending', 'posted', 'void'],
			},
			status_transitions: {
				$ref: 'bank_connections_resource_transaction_resource_status_transitions',
			},
			transacted_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the transaction was transacted. Measured in seconds since the Unix epoch.',
			},
			transaction_refresh: {
				type: 'string',
				description:
					'The token of the transaction refresh that last updated or created this transaction.',
				maxLength: 5000,
			},
			updated: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was last updated. Measured in seconds since the Unix epoch.',
			},
		},
	}),
	financial_reporting_finance_report_run_run_parameters: () => ({
		type: 'object',
		description: '',
		properties: {
			columns: {
				type: 'array',
				description:
					'The set of output columns requested for inclusion in the report run.',
				items: { type: 'string', maxLength: 5000 },
			},
			connected_account: {
				type: 'string',
				description: 'Connected account ID by which to filter the report run.',
				maxLength: 5000,
			},
			currency: {
				type: 'string',
				format: 'currency',
				description: 'Currency of objects to be included in the report run.',
			},
			interval_end: {
				type: 'integer',
				format: 'unix-time',
				description:
					"Ending timestamp of data to be included in the report run. Can be any UTC timestamp between 1 second after the user specified `interval_start` and 1 second before this report's last `data_available_end` value.",
			},
			interval_start: {
				type: 'integer',
				format: 'unix-time',
				description:
					"Starting timestamp of data to be included in the report run. Can be any UTC timestamp between 1 second after this report's `data_available_start` and 1 second before the user specified `interval_end` value.",
			},
			payout: {
				type: 'string',
				description: 'Payout ID by which to filter the report run.',
				maxLength: 5000,
			},
			reporting_category: {
				type: 'string',
				description:
					'Category of balance transactions to be included in the report run.',
				maxLength: 5000,
			},
			tax_invoice_month: {
				type: 'string',
				description: 'The tax invoice month in YYYY-MM format.',
				maxLength: 5000,
			},
			timezone: {
				type: 'string',
				description:
					'Defaults to `Etc/UTC`. The output timezone for all timestamps in the report. A list of possible time zone values is maintained at the [IANA Time Zone Database](http://www.iana.org/time-zones). Has no effect on `interval_start` or `interval_end`.',
				maxLength: 5000,
			},
		},
	}),
	forwarded_request_context: () => ({
		type: 'object',
		description: 'Metadata about the forwarded request.',
		required: ['destination_duration', 'destination_ip_address'],
		properties: {
			destination_duration: {
				type: 'integer',
				description:
					'The time it took in milliseconds for the destination endpoint to respond.',
			},
			destination_ip_address: {
				type: 'string',
				description: 'The IP address of the destination.',
				maxLength: 5000,
			},
		},
	}),
	forwarded_request_details: () => ({
		type: 'object',
		description:
			'Details about the request forwarded to the destination endpoint.',
		required: ['body', 'headers', 'http_method'],
		properties: {
			body: {
				type: 'string',
				description: 'The body payload to send to the destination endpoint.',
				maxLength: 5000,
			},
			headers: {
				type: 'array',
				description:
					'The headers to include in the forwarded request. Can be omitted if no additional headers (excluding Stripe-generated ones such as the Content-Type header) should be included.',
				items: { $ref: 'forwarded_request_header' },
			},
			http_method: {
				type: 'string',
				description: 'The HTTP method used to call the destination endpoint.',
				enum: ['POST'],
			},
		},
	}),
	forwarded_request_header: () => ({
		type: 'object',
		description: 'Header data.',
		required: ['name', 'value'],
		properties: {
			name: {
				type: 'string',
				description: 'The header name.',
				maxLength: 5000,
			},
			value: {
				type: 'string',
				description: 'The header value.',
				maxLength: 5000,
			},
		},
	}),
	forwarded_response_details: () => ({
		type: 'object',
		description: 'Details about the response from the destination endpoint.',
		required: ['body', 'headers', 'status'],
		properties: {
			body: {
				type: 'string',
				description:
					'The response body from the destination endpoint to Stripe.',
				maxLength: 5000,
			},
			headers: {
				type: 'array',
				description: 'HTTP headers that the destination endpoint returned.',
				items: { $ref: 'forwarded_request_header' },
			},
			status: {
				type: 'integer',
				description:
					'The HTTP status code that the destination endpoint returned.',
			},
		},
	}),
	'forwarding.request': () => ({
		type: 'object',
		description:
			'Instructs Stripe to make a request on your behalf using the destination URL. The destination URL is activated by Stripe at the time of onboarding. Stripe verifies requests with your credentials provided during onboarding, and injects card details from the payment_method into the request. Stripe redacts all sensitive fields and headers, including authentication credentials and card numbers, before storing the request and response data in the forwarding Request object, which are subject to a 30-day retention period. You can provide a Stripe idempotency key to make sure that requests with the...',
		required: [
			'created',
			'id',
			'livemode',
			'object',
			'payment_method',
			'replacements',
			'request_context',
			'request_details',
			'response_details',
			'url',
		],
		properties: {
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
				enum: ['forwarding.request'],
			},
			payment_method: {
				type: 'string',
				description:
					'The PaymentMethod to insert into the forwarded request. Forwarding previously consumed PaymentMethods is allowed.',
				maxLength: 5000,
			},
			replacements: {
				type: 'array',
				description: 'The field kinds to be replaced in the forwarded request.',
				items: {
					type: 'string',
					enum: [
						'card_cvc',
						'card_expiry',
						'card_number',
						'cardholder_name',
						'request_signature',
					],
				},
			},
			request_context: {
				nullable: true,
				description:
					"Context about the request from Stripe's servers to the destination endpoint.",
				anyOf: [{ $ref: 'forwarded_request_context' }],
			},
			request_details: {
				nullable: true,
				description:
					'The request that was sent to the destination endpoint. We redact any sensitive fields.',
				anyOf: [{ $ref: 'forwarded_request_details' }],
			},
			response_details: {
				nullable: true,
				description:
					'The response that the destination endpoint returned to us. We redact any sensitive fields.',
				anyOf: [{ $ref: 'forwarded_response_details' }],
			},
			url: {
				type: 'string',
				nullable: true,
				description:
					'The destination URL for the forwarded request. Must be supported by the config.',
				maxLength: 5000,
			},
		},
	}),
	funding_instructions: () => ({
		type: 'object',
		description:
			'Each customer has a [`balance`](https://docs.stripe.com/api/customers/object#customer_object-balance) that is automatically applied to future invoices and payments using the `customer_balance` payment method. Customers can fund this balance by initiating a bank transfer to any account in the `financial_addresses` field. Related guide: [Customer balance funding instructions](https://docs.stripe.com/payments/customer-balance/funding-instructions)',
		required: [
			'bank_transfer',
			'currency',
			'funding_type',
			'livemode',
			'object',
		],
		properties: {
			bank_transfer: { $ref: 'funding_instructions_bank_transfer' },
			currency: {
				type: 'string',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				maxLength: 5000,
			},
			funding_type: {
				type: 'string',
				description: 'The `funding_type` of the returned instructions',
				enum: ['bank_transfer'],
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
				enum: ['funding_instructions'],
			},
		},
	}),
	funding_instructions_bank_transfer: () => ({
		type: 'object',
		description: '',
		required: ['country', 'financial_addresses', 'type'],
		properties: {
			country: {
				type: 'string',
				description: 'The country of the bank account to fund',
				maxLength: 5000,
			},
			financial_addresses: {
				type: 'array',
				description:
					'A list of financial addresses that can be used to fund a particular balance',
				items: { $ref: 'funding_instructions_bank_transfer_financial_address' },
			},
			type: {
				type: 'string',
				description: 'The bank_transfer type',
				enum: ['eu_bank_transfer', 'jp_bank_transfer'],
			},
		},
	}),
	funding_instructions_bank_transfer_aba_record: () => ({
		type: 'object',
		description:
			'ABA Records contain U.S. bank account details per the ABA format.',
		required: [
			'account_holder_address',
			'account_holder_name',
			'account_number',
			'account_type',
			'bank_address',
			'bank_name',
			'routing_number',
		],
		properties: {
			account_holder_address: { $ref: 'address' },
			account_holder_name: {
				type: 'string',
				description: 'The account holder name',
				maxLength: 5000,
			},
			account_number: {
				type: 'string',
				description: 'The ABA account number',
				maxLength: 5000,
			},
			account_type: {
				type: 'string',
				description: 'The account type',
				maxLength: 5000,
			},
			bank_address: { $ref: 'address' },
			bank_name: {
				type: 'string',
				description: 'The bank name',
				maxLength: 5000,
			},
			routing_number: {
				type: 'string',
				description: 'The ABA routing number',
				maxLength: 5000,
			},
		},
	}),
	funding_instructions_bank_transfer_financial_address: () => ({
		type: 'object',
		description:
			'FinancialAddresses contain identifying information that resolves to a FinancialAccount.',
		required: ['type'],
		properties: {
			aba: { $ref: 'funding_instructions_bank_transfer_aba_record' },
			iban: { $ref: 'funding_instructions_bank_transfer_iban_record' },
			sort_code: {
				$ref: 'funding_instructions_bank_transfer_sort_code_record',
			},
			spei: { $ref: 'funding_instructions_bank_transfer_spei_record' },
			supported_networks: {
				type: 'array',
				description: 'The payment networks supported by this FinancialAddress',
				items: {
					type: 'string',
					enum: [
						'ach',
						'bacs',
						'chaps',
						'domestic_wire_us',
						'fps',
						'sepa',
						'spei',
						'swift',
						'zengin',
					],
				},
			},
			swift: { $ref: 'funding_instructions_bank_transfer_swift_record' },
			type: {
				type: 'string',
				description: 'The type of financial address',
				enum: ['aba', 'iban', 'sort_code', 'spei', 'swift', 'zengin'],
			},
			zengin: { $ref: 'funding_instructions_bank_transfer_zengin_record' },
		},
	}),
	funding_instructions_bank_transfer_iban_record: () => ({
		type: 'object',
		description:
			'Iban Records contain E.U. bank account details per the SEPA format.',
		required: [
			'account_holder_address',
			'account_holder_name',
			'bank_address',
			'bic',
			'country',
			'iban',
		],
		properties: {
			account_holder_address: { $ref: 'address' },
			account_holder_name: {
				type: 'string',
				description:
					'The name of the person or business that owns the bank account',
				maxLength: 5000,
			},
			bank_address: { $ref: 'address' },
			bic: {
				type: 'string',
				description: 'The BIC/SWIFT code of the account.',
				maxLength: 5000,
			},
			country: {
				type: 'string',
				description:
					'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
				maxLength: 5000,
			},
			iban: {
				type: 'string',
				description: 'The IBAN of the account.',
				maxLength: 5000,
			},
		},
	}),
	funding_instructions_bank_transfer_sort_code_record: () => ({
		type: 'object',
		description:
			'Sort Code Records contain U.K. bank account details per the sort code format.',
		required: [
			'account_holder_address',
			'account_holder_name',
			'account_number',
			'bank_address',
			'sort_code',
		],
		properties: {
			account_holder_address: { $ref: 'address' },
			account_holder_name: {
				type: 'string',
				description:
					'The name of the person or business that owns the bank account',
				maxLength: 5000,
			},
			account_number: {
				type: 'string',
				description: 'The account number',
				maxLength: 5000,
			},
			bank_address: { $ref: 'address' },
			sort_code: {
				type: 'string',
				description: 'The six-digit sort code',
				maxLength: 5000,
			},
		},
	}),
	funding_instructions_bank_transfer_spei_record: () => ({
		type: 'object',
		description:
			'SPEI Records contain Mexico bank account details per the SPEI format.',
		required: [
			'account_holder_address',
			'account_holder_name',
			'bank_address',
			'bank_code',
			'bank_name',
			'clabe',
		],
		properties: {
			account_holder_address: { $ref: 'address' },
			account_holder_name: {
				type: 'string',
				description: 'The account holder name',
				maxLength: 5000,
			},
			bank_address: { $ref: 'address' },
			bank_code: {
				type: 'string',
				description: 'The three-digit bank code',
				maxLength: 5000,
			},
			bank_name: {
				type: 'string',
				description: 'The short banking institution name',
				maxLength: 5000,
			},
			clabe: {
				type: 'string',
				description: 'The CLABE number',
				maxLength: 5000,
			},
		},
	}),
	funding_instructions_bank_transfer_swift_record: () => ({
		type: 'object',
		description:
			'SWIFT Records contain U.S. bank account details per the SWIFT format.',
		required: [
			'account_holder_address',
			'account_holder_name',
			'account_number',
			'account_type',
			'bank_address',
			'bank_name',
			'swift_code',
		],
		properties: {
			account_holder_address: { $ref: 'address' },
			account_holder_name: {
				type: 'string',
				description: 'The account holder name',
				maxLength: 5000,
			},
			account_number: {
				type: 'string',
				description: 'The account number',
				maxLength: 5000,
			},
			account_type: {
				type: 'string',
				description: 'The account type',
				maxLength: 5000,
			},
			bank_address: { $ref: 'address' },
			bank_name: {
				type: 'string',
				description: 'The bank name',
				maxLength: 5000,
			},
			swift_code: {
				type: 'string',
				description: 'The SWIFT code',
				maxLength: 5000,
			},
		},
	}),
	funding_instructions_bank_transfer_zengin_record: () => ({
		type: 'object',
		description:
			'Zengin Records contain Japan bank account details per the Zengin format.',
		required: [
			'account_holder_address',
			'account_holder_name',
			'account_number',
			'account_type',
			'bank_address',
			'bank_code',
			'bank_name',
			'branch_code',
			'branch_name',
		],
		properties: {
			account_holder_address: { $ref: 'address' },
			account_holder_name: {
				type: 'string',
				nullable: true,
				description: 'The account holder name',
				maxLength: 5000,
			},
			account_number: {
				type: 'string',
				nullable: true,
				description: 'The account number',
				maxLength: 5000,
			},
			account_type: {
				type: 'string',
				nullable: true,
				description:
					'The bank account type. In Japan, this can only be `futsu` or `toza`.',
				maxLength: 5000,
			},
			bank_address: { $ref: 'address' },
			bank_code: {
				type: 'string',
				nullable: true,
				description: 'The bank code of the account',
				maxLength: 5000,
			},
			bank_name: {
				type: 'string',
				nullable: true,
				description: 'The bank name of the account',
				maxLength: 5000,
			},
			branch_code: {
				type: 'string',
				nullable: true,
				description: 'The branch code of the account',
				maxLength: 5000,
			},
			branch_name: {
				type: 'string',
				nullable: true,
				description: 'The branch name of the account',
				maxLength: 5000,
			},
		},
	}),
	gelato_data_document_report_date_of_birth: () => ({
		type: 'object',
		description: 'Point in Time',
		required: ['day', 'month', 'year'],
		properties: {
			day: {
				type: 'integer',
				nullable: true,
				description: 'Numerical day between 1 and 31.',
			},
			month: {
				type: 'integer',
				nullable: true,
				description: 'Numerical month between 1 and 12.',
			},
			year: {
				type: 'integer',
				nullable: true,
				description: 'The four-digit year.',
			},
		},
	}),
	gelato_data_document_report_expiration_date: () => ({
		type: 'object',
		description: 'Point in Time',
		required: ['day', 'month', 'year'],
		properties: {
			day: {
				type: 'integer',
				nullable: true,
				description: 'Numerical day between 1 and 31.',
			},
			month: {
				type: 'integer',
				nullable: true,
				description: 'Numerical month between 1 and 12.',
			},
			year: {
				type: 'integer',
				nullable: true,
				description: 'The four-digit year.',
			},
		},
	}),
	gelato_data_document_report_issued_date: () => ({
		type: 'object',
		description: 'Point in Time',
		required: ['day', 'month', 'year'],
		properties: {
			day: {
				type: 'integer',
				nullable: true,
				description: 'Numerical day between 1 and 31.',
			},
			month: {
				type: 'integer',
				nullable: true,
				description: 'Numerical month between 1 and 12.',
			},
			year: {
				type: 'integer',
				nullable: true,
				description: 'The four-digit year.',
			},
		},
	}),
	gelato_data_id_number_report_date: () => ({
		type: 'object',
		description: 'Point in Time',
		required: ['day', 'month', 'year'],
		properties: {
			day: {
				type: 'integer',
				nullable: true,
				description: 'Numerical day between 1 and 31.',
			},
			month: {
				type: 'integer',
				nullable: true,
				description: 'Numerical month between 1 and 12.',
			},
			year: {
				type: 'integer',
				nullable: true,
				description: 'The four-digit year.',
			},
		},
	}),
	gelato_data_verified_outputs_date: () => ({
		type: 'object',
		description: 'Point in Time',
		required: ['day', 'month', 'year'],
		properties: {
			day: {
				type: 'integer',
				nullable: true,
				description: 'Numerical day between 1 and 31.',
			},
			month: {
				type: 'integer',
				nullable: true,
				description: 'Numerical month between 1 and 12.',
			},
			year: {
				type: 'integer',
				nullable: true,
				description: 'The four-digit year.',
			},
		},
	}),
	gelato_document_report: () => ({
		type: 'object',
		description: 'Result from a document check',
		required: [
			'address',
			'error',
			'files',
			'first_name',
			'issued_date',
			'issuing_country',
			'last_name',
			'status',
			'type',
		],
		properties: {
			address: {
				nullable: true,
				description: 'Address as it appears in the document.',
				anyOf: [{ $ref: 'address' }],
			},
			dob: {
				nullable: true,
				description: 'Date of birth as it appears in the document.',
				anyOf: [{ $ref: 'gelato_data_document_report_date_of_birth' }],
			},
			error: {
				nullable: true,
				description:
					'Details on the verification error. Present when status is `unverified`.',
				anyOf: [{ $ref: 'gelato_document_report_error' }],
			},
			expiration_date: {
				nullable: true,
				description: 'Expiration date of the document.',
				anyOf: [{ $ref: 'gelato_data_document_report_expiration_date' }],
			},
			files: {
				type: 'array',
				nullable: true,
				description:
					'Array of [File](https://docs.stripe.com/api/files) ids containing images for this document.',
				items: { type: 'string', maxLength: 5000 },
			},
			first_name: {
				type: 'string',
				nullable: true,
				description: 'First name as it appears in the document.',
				maxLength: 5000,
			},
			issued_date: {
				nullable: true,
				description: 'Issued date of the document.',
				anyOf: [{ $ref: 'gelato_data_document_report_issued_date' }],
			},
			issuing_country: {
				type: 'string',
				nullable: true,
				description: 'Issuing country of the document.',
				maxLength: 5000,
			},
			last_name: {
				type: 'string',
				nullable: true,
				description: 'Last name as it appears in the document.',
				maxLength: 5000,
			},
			number: {
				type: 'string',
				nullable: true,
				description: 'Document ID number.',
				maxLength: 5000,
			},
			sex: {
				type: 'string',
				nullable: true,
				description: 'Sex of the person in the document.',
				enum: ['[redacted]', 'female', 'male', 'unknown'],
			},
			status: {
				type: 'string',
				description: 'Status of this `document` check.',
				enum: ['unverified', 'verified'],
			},
			type: {
				type: 'string',
				nullable: true,
				description: 'Type of the document.',
				enum: ['driving_license', 'id_card', 'passport'],
			},
			unparsed_place_of_birth: {
				type: 'string',
				nullable: true,
				description: 'Place of birth as it appears in the document.',
				maxLength: 5000,
			},
			unparsed_sex: {
				type: 'string',
				nullable: true,
				description: 'Sex as it appears in the document.',
				maxLength: 5000,
			},
		},
	}),
	gelato_document_report_error: () => ({
		type: 'object',
		description: '',
		required: ['code', 'reason'],
		properties: {
			code: {
				type: 'string',
				nullable: true,
				description:
					'A short machine-readable string giving the reason for the verification failure.',
				enum: [
					'document_expired',
					'document_type_not_supported',
					'document_unverified_other',
				],
			},
			reason: {
				type: 'string',
				nullable: true,
				description:
					'A human-readable message giving the reason for the failure. These messages can be shown to your users.',
				maxLength: 5000,
			},
		},
	}),
	gelato_email_report: () => ({
		type: 'object',
		description: 'Result from a email check',
		required: ['email', 'error', 'status'],
		properties: {
			email: {
				type: 'string',
				nullable: true,
				description: 'Email to be verified.',
				maxLength: 5000,
			},
			error: {
				nullable: true,
				description:
					'Details on the verification error. Present when status is `unverified`.',
				anyOf: [{ $ref: 'gelato_email_report_error' }],
			},
			status: {
				type: 'string',
				description: 'Status of this `email` check.',
				enum: ['unverified', 'verified'],
			},
		},
	}),
	gelato_email_report_error: () => ({
		type: 'object',
		description: '',
		required: ['code', 'reason'],
		properties: {
			code: {
				type: 'string',
				nullable: true,
				description:
					'A short machine-readable string giving the reason for the verification failure.',
				enum: ['email_unverified_other', 'email_verification_declined'],
			},
			reason: {
				type: 'string',
				nullable: true,
				description:
					'A human-readable message giving the reason for the failure. These messages can be shown to your users.',
				maxLength: 5000,
			},
		},
	}),
	gelato_id_number_report: () => ({
		type: 'object',
		description: 'Result from an id_number check',
		required: ['error', 'first_name', 'id_number_type', 'last_name', 'status'],
		properties: {
			dob: {
				nullable: true,
				description: 'Date of birth.',
				anyOf: [{ $ref: 'gelato_data_id_number_report_date' }],
			},
			error: {
				nullable: true,
				description:
					'Details on the verification error. Present when status is `unverified`.',
				anyOf: [{ $ref: 'gelato_id_number_report_error' }],
			},
			first_name: {
				type: 'string',
				nullable: true,
				description: 'First name.',
				maxLength: 5000,
			},
			id_number: {
				type: 'string',
				nullable: true,
				description:
					'ID number. When `id_number_type` is `us_ssn`, only the last 4 digits are present.',
				maxLength: 5000,
			},
			id_number_type: {
				type: 'string',
				nullable: true,
				description: 'Type of ID number.',
				enum: ['br_cpf', 'sg_nric', 'us_ssn'],
			},
			last_name: {
				type: 'string',
				nullable: true,
				description: 'Last name.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description: 'Status of this `id_number` check.',
				enum: ['unverified', 'verified'],
			},
		},
	}),
	gelato_id_number_report_error: () => ({
		type: 'object',
		description: '',
		required: ['code', 'reason'],
		properties: {
			code: {
				type: 'string',
				nullable: true,
				description:
					'A short machine-readable string giving the reason for the verification failure.',
				enum: [
					'id_number_insufficient_document_data',
					'id_number_mismatch',
					'id_number_unverified_other',
				],
			},
			reason: {
				type: 'string',
				nullable: true,
				description:
					'A human-readable message giving the reason for the failure. These messages can be shown to your users.',
				maxLength: 5000,
			},
		},
	}),
	gelato_phone_report: () => ({
		type: 'object',
		description: 'Result from a phone check',
		required: ['error', 'phone', 'status'],
		properties: {
			error: {
				nullable: true,
				description:
					'Details on the verification error. Present when status is `unverified`.',
				anyOf: [{ $ref: 'gelato_phone_report_error' }],
			},
			phone: {
				type: 'string',
				nullable: true,
				description: 'Phone to be verified.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description: 'Status of this `phone` check.',
				enum: ['unverified', 'verified'],
			},
		},
	}),
	gelato_phone_report_error: () => ({
		type: 'object',
		description: '',
		required: ['code', 'reason'],
		properties: {
			code: {
				type: 'string',
				nullable: true,
				description:
					'A short machine-readable string giving the reason for the verification failure.',
				enum: ['phone_unverified_other', 'phone_verification_declined'],
			},
			reason: {
				type: 'string',
				nullable: true,
				description:
					'A human-readable message giving the reason for the failure. These messages can be shown to your users.',
				maxLength: 5000,
			},
		},
	}),
	gelato_provided_details: () => ({
		type: 'object',
		description: '',
		properties: {
			email: {
				type: 'string',
				description: 'Email of user being verified',
				maxLength: 5000,
			},
			phone: {
				type: 'string',
				description: 'Phone number of user being verified',
				maxLength: 5000,
			},
		},
	}),
	gelato_related_person: () => ({
		type: 'object',
		description: '',
		required: ['account', 'person'],
		properties: {
			account: {
				type: 'string',
				description:
					'Token referencing the associated Account of the related Person resource.',
				maxLength: 5000,
			},
			person: {
				type: 'string',
				description: 'Token referencing the related Person resource.',
				maxLength: 5000,
			},
		},
	}),
	gelato_report_document_options: () => ({
		type: 'object',
		description: '',
		properties: {
			allowed_types: {
				type: 'array',
				description:
					'Array of strings of allowed identity document types. If the provided identity document isn’t one of the allowed types, the verification check will fail with a document_type_not_allowed error code.',
				items: {
					type: 'string',
					enum: ['driving_license', 'id_card', 'passport'],
				},
			},
			require_id_number: {
				type: 'boolean',
				description:
					'Collect an ID number and perform an [ID number check](https://docs.stripe.com/identity/verification-checks?type=id-number) with the document’s extracted name and date of birth.',
			},
			require_live_capture: {
				type: 'boolean',
				description:
					'Disable image uploads, identity document images have to be captured using the device’s camera.',
			},
			require_matching_selfie: {
				type: 'boolean',
				description:
					'Capture a face image and perform a [selfie check](https://docs.stripe.com/identity/verification-checks?type=selfie) comparing a photo ID and a picture of your user’s face. [Learn more](https://docs.stripe.com/identity/selfie).',
			},
		},
	}),
	gelato_report_id_number_options: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	gelato_selfie_report: () => ({
		type: 'object',
		description: 'Result from a selfie check',
		required: ['document', 'error', 'selfie', 'status'],
		properties: {
			document: {
				type: 'string',
				nullable: true,
				description:
					'ID of the [File](https://docs.stripe.com/api/files) holding the image of the identity document used in this check.',
				maxLength: 5000,
			},
			error: {
				nullable: true,
				description:
					'Details on the verification error. Present when status is `unverified`.',
				anyOf: [{ $ref: 'gelato_selfie_report_error' }],
			},
			selfie: {
				type: 'string',
				nullable: true,
				description:
					'ID of the [File](https://docs.stripe.com/api/files) holding the image of the selfie used in this check.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description: 'Status of this `selfie` check.',
				enum: ['unverified', 'verified'],
			},
		},
	}),
	gelato_selfie_report_error: () => ({
		type: 'object',
		description: '',
		required: ['code', 'reason'],
		properties: {
			code: {
				type: 'string',
				nullable: true,
				description:
					'A short machine-readable string giving the reason for the verification failure.',
				enum: [
					'selfie_document_missing_photo',
					'selfie_face_mismatch',
					'selfie_manipulated',
					'selfie_unverified_other',
				],
			},
			reason: {
				type: 'string',
				nullable: true,
				description:
					'A human-readable message giving the reason for the failure. These messages can be shown to your users.',
				maxLength: 5000,
			},
		},
	}),
	gelato_session_document_options: () => ({
		type: 'object',
		description: '',
		properties: {
			allowed_types: {
				type: 'array',
				description:
					'Array of strings of allowed identity document types. If the provided identity document isn’t one of the allowed types, the verification check will fail with a document_type_not_allowed error code.',
				items: {
					type: 'string',
					enum: ['driving_license', 'id_card', 'passport'],
				},
			},
			require_id_number: {
				type: 'boolean',
				description:
					'Collect an ID number and perform an [ID number check](https://docs.stripe.com/identity/verification-checks?type=id-number) with the document’s extracted name and date of birth.',
			},
			require_live_capture: {
				type: 'boolean',
				description:
					'Disable image uploads, identity document images have to be captured using the device’s camera.',
			},
			require_matching_selfie: {
				type: 'boolean',
				description:
					'Capture a face image and perform a [selfie check](https://docs.stripe.com/identity/verification-checks?type=selfie) comparing a photo ID and a picture of your user’s face. [Learn more](https://docs.stripe.com/identity/selfie).',
			},
		},
	}),
	gelato_session_email_options: () => ({
		type: 'object',
		description: '',
		properties: {
			require_verification: {
				type: 'boolean',
				description:
					'Request one time password verification of `provided_details.email`.',
			},
		},
	}),
	gelato_session_id_number_options: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	gelato_session_last_error: () => ({
		type: 'object',
		description: 'Shows last VerificationSession error',
		required: ['code', 'reason'],
		properties: {
			code: {
				type: 'string',
				nullable: true,
				description:
					'A short machine-readable string giving the reason for the verification or user-session failure.',
				enum: [
					'abandoned',
					'consent_declined',
					'country_not_supported',
					'device_not_supported',
					'document_expired',
					'document_type_not_supported',
					'document_unverified_other',
					'email_unverified_other',
					'email_verification_declined',
					'id_number_insufficient_document_data',
					'id_number_mismatch',
					'id_number_unverified_other',
					'phone_unverified_other',
					'phone_verification_declined',
					'selfie_document_missing_photo',
					'selfie_face_mismatch',
					'selfie_manipulated',
					'selfie_unverified_other',
					'under_supported_age',
				],
			},
			reason: {
				type: 'string',
				nullable: true,
				description:
					'A message that explains the reason for verification or user-session failure.',
				maxLength: 5000,
			},
		},
	}),
	gelato_session_matching_options: () => ({
		type: 'object',
		description: '',
		properties: {
			dob: {
				type: 'string',
				description: 'Strictness of the DOB matching policy to apply.',
				enum: ['none', 'similar'],
			},
			name: {
				type: 'string',
				description: 'Strictness of the name matching policy to apply.',
				enum: ['none', 'similar'],
			},
		},
	}),
	gelato_session_phone_options: () => ({
		type: 'object',
		description: '',
		properties: {
			require_verification: {
				type: 'boolean',
				description:
					'Request one time password verification of `provided_details.phone`.',
			},
		},
	}),
	gelato_verification_report_options: () => ({
		type: 'object',
		description: '',
		properties: {
			document: { $ref: 'gelato_report_document_options' },
			id_number: { $ref: 'gelato_report_id_number_options' },
		},
	}),
	gelato_verification_session_options: () => ({
		type: 'object',
		description: '',
		properties: {
			document: { $ref: 'gelato_session_document_options' },
			email: { $ref: 'gelato_session_email_options' },
			id_number: { $ref: 'gelato_session_id_number_options' },
			matching: { $ref: 'gelato_session_matching_options' },
			phone: { $ref: 'gelato_session_phone_options' },
		},
	}),
	gelato_verified_outputs: () => ({
		type: 'object',
		description: '',
		required: [
			'address',
			'email',
			'first_name',
			'id_number_type',
			'last_name',
			'phone',
		],
		properties: {
			address: {
				nullable: true,
				description: "The user's verified address.",
				anyOf: [{ $ref: 'address' }],
			},
			dob: {
				nullable: true,
				description: 'The user’s verified date of birth.',
				anyOf: [{ $ref: 'gelato_data_verified_outputs_date' }],
			},
			email: {
				type: 'string',
				nullable: true,
				description: "The user's verified email address",
				maxLength: 5000,
			},
			first_name: {
				type: 'string',
				nullable: true,
				description: "The user's verified first name.",
				maxLength: 5000,
			},
			id_number: {
				type: 'string',
				nullable: true,
				description: "The user's verified id number.",
				maxLength: 5000,
			},
			id_number_type: {
				type: 'string',
				nullable: true,
				description: "The user's verified id number type.",
				enum: ['br_cpf', 'sg_nric', 'us_ssn'],
			},
			last_name: {
				type: 'string',
				nullable: true,
				description: "The user's verified last name.",
				maxLength: 5000,
			},
			phone: {
				type: 'string',
				nullable: true,
				description: "The user's verified phone number",
				maxLength: 5000,
			},
			sex: {
				type: 'string',
				nullable: true,
				description: "The user's verified sex.",
				enum: ['[redacted]', 'female', 'male', 'unknown'],
			},
			unparsed_place_of_birth: {
				type: 'string',
				nullable: true,
				description:
					"The user's verified place of birth as it appears in the document.",
				maxLength: 5000,
			},
			unparsed_sex: {
				type: 'string',
				nullable: true,
				description: "The user's verified sex as it appears in the document.",
				maxLength: 5000,
			},
		},
	}),
	'identity.verification_report': () => ({
		type: 'object',
		description:
			'A VerificationReport is the result of an attempt to collect and verify data from a user. The collection of verification checks performed is determined from the `type` and `options` parameters used. You can find the result of each verification check performed in the appropriate sub-resource: `document`, `id_number`, `selfie`. Each VerificationReport contains a copy of any data collected by the user as well as reference IDs which can be used to access collected images through the [FileUpload](https://docs.stripe.com/api/files) API. To configure and create VerificationReports, use the...',
		required: [
			'client_reference_id',
			'created',
			'id',
			'livemode',
			'object',
			'type',
			'verification_session',
		],
		properties: {
			client_reference_id: {
				type: 'string',
				nullable: true,
				description:
					'A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.',
				maxLength: 5000,
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			document: { $ref: 'gelato_document_report' },
			email: { $ref: 'gelato_email_report' },
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			id_number: { $ref: 'gelato_id_number_report' },
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['identity.verification_report'],
			},
			options: { $ref: 'gelato_verification_report_options' },
			phone: { $ref: 'gelato_phone_report' },
			selfie: { $ref: 'gelato_selfie_report' },
			type: {
				type: 'string',
				description: 'Type of report.',
				enum: ['document', 'id_number', 'verification_flow'],
			},
			verification_flow: {
				type: 'string',
				description:
					'The configuration token of a verification flow from the dashboard.',
				maxLength: 5000,
			},
			verification_session: {
				type: 'string',
				nullable: true,
				description: 'ID of the VerificationSession that created this report.',
				maxLength: 5000,
			},
		},
	}),
	'identity.verification_session': () => ({
		type: 'object',
		description:
			"A VerificationSession guides you through the process of collecting and verifying the identities of your users. It contains details about the type of verification, such as what [verification check](https://docs.stripe.com/docs/identity/verification-checks) to perform. Only create one VerificationSession for each verification in your system. A VerificationSession transitions through [multiple statuses](https://docs.stripe.com/docs/identity/how-sessions-work) throughout its lifetime as it progresses through the verification flow. The VerificationSession contains the user's verified data after...",
		required: [
			'client_reference_id',
			'client_secret',
			'created',
			'id',
			'last_error',
			'last_verification_report',
			'livemode',
			'metadata',
			'object',
			'options',
			'redaction',
			'related_customer',
			'related_customer_account',
			'status',
			'type',
			'url',
		],
		properties: {
			client_reference_id: {
				type: 'string',
				nullable: true,
				description:
					'A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.',
				maxLength: 5000,
			},
			client_secret: {
				type: 'string',
				nullable: true,
				description:
					'The short-lived client secret used by Stripe.js to [show a verification modal](https://docs.stripe.com/js/identity/modal) inside your app. This client secret expires after 24 hours and can only be used once. Don’t store it, log it, embed it in a URL, or expose it to anyone other than the user. Make sure that you have TLS enabled on any page that includes the client secret. Refer to our docs on [passing the client secret to the frontend](https://docs.stripe.com/identity/verification-sessions#client-secret) to learn more.',
				maxLength: 5000,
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
			last_error: {
				nullable: true,
				description:
					'If present, this property tells you the last error encountered when processing the verification.',
				anyOf: [{ $ref: 'gelato_session_last_error' }],
			},
			last_verification_report: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded identity.verification_report object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'ID of the most recent VerificationReport. [Learn more about accessing detailed verification results.](https://docs.stripe.com/identity/verification-sessions#results)',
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
				enum: ['identity.verification_session'],
			},
			options: {
				nullable: true,
				description: 'A set of options for the session’s verification checks.',
				anyOf: [{ $ref: 'gelato_verification_session_options' }],
			},
			provided_details: {
				nullable: true,
				description:
					'Details provided about the user being verified. These details may be shown to the user.',
				anyOf: [{ $ref: 'gelato_provided_details' }],
			},
			redaction: {
				nullable: true,
				description:
					'Redaction status of this VerificationSession. If the VerificationSession is not redacted, this field will be null.',
				anyOf: [{ $ref: 'verification_session_redaction' }],
			},
			related_customer: {
				type: 'string',
				nullable: true,
				description: 'Customer ID',
				maxLength: 5000,
			},
			related_customer_account: {
				type: 'string',
				nullable: true,
				description: 'The ID of the Account representing a customer.',
				maxLength: 5000,
			},
			related_person: { $ref: 'gelato_related_person' },
			status: {
				type: 'string',
				description:
					'Status of this VerificationSession. [Learn more about the lifecycle of sessions](https://docs.stripe.com/identity/how-sessions-work).',
				enum: ['canceled', 'processing', 'requires_input', 'verified'],
			},
			type: {
				type: 'string',
				description:
					'The type of [verification check](https://docs.stripe.com/identity/verification-checks) to be performed.',
				enum: ['document', 'id_number', 'verification_flow'],
			},
			url: {
				type: 'string',
				nullable: true,
				description:
					'The short-lived URL that you use to redirect a user to Stripe to submit their identity information. This URL expires after 48 hours and can only be used once. Don’t store it, log it, send it in emails or expose it to anyone other than the user. Refer to our docs on [verifying identity documents](https://docs.stripe.com/identity/verify-identity-documents?platform=web&type=redirect) to learn how to redirect users to Stripe.',
				maxLength: 5000,
			},
			verification_flow: {
				type: 'string',
				description:
					'The configuration token of a verification flow from the dashboard.',
				maxLength: 5000,
			},
			verified_outputs: {
				nullable: true,
				description: 'The user’s verified data.',
				anyOf: [{ $ref: 'gelato_verified_outputs' }],
			},
		},
	}),
	inbound_transfers: () => ({
		type: 'object',
		description: '',
		required: ['billing_details', 'type'],
		properties: {
			billing_details: { $ref: 'treasury_shared_resource_billing_details' },
			type: {
				type: 'string',
				description:
					'The type of the payment method used in the InboundTransfer.',
				enum: ['us_bank_account'],
			},
			us_bank_account: {
				$ref: 'inbound_transfers_payment_method_details_us_bank_account',
			},
		},
	}),
	inbound_transfers_payment_method_details_us_bank_account: () => ({
		type: 'object',
		description: '',
		required: [
			'account_holder_type',
			'account_type',
			'bank_name',
			'fingerprint',
			'last4',
			'network',
			'routing_number',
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
				description: 'Name of the bank associated with the bank account.',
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
				description: 'ID of the mandate used to make this payment.',
			},
			network: {
				type: 'string',
				description:
					'The network rails used. See the [docs](https://docs.stripe.com/treasury/money-movement/timelines) to learn more about money movement timelines for each network type.',
				enum: ['ach'],
			},
			routing_number: {
				type: 'string',
				nullable: true,
				description: 'Routing number of the bank account.',
				maxLength: 5000,
			},
		},
	}),
	insights_resources_payment_evaluation_address: () => ({
		type: 'object',
		description: 'Address data.',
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
	insights_resources_payment_evaluation_billing_details: () => ({
		type: 'object',
		description: 'Billing details attached to the payment method.',
		required: ['address', 'email', 'name', 'phone'],
		properties: {
			address: { $ref: 'insights_resources_payment_evaluation_address' },
			email: {
				type: 'string',
				nullable: true,
				description: 'Email address.',
				maxLength: 5000,
			},
			name: {
				type: 'string',
				nullable: true,
				description: 'Full name.',
				maxLength: 5000,
			},
			phone: {
				type: 'string',
				nullable: true,
				description: 'Billing phone number (including extension).',
				maxLength: 5000,
			},
		},
	}),
	insights_resources_payment_evaluation_client_device_metadata: () => ({
		type: 'object',
		description: 'Client device metadata attached to this payment evaluation.',
		required: ['radar_session'],
		properties: {
			radar_session: {
				type: 'string',
				description:
					'ID for the Radar Session associated with the payment evaluation. A [Radar Session](https://docs.stripe.com/radar/radar-session) is a snapshot of the browser metadata and device details that help Radar make more accurate predictions on your payments.',
				maxLength: 5000,
			},
		},
	}),
	insights_resources_payment_evaluation_customer_details: () => ({
		type: 'object',
		description: 'Customer details attached to this payment evaluation.',
		required: ['customer', 'customer_account', 'email', 'name', 'phone'],
		properties: {
			customer: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the customer associated with the payment evaluation.',
				maxLength: 5000,
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the Account representing the customer associated with the payment evaluation.',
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
				description: "The customer's full name or business name.",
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
	insights_resources_payment_evaluation_dispute_opened: () => ({
		type: 'object',
		description:
			'Dispute opened event details attached to this payment evaluation.',
		required: ['amount', 'currency', 'reason'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'Amount to dispute for this payment. A positive integer representing how much to charge in [the smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (for example, 100 cents to charge 1.00 USD or 100 to charge 100 Yen, a zero-decimal currency).',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			reason: {
				type: 'string',
				description: 'Reason given by cardholder for dispute.',
				enum: [
					'account_not_available',
					'credit_not_processed',
					'customer_initiated',
					'duplicate',
					'fraudulent',
					'general',
					'noncompliant',
					'product_not_received',
					'product_unacceptable',
					'subscription_canceled',
					'unrecognized',
				],
			},
		},
	}),
	insights_resources_payment_evaluation_early_fraud_warning_received: () => ({
		type: 'object',
		description:
			'Early Fraud Warning Received event details attached to this payment evaluation.',
		required: ['fraud_type'],
		properties: {
			fraud_type: {
				type: 'string',
				description: 'The type of fraud labeled by the issuer.',
				enum: [
					'made_with_lost_card',
					'made_with_stolen_card',
					'other',
					'unauthorized_use_of_card',
				],
			},
		},
	}),
	insights_resources_payment_evaluation_event: () => ({
		type: 'object',
		description: 'Event reported for this payment evaluation.',
		required: ['occurred_at', 'type'],
		properties: {
			dispute_opened: {
				$ref: 'insights_resources_payment_evaluation_dispute_opened',
			},
			early_fraud_warning_received: {
				$ref: 'insights_resources_payment_evaluation_early_fraud_warning_received',
			},
			occurred_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'Timestamp when the event occurred.',
			},
			refunded: { $ref: 'insights_resources_payment_evaluation_refunded' },
			type: {
				type: 'string',
				description:
					'Indicates the type of event attached to the payment evaluation.',
				enum: [
					'dispute_opened',
					'early_fraud_warning_received',
					'refunded',
					'user_intervention_raised',
					'user_intervention_resolved',
				],
			},
			user_intervention_raised: {
				$ref: 'insights_resources_payment_evaluation_user_intervention_raised',
			},
			user_intervention_resolved: {
				$ref: 'insights_resources_payment_evaluation_user_intervention_resolved',
			},
		},
	}),
	insights_resources_payment_evaluation_merchant_blocked: () => ({
		type: 'object',
		description:
			'Details of a merchant_blocked outcome attached to this payment evaluation.',
		required: ['reason'],
		properties: {
			reason: {
				type: 'string',
				description: 'The reason the payment was blocked by the merchant.',
				enum: [
					'authentication_required',
					'blocked_for_fraud',
					'invalid_payment',
					'other',
				],
			},
		},
	}),
	insights_resources_payment_evaluation_money_movement_card: () => ({
		type: 'object',
		description: 'Money Movement card details attached to this payment.',
		required: ['customer_presence', 'payment_type'],
		properties: {
			customer_presence: {
				type: 'string',
				nullable: true,
				description:
					'Describes the presence of the customer during the payment.',
				enum: ['off_session', 'on_session'],
			},
			payment_type: {
				type: 'string',
				nullable: true,
				description: 'Describes the type of payment.',
				enum: ['one_off', 'recurring', 'setup_one_off', 'setup_recurring'],
			},
		},
	}),
	insights_resources_payment_evaluation_money_movement_details: () => ({
		type: 'object',
		description: 'Money Movement details attached to this payment.',
		required: ['card', 'money_movement_type'],
		properties: {
			card: {
				nullable: true,
				description: 'Describes card money movement details.',
				anyOf: [
					{ $ref: 'insights_resources_payment_evaluation_money_movement_card' },
				],
			},
			money_movement_type: {
				type: 'string',
				description: 'Describes the type of money movement.',
				enum: ['card'],
			},
		},
	}),
	insights_resources_payment_evaluation_outcome: () => ({
		type: 'object',
		description: 'Outcome details for this payment evaluation.',
		required: ['type'],
		properties: {
			merchant_blocked: {
				$ref: 'insights_resources_payment_evaluation_merchant_blocked',
			},
			payment_intent_id: {
				type: 'string',
				description:
					'The PaymentIntent ID associated with the payment evaluation.',
				maxLength: 5000,
			},
			rejected: { $ref: 'insights_resources_payment_evaluation_rejected' },
			succeeded: { $ref: 'insights_resources_payment_evaluation_succeeded' },
			type: {
				type: 'string',
				description: 'Indicates the outcome of the payment evaluation.',
				enum: [
					'failed',
					'merchant_blocked',
					'rejected',
					'rerouted',
					'succeeded',
				],
			},
		},
	}),
	insights_resources_payment_evaluation_payment_details: () => ({
		type: 'object',
		description: 'Payment details attached to this payment evaluation.',
		required: [
			'amount',
			'currency',
			'description',
			'money_movement_details',
			'payment_method_details',
			'shipping_details',
			'statement_descriptor',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'Amount intended to be collected by this payment. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (e.g., 100 cents to charge $1.00 or 100 to charge ¥100, a zero-decimal currency). The minimum amount is $0.50 US or [equivalent in charge currency](https://docs.stripe.com/currencies#minimum-and-maximum-charge-amounts). The amount value supports up to eight digits (e.g., a value of 99999999 for a USD charge of $999,999.99).',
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
			money_movement_details: {
				nullable: true,
				description: "Details about the payment's customer presence and type.",
				anyOf: [
					{
						$ref: 'insights_resources_payment_evaluation_money_movement_details',
					},
				],
			},
			payment_method_details: {
				nullable: true,
				description: 'Details about the payment method used for the payment.',
				anyOf: [
					{
						$ref: 'insights_resources_payment_evaluation_payment_method_details',
					},
				],
			},
			shipping_details: {
				nullable: true,
				description: 'Shipping details for the payment evaluation.',
				anyOf: [{ $ref: 'insights_resources_payment_evaluation_shipping' }],
			},
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description: 'Payment statement descriptor.',
				maxLength: 5000,
			},
		},
	}),
	insights_resources_payment_evaluation_payment_method_details: () => ({
		type: 'object',
		description: 'Payment method details attached to this payment evaluation.',
		required: ['billing_details', 'payment_method'],
		properties: {
			billing_details: {
				nullable: true,
				description:
					'Billing information associated with the payment evaluation.',
				anyOf: [
					{ $ref: 'insights_resources_payment_evaluation_billing_details' },
				],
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
				description: 'The payment method used in this payment evaluation.',
			},
		},
	}),
	insights_resources_payment_evaluation_refunded: () => ({
		type: 'object',
		description: 'Refunded Event details attached to this payment evaluation.',
		required: ['amount', 'currency', 'reason'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'Amount refunded for this payment. A positive integer representing how much to charge in [the smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (for example, 100 cents to charge 1.00 USD or 100 to charge 100 Yen, a zero-decimal currency).',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			reason: {
				type: 'string',
				description: 'Indicates the reason for the refund.',
				enum: ['duplicate', 'fraudulent', 'other', 'requested_by_customer'],
			},
		},
	}),
	insights_resources_payment_evaluation_rejected: () => ({
		type: 'object',
		description:
			'Details of an rejected outcome attached to this payment evaluation.',
		properties: {
			card: { $ref: 'insights_resources_payment_evaluation_rejected_card' },
		},
	}),
	insights_resources_payment_evaluation_rejected_card: () => ({
		type: 'object',
		description:
			'Details of an rejected card outcome attached to this payment evaluation.',
		required: [
			'address_line1_check',
			'address_postal_code_check',
			'cvc_check',
			'reason',
		],
		properties: {
			address_line1_check: {
				type: 'string',
				description: 'Result of the address line 1 check.',
				enum: ['fail', 'pass', 'unavailable', 'unchecked'],
			},
			address_postal_code_check: {
				type: 'string',
				description:
					'Indicates whether the cardholder provided a postal code and if it matched the cardholder’s billing address.',
				enum: ['fail', 'pass', 'unavailable', 'unchecked'],
			},
			cvc_check: {
				type: 'string',
				description: 'Result of the CVC check.',
				enum: ['fail', 'pass', 'unavailable', 'unchecked'],
			},
			reason: {
				type: 'string',
				description: "Card issuer's reason for the network decline.",
				enum: [
					'authentication_failed',
					'do_not_honor',
					'expired',
					'incorrect_cvc',
					'incorrect_number',
					'incorrect_postal_code',
					'insufficient_funds',
					'invalid_account',
					'lost_card',
					'other',
					'processing_error',
					'reported_stolen',
					'try_again_later',
				],
			},
		},
	}),
	insights_resources_payment_evaluation_shipping: () => ({
		type: 'object',
		description: 'Shipping details attached to this payment.',
		required: ['address', 'name', 'phone'],
		properties: {
			address: { $ref: 'insights_resources_payment_evaluation_address' },
			name: {
				type: 'string',
				nullable: true,
				description: 'Shipping name.',
				maxLength: 5000,
			},
			phone: {
				type: 'string',
				nullable: true,
				description: 'Shipping phone number.',
				maxLength: 5000,
			},
		},
	}),
	insights_resources_payment_evaluation_signal_v2: () => ({
		type: 'object',
		description:
			'A payment evaluation signal with evaluated_at, risk_level, and score fields.',
		required: ['evaluated_at', 'risk_level', 'score'],
		properties: {
			evaluated_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'The time when this signal was evaluated.',
			},
			risk_level: {
				type: 'string',
				description: 'Risk level of this signal, based on the score.',
				enum: [
					'elevated',
					'highest',
					'low',
					'normal',
					'not_assessed',
					'unknown',
				],
			},
			score: {
				type: 'number',
				nullable: true,
				description:
					'Numeric score for this signal, returned with two decimal places. Possible values for evaluated payments are between 0 and 100, where higher scores indicate a higher likelihood of the signal being true.',
			},
		},
	}),
	insights_resources_payment_evaluation_signals: () => ({
		type: 'object',
		description: 'Collection of signals for this payment evaluation.',
		required: [
			'early_fraud_warning',
			'fraudulent_dispute',
			'fraudulent_payment',
		],
		properties: {
			early_fraud_warning: {
				nullable: true,
				description:
					'The likelihood that this `PaymentEvaluation` results in an early fraud warning.',
				anyOf: [{ $ref: 'insights_resources_payment_evaluation_signal_v2' }],
			},
			fraudulent_dispute: {
				nullable: true,
				description:
					'The likelihood that this `PaymentEvaluation` results in a dispute with reason code `fraudulent`.',
				anyOf: [{ $ref: 'insights_resources_payment_evaluation_signal_v2' }],
			},
			fraudulent_payment: {
				$ref: 'insights_resources_payment_evaluation_signal_v2',
			},
		},
	}),
	insights_resources_payment_evaluation_succeeded: () => ({
		type: 'object',
		description:
			'Details of a succeeded outcome attached to this payment evaluation.',
		properties: {
			card: { $ref: 'insights_resources_payment_evaluation_succeeded_card' },
		},
	}),
	insights_resources_payment_evaluation_succeeded_card: () => ({
		type: 'object',
		description:
			'Details of an succeeded card outcome attached to this payment evaluation.',
		required: ['address_line1_check', 'address_postal_code_check', 'cvc_check'],
		properties: {
			address_line1_check: {
				type: 'string',
				description: 'Result of the address line 1 check.',
				enum: ['fail', 'pass', 'unavailable', 'unchecked'],
			},
			address_postal_code_check: {
				type: 'string',
				description:
					'Indicates whether the cardholder provided a postal code and if it matched the cardholder’s billing address.',
				enum: ['fail', 'pass', 'unavailable', 'unchecked'],
			},
			cvc_check: {
				type: 'string',
				description: 'Result of the CVC check.',
				enum: ['fail', 'pass', 'unavailable', 'unchecked'],
			},
		},
	}),
	insights_resources_payment_evaluation_user_intervention_raised: () => ({
		type: 'object',
		description:
			'User intervention raised event details attached to this payment evaluation',
		required: ['key', 'type'],
		properties: {
			custom: {
				$ref: 'insights_resources_payment_evaluation_user_intervention_raised_custom',
			},
			key: {
				type: 'string',
				description: 'Unique identifier for the user intervention event.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description: 'Type of user intervention raised.',
				enum: ['3ds', 'captcha', 'custom'],
			},
		},
	}),
	insights_resources_payment_evaluation_user_intervention_raised_custom:
		() => ({
			type: 'object',
			description:
				'User intervention raised custom event details attached to this payment evaluation',
			required: ['type'],
			properties: {
				type: {
					type: 'string',
					description:
						'Custom type of user intervention raised. The string must use a snake case description for the type of intervention performed.',
					maxLength: 5000,
				},
			},
		}),
	insights_resources_payment_evaluation_user_intervention_resolved: () => ({
		type: 'object',
		description:
			'User Intervention Resolved Event details attached to this payment evaluation',
		required: ['key', 'outcome'],
		properties: {
			key: {
				type: 'string',
				description:
					'Unique ID of this intervention. Use this to provide the result.',
				maxLength: 5000,
			},
			outcome: {
				type: 'string',
				nullable: true,
				description: 'Result of the intervention if it has been completed.',
				enum: ['abandoned', 'failed', 'passed'],
			},
		},
	}),
	internal_card: () => ({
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
				description: 'Two-letter ISO code representing the country of the card',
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
				description: "Two digit number representing the card's expiration year",
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'The last 4 digits of the card',
				maxLength: 5000,
			},
		},
	}),
	invoice: () => ({
		type: 'object',
		description:
			'Invoices are statements of amounts owed by a customer, and are either generated one-off, or generated periodically from a subscription. They contain [invoice items](https://docs.stripe.com/api#invoiceitems), and proration adjustments that may be caused by subscription upgrades/downgrades (if necessary). If your invoice is configured to be billed through automatic charges, Stripe automatically finalizes your invoice and attempts payment. Note that finalizing the invoice, [when automatic](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection), does not happen...',
		required: [
			'account_country',
			'account_name',
			'account_tax_ids',
			'amount_due',
			'amount_overpaid',
			'amount_paid',
			'amount_remaining',
			'amount_shipping',
			'application',
			'attempt_count',
			'attempted',
			'automatic_tax',
			'automatically_finalizes_at',
			'billing_reason',
			'collection_method',
			'created',
			'currency',
			'custom_fields',
			'customer',
			'customer_account',
			'customer_address',
			'customer_email',
			'customer_name',
			'customer_phone',
			'customer_shipping',
			'customer_tax_exempt',
			'default_payment_method',
			'default_source',
			'default_tax_rates',
			'description',
			'discounts',
			'due_date',
			'effective_at',
			'ending_balance',
			'footer',
			'from_invoice',
			'issuer',
			'last_finalization_error',
			'latest_revision',
			'lines',
			'livemode',
			'metadata',
			'next_payment_attempt',
			'number',
			'object',
			'on_behalf_of',
			'parent',
			'payment_settings',
			'period_end',
			'period_start',
			'post_payment_credit_notes_amount',
			'pre_payment_credit_notes_amount',
			'receipt_number',
			'rendering',
			'shipping_cost',
			'shipping_details',
			'starting_balance',
			'statement_descriptor',
			'status',
			'status_transitions',
			'subtotal',
			'subtotal_excluding_tax',
			'test_clock',
			'total',
			'total_discount_amounts',
			'total_excluding_tax',
			'total_pretax_credit_amounts',
			'total_taxes',
			'webhooks_delivered_at',
		],
		properties: {
			account_country: {
				type: 'string',
				nullable: true,
				description:
					'The country of the business associated with this invoice, most often the business creating the invoice.',
				maxLength: 5000,
			},
			account_name: {
				type: 'string',
				nullable: true,
				description:
					'The public name of the business associated with this invoice, most often the business creating the invoice.',
				maxLength: 5000,
			},
			account_tax_ids: {
				type: 'array',
				nullable: true,
				description:
					'The account tax IDs associated with the invoice. Only editable when the invoice is a draft.',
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
			amount_due: {
				type: 'integer',
				description:
					"Final amount due at this time for this invoice. If the invoice's total is smaller than the minimum charge amount, for example, or if there is account credit that can be applied to the invoice, the `amount_due` may be 0. If there is a positive `starting_balance` for the invoice (the customer owes money), the `amount_due` will also take that into account. The charge that gets generated for the invoice will be for the amount specified in `amount_due`.",
			},
			amount_overpaid: {
				type: 'integer',
				description:
					"Amount that was overpaid on the invoice. The amount overpaid is credited to the customer's credit balance.",
			},
			amount_paid: {
				type: 'integer',
				description:
					'The amount, in cents (or local equivalent), that was paid.',
			},
			amount_paid_off_stripe: {
				type: 'integer',
				description:
					'Amount, in cents (or local equivalent), that was paid on the invoice outside of Stripe.',
			},
			amount_remaining: {
				type: 'integer',
				description:
					'The difference between amount_due and amount_paid, in cents (or local equivalent).',
			},
			amount_shipping: {
				type: 'integer',
				description: 'This is the sum of all the shipping amounts.',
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
				description: 'ID of the Connect Application that created the invoice.',
			},
			attempt_count: {
				type: 'integer',
				description:
					'Number of payment attempts made for this invoice, from the perspective of the payment retry schedule. Any payment attempt counts as the first attempt, and subsequently only automatic retries increment the attempt count. In other words, manual payment attempts after the first attempt do not affect the retry schedule. If a failure is returned with a non-retryable return code, the invoice can no longer be retried unless a new payment method is obtained. Retries will continue to be scheduled, and attempt_count will continue to increment, but retries will only be executed if a new payment...',
			},
			attempted: {
				type: 'boolean',
				description:
					'Whether an attempt has been made to pay the invoice. An invoice is not attempted until 1 hour after the `invoice.created` webhook, for example, so you might not want to display that invoice as unpaid to your users.',
			},
			auto_advance: {
				type: 'boolean',
				description:
					"Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action.",
			},
			automatic_tax: { $ref: 'automatic_tax' },
			automatically_finalizes_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The time when this invoice is currently scheduled to be automatically finalized. The field will be `null` if the invoice is not scheduled to finalize in the future. If the invoice is not in the draft state, this field will always be `null` - see `finalized_at` for the time when an already-finalized invoice was finalized.',
			},
			billing_reason: {
				type: 'string',
				nullable: true,
				description:
					'Indicates the reason why the invoice was created. * `manual`: Unrelated to a subscription, for example, created via the invoice editor. * `subscription`: No longer in use. Applies to subscriptions from before May 2018 where no distinction was made between updates, cycles, and thresholds. * `subscription_create`: A new subscription was created. * `subscription_cycle`: A subscription advanced into a new period. * `subscription_threshold`: A subscription reached a billing threshold. * `subscription_update`: A subscription was updated. * `upcoming`: Reserved for upcoming invoices created...',
				enum: [
					'automatic_pending_invoice_item_invoice',
					'manual',
					'quote_accept',
					'subscription',
					'subscription_create',
					'subscription_cycle',
					'subscription_threshold',
					'subscription_update',
					'upcoming',
				],
			},
			collection_method: {
				type: 'string',
				description:
					'Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this invoice using the default source attached to the customer. When sending an invoice, Stripe will email this invoice to the customer with payment instructions.',
				enum: ['charge_automatically', 'send_invoice'],
			},
			confirmation_secret: {
				nullable: true,
				description:
					'The confirmation secret associated with this invoice. Currently, this contains the client_secret of the PaymentIntent that Stripe creates during invoice finalization.',
				anyOf: [{ $ref: 'invoices_resource_confirmation_secret' }],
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
			custom_fields: {
				type: 'array',
				nullable: true,
				description: 'Custom fields displayed on the invoice.',
				items: { $ref: 'invoice_setting_custom_field' },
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
				description: 'The ID of the customer to bill.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description: 'The ID of the account representing the customer to bill.',
				maxLength: 5000,
			},
			customer_address: {
				nullable: true,
				description:
					"The customer's address. Until the invoice is finalized, this field will equal `customer.address`. Once the invoice is finalized, this field will no longer be updated.",
				anyOf: [{ $ref: 'address' }],
			},
			customer_email: {
				type: 'string',
				nullable: true,
				description:
					"The customer's email. Until the invoice is finalized, this field will equal `customer.email`. Once the invoice is finalized, this field will no longer be updated.",
				maxLength: 5000,
			},
			customer_name: {
				type: 'string',
				nullable: true,
				description:
					"The customer's name. Until the invoice is finalized, this field will equal `customer.name`. Once the invoice is finalized, this field will no longer be updated.",
				maxLength: 5000,
			},
			customer_phone: {
				type: 'string',
				nullable: true,
				description:
					"The customer's phone number. Until the invoice is finalized, this field will equal `customer.phone`. Once the invoice is finalized, this field will no longer be updated.",
				maxLength: 5000,
			},
			customer_shipping: {
				nullable: true,
				description:
					"The customer's shipping information. Until the invoice is finalized, this field will equal `customer.shipping`. Once the invoice is finalized, this field will no longer be updated.",
				anyOf: [{ $ref: 'shipping' }],
			},
			customer_tax_exempt: {
				type: 'string',
				nullable: true,
				description:
					"The customer's tax exempt status. Until the invoice is finalized, this field will equal `customer.tax_exempt`. Once the invoice is finalized, this field will no longer be updated.",
				enum: ['exempt', 'none', 'reverse'],
			},
			customer_tax_ids: {
				type: 'array',
				nullable: true,
				description:
					"The customer's tax IDs. Until the invoice is finalized, this field will contain the same tax IDs as `customer.tax_ids`. Once the invoice is finalized, this field will no longer be updated.",
				items: { $ref: 'invoices_resource_invoice_tax_id' },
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
					"ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. If not set, defaults to the subscription's default payment method, if any, or to the default payment method in the customer's invoice settings.",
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
					"ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state. If not set, defaults to the subscription's default source, if any, or to the customer's default source.",
			},
			default_tax_rates: {
				type: 'array',
				description: 'The tax rates applied to this invoice, if any.',
				items: { $ref: 'tax_rate' },
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					"An arbitrary string attached to the object. Often useful for displaying to users. Referenced as 'memo' in the Dashboard.",
				maxLength: 5000,
			},
			discounts: {
				type: 'array',
				description:
					'The discounts applied to the invoice. Line item discounts are applied before invoice discounts. Use `expand[]=discounts` to expand each discount.',
				items: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded discount or deleted_discount object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
				},
			},
			due_date: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The date on which payment for this invoice is due. This value will be `null` for invoices where `collection_method=charge_automatically`.',
			},
			effective_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					"The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the invoice PDF and receipt.",
			},
			ending_balance: {
				type: 'integer',
				nullable: true,
				description:
					'Ending customer balance after the invoice is finalized. Invoices are finalized approximately an hour after successful webhook delivery or when payment collection is attempted for the invoice. If the invoice has not been finalized yet, this will be null.',
			},
			footer: {
				type: 'string',
				nullable: true,
				description: 'Footer displayed on the invoice.',
				maxLength: 5000,
			},
			from_invoice: {
				nullable: true,
				description:
					'Details of the invoice that was cloned. See the [revision documentation](https://docs.stripe.com/invoicing/invoice-revisions) for more details.',
				anyOf: [{ $ref: 'invoices_resource_from_invoice' }],
			},
			hosted_invoice_url: {
				type: 'string',
				nullable: true,
				description:
					'The URL for the hosted invoice page, which allows customers to view and pay an invoice. If the invoice has not been finalized yet, this will be null.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description:
					'Unique identifier for the object. For preview invoices created using the [create preview](https://stripe.com/docs/api/invoices/create_preview) endpoint, this id will be prefixed with `upcoming_in`.',
				maxLength: 5000,
			},
			invoice_pdf: {
				type: 'string',
				nullable: true,
				description:
					'The link to download the PDF for the invoice. If the invoice has not been finalized yet, this will be null.',
				maxLength: 5000,
			},
			issuer: { $ref: 'connect_account_reference' },
			last_finalization_error: {
				nullable: true,
				description:
					'The error encountered during the previous attempt to finalize the invoice. This field is cleared when the invoice is successfully finalized.',
				anyOf: [{ $ref: 'api_errors' }],
			},
			latest_revision: {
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
					'The ID of the most recent non-draft revision of this invoice',
			},
			lines: {
				type: 'object',
				description:
					'The individual line items that make up the invoice. `lines` is sorted as follows: (1) pending invoice items (including prorations) in reverse chronological order, (2) subscription items in reverse chronological order, and (3) invoice items added after invoice creation in chronological order.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'line_item' },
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
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			next_payment_attempt: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The time at which payment will next be attempted. This value will be `null` for invoices where `collection_method=send_invoice`.',
			},
			number: {
				type: 'string',
				nullable: true,
				description:
					"A unique, identifying string that appears on emails sent to the customer for this invoice. This starts with the customer's unique invoice_prefix if it is specified.",
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['invoice'],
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
					'The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.',
			},
			parent: {
				nullable: true,
				description: 'The parent that generated this invoice',
				anyOf: [
					{ $ref: 'billing_bill_resource_invoicing_parents_invoice_parent' },
				],
			},
			payment_settings: { $ref: 'invoices_payment_settings' },
			payments: {
				type: 'object',
				description:
					'Payments for this invoice. Use [invoice payment](https://docs.stripe.com/api/invoice-payment) to get more details.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'invoice_payment' },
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
			period_end: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The latest timestamp at which invoice items can be associated with this invoice. Use the [line item period](https://docs.stripe.com/api/invoices/line_item#invoice_line_item_object-period) to get the service period for each price.',
			},
			period_start: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The earliest timestamp at which invoice items can be associated with this invoice. Use the [line item period](https://docs.stripe.com/api/invoices/line_item#invoice_line_item_object-period) to get the service period for each price.',
			},
			post_payment_credit_notes_amount: {
				type: 'integer',
				description:
					'Total amount of all post-payment credit notes issued for this invoice.',
			},
			pre_payment_credit_notes_amount: {
				type: 'integer',
				description:
					'Total amount of all pre-payment credit notes issued for this invoice.',
			},
			receipt_number: {
				type: 'string',
				nullable: true,
				description:
					'This is the transaction number that appears on email receipts sent for this invoice.',
				maxLength: 5000,
			},
			rendering: {
				nullable: true,
				description:
					'The rendering-related settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.',
				anyOf: [{ $ref: 'invoices_resource_invoice_rendering' }],
			},
			shipping_cost: {
				nullable: true,
				description:
					'The details of the cost of shipping, including the ShippingRate applied on the invoice.',
				anyOf: [{ $ref: 'invoices_resource_shipping_cost' }],
			},
			shipping_details: {
				nullable: true,
				description:
					'Shipping details for the invoice. The Invoice PDF will use the `shipping_details` value if it is set, otherwise the PDF will render the shipping address from the customer.',
				anyOf: [{ $ref: 'shipping' }],
			},
			starting_balance: {
				type: 'integer',
				description:
					'Starting customer balance before the invoice is finalized. If the invoice has not been finalized yet, this will be the current customer balance. For revision invoices, this also includes any customer balance that was applied to the original invoice.',
			},
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					"Extra information about an invoice for the customer's credit card statement.",
				maxLength: 5000,
			},
			status: {
				type: 'string',
				nullable: true,
				description:
					'The status of the invoice, one of `draft`, `open`, `paid`, `uncollectible`, or `void`. [Learn more](https://docs.stripe.com/billing/invoices/workflow#workflow-overview)',
				enum: ['draft', 'open', 'paid', 'uncollectible', 'void'],
			},
			status_details: { $ref: 'invoices_resource_status_details' },
			status_transitions: { $ref: 'invoices_resource_status_transitions' },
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
			},
			subtotal: {
				type: 'integer',
				description:
					'Total of all subscriptions, invoice items, and prorations on the invoice before any invoice level discount or exclusive tax is applied. Item discounts are already incorporated',
			},
			subtotal_excluding_tax: {
				type: 'integer',
				nullable: true,
				description:
					'The integer amount in cents (or local equivalent) representing the subtotal of the invoice before any invoice level discount or tax is applied. Item discounts are already incorporated',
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
				description: 'ID of the test clock this invoice belongs to.',
			},
			threshold_reason: { $ref: 'invoice_threshold_reason' },
			total: {
				type: 'integer',
				description: 'Total after discounts and taxes.',
			},
			total_discount_amounts: {
				type: 'array',
				nullable: true,
				description:
					'The aggregate amounts calculated per discount across all line items.',
				items: { $ref: 'discounts_resource_discount_amount' },
			},
			total_excluding_tax: {
				type: 'integer',
				nullable: true,
				description:
					'The integer amount in cents (or local equivalent) representing the total amount of the invoice including all discounts but excluding all tax.',
			},
			total_pretax_credit_amounts: {
				type: 'array',
				nullable: true,
				description:
					'Contains pretax credit amounts (ex: discount, credit grants, etc) that apply to this invoice. This is a combined list of total_pretax_credit_amounts across all invoice line items.',
				items: { $ref: 'invoices_resource_pretax_credit_amount' },
			},
			total_taxes: {
				type: 'array',
				nullable: true,
				description: 'The aggregate tax information of all line items.',
				items: { $ref: 'billing_bill_resource_invoicing_taxes_tax' },
			},
			webhooks_delivered_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Invoices are automatically paid or sent 1 hour after webhooks are delivered, or until all webhook delivery attempts have [been exhausted](https://docs.stripe.com/billing/webhooks#understand). This field tracks the time when webhooks for this invoice were successfully delivered. If the invoice had no webhooks to deliver, this will be set while the invoice is being created.',
			},
		},
	}),
	invoice_installments_card: () => ({
		type: 'object',
		description: '',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				nullable: true,
				description: 'Whether Installments are enabled for this Invoice.',
			},
		},
	}),
	invoice_item_proration_credited_items: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			invoice_item: {
				type: 'string',
				description:
					'When `type` is `invoice_item`, the invoice item id for the debited invoice item corresponding to this credit proration.',
				maxLength: 5000,
			},
			invoice_line_item_details: { $ref: 'credited_items_invoice_line_items' },
			type: {
				type: 'string',
				description:
					'Whether the credit references a pending invoice item or one or more invoice line items on an invoice.',
				enum: ['invoice_item', 'invoice_line_items'],
			},
		},
	}),
	invoice_item_threshold_reason: () => ({
		type: 'object',
		description: '',
		required: ['line_item_ids', 'usage_gte'],
		properties: {
			line_item_ids: {
				type: 'array',
				description:
					'The IDs of the line items that triggered the threshold invoice.',
				items: { type: 'string', maxLength: 5000 },
			},
			usage_gte: {
				type: 'integer',
				description:
					'The quantity threshold boundary that applied to the given line item.',
			},
		},
	}),
	invoice_line_item_period: () => ({
		type: 'object',
		description: '',
		required: ['end', 'start'],
		properties: {
			end: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The end of the period, which must be greater than or equal to the start. This value is inclusive.',
			},
			start: {
				type: 'integer',
				format: 'unix-time',
				description: 'The start of the period. This value is inclusive.',
			},
		},
	}),
	invoice_mandate_options_card: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'amount_type', 'description'],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description:
					'Amount to be charged for future payments, specified in the presentment currency.',
			},
			amount_type: {
				type: 'string',
				nullable: true,
				description:
					'One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.',
				enum: ['fixed', 'maximum'],
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'A description of the mandate or subscription that is meant to be displayed to the customer.',
				maxLength: 200,
			},
		},
	}),
	invoice_mandate_options_payto: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'amount_type', 'purpose'],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description:
					"The maximum amount that can be collected in a single invoice. If you don't specify a maximum, then there is no limit.",
			},
			amount_type: {
				type: 'string',
				nullable: true,
				description: 'Only `maximum` is supported.',
				enum: ['fixed', 'maximum'],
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
		},
	}),
	invoice_payment: () => ({
		type: 'object',
		description:
			'Invoice Payments represent payments made against invoices. Invoice Payments can be accessed in two ways: 1. By expanding the `payments` field on the [Invoice](https://docs.stripe.com/api#invoice) resource. 2. By using the Invoice Payment retrieve and list endpoints. Invoice Payments include the mapping between payment objects, such as Payment Intent, and Invoices. This resource and its endpoints allows you to easily track if a payment is associated with a specific invoice and monitor the allocation details of the payments.',
		required: [
			'amount_paid',
			'amount_requested',
			'created',
			'currency',
			'id',
			'invoice',
			'is_default',
			'livemode',
			'object',
			'payment',
			'status',
			'status_transitions',
		],
		properties: {
			amount_paid: {
				type: 'integer',
				nullable: true,
				description:
					'Amount that was actually paid for this invoice, in cents (or local equivalent). This field is null until the payment is `paid`. This amount can be less than the `amount_requested` if the PaymentIntent’s `amount_received` is not sufficient to pay all of the invoices that it is attached to.',
			},
			amount_requested: {
				type: 'integer',
				description:
					'Amount intended to be paid toward this invoice, in cents (or local equivalent)',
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
				description: 'The invoice that was paid.',
			},
			is_default: {
				type: 'boolean',
				description:
					'Stripe automatically creates a default InvoicePayment when the invoice is finalized, and keeps it synchronized with the invoice’s `amount_remaining`. The PaymentIntent associated with the default payment can’t be edited or canceled directly.',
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
				enum: ['invoice_payment'],
			},
			payment: { $ref: 'invoices_payments_invoice_payment_associated_payment' },
			status: {
				type: 'string',
				description:
					'The status of the payment, one of `open`, `paid`, or `canceled`.',
				maxLength: 5000,
			},
			status_transitions: {
				$ref: 'invoices_payments_invoice_payment_status_transitions',
			},
		},
	}),
	invoice_payment_method_options_acss_debit: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'invoice_payment_method_options_acss_debit_mandate_options',
			},
			verification_method: {
				type: 'string',
				description:
					'Bank account verification method. The default value is `automatic`.',
				enum: ['automatic', 'instant', 'microdeposits'],
			},
		},
	}),
	invoice_payment_method_options_acss_debit_mandate_options: () => ({
		type: 'object',
		description: '',
		required: ['transaction_type'],
		properties: {
			transaction_type: {
				type: 'string',
				nullable: true,
				description: 'Transaction type of the mandate.',
				enum: ['business', 'personal'],
			},
		},
	}),
	invoice_payment_method_options_bancontact: () => ({
		type: 'object',
		description: '',
		required: ['preferred_language'],
		properties: {
			preferred_language: {
				type: 'string',
				description:
					'Preferred language of the Bancontact authorization page that the customer is redirected to.',
				enum: ['de', 'en', 'fr', 'nl'],
			},
		},
	}),
	invoice_payment_method_options_billie: () => ({
		type: 'object',
		description: '',
		properties: {
			company_details: {
				$ref: 'invoice_payment_method_options_billie_company_details',
			},
			reference: {
				type: 'string',
				nullable: true,
				description:
					'An identifier or reference that this payment corresponds to.',
				maxLength: 5000,
			},
		},
	}),
	invoice_payment_method_options_billie_company_details: () => ({
		type: 'object',
		description: '',
		required: ['registered_name', 'registration_number', 'vat'],
		properties: {
			registered_address: {
				$ref: 'invoice_payment_method_options_billie_company_details_registered_address',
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
	invoice_payment_method_options_billie_company_details_registered_address:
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
	invoice_payment_method_options_blik: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	invoice_payment_method_options_card: () => ({
		type: 'object',
		description: '',
		required: ['request_three_d_secure'],
		properties: {
			installments: { $ref: 'invoice_installments_card' },
			request_three_d_secure: {
				type: 'string',
				nullable: true,
				description:
					'We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.',
				enum: ['any', 'automatic', 'challenge'],
			},
		},
	}),
	invoice_payment_method_options_customer_balance: () => ({
		type: 'object',
		description: '',
		required: ['funding_type'],
		properties: {
			bank_transfer: {
				$ref: 'invoice_payment_method_options_customer_balance_bank_transfer',
			},
			funding_type: {
				type: 'string',
				nullable: true,
				description:
					'The funding method type to be used when there are not enough funds in the customer balance. Permitted values include: `bank_transfer`.',
				enum: ['bank_transfer'],
			},
		},
	}),
	invoice_payment_method_options_customer_balance_bank_transfer: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			eu_bank_transfer: {
				$ref: 'invoice_payment_method_options_customer_balance_bank_transfer_eu_bank_transfer',
			},
			type: {
				type: 'string',
				nullable: true,
				description:
					'The bank transfer type that can be used for funding. Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.',
			},
		},
	}),
	invoice_payment_method_options_customer_balance_bank_transfer_eu_bank_transfer:
		() => ({
			type: 'object',
			description: '',
			required: ['country'],
			properties: {
				country: {
					type: 'string',
					description:
						'The desired country code of the bank account information. Permitted values include: `DE`, `FR`, `IE`, or `NL`.',
					enum: ['BE', 'DE', 'ES', 'FR', 'IE', 'NL'],
				},
			},
		}),
	invoice_payment_method_options_konbini: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	invoice_payment_method_options_mandate_options_upi: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'amount_type', 'description', 'end_date'],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description: 'Amount to be charged for future payments.',
			},
			amount_type: {
				type: 'string',
				nullable: true,
				description:
					'One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.',
				enum: ['fixed', 'maximum'],
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'A description of the mandate or subscription that is meant to be displayed to the customer.',
				maxLength: 20,
			},
			end_date: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'End date of the mandate or subscription.',
			},
		},
	}),
	invoice_payment_method_options_payto: () => ({
		type: 'object',
		description: '',
		properties: { mandate_options: { $ref: 'invoice_mandate_options_payto' } },
	}),
	invoice_payment_method_options_pix: () => ({
		type: 'object',
		description: '',
		required: ['amount_includes_iof'],
		properties: {
			amount_includes_iof: {
				type: 'string',
				nullable: true,
				description: 'Determines if the amount includes the IOF tax.',
				enum: ['always', 'never'],
			},
			expires_after_seconds: {
				type: 'integer',
				description:
					'The number of seconds after PaymentIntent confirmation when the Pix expires (between 60 and 1209600, inclusive). If unspecified, defaults to 14400 seconds (4 hours).',
			},
		},
	}),
	invoice_payment_method_options_sepa_debit: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	invoice_payment_method_options_upi: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'invoice_payment_method_options_mandate_options_upi',
			},
		},
	}),
	invoice_payment_method_options_us_bank_account: () => ({
		type: 'object',
		description: '',
		properties: {
			financial_connections: {
				$ref: 'invoice_payment_method_options_us_bank_account_linked_account_options',
			},
			verification_method: {
				type: 'string',
				description:
					'Bank account verification method. The default value is `automatic`.',
				enum: ['automatic', 'instant', 'microdeposits'],
			},
		},
	}),
	invoice_payment_method_options_us_bank_account_linked_account_options:
		() => ({
			type: 'object',
			description: '',
			required: ['prefetch'],
			properties: {
				filters: {
					$ref: 'invoice_payment_method_options_us_bank_account_linked_account_options_filters',
				},
				permissions: {
					type: 'array',
					description:
						'The list of permissions to request. The `payment_method` permission must be included.',
					items: {
						type: 'string',
						enum: ['balances', 'ownership', 'payment_method', 'transactions'],
					},
				},
				prefetch: {
					type: 'array',
					nullable: true,
					description:
						'Data features requested to be retrieved upon account creation.',
					items: {
						type: 'string',
						enum: ['balances', 'ownership', 'transactions'],
					},
				},
			},
		}),
	invoice_payment_method_options_us_bank_account_linked_account_options_filters:
		() => ({
			type: 'object',
			description: '',
			properties: {
				account_subcategories: {
					type: 'array',
					description:
						'The account subcategories to use to filter for possible accounts to link. Valid subcategories are `checking` and `savings`.',
					items: { type: 'string', enum: ['checking', 'savings'] },
				},
			},
		}),
	invoice_rendering_pdf: () => ({
		type: 'object',
		description: '',
		required: ['page_size'],
		properties: {
			page_size: {
				type: 'string',
				nullable: true,
				description:
					'Page size of invoice pdf. Options include a4, letter, and auto. If set to auto, page size will be switched to a4 or letter based on customer locale.',
				enum: ['a4', 'auto', 'letter'],
			},
		},
	}),
	invoice_rendering_template: () => ({
		type: 'object',
		description:
			'Invoice Rendering Templates are used to configure how invoices are rendered on surfaces like the PDF. Invoice Rendering Templates can be created from within the Dashboard, and they can be used over the API when creating invoices.',
		required: [
			'created',
			'id',
			'livemode',
			'metadata',
			'nickname',
			'object',
			'status',
			'version',
		],
		properties: {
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
			nickname: {
				type: 'string',
				nullable: true,
				description:
					'A brief description of the template, hidden from customers',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['invoice_rendering_template'],
			},
			status: {
				type: 'string',
				description:
					'The status of the template, one of `active` or `archived`.',
				enum: ['active', 'archived'],
			},
			version: {
				type: 'integer',
				description:
					'Version of this template; version increases by one when an update on the template changes any field that controls invoice rendering',
			},
		},
	}),
	invoice_setting_checkout_rendering_options: () => ({
		type: 'object',
		description: '',
		required: ['amount_tax_display', 'template'],
		properties: {
			amount_tax_display: {
				type: 'string',
				nullable: true,
				description:
					'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.',
				maxLength: 5000,
			},
			template: {
				type: 'string',
				nullable: true,
				description:
					'ID of the invoice rendering template to be used for the generated invoice.',
				maxLength: 5000,
			},
		},
	}),
	invoice_setting_custom_field: () => ({
		type: 'object',
		description: '',
		required: ['name', 'value'],
		properties: {
			name: {
				type: 'string',
				description: 'The name of the custom field.',
				maxLength: 5000,
			},
			value: {
				type: 'string',
				description: 'The value of the custom field.',
				maxLength: 5000,
			},
		},
	}),
	invoice_setting_customer_rendering_options: () => ({
		type: 'object',
		description: '',
		required: ['amount_tax_display', 'template'],
		properties: {
			amount_tax_display: {
				type: 'string',
				nullable: true,
				description:
					'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.',
				maxLength: 5000,
			},
			template: {
				type: 'string',
				nullable: true,
				description:
					"ID of the invoice rendering template to be used for this customer's invoices. If set, the template will be used on all invoices for this customer unless a template is set directly on the invoice.",
				maxLength: 5000,
			},
		},
	}),
	invoice_setting_customer_setting: () => ({
		type: 'object',
		description: '',
		required: [
			'custom_fields',
			'default_payment_method',
			'footer',
			'rendering_options',
		],
		properties: {
			custom_fields: {
				type: 'array',
				nullable: true,
				description:
					'Default custom fields to be displayed on invoices for this customer.',
				items: { $ref: 'invoice_setting_custom_field' },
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
					"ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices.",
			},
			footer: {
				type: 'string',
				nullable: true,
				description:
					'Default footer to be displayed on invoices for this customer.',
				maxLength: 5000,
			},
			rendering_options: {
				nullable: true,
				description:
					'Default options for invoice PDF rendering for this customer.',
				anyOf: [{ $ref: 'invoice_setting_customer_rendering_options' }],
			},
		},
	}),
	invoice_setting_quote_setting: () => ({
		type: 'object',
		description: '',
		required: [
			'custom_fields',
			'days_until_due',
			'description',
			'footer',
			'issuer',
		],
		properties: {
			custom_fields: {
				type: 'array',
				nullable: true,
				description:
					'A list of up to 4 custom fields to be displayed on the invoice.',
				items: { $ref: 'invoice_setting_custom_field' },
			},
			days_until_due: {
				type: 'integer',
				nullable: true,
				description:
					'Number of days within which a customer must pay invoices generated by this quote. This value will be `null` for quotes where `collection_method=charge_automatically`.',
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
	invoice_setting_subscription_schedule_phase_setting: () => ({
		type: 'object',
		description: '',
		required: [
			'account_tax_ids',
			'custom_fields',
			'days_until_due',
			'description',
			'footer',
			'issuer',
		],
		properties: {
			account_tax_ids: {
				type: 'array',
				nullable: true,
				description:
					'The account tax IDs associated with this phase of the subscription schedule. Will be set on invoices generated by this phase of the subscription schedule.',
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
			days_until_due: {
				type: 'integer',
				nullable: true,
				description:
					'Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `billing=charge_automatically`.',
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
			issuer: {
				nullable: true,
				description:
					'The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.',
				anyOf: [{ $ref: 'connect_account_reference' }],
			},
		},
	}),
	invoice_setting_subscription_schedule_setting: () => ({
		type: 'object',
		description: '',
		required: [
			'account_tax_ids',
			'custom_fields',
			'days_until_due',
			'description',
			'footer',
			'issuer',
		],
		properties: {
			account_tax_ids: {
				type: 'array',
				nullable: true,
				description:
					'The account tax IDs associated with the subscription schedule. Will be set on invoices generated by the subscription schedule.',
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
			days_until_due: {
				type: 'integer',
				nullable: true,
				description:
					'Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `billing=charge_automatically`.',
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
	invoice_threshold_reason: () => ({
		type: 'object',
		description: '',
		required: ['amount_gte', 'item_reasons'],
		properties: {
			amount_gte: {
				type: 'integer',
				nullable: true,
				description:
					'The total invoice amount threshold boundary if it triggered the threshold invoice.',
			},
			item_reasons: {
				type: 'array',
				description:
					'Indicates which line items triggered a threshold invoice.',
				items: { $ref: 'invoice_item_threshold_reason' },
			},
		},
	}),
};
