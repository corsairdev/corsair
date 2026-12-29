// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData12: Record<string, () => unknown> = {
	treasury_outbound_transfers_resource_status_transitions: () => ({
		type: 'object',
		description: '',
		required: ['canceled_at', 'failed_at', 'posted_at', 'returned_at'],
		properties: {
			canceled_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Timestamp describing when an OutboundTransfer changed status to `canceled`',
			},
			failed_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Timestamp describing when an OutboundTransfer changed status to `failed`',
			},
			posted_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Timestamp describing when an OutboundTransfer changed status to `posted`',
			},
			returned_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Timestamp describing when an OutboundTransfer changed status to `returned`',
			},
		},
	}),
	treasury_outbound_transfers_resource_us_domestic_wire_tracking_details:
		() => ({
			type: 'object',
			description: '',
			required: ['chips', 'imad', 'omad'],
			properties: {
				chips: {
					type: 'string',
					nullable: true,
					description:
						'CHIPS System Sequence Number (SSN) of the OutboundTransfer for transfers sent over the `us_domestic_wire` network.',
					maxLength: 5000,
				},
				imad: {
					type: 'string',
					nullable: true,
					description:
						'IMAD of the OutboundTransfer for transfers sent over the `us_domestic_wire` network.',
					maxLength: 5000,
				},
				omad: {
					type: 'string',
					nullable: true,
					description:
						'OMAD of the OutboundTransfer for transfers sent over the `us_domestic_wire` network.',
					maxLength: 5000,
				},
			},
		}),
	treasury_received_credits_resource_linked_flows: () => ({
		type: 'object',
		description: '',
		required: [
			'credit_reversal',
			'issuing_authorization',
			'issuing_transaction',
			'source_flow',
			'source_flow_type',
		],
		properties: {
			credit_reversal: {
				type: 'string',
				nullable: true,
				description:
					'The CreditReversal created as a result of this ReceivedCredit being reversed.',
				maxLength: 5000,
			},
			issuing_authorization: {
				type: 'string',
				nullable: true,
				description:
					'Set if the ReceivedCredit was created due to an [Issuing Authorization](https://docs.stripe.com/api#issuing_authorizations) object.',
				maxLength: 5000,
			},
			issuing_transaction: {
				type: 'string',
				nullable: true,
				description:
					'Set if the ReceivedCredit is also viewable as an [Issuing transaction](https://docs.stripe.com/api#issuing_transactions) object.',
				maxLength: 5000,
			},
			source_flow: {
				type: 'string',
				nullable: true,
				description:
					'ID of the source flow. Set if `network` is `stripe` and the source flow is visible to the user. Examples of source flows include OutboundPayments, payouts, or CreditReversals.',
				maxLength: 5000,
			},
			source_flow_details: {
				nullable: true,
				description: 'The expandable object of the source flow.',
				anyOf: [
					{ $ref: 'treasury_received_credits_resource_source_flows_details' },
				],
			},
			source_flow_type: {
				type: 'string',
				nullable: true,
				description:
					'The type of flow that originated the ReceivedCredit (for example, `outbound_payment`).',
				maxLength: 5000,
			},
		},
	}),
	treasury_received_credits_resource_reversal_details: () => ({
		type: 'object',
		description: '',
		required: ['deadline', 'restricted_reason'],
		properties: {
			deadline: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'Time before which a ReceivedCredit can be reversed.',
			},
			restricted_reason: {
				type: 'string',
				nullable: true,
				description: 'Set if a ReceivedCredit cannot be reversed.',
				enum: [
					'already_reversed',
					'deadline_passed',
					'network_restricted',
					'other',
					'source_flow_restricted',
				],
			},
		},
	}),
	treasury_received_credits_resource_source_flows_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			credit_reversal: { $ref: 'treasury.credit_reversal' },
			outbound_payment: { $ref: 'treasury.outbound_payment' },
			outbound_transfer: { $ref: 'treasury.outbound_transfer' },
			payout: { $ref: 'payout' },
			type: {
				type: 'string',
				description:
					'The type of the source flow that originated the ReceivedCredit.',
				enum: [
					'credit_reversal',
					'other',
					'outbound_payment',
					'outbound_transfer',
					'payout',
				],
			},
		},
	}),
	treasury_received_credits_resource_status_transitions: () => ({
		type: 'object',
		description: '',
		required: ['posted_at'],
		properties: {
			posted_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Timestamp describing when the CreditReversal changed status to `posted`',
			},
		},
	}),
	treasury_received_debits_resource_debit_reversal_linked_flows: () => ({
		type: 'object',
		description: '',
		required: ['issuing_dispute'],
		properties: {
			issuing_dispute: {
				type: 'string',
				nullable: true,
				description:
					'Set if there is an Issuing dispute associated with the DebitReversal.',
				maxLength: 5000,
			},
		},
	}),
	treasury_received_debits_resource_linked_flows: () => ({
		type: 'object',
		description: '',
		required: [
			'debit_reversal',
			'inbound_transfer',
			'issuing_authorization',
			'issuing_transaction',
			'payout',
			'topup',
		],
		properties: {
			debit_reversal: {
				type: 'string',
				nullable: true,
				description:
					'The DebitReversal created as a result of this ReceivedDebit being reversed.',
				maxLength: 5000,
			},
			inbound_transfer: {
				type: 'string',
				nullable: true,
				description:
					"Set if the ReceivedDebit is associated with an InboundTransfer's return of funds.",
				maxLength: 5000,
			},
			issuing_authorization: {
				type: 'string',
				nullable: true,
				description:
					'Set if the ReceivedDebit was created due to an [Issuing Authorization](https://docs.stripe.com/api#issuing_authorizations) object.',
				maxLength: 5000,
			},
			issuing_transaction: {
				type: 'string',
				nullable: true,
				description:
					'Set if the ReceivedDebit is also viewable as an [Issuing Dispute](https://docs.stripe.com/api#issuing_disputes) object.',
				maxLength: 5000,
			},
			payout: {
				type: 'string',
				nullable: true,
				description:
					'Set if the ReceivedDebit was created due to a [Payout](https://docs.stripe.com/api#payouts) object.',
				maxLength: 5000,
			},
			topup: {
				type: 'string',
				nullable: true,
				description:
					'Set if the ReceivedDebit was created due to a [Topup](https://docs.stripe.com/api#topups) object.',
				maxLength: 5000,
			},
		},
	}),
	treasury_received_debits_resource_reversal_details: () => ({
		type: 'object',
		description: '',
		required: ['deadline', 'restricted_reason'],
		properties: {
			deadline: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'Time before which a ReceivedDebit can be reversed.',
			},
			restricted_reason: {
				type: 'string',
				nullable: true,
				description: "Set if a ReceivedDebit can't be reversed.",
				enum: [
					'already_reversed',
					'deadline_passed',
					'network_restricted',
					'other',
					'source_flow_restricted',
				],
			},
		},
	}),
	treasury_received_debits_resource_status_transitions: () => ({
		type: 'object',
		description: '',
		required: ['completed_at'],
		properties: {
			completed_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'Timestamp describing when the DebitReversal changed status to `completed`.',
			},
		},
	}),
	treasury_shared_resource_billing_details: () => ({
		type: 'object',
		description: '',
		required: ['address', 'email', 'name'],
		properties: {
			address: { $ref: 'address' },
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
		},
	}),
	treasury_shared_resource_failure_details_ach: () => ({
		type: 'object',
		description: '',
		required: ['return_code', 'return_reason'],
		properties: {
			return_code: {
				type: 'string',
				nullable: true,
				description: 'NACHA ACH return code.',
				maxLength: 5000,
			},
			return_reason: {
				type: 'string',
				nullable: true,
				description: 'NACHA ACH return reason.',
				maxLength: 5000,
			},
		},
	}),
	treasury_shared_resource_failure_details_network_details: () => ({
		type: 'object',
		description: '',
		required: ['ach'],
		properties: {
			ach: {
				nullable: true,
				description: 'ACH return details.',
				anyOf: [{ $ref: 'treasury_shared_resource_failure_details_ach' }],
			},
		},
	}),
	treasury_shared_resource_initiating_payment_method_details_initiating_payment_method_details:
		() => ({
			type: 'object',
			description: '',
			required: ['billing_details', 'type'],
			properties: {
				balance: {
					type: 'string',
					description: 'Set when `type` is `balance`.',
					enum: ['payments'],
				},
				billing_details: { $ref: 'treasury_shared_resource_billing_details' },
				financial_account: {
					$ref: 'received_payment_method_details_financial_account',
				},
				issuing_card: {
					type: 'string',
					description:
						'Set when `type` is `issuing_card`. This is an [Issuing Card](https://docs.stripe.com/api#issuing_cards) ID.',
					maxLength: 5000,
				},
				type: {
					type: 'string',
					description:
						"Polymorphic type matching the originating money movement's source. This can be an external account, a Stripe balance, or a FinancialAccount.",
					enum: [
						'balance',
						'financial_account',
						'issuing_card',
						'stripe',
						'us_bank_account',
					],
				},
				us_bank_account: {
					$ref: 'treasury_shared_resource_initiating_payment_method_details_us_bank_account',
				},
			},
		}),
	treasury_shared_resource_initiating_payment_method_details_us_bank_account:
		() => ({
			type: 'object',
			description: '',
			required: ['bank_name', 'last4', 'routing_number'],
			properties: {
				bank_name: {
					type: 'string',
					nullable: true,
					description: 'Bank name.',
					maxLength: 5000,
				},
				last4: {
					type: 'string',
					nullable: true,
					description: 'The last four digits of the bank account number.',
					maxLength: 5000,
				},
				routing_number: {
					type: 'string',
					nullable: true,
					description: 'The routing number for the bank account.',
					maxLength: 5000,
				},
			},
		}),
	treasury_transactions_resource_abstract_transaction_resource_status_transitions:
		() => ({
			type: 'object',
			description: '',
			required: ['posted_at', 'void_at'],
			properties: {
				posted_at: {
					type: 'integer',
					format: 'unix-time',
					nullable: true,
					description:
						'Timestamp describing when the Transaction changed status to `posted`.',
				},
				void_at: {
					type: 'integer',
					format: 'unix-time',
					nullable: true,
					description:
						'Timestamp describing when the Transaction changed status to `void`.',
				},
			},
		}),
	treasury_transactions_resource_balance_impact: () => ({
		type: 'object',
		description: "Change to a FinancialAccount's balance",
		required: ['cash', 'inbound_pending', 'outbound_pending'],
		properties: {
			cash: {
				type: 'integer',
				description: 'The change made to funds the user can spend right now.',
			},
			inbound_pending: {
				type: 'integer',
				description:
					'The change made to funds that are not spendable yet, but will become available at a later time.',
			},
			outbound_pending: {
				type: 'integer',
				description:
					'The change made to funds in the account, but not spendable because they are being held for pending outbound flows.',
			},
		},
	}),
	treasury_transactions_resource_flow_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			credit_reversal: { $ref: 'treasury.credit_reversal' },
			debit_reversal: { $ref: 'treasury.debit_reversal' },
			inbound_transfer: { $ref: 'treasury.inbound_transfer' },
			issuing_authorization: { $ref: 'issuing.authorization' },
			outbound_payment: { $ref: 'treasury.outbound_payment' },
			outbound_transfer: { $ref: 'treasury.outbound_transfer' },
			received_credit: { $ref: 'treasury.received_credit' },
			received_debit: { $ref: 'treasury.received_debit' },
			type: {
				type: 'string',
				description:
					'Type of the flow that created the Transaction. Set to the same value as `flow_type`.',
				enum: [
					'credit_reversal',
					'debit_reversal',
					'inbound_transfer',
					'issuing_authorization',
					'other',
					'outbound_payment',
					'outbound_transfer',
					'received_credit',
					'received_debit',
				],
			},
		},
	}),
	us_bank_account_networks: () => ({
		type: 'object',
		description: '',
		required: ['preferred', 'supported'],
		properties: {
			preferred: {
				type: 'string',
				nullable: true,
				description: 'The preferred network.',
				maxLength: 5000,
			},
			supported: {
				type: 'array',
				description: 'All supported networks.',
				items: { type: 'string', enum: ['ach', 'us_domestic_wire'] },
			},
		},
	}),
	verification_session_redaction: () => ({
		type: 'object',
		description: '',
		required: ['status'],
		properties: {
			status: {
				type: 'string',
				description:
					'Indicates whether this object and its related objects have been redacted or not.',
				enum: ['processing', 'redacted', 'validated'],
			},
		},
	}),
	webhook_endpoint: () => ({
		type: 'object',
		description:
			'You can configure [webhook endpoints](https://docs.stripe.com/webhooks/) via the API to be notified about events that happen in your Stripe account or connected accounts. Most users configure webhooks from [the dashboard](https://dashboard.stripe.com/webhooks), which provides a user interface for registering and testing your webhook endpoints. Related guide: [Setting up webhooks](https://docs.stripe.com/webhooks/configure)',
		required: [
			'api_version',
			'application',
			'created',
			'description',
			'enabled_events',
			'id',
			'livemode',
			'metadata',
			'object',
			'status',
			'url',
		],
		properties: {
			api_version: {
				type: 'string',
				nullable: true,
				description:
					"The API version that events are rendered as for this webhook endpoint. You can't change this value after you create the endpoint.",
			},
			application: {
				type: 'string',
				nullable: true,
				description: 'The ID of the associated Connect application.',
				maxLength: 5000,
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'An optional description of what the webhook is used for.',
				maxLength: 5000,
			},
			enabled_events: {
				type: 'array',
				description:
					"The list of events to enable for this endpoint. `['*']` indicates that all events are enabled, except those that require explicit selection.",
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
				enum: ['webhook_endpoint'],
			},
			secret: {
				type: 'string',
				description:
					"The endpoint's secret, used to generate [webhook signatures](https://docs.stripe.com/webhooks/signatures). Only returned at creation.",
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'The status of the webhook. It can be `enabled` or `disabled`.',
				maxLength: 5000,
			},
			url: {
				type: 'string',
				description: 'The URL of the webhook endpoint.',
				maxLength: 5000,
			},
		},
	}),
};
