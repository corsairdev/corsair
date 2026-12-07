// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData1: Record<string, () => unknown> = {
	billing_details: () => ({
		type: 'object',
		description: '',
		required: ['address', 'email', 'name', 'phone', 'tax_id'],
		properties: {
			address: {
				nullable: true,
				description: 'Billing address.',
				anyOf: [{ $ref: 'address' }],
			},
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
			tax_id: {
				type: 'string',
				nullable: true,
				description:
					'Taxpayer identification number. Used only for transactions between LATAM buyers and non-LATAM sellers.',
				maxLength: 5000,
			},
		},
	}),
	billing_meter_resource_aggregation_settings: () => ({
		type: 'object',
		description: '',
		required: ['formula'],
		properties: {
			formula: {
				type: 'string',
				description: 'Specifies how events are aggregated.',
				enum: ['count', 'last', 'sum'],
			},
		},
	}),
	billing_meter_resource_billing_meter_event_adjustment_cancel: () => ({
		type: 'object',
		description: '',
		required: ['identifier'],
		properties: {
			identifier: {
				type: 'string',
				nullable: true,
				description: 'Unique identifier for the event.',
				maxLength: 100,
			},
		},
	}),
	billing_meter_resource_billing_meter_status_transitions: () => ({
		type: 'object',
		description: '',
		required: ['deactivated_at'],
		properties: {
			deactivated_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The time the meter was deactivated, if any. Measured in seconds since Unix epoch.',
			},
		},
	}),
	billing_meter_resource_billing_meter_value: () => ({
		type: 'object',
		description: '',
		required: ['event_payload_key'],
		properties: {
			event_payload_key: {
				type: 'string',
				description:
					'The key in the meter event payload to use as the value for this meter.',
				maxLength: 5000,
			},
		},
	}),
	billing_meter_resource_customer_mapping_settings: () => ({
		type: 'object',
		description: '',
		required: ['event_payload_key', 'type'],
		properties: {
			event_payload_key: {
				type: 'string',
				description:
					'The key in the meter event payload to use for mapping the event to a customer.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description: 'The method for mapping a meter event to a customer.',
				enum: ['by_id'],
			},
		},
	}),
	'billing_portal.configuration': () => ({
		type: 'object',
		description:
			'A portal configuration describes the functionality and behavior you embed in a portal session. Related guide: [Configure the customer portal](https://docs.stripe.com/customer-management/configure-portal).',
		required: [
			'active',
			'application',
			'business_profile',
			'created',
			'default_return_url',
			'features',
			'id',
			'is_default',
			'livemode',
			'login_page',
			'metadata',
			'name',
			'object',
			'updated',
		],
		properties: {
			active: {
				type: 'boolean',
				description:
					'Whether the configuration is active and can be used to create portal sessions.',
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
				description:
					'ID of the Connect Application that created the configuration.',
			},
			business_profile: { $ref: 'portal_business_profile' },
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			default_return_url: {
				type: 'string',
				nullable: true,
				description:
					"The default URL to redirect customers to when they click on the portal's link to return to your website. This can be [overridden](https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url) when creating the session.",
				maxLength: 5000,
			},
			features: { $ref: 'portal_features' },
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			is_default: {
				type: 'boolean',
				description:
					'Whether the configuration is the default. If `true`, this configuration can be managed in the Dashboard and portal sessions will use this configuration unless it is overriden when creating the session.',
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			login_page: { $ref: 'portal_login_page' },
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
				description: 'The name of the configuration.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['billing_portal.configuration'],
			},
			updated: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was last updated. Measured in seconds since the Unix epoch.',
			},
		},
	}),
	'billing_portal.session': () => ({
		type: 'object',
		description:
			"The Billing customer portal is a Stripe-hosted UI for subscription and billing management. A portal configuration describes the functionality and features that you want to provide to your customers through the portal. A portal session describes the instantiation of the customer portal for a particular customer. By visiting the session's URL, the customer can manage their subscriptions and billing details. For security reasons, sessions are short-lived and will expire if the customer does not visit the URL. Create sessions on-demand when customers intend to manage their subscriptions and...",
		required: [
			'configuration',
			'created',
			'customer',
			'customer_account',
			'flow',
			'id',
			'livemode',
			'locale',
			'object',
			'on_behalf_of',
			'return_url',
			'url',
		],
		properties: {
			after_expiration: {
				nullable: true,
				description: 'Behavior after the portal session expires.',
				anyOf: [{ $ref: 'portal_after_expiration' }],
			},
			configuration: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded billing_portal.configuration object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The configuration used by this session, describing the features available.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			customer: {
				type: 'string',
				description: 'The ID of the customer for this session.',
				maxLength: 5000,
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description: 'The ID of the account for this session.',
				maxLength: 5000,
			},
			flow: {
				nullable: true,
				description:
					'Information about a specific flow for the customer to go through. See the [docs](https://docs.stripe.com/customer-management/portal-deep-links) to learn more about using customer portal deep links and flows.',
				anyOf: [{ $ref: 'portal_flows_flow' }],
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
			locale: {
				type: 'string',
				nullable: true,
				description:
					'The IETF language tag of the locale Customer Portal is displayed in. If blank or auto, the customer’s `preferred_locales` or browser’s locale is used.',
				enum: [
					'auto',
					'bg',
					'cs',
					'da',
					'de',
					'el',
					'en',
					'en-AU',
					'en-CA',
					'en-GB',
					'en-IE',
					'en-IN',
					'en-NZ',
					'en-SG',
					'es',
					'es-419',
					'et',
					'fi',
					'fil',
					'fr',
					'fr-CA',
					'hr',
					'hu',
					'id',
					'it',
					'ja',
					'ko',
					'lt',
					'lv',
					'ms',
					'mt',
					'nb',
					'nl',
					'pl',
					'pt',
					'pt-BR',
					'ro',
					'ru',
					'sk',
					'sl',
					'sv',
					'th',
					'tr',
					'vi',
					'zh',
					'zh-HK',
					'zh-TW',
				],
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['billing_portal.session'],
			},
			on_behalf_of: {
				type: 'string',
				nullable: true,
				description:
					"The account for which the session was created on behalf of. When specified, only subscriptions and invoices with this `on_behalf_of` account appear in the portal. For more information, see the [docs](https://docs.stripe.com/connect/separate-charges-and-transfers#settlement-merchant). Use the [Accounts API](https://docs.stripe.com/api/accounts/object#account_object-settings-branding) to modify the `on_behalf_of` account's branding settings, which the portal displays.",
				maxLength: 5000,
			},
			return_url: {
				type: 'string',
				nullable: true,
				description:
					"The URL to redirect customers to when they click on the portal's link to return to your website.",
				maxLength: 5000,
			},
			url: {
				type: 'string',
				description:
					'The short-lived URL of the session that gives customers access to the customer portal.',
				maxLength: 5000,
			},
		},
	}),
	cancellation_details: () => ({
		type: 'object',
		description: '',
		required: ['comment', 'feedback', 'feedback_option', 'reason'],
		properties: {
			comment: {
				type: 'string',
				nullable: true,
				description:
					'Additional comments about why the user canceled the subscription, if the subscription was canceled explicitly by the user.',
				maxLength: 5000,
			},
			feedback: {
				type: 'string',
				nullable: true,
				description:
					'The customer submitted reason for why they canceled, if the subscription was canceled explicitly by the user.',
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
			feedback_option: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded billing.feedback_option object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'Customized feedback options that provide deeper insight into why the subscription was canceled, if the subscription was canceled explicitly by the user.',
			},
			reason: {
				type: 'string',
				nullable: true,
				description: 'Why this subscription was canceled.',
				enum: [
					'canceled_by_retention_policy',
					'cancellation_requested',
					'payment_disputed',
					'payment_failed',
				],
			},
		},
	}),
	capability: () => ({
		type: 'object',
		description:
			'This is an object representing a capability for a Stripe account. Related guide: [Account capabilities](https://docs.stripe.com/connect/account-capabilities)',
		required: [
			'account',
			'id',
			'object',
			'requested',
			'requested_at',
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
				description:
					'The account for which the capability enables functionality.',
			},
			future_requirements: { $ref: 'account_capability_future_requirements' },
			id: {
				type: 'string',
				description: 'The identifier for the capability.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['capability'],
			},
			requested: {
				type: 'boolean',
				description: 'Whether the capability has been requested.',
			},
			requested_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which the capability was requested. Measured in seconds since the Unix epoch.',
			},
			requirements: { $ref: 'account_capability_requirements' },
			status: {
				type: 'string',
				description: 'The status of the capability.',
				enum: ['active', 'inactive', 'pending', 'unrequested'],
			},
		},
	}),
	card: () => ({
		type: 'object',
		description:
			'You can store multiple cards on a customer in order to charge the customer later. You can also store multiple debit cards on a recipient in order to transfer to those cards later. This API is deprecated. Use the [PaymentMethods API](https://docs.stripe.com/api/payment_methods) instead. Related guide: [Card payments with Sources](https://docs.stripe.com/sources/cards)',
		required: [
			'address_city',
			'address_country',
			'address_line1',
			'address_line1_check',
			'address_line2',
			'address_state',
			'address_zip',
			'address_zip_check',
			'brand',
			'country',
			'cvc_check',
			'dynamic_last4',
			'exp_month',
			'exp_year',
			'funding',
			'id',
			'last4',
			'metadata',
			'name',
			'object',
			'regulated_status',
			'tokenization_method',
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
					'The account this card belongs to. Only applicable on Accounts (not customers or recipients) This property is only available when returned as an [External Account](https://docs.stripe.com/api/external_account_cards/object) where [controller.is_controller](https://docs.stripe.com/api/accounts/object#account_object-controller-is_controller) is `true`.',
			},
			address_city: {
				type: 'string',
				nullable: true,
				description: 'City/District/Suburb/Town/Village.',
				maxLength: 5000,
			},
			address_country: {
				type: 'string',
				nullable: true,
				description: 'Billing address country, if provided when creating card.',
				maxLength: 5000,
			},
			address_line1: {
				type: 'string',
				nullable: true,
				description: 'Address line 1 (Street address/PO Box/Company name).',
				maxLength: 5000,
			},
			address_line1_check: {
				type: 'string',
				nullable: true,
				description:
					'If `address_line1` was provided, results of the check: `pass`, `fail`, `unavailable`, or `unchecked`.',
				maxLength: 5000,
			},
			address_line2: {
				type: 'string',
				nullable: true,
				description: 'Address line 2 (Apartment/Suite/Unit/Building).',
				maxLength: 5000,
			},
			address_state: {
				type: 'string',
				nullable: true,
				description: 'State/County/Province/Region.',
				maxLength: 5000,
			},
			address_zip: {
				type: 'string',
				nullable: true,
				description: 'ZIP or postal code.',
				maxLength: 5000,
			},
			address_zip_check: {
				type: 'string',
				nullable: true,
				description:
					'If `address_zip` was provided, results of the check: `pass`, `fail`, `unavailable`, or `unchecked`.',
				maxLength: 5000,
			},
			allow_redisplay: {
				type: 'string',
				nullable: true,
				description:
					'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to “unspecified”.',
				enum: ['always', 'limited', 'unspecified'],
			},
			available_payout_methods: {
				type: 'array',
				nullable: true,
				description:
					'A set of available payout methods for this card. Only values from this set should be passed as the `method` when creating a payout.',
				items: { type: 'string', enum: ['instant', 'standard'] },
			},
			brand: {
				type: 'string',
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
			currency: {
				type: 'string',
				format: 'currency',
				nullable: true,
				description:
					'Three-letter [ISO code for currency](https://www.iso.org/iso-4217-currency-codes.html) in lowercase. Must be a [supported currency](https://docs.stripe.com/currencies). Only applicable on accounts (not customers or recipients). The card can be used as a transfer destination for funds in this currency. This property is only available when returned as an [External Account](https://docs.stripe.com/api/external_account_cards/object) where [controller.is_controller](https://docs.stripe.com/api/accounts/object#account_object-controller-is_controller) is `true`.',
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
					'The customer that this card belongs to. This attribute will not be in the card object if the card belongs to an account or recipient instead.',
			},
			cvc_check: {
				type: 'string',
				nullable: true,
				description:
					"If a CVC was provided, results of the check: `pass`, `fail`, `unavailable`, or `unchecked`. A result of unchecked indicates that CVC was provided but hasn't been checked yet. Checks are typically performed when attaching a card to a Customer object, or when creating a charge. For more details, see [Check if a card is valid without a charge](https://support.stripe.com/questions/check-if-a-card-is-valid-without-a-charge).",
				maxLength: 5000,
			},
			default_for_currency: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether this card is the default external account for its currency. This property is only available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts.',
			},
			description: {
				type: 'string',
				description:
					'A high-level description of the type of cards issued in this range. (For internal use only and not typically available in standard API requests.)',
				maxLength: 5000,
			},
			dynamic_last4: {
				type: 'string',
				nullable: true,
				description:
					'(For tokenized numbers only.) The last four digits of the device account number.',
				maxLength: 5000,
			},
			exp_month: {
				type: 'integer',
				description:
					"Two-digit number representing the card's expiration month.",
			},
			exp_year: {
				type: 'integer',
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
				description:
					'Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			iin: {
				type: 'string',
				description:
					'Issuer identification number of the card. (For internal use only and not typically available in standard API requests.)',
				maxLength: 5000,
			},
			issuer: {
				type: 'string',
				description:
					"The name of the card's issuing bank. (For internal use only and not typically available in standard API requests.)",
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				description: 'The last four digits of the card.',
				maxLength: 5000,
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
				description: 'Cardholder name.',
				maxLength: 5000,
			},
			networks: { $ref: 'token_card_networks' },
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['card'],
			},
			regulated_status: {
				type: 'string',
				nullable: true,
				description: 'Status of a card based on the card issuer.',
				enum: ['regulated', 'unregulated'],
			},
			status: {
				type: 'string',
				nullable: true,
				description:
					'For external accounts that are cards, possible values are `new` and `errored`. If a payout fails, the status is set to `errored` and [scheduled payouts](https://stripe.com/docs/payouts#payout-schedule) are stopped until account details are updated.',
				maxLength: 5000,
			},
			tokenization_method: {
				type: 'string',
				nullable: true,
				description:
					'If the card number is tokenized, this is the method that was used. Can be `android_pay` (includes Google Pay), `apple_pay`, `masterpass`, `visa_checkout`, or null.',
				maxLength: 5000,
			},
		},
	}),
	card_generated_from_payment_method_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			card_present: { $ref: 'payment_method_details_card_present' },
			type: {
				type: 'string',
				description:
					'The type of payment method transaction-specific details from the transaction that generated this `card` payment method. Always `card_present`.',
				maxLength: 5000,
			},
		},
	}),
	card_issuing_account_terms_of_service: () => ({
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
	card_mandate_payment_method_details: () => ({
		type: 'object',
		description: '',
		properties: {
			india: { $ref: 'card_mandate_payment_method_details_india' },
		},
	}),
	card_mandate_payment_method_details_india: () => ({
		type: 'object',
		description: '',
		required: ['inactive_reason'],
		properties: {
			inactive_reason: {
				type: 'string',
				nullable: true,
				description:
					'The reason why the mandate has an `inactive` status. This field is only populated if the mandate is inactive.',
				enum: [
					'canceled',
					'card_not_supported',
					'currency_not_supported',
					'expired',
					'issuer_not_supported',
					'processing_error',
					'undetermined',
				],
			},
		},
	}),
	cash_balance: () => ({
		type: 'object',
		description:
			"A customer's `Cash balance` represents real funds. Customers can add funds to their cash balance by sending a bank transfer. These funds can be used for payment and can eventually be paid out to your bank account.",
		required: [
			'available',
			'customer',
			'customer_account',
			'livemode',
			'object',
			'settings',
		],
		properties: {
			available: {
				type: 'object',
				nullable: true,
				description:
					'A hash of all cash balances available to this customer. You cannot delete a customer with any cash balances, even if the balance is 0. Amounts are represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
				additionalProperties: { type: 'integer' },
			},
			customer: {
				type: 'string',
				description:
					'The ID of the customer whose cash balance this object represents.',
				maxLength: 5000,
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					'The ID of an Account representing a customer whose cash balance this object represents.',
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
				enum: ['cash_balance'],
			},
			settings: { $ref: 'customer_balance_customer_balance_settings' },
		},
	}),
	charge: () => ({
		type: 'object',
		description:
			'The `Charge` object represents a single attempt to move money into your Stripe account. PaymentIntent confirmation is the most common way to create Charges, but [Account Debits](https://docs.stripe.com/connect/account-debits) may also create Charges. The create and capture methods are deprecated and will be deleted soon. If your integration uses either of them, you need to update it to use a different payment flow, such as [the Payment Intents API](https://docs.stripe.com/payments/payment-intents).',
		required: [
			'amount',
			'amount_captured',
			'amount_refunded',
			'application',
			'application_fee',
			'application_fee_amount',
			'balance_transaction',
			'billing_details',
			'calculated_statement_descriptor',
			'captured',
			'created',
			'currency',
			'customer',
			'description',
			'disputed',
			'failure_balance_transaction',
			'failure_code',
			'failure_message',
			'fraud_details',
			'id',
			'livemode',
			'metadata',
			'object',
			'on_behalf_of',
			'outcome',
			'paid',
			'payment_intent',
			'payment_method',
			'payment_method_details',
			'receipt_email',
			'receipt_number',
			'receipt_url',
			'refunded',
			'review',
			'shipping',
			'source',
			'source_transfer',
			'statement_descriptor',
			'statement_descriptor_suffix',
			'status',
			'transfer_data',
			'transfer_group',
		],
		properties: {
			amount: {
				type: 'integer',
				description:
					'Amount intended to be collected by this payment. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (e.g., 100 cents to charge $1.00 or 100 to charge ¥100, a zero-decimal currency). The minimum amount is $0.50 US or [equivalent in charge currency](https://docs.stripe.com/currencies#minimum-and-maximum-charge-amounts). The amount value supports up to eight digits (e.g., a value of 99999999 for a USD charge of $999,999.99).',
			},
			amount_captured: {
				type: 'integer',
				description:
					'Amount in cents (or local equivalent) captured (can be less than the amount attribute on the charge if a partial capture was made).',
			},
			amount_refunded: {
				type: 'integer',
				description:
					'Amount in cents (or local equivalent) refunded (can be less than the amount attribute on the charge if a partial refund was issued).',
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
				description: 'ID of the Connect application that created the charge.',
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
					'The application fee (if any) for the charge. [See the Connect documentation](https://docs.stripe.com/connect/direct-charges#collect-fees) for details.',
			},
			application_fee_amount: {
				type: 'integer',
				nullable: true,
				description:
					'The amount of the application fee (if any) requested for the charge. [See the Connect documentation](https://docs.stripe.com/connect/direct-charges#collect-fees) for details.',
			},
			authorization_code: {
				type: 'string',
				description: 'Authorization code on the charge.',
				maxLength: 5000,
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
					'ID of the balance transaction that describes the impact of this charge on your account balance (not including refunds or disputes).',
			},
			billing_details: { $ref: 'billing_details' },
			calculated_statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					"The full statement descriptor that is passed to card networks, and that is displayed on your customers' credit card and bank statements. Allows you to see what the statement descriptor looks like after the static and dynamic portions are combined. This value only exists for card payments.",
				maxLength: 5000,
			},
			captured: {
				type: 'boolean',
				description:
					'If the charge was created without capturing, this Boolean represents whether it is still uncaptured or has since been captured.',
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
				description: 'ID of the customer this charge is for if one exists.',
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 40000,
			},
			disputed: {
				type: 'boolean',
				description: 'Whether the charge has been disputed.',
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
					'ID of the balance transaction that describes the reversal of the balance on your account due to payment failure.',
			},
			failure_code: {
				type: 'string',
				nullable: true,
				description:
					'Error code explaining reason for charge failure if available (see [the errors section](https://docs.stripe.com/error-codes) for a list of codes).',
				maxLength: 5000,
			},
			failure_message: {
				type: 'string',
				nullable: true,
				description:
					'Message to user further explaining reason for charge failure if available.',
				maxLength: 5000,
			},
			fraud_details: {
				nullable: true,
				description: 'Information on fraud assessments for the charge.',
				anyOf: [{ $ref: 'charge_fraud_details' }],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			level3: { $ref: 'level3' },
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
				enum: ['charge'],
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
					'The account (if any) the charge was made on behalf of without triggering an automatic transfer. See the [Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers) for details.',
			},
			outcome: {
				nullable: true,
				description:
					'Details about whether the payment was accepted, and why. See [understanding declines](https://docs.stripe.com/declines) for details.',
				anyOf: [{ $ref: 'charge_outcome' }],
			},
			paid: {
				type: 'boolean',
				description:
					'`true` if the charge succeeded, or was successfully authorized for later capture.',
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
				description:
					'ID of the PaymentIntent associated with this charge, if one exists.',
			},
			payment_method: {
				type: 'string',
				nullable: true,
				description: 'ID of the payment method used in this charge.',
				maxLength: 5000,
			},
			payment_method_details: {
				nullable: true,
				description:
					'Details about the payment method at the time of the transaction.',
				anyOf: [{ $ref: 'payment_method_details' }],
			},
			presentment_details: {
				$ref: 'payment_flows_payment_intent_presentment_details',
			},
			radar_options: { $ref: 'radar_radar_options' },
			receipt_email: {
				type: 'string',
				nullable: true,
				description:
					'This is the email address that the receipt for this charge was sent to.',
				maxLength: 5000,
			},
			receipt_number: {
				type: 'string',
				nullable: true,
				description:
					'This is the transaction number that appears on email receipts sent for this charge. This attribute will be `null` until a receipt has been sent.',
				maxLength: 5000,
			},
			receipt_url: {
				type: 'string',
				nullable: true,
				description:
					'This is the URL to view the receipt for this charge. The receipt is kept up-to-date to the latest state of the charge, including any refunds. If the charge is for an Invoice, the receipt will be stylized as an Invoice receipt.',
				maxLength: 5000,
			},
			refunded: {
				type: 'boolean',
				description:
					'Whether the charge has been fully refunded. If the charge is only partially refunded, this attribute will still be false.',
			},
			refunds: {
				type: 'object',
				nullable: true,
				description: 'A list of refunds that have been applied to the charge.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'refund' },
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
			review: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded review object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'ID of the review associated with this charge if one exists.',
			},
			shipping: {
				nullable: true,
				description: 'Shipping information for the charge.',
				anyOf: [{ $ref: 'shipping' }],
			},
			source: {
				nullable: true,
				description:
					'This is a legacy field that will be removed in the future. It contains the Source, Card, or BankAccount object used for the charge. For details about the payment method used for this charge, refer to `payment_method` or `payment_method_details` instead.',
				anyOf: [{ $ref: 'payment_source' }],
			},
			source_transfer: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded transfer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The transfer ID which created this charge. Only present if the charge came from another Stripe account. [See the Connect documentation](https://docs.stripe.com/connect/destination-charges) for details.',
			},
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					"For a non-card charge, text that appears on the customer's statement as the statement descriptor. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors). For a card charge, this value is ignored unless you don't specify a `statement_descriptor_suffix`, in which case this value is used as the suffix.",
				maxLength: 5000,
			},
			statement_descriptor_suffix: {
				type: 'string',
				nullable: true,
				description:
					"Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement. If the account has no prefix value, the suffix is concatenated to the account's statement descriptor.",
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'The status of the payment is either `succeeded`, `pending`, or `failed`.',
				enum: ['failed', 'pending', 'succeeded'],
			},
			transfer: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded transfer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'ID of the transfer to the `destination` account (only applicable if the charge was created using the `destination` parameter).',
			},
			transfer_data: {
				nullable: true,
				description:
					'An optional dictionary including the account to automatically transfer to as part of a destination charge. [See the Connect documentation](https://docs.stripe.com/connect/destination-charges) for details.',
				anyOf: [{ $ref: 'charge_transfer_data' }],
			},
			transfer_group: {
				type: 'string',
				nullable: true,
				description:
					'A string that identifies this transaction as part of a group. See the [Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-options) for details.',
				maxLength: 5000,
			},
		},
	}),
	charge_fraud_details: () => ({
		type: 'object',
		description: '',
		properties: {
			stripe_report: {
				type: 'string',
				description:
					'Assessments from Stripe. If set, the value is `fraudulent`.',
				maxLength: 5000,
			},
			user_report: {
				type: 'string',
				description:
					'Assessments reported by you. If set, possible values of are `safe` and `fraudulent`.',
				maxLength: 5000,
			},
		},
	}),
	charge_outcome: () => ({
		type: 'object',
		description: '',
		required: [
			'advice_code',
			'network_advice_code',
			'network_decline_code',
			'network_status',
			'reason',
			'seller_message',
			'type',
		],
		properties: {
			advice_code: {
				type: 'string',
				nullable: true,
				description:
					'An enumerated value providing a more detailed explanation on [how to proceed with an error](https://docs.stripe.com/declines#retrying-issuer-declines).',
				enum: ['confirm_card_data', 'do_not_try_again', 'try_again_later'],
			},
			network_advice_code: {
				type: 'string',
				nullable: true,
				description:
					'For charges declined by the network, a 2 digit code which indicates the advice returned by the network on how to proceed with an error.',
				maxLength: 5000,
			},
			network_decline_code: {
				type: 'string',
				nullable: true,
				description:
					'For charges declined by the network, an alphanumeric code which indicates the reason the charge failed.',
				maxLength: 5000,
			},
			network_status: {
				type: 'string',
				nullable: true,
				description:
					'Possible values are `approved_by_network`, `declined_by_network`, `not_sent_to_network`, and `reversed_after_approval`. The value `reversed_after_approval` indicates the payment was [blocked by Stripe](https://docs.stripe.com/declines#blocked-payments) after bank authorization, and may temporarily appear as "pending" on a cardholder\'s statement.',
				maxLength: 5000,
			},
			reason: {
				type: 'string',
				nullable: true,
				description:
					"An enumerated value providing a more detailed explanation of the outcome's `type`. Charges blocked by Radar's default block rule have the value `highest_risk_level`. Charges placed in review by Radar's default review rule have the value `elevated_risk_level`. Charges blocked because the payment is unlikely to be authorized have the value `low_probability_of_authorization`. Charges authorized, blocked, or placed in review by custom rules have the value `rule`. See [understanding declines](https://docs.stripe.com/declines) for more details.",
				maxLength: 5000,
			},
			risk_level: {
				type: 'string',
				description:
					"Stripe Radar's evaluation of the riskiness of the payment. Possible values for evaluated payments are `normal`, `elevated`, `highest`. For non-card payments, and card-based payments predating the public assignment of risk levels, this field will have the value `not_assessed`. In the event of an error in the evaluation, this field will have the value `unknown`. This field is only available with Radar.",
				maxLength: 5000,
			},
			risk_score: {
				type: 'integer',
				description:
					"Stripe Radar's evaluation of the riskiness of the payment. Possible values for evaluated payments are between 0 and 100. For non-card payments, card-based payments predating the public assignment of risk scores, or in the event of an error during evaluation, this field will not be present. This field is only available with Radar for Fraud Teams.",
			},
			rule: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded radar.rule object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The ID of the Radar rule that matched the payment, if applicable.',
			},
			seller_message: {
				type: 'string',
				nullable: true,
				description:
					'A human-readable description of the outcome type and reason, designed for you (the recipient of the payment), not your customer.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description:
					'Possible values are `authorized`, `manual_review`, `issuer_declined`, `blocked`, and `invalid`. See [understanding declines](https://docs.stripe.com/declines) and [Radar reviews](https://docs.stripe.com/radar/reviews) for details.',
				maxLength: 5000,
			},
		},
	}),
	charge_transfer_data: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'destination'],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description:
					'The amount transferred to the destination account, if specified. By default, the entire charge amount is transferred to the destination account.',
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
					'ID of an existing, connected Stripe account to transfer funds to if `transfer_data` was specified in the charge request.',
			},
		},
	}),
	'checkout.session': () => ({
		type: 'object',
		description:
			"A Checkout Session represents your customer's session as they pay for one-time purchases or subscriptions through [Checkout](https://docs.stripe.com/payments/checkout) or [Payment Links](https://docs.stripe.com/payments/payment-links). We recommend creating a new Session each time your customer attempts to pay. Once payment is successful, the Checkout Session will contain a reference to the [Customer](https://docs.stripe.com/api/customers), and either the successful [PaymentIntent](https://docs.stripe.com/api/payment_intents) or an active...",
		required: [
			'adaptive_pricing',
			'after_expiration',
			'allow_promotion_codes',
			'allowed_payment_method_types',
			'amount_subtotal',
			'amount_total',
			'automatic_tax',
			'billing_address_collection',
			'cancel_url',
			'client_reference_id',
			'client_secret',
			'collected_information',
			'consent',
			'consent_collection',
			'created',
			'currency',
			'currency_conversion',
			'custom_fields',
			'custom_text',
			'customer',
			'customer_account',
			'customer_creation',
			'customer_details',
			'customer_email',
			'discounts',
			'expires_at',
			'id',
			'integration_identifier',
			'invoice',
			'invoice_creation',
			'livemode',
			'locale',
			'managed_payments',
			'metadata',
			'mode',
			'object',
			'origin_context',
			'payment_intent',
			'payment_link',
			'payment_method_collection',
			'payment_method_configuration_details',
			'payment_method_options',
			'payment_method_types',
			'payment_status',
			'permissions',
			'recovered_from',
			'saved_payment_method_options',
			'setup_intent',
			'shipping_address_collection',
			'shipping_cost',
			'shipping_options',
			'status',
			'submit_type',
			'subscription',
			'success_url',
			'total_details',
			'ui_mode',
			'url',
			'wallet_options',
		],
		properties: {
			adaptive_pricing: {
				nullable: true,
				description:
					'Settings for price localization with [Adaptive Pricing](https://docs.stripe.com/payments/checkout/adaptive-pricing).',
				anyOf: [{ $ref: 'payment_pages_checkout_session_adaptive_pricing' }],
			},
			after_expiration: {
				nullable: true,
				description:
					'When set, provides configuration for actions to take if this Checkout Session expires.',
				anyOf: [{ $ref: 'payment_pages_checkout_session_after_expiration' }],
			},
			allow_promotion_codes: {
				type: 'boolean',
				nullable: true,
				description: 'Enables user redeemable promotion codes.',
			},
			allowed_payment_method_types: {
				type: 'array',
				nullable: true,
				description:
					'A list of the types of payment methods (e.g., `card`) this Checkout Session can accept.',
				items: { type: 'string', maxLength: 5000 },
			},
			amount_subtotal: {
				type: 'integer',
				nullable: true,
				description:
					'Total of all items before discounts or taxes are applied.',
			},
			amount_total: {
				type: 'integer',
				nullable: true,
				description:
					'Total of all items after discounts and taxes are applied.',
			},
			automatic_tax: { $ref: 'payment_pages_checkout_session_automatic_tax' },
			billing_address_collection: {
				type: 'string',
				nullable: true,
				description:
					"Describes whether Checkout should collect the customer's billing address. Defaults to `auto`.",
				enum: ['auto', 'required'],
			},
			branding_settings: {
				$ref: 'payment_pages_checkout_session_branding_settings',
			},
			cancel_url: {
				type: 'string',
				nullable: true,
				description:
					'If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment and return to your website.',
				maxLength: 5000,
			},
			client_reference_id: {
				type: 'string',
				nullable: true,
				description:
					'A unique string to reference the Checkout Session. This can be a customer ID, a cart ID, or similar, and can be used to reconcile the Session with your internal systems.',
				maxLength: 5000,
			},
			client_secret: {
				type: 'string',
				nullable: true,
				description:
					'The client secret of your Checkout Session. Applies to Checkout Sessions with `ui_mode: embedded_page` or `ui_mode: elements`. For `ui_mode: embedded_page`, the client secret is to be used when initializing Stripe.js embedded checkout. For `ui_mode: elements`, use the client secret with [initCheckout](https://docs.stripe.com/js/custom_checkout/init) on your front end.',
				maxLength: 5000,
			},
			collected_information: {
				nullable: true,
				description:
					'Information about the customer collected within the Checkout Session.',
				anyOf: [
					{ $ref: 'payment_pages_checkout_session_collected_information' },
				],
			},
			consent: {
				nullable: true,
				description: 'Results of `consent_collection` for this session.',
				anyOf: [{ $ref: 'payment_pages_checkout_session_consent' }],
			},
			consent_collection: {
				nullable: true,
				description:
					'When set, provides configuration for the Checkout Session to gather active consent from customers.',
				anyOf: [{ $ref: 'payment_pages_checkout_session_consent_collection' }],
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
				nullable: true,
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			currency_conversion: {
				nullable: true,
				description:
					'Currency conversion details for [Adaptive Pricing](https://docs.stripe.com/payments/checkout/adaptive-pricing) sessions created before 2025-03-31.',
				anyOf: [{ $ref: 'payment_pages_checkout_session_currency_conversion' }],
			},
			custom_fields: {
				type: 'array',
				description:
					"Collect additional information from your customer using custom fields. Up to 3 fields are supported. You can't set this parameter if `ui_mode` is `elements`.",
				items: { $ref: 'payment_pages_checkout_session_custom_fields' },
			},
			custom_text: { $ref: 'payment_pages_checkout_session_custom_text' },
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
					'The ID of the customer for this Session. For Checkout Sessions in `subscription` mode or Checkout Sessions with `customer_creation` set as `always` in `payment` mode, Checkout will create a new customer object based on information provided during the payment flow unless an existing customer was provided when the Session was created.',
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description: 'The ID of the account for this Session.',
				maxLength: 5000,
			},
			customer_creation: {
				type: 'string',
				nullable: true,
				description:
					'Configure whether a Checkout Session creates a Customer when the Checkout Session completes.',
				enum: ['always', 'if_required'],
			},
			customer_details: {
				nullable: true,
				description:
					"The customer details including the customer's tax exempt status and the customer's tax IDs. Customer's address details are not present on Sessions in `setup` mode.",
				anyOf: [{ $ref: 'payment_pages_checkout_session_customer_details' }],
			},
			customer_email: {
				type: 'string',
				nullable: true,
				description:
					'If provided, this value will be used when the Customer object is created. If not provided, customers will be asked to enter their email address. Use this parameter to prefill customer data if you already have an email on file. To access information about the customer once the payment flow is complete, use the `customer` attribute.',
				maxLength: 5000,
			},
			discounts: {
				type: 'array',
				nullable: true,
				description:
					'List of coupons and promotion codes attached to the Checkout Session.',
				items: { $ref: 'payment_pages_checkout_session_discount' },
			},
			excluded_payment_method_types: {
				type: 'array',
				description:
					'A list of the types of payment methods (e.g., `card`) that should be excluded from this Checkout Session. This should only be used when payment methods for this Checkout Session are managed through the [Stripe Dashboard](https://dashboard.stripe.com/settings/payment_methods).',
				items: { type: 'string', maxLength: 5000 },
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'The timestamp at which the Checkout Session will expire.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			integration_identifier: {
				type: 'string',
				nullable: true,
				description:
					'The integration identifier for this Checkout Session. Multiple Checkout Sessions can have the same integration identifier.',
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
					'ID of the invoice created by the Checkout Session, if it exists.',
			},
			invoice_creation: {
				nullable: true,
				description:
					'Details on the state of invoice creation for the Checkout Session.',
				anyOf: [{ $ref: 'payment_pages_checkout_session_invoice_creation' }],
			},
			line_items: {
				type: 'object',
				description: 'The line items purchased by the customer.',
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
			locale: {
				type: 'string',
				nullable: true,
				description:
					"The IETF language tag of the locale Checkout is displayed in. If blank or `auto`, the browser's locale is used.",
				enum: [
					'auto',
					'bg',
					'cs',
					'da',
					'de',
					'el',
					'en',
					'en-GB',
					'es',
					'es-419',
					'et',
					'fi',
					'fil',
					'fr',
					'fr-CA',
					'hi-IN',
					'hr',
					'hu',
					'id',
					'it',
					'ja',
					'ko',
					'lt',
					'lv',
					'ms',
					'mt',
					'nb',
					'nl',
					'pl',
					'pt',
					'pt-BR',
					'ro',
					'ru',
					'sk',
					'sl',
					'sv',
					'th',
					'tr',
					'vi',
					'zh',
					'zh-HK',
					'zh-TW',
				],
			},
			managed_payments: {
				nullable: true,
				description:
					'Settings for Managed Payments for this Checkout Session and resulting [PaymentIntents](https://docs.stripe.com/api/payment_intents/object), [Invoices](https://docs.stripe.com/api/invoices/object), and [Subscriptions](https://docs.stripe.com/api/subscriptions/object).',
				anyOf: [{ $ref: 'payment_pages_checkout_session_managed_payments' }],
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			mode: {
				type: 'string',
				description: 'The mode of the Checkout Session.',
				enum: ['payment', 'setup', 'subscription'],
			},
			name_collection: {
				$ref: 'payment_pages_checkout_session_name_collection',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['checkout.session'],
			},
			optional_items: {
				type: 'array',
				nullable: true,
				description:
					'The optional items presented to the customer at checkout.',
				items: { $ref: 'payment_pages_checkout_session_optional_item' },
			},
			origin_context: {
				type: 'string',
				nullable: true,
				description:
					'Where the user is coming from. This informs the optimizations that are applied to the session.',
				enum: ['mobile_app', 'web'],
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
				description:
					"The ID of the PaymentIntent for Checkout Sessions in `payment` mode. You can't confirm or cancel the PaymentIntent for a Checkout Session. To cancel, [expire the Checkout Session](https://docs.stripe.com/api/checkout/sessions/expire) instead.",
			},
			payment_link: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_link object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The ID of the Payment Link that created this Session.',
			},
			payment_method_collection: {
				type: 'string',
				nullable: true,
				description:
					'Configure whether a Checkout Session should collect a payment method. Can only be set in `subscription` mode. Defaults to `always`.',
				enum: ['always', 'if_required'],
			},
			payment_method_configuration_details: {
				nullable: true,
				description:
					'Information about the payment method configuration used for this Checkout session if using dynamic payment methods.',
				anyOf: [
					{
						$ref: 'payment_method_config_biz_payment_method_configuration_details',
					},
				],
			},
			payment_method_options: {
				nullable: true,
				description:
					'Payment-method-specific configuration for the PaymentIntent or SetupIntent of this CheckoutSession.',
				anyOf: [{ $ref: 'checkout_session_payment_method_options' }],
			},
			payment_method_types: {
				type: 'array',
				description:
					'A list of the types of payment methods (e.g. card) this Checkout Session is allowed to accept.',
				items: { type: 'string', maxLength: 5000 },
			},
			payment_status: {
				type: 'string',
				description:
					"The payment status of the Checkout Session, one of `paid`, `unpaid`, or `no_payment_required`. You can use this value to decide when to fulfill your customer's order.",
				enum: ['no_payment_required', 'paid', 'unpaid'],
			},
			permissions: {
				nullable: true,
				description:
					'This property is used to set up permissions for various actions (e.g., update) on the CheckoutSession object. For specific permissions, please refer to their dedicated subsections, such as `permissions.update_shipping_details`.',
				anyOf: [{ $ref: 'payment_pages_checkout_session_permissions' }],
			},
			phone_number_collection: {
				$ref: 'payment_pages_checkout_session_phone_number_collection',
			},
			presentment_details: {
				$ref: 'payment_flows_payment_intent_presentment_details',
			},
			recovered_from: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the original expired Checkout Session that triggered the recovery flow.',
				maxLength: 5000,
			},
			redirect_on_completion: {
				type: 'string',
				description:
					'This parameter applies to `ui_mode: embedded_page`. Learn more about the [redirect behavior](https://docs.stripe.com/payments/checkout/custom-success-page?payment-ui=embedded-form) of embedded sessions. Defaults to `always`.',
				enum: ['always', 'if_required', 'never'],
			},
			return_url: {
				type: 'string',
				description:
					"Applies to Checkout Sessions with `ui_mode: embedded_page` or `ui_mode: elements`. The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site.",
				maxLength: 5000,
			},
			saved_payment_method_options: {
				nullable: true,
				description:
					'Controls saved payment method settings for the session. Only available in `payment` and `subscription` mode.',
				anyOf: [
					{
						$ref: 'payment_pages_checkout_session_saved_payment_method_options',
					},
				],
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
				nullable: true,
				description:
					"The ID of the SetupIntent for Checkout Sessions in `setup` mode. You can't confirm or cancel the SetupIntent for a Checkout Session. To cancel, [expire the Checkout Session](https://docs.stripe.com/api/checkout/sessions/expire) instead.",
			},
			shipping_address_collection: {
				nullable: true,
				description:
					'When set, provides configuration for Checkout to collect a shipping address from a customer.',
				anyOf: [
					{
						$ref: 'payment_pages_checkout_session_shipping_address_collection',
					},
				],
			},
			shipping_cost: {
				nullable: true,
				description:
					'The details of the customer cost of shipping, including the customer chosen ShippingRate.',
				anyOf: [{ $ref: 'payment_pages_checkout_session_shipping_cost' }],
			},
			shipping_options: {
				type: 'array',
				description: 'The shipping rate options applied to this Session.',
				items: { $ref: 'payment_pages_checkout_session_shipping_option' },
			},
			status: {
				type: 'string',
				nullable: true,
				description:
					'The status of the Checkout Session, one of `open`, `complete`, or `expired`.',
				enum: ['complete', 'expired', 'open'],
			},
			submit_type: {
				type: 'string',
				nullable: true,
				description:
					'Describes the type of transaction being performed by Checkout in order to customize relevant text on the page, such as the submit button. `submit_type` can only be specified on Checkout Sessions in `payment` mode. If blank or `auto`, `pay` is used.',
				enum: ['auto', 'book', 'donate', 'pay', 'subscribe'],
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
					'The ID of the [Subscription](https://docs.stripe.com/api/subscriptions) for Checkout Sessions in `subscription` mode.',
			},
			success_url: {
				type: 'string',
				nullable: true,
				description:
					'The URL the customer will be directed to after the payment or subscription creation is successful.',
				maxLength: 5000,
			},
			tax_id_collection: {
				$ref: 'payment_pages_checkout_session_tax_id_collection',
			},
			total_details: {
				nullable: true,
				description: 'Tax and discount details for the computed total amount.',
				anyOf: [{ $ref: 'payment_pages_checkout_session_total_details' }],
			},
			ui_mode: {
				type: 'string',
				nullable: true,
				description: 'The UI mode of the Session. Defaults to `hosted_page`.',
				enum: ['elements', 'embedded_page', 'form', 'hosted_page'],
			},
			url: {
				type: 'string',
				nullable: true,
				description:
					'The URL to the Checkout Session. Applies to Checkout Sessions with `ui_mode: hosted_page`. Redirect customers to this URL to take them to Checkout. If you’re using [Custom Domains](https://docs.stripe.com/payments/checkout/custom-domains), the URL will use your subdomain. Otherwise, it’ll use `checkout.stripe.com.` This value is only present when the session is active.',
				maxLength: 5000,
			},
			wallet_options: {
				nullable: true,
				description: 'Wallet-specific configuration for this Checkout Session.',
				anyOf: [{ $ref: 'checkout_session_wallet_options' }],
			},
		},
	}),
	checkout_acss_debit_mandate_options: () => ({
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
					'List of Stripe products where this mandate can be selected automatically. Returned when the Session is in `setup` mode.',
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
	checkout_acss_debit_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			currency: {
				type: 'string',
				description:
					'Currency supported by the bank account. Returned when the Session is in `setup` mode.',
				enum: ['cad', 'usd'],
			},
			mandate_options: { $ref: 'checkout_acss_debit_mandate_options' },
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session', 'on_session'],
			},
			target_date: {
				type: 'string',
				description:
					"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
				maxLength: 5000,
			},
			verification_method: {
				type: 'string',
				description:
					'Bank account verification method. The default value is `automatic`.',
				enum: ['automatic', 'instant', 'microdeposits'],
			},
		},
	}),
	checkout_affirm_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_afterpay_clearpay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_alipay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_alma_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
		},
	}),
	checkout_amazon_pay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	checkout_au_becs_debit_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
			target_date: {
				type: 'string',
				description:
					"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
				maxLength: 5000,
			},
		},
	}),
	checkout_bacs_debit_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'checkout_payment_method_options_mandate_options_bacs_debit',
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session', 'on_session'],
			},
			target_date: {
				type: 'string',
				description:
					"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
				maxLength: 5000,
			},
		},
	}),
	checkout_bancontact_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	checkout_billie_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
		},
	}),
	checkout_boleto_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['expires_after_days'],
		properties: {
			expires_after_days: {
				type: 'integer',
				description:
					'The number of calendar days before a Boleto voucher expires. For example, if you create a Boleto voucher on Monday and you set expires_after_days to 2, the Boleto voucher will expire on Wednesday at 23:59 America/Sao_Paulo time.',
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session', 'on_session'],
			},
		},
	}),
	checkout_card_installments_options: () => ({
		type: 'object',
		description: '',
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Indicates if installments are enabled',
			},
		},
	}),
	checkout_card_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['request_three_d_secure'],
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			installments: { $ref: 'checkout_card_installments_options' },
			request_extended_authorization: {
				type: 'string',
				description:
					'Request ability to [capture beyond the standard authorization validity window](https://docs.stripe.com/payments/extended-authorization) for this CheckoutSession.',
				enum: ['if_available', 'never'],
			},
			request_incremental_authorization: {
				type: 'string',
				description:
					'Request ability to [increment the authorization](https://docs.stripe.com/payments/incremental-authorization) for this CheckoutSession.',
				enum: ['if_available', 'never'],
			},
			request_multicapture: {
				type: 'string',
				description:
					'Request ability to make [multiple captures](https://docs.stripe.com/payments/multicapture) for this CheckoutSession.',
				enum: ['if_available', 'never'],
			},
			request_overcapture: {
				type: 'string',
				description:
					'Request ability to [overcapture](https://docs.stripe.com/payments/overcapture) for this CheckoutSession.',
				enum: ['if_available', 'never'],
			},
			request_three_d_secure: {
				type: 'string',
				description:
					'We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. If not provided, this value defaults to `automatic`. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.',
				enum: ['any', 'automatic', 'challenge'],
			},
			restrictions: {
				$ref: 'payment_pages_private_card_payment_method_options_resource_restrictions',
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session', 'on_session'],
			},
			statement_descriptor_suffix_kana: {
				type: 'string',
				description:
					'Provides information about a card payment that customers see on their statements. Concatenated with the Kana prefix (shortened Kana descriptor) or Kana statement descriptor that’s set on the account to form the complete statement descriptor. Maximum 22 characters. On card statements, the *concatenation* of both prefix and suffix (including separators) will appear truncated to 22 characters.',
				maxLength: 5000,
			},
			statement_descriptor_suffix_kanji: {
				type: 'string',
				description:
					'Provides information about a card payment that customers see on their statements. Concatenated with the Kanji prefix (shortened Kanji descriptor) or Kanji statement descriptor that’s set on the account to form the complete statement descriptor. Maximum 17 characters. On card statements, the *concatenation* of both prefix and suffix (including separators) will appear truncated to 17 characters.',
				maxLength: 5000,
			},
		},
	}),
	checkout_cashapp_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_customer_balance_bank_transfer_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			eu_bank_transfer: {
				$ref: 'payment_method_options_customer_balance_eu_bank_account',
			},
			requested_address_types: {
				type: 'array',
				description:
					'List of address types that should be returned in the financial_addresses response. If not specified, all valid types will be returned. Permitted values include: `sort_code`, `zengin`, `iban`, or `spei`.',
				items: {
					type: 'string',
					enum: ['aba', 'iban', 'sepa', 'sort_code', 'spei', 'swift', 'zengin'],
				},
			},
			type: {
				type: 'string',
				nullable: true,
				description:
					'The bank transfer type that this PaymentIntent is allowed to use for funding Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.',
				enum: [
					'eu_bank_transfer',
					'gb_bank_transfer',
					'jp_bank_transfer',
					'mx_bank_transfer',
					'us_bank_transfer',
				],
			},
		},
	}),
	checkout_customer_balance_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['funding_type'],
		properties: {
			bank_transfer: {
				$ref: 'checkout_customer_balance_bank_transfer_payment_method_options',
			},
			funding_type: {
				type: 'string',
				nullable: true,
				description:
					'The funding method type to be used when there are not enough funds in the customer balance. Permitted values include: `bank_transfer`.',
				enum: ['bank_transfer'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_eps_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_financial_connections_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['prefetch'],
		properties: {
			filters: {
				$ref: 'checkout_financial_connections_payment_method_options_filters',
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
			return_url: {
				type: 'string',
				description:
					'For webview integrations only. Upon completing OAuth login in the native browser, the user will be redirected to this URL to return to your app.',
				maxLength: 5000,
			},
		},
	}),
	checkout_financial_connections_payment_method_options_filters: () => ({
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
	checkout_fpx_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_giropay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_grab_pay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_ideal_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_kakao_pay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	checkout_klarna_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session', 'on_session'],
			},
		},
	}),
	checkout_konbini_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['expires_after_days'],
		properties: {
			expires_after_days: {
				type: 'integer',
				nullable: true,
				description:
					'The number of calendar days (between 1 and 60) after which Konbini payment instructions will expire. For example, if a PaymentIntent is confirmed with Konbini and `expires_after_days` set to 2 on Monday JST, the instructions will expire on Wednesday 23:59:59 JST.',
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_kr_card_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	checkout_link_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	checkout_link_wallet_options: () => ({
		type: 'object',
		description: '',
		properties: {
			display: {
				type: 'string',
				description:
					'Describes whether Checkout should display Link. Defaults to `auto`.',
				enum: ['auto', 'never'],
			},
		},
	}),
	checkout_mobilepay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_multibanco_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_naver_pay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	checkout_oxxo_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['expires_after_days'],
		properties: {
			expires_after_days: {
				type: 'integer',
				description:
					'The number of calendar days before an OXXO invoice expires. For example, if you create an OXXO invoice on Monday and you set expires_after_days to 2, the OXXO invoice will expire on Wednesday at 23:59 America/Mexico_City time.',
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_p24_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_payco_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_payment_method_options_mandate_options_bacs_debit: () => ({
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
	checkout_payment_method_options_mandate_options_sepa_debit: () => ({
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
	checkout_paynow_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_paypal_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['preferred_locale', 'reference'],
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			preferred_locale: {
				type: 'string',
				nullable: true,
				description:
					'Preferred locale of the PayPal checkout page that the customer is redirected to.',
				maxLength: 5000,
			},
			reference: {
				type: 'string',
				nullable: true,
				description:
					"A reference of the PayPal transaction visible to customer which is mapped to PayPal's invoice ID. This must be a globally unique ID if you have configured in your PayPal settings to block multiple payments per invoice ID.",
				maxLength: 5000,
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	checkout_payto_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: { $ref: 'mandate_options_payto' },
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	checkout_pix_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['expires_after_seconds'],
		properties: {
			amount_includes_iof: {
				type: 'string',
				description: 'Determines if the amount includes the IOF tax.',
				enum: ['always', 'never'],
			},
			expires_after_seconds: {
				type: 'integer',
				nullable: true,
				description:
					'The number of seconds after which Pix payment will expire.',
			},
			mandate_options: { $ref: 'payment_method_options_mandate_options_pix' },
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	checkout_revolut_pay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	checkout_samsung_pay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_satispay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
		},
	}),
	checkout_scalapay_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
		},
	}),
	checkout_sepa_debit_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'checkout_payment_method_options_mandate_options_sepa_debit',
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session', 'on_session'],
			},
			target_date: {
				type: 'string',
				description:
					"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
				maxLength: 5000,
			},
		},
	}),
	checkout_sequra_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
		},
	}),
	checkout_session_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			acss_debit: { $ref: 'checkout_acss_debit_payment_method_options' },
			affirm: { $ref: 'checkout_affirm_payment_method_options' },
			afterpay_clearpay: {
				$ref: 'checkout_afterpay_clearpay_payment_method_options',
			},
			alipay: { $ref: 'checkout_alipay_payment_method_options' },
			alma: { $ref: 'checkout_alma_payment_method_options' },
			amazon_pay: { $ref: 'checkout_amazon_pay_payment_method_options' },
			au_becs_debit: { $ref: 'checkout_au_becs_debit_payment_method_options' },
			bacs_debit: { $ref: 'checkout_bacs_debit_payment_method_options' },
			bancontact: { $ref: 'checkout_bancontact_payment_method_options' },
			billie: { $ref: 'checkout_billie_payment_method_options' },
			boleto: { $ref: 'checkout_boleto_payment_method_options' },
			card: { $ref: 'checkout_card_payment_method_options' },
			cashapp: { $ref: 'checkout_cashapp_payment_method_options' },
			customer_balance: {
				$ref: 'checkout_customer_balance_payment_method_options',
			},
			eps: { $ref: 'checkout_eps_payment_method_options' },
			fpx: { $ref: 'checkout_fpx_payment_method_options' },
			giropay: { $ref: 'checkout_giropay_payment_method_options' },
			grabpay: { $ref: 'checkout_grab_pay_payment_method_options' },
			ideal: { $ref: 'checkout_ideal_payment_method_options' },
			kakao_pay: { $ref: 'checkout_kakao_pay_payment_method_options' },
			klarna: { $ref: 'checkout_klarna_payment_method_options' },
			konbini: { $ref: 'checkout_konbini_payment_method_options' },
			kr_card: { $ref: 'checkout_kr_card_payment_method_options' },
			link: { $ref: 'checkout_link_payment_method_options' },
			mobilepay: { $ref: 'checkout_mobilepay_payment_method_options' },
			multibanco: { $ref: 'checkout_multibanco_payment_method_options' },
			naver_pay: { $ref: 'checkout_naver_pay_payment_method_options' },
			oxxo: { $ref: 'checkout_oxxo_payment_method_options' },
			p24: { $ref: 'checkout_p24_payment_method_options' },
			payco: { $ref: 'checkout_payco_payment_method_options' },
			paynow: { $ref: 'checkout_paynow_payment_method_options' },
			paypal: { $ref: 'checkout_paypal_payment_method_options' },
			payto: { $ref: 'checkout_payto_payment_method_options' },
			pix: { $ref: 'checkout_pix_payment_method_options' },
			revolut_pay: { $ref: 'checkout_revolut_pay_payment_method_options' },
			samsung_pay: { $ref: 'checkout_samsung_pay_payment_method_options' },
			satispay: { $ref: 'checkout_satispay_payment_method_options' },
			scalapay: { $ref: 'checkout_scalapay_payment_method_options' },
			sepa_debit: { $ref: 'checkout_sepa_debit_payment_method_options' },
			sequra: { $ref: 'checkout_sequra_payment_method_options' },
			sofort: { $ref: 'checkout_sofort_payment_method_options' },
			sunbit: { $ref: 'checkout_sunbit_payment_method_options' },
			swish: { $ref: 'checkout_swish_payment_method_options' },
			twint: { $ref: 'checkout_twint_payment_method_options' },
			upi: { $ref: 'checkout_upi_payment_method_options' },
			us_bank_account: {
				$ref: 'checkout_us_bank_account_payment_method_options',
			},
			wechat_pay: { $ref: 'checkout_wechat_pay_payment_method_options' },
		},
	}),
	checkout_session_wallet_options: () => ({
		type: 'object',
		description: '',
		properties: { link: { $ref: 'checkout_link_wallet_options' } },
	}),
	checkout_sofort_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_sunbit_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	checkout_swish_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['reference'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description:
					'The order reference that will be displayed to customers in the Swish application. Defaults to the `id` of the Payment Intent.',
				maxLength: 5000,
			},
		},
	}),
	checkout_twint_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	checkout_upi_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: { $ref: 'mandate_options_upi' },
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session', 'on_session'],
			},
		},
	}),
	checkout_us_bank_account_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			financial_connections: {
				$ref: 'checkout_financial_connections_payment_method_options',
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session', 'on_session'],
			},
			target_date: {
				type: 'string',
				description:
					"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
				maxLength: 5000,
			},
			verification_method: {
				type: 'string',
				description:
					'Bank account verification method. The default value is `automatic`.',
				enum: ['automatic', 'instant'],
			},
		},
	}),
	checkout_wechat_pay_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['app_id', 'client'],
		properties: {
			app_id: {
				type: 'string',
				nullable: true,
				description:
					'The app ID registered with WeChat Pay. Only required when client is iOS or Android.',
				maxLength: 5000,
			},
			client: {
				type: 'string',
				nullable: true,
				description: 'The client type that the end customer will pay from',
				enum: ['android', 'ios', 'web'],
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	'climate.order': () => ({
		type: 'object',
		description:
			'Orders represent your intent to purchase a particular Climate product. When you create an order, the payment is deducted from your merchant balance.',
		required: [
			'amount_fees',
			'amount_subtotal',
			'amount_total',
			'canceled_at',
			'cancellation_reason',
			'certificate',
			'confirmed_at',
			'created',
			'currency',
			'delayed_at',
			'delivered_at',
			'delivery_details',
			'expected_delivery_year',
			'id',
			'livemode',
			'metadata',
			'metric_tons',
			'object',
			'product',
			'product_substituted_at',
			'status',
		],
		properties: {
			amount_fees: {
				type: 'integer',
				description:
					"Total amount of [Frontier](https://frontierclimate.com/)'s service fees in the currency's smallest unit.",
			},
			amount_subtotal: {
				type: 'integer',
				description:
					"Total amount of the carbon removal in the currency's smallest unit.",
			},
			amount_total: {
				type: 'integer',
				description:
					"Total amount of the order including fees in the currency's smallest unit.",
			},
			beneficiary: { $ref: 'climate_removals_beneficiary' },
			canceled_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which the order was canceled. Measured in seconds since the Unix epoch.',
			},
			cancellation_reason: {
				type: 'string',
				nullable: true,
				description: 'Reason for the cancellation of this order.',
				enum: ['expired', 'product_unavailable', 'requested'],
			},
			certificate: {
				type: 'string',
				nullable: true,
				description:
					'For delivered orders, a URL to a delivery certificate for the order.',
				maxLength: 5000,
			},
			confirmed_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which the order was confirmed. Measured in seconds since the Unix epoch.',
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
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase, representing the currency for this order.',
				maxLength: 5000,
			},
			delayed_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					"Time at which the order's expected_delivery_year was delayed. Measured in seconds since the Unix epoch.",
			},
			delivered_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Time at which the order was delivered. Measured in seconds since the Unix epoch.',
			},
			delivery_details: {
				type: 'array',
				description:
					'Details about the delivery of carbon removal for this order.',
				items: { $ref: 'climate_removals_order_deliveries' },
			},
			expected_delivery_year: {
				type: 'integer',
				description:
					'The year this order is expected to be delivered. If the year is in the past, the order is a spot purchase and will be delivered within 30 days of purchase.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			metric_tons: {
				type: 'string',
				format: 'decimal',
				description:
					'Quantity of carbon removal that is included in this order.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['climate.order'],
			},
			product: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded climate.product object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'Unique ID for the Climate `Product` this order is purchasing.',
			},
			product_substituted_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					"Time at which the order's product was substituted for a different product. Measured in seconds since the Unix epoch.",
			},
			status: {
				type: 'string',
				description: 'The current status of this order.',
				enum: ['awaiting_funds', 'canceled', 'confirmed', 'delivered', 'open'],
			},
		},
	}),
	'climate.product': () => ({
		type: 'object',
		description:
			'A Climate product represents a type of carbon removal unit available for reservation. You can retrieve it to see the current price and availability.',
		required: [
			'created',
			'current_prices_per_metric_ton',
			'delivery_year',
			'id',
			'livemode',
			'metric_tons_available',
			'name',
			'object',
			'suppliers',
		],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			current_prices_per_metric_ton: {
				type: 'object',
				description:
					"Current prices for a metric ton of carbon removal in a currency's smallest unit.",
				additionalProperties: { $ref: 'climate_removals_products_price' },
			},
			delivery_year: {
				type: 'integer',
				nullable: true,
				description:
					'The year in which the carbon removal is expected to be delivered. If the year is in the past, this represents spot inventory with guaranteed delivery.',
			},
			id: {
				type: 'string',
				description:
					'Unique identifier for the object. For convenience, Climate product IDs are human-readable strings that start with `climsku_`. See [carbon removal inventory](https://stripe.com/docs/climate/orders/carbon-removal-inventory) for a list of available carbon removal products.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.',
			},
			metric_tons_available: {
				type: 'string',
				format: 'decimal',
				description: 'The quantity of metric tons available for reservation.',
			},
			name: {
				type: 'string',
				description: "The Climate product's name.",
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['climate.product'],
			},
			suppliers: {
				type: 'array',
				description:
					'The carbon removal suppliers that fulfill orders for this Climate product.',
				items: { $ref: 'climate.supplier' },
			},
		},
	}),
	'climate.supplier': () => ({
		type: 'object',
		description: 'A supplier of carbon removal.',
		required: [
			'id',
			'info_url',
			'livemode',
			'locations',
			'name',
			'object',
			'removal_pathway',
		],
		properties: {
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			info_url: {
				type: 'string',
				description: 'Link to a webpage to learn more about the supplier.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.',
			},
			locations: {
				type: 'array',
				description: 'The locations in which this supplier operates.',
				items: { $ref: 'climate_removals_location' },
			},
			name: {
				type: 'string',
				description: 'Name of this carbon removal supplier.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					'String representing the object’s type. Objects of the same type share the same value.',
				enum: ['climate.supplier'],
			},
			removal_pathway: {
				type: 'string',
				description: 'The scientific pathway used for carbon removal.',
				enum: [
					'biomass_carbon_removal_and_storage',
					'direct_air_capture',
					'enhanced_weathering',
					'marine_carbon_removal',
				],
			},
		},
	}),
	climate_removals_beneficiary: () => ({
		type: 'object',
		description: '',
		required: ['public_name'],
		properties: {
			public_name: {
				type: 'string',
				description:
					'Publicly displayable name for the end beneficiary of carbon removal.',
				maxLength: 5000,
			},
		},
	}),
	climate_removals_location: () => ({
		type: 'object',
		description: '',
		required: ['city', 'country', 'latitude', 'longitude', 'region'],
		properties: {
			city: {
				type: 'string',
				nullable: true,
				description: 'The city where the supplier is located.',
				maxLength: 5000,
			},
			country: {
				type: 'string',
				description:
					'Two-letter ISO code representing the country where the supplier is located.',
				maxLength: 5000,
			},
			latitude: {
				type: 'number',
				nullable: true,
				description: 'The geographic latitude where the supplier is located.',
			},
			longitude: {
				type: 'number',
				nullable: true,
				description: 'The geographic longitude where the supplier is located.',
			},
			region: {
				type: 'string',
				nullable: true,
				description:
					'The state/county/province/region where the supplier is located.',
				maxLength: 5000,
			},
		},
	}),
	climate_removals_order_deliveries: () => ({
		type: 'object',
		description: 'The delivery of a specified quantity of carbon for an order.',
		required: [
			'delivered_at',
			'location',
			'metric_tons',
			'registry_url',
			'supplier',
		],
		properties: {
			delivered_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the delivery occurred. Measured in seconds since the Unix epoch.',
			},
			location: {
				nullable: true,
				description: 'Specific location of this delivery.',
				anyOf: [{ $ref: 'climate_removals_location' }],
			},
			metric_tons: {
				type: 'string',
				description: 'Quantity of carbon removal supplied by this delivery.',
				maxLength: 5000,
			},
			registry_url: {
				type: 'string',
				nullable: true,
				description:
					'Once retired, a URL to the registry entry for the tons from this delivery.',
				maxLength: 5000,
			},
			supplier: { $ref: 'climate.supplier' },
		},
	}),
	climate_removals_products_price: () => ({
		type: 'object',
		description: '',
		required: ['amount_fees', 'amount_subtotal', 'amount_total'],
		properties: {
			amount_fees: {
				type: 'integer',
				description:
					"Fees for one metric ton of carbon removal in the currency's smallest unit.",
			},
			amount_subtotal: {
				type: 'integer',
				description:
					"Subtotal for one metric ton of carbon removal (excluding fees) in the currency's smallest unit.",
			},
			amount_total: {
				type: 'integer',
				description:
					"Total for one metric ton of carbon removal (including fees) in the currency's smallest unit.",
			},
		},
	}),
	confirmation_token: () => ({
		type: 'object',
		description:
			'ConfirmationTokens help transport client side data collected by Stripe JS over to your server for confirming a PaymentIntent or SetupIntent. If the confirmation is successful, values present on the ConfirmationToken are written onto the Intent. To learn more about how to use ConfirmationToken, visit the related guides: - [Finalize payments on the server](https://docs.stripe.com/payments/finalize-payments-on-the-server) - [Build two-step confirmation](https://docs.stripe.com/payments/build-a-two-step-confirmation).',
		required: [
			'created',
			'expires_at',
			'id',
			'livemode',
			'metadata',
			'object',
			'payment_intent',
			'payment_method_options',
			'payment_method_preview',
			'return_url',
			'setup_future_usage',
			'setup_intent',
			'shipping',
			'use_stripe_sdk',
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
					'Time at which this ConfirmationToken expires and can no longer be used to confirm a PaymentIntent or SetupIntent.',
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
			mandate_data: {
				nullable: true,
				description: 'Data used for generating a Mandate.',
				anyOf: [{ $ref: 'confirmation_tokens_resource_mandate_data' }],
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['confirmation_token'],
			},
			payment_intent: {
				type: 'string',
				nullable: true,
				description:
					'ID of the PaymentIntent that this ConfirmationToken was used to confirm, or null if this ConfirmationToken has not yet been used.',
				maxLength: 5000,
			},
			payment_method_options: {
				nullable: true,
				description:
					'Payment-method-specific configuration for this ConfirmationToken.',
				anyOf: [
					{ $ref: 'confirmation_tokens_resource_payment_method_options' },
				],
			},
			payment_method_preview: {
				nullable: true,
				description:
					'Payment details collected by the Payment Element, used to create a PaymentMethod when a PaymentIntent or SetupIntent is confirmed with this ConfirmationToken.',
				anyOf: [
					{ $ref: 'confirmation_tokens_resource_payment_method_preview' },
				],
			},
			return_url: {
				type: 'string',
				nullable: true,
				description: 'Return URL used to confirm the Intent.',
				maxLength: 5000,
			},
			setup_future_usage: {
				type: 'string',
				nullable: true,
				description:
					"Indicates that you intend to make future payments with this ConfirmationToken's payment method. The presence of this property will [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the PaymentIntent's Customer, if present, after the PaymentIntent is confirmed and any required actions from the user are complete.",
				enum: ['off_session', 'on_session'],
			},
			setup_intent: {
				type: 'string',
				nullable: true,
				description:
					'ID of the SetupIntent that this ConfirmationToken was used to confirm, or null if this ConfirmationToken has not yet been used.',
				maxLength: 5000,
			},
			shipping: {
				nullable: true,
				description:
					'Shipping information collected on this ConfirmationToken.',
				anyOf: [{ $ref: 'confirmation_tokens_resource_shipping' }],
			},
			use_stripe_sdk: {
				type: 'boolean',
				description:
					'Indicates whether the Stripe SDK is used to handle confirmation flow. Defaults to `true` on ConfirmationToken.',
			},
		},
	}),
	confirmation_token_payment_method_preview_card: () => ({
		type: 'object',
		description: '',
		required: [
			'brand',
			'checks',
			'country',
			'display_brand',
			'exp_month',
			'exp_year',
			'funding',
			'generated_from',
			'last4',
			'networks',
			'regulated_status',
			'three_d_secure_usage',
			'wallet',
		],
		properties: {
			brand: {
				type: 'string',
				description:
					'Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.',
				maxLength: 5000,
			},
			checks: {
				nullable: true,
				description: 'Checks on Card address and CVC if provided.',
				anyOf: [{ $ref: 'payment_method_card_checks' }],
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
			display_brand: {
				type: 'string',
				nullable: true,
				description:
					"The brand to use when displaying the card, this accounts for customer's brand choice on dual-branded cards. Can be `american_express`, `cartes_bancaires`, `diners_club`, `discover`, `eftpos_australia`, `interac`, `jcb`, `mastercard`, `union_pay`, `visa`, or `other` and may contain more values in the future.",
				maxLength: 5000,
			},
			exp_month: {
				type: 'integer',
				description:
					"Two-digit number representing the card's expiration month.",
			},
			exp_year: {
				type: 'integer',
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
				description:
					'Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.',
				maxLength: 5000,
			},
			generated_from: {
				nullable: true,
				description:
					'Details of the original PaymentMethod that created this object.',
				anyOf: [{ $ref: 'payment_method_card_generated_card' }],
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
				description: 'The last four digits of the card.',
				maxLength: 5000,
			},
			networks: {
				nullable: true,
				description:
					'Contains information about card networks that can be used to process the payment.',
				anyOf: [{ $ref: 'networks' }],
			},
			regulated_status: {
				type: 'string',
				nullable: true,
				description: 'Status of a card based on the card issuer.',
				enum: ['regulated', 'unregulated'],
			},
			three_d_secure_usage: {
				nullable: true,
				description:
					'Contains details on how this Card may be used for 3D Secure authentication.',
				anyOf: [{ $ref: 'three_d_secure_usage' }],
			},
			wallet: {
				nullable: true,
				description:
					'If this Card is part of a card wallet, this contains the details of the card wallet.',
				anyOf: [
					{ $ref: 'confirmation_token_payment_method_preview_card_wallet' },
				],
			},
		},
	}),
	confirmation_token_payment_method_preview_card_wallet: () => ({
		type: 'object',
		description: '',
		required: ['dynamic_last4', 'type'],
		properties: {
			amex_express_checkout: {
				$ref: 'payment_method_card_wallet_amex_express_checkout',
			},
			apple_pay: { $ref: 'payment_method_card_wallet_apple_pay' },
			dynamic_last4: {
				type: 'string',
				nullable: true,
				description:
					'(For tokenized numbers only.) The last four digits of the device account number.',
				maxLength: 5000,
			},
			google_pay: { $ref: 'payment_method_card_wallet_google_pay' },
			link: {
				$ref: 'confirmation_token_payment_method_preview_card_wallet_link',
			},
			masterpass: { $ref: 'payment_method_card_wallet_masterpass' },
			samsung_pay: { $ref: 'payment_method_card_wallet_samsung_pay' },
			type: {
				type: 'string',
				description:
					'The type of the card wallet, one of `amex_express_checkout`, `apple_pay`, `google_pay`, `masterpass`, `samsung_pay`, `visa_checkout`, or `link`. An additional hash is included on the Wallet subhash with a name matching this value. It contains additional information specific to the card wallet type.',
				enum: [
					'amex_express_checkout',
					'apple_pay',
					'google_pay',
					'link',
					'masterpass',
					'samsung_pay',
					'visa_checkout',
				],
			},
			visa_checkout: { $ref: 'payment_method_card_wallet_visa_checkout' },
		},
	}),
	confirmation_token_payment_method_preview_card_wallet_link: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	confirmation_token_payment_method_preview_link: () => ({
		type: 'object',
		description: '',
		required: ['email'],
		properties: {
			email: {
				type: 'string',
				nullable: true,
				description: "Account owner's email address.",
				maxLength: 5000,
			},
			persistent_token: {
				type: 'string',
				description:
					'[Deprecated] This is a legacy parameter that no longer has any function.',
				maxLength: 5000,
			},
		},
	}),
	confirmation_tokens_resource_mandate_data: () => ({
		type: 'object',
		description: 'Data used for generating a Mandate.',
		required: ['customer_acceptance'],
		properties: {
			customer_acceptance: {
				$ref: 'confirmation_tokens_resource_mandate_data_resource_customer_acceptance',
			},
		},
	}),
	confirmation_tokens_resource_mandate_data_resource_customer_acceptance:
		() => ({
			type: 'object',
			description:
				'This hash contains details about the customer acceptance of the Mandate.',
			required: ['online', 'type'],
			properties: {
				online: {
					nullable: true,
					description:
						'If this is a Mandate accepted online, this hash contains details about the online acceptance.',
					anyOf: [
						{
							$ref: 'confirmation_tokens_resource_mandate_data_resource_customer_acceptance_resource_online',
						},
					],
				},
				type: {
					type: 'string',
					description:
						'The type of customer acceptance information included with the Mandate.',
					maxLength: 5000,
				},
			},
		}),
	confirmation_tokens_resource_mandate_data_resource_customer_acceptance_resource_online:
		() => ({
			type: 'object',
			description: 'This hash contains details about the online acceptance.',
			required: ['ip_address', 'user_agent'],
			properties: {
				ip_address: {
					type: 'string',
					nullable: true,
					description:
						'The IP address from which the Mandate was accepted by the customer.',
					maxLength: 5000,
				},
				user_agent: {
					type: 'string',
					nullable: true,
					description:
						'The user agent of the browser from which the Mandate was accepted by the customer.',
					maxLength: 5000,
				},
			},
		}),
	confirmation_tokens_resource_payment_method_options: () => ({
		type: 'object',
		description: 'Payment-method-specific configuration',
		required: ['card'],
		properties: {
			card: {
				nullable: true,
				description: 'This hash contains the card payment method options.',
				anyOf: [
					{
						$ref: 'confirmation_tokens_resource_payment_method_options_resource_card',
					},
				],
			},
		},
	}),
	confirmation_tokens_resource_payment_method_options_resource_card: () => ({
		type: 'object',
		description: 'This hash contains the card payment method options.',
		required: ['cvc_token'],
		properties: {
			cvc_token: {
				type: 'string',
				nullable: true,
				description:
					'The `cvc_update` Token collected from the Payment Element.',
				maxLength: 5000,
			},
			installments: {
				$ref: 'confirmation_tokens_resource_payment_method_options_resource_card_resource_installment',
			},
		},
	}),
	confirmation_tokens_resource_payment_method_options_resource_card_resource_installment:
		() => ({
			type: 'object',
			description: 'Installment configuration for payments.',
			properties: {
				plan: { $ref: 'payment_method_details_card_installments_plan' },
			},
		}),
	confirmation_tokens_resource_payment_method_preview: () => ({
		type: 'object',
		description: 'Details of the PaymentMethod collected by Payment Element',
		required: ['billing_details', 'customer', 'customer_account', 'type'],
		properties: {
			acss_debit: { $ref: 'payment_method_acss_debit' },
			affirm: { $ref: 'payment_method_affirm' },
			afterpay_clearpay: { $ref: 'payment_method_afterpay_clearpay' },
			alipay: { $ref: 'payment_flows_private_payment_methods_alipay' },
			allow_redisplay: {
				type: 'string',
				description:
					'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to “unspecified”.',
				enum: ['always', 'limited', 'unspecified'],
			},
			alma: { $ref: 'payment_method_alma' },
			amazon_pay: { $ref: 'payment_method_amazon_pay' },
			au_becs_debit: { $ref: 'payment_method_au_becs_debit' },
			bacs_debit: { $ref: 'payment_method_bacs_debit' },
			bancontact: { $ref: 'payment_method_bancontact' },
			billie: { $ref: 'payment_method_billie' },
			billing_details: { $ref: 'billing_details' },
			bizum: { $ref: 'payment_method_bizum' },
			blik: { $ref: 'payment_method_blik' },
			boleto: { $ref: 'payment_method_boleto' },
			card: { $ref: 'confirmation_token_payment_method_preview_card' },
			card_present: { $ref: 'payment_method_card_present' },
			cashapp: { $ref: 'payment_method_cashapp' },
			crypto: { $ref: 'payment_method_crypto' },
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
				description:
					'The ID of the Customer to which this PaymentMethod is saved. This will not be set when the PaymentMethod has not been saved to a Customer.',
			},
			customer_account: { type: 'string', nullable: true, maxLength: 5000 },
			customer_balance: { $ref: 'payment_method_customer_balance' },
			eps: { $ref: 'payment_method_eps' },
			fpx: { $ref: 'payment_method_fpx' },
			giropay: { $ref: 'payment_method_giropay' },
			grabpay: { $ref: 'payment_method_grabpay' },
			ideal: { $ref: 'payment_method_ideal' },
			interac_present: { $ref: 'payment_method_interac_present' },
			kakao_pay: { $ref: 'payment_method_kakao_pay' },
			klarna: { $ref: 'payment_method_klarna' },
			konbini: { $ref: 'payment_method_konbini' },
			kr_card: { $ref: 'payment_method_kr_card' },
			link: { $ref: 'confirmation_token_payment_method_preview_link' },
			mb_way: { $ref: 'payment_method_mb_way' },
			mobilepay: { $ref: 'payment_method_mobilepay' },
			multibanco: { $ref: 'payment_method_multibanco' },
			naver_pay: { $ref: 'payment_method_naver_pay' },
			nz_bank_account: { $ref: 'payment_method_nz_bank_account' },
			oxxo: { $ref: 'payment_method_oxxo' },
			p24: { $ref: 'payment_method_p24' },
			pay_by_bank: { $ref: 'payment_method_pay_by_bank' },
			payco: { $ref: 'payment_method_payco' },
			paynow: { $ref: 'payment_method_paynow' },
			paypal: { $ref: 'payment_method_paypal' },
			paypay: { $ref: 'payment_method_paypay' },
			payto: { $ref: 'payment_method_payto' },
			pix: { $ref: 'payment_method_pix' },
			promptpay: { $ref: 'payment_method_promptpay' },
			revolut_pay: { $ref: 'payment_method_revolut_pay' },
			samsung_pay: { $ref: 'payment_method_samsung_pay' },
			satispay: { $ref: 'payment_method_satispay' },
			scalapay: { $ref: 'payment_method_scalapay' },
			sepa_debit: { $ref: 'payment_method_sepa_debit' },
			sequra: { $ref: 'payment_method_sequra' },
			sofort: { $ref: 'payment_method_sofort' },
			sunbit: { $ref: 'payment_method_sunbit' },
			swish: { $ref: 'payment_method_swish' },
			twint: { $ref: 'payment_method_twint' },
			type: {
				type: 'string',
				description:
					'The type of the PaymentMethod. An additional hash is included on the PaymentMethod with a name matching this value. It contains additional information specific to the PaymentMethod type.',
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
					'card_present',
					'cashapp',
					'crypto',
					'custom',
					'customer_balance',
					'eps',
					'fpx',
					'giropay',
					'grabpay',
					'ideal',
					'interac_present',
					'kakao_pay',
					'klarna',
					'konbini',
					'kr_card',
					'link',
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
			upi: { $ref: 'payment_method_upi' },
			us_bank_account: { $ref: 'payment_method_us_bank_account' },
			wechat_pay: { $ref: 'payment_method_wechat_pay' },
			zip: { $ref: 'payment_method_zip' },
		},
	}),
	confirmation_tokens_resource_shipping: () => ({
		type: 'object',
		description: '',
		required: ['address', 'name', 'phone'],
		properties: {
			address: { $ref: 'address' },
			name: { type: 'string', description: 'Recipient name.', maxLength: 5000 },
			phone: {
				type: 'string',
				nullable: true,
				description: 'Recipient phone (including extension).',
				maxLength: 5000,
			},
		},
	}),
	connect_account_reference: () => ({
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
					'The connected account being referenced when `type` is `account`.',
			},
			type: {
				type: 'string',
				description: 'Type of the account referenced.',
				enum: ['account', 'self'],
			},
		},
	}),
	connect_embedded_account_config_claim: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'features'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether the embedded component is enabled.',
			},
			features: { $ref: 'connect_embedded_account_features_claim' },
		},
	}),
	connect_embedded_account_features_claim: () => ({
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
};
