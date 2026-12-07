// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData5: Record<string, () => unknown> = {
	issuing_cardholder_user_terms_acceptance: () => ({
		type: 'object',
		description: '',
		required: ['date', 'ip', 'user_agent'],
		properties: {
			date: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The Unix timestamp marking when the cardholder accepted the Authorized User Terms.',
			},
			ip: {
				type: 'string',
				nullable: true,
				description:
					'The IP address from which the cardholder accepted the Authorized User Terms.',
				maxLength: 5000,
			},
			user_agent: {
				type: 'string',
				nullable: true,
				description:
					'The user agent of the browser from which the cardholder accepted the Authorized User Terms.',
				maxLength: 5000,
			},
		},
	}),
	issuing_cardholder_verification: () => ({
		type: 'object',
		description: '',
		required: ['document'],
		properties: {
			document: {
				nullable: true,
				description:
					'An identifying document, either a passport or local ID card.',
				anyOf: [{ $ref: 'issuing_cardholder_id_document' }],
			},
		},
	}),
	issuing_dispute_canceled_evidence: () => ({
		type: 'object',
		description: '',
		required: [
			'additional_documentation',
			'canceled_at',
			'cancellation_policy_provided',
			'cancellation_reason',
			'expected_at',
			'explanation',
			'product_description',
			'product_type',
			'return_status',
			'returned_at',
		],
		properties: {
			additional_documentation: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
			},
			canceled_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'Date when order was canceled.',
			},
			cancellation_policy_provided: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the cardholder was provided with a cancellation policy.',
			},
			cancellation_reason: {
				type: 'string',
				nullable: true,
				description: 'Reason for canceling the order.',
				maxLength: 5000,
			},
			expected_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Date when the cardholder expected to receive the product.',
			},
			explanation: {
				type: 'string',
				nullable: true,
				description:
					'Explanation of why the cardholder is disputing this transaction.',
				maxLength: 5000,
			},
			product_description: {
				type: 'string',
				nullable: true,
				description:
					'Description of the merchandise or service that was purchased.',
				maxLength: 5000,
			},
			product_type: {
				type: 'string',
				nullable: true,
				description: 'Whether the product was a merchandise or service.',
				enum: ['merchandise', 'service'],
			},
			return_status: {
				type: 'string',
				nullable: true,
				description: "Result of cardholder's attempt to return the product.",
				enum: ['merchant_rejected', 'successful'],
			},
			returned_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Date when the product was returned or attempted to be returned.',
			},
		},
	}),
	issuing_dispute_duplicate_evidence: () => ({
		type: 'object',
		description: '',
		required: [
			'additional_documentation',
			'card_statement',
			'cash_receipt',
			'check_image',
			'explanation',
			'original_transaction',
		],
		properties: {
			additional_documentation: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
			},
			card_statement: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Copy of the card statement showing that the product had already been paid for.',
			},
			cash_receipt: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Copy of the receipt showing that the product had been paid for in cash.',
			},
			check_image: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Image of the front and back of the check that was used to pay for the product.',
			},
			explanation: {
				type: 'string',
				nullable: true,
				description:
					'Explanation of why the cardholder is disputing this transaction.',
				maxLength: 5000,
			},
			original_transaction: {
				type: 'string',
				nullable: true,
				description:
					'Transaction (e.g., ipi_...) that the disputed transaction is a duplicate of. Of the two or more transactions that are copies of each other, this is original undisputed one.',
				maxLength: 5000,
			},
		},
	}),
	issuing_dispute_evidence: () => ({
		type: 'object',
		description: '',
		required: ['reason'],
		properties: {
			canceled: { $ref: 'issuing_dispute_canceled_evidence' },
			duplicate: { $ref: 'issuing_dispute_duplicate_evidence' },
			fraudulent: { $ref: 'issuing_dispute_fraudulent_evidence' },
			merchandise_not_as_described: {
				$ref: 'issuing_dispute_merchandise_not_as_described_evidence',
			},
			no_valid_authorization: {
				$ref: 'issuing_dispute_no_valid_authorization_evidence',
			},
			not_received: { $ref: 'issuing_dispute_not_received_evidence' },
			other: { $ref: 'issuing_dispute_other_evidence' },
			reason: {
				type: 'string',
				description:
					'The reason for filing the dispute. Its value will match the field containing the evidence.',
				enum: [
					'canceled',
					'duplicate',
					'fraudulent',
					'merchandise_not_as_described',
					'no_valid_authorization',
					'not_received',
					'other',
					'service_not_as_described',
				],
			},
			service_not_as_described: {
				$ref: 'issuing_dispute_service_not_as_described_evidence',
			},
		},
	}),
	issuing_dispute_fraudulent_evidence: () => ({
		type: 'object',
		description: '',
		required: ['additional_documentation', 'explanation'],
		properties: {
			additional_documentation: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
			},
			explanation: {
				type: 'string',
				nullable: true,
				description:
					'Explanation of why the cardholder is disputing this transaction.',
				maxLength: 5000,
			},
		},
	}),
	issuing_dispute_merchandise_not_as_described_evidence: () => ({
		type: 'object',
		description: '',
		required: [
			'additional_documentation',
			'explanation',
			'received_at',
			'return_description',
			'return_status',
			'returned_at',
		],
		properties: {
			additional_documentation: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
			},
			explanation: {
				type: 'string',
				nullable: true,
				description:
					'Explanation of why the cardholder is disputing this transaction.',
				maxLength: 5000,
			},
			received_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'Date when the product was received.',
			},
			return_description: {
				type: 'string',
				nullable: true,
				description:
					"Description of the cardholder's attempt to return the product.",
				maxLength: 5000,
			},
			return_status: {
				type: 'string',
				nullable: true,
				description: "Result of cardholder's attempt to return the product.",
				enum: ['merchant_rejected', 'successful'],
			},
			returned_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Date when the product was returned or attempted to be returned.',
			},
		},
	}),
	issuing_dispute_no_valid_authorization_evidence: () => ({
		type: 'object',
		description: '',
		required: ['additional_documentation', 'explanation'],
		properties: {
			additional_documentation: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
			},
			explanation: {
				type: 'string',
				nullable: true,
				description:
					'Explanation of why the cardholder is disputing this transaction.',
				maxLength: 5000,
			},
		},
	}),
	issuing_dispute_not_received_evidence: () => ({
		type: 'object',
		description: '',
		required: [
			'additional_documentation',
			'expected_at',
			'explanation',
			'product_description',
			'product_type',
		],
		properties: {
			additional_documentation: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
			},
			expected_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Date when the cardholder expected to receive the product.',
			},
			explanation: {
				type: 'string',
				nullable: true,
				description:
					'Explanation of why the cardholder is disputing this transaction.',
				maxLength: 5000,
			},
			product_description: {
				type: 'string',
				nullable: true,
				description:
					'Description of the merchandise or service that was purchased.',
				maxLength: 5000,
			},
			product_type: {
				type: 'string',
				nullable: true,
				description: 'Whether the product was a merchandise or service.',
				enum: ['merchandise', 'service'],
			},
		},
	}),
	issuing_dispute_other_evidence: () => ({
		type: 'object',
		description: '',
		required: [
			'additional_documentation',
			'explanation',
			'product_description',
			'product_type',
		],
		properties: {
			additional_documentation: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
			},
			explanation: {
				type: 'string',
				nullable: true,
				description:
					'Explanation of why the cardholder is disputing this transaction.',
				maxLength: 5000,
			},
			product_description: {
				type: 'string',
				nullable: true,
				description:
					'Description of the merchandise or service that was purchased.',
				maxLength: 5000,
			},
			product_type: {
				type: 'string',
				nullable: true,
				description: 'Whether the product was a merchandise or service.',
				enum: ['merchandise', 'service'],
			},
		},
	}),
	issuing_dispute_service_not_as_described_evidence: () => ({
		type: 'object',
		description: '',
		required: [
			'additional_documentation',
			'canceled_at',
			'cancellation_reason',
			'explanation',
			'received_at',
		],
		properties: {
			additional_documentation: {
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
					'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
			},
			canceled_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'Date when order was canceled.',
			},
			cancellation_reason: {
				type: 'string',
				nullable: true,
				description: 'Reason for canceling the order.',
				maxLength: 5000,
			},
			explanation: {
				type: 'string',
				nullable: true,
				description:
					'Explanation of why the cardholder is disputing this transaction.',
				maxLength: 5000,
			},
			received_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'Date when the product was received.',
			},
		},
	}),
	issuing_dispute_treasury: () => ({
		type: 'object',
		description: '',
		required: ['debit_reversal', 'received_debit'],
		properties: {
			debit_reversal: {
				type: 'string',
				nullable: true,
				description:
					'The Treasury [DebitReversal](https://docs.stripe.com/api/treasury/debit_reversals) representing this Issuing dispute',
				maxLength: 5000,
			},
			received_debit: {
				type: 'string',
				description:
					'The Treasury [ReceivedDebit](https://docs.stripe.com/api/treasury/received_debits) that is being disputed.',
				maxLength: 5000,
			},
		},
	}),
	issuing_network_token_address: () => ({
		type: 'object',
		description: '',
		required: ['line1', 'postal_code'],
		properties: {
			line1: {
				type: 'string',
				description:
					'The street address of the cardholder tokenizing the card.',
				maxLength: 5000,
			},
			postal_code: {
				type: 'string',
				description: 'The postal code of the cardholder tokenizing the card.',
				maxLength: 5000,
			},
		},
	}),
	issuing_network_token_device: () => ({
		type: 'object',
		description: '',
		properties: {
			device_fingerprint: {
				type: 'string',
				description: 'An obfuscated ID derived from the device ID.',
				maxLength: 5000,
			},
			ip_address: {
				type: 'string',
				description: 'The IP address of the device at provisioning time.',
				maxLength: 5000,
			},
			location: {
				type: 'string',
				description:
					'The geographic latitude/longitude coordinates of the device at provisioning time. The format is [+-]decimal/[+-]decimal.',
				maxLength: 5000,
			},
			name: {
				type: 'string',
				description: 'The name of the device used for tokenization.',
				maxLength: 5000,
			},
			phone_number: {
				type: 'string',
				description: 'The phone number of the device used for tokenization.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description: 'The type of device used for tokenization.',
				enum: ['other', 'phone', 'watch'],
			},
		},
	}),
	issuing_network_token_mastercard: () => ({
		type: 'object',
		description: '',
		required: ['token_reference_id', 'token_requestor_id'],
		properties: {
			card_reference_id: {
				type: 'string',
				description:
					'A unique reference ID from Mastercard to represent the card account number.',
				maxLength: 5000,
			},
			token_reference_id: {
				type: 'string',
				description: 'The network-unique identifier for the token.',
				maxLength: 5000,
			},
			token_requestor_id: {
				type: 'string',
				description:
					'The ID of the entity requesting tokenization, specific to Mastercard.',
				maxLength: 5000,
			},
			token_requestor_name: {
				type: 'string',
				description:
					'The name of the entity requesting tokenization, if known. This is directly provided from Mastercard.',
				maxLength: 5000,
			},
		},
	}),
	issuing_network_token_network_data: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			device: { $ref: 'issuing_network_token_device' },
			mastercard: { $ref: 'issuing_network_token_mastercard' },
			type: {
				type: 'string',
				description:
					'The network that the token is associated with. An additional hash is included with a name matching this value, containing tokenization data specific to the card network.',
				enum: ['mastercard', 'visa'],
			},
			visa: { $ref: 'issuing_network_token_visa' },
			wallet_provider: { $ref: 'issuing_network_token_wallet_provider' },
		},
	}),
	issuing_network_token_visa: () => ({
		type: 'object',
		description: '',
		required: ['card_reference_id', 'token_reference_id', 'token_requestor_id'],
		properties: {
			card_reference_id: {
				type: 'string',
				nullable: true,
				description:
					'A unique reference ID from Visa to represent the card account number.',
				maxLength: 5000,
			},
			token_reference_id: {
				type: 'string',
				description: 'The network-unique identifier for the token.',
				maxLength: 5000,
			},
			token_requestor_id: {
				type: 'string',
				description:
					'The ID of the entity requesting tokenization, specific to Visa.',
				maxLength: 5000,
			},
			token_risk_score: {
				type: 'string',
				description:
					'Degree of risk associated with the token between `01` and `99`, with higher number indicating higher risk. A `00` value indicates the token was not scored by Visa.',
				maxLength: 5000,
			},
		},
	}),
	issuing_network_token_wallet_provider: () => ({
		type: 'object',
		description: '',
		properties: {
			account_id: {
				type: 'string',
				description:
					'The wallet provider-given account ID of the digital wallet the token belongs to.',
				maxLength: 5000,
			},
			account_trust_score: {
				type: 'integer',
				description:
					'An evaluation on the trustworthiness of the wallet account between 1 and 5. A higher score indicates more trustworthy.',
			},
			card_number_source: {
				type: 'string',
				description: 'The method used for tokenizing a card.',
				enum: ['app', 'manual', 'on_file', 'other'],
			},
			cardholder_address: { $ref: 'issuing_network_token_address' },
			cardholder_name: {
				type: 'string',
				description: 'The name of the cardholder tokenizing the card.',
				maxLength: 5000,
			},
			device_trust_score: {
				type: 'integer',
				description:
					'An evaluation on the trustworthiness of the device. A higher score indicates more trustworthy.',
			},
			hashed_account_email_address: {
				type: 'string',
				description:
					"The hashed email address of the cardholder's account with the wallet provider.",
				maxLength: 5000,
			},
			reason_codes: {
				type: 'array',
				description:
					'The reasons for suggested tokenization given by the card network.',
				items: {
					type: 'string',
					enum: [
						'account_card_too_new',
						'account_recently_changed',
						'account_too_new',
						'account_too_new_since_launch',
						'additional_device',
						'data_expired',
						'defer_id_v_decision',
						'device_recently_lost',
						'good_activity_history',
						'has_suspended_tokens',
						'high_risk',
						'inactive_account',
						'long_account_tenure',
						'low_account_score',
						'low_device_score',
						'low_phone_number_score',
						'network_service_error',
						'outside_home_territory',
						'provisioning_cardholder_mismatch',
						'provisioning_device_and_cardholder_mismatch',
						'provisioning_device_mismatch',
						'same_device_no_prior_authentication',
						'same_device_successful_prior_authentication',
						'software_update',
						'suspicious_activity',
						'too_many_different_cardholders',
						'too_many_recent_attempts',
						'too_many_recent_tokens',
					],
				},
			},
			suggested_decision: {
				type: 'string',
				description:
					'The recommendation on responding to the tokenization request.',
				enum: ['approve', 'decline', 'require_auth'],
			},
			suggested_decision_version: {
				type: 'string',
				description:
					'The version of the standard for mapping reason codes followed by the wallet provider.',
				maxLength: 5000,
			},
		},
	}),
	issuing_personalization_design_carrier_text: () => ({
		type: 'object',
		description: '',
		required: ['footer_body', 'footer_title', 'header_body', 'header_title'],
		properties: {
			footer_body: {
				type: 'string',
				nullable: true,
				description: 'The footer body text of the carrier letter.',
				maxLength: 5000,
			},
			footer_title: {
				type: 'string',
				nullable: true,
				description: 'The footer title text of the carrier letter.',
				maxLength: 5000,
			},
			header_body: {
				type: 'string',
				nullable: true,
				description: 'The header body text of the carrier letter.',
				maxLength: 5000,
			},
			header_title: {
				type: 'string',
				nullable: true,
				description: 'The header title text of the carrier letter.',
				maxLength: 5000,
			},
		},
	}),
	issuing_personalization_design_preferences: () => ({
		type: 'object',
		description: '',
		required: ['is_default', 'is_platform_default'],
		properties: {
			is_default: {
				type: 'boolean',
				description:
					"Whether we use this personalization design to create cards when one isn't specified. A connected account uses the Connect platform's default design if no personalization design is set as the default design.",
			},
			is_platform_default: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether this personalization design is used to create cards when one is not specified and a default for this connected account does not exist.',
			},
		},
	}),
	issuing_personalization_design_rejection_reasons: () => ({
		type: 'object',
		description: '',
		required: ['card_logo', 'carrier_text'],
		properties: {
			card_logo: {
				type: 'array',
				nullable: true,
				description: 'The reason(s) the card logo was rejected.',
				items: {
					type: 'string',
					enum: [
						'geographic_location',
						'inappropriate',
						'network_name',
						'non_binary_image',
						'non_fiat_currency',
						'other',
						'other_entity',
						'promotional_material',
					],
				},
			},
			carrier_text: {
				type: 'array',
				nullable: true,
				description: 'The reason(s) the carrier text was rejected.',
				items: {
					type: 'string',
					enum: [
						'geographic_location',
						'inappropriate',
						'network_name',
						'non_fiat_currency',
						'other',
						'other_entity',
						'promotional_material',
					],
				},
			},
		},
	}),
	issuing_physical_bundle_features: () => ({
		type: 'object',
		description: '',
		required: ['card_logo', 'carrier_text', 'second_line'],
		properties: {
			card_logo: {
				type: 'string',
				description:
					'The policy for how to use card logo images in a card design with this physical bundle.',
				enum: ['optional', 'required', 'unsupported'],
			},
			carrier_text: {
				type: 'string',
				description:
					'The policy for how to use carrier letter text in a card design with this physical bundle.',
				enum: ['optional', 'required', 'unsupported'],
			},
			second_line: {
				type: 'string',
				description:
					'The policy for how to use a second line on a card with this physical bundle.',
				enum: ['optional', 'required', 'unsupported'],
			},
		},
	}),
	issuing_transaction_amount_details: () => ({
		type: 'object',
		description: '',
		required: ['atm_fee', 'cashback_amount'],
		properties: {
			atm_fee: {
				type: 'integer',
				nullable: true,
				description: 'The fee charged by the ATM for the cash withdrawal.',
			},
			cashback_amount: {
				type: 'integer',
				nullable: true,
				description: 'The amount of cash requested by the cardholder.',
			},
		},
	}),
	issuing_transaction_fleet_cardholder_prompt_data: () => ({
		type: 'object',
		description: '',
		required: [
			'driver_id',
			'odometer',
			'unspecified_id',
			'user_id',
			'vehicle_number',
		],
		properties: {
			driver_id: {
				type: 'string',
				nullable: true,
				description: 'Driver ID.',
				maxLength: 5000,
			},
			odometer: {
				type: 'integer',
				nullable: true,
				description: 'Odometer reading.',
			},
			unspecified_id: {
				type: 'string',
				nullable: true,
				description:
					'An alphanumeric ID. This field is used when a vehicle ID, driver ID, or generic ID is entered by the cardholder, but the merchant or card network did not specify the prompt type.',
				maxLength: 5000,
			},
			user_id: {
				type: 'string',
				nullable: true,
				description: 'User ID.',
				maxLength: 5000,
			},
			vehicle_number: {
				type: 'string',
				nullable: true,
				description: 'Vehicle number.',
				maxLength: 5000,
			},
		},
	}),
	issuing_transaction_fleet_data: () => ({
		type: 'object',
		description: '',
		required: [
			'cardholder_prompt_data',
			'purchase_type',
			'reported_breakdown',
			'service_type',
		],
		properties: {
			cardholder_prompt_data: {
				nullable: true,
				description:
					'Answers to prompts presented to cardholder at point of sale.',
				anyOf: [{ $ref: 'issuing_transaction_fleet_cardholder_prompt_data' }],
			},
			purchase_type: {
				type: 'string',
				nullable: true,
				description:
					'The type of purchase. One of `fuel_purchase`, `non_fuel_purchase`, or `fuel_and_non_fuel_purchase`.',
				maxLength: 5000,
			},
			reported_breakdown: {
				nullable: true,
				description:
					'More information about the total amount. This information is not guaranteed to be accurate as some merchants may provide unreliable data.',
				anyOf: [{ $ref: 'issuing_transaction_fleet_reported_breakdown' }],
			},
			service_type: {
				type: 'string',
				nullable: true,
				description:
					'The type of fuel service. One of `non_fuel_transaction`, `full_service`, or `self_service`.',
				maxLength: 5000,
			},
		},
	}),
	issuing_transaction_fleet_fuel_price_data: () => ({
		type: 'object',
		description: '',
		required: ['gross_amount_decimal'],
		properties: {
			gross_amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'Gross fuel amount that should equal Fuel Volume multiplied by Fuel Unit Cost, inclusive of taxes.',
			},
		},
	}),
	issuing_transaction_fleet_non_fuel_price_data: () => ({
		type: 'object',
		description: '',
		required: ['gross_amount_decimal'],
		properties: {
			gross_amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'Gross non-fuel amount that should equal the sum of the line items, inclusive of taxes.',
			},
		},
	}),
	issuing_transaction_fleet_reported_breakdown: () => ({
		type: 'object',
		description: '',
		required: ['fuel', 'non_fuel', 'tax'],
		properties: {
			fuel: {
				nullable: true,
				description: 'Breakdown of fuel portion of the purchase.',
				anyOf: [{ $ref: 'issuing_transaction_fleet_fuel_price_data' }],
			},
			non_fuel: {
				nullable: true,
				description: 'Breakdown of non-fuel portion of the purchase.',
				anyOf: [{ $ref: 'issuing_transaction_fleet_non_fuel_price_data' }],
			},
			tax: {
				nullable: true,
				description: 'Information about tax included in this transaction.',
				anyOf: [{ $ref: 'issuing_transaction_fleet_tax_data' }],
			},
		},
	}),
	issuing_transaction_fleet_tax_data: () => ({
		type: 'object',
		description: '',
		required: ['local_amount_decimal', 'national_amount_decimal'],
		properties: {
			local_amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'Amount of state or provincial Sales Tax included in the transaction amount. Null if not reported by merchant or not subject to tax.',
			},
			national_amount_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'Amount of national Sales Tax or VAT included in the transaction amount. Null if not reported by merchant or not subject to tax.',
			},
		},
	}),
	issuing_transaction_flight_data: () => ({
		type: 'object',
		description: '',
		required: [
			'departure_at',
			'passenger_name',
			'refundable',
			'segments',
			'travel_agency',
		],
		properties: {
			departure_at: {
				type: 'integer',
				nullable: true,
				description: 'The time that the flight departed.',
			},
			passenger_name: {
				type: 'string',
				nullable: true,
				description: 'The name of the passenger.',
				maxLength: 5000,
			},
			refundable: {
				type: 'boolean',
				nullable: true,
				description: 'Whether the ticket is refundable.',
			},
			segments: {
				type: 'array',
				nullable: true,
				description: 'The legs of the trip.',
				items: { $ref: 'issuing_transaction_flight_data_leg' },
			},
			travel_agency: {
				type: 'string',
				nullable: true,
				description: 'The travel agency that issued the ticket.',
				maxLength: 5000,
			},
		},
	}),
	issuing_transaction_flight_data_leg: () => ({
		type: 'object',
		description: '',
		required: [
			'arrival_airport_code',
			'carrier',
			'departure_airport_code',
			'flight_number',
			'service_class',
			'stopover_allowed',
		],
		properties: {
			arrival_airport_code: {
				type: 'string',
				nullable: true,
				description:
					"The three-letter IATA airport code of the flight's destination.",
				maxLength: 5000,
			},
			carrier: {
				type: 'string',
				nullable: true,
				description: 'The airline carrier code.',
				maxLength: 5000,
			},
			departure_airport_code: {
				type: 'string',
				nullable: true,
				description:
					'The three-letter IATA airport code that the flight departed from.',
				maxLength: 5000,
			},
			flight_number: {
				type: 'string',
				nullable: true,
				description: 'The flight number.',
				maxLength: 5000,
			},
			service_class: {
				type: 'string',
				nullable: true,
				description: "The flight's service class.",
				maxLength: 5000,
			},
			stopover_allowed: {
				type: 'boolean',
				nullable: true,
				description: 'Whether a stopover is allowed on this flight.',
			},
		},
	}),
	issuing_transaction_fuel_data: () => ({
		type: 'object',
		description: '',
		required: [
			'industry_product_code',
			'quantity_decimal',
			'type',
			'unit',
			'unit_cost_decimal',
		],
		properties: {
			industry_product_code: {
				type: 'string',
				nullable: true,
				description:
					'[Conexxus Payment System Product Code](https://www.conexxus.org/conexxus-payment-system-product-codes) identifying the primary fuel product purchased.',
				maxLength: 5000,
			},
			quantity_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'The quantity of `unit`s of fuel that was dispensed, represented as a decimal string with at most 12 decimal places.',
			},
			type: {
				type: 'string',
				description:
					'The type of fuel that was purchased. One of `diesel`, `unleaded_plus`, `unleaded_regular`, `unleaded_super`, or `other`.',
				maxLength: 5000,
			},
			unit: {
				type: 'string',
				description:
					'The units for `quantity_decimal`. One of `charging_minute`, `imperial_gallon`, `kilogram`, `kilowatt_hour`, `liter`, `pound`, `us_gallon`, or `other`.',
				maxLength: 5000,
			},
			unit_cost_decimal: {
				type: 'string',
				format: 'decimal',
				description:
					'The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.',
			},
		},
	}),
	issuing_transaction_lodging_data: () => ({
		type: 'object',
		description: '',
		required: ['check_in_at', 'nights'],
		properties: {
			check_in_at: {
				type: 'integer',
				nullable: true,
				description: 'The time of checking into the lodging.',
			},
			nights: {
				type: 'integer',
				nullable: true,
				description: 'The number of nights stayed at the lodging.',
			},
		},
	}),
	issuing_transaction_network_data: () => ({
		type: 'object',
		description: '',
		required: ['authorization_code', 'processing_date', 'transaction_id'],
		properties: {
			authorization_code: {
				type: 'string',
				nullable: true,
				description:
					'A code created by Stripe which is shared with the merchant to validate the authorization. This field will be populated if the authorization message was approved. The code typically starts with the letter "S", followed by a six-digit number. For example, "S498162". Please note that the code is not guaranteed to be unique across authorizations.',
				maxLength: 5000,
			},
			processing_date: {
				type: 'string',
				nullable: true,
				description:
					'The date the transaction was processed by the card network. This can be different from the date the seller recorded the transaction depending on when the acquirer submits the transaction to the network.',
				maxLength: 5000,
			},
			transaction_id: {
				type: 'string',
				nullable: true,
				description:
					'Unique identifier for the authorization assigned by the card network used to match subsequent messages, disputes, and transactions.',
				maxLength: 5000,
			},
		},
	}),
	issuing_transaction_purchase_details: () => ({
		type: 'object',
		description: '',
		required: ['fleet', 'flight', 'fuel', 'lodging', 'receipt', 'reference'],
		properties: {
			fleet: {
				nullable: true,
				description:
					'Fleet-specific information for transactions using Fleet cards.',
				anyOf: [{ $ref: 'issuing_transaction_fleet_data' }],
			},
			flight: {
				nullable: true,
				description:
					'Information about the flight that was purchased with this transaction.',
				anyOf: [{ $ref: 'issuing_transaction_flight_data' }],
			},
			fuel: {
				nullable: true,
				description:
					'Information about fuel that was purchased with this transaction.',
				anyOf: [{ $ref: 'issuing_transaction_fuel_data' }],
			},
			lodging: {
				nullable: true,
				description:
					'Information about lodging that was purchased with this transaction.',
				anyOf: [{ $ref: 'issuing_transaction_lodging_data' }],
			},
			receipt: {
				type: 'array',
				nullable: true,
				description: 'The line items in the purchase.',
				items: { $ref: 'issuing_transaction_receipt_data' },
			},
			reference: {
				type: 'string',
				nullable: true,
				description: 'A merchant-specific order number.',
				maxLength: 5000,
			},
		},
	}),
	issuing_transaction_receipt_data: () => ({
		type: 'object',
		description: '',
		required: ['description', 'quantity', 'total', 'unit_cost'],
		properties: {
			description: {
				type: 'string',
				nullable: true,
				description:
					'The description of the item. The maximum length of this field is 26 characters.',
				maxLength: 5000,
			},
			quantity: {
				type: 'number',
				nullable: true,
				description: 'The quantity of the item.',
			},
			total: {
				type: 'integer',
				nullable: true,
				description: 'The total for this line item in cents.',
			},
			unit_cost: {
				type: 'integer',
				nullable: true,
				description: 'The unit cost of the item in cents.',
			},
		},
	}),
	issuing_transaction_treasury: () => ({
		type: 'object',
		description: '',
		required: ['received_credit', 'received_debit'],
		properties: {
			received_credit: {
				type: 'string',
				nullable: true,
				description:
					'The Treasury [ReceivedCredit](https://docs.stripe.com/api/treasury/received_credits) representing this Issuing transaction if it is a refund',
				maxLength: 5000,
			},
			received_debit: {
				type: 'string',
				nullable: true,
				description:
					'The Treasury [ReceivedDebit](https://docs.stripe.com/api/treasury/received_debits) representing this Issuing transaction if it is a capture',
				maxLength: 5000,
			},
		},
	}),
	item: () => ({
		type: 'object',
		description: 'A line item.',
		required: [
			'adjustable_quantity',
			'amount_discount',
			'amount_subtotal',
			'amount_tax',
			'amount_total',
			'currency',
			'description',
			'id',
			'metadata',
			'object',
			'price',
			'quantity',
		],
		properties: {
			adjustable_quantity: {
				nullable: true,
				anyOf: [{ $ref: 'line_items_adjustable_quantity' }],
			},
			amount_discount: {
				type: 'integer',
				description:
					'Total discount amount applied. If no discounts were applied, defaults to 0.',
			},
			amount_subtotal: {
				type: 'integer',
				description: 'Total before any discounts or taxes are applied.',
			},
			amount_tax: {
				type: 'integer',
				description:
					'Total tax amount applied. If no tax was applied, defaults to 0.',
			},
			amount_total: {
				type: 'integer',
				description: 'Total after discounts and taxes.',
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
					'An arbitrary string attached to the object. Often useful for displaying to users. Defaults to product name.',
				maxLength: 5000,
			},
			discounts: {
				type: 'array',
				description: 'The discounts applied to the line item.',
				items: { $ref: 'line_items_discount_amount' },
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
				enum: ['item'],
			},
			price: {
				nullable: true,
				description: 'The price used to generate the line item.',
				anyOf: [{ $ref: 'price' }],
			},
			quantity: {
				type: 'integer',
				nullable: true,
				description: 'The quantity of products being purchased.',
			},
			taxes: {
				type: 'array',
				description: 'The taxes applied to the line item.',
				items: { $ref: 'line_items_tax_amount' },
			},
		},
	}),
	klarna_address: () => ({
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
	klarna_payer_details: () => ({
		type: 'object',
		description: '',
		required: ['address'],
		properties: {
			address: {
				nullable: true,
				description: "The payer's address",
				anyOf: [{ $ref: 'klarna_address' }],
			},
		},
	}),
	legal_entity_company: () => ({
		type: 'object',
		description: '',
		properties: {
			address: { $ref: 'address' },
			address_kana: {
				nullable: true,
				description:
					"The Kana variation of the company's primary address (Japan only).",
				anyOf: [{ $ref: 'legal_entity_japan_address' }],
			},
			address_kanji: {
				nullable: true,
				description:
					"The Kanji variation of the company's primary address (Japan only).",
				anyOf: [{ $ref: 'legal_entity_japan_address' }],
			},
			administrative_address: { $ref: 'address' },
			directors_provided: {
				type: 'boolean',
				description:
					"Whether the company's directors have been provided. This Boolean will be `true` if you've manually indicated that all directors are provided via [the `directors_provided` parameter](https://docs.stripe.com/api/accounts/update#update_account-company-directors_provided).",
			},
			directorship_declaration: {
				nullable: true,
				description:
					'This hash is used to attest that the director information provided to Stripe is both current and correct.',
				anyOf: [{ $ref: 'legal_entity_directorship_declaration' }],
			},
			executives_provided: {
				type: 'boolean',
				description:
					"Whether the company's executives have been provided. This Boolean will be `true` if you've manually indicated that all executives are provided via [the `executives_provided` parameter](https://docs.stripe.com/api/accounts/update#update_account-company-executives_provided), or if Stripe determined that sufficient executives were provided.",
			},
			export_license_id: {
				type: 'string',
				description:
					'The export license ID number of the company, also referred as Import Export Code (India only).',
				maxLength: 5000,
			},
			export_purpose_code: {
				type: 'string',
				description:
					'The purpose code to use for export transactions (India only).',
				maxLength: 5000,
			},
			name: {
				type: 'string',
				nullable: true,
				description:
					"The company's legal name. Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
				maxLength: 5000,
			},
			name_kana: {
				type: 'string',
				nullable: true,
				description:
					"The Kana variation of the company's legal name (Japan only). Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
				maxLength: 5000,
			},
			name_kanji: {
				type: 'string',
				nullable: true,
				description:
					"The Kanji variation of the company's legal name (Japan only). Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
				maxLength: 5000,
			},
			owners_provided: {
				type: 'boolean',
				description:
					"Whether the company's owners have been provided. This Boolean will be `true` if you've manually indicated that all owners are provided via [the `owners_provided` parameter](https://docs.stripe.com/api/accounts/update#update_account-company-owners_provided), or if Stripe determined that sufficient owners were provided. Stripe determines ownership requirements using both the number of owners provided and their total percent ownership (calculated by adding the `percent_ownership` of each owner together).",
			},
			ownership_declaration: {
				nullable: true,
				description:
					'This hash is used to attest that the beneficial owner information provided to Stripe is both current and correct.',
				anyOf: [{ $ref: 'legal_entity_ubo_declaration' }],
			},
			ownership_exemption_reason: {
				type: 'string',
				description:
					'This value is used to determine if a business is exempt from providing ultimate beneficial owners. See [this support article](https://support.stripe.com/questions/exemption-from-providing-ownership-details) and [changelog](https://docs.stripe.com/changelog/acacia/2025-01-27/ownership-exemption-reason-accounts-api) for more details.',
				enum: [
					'qualified_entity_exceeds_ownership_threshold',
					'qualifies_as_financial_institution',
				],
			},
			phone: {
				type: 'string',
				nullable: true,
				description: "The company's phone number (used for verification).",
				maxLength: 5000,
			},
			physical_address: { $ref: 'address' },
			principal_place_of_business: { $ref: 'address' },
			registration_date: { $ref: 'legal_entity_registration_date' },
			representative_declaration: {
				nullable: true,
				description:
					'This hash is used to attest that the representative is authorized to act as the representative of their legal entity.',
				anyOf: [{ $ref: 'legal_entity_representative_declaration' }],
			},
			structure: {
				type: 'string',
				description:
					'The category identifying the legal structure of the company or legal entity. Also available for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `stripe`. See [Business structure](https://docs.stripe.com/connect/identity-verification#business-structure) for more details.',
				enum: [
					'free_zone_establishment',
					'free_zone_llc',
					'government_instrumentality',
					'governmental_unit',
					'incorporated_non_profit',
					'incorporated_partnership',
					'limited_liability_partnership',
					'llc',
					'multi_member_llc',
					'private_company',
					'private_corporation',
					'private_partnership',
					'public_company',
					'public_corporation',
					'public_partnership',
					'registered_charity',
					'single_member_llc',
					'sole_establishment',
					'sole_proprietorship',
					'tax_exempt_government_instrumentality',
					'unincorporated_association',
					'unincorporated_non_profit',
					'unincorporated_partnership',
				],
			},
			tax_id_provided: {
				type: 'boolean',
				description: "Whether the company's business ID number was provided.",
			},
			tax_id_registrar: {
				type: 'string',
				description:
					'The jurisdiction in which the `tax_id` is registered (Germany-based companies only).',
				maxLength: 5000,
			},
			vat_id_provided: {
				type: 'boolean',
				description: "Whether the company's business VAT number was provided.",
			},
			verification: {
				nullable: true,
				description: 'Information on the verification state of the company.',
				anyOf: [{ $ref: 'legal_entity_company_verification' }],
			},
		},
	}),
	legal_entity_company_verification: () => ({
		type: 'object',
		description: '',
		required: ['document'],
		properties: {
			document: { $ref: 'legal_entity_company_verification_document' },
		},
	}),
	legal_entity_company_verification_document: () => ({
		type: 'object',
		description: '',
		required: ['back', 'details', 'details_code', 'front'],
		properties: {
			back: {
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
					'The back of a document returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `additional_verification`. Note that `additional_verification` files are [not downloadable](https://docs.stripe.com/file-upload#uploading-a-file).',
			},
			details: {
				type: 'string',
				nullable: true,
				description:
					'A user-displayable string describing the verification state of this document.',
				maxLength: 5000,
			},
			details_code: {
				type: 'string',
				nullable: true,
				description:
					'One of `document_corrupt`, `document_expired`, `document_failed_copy`, `document_failed_greyscale`, `document_failed_other`, `document_failed_test_mode`, `document_fraudulent`, `document_incomplete`, `document_invalid`, `document_manipulated`, `document_not_readable`, `document_not_uploaded`, `document_type_not_supported`, or `document_too_large`. A machine-readable code specifying the verification state for this document.',
				maxLength: 5000,
			},
			front: {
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
					'The front of a document returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `additional_verification`. Note that `additional_verification` files are [not downloadable](https://docs.stripe.com/file-upload#uploading-a-file).',
			},
		},
	}),
	legal_entity_directorship_declaration: () => ({
		type: 'object',
		description: '',
		required: ['date', 'ip', 'user_agent'],
		properties: {
			date: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The Unix timestamp marking when the directorship declaration attestation was made.',
			},
			ip: {
				type: 'string',
				nullable: true,
				description:
					'The IP address from which the directorship declaration attestation was made.',
				maxLength: 5000,
			},
			user_agent: {
				type: 'string',
				nullable: true,
				description:
					'The user-agent string from the browser where the directorship declaration attestation was made.',
				maxLength: 5000,
			},
		},
	}),
	legal_entity_dob: () => ({
		type: 'object',
		description: '',
		required: ['day', 'month', 'year'],
		properties: {
			day: {
				type: 'integer',
				nullable: true,
				description: 'The day of birth, between 1 and 31.',
			},
			month: {
				type: 'integer',
				nullable: true,
				description: 'The month of birth, between 1 and 12.',
			},
			year: {
				type: 'integer',
				nullable: true,
				description: 'The four-digit year of birth.',
			},
		},
	}),
	legal_entity_japan_address: () => ({
		type: 'object',
		description: '',
		required: [
			'city',
			'country',
			'line1',
			'line2',
			'postal_code',
			'state',
			'town',
		],
		properties: {
			city: {
				type: 'string',
				nullable: true,
				description: 'City/Ward.',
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
				description: 'Block/Building number.',
				maxLength: 5000,
			},
			line2: {
				type: 'string',
				nullable: true,
				description: 'Building details.',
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
				description: 'Prefecture.',
				maxLength: 5000,
			},
			town: {
				type: 'string',
				nullable: true,
				description: 'Town/cho-me.',
				maxLength: 5000,
			},
		},
	}),
	legal_entity_person_verification: () => ({
		type: 'object',
		description: '',
		required: ['status'],
		properties: {
			additional_document: {
				nullable: true,
				description:
					'A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.',
				anyOf: [{ $ref: 'legal_entity_person_verification_document' }],
			},
			details: {
				type: 'string',
				nullable: true,
				description:
					'A user-displayable string describing the verification state for the person. For example, this may say "Provided identity information could not be verified".',
				maxLength: 5000,
			},
			details_code: {
				type: 'string',
				nullable: true,
				description:
					'One of `document_address_mismatch`, `document_dob_mismatch`, `document_duplicate_type`, `document_id_number_mismatch`, `document_name_mismatch`, `document_nationality_mismatch`, `failed_keyed_identity`, or `failed_other`. A machine-readable code specifying the verification state for the person.',
				maxLength: 5000,
			},
			document: { $ref: 'legal_entity_person_verification_document' },
			status: {
				type: 'string',
				description:
					'The state of verification for the person. Possible values are `unverified`, `pending`, or `verified`. Please refer [guide](https://docs.stripe.com/connect/handling-api-verification) to handle verification updates.',
				maxLength: 5000,
			},
		},
	}),
	legal_entity_person_verification_document: () => ({
		type: 'object',
		description: '',
		required: ['back', 'details', 'details_code', 'front'],
		properties: {
			back: {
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
					'The back of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`.',
			},
			details: {
				type: 'string',
				nullable: true,
				description:
					'A user-displayable string describing the verification state of this document. For example, if a document is uploaded and the picture is too fuzzy, this may say "Identity document is too unclear to read".',
				maxLength: 5000,
			},
			details_code: {
				type: 'string',
				nullable: true,
				description:
					'One of `document_corrupt`, `document_country_not_supported`, `document_expired`, `document_failed_copy`, `document_failed_other`, `document_failed_test_mode`, `document_fraudulent`, `document_failed_greyscale`, `document_incomplete`, `document_invalid`, `document_manipulated`, `document_missing_back`, `document_missing_front`, `document_not_readable`, `document_not_uploaded`, `document_photo_mismatch`, `document_too_large`, or `document_type_not_supported`. A machine-readable code specifying the verification state for this document.',
				maxLength: 5000,
			},
			front: {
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
					'The front of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`.',
			},
		},
	}),
	legal_entity_registration_date: () => ({
		type: 'object',
		description: '',
		required: ['day', 'month', 'year'],
		properties: {
			day: {
				type: 'integer',
				nullable: true,
				description: 'The day of registration, between 1 and 31.',
			},
			month: {
				type: 'integer',
				nullable: true,
				description: 'The month of registration, between 1 and 12.',
			},
			year: {
				type: 'integer',
				nullable: true,
				description: 'The four-digit year of registration.',
			},
		},
	}),
	legal_entity_representative_declaration: () => ({
		type: 'object',
		description: '',
		required: ['date', 'ip', 'user_agent'],
		properties: {
			date: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The Unix timestamp marking when the representative declaration attestation was made.',
			},
			ip: {
				type: 'string',
				nullable: true,
				description:
					'The IP address from which the representative declaration attestation was made.',
				maxLength: 5000,
			},
			user_agent: {
				type: 'string',
				nullable: true,
				description:
					'The user-agent string from the browser where the representative declaration attestation was made.',
				maxLength: 5000,
			},
		},
	}),
	legal_entity_ubo_declaration: () => ({
		type: 'object',
		description: '',
		required: ['date', 'ip', 'user_agent'],
		properties: {
			date: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The Unix timestamp marking when the beneficial owner attestation was made.',
			},
			ip: {
				type: 'string',
				nullable: true,
				description:
					'The IP address from which the beneficial owner attestation was made.',
				maxLength: 5000,
			},
			user_agent: {
				type: 'string',
				nullable: true,
				description:
					'The user-agent string from the browser where the beneficial owner attestation was made.',
				maxLength: 5000,
			},
		},
	}),
	level3: () => ({
		type: 'object',
		description: '',
		required: ['line_items', 'merchant_reference'],
		properties: {
			customer_reference: { type: 'string', maxLength: 5000 },
			line_items: { type: 'array', items: { $ref: 'level3_line_items' } },
			merchant_reference: { type: 'string', maxLength: 5000 },
			shipping_address_zip: { type: 'string', maxLength: 5000 },
			shipping_amount: { type: 'integer' },
			shipping_from_zip: { type: 'string', maxLength: 5000 },
		},
	}),
	level3_line_items: () => ({
		type: 'object',
		description: '',
		required: [
			'discount_amount',
			'product_code',
			'product_description',
			'quantity',
			'tax_amount',
			'unit_cost',
		],
		properties: {
			discount_amount: { type: 'integer', nullable: true },
			product_code: { type: 'string', maxLength: 5000 },
			product_description: { type: 'string', maxLength: 5000 },
			quantity: { type: 'integer', nullable: true },
			tax_amount: { type: 'integer', nullable: true },
			unit_cost: { type: 'integer', nullable: true },
		},
	}),
	line_item: () => ({
		type: 'object',
		description:
			'Invoice Line Items represent the individual lines within an [invoice](https://docs.stripe.com/api/invoices) and only exist within the context of an invoice. Each line item is backed by either an [invoice item](https://docs.stripe.com/api/invoiceitems) or a [subscription item](https://docs.stripe.com/api/subscription_items).',
		required: [
			'amount',
			'currency',
			'description',
			'discount_amounts',
			'discountable',
			'discounts',
			'id',
			'invoice',
			'livemode',
			'metadata',
			'object',
			'parent',
			'period',
			'pretax_credit_amounts',
			'pricing',
			'quantity',
			'quantity_decimal',
			'subscription',
			'subtotal',
			'taxes',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'The amount, in cents (or local equivalent).',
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
			discount_amounts: {
				type: 'array',
				nullable: true,
				description:
					'The amount of discount calculated per discount for this line item.',
				items: { $ref: 'discounts_resource_discount_amount' },
			},
			discountable: {
				type: 'boolean',
				description:
					'If true, discounts will apply to this line item. Always false for prorations.',
			},
			discounts: {
				type: 'array',
				description:
					'The discounts applied to the invoice line item. Line item discounts are applied before invoice discounts. Use `expand[]=discounts` to expand each discount.',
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
			invoice: {
				type: 'string',
				nullable: true,
				description: 'The ID of the invoice that contains this line item.',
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
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Note that for line items with `type=subscription`, `metadata` reflects the current metadata from the subscription associated with the line item, unless the invoice line was directly updated with different metadata after creation.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['line_item'],
			},
			parent: {
				nullable: true,
				description: 'The parent that generated this line item.',
				anyOf: [
					{
						$ref: 'billing_bill_resource_invoicing_lines_parents_invoice_line_item_parent',
					},
				],
			},
			period: { $ref: 'invoice_line_item_period' },
			pretax_credit_amounts: {
				type: 'array',
				nullable: true,
				description:
					'Contains pretax credit amounts (ex: discount, credit grants, etc) that apply to this line item.',
				items: { $ref: 'invoices_resource_pretax_credit_amount' },
			},
			pricing: {
				nullable: true,
				description: 'The pricing information of the line item.',
				anyOf: [{ $ref: 'billing_bill_resource_invoicing_pricing_pricing' }],
			},
			quantity: {
				type: 'integer',
				nullable: true,
				description:
					"Quantity of units for the invoice line item in integer format, with any decimal precision truncated. For the line item's full-precision decimal quantity, use `quantity_decimal`. This field will be deprecated in favor of `quantity_decimal` in a future version. If the line item is a proration or subscription, the quantity of the subscription that the proration was computed for.",
			},
			quantity_decimal: {
				type: 'string',
				format: 'decimal',
				nullable: true,
				description:
					'Non-negative decimal with at most 12 decimal places. The quantity of units for the line item.',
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
			},
			subtotal: {
				type: 'integer',
				description:
					'The subtotal of the line item, in cents (or local equivalent), before any discounts or taxes.',
			},
			taxes: {
				type: 'array',
				nullable: true,
				description: 'The tax information of the line item.',
				items: { $ref: 'billing_bill_resource_invoicing_taxes_tax' },
			},
		},
	}),
	line_items_adjustable_quantity: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'maximum', 'minimum'],
		properties: {
			enabled: { type: 'boolean' },
			maximum: { type: 'integer', nullable: true },
			minimum: { type: 'integer', nullable: true },
		},
	}),
	line_items_discount_amount: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'discount'],
		properties: {
			amount: { type: 'integer', description: 'The amount discounted.' },
			discount: { $ref: 'discount' },
		},
	}),
	line_items_tax_amount: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'rate', 'taxability_reason', 'taxable_amount'],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount of tax applied for this rate.',
			},
			rate: { $ref: 'tax_rate' },
			taxability_reason: {
				type: 'string',
				nullable: true,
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
				nullable: true,
				description:
					'The amount on which tax is calculated, in cents (or local equivalent).',
			},
		},
	}),
	linked_account_options_common: () => ({
		type: 'object',
		description: '',
		required: ['prefetch'],
		properties: {
			filters: {
				$ref: 'payment_flows_private_payment_methods_financial_connections_common_linked_account_options_filters',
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
	login_link: () => ({
		type: 'object',
		description:
			'Login Links are single-use URLs that takes an Express account to the login page for their Stripe dashboard. A Login Link differs from an [Account Link](https://docs.stripe.com/api/account_links) in that it takes the user directly to their [Express dashboard for the specified account](https://docs.stripe.com/connect/integrate-express-dashboard#create-login-link)',
		required: ['created', 'object', 'url'],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['login_link'],
			},
			url: {
				type: 'string',
				description: 'The URL for the login link.',
				maxLength: 5000,
			},
		},
	}),
	mandate: () => ({
		type: 'object',
		description:
			'A Mandate is a record of the permission that your customer gives you to debit their payment method.',
		required: [
			'customer_acceptance',
			'id',
			'livemode',
			'object',
			'payment_method',
			'payment_method_details',
			'status',
			'type',
		],
		properties: {
			customer_acceptance: { $ref: 'customer_acceptance' },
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
			multi_use: { $ref: 'mandate_multi_use' },
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['mandate'],
			},
			on_behalf_of: {
				type: 'string',
				description: 'The account (if any) that the mandate is intended for.',
				maxLength: 5000,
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
				description: 'ID of the payment method associated with this mandate.',
			},
			payment_method_details: { $ref: 'mandate_payment_method_details' },
			single_use: { $ref: 'mandate_single_use' },
			status: {
				type: 'string',
				description:
					'The mandate status indicates whether or not you can use it to initiate a payment.',
				enum: ['active', 'inactive', 'pending'],
			},
			type: {
				type: 'string',
				description: 'The type of the mandate.',
				enum: ['multi_use', 'single_use'],
			},
		},
	}),
	mandate_acss_debit: () => ({
		type: 'object',
		description: '',
		required: ['interval_description', 'payment_schedule', 'transaction_type'],
		properties: {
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
				description: 'Payment schedule for the mandate.',
				enum: ['combined', 'interval', 'sporadic'],
			},
			transaction_type: {
				type: 'string',
				description: 'Transaction type of the mandate.',
				enum: ['business', 'personal'],
			},
		},
	}),
	mandate_amazon_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	mandate_au_becs_debit: () => ({
		type: 'object',
		description: '',
		required: ['url'],
		properties: {
			url: {
				type: 'string',
				description:
					'The URL of the mandate. This URL generally contains sensitive information about the customer and should be shared with them exclusively.',
				maxLength: 5000,
			},
		},
	}),
	mandate_bacs_debit: () => ({
		type: 'object',
		description: '',
		required: [
			'display_name',
			'network_status',
			'reference',
			'revocation_reason',
			'service_user_number',
			'url',
		],
		properties: {
			display_name: {
				type: 'string',
				nullable: true,
				description: 'The display name for the account on this mandate.',
				maxLength: 5000,
			},
			network_status: {
				type: 'string',
				description:
					'The status of the mandate on the Bacs network. Can be one of `pending`, `revoked`, `refused`, or `accepted`.',
				enum: ['accepted', 'pending', 'refused', 'revoked'],
			},
			reference: {
				type: 'string',
				description:
					'The unique reference identifying the mandate on the Bacs network.',
				maxLength: 5000,
			},
			revocation_reason: {
				type: 'string',
				nullable: true,
				description:
					'When the mandate is revoked on the Bacs network this field displays the reason for the revocation.',
				enum: [
					'account_closed',
					'bank_account_restricted',
					'bank_ownership_changed',
					'could_not_process',
					'debit_not_authorized',
				],
			},
			service_user_number: {
				type: 'string',
				nullable: true,
				description: 'The service user number for the account on this mandate.',
				maxLength: 5000,
			},
			url: {
				type: 'string',
				description:
					'The URL that will contain the mandate that the customer has signed.',
				maxLength: 5000,
			},
		},
	}),
	mandate_blik: () => ({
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
				description: 'Type of the mandate.',
				enum: ['off_session'],
			},
		},
	}),
	mandate_cashapp: () => ({ type: 'object', description: '', properties: {} }),
	mandate_kakao_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	mandate_klarna: () => ({ type: 'object', description: '', properties: {} }),
	mandate_kr_card: () => ({ type: 'object', description: '', properties: {} }),
	mandate_link: () => ({ type: 'object', description: '', properties: {} }),
	mandate_multi_use: () => ({
		type: 'object',
		description: '',
		properties: {
			amount: {
				type: 'integer',
				description: 'The amount of the payment on a multi use mandate.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description: 'The currency of the payment on a multi use mandate.',
			},
		},
	}),
	mandate_naver_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	mandate_nz_bank_account: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	mandate_options_payto: () => ({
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
	mandate_options_upi: () => ({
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
	mandate_payment_method_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			acss_debit: { $ref: 'mandate_acss_debit' },
			amazon_pay: { $ref: 'mandate_amazon_pay' },
			au_becs_debit: { $ref: 'mandate_au_becs_debit' },
			bacs_debit: { $ref: 'mandate_bacs_debit' },
			blik: { $ref: 'mandate_blik' },
			card: { $ref: 'card_mandate_payment_method_details' },
			cashapp: { $ref: 'mandate_cashapp' },
			kakao_pay: { $ref: 'mandate_kakao_pay' },
			klarna: { $ref: 'mandate_klarna' },
			kr_card: { $ref: 'mandate_kr_card' },
			link: { $ref: 'mandate_link' },
			naver_pay: { $ref: 'mandate_naver_pay' },
			nz_bank_account: { $ref: 'mandate_nz_bank_account' },
			paypal: { $ref: 'mandate_paypal' },
			payto: { $ref: 'mandate_payto' },
			pix: { $ref: 'mandate_pix' },
			revolut_pay: { $ref: 'mandate_revolut_pay' },
			sepa_debit: { $ref: 'mandate_sepa_debit' },
			twint: { $ref: 'mandate_twint' },
			type: {
				type: 'string',
				description:
					"This mandate corresponds with a specific payment method type. The `payment_method_details` includes an additional hash with the same name and contains mandate information that's specific to that payment method.",
				maxLength: 5000,
			},
			upi: { $ref: 'mandate_upi' },
			us_bank_account: { $ref: 'mandate_us_bank_account' },
		},
	}),
	mandate_paypal: () => ({
		type: 'object',
		description: '',
		required: ['billing_agreement_id', 'payer_id'],
		properties: {
			billing_agreement_id: {
				type: 'string',
				nullable: true,
				description:
					'The PayPal Billing Agreement ID (BAID). This is an ID generated by PayPal which represents the mandate between the merchant and the customer.',
				maxLength: 5000,
			},
			payer_id: {
				type: 'string',
				nullable: true,
				description:
					'PayPal account PayerID. This identifier uniquely identifies the PayPal customer.',
				maxLength: 5000,
			},
		},
	}),
	mandate_payto: () => ({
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
	mandate_pix: () => ({
		type: 'object',
		description: '',
		properties: {
			amount_includes_iof: {
				type: 'string',
				description: 'Determines if the amount includes the IOF tax.',
				enum: ['always', 'never'],
			},
			amount_type: {
				type: 'string',
				description: 'Type of amount.',
				enum: ['fixed', 'maximum'],
			},
			end_date: {
				type: 'string',
				description:
					'Date when the mandate expires and no further payments will be charged, in `YYYY-MM-DD`.',
				maxLength: 5000,
			},
			payment_schedule: {
				type: 'string',
				description: 'Schedule at which the future payments will be charged.',
				enum: ['halfyearly', 'monthly', 'quarterly', 'weekly', 'yearly'],
			},
			reference: {
				type: 'string',
				description: 'Subscription name displayed to buyers in their bank app.',
				maxLength: 5000,
			},
			start_date: {
				type: 'string',
				description: 'Start date of the mandate, in `YYYY-MM-DD`.',
				maxLength: 5000,
			},
		},
	}),
	mandate_revolut_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	mandate_sepa_debit: () => ({
		type: 'object',
		description: '',
		required: ['reference', 'url'],
		properties: {
			reference: {
				type: 'string',
				description: 'The unique reference of the mandate.',
				maxLength: 5000,
			},
			url: {
				type: 'string',
				description:
					'The URL of the mandate. This URL generally contains sensitive information about the customer and should be shared with them exclusively.',
				maxLength: 5000,
			},
		},
	}),
	mandate_single_use: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'currency'],
		properties: {
			amount: {
				type: 'integer',
				description: 'The amount of the payment on a single use mandate.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description: 'The currency of the payment on a single use mandate.',
			},
		},
	}),
	mandate_twint: () => ({ type: 'object', description: '', properties: {} }),
	mandate_upi: () => ({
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
	mandate_us_bank_account: () => ({
		type: 'object',
		description: '',
		properties: {
			collection_method: {
				type: 'string',
				description: 'Mandate collection method',
				enum: ['paper'],
			},
		},
	}),
	networks: () => ({
		type: 'object',
		description: '',
		required: ['available', 'preferred'],
		properties: {
			available: {
				type: 'array',
				description:
					'All networks available for selection via [payment_method_options.card.network](https://docs.stripe.com/api/payment_intents/confirm#confirm_payment_intent-payment_method_options-card-network).',
				items: { type: 'string', maxLength: 5000 },
			},
			preferred: {
				type: 'string',
				nullable: true,
				description:
					'The preferred network for co-branded cards. Can be `cartes_bancaires`, `mastercard`, `visa` or `invalid_preference` if requested network is not valid for the card.',
				maxLength: 5000,
			},
		},
	}),
	notification_event_data: () => ({
		type: 'object',
		description: '',
		required: ['object'],
		properties: {
			object: {
				type: 'object',
				description:
					'Object containing the API resource relevant to the event. For example, an `invoice.created` event will have a full [invoice object](https://docs.stripe.com/api#invoice_object) as the value of the object key.',
				additionalProperties: true,
			},
			previous_attributes: {
				type: 'object',
				description:
					'Object containing the names of the updated attributes and their values prior to the event (only included in events of type `*.updated`). If an array attribute has any updated elements, this object contains the entire array. In Stripe API versions 2017-04-06 or earlier, an updated array attribute in this object includes only the updated array elements.',
				additionalProperties: true,
			},
		},
	}),
	notification_event_request: () => ({
		type: 'object',
		description: '',
		required: ['id', 'idempotency_key'],
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description:
					"ID of the API request that caused the event. If null, the event was automatic (e.g., Stripe's automatic subscription handling). Request logs are available in the [dashboard](https://dashboard.stripe.com/logs), but currently not in the API.",
				maxLength: 5000,
			},
			idempotency_key: {
				type: 'string',
				nullable: true,
				description:
					'The idempotency key transmitted during the request, if any. *Note: This property is populated only for events on or after May 23, 2017*.',
				maxLength: 5000,
			},
		},
	}),
	offline_acceptance: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	online_acceptance: () => ({
		type: 'object',
		description: '',
		required: ['ip_address', 'user_agent'],
		properties: {
			ip_address: {
				type: 'string',
				nullable: true,
				description: 'The customer accepts the mandate from this IP address.',
				maxLength: 5000,
			},
			user_agent: {
				type: 'string',
				nullable: true,
				description:
					'The customer accepts the mandate using the user agent of the browser.',
				maxLength: 5000,
			},
		},
	}),
	outbound_payments_payment_method_details: () => ({
		type: 'object',
		description: '',
		required: ['billing_details', 'type'],
		properties: {
			billing_details: { $ref: 'treasury_shared_resource_billing_details' },
			financial_account: {
				$ref: 'outbound_payments_payment_method_details_financial_account',
			},
			type: {
				type: 'string',
				description:
					'The type of the payment method used in the OutboundPayment.',
				enum: ['financial_account', 'us_bank_account'],
			},
			us_bank_account: {
				$ref: 'outbound_payments_payment_method_details_us_bank_account',
			},
		},
	}),
	outbound_payments_payment_method_details_financial_account: () => ({
		type: 'object',
		description: '',
		required: ['id', 'network'],
		properties: {
			id: {
				type: 'string',
				description: 'Token of the FinancialAccount.',
				maxLength: 5000,
			},
			network: {
				type: 'string',
				description: 'The rails used to send funds.',
				enum: ['stripe'],
			},
		},
	}),
	outbound_payments_payment_method_details_us_bank_account: () => ({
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
				enum: ['ach', 'us_domestic_wire'],
			},
			routing_number: {
				type: 'string',
				nullable: true,
				description: 'Routing number of the bank account.',
				maxLength: 5000,
			},
		},
	}),
	outbound_transfers_payment_method_details: () => ({
		type: 'object',
		description: '',
		required: ['billing_details', 'type'],
		properties: {
			billing_details: { $ref: 'treasury_shared_resource_billing_details' },
			financial_account: {
				$ref: 'outbound_transfers_payment_method_details_financial_account',
			},
			type: {
				type: 'string',
				description:
					'The type of the payment method used in the OutboundTransfer.',
				enum: ['financial_account', 'us_bank_account'],
			},
			us_bank_account: {
				$ref: 'outbound_transfers_payment_method_details_us_bank_account',
			},
		},
	}),
	outbound_transfers_payment_method_details_financial_account: () => ({
		type: 'object',
		description: '',
		required: ['id', 'network'],
		properties: {
			id: {
				type: 'string',
				description: 'Token of the FinancialAccount.',
				maxLength: 5000,
			},
			network: {
				type: 'string',
				description: 'The rails used to send funds.',
				enum: ['stripe'],
			},
		},
	}),
	outbound_transfers_payment_method_details_us_bank_account: () => ({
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
				enum: ['ach', 'us_domestic_wire'],
			},
			routing_number: {
				type: 'string',
				nullable: true,
				description: 'Routing number of the bank account.',
				maxLength: 5000,
			},
		},
	}),
	package_dimensions: () => ({
		type: 'object',
		description: '',
		required: ['height', 'length', 'weight', 'width'],
		properties: {
			height: { type: 'number', description: 'Height, in inches.' },
			length: { type: 'number', description: 'Length, in inches.' },
			weight: { type: 'number', description: 'Weight, in ounces.' },
			width: { type: 'number', description: 'Width, in inches.' },
		},
	}),
	payment_attempt_record: () => ({
		type: 'object',
		description:
			'A Payment Attempt Record represents an individual attempt at making a payment, on or off Stripe. Each payment attempt tries to collect a fixed amount of money from a fixed customer and payment method. Payment Attempt Records are attached to Payment Records. Only one attempt per Payment Record can have guaranteed funds.',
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
			'livemode',
			'metadata',
			'object',
			'payment_method_details',
			'payment_record',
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
					'ID of the Connect application that created the PaymentAttemptRecord.',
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
				enum: ['payment_attempt_record'],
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
			payment_record: {
				type: 'string',
				nullable: true,
				description:
					'ID of the Payment Record this Payment Attempt Record belongs to.',
				maxLength: 5000,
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
	payment_data: () => ({
		type: 'object',
		description: '',
		properties: {
			description: {
				type: 'string',
				description:
					'An arbitrary string attached to the destination payment. Often useful for displaying to users.',
				maxLength: 5000,
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
		},
	}),
	payment_flows_amount_details: () => ({
		type: 'object',
		description: '',
		properties: {
			discount_amount: {
				type: 'integer',
				description:
					'The total discount applied on the transaction represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). An integer greater than 0. This field is mutually exclusive with the `amount_details[line_items][#][discount_amount]` field.',
			},
			error: { $ref: 'payment_flows_amount_details_resource_error' },
			line_items: {
				type: 'object',
				description:
					'A list of line items, each containing information about a product in the PaymentIntent. There is a maximum of 200 line items.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'payment_intent_amount_details_line_item' },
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
			shipping: { $ref: 'payment_flows_amount_details_resource_shipping' },
			tax: { $ref: 'payment_flows_amount_details_resource_tax' },
			tip: { $ref: 'payment_flows_amount_details_client_resource_tip' },
		},
	}),
	payment_flows_amount_details_client_resource_tip: () => ({
		type: 'object',
		description: '',
		properties: {
			amount: {
				type: 'integer',
				description: 'Portion of the amount that corresponds to a tip.',
			},
		},
	}),
	payment_flows_amount_details_resource_error: () => ({
		type: 'object',
		description: '',
		required: ['code', 'message'],
		properties: {
			code: {
				type: 'string',
				nullable: true,
				description:
					'The code of the error that occurred when validating the current amount details.',
				enum: [
					'amount_details_amount_mismatch',
					'amount_details_tax_shipping_discount_greater_than_amount',
				],
			},
			message: {
				type: 'string',
				nullable: true,
				description: 'A message providing more details about the error.',
				maxLength: 5000,
			},
		},
	}),
	payment_flows_amount_details_resource_line_items_list_resource_line_item_resource_payment_method_options:
		() => ({
			type: 'object',
			description: '',
			properties: {
				card: {
					$ref: 'payment_flows_private_payment_methods_card_payment_intent_amount_details_line_item_payment_method_options',
				},
				card_present: {
					$ref: 'payment_flows_private_payment_methods_card_present_amount_details_line_item_payment_method_options',
				},
				klarna: {
					$ref: 'payment_flows_private_payment_methods_klarna_payment_intent_amount_details_line_item_payment_method_options',
				},
				paypal: {
					$ref: 'payment_flows_private_payment_methods_paypal_amount_details_line_item_payment_method_options',
				},
			},
		}),
	payment_flows_amount_details_resource_line_items_list_resource_line_item_resource_tax:
		() => ({
			type: 'object',
			description: '',
			required: ['total_tax_amount'],
			properties: {
				total_tax_amount: {
					type: 'integer',
					description:
						'The total amount of tax on a single line item represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Required for L3 rates. An integer greater than or equal to 0. This field is mutually exclusive with the `amount_details[tax][total_tax_amount]` field.',
				},
			},
		}),
	payment_flows_amount_details_resource_shipping: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'from_postal_code', 'to_postal_code'],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description:
					'If a physical good is being shipped, the cost of shipping represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). An integer greater than or equal to 0.',
			},
			from_postal_code: {
				type: 'string',
				nullable: true,
				description:
					'If a physical good is being shipped, the postal code of where it is being shipped from. At most 10 alphanumeric characters long, hyphens and spaces are allowed.',
				maxLength: 5000,
			},
			to_postal_code: {
				type: 'string',
				nullable: true,
				description:
					'If a physical good is being shipped, the postal code of where it is being shipped to. At most 10 alphanumeric characters long, hyphens and spaces are allowed.',
				maxLength: 5000,
			},
		},
	}),
	payment_flows_amount_details_resource_tax: () => ({
		type: 'object',
		description: '',
		required: ['total_tax_amount'],
		properties: {
			total_tax_amount: {
				type: 'integer',
				nullable: true,
				description:
					'The total amount of tax on the transaction represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Required for L2 rates. An integer greater than or equal to 0. This field is mutually exclusive with the `amount_details[line_items][#][tax][total_tax_amount]` field.',
			},
		},
	}),
	payment_flows_automatic_payment_methods_payment_intent: () => ({
		type: 'object',
		description: '',
		required: ['enabled'],
		properties: {
			allow_redirects: {
				type: 'string',
				description:
					"Controls whether this PaymentIntent will accept redirect-based payment methods. Redirect-based payment methods may require your customer to be redirected to a payment method's app or site for authentication or additional steps. To [confirm](https://docs.stripe.com/api/payment_intents/confirm) this PaymentIntent, you may be required to provide a `return_url` to redirect customers back to your site after they authenticate or complete the payment.",
				enum: ['always', 'never'],
			},
			enabled: {
				type: 'boolean',
				description: 'Automatically calculates compatible payment methods',
			},
		},
	}),
	payment_flows_automatic_payment_methods_setup_intent: () => ({
		type: 'object',
		description: '',
		required: ['enabled'],
		properties: {
			allow_redirects: {
				type: 'string',
				description:
					"Controls whether this SetupIntent will accept redirect-based payment methods. Redirect-based payment methods may require your customer to be redirected to a payment method's app or site for authentication or additional steps. To [confirm](https://docs.stripe.com/api/setup_intents/confirm) this SetupIntent, you may be required to provide a `return_url` to redirect customers back to your site after they authenticate or complete the setup.",
				enum: ['always', 'never'],
			},
			enabled: {
				type: 'boolean',
				nullable: true,
				description: 'Automatically calculates compatible payment methods',
			},
		},
	}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental: () => ({
		type: 'object',
		description: '',
		properties: {
			affiliate: {
				$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_affiliate',
			},
			booking_number: {
				type: 'string',
				description: 'The booking number associated with the car rental.',
				maxLength: 5000,
			},
			carrier_name: {
				type: 'string',
				description: 'The name of the car rental company.',
				maxLength: 5000,
			},
			customer_service_phone_number: {
				type: 'string',
				description:
					'The customer service phone number of the car rental company.',
				maxLength: 5000,
			},
			days_rented: {
				type: 'integer',
				description: 'Number of days the car is being rented.',
			},
			distance: {
				$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_distance',
			},
			drivers: {
				type: 'array',
				description: 'The details of the drivers associated with the rental.',
				items: {
					$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_driver',
				},
			},
			drop_off: {
				$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location',
			},
			insurances: {
				type: 'array',
				description: 'Insurance details for the car rental.',
				items: {
					$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_insurance',
				},
			},
			no_show_indicator: {
				type: 'boolean',
				description:
					'Indicates if the customer did not keep nor cancel their booking.',
			},
			pickup: {
				$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location',
			},
			renter_name: {
				type: 'string',
				description: 'Name of the person renting the vehicle.',
				maxLength: 5000,
			},
			total: {
				$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_total',
			},
			vehicle: {
				$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_vehicle',
			},
		},
	}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_affiliate:
		() => ({
			type: 'object',
			description: '',
			properties: {
				code: {
					type: 'string',
					description: 'Affiliate code.',
					maxLength: 5000,
				},
				name: {
					type: 'string',
					description: 'Affiliate name.',
					maxLength: 5000,
				},
			},
		}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_date_of_birth:
		() => ({
			type: 'object',
			description: '',
			properties: {
				day: { type: 'integer', description: 'Day of birth.' },
				month: { type: 'integer', description: 'Month of birth.' },
				year: { type: 'integer', description: 'Year of birth.' },
			},
		}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_discounts:
		() => ({
			type: 'object',
			description: '',
			properties: {
				corporate_client_code: {
					type: 'string',
					description: 'Corporate client discount code.',
					maxLength: 5000,
				},
				coupon: {
					type: 'string',
					description: 'Coupon code applied.',
					maxLength: 5000,
				},
				maximum_free_miles_or_kilometers: {
					type: 'integer',
					description: 'Maximum free miles or kilometers included.',
				},
			},
		}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_distance:
		() => ({
			type: 'object',
			description: '',
			properties: {
				amount: { type: 'integer', description: 'Distance amount.' },
				unit: {
					type: 'string',
					description: 'Unit for the distance.',
					enum: ['kilometers', 'miles'],
				},
			},
		}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_driver:
		() => ({
			type: 'object',
			description: '',
			properties: {
				date_of_birth: {
					$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_date_of_birth',
				},
				driver_identification_number: {
					type: 'string',
					description: "Driver's identification number.",
					maxLength: 5000,
				},
				driver_tax_number: {
					type: 'string',
					description: "Driver's tax number.",
					maxLength: 5000,
				},
				name: {
					type: 'string',
					description: 'Full name of the driver.',
					maxLength: 5000,
				},
			},
		}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_extra_charge:
		() => ({
			type: 'object',
			description: '',
			properties: {
				amount: { type: 'integer', description: 'Amount of the extra charge.' },
				type: {
					type: 'string',
					description: 'Type of extra charge.',
					enum: [
						'extra_mileage',
						'gas',
						'gps',
						'late_charge',
						'one_way_drop_off',
						'other',
						'parking',
						'phone',
						'regular_mileage',
						'towing',
					],
				},
			},
		}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_insurance:
		() => ({
			type: 'object',
			description: '',
			properties: {
				amount: { type: 'integer', description: 'Amount of the insurance.' },
				currency: {
					type: 'string',
					format: 'currency',
					description: 'Currency for the insurance price.',
				},
				insurance_company_name: {
					type: 'string',
					description: 'Name of the insurance company.',
					maxLength: 5000,
				},
				insurance_type: {
					type: 'string',
					description: 'Type of insurance.',
					enum: [
						'liability_supplement',
						'loss_damage_waiver',
						'other',
						'partial_damage_waiver',
						'personal_accident',
						'personal_effects',
					],
				},
			},
		}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location:
		() => ({
			type: 'object',
			description: '',
			properties: {
				address: { $ref: 'address' },
				location_name: {
					type: 'string',
					description: 'Name of the location.',
					maxLength: 5000,
				},
				time: {
					type: 'integer',
					format: 'unix-time',
					description: 'Time associated with the location.',
				},
			},
		}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax:
		() => ({
			type: 'object',
			description: '',
			properties: {
				tax_exempt_indicator: {
					type: 'boolean',
					description: 'Indicates whether the rental is tax-exempt.',
				},
				tax_items: {
					type: 'array',
					description: 'Tax details.',
					items: {
						$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax_item',
					},
				},
			},
		}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax_item:
		() => ({
			type: 'object',
			description: '',
			properties: {
				amount: { type: 'integer', description: 'Tax amount.' },
				rate: { type: 'integer', description: 'Tax rate.' },
				type: { type: 'string', description: 'Type of tax.', maxLength: 5000 },
			},
		}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_total:
		() => ({
			type: 'object',
			description: '',
			properties: {
				amount: { type: 'integer', description: 'Total amount.' },
				currency: {
					type: 'string',
					description: 'Currency for the total amount.',
					maxLength: 5000,
				},
				discounts: {
					$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_discounts',
				},
				extra_charges: {
					type: 'array',
					description: 'Additional charges for the rental.',
					items: {
						$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_extra_charge',
					},
				},
				rate_per_unit: { type: 'integer', description: 'Rate per unit.' },
				rate_unit: {
					type: 'string',
					description: 'Unit for the rate.',
					enum: ['kilometers', 'miles'],
				},
				tax: {
					$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax',
				},
			},
		}),
	payment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_vehicle:
		() => ({
			type: 'object',
			description: '',
			properties: {
				make: {
					type: 'string',
					description: 'Make of the vehicle.',
					maxLength: 5000,
				},
				model: {
					type: 'string',
					description: 'Model of the vehicle.',
					maxLength: 5000,
				},
				odometer: { type: 'integer', description: 'Odometer reading.' },
				type: {
					type: 'string',
					description: 'Type of the vehicle.',
					enum: [
						'cargo_van',
						'compact',
						'economy',
						'exotic',
						'exotic_suv',
						'fifteen_passenger_van',
						'four_wheel_drive',
						'full_size',
						'intermediate',
						'large_suv',
						'large_truck',
						'luxury',
						'medium_suv',
						'midsize',
						'mini',
						'minivan',
						'miscellaneous',
						'moped',
						'moving_van',
						'premium',
						'regular',
						'small_medium_truck',
						'small_suv',
						'special',
						'standard',
						'stretch',
						'subcompact',
						'taxi',
						'twelve_foot_truck',
						'twelve_passenger_van',
						'twenty_foot_truck',
						'twenty_four_foot_truck',
						'twenty_six_foot_truck',
						'unique',
					],
				},
				vehicle_class: {
					type: 'string',
					description: 'Class of the vehicle.',
					enum: ['business', 'economy', 'first_class', 'premium_economy'],
				},
				vehicle_identification_number: {
					type: 'string',
					description: 'Vehicle identification number.',
					maxLength: 20,
				},
			},
		}),
	payment_flows_industry_metadata_lodging_data_resource_lodging: () => ({
		type: 'object',
		description: '',
		properties: {
			accommodation: {
				$ref: 'payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_accommodation',
			},
			affiliate: {
				$ref: 'payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_affiliate',
			},
			booking_number: {
				type: 'string',
				description: 'Booking confirmation number for the lodging.',
				maxLength: 5000,
			},
			checkin_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'Check-in date.',
			},
			checkout_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'Check-out date.',
			},
			customer_service_phone_number: {
				type: 'string',
				description: 'Customer service phone number for the lodging company.',
				maxLength: 5000,
			},
			fire_safety_act_compliance_indicator: {
				type: 'boolean',
				description:
					'Whether the lodging is compliant with any hotel fire safety regulations.',
			},
			guests: {
				type: 'array',
				description: 'List of guests for the lodging.',
				items: {
					$ref: 'payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_guest',
				},
			},
			host: {
				$ref: 'payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_host',
			},
			insurances: {
				type: 'array',
				description: 'List of insurances for the lodging.',
				items: {
					$ref: 'payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_insurance',
				},
			},
			no_show_indicator: {
				type: 'boolean',
				description: 'Whether the renter is a no-show.',
			},
			renter_id_number: {
				type: 'string',
				description: 'Renter ID number for the lodging.',
				maxLength: 5000,
			},
			renter_name: {
				type: 'string',
				description: 'Renter name for the lodging.',
				maxLength: 5000,
			},
			total: {
				$ref: 'payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_total',
			},
		},
	}),
	payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_accommodation:
		() => ({
			type: 'object',
			description: '',
			required: ['accommodation_type'],
			properties: {
				accommodation_type: {
					type: 'string',
					nullable: true,
					description: 'Type of accommodation.',
					enum: [
						'apartment',
						'cabana',
						'house',
						'penthouse',
						'room',
						'standard',
						'suite',
						'villa',
					],
				},
				bed_type: { type: 'string', description: 'Bed type.', maxLength: 5000 },
				daily_rate_amount: {
					type: 'integer',
					description: 'Daily accommodation rate in cents.',
				},
				nights: { type: 'integer', description: 'Number of nights.' },
				number_of_rooms: {
					type: 'integer',
					description: 'Number of rooms, cabanas, apartments, and so on.',
				},
				rate_type: {
					type: 'string',
					description: 'Rate type.',
					maxLength: 5000,
				},
				smoking_indicator: {
					type: 'boolean',
					description: 'Whether smoking is allowed.',
				},
			},
		}),
	payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_affiliate:
		() => ({
			type: 'object',
			description: '',
			properties: {
				code: {
					type: 'string',
					description: 'Affiliate partner code.',
					maxLength: 5000,
				},
				name: {
					type: 'string',
					description: 'Affiliate partner name.',
					maxLength: 5000,
				},
			},
		}),
	payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_discount:
		() => ({
			type: 'object',
			description: '',
			properties: {
				corporate_client_code: {
					type: 'string',
					description: 'Corporate client discount code.',
					maxLength: 5000,
				},
				coupon: {
					type: 'string',
					description: 'Coupon code.',
					maxLength: 5000,
				},
			},
		}),
	payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_extra_charge:
		() => ({
			type: 'object',
			description: '',
			properties: {
				amount: {
					type: 'integer',
					description: 'Amount of the extra charge in cents.',
				},
				type: {
					type: 'string',
					description: 'Type of extra charge.',
					enum: [
						'gift_shop',
						'laundry',
						'mini_bar',
						'other',
						'phone',
						'restaurant',
					],
				},
			},
		}),
	payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_guest:
		() => ({
			type: 'object',
			description: '',
			properties: {
				name: {
					type: 'string',
					description: "Guest's full name.",
					maxLength: 5000,
				},
			},
		}),
	payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_host:
		() => ({
			type: 'object',
			description: '',
			properties: {
				address: { $ref: 'address' },
				country_of_domicile: {
					type: 'string',
					description: "Host's country of domicile.",
					maxLength: 5000,
				},
				host_reference: {
					type: 'string',
					description: 'Reference number for the host.',
					maxLength: 5000,
				},
				host_type: {
					type: 'string',
					description: 'Type of host.',
					enum: ['hostel', 'hotel', 'owner', 'rental_agency'],
				},
				name: {
					type: 'string',
					description: 'Name of the lodging property or host.',
					maxLength: 5000,
				},
				number_of_reservations: {
					type: 'integer',
					description: 'Total number of reservations for the host.',
				},
				property_phone_number: {
					type: 'string',
					description: 'Property phone number.',
					maxLength: 5000,
				},
				registered_at: {
					type: 'integer',
					format: 'unix-time',
					description: "Host's registration date.",
				},
			},
		}),
	payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_insurance:
		() => ({
			type: 'object',
			description: '',
			properties: {
				amount: {
					type: 'integer',
					description: 'Price of the insurance coverage in cents.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description: 'Currency of the insurance amount.',
				},
				insurance_company_name: {
					type: 'string',
					description: 'Name of the insurance company.',
					maxLength: 5000,
				},
				insurance_type: {
					type: 'string',
					description: 'Type of insurance coverage.',
					enum: ['bankruptcy', 'cancelation', 'emergency', 'medical'],
				},
			},
		}),
	payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax:
		() => ({
			type: 'object',
			description: '',
			properties: {
				tax_exempt_indicator: {
					type: 'boolean',
					description: 'Indicates whether the transaction is tax exempt.',
				},
				tax_items: {
					type: 'array',
					description: 'Tax details.',
					items: {
						$ref: 'payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax_item',
					},
				},
			},
		}),
	payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax_item:
		() => ({
			type: 'object',
			description: '',
			properties: {
				amount: { type: 'integer', description: 'Tax amount in cents.' },
				rate: { type: 'integer', description: 'Tax rate.' },
				type: {
					type: 'string',
					description: 'Type of tax applied.',
					maxLength: 5000,
				},
			},
		}),
	payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_total:
		() => ({
			type: 'object',
			description: '',
			properties: {
				amount: {
					type: 'integer',
					description: 'Total price of the lodging reservation in cents.',
				},
				cash_advances: {
					type: 'integer',
					description: 'Cash advances in cents.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description: 'Currency of the total amount.',
				},
				discounts: {
					$ref: 'payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_discount',
				},
				extra_charges: {
					type: 'array',
					description: 'Additional charges for the lodging.',
					items: {
						$ref: 'payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_extra_charge',
					},
				},
				prepaid_amount: {
					type: 'integer',
					description: 'Prepaid amount in cents.',
				},
				tax: {
					$ref: 'payment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax',
				},
			},
		}),
	payment_flows_payment_details: () => ({
		type: 'object',
		description: '',
		required: ['customer_reference', 'order_reference'],
		properties: {
			car_rental_data: {
				type: 'array',
				items: {
					$ref: 'payment_flows_industry_metadata_car_rental_data_resource_car_rental',
				},
			},
			customer_reference: {
				type: 'string',
				nullable: true,
				description:
					'A unique value to identify the customer. This field is available only for card payments. This field is truncated to 25 alphanumeric characters, excluding spaces, before being sent to card networks.',
				maxLength: 5000,
			},
			lodging_data: {
				type: 'array',
				items: {
					$ref: 'payment_flows_industry_metadata_lodging_data_resource_lodging',
				},
			},
			order_reference: {
				type: 'string',
				nullable: true,
				description:
					'A unique value assigned by the business to identify the transaction. Required for L2 and L3 rates. For Cards, this field is truncated to 25 alphanumeric characters, excluding spaces, before being sent to card networks. For Klarna, this field is truncated to 255 characters and is visible to customers when they view the order in the Klarna app.',
				maxLength: 5000,
			},
		},
	}),
	payment_flows_payment_intent_async_workflows: () => ({
		type: 'object',
		description: '',
		properties: {
			inputs: {
				$ref: 'payment_flows_payment_intent_async_workflows_resource_inputs',
			},
		},
	}),
	payment_flows_payment_intent_async_workflows_resource_inputs: () => ({
		type: 'object',
		description: '',
		properties: {
			tax: {
				$ref: 'payment_flows_payment_intent_async_workflows_resource_inputs_resource_tax',
			},
		},
	}),
	payment_flows_payment_intent_async_workflows_resource_inputs_resource_tax:
		() => ({
			type: 'object',
			description: '',
			required: ['calculation'],
			properties: {
				calculation: {
					type: 'string',
					description:
						'The [TaxCalculation](https://docs.stripe.com/api/tax/calculations) id',
					maxLength: 5000,
				},
			},
		}),
	payment_flows_payment_intent_presentment_details: () => ({
		type: 'object',
		description: '',
		required: ['presentment_amount', 'presentment_currency'],
		properties: {
			presentment_amount: {
				type: 'integer',
				description:
					'Amount intended to be collected by this payment, denominated in `presentment_currency`.',
			},
			presentment_currency: {
				type: 'string',
				description: 'Currency presented to the customer during payment.',
				maxLength: 5000,
			},
		},
	}),
	payment_flows_private_payment_methods_alipay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_flows_private_payment_methods_alma_details_resource_installments:
		() => ({
			type: 'object',
			description: '',
			required: ['count'],
			properties: {
				count: { type: 'integer', description: 'The number of installments.' },
			},
		}),
	payment_flows_private_payment_methods_billie_payment_method_options_resource_company_details:
		() => ({
			type: 'object',
			description: '',
			required: ['registered_name', 'registration_number', 'vat'],
			properties: {
				registered_address: {
					$ref: 'payment_flows_private_payment_methods_billie_payment_method_options_resource_company_details_resource_company_details_registered_address',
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
					description: 'VAT id number',
					maxLength: 5000,
				},
			},
		}),
	payment_flows_private_payment_methods_billie_payment_method_options_resource_company_details_resource_company_details_registered_address:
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
						'Address line 1 (e.g., street, PO Box, or company name).',
					maxLength: 5000,
				},
				line2: {
					type: 'string',
					nullable: true,
					description:
						'Address line 2 (e.g., apartment, suite, unit, or building).',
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
	payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_extended_authorization_extended_authorization:
		() => ({
			type: 'object',
			description: '',
			required: ['status'],
			properties: {
				status: {
					type: 'string',
					description:
						'Indicates whether or not the capture window is extended beyond the standard authorization.',
					enum: ['disabled', 'enabled'],
				},
			},
		}),
	payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_incremental_authorization_incremental_authorization:
		() => ({
			type: 'object',
			description: '',
			required: ['status'],
			properties: {
				status: {
					type: 'string',
					description:
						'Indicates whether or not the incremental authorization feature is supported.',
					enum: ['available', 'unavailable'],
				},
			},
		}),
	payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_overcapture_overcapture:
		() => ({
			type: 'object',
			description: '',
			required: ['maximum_amount_capturable', 'status'],
			properties: {
				maximum_amount_capturable: {
					type: 'integer',
					description: 'The maximum amount that can be captured.',
				},
				status: {
					type: 'string',
					description:
						'Indicates whether or not the authorized amount can be over-captured.',
					enum: ['available', 'unavailable'],
				},
			},
		}),
	payment_flows_private_payment_methods_card_details_api_resource_multicapture:
		() => ({
			type: 'object',
			description: '',
			required: ['status'],
			properties: {
				status: {
					type: 'string',
					description:
						'Indicates whether or not multiple captures are supported.',
					enum: ['available', 'unavailable'],
				},
			},
		}),
	payment_flows_private_payment_methods_card_payment_intent_amount_details_line_item_payment_method_options:
		() => ({
			type: 'object',
			description: '',
			required: ['commodity_code'],
			properties: {
				commodity_code: { type: 'string', nullable: true, maxLength: 5000 },
			},
		}),
	payment_flows_private_payment_methods_card_present_amount_details_line_item_payment_method_options:
		() => ({
			type: 'object',
			description: '',
			required: ['commodity_code'],
			properties: {
				commodity_code: { type: 'string', nullable: true, maxLength: 5000 },
			},
		}),
	payment_flows_private_payment_methods_card_present_common_wallet: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description:
					'The type of mobile wallet, one of `apple_pay`, `google_pay`, `samsung_pay`, or `unknown`.',
				enum: ['apple_pay', 'google_pay', 'samsung_pay', 'unknown'],
			},
		},
	}),
	payment_flows_private_payment_methods_financial_connections_common_linked_account_options_filters:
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
	payment_flows_private_payment_methods_kakao_pay_payment_method_options:
		() => ({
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
	payment_flows_private_payment_methods_klarna_dob: () => ({
		type: 'object',
		description: '',
		required: ['day', 'month', 'year'],
		properties: {
			day: {
				type: 'integer',
				nullable: true,
				description: 'The day of birth, between 1 and 31.',
			},
			month: {
				type: 'integer',
				nullable: true,
				description: 'The month of birth, between 1 and 12.',
			},
			year: {
				type: 'integer',
				nullable: true,
				description: 'The four-digit year of birth.',
			},
		},
	}),
	payment_flows_private_payment_methods_klarna_payment_intent_amount_details_line_item_payment_method_options:
		() => ({
			type: 'object',
			description: '',
			required: [
				'image_url',
				'product_url',
				'reference',
				'subscription_reference',
			],
			properties: {
				image_url: { type: 'string', nullable: true, maxLength: 2048 },
				product_url: { type: 'string', nullable: true, maxLength: 2048 },
				reference: { type: 'string', nullable: true, maxLength: 255 },
				subscription_reference: {
					type: 'string',
					nullable: true,
					maxLength: 2048,
				},
			},
		}),
	payment_flows_private_payment_methods_konbini_details_resource_store: () => ({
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
	payment_flows_private_payment_methods_naver_pay_payment_method_options:
		() => ({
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
	payment_flows_private_payment_methods_payco_payment_method_options: () => ({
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
	payment_flows_private_payment_methods_paypal_amount_details_line_item_payment_method_options:
		() => ({
			type: 'object',
			description: '',
			properties: {
				category: {
					type: 'string',
					description: 'Type of the line item.',
					enum: ['digital_goods', 'donation', 'physical_goods'],
				},
				description: {
					type: 'string',
					description: 'Description of the line item.',
					maxLength: 5000,
				},
				sold_by: {
					type: 'string',
					description:
						'The Stripe account ID of the connected account that sells the item. This is only needed when using [Separate Charges and Transfers](https://docs.stripe.com/connect/separate-charges-and-transfers).',
					maxLength: 5000,
				},
			},
		}),
	payment_flows_private_payment_methods_samsung_pay_payment_method_options:
		() => ({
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
	payment_flows_private_payment_methods_satispay_setup_attempt_details: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_intent: () => ({
		type: 'object',
		description:
			'A PaymentIntent guides you through the process of collecting a payment from your customer. We recommend that you create exactly one PaymentIntent for each order or customer session in your system. You can reference the PaymentIntent later to see the history of payment attempts for a particular session. A PaymentIntent transitions through [multiple statuses](https://docs.stripe.com/payments/paymentintents/lifecycle) throughout its lifetime as it interfaces with Stripe.js to perform authentication flows and ultimately creates at most one successful charge. Related guide: [Payment Intents...',
		required: [
			'allowed_payment_method_types',
			'amount',
			'amount_capturable',
			'amount_received',
			'application',
			'application_fee_amount',
			'automatic_payment_methods',
			'canceled_at',
			'cancellation_reason',
			'capture_method',
			'client_secret',
			'confirmation_method',
			'created',
			'currency',
			'customer',
			'customer_account',
			'description',
			'excluded_payment_method_types',
			'id',
			'last_payment_error',
			'latest_charge',
			'livemode',
			'managed_payments',
			'metadata',
			'next_action',
			'object',
			'on_behalf_of',
			'payment_method',
			'payment_method_configuration_details',
			'payment_method_options',
			'payment_method_types',
			'payment_record',
			'processing',
			'receipt_email',
			'review',
			'setup_future_usage',
			'shipping',
			'source',
			'statement_descriptor',
			'statement_descriptor_suffix',
			'status',
			'transfer_group',
		],
		properties: {
			allowed_payment_method_types: {
				type: 'array',
				nullable: true,
				description:
					'The list of payment method types allowed for use with this payment. Stripe automatically returns compatible payment methods from this list in the `payment_method_types` field of the response, based on the other PaymentIntent parameters, such as `currency`, `amount`, and `customer`.',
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
			amount: {
				type: 'integer',
				description:
					'Amount intended to be collected by this PaymentIntent. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (e.g., 100 cents to charge $1.00 or 100 to charge ¥100, a zero-decimal currency). The minimum amount is $0.50 US or [equivalent in charge currency](https://docs.stripe.com/currencies#minimum-and-maximum-charge-amounts). The amount value supports up to eight digits (e.g., a value of 99999999 for a USD charge of $999,999.99).',
			},
			amount_capturable: {
				type: 'integer',
				description: 'Amount that can be captured from this PaymentIntent.',
			},
			amount_details: { $ref: 'payment_flows_amount_details' },
			amount_received: {
				type: 'integer',
				description: 'Amount that this PaymentIntent collects.',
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
					'ID of the Connect application that created the PaymentIntent.',
			},
			application_fee_amount: {
				type: 'integer',
				nullable: true,
				description:
					"The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. The amount of the application fee collected will be capped at the total amount captured. For more information, see the PaymentIntents [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
			},
			automatic_payment_methods: {
				nullable: true,
				description:
					'Settings to configure compatible payment methods from the [Stripe Dashboard](https://dashboard.stripe.com/settings/payment_methods)',
				anyOf: [
					{ $ref: 'payment_flows_automatic_payment_methods_payment_intent' },
				],
			},
			canceled_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Populated when `status` is `canceled`, this is the time at which the PaymentIntent was canceled. Measured in seconds since the Unix epoch.',
			},
			cancellation_reason: {
				type: 'string',
				nullable: true,
				description:
					'Reason for cancellation of this PaymentIntent, either user-provided (`duplicate`, `fraudulent`, `requested_by_customer`, or `abandoned`) or generated by Stripe internally (`failed_invoice`, `void_invoice`, `automatic`, or `expired`).',
				enum: [
					'abandoned',
					'automatic',
					'duplicate',
					'expired',
					'failed_invoice',
					'fraudulent',
					'requested_by_customer',
					'void_invoice',
				],
			},
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['automatic', 'automatic_async', 'manual'],
			},
			client_secret: {
				type: 'string',
				nullable: true,
				description:
					'The client secret of this PaymentIntent. Used for client-side retrieval using a publishable key. The client secret can be used to complete a payment from your frontend. It should not be stored, logged, or exposed to anyone other than the customer. Make sure that you have TLS enabled on any page that includes the client secret. Refer to our docs to [accept a payment](https://docs.stripe.com/payments/accept-a-payment?ui=elements) and learn about how `client_secret` should be handled.',
				maxLength: 5000,
			},
			confirmation_method: {
				type: 'string',
				description:
					'Describes whether we can confirm this PaymentIntent automatically, or if it requires customer action to confirm the payment.',
				enum: ['automatic', 'manual'],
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
				description:
					"ID of the Customer this PaymentIntent belongs to, if one exists. Payment methods attached to other Customers cannot be used with this PaymentIntent. If [setup_future_usage](https://docs.stripe.com/api#payment_intent_object-setup_future_usage) is set and this PaymentIntent's payment method is not `card_present`, then the payment method attaches to the Customer after the PaymentIntent has been confirmed and any required actions from the user are complete. If the payment method is `card_present` and isn't a digital wallet, then a [generated_card](https://docs.stripe.com/api/charges/object#charge_",
			},
			customer_account: {
				type: 'string',
				nullable: true,
				description:
					"ID of the Account representing the customer that this PaymentIntent belongs to, if one exists. Payment methods attached to other Accounts cannot be used with this PaymentIntent. If [setup_future_usage](https://docs.stripe.com/api#payment_intent_object-setup_future_usage) is set and this PaymentIntent's payment method is not `card_present`, then the payment method attaches to the Account after the PaymentIntent has been confirmed and any required actions from the user are complete. If the payment method is `card_present` and isn't a digital wallet, then a...",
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
					'The list of payment method types to exclude from use with this payment.',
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
			hooks: { $ref: 'payment_flows_payment_intent_async_workflows' },
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			last_payment_error: {
				nullable: true,
				description:
					'The payment error encountered in the previous PaymentIntent confirmation. It will be cleared if the PaymentIntent is later updated for any reason.',
				anyOf: [{ $ref: 'api_errors' }],
			},
			latest_charge: {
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
					'ID of the latest [Charge object](https://docs.stripe.com/api/charges) created by this PaymentIntent. This property is `null` until PaymentIntent confirmation is attempted.',
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			managed_payments: {
				nullable: true,
				description: 'Settings for Managed Payments.',
				anyOf: [{ $ref: 'smor_resource_managed_payments' }],
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Learn more about [storing information in metadata](https://docs.stripe.com/payments/payment-intents/creating-payment-intents#storing-information-in-metadata).',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			next_action: {
				nullable: true,
				description:
					'If present, this property tells you what actions you need to take in order for your customer to fulfill a payment using the provided source.',
				anyOf: [{ $ref: 'payment_intent_next_action' }],
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['payment_intent'],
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
					'You can specify the settlement merchant as the connected account using the `on_behalf_of` attribute on the charge. See the PaymentIntents [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts) for details.',
			},
			payment_details: { $ref: 'payment_flows_payment_details' },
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
				description: 'ID of the payment method used in this PaymentIntent.',
			},
			payment_method_configuration_details: {
				nullable: true,
				description:
					'Information about the [payment method configuration](https://docs.stripe.com/api/payment_method_configurations) used for this PaymentIntent.',
				anyOf: [
					{
						$ref: 'payment_method_config_biz_payment_method_configuration_details',
					},
				],
			},
			payment_method_options: {
				nullable: true,
				description:
					'Payment-method-specific configuration for this PaymentIntent.',
				anyOf: [{ $ref: 'payment_intent_payment_method_options' }],
			},
			payment_method_types: {
				type: 'array',
				description:
					'The list of payment method types (e.g. card) that this PaymentIntent is allowed to use. A comprehensive list of valid payment method types can be found [here](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type).',
				items: { type: 'string', maxLength: 5000 },
			},
			payment_record: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_record object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'ID of the [Payment Record object](https://docs.stripe.com/api/payment-record) created by this PaymentIntent.',
			},
			presentment_details: {
				$ref: 'payment_flows_payment_intent_presentment_details',
			},
			processing: {
				nullable: true,
				description:
					'If present, this property tells you about the processing state of the payment.',
				anyOf: [{ $ref: 'payment_intent_processing' }],
			},
			receipt_email: {
				type: 'string',
				nullable: true,
				description:
					'Email address that the receipt for the resulting payment will be sent to. If `receipt_email` is specified for a payment in live mode, a receipt will be sent regardless of your [email settings](https://dashboard.stripe.com/account/emails).',
				maxLength: 5000,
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
					'ID of the review associated with this PaymentIntent, if any.',
			},
			setup_future_usage: {
				type: 'string',
				nullable: true,
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['off_session', 'on_session'],
			},
			shipping: {
				nullable: true,
				description: 'Shipping information for this PaymentIntent.',
				anyOf: [{ $ref: 'shipping' }],
			},
			source: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_source or deleted_payment_source object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'This is a legacy field that will be removed in the future. It is the ID of the Source object that is associated with this PaymentIntent, if one was supplied.',
			},
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					"Text that appears on the customer's statement as the statement descriptor for a non-card charge. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors). Setting this value for a card charge returns an error. For card charges, set the [statement_descriptor_suffix](https://docs.stripe.com/get-started/account/statement-descriptors#dynamic) instead.",
				maxLength: 5000,
			},
			statement_descriptor_suffix: {
				type: 'string',
				nullable: true,
				description:
					"Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement.",
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'Status of this PaymentIntent, one of `requires_payment_method`, `requires_confirmation`, `requires_action`, `processing`, `requires_capture`, `canceled`, or `succeeded`. Read more about each PaymentIntent [status](https://docs.stripe.com/payments/intents#intent-statuses).',
				enum: [
					'canceled',
					'processing',
					'requires_action',
					'requires_capture',
					'requires_confirmation',
					'requires_payment_method',
					'succeeded',
				],
			},
			transfer_data: {
				nullable: true,
				description:
					'The data that automatically creates a Transfer after the payment finalizes. Learn more about the [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).',
				anyOf: [{ $ref: 'transfer_data' }],
			},
			transfer_group: {
				type: 'string',
				nullable: true,
				description:
					'A string that identifies the resulting payment as part of a group. Learn more about the [use case for connected accounts](https://docs.stripe.com/connect/separate-charges-and-transfers).',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_amount_details_line_item: () => ({
		type: 'object',
		description: '',
		required: [
			'discount_amount',
			'id',
			'object',
			'payment_method_options',
			'product_code',
			'product_name',
			'quantity',
			'tax',
			'unit_cost',
			'unit_of_measure',
		],
		properties: {
			discount_amount: {
				type: 'integer',
				nullable: true,
				description:
					'The discount applied on this line item represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). An integer greater than 0. This field is mutually exclusive with the `amount_details[discount_amount]` field.',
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
				enum: ['payment_intent_amount_details_line_item'],
			},
			payment_method_options: {
				nullable: true,
				description: 'Payment method-specific information for line items.',
				anyOf: [
					{
						$ref: 'payment_flows_amount_details_resource_line_items_list_resource_line_item_resource_payment_method_options',
					},
				],
			},
			product_code: {
				type: 'string',
				nullable: true,
				description:
					'The product code of the line item, such as an SKU. Required for L3 rates. At most 12 characters long.',
				maxLength: 5000,
			},
			product_name: {
				type: 'string',
				description:
					'The product name of the line item. Required for L3 rates. At most 1024 characters long. For Cards, this field is truncated to 26 alphanumeric characters before being sent to the card networks. For PayPal, this field is truncated to 127 characters.',
				maxLength: 5000,
			},
			quantity: {
				type: 'integer',
				description:
					'The quantity of items. Required for L3 rates. An integer greater than 0.',
			},
			tax: {
				nullable: true,
				description: 'Contains information about the tax on the item.',
				anyOf: [
					{
						$ref: 'payment_flows_amount_details_resource_line_items_list_resource_line_item_resource_tax',
					},
				],
			},
			unit_cost: {
				type: 'integer',
				description:
					'The unit cost of the line item represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Required for L3 rates. An integer greater than or equal to 0.',
			},
			unit_of_measure: {
				type: 'string',
				nullable: true,
				description:
					'A unit of measure for the line item, such as gallons, feet, meters, etc. Required for L3 rates. At most 12 alphanumeric characters long.',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_card_processing: () => ({
		type: 'object',
		description: '',
		properties: {
			customer_notification: {
				$ref: 'payment_intent_processing_customer_notification',
			},
		},
	}),
};
