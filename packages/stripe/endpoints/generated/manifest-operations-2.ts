// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData2: Record<string, () => unknown> = {
	'billing.creditBalanceSummary.get': () => ({
		id: 'billing.creditBalanceSummary.get',
		method: 'GET',
		path: '/v1/billing/credit_balance_summary',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'query', 'customer'],
			['customer_account', 'query', 'customer_account'],
			['expand', 'query', 'expand'],
			['filter', 'query', 'filter'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
					type: 'string',
					maxLength: 5000,
					description:
						"The customer whose credit balance summary you're retrieving.",
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						"The account representing the customer whose credit balance summary you're retrieving.",
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				filter: {
					type: 'object',
					required: ['type'],
					properties: {
						applicability_scope: {
							type: 'object',
							description:
								'The billing credit applicability scope for which to fetch credit balance summary.',
							properties: {
								price_type: {
									type: 'string',
									description:
										'The price type that credit grants can apply to. We currently only support the `metered` price type. Cannot be used in combination with `prices`.',
									enum: ['metered'],
								},
								prices: {
									type: 'array',
									description:
										'A list of prices that the credit grant can apply to. We currently only support the `metered` prices. Cannot be used in combination with `price_type`. Limit 20 prices.',
									items: {
										type: 'object',
										required: ['id'],
										properties: {
											id: {
												type: 'string',
												description:
													'The price ID this credit grant should apply to.',
												maxLength: 5000,
											},
										},
									},
								},
							},
						},
						credit_grant: {
							type: 'string',
							description:
								'The credit grant for which to fetch credit balance summary.',
							maxLength: 5000,
						},
						type: {
							type: 'string',
							description: 'Specify the type of this filter.',
							enum: ['applicability_scope', 'credit_grant'],
						},
					},
					description: 'The filter criteria for the credit balance summary.',
				},
			},
			required: ['filter'],
		},
		output: { $ref: 'billing.credit_balance_summary' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.creditBalanceTransactions.get': () => ({
		id: 'billing.creditBalanceTransactions.get',
		method: 'GET',
		path: '/v1/billing/credit_balance_transactions/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.credit_balance_transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.creditBalanceTransactions.list': () => ({
		id: 'billing.creditBalanceTransactions.list',
		method: 'GET',
		path: '/v1/billing/credit_balance_transactions',
		request: 'none',
		response: 'json',
		fields: [
			['credit_grant', 'query', 'credit_grant'],
			['customer', 'query', 'customer'],
			['customer_account', 'query', 'customer_account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				credit_grant: {
					type: 'string',
					maxLength: 5000,
					description:
						'The credit grant for which to fetch credit balance transactions.',
				},
				customer: {
					type: 'string',
					maxLength: 5000,
					description:
						"The customer whose credit balance transactions you're retrieving.",
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						"The account representing the customer whose credit balance transactions you're retrieving.",
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					items: { $ref: 'billing.credit_balance_transaction' },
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
					pattern: '^/v1/billing/credit_grants',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.creditGrants.create': () => ({
		id: 'billing.creditGrants.create',
		method: 'POST',
		path: '/v1/billing/credit_grants',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['applicability_config', 'body', 'applicability_config'],
			['category', 'body', 'category'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['effective_at', 'body', 'effective_at'],
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
			['priority', 'body', 'priority'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'object',
					description: 'Amount of this credit grant.',
					required: ['type'],
					properties: {
						monetary: {
							type: 'object',
							description: 'The monetary amount.',
							required: ['currency', 'value'],
							properties: {
								currency: {
									type: 'string',
									format: 'currency',
									description:
										'Three-letter [ISO code for the currency](https://stripe.com/docs/currencies) of the `value` parameter.',
								},
								value: {
									type: 'integer',
									description:
										'A positive integer representing the amount of the credit grant.',
								},
							},
						},
						type: {
							type: 'string',
							description:
								'The type of this amount. We currently only support `monetary` billing credits.',
							enum: ['monetary'],
						},
					},
				},
				applicability_config: {
					type: 'object',
					description:
						'Configuration specifying what this credit grant applies to. We currently only support `metered` prices that have a [Billing Meter](https://docs.stripe.com/api/billing/meter) attached to them.',
					required: ['scope'],
					properties: {
						scope: {
							type: 'object',
							description: 'Specify the scope of this applicability config.',
							properties: {
								price_type: {
									type: 'string',
									description:
										'The price type that credit grants can apply to. We currently only support the `metered` price type. Cannot be used in combination with `prices`.',
									enum: ['metered'],
								},
								prices: {
									type: 'array',
									description:
										'A list of prices that the credit grant can apply to. We currently only support the `metered` prices. Cannot be used in combination with `price_type`. Limit 20 prices.',
									items: {
										type: 'object',
										required: ['id'],
										properties: {
											id: {
												type: 'string',
												description:
													'The price ID this credit grant should apply to.',
												maxLength: 5000,
											},
										},
									},
								},
							},
						},
					},
				},
				category: {
					type: 'string',
					description:
						'The category of this credit grant. It defaults to `paid` if not specified.',
					enum: ['paid', 'promotional'],
				},
				customer: {
					type: 'string',
					description: 'ID of the customer receiving the billing credits.',
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description:
						'ID of the account representing the customer receiving the billing credits.',
					maxLength: 5000,
				},
				effective_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						"The time when the billing credits become effective-when they're eligible for use. It defaults to the current timestamp if not specified.",
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				expires_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						"The time when the billing credits expire. If not specified, the billing credits don't expire.",
				},
				metadata: {
					type: 'object',
					description:
						'Set of key-value pairs that you can attach to an object. You can use this to store additional information about the object (for example, cost basis) in a structured format.',
					additionalProperties: { type: 'string' },
				},
				name: {
					type: 'string',
					description: 'A descriptive name shown in the Dashboard.',
					maxLength: 100,
				},
				priority: {
					type: 'integer',
					description:
						'The desired priority for applying this credit grant. If not specified, it will be set to the default value of 50. The highest priority is 0 and the lowest is 100.',
				},
			},
			required: ['amount', 'applicability_config'],
		},
		output: { $ref: 'billing.credit_grant' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.creditGrants.expire': () => ({
		id: 'billing.creditGrants.expire',
		method: 'POST',
		path: '/v1/billing/credit_grants/{id}/expire',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.credit_grant' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.creditGrants.get': () => ({
		id: 'billing.creditGrants.get',
		method: 'GET',
		path: '/v1/billing/credit_grants/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.credit_grant' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.creditGrants.list': () => ({
		id: 'billing.creditGrants.list',
		method: 'GET',
		path: '/v1/billing/credit_grants',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'query', 'customer'],
			['customer_account', 'query', 'customer_account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
					type: 'string',
					maxLength: 5000,
					description: 'Only return credit grants for this customer.',
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return credit grants for this account representing the customer.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'billing.credit_grant' } },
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
					pattern: '^/v1/billing/credit_grants',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.creditGrants.update': () => ({
		id: 'billing.creditGrants.update',
		method: 'POST',
		path: '/v1/billing/credit_grants/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				expires_at: {
					description:
						'The time when the billing credits created by this credit grant expire. If set to empty, the billing credits never expire.',
					anyOf: [
						{ type: 'integer', format: 'unix-time' },
						{ type: 'string', enum: [''] },
					],
				},
				metadata: {
					type: 'object',
					description:
						'Set of key-value pairs you can attach to an object. You can use this to store additional information about the object (for example, cost basis) in a structured format.',
					additionalProperties: { type: 'string' },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.credit_grant' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.creditGrants.voidGrant': () => ({
		id: 'billing.creditGrants.voidGrant',
		method: 'POST',
		path: '/v1/billing/credit_grants/{id}/void',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.credit_grant' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.feedbackOptions.create': () => ({
		id: 'billing.feedbackOptions.create',
		method: 'POST',
		path: '/v1/billing/feedback_options',
		request: 'form',
		response: 'json',
		fields: [
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				description: {
					type: 'string',
					description:
						'The text of the feedback option, which customers see when canceling. Maximum 100 characters.',
					maxLength: 100,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['description'],
		},
		output: { $ref: 'billing.feedback_option' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.feedbackOptions.deactivate': () => ({
		id: 'billing.feedbackOptions.deactivate',
		method: 'POST',
		path: '/v1/billing/feedback_options/{id}/deactivate',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the feedback option to deactivate.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.feedback_option' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.feedbackOptions.get': () => ({
		id: 'billing.feedbackOptions.get',
		method: 'GET',
		path: '/v1/billing/feedback_options/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the feedback option to retrieve.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.feedback_option' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.feedbackOptions.list': () => ({
		id: 'billing.feedbackOptions.list',
		method: 'GET',
		path: '/v1/billing/feedback_options',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['active', 'inactive'],
					description:
						'Filter results to only include feedback options with the given status.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: 'Resource for the List Endpoint of Feedback Option.',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'billing.feedback_option' } },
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
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.feedbackOptions.update': () => ({
		id: 'billing.feedbackOptions.update',
		method: 'POST',
		path: '/v1/billing/feedback_options/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the feedback option to update.',
				},
				description: {
					type: 'string',
					description:
						'The text of the feedback option, which customers see when canceling. Maximum 100 characters.',
					maxLength: 100,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.feedback_option' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.meterEventAdjustments.create': () => ({
		id: 'billing.meterEventAdjustments.create',
		method: 'POST',
		path: '/v1/billing/meter_event_adjustments',
		request: 'form',
		response: 'json',
		fields: [
			['cancel', 'body', 'cancel'],
			['event_name', 'body', 'event_name'],
			['expand', 'body', 'expand'],
			['type', 'body', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				cancel: {
					type: 'object',
					description: 'Specifies which event to cancel.',
					properties: {
						identifier: {
							type: 'string',
							description:
								'Unique identifier for the event. You can only cancel events within 24 hours of Stripe receiving them.',
							maxLength: 100,
						},
					},
				},
				event_name: {
					type: 'string',
					description:
						'The name of the meter event. Corresponds with the `event_name` field on a meter.',
					maxLength: 100,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				type: {
					type: 'string',
					description:
						'Specifies whether to cancel a single event or a range of events for a time period. Time period cancellation is not supported yet.',
					enum: ['cancel'],
				},
			},
			required: ['event_name', 'type'],
		},
		output: { $ref: 'billing.meter_event_adjustment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.meterEvents.create': () => ({
		id: 'billing.meterEvents.create',
		method: 'POST',
		path: '/v1/billing/meter_events',
		request: 'form',
		response: 'json',
		fields: [
			['event_name', 'body', 'event_name'],
			['expand', 'body', 'expand'],
			['identifier', 'body', 'identifier'],
			['payload', 'body', 'payload'],
			['timestamp', 'body', 'timestamp'],
		],
		input: {
			type: 'object',
			properties: {
				event_name: {
					type: 'string',
					description:
						'The name of the meter event. Corresponds with the `event_name` field on a meter.',
					maxLength: 100,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				identifier: {
					type: 'string',
					description:
						'A unique identifier for the event. If not provided, one is generated. We recommend using UUID-like identifiers. Stripe enforces uniqueness within a rolling period of at least 24 hours. The enforcement of uniqueness primarily addresses issues arising from accidental retries or other problems occurring within extremely brief time intervals. This approach helps prevent duplicate entries and ensures data integrity in high-frequency operations.',
					maxLength: 100,
				},
				payload: {
					type: 'object',
					description:
						"The payload of the event. This must contain the fields corresponding to a meter's `customer_mapping.event_payload_key` (default is `stripe_customer_id`) and `value_settings.event_payload_key` (default is `value`). Read more about the [payload](https://docs.stripe.com/billing/subscriptions/usage-based/meters/configure#meter-configuration-attributes).",
					additionalProperties: { type: 'string' },
				},
				timestamp: {
					type: 'integer',
					format: 'unix-time',
					description:
						'The time of the event. Measured in seconds since the Unix epoch. Must be within the past 35 calendar days or up to 5 minutes in the future. Defaults to current timestamp if not specified.',
				},
			},
			required: ['event_name', 'payload'],
		},
		output: { $ref: 'billing.meter_event' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.meters.create': () => ({
		id: 'billing.meters.create',
		method: 'POST',
		path: '/v1/billing/meters',
		request: 'form',
		response: 'json',
		fields: [
			['customer_mapping', 'body', 'customer_mapping'],
			['default_aggregation', 'body', 'default_aggregation'],
			['display_name', 'body', 'display_name'],
			['event_name', 'body', 'event_name'],
			['event_time_window', 'body', 'event_time_window'],
			['expand', 'body', 'expand'],
			['value_settings', 'body', 'value_settings'],
		],
		input: {
			type: 'object',
			properties: {
				customer_mapping: {
					type: 'object',
					description:
						'Fields that specify how to map a meter event to a customer.',
					required: ['event_payload_key', 'type'],
					properties: {
						event_payload_key: {
							type: 'string',
							description:
								'The key in the meter event payload to use for mapping the event to a customer.',
							maxLength: 100,
						},
						type: {
							type: 'string',
							description:
								'The method for mapping a meter event to a customer. Must be `by_id`.',
							enum: ['by_id'],
						},
					},
				},
				default_aggregation: {
					type: 'object',
					description:
						"The default settings to aggregate a meter's events with.",
					required: ['formula'],
					properties: {
						formula: {
							type: 'string',
							description: 'Specifies how events are aggregated.',
							enum: ['count', 'last', 'sum'],
						},
					},
				},
				display_name: {
					type: 'string',
					description: 'The meter’s name. Not visible to the customer.',
					maxLength: 250,
				},
				event_name: {
					type: 'string',
					description:
						'The name of the meter event to record usage for. Corresponds with the `event_name` field on meter events.',
					maxLength: 100,
				},
				event_time_window: {
					type: 'string',
					description:
						'The time window which meter events have been pre-aggregated for, if any.',
					enum: ['day', 'hour'],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				value_settings: {
					type: 'object',
					description:
						"Fields that specify how to calculate a meter event's value.",
					required: ['event_payload_key'],
					properties: {
						event_payload_key: {
							type: 'string',
							description:
								'The key in the usage event payload to use as the value for this meter. For example, if the event payload contains usage on a `bytes_used` field, then set the event_payload_key to "bytes_used".',
							maxLength: 100,
						},
					},
				},
			},
			required: ['default_aggregation', 'display_name', 'event_name'],
		},
		output: { $ref: 'billing.meter' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.meters.deactivate': () => ({
		id: 'billing.meters.deactivate',
		method: 'POST',
		path: '/v1/billing/meters/{id}/deactivate',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.meter' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.meters.get': () => ({
		id: 'billing.meters.get',
		method: 'GET',
		path: '/v1/billing/meters/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.meter' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.meters.list': () => ({
		id: 'billing.meters.list',
		method: 'GET',
		path: '/v1/billing/meters',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['active', 'inactive'],
					description:
						'Filter results to only include meters with the given status.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'billing.meter' } },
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
					pattern: '^/v1/billing/meters',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.meters.listEventSummaries': () => ({
		id: 'billing.meters.listEventSummaries',
		method: 'GET',
		path: '/v1/billing/meters/{id}/event_summaries',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'query', 'customer'],
			['end_time', 'query', 'end_time'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
			['limit', 'query', 'limit'],
			['start_time', 'query', 'start_time'],
			['starting_after', 'query', 'starting_after'],
			['value_grouping_window', 'query', 'value_grouping_window'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
					type: 'string',
					maxLength: 5000,
					description: 'The customer for which to fetch event summaries.',
				},
				end_time: {
					type: 'integer',
					format: 'unix-time',
					description:
						'The timestamp from when to stop aggregating meter events (exclusive). Must be aligned with minute boundaries.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				start_time: {
					type: 'integer',
					format: 'unix-time',
					description:
						'The timestamp from when to start aggregating meter events (inclusive). Must be aligned with minute boundaries.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				value_grouping_window: {
					type: 'string',
					enum: ['day', 'hour'],
					description:
						'Specifies what granularity to use when generating event summaries. If not specified, a single event summary would be returned for the specified time range. For hourly granularity, start and end times must align with hour boundaries (e.g., 00:00, 01:00, ..., 23:00). For daily granularity, start and end times must align with UTC day boundaries (00:00 UTC).',
				},
			},
			required: ['customer', 'end_time', 'id', 'start_time'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'billing.meter_event_summary' } },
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
					pattern: '^/v1/billing/meters/[^/]+/event_summaries',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.meters.reactivate': () => ({
		id: 'billing.meters.reactivate',
		method: 'POST',
		path: '/v1/billing/meters/{id}/reactivate',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.meter' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.meters.update': () => ({
		id: 'billing.meters.update',
		method: 'POST',
		path: '/v1/billing/meters/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['display_name', 'body', 'display_name'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				display_name: {
					type: 'string',
					description: 'The meter’s name. Not visible to the customer.',
					maxLength: 250,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'billing.meter' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billingPortal.configurations.create': () => ({
		id: 'billingPortal.configurations.create',
		method: 'POST',
		path: '/v1/billing_portal/configurations',
		request: 'form',
		response: 'json',
		fields: [
			['business_profile', 'body', 'business_profile'],
			['default_return_url', 'body', 'default_return_url'],
			['expand', 'body', 'expand'],
			['features', 'body', 'features'],
			['login_page', 'body', 'login_page'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				business_profile: {
					type: 'object',
					description:
						'The business information shown to customers in the portal.',
					properties: {
						headline: {
							description: 'The messaging shown to customers in the portal.',
							anyOf: [
								{ type: 'string', maxLength: 60 },
								{ type: 'string', enum: [''] },
							],
						},
						privacy_policy_url: {
							type: 'string',
							description:
								'A link to the business’s publicly available privacy policy.',
						},
						terms_of_service_url: {
							type: 'string',
							description:
								'A link to the business’s publicly available terms of service.',
						},
					},
				},
				default_return_url: {
					description:
						"The default URL to redirect customers to when they click on the portal's link to return to your website. This can be [overridden](https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url) when creating the session.",
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				features: {
					type: 'object',
					description:
						'Information about the features available in the portal.',
					properties: {
						customer_update: {
							type: 'object',
							description:
								'Information about updating the customer details in the portal.',
							required: ['enabled'],
							properties: {
								allowed_updates: {
									description:
										'The types of customer updates that are supported. When empty, customers are not updateable.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'string',
												enum: [
													'address',
													'email',
													'name',
													'phone',
													'shipping',
													'tax_id',
												],
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								enabled: {
									type: 'boolean',
									description: 'Whether the feature is enabled.',
								},
							},
						},
						invoice_history: {
							type: 'object',
							description:
								'Information about showing the billing history in the portal.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the feature is enabled.',
								},
							},
						},
						payment_method_update: {
							type: 'object',
							description:
								'Information about updating payment methods in the portal.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the feature is enabled.',
								},
								payment_method_configuration: {
									description:
										'The [Payment Method Configuration](https://docs.stripe.com/api/payment_method_configurations) to use for this portal session. When specified, customers will be able to update their payment method to one of the options specified by the payment method configuration. If not set or set to an empty string, the default payment method configuration is used.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						subscription_cancel: {
							type: 'object',
							description:
								'Information about canceling subscriptions in the portal.',
							required: ['enabled'],
							properties: {
								cancellation_reason: {
									type: 'object',
									description:
										'Whether the cancellation reasons will be collected in the portal and which options are exposed to the customer',
									required: ['enabled', 'options'],
									properties: {
										enabled: {
											type: 'boolean',
											description: 'Whether the feature is enabled.',
										},
										feedback_options: {
											description:
												'The IDs of custom feedback options to use for this cancellation reason.',
											anyOf: [
												{
													type: 'array',
													items: { type: 'string', maxLength: 5000 },
												},
												{ type: 'string', enum: [''] },
											],
										},
										options: {
											description:
												'Which cancellation reasons will be given as options to the customer.',
											anyOf: [
												{
													type: 'array',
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
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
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
										'Whether to create prorations when canceling subscriptions. Possible values are `none` and `create_prorations`, which is only compatible with `mode=immediately`. Passing `always_invoice` will result in an error. No prorations are generated when canceling a subscription at the end of its natural billing period.',
									enum: ['always_invoice', 'create_prorations', 'none'],
								},
							},
						},
						subscription_pause: {
							type: 'object',
							description:
								'Information about pausing subscriptions in the portal.',
							properties: {
								duration: {
									type: 'object',
									description:
										'Controls how long a subscription can be paused. Defaults to `interval_options` with a single one-month option.',
									required: ['type'],
									properties: {
										interval_options: {
											description:
												'The preset pause durations customers can choose from. Required when `type` is `interval_options`.',
											anyOf: [
												{
													type: 'array',
													items: {
														type: 'object',
														required: ['interval'],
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
																	'The number of intervals in the pause duration. Defaults to 1. The maximum duration is three years.',
															},
														},
													},
												},
												{ type: 'string', enum: [''] },
											],
										},
										type: {
											type: 'string',
											description:
												'Whether subscriptions can be paused indefinitely or for a preset duration.',
											enum: ['indefinite', 'interval_options'],
										},
									},
								},
								enabled: {
									type: 'boolean',
									description:
										'Whether the feature is enabled. Customers can only pause subscriptions in the [redesigned customer portal](https://docs.stripe.com/customer-management).',
								},
							},
						},
						subscription_update: {
							type: 'object',
							description:
								'Information about updating subscriptions in the portal.',
							required: ['enabled'],
							properties: {
								billing_cycle_anchor: {
									type: 'string',
									description:
										"Determines the value to use for the billing cycle anchor on subscription updates. Valid values are `now` or `unchanged`, and the default value is `unchanged`. Setting the value to `now` resets the subscription's billing cycle anchor to the current time (in UTC). For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).",
									enum: ['now', 'unchanged'],
								},
								default_allowed_updates: {
									description:
										'The types of subscription updates that are supported. When empty, subscriptions are not updateable.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'string',
												enum: ['price', 'promotion_code', 'quantity'],
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								enabled: {
									type: 'boolean',
									description: 'Whether the feature is enabled.',
								},
								products: {
									description:
										'The list of up to 10 products that support subscription updates.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['prices', 'product'],
												properties: {
													adjustable_quantity: {
														type: 'object',
														description:
															'Control whether the quantity of the product can be adjusted.',
														required: ['enabled'],
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Set to true if the quantity can be adjusted to any non-negative integer.',
															},
															maximum: {
																type: 'integer',
																description:
																	'The maximum quantity that can be set for the product.',
															},
															minimum: {
																type: 'integer',
																description:
																	'The minimum quantity that can be set for the product.',
															},
														},
													},
													prices: {
														type: 'array',
														description:
															'The list of price IDs for the product that a subscription can be updated to.',
														items: { type: 'string', maxLength: 5000 },
													},
													product: {
														type: 'string',
														description: 'The product id.',
														maxLength: 5000,
													},
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								proration_behavior: {
									type: 'string',
									description:
										'Determines how to handle prorations resulting from subscription updates. Valid values are `none`, `create_prorations`, and `always_invoice`. Defaults to `none`.',
									enum: ['always_invoice', 'create_prorations', 'none'],
								},
								schedule_at_period_end: {
									type: 'object',
									description:
										'Setting to control when an update should be scheduled at the end of the period instead of applying immediately.',
									properties: {
										conditions: {
											type: 'array',
											description:
												'List of conditions. When any condition is true, the update will be scheduled at the end of the current period.',
											items: {
												type: 'object',
												required: ['type'],
												properties: {
													type: {
														type: 'string',
														description: 'The type of condition.',
														enum: [
															'decreasing_item_amount',
															'shortening_interval',
														],
													},
												},
											},
										},
									},
								},
								trial_update_behavior: {
									type: 'string',
									description:
										'The behavior when updating a subscription that is trialing.',
									enum: ['continue_trial', 'end_trial'],
								},
							},
						},
					},
				},
				login_page: {
					type: 'object',
					description:
						'The hosted login page for this configuration. Learn more about the portal login page in our [integration docs](https://stripe.com/docs/billing/subscriptions/integrating-customer-portal#share).',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								'Set to `true` to generate a shareable URL [`login_page.url`](https://docs.stripe.com/api/customer_portal/configuration#portal_configuration_object-login_page-url) that will take your customers to a hosted login page for the customer portal.',
						},
					},
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				name: {
					description: 'The name of the configuration.',
					anyOf: [
						{ type: 'string', maxLength: 256 },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['features'],
		},
		output: { $ref: 'billing_portal.configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billingPortal.configurations.get': () => ({
		id: 'billingPortal.configurations.get',
		method: 'GET',
		path: '/v1/billing_portal/configurations/{configuration}',
		request: 'none',
		response: 'json',
		fields: [
			['configuration', 'path', 'configuration'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				configuration: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
			},
			required: ['configuration'],
		},
		output: { $ref: 'billing_portal.configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billingPortal.configurations.list': () => ({
		id: 'billingPortal.configurations.list',
		method: 'GET',
		path: '/v1/billing_portal/configurations',
		request: 'none',
		response: 'json',
		fields: [
			['active', 'query', 'active'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['is_default', 'query', 'is_default'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description:
						'Only return configurations that are active or inactive (e.g., pass `true` to only list active configurations).',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				is_default: {
					type: 'boolean',
					description:
						'Only return the default or non-default configurations (e.g., pass `true` to only list the default configuration).',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					items: { $ref: 'billing_portal.configuration' },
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
					pattern: '^/v1/billing_portal/configurations',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'billingPortal.configurations.update': () => ({
		id: 'billingPortal.configurations.update',
		method: 'POST',
		path: '/v1/billing_portal/configurations/{configuration}',
		request: 'form',
		response: 'json',
		fields: [
			['configuration', 'path', 'configuration'],
			['active', 'body', 'active'],
			['business_profile', 'body', 'business_profile'],
			['default_return_url', 'body', 'default_return_url'],
			['expand', 'body', 'expand'],
			['features', 'body', 'features'],
			['login_page', 'body', 'login_page'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				configuration: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				active: {
					type: 'boolean',
					description:
						'Whether the configuration is active and can be used to create portal sessions.',
				},
				business_profile: {
					type: 'object',
					description:
						'The business information shown to customers in the portal.',
					properties: {
						headline: {
							description: 'The messaging shown to customers in the portal.',
							anyOf: [
								{ type: 'string', maxLength: 60 },
								{ type: 'string', enum: [''] },
							],
						},
						privacy_policy_url: {
							description:
								'A link to the business’s publicly available privacy policy.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
						terms_of_service_url: {
							description:
								'A link to the business’s publicly available terms of service.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				default_return_url: {
					description:
						"The default URL to redirect customers to when they click on the portal's link to return to your website. This can be [overridden](https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url) when creating the session.",
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				features: {
					type: 'object',
					description:
						'Information about the features available in the portal.',
					properties: {
						customer_update: {
							type: 'object',
							description:
								'Information about updating the customer details in the portal.',
							properties: {
								allowed_updates: {
									description:
										'The types of customer updates that are supported. When empty, customers are not updateable.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'string',
												enum: [
													'address',
													'email',
													'name',
													'phone',
													'shipping',
													'tax_id',
												],
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								enabled: {
									type: 'boolean',
									description: 'Whether the feature is enabled.',
								},
							},
						},
						invoice_history: {
							type: 'object',
							description:
								'Information about showing the billing history in the portal.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the feature is enabled.',
								},
							},
						},
						payment_method_update: {
							type: 'object',
							description:
								'Information about updating payment methods in the portal.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the feature is enabled.',
								},
								payment_method_configuration: {
									description:
										'The [Payment Method Configuration](https://docs.stripe.com/api/payment_method_configurations) to use for this portal session. When specified, customers will be able to update their payment method to one of the options specified by the payment method configuration. If not set or set to an empty string, the default payment method configuration is used.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						subscription_cancel: {
							type: 'object',
							description:
								'Information about canceling subscriptions in the portal.',
							properties: {
								cancellation_reason: {
									type: 'object',
									description:
										'Whether the cancellation reasons will be collected in the portal and which options are exposed to the customer',
									required: ['enabled'],
									properties: {
										enabled: {
											type: 'boolean',
											description: 'Whether the feature is enabled.',
										},
										feedback_options: {
											description:
												'The IDs of custom feedback options to use for this cancellation reason.',
											anyOf: [
												{
													type: 'array',
													items: { type: 'string', maxLength: 5000 },
												},
												{ type: 'string', enum: [''] },
											],
										},
										options: {
											description:
												'Which cancellation reasons will be given as options to the customer.',
											anyOf: [
												{
													type: 'array',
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
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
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
										'Whether to create prorations when canceling subscriptions. Possible values are `none` and `create_prorations`, which is only compatible with `mode=immediately`. Passing `always_invoice` will result in an error. No prorations are generated when canceling a subscription at the end of its natural billing period.',
									enum: ['always_invoice', 'create_prorations', 'none'],
								},
							},
						},
						subscription_pause: {
							type: 'object',
							description:
								'Information about pausing subscriptions in the portal.',
							properties: {
								duration: {
									type: 'object',
									description:
										'Controls how long a subscription can be paused. Defaults to `interval_options` with a single one-month option.',
									required: ['type'],
									properties: {
										interval_options: {
											description:
												'The preset pause durations customers can choose from. Required when `type` is `interval_options`.',
											anyOf: [
												{
													type: 'array',
													items: {
														type: 'object',
														required: ['interval'],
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
																	'The number of intervals in the pause duration. Defaults to 1. The maximum duration is three years.',
															},
														},
													},
												},
												{ type: 'string', enum: [''] },
											],
										},
										type: {
											type: 'string',
											description:
												'Whether subscriptions can be paused indefinitely or for a preset duration.',
											enum: ['indefinite', 'interval_options'],
										},
									},
								},
								enabled: {
									type: 'boolean',
									description:
										'Whether the feature is enabled. Customers can only pause subscriptions in the [redesigned customer portal](https://docs.stripe.com/customer-management).',
								},
							},
						},
						subscription_update: {
							type: 'object',
							description:
								'Information about updating subscriptions in the portal.',
							properties: {
								billing_cycle_anchor: {
									type: 'string',
									description:
										"Determines the value to use for the billing cycle anchor on subscription updates. Valid values are `now` or `unchanged`, and the default value is `unchanged`. Setting the value to `now` resets the subscription's billing cycle anchor to the current time (in UTC). For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).",
									enum: ['now', 'unchanged'],
								},
								default_allowed_updates: {
									description:
										'The types of subscription updates that are supported. When empty, subscriptions are not updateable.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'string',
												enum: ['price', 'promotion_code', 'quantity'],
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								enabled: {
									type: 'boolean',
									description: 'Whether the feature is enabled.',
								},
								products: {
									description:
										'The list of up to 10 products that support subscription updates.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['prices', 'product'],
												properties: {
													adjustable_quantity: {
														type: 'object',
														description:
															'Control whether the quantity of the product can be adjusted.',
														required: ['enabled'],
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Set to true if the quantity can be adjusted to any non-negative integer.',
															},
															maximum: {
																type: 'integer',
																description:
																	'The maximum quantity that can be set for the product.',
															},
															minimum: {
																type: 'integer',
																description:
																	'The minimum quantity that can be set for the product.',
															},
														},
													},
													prices: {
														type: 'array',
														description:
															'The list of price IDs for the product that a subscription can be updated to.',
														items: { type: 'string', maxLength: 5000 },
													},
													product: {
														type: 'string',
														description: 'The product id.',
														maxLength: 5000,
													},
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								proration_behavior: {
									type: 'string',
									description:
										'Determines how to handle prorations resulting from subscription updates. Valid values are `none`, `create_prorations`, and `always_invoice`. If omitted, the proration behavior is unchanged.',
									enum: ['always_invoice', 'create_prorations', 'none'],
								},
								schedule_at_period_end: {
									type: 'object',
									description:
										'Setting to control when an update should be scheduled at the end of the period instead of applying immediately.',
									properties: {
										conditions: {
											description:
												'List of conditions. When any condition is true, the update will be scheduled at the end of the current period.',
											anyOf: [
												{
													type: 'array',
													items: {
														type: 'object',
														required: ['type'],
														properties: {
															type: {
																type: 'string',
																description: 'The type of condition.',
																enum: [
																	'decreasing_item_amount',
																	'shortening_interval',
																],
															},
														},
													},
												},
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								trial_update_behavior: {
									type: 'string',
									description:
										'The behavior when updating a subscription that is trialing.',
									enum: ['continue_trial', 'end_trial'],
								},
							},
						},
					},
				},
				login_page: {
					type: 'object',
					description:
						'The hosted login page for this configuration. Learn more about the portal login page in our [integration docs](https://stripe.com/docs/billing/subscriptions/integrating-customer-portal#share).',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								'Set to `true` to generate a shareable URL [`login_page.url`](https://docs.stripe.com/api/customer_portal/configuration#portal_configuration_object-login_page-url) that will take your customers to a hosted login page for the customer portal. Set to `false` to deactivate the `login_page.url`.',
						},
					},
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				name: {
					description: 'The name of the configuration.',
					anyOf: [
						{ type: 'string', maxLength: 256 },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['configuration'],
		},
		output: { $ref: 'billing_portal.configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billingPortal.sessions.create': () => ({
		id: 'billingPortal.sessions.create',
		method: 'POST',
		path: '/v1/billing_portal/sessions',
		request: 'form',
		response: 'json',
		fields: [
			['after_expiration', 'body', 'after_expiration'],
			['configuration', 'body', 'configuration'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['expand', 'body', 'expand'],
			['flow_data', 'body', 'flow_data'],
			['locale', 'body', 'locale'],
			['on_behalf_of', 'body', 'on_behalf_of'],
			['return_url', 'body', 'return_url'],
		],
		input: {
			type: 'object',
			properties: {
				after_expiration: {
					type: 'object',
					description: 'Behavior after the portal session expires.',
					required: ['type'],
					properties: {
						customer_login: {
							type: 'object',
							description:
								'Configuration for authenticating the customer after the session expires.',
							properties: {
								expires_at: {
									type: 'integer',
									format: 'unix-time',
									description:
										'The Unix timestamp after which the customer can no longer recover this session. Leave unset to allow recovery without a deadline.',
								},
							},
						},
						type: {
							type: 'string',
							description: 'The behavior to apply when the session expires.',
							enum: ['customer_login'],
						},
					},
				},
				configuration: {
					type: 'string',
					description:
						'The ID of an existing [configuration](https://docs.stripe.com/api/customer_portal/configurations) to use for this session, describing its functionality and features. If not specified, the session uses the default configuration.',
					maxLength: 5000,
				},
				customer: {
					type: 'string',
					description: 'The ID of an existing customer.',
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description: 'The ID of an existing account.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				flow_data: {
					type: 'object',
					description:
						'Information about a specific flow for the customer to go through. See the [docs](https://docs.stripe.com/customer-management/portal-deep-links) to learn more about using customer portal deep links and flows.',
					required: ['type'],
					properties: {
						after_completion: {
							type: 'object',
							description: 'Behavior after the flow is completed.',
							required: ['type'],
							properties: {
								hosted_confirmation: {
									type: 'object',
									description:
										'Configuration when `after_completion.type=hosted_confirmation`.',
									properties: {
										custom_message: {
											type: 'string',
											description:
												'A custom message to display to the customer after the flow is completed.',
											maxLength: 500,
										},
									},
								},
								redirect: {
									type: 'object',
									description:
										'Configuration when `after_completion.type=redirect`.',
									required: ['return_url'],
									properties: {
										return_url: {
											type: 'string',
											description:
												'The URL the customer will be redirected to after the flow is completed.',
										},
									},
								},
								type: {
									type: 'string',
									description:
										'The specified behavior after the flow is completed.',
									enum: ['hosted_confirmation', 'portal_homepage', 'redirect'],
								},
							},
						},
						subscription_cancel: {
							type: 'object',
							description:
								'Configuration when `flow_data.type=subscription_cancel`.',
							required: ['subscription'],
							properties: {
								retention: {
									type: 'object',
									description:
										'Specify a retention strategy to be used in the cancellation flow.',
									required: ['coupon_offer', 'type'],
									properties: {
										coupon_offer: {
											type: 'object',
											description:
												'Configuration when `retention.type=coupon_offer`.',
											required: ['coupon'],
											properties: {
												coupon: {
													type: 'string',
													description: 'The ID of the coupon to be offered.',
													maxLength: 5000,
												},
											},
										},
										type: {
											type: 'string',
											description:
												'Type of retention strategy to use with the customer.',
											enum: ['coupon_offer'],
										},
									},
								},
								subscription: {
									type: 'string',
									description: 'The ID of the subscription to be canceled.',
									maxLength: 5000,
								},
							},
						},
						subscription_pause: {
							type: 'object',
							description:
								'Configuration when `flow_data.type=subscription_pause`.',
							required: ['subscription'],
							properties: {
								subscription: {
									type: 'string',
									description: 'The ID of the subscription to be paused.',
									maxLength: 5000,
								},
							},
						},
						subscription_update: {
							type: 'object',
							description:
								'Configuration when `flow_data.type=subscription_update`.',
							required: ['subscription'],
							properties: {
								subscription: {
									type: 'string',
									description: 'The ID of the subscription to be updated.',
									maxLength: 5000,
								},
							},
						},
						subscription_update_confirm: {
							type: 'object',
							description:
								'Configuration when `flow_data.type=subscription_update_confirm`.',
							required: ['items', 'subscription'],
							properties: {
								discounts: {
									type: 'array',
									description:
										'The coupon or promotion code to apply to this subscription update.',
									items: {
										type: 'object',
										properties: {
											coupon: {
												type: 'string',
												description:
													'The ID of the coupon to apply to this subscription update.',
												maxLength: 5000,
											},
											promotion_code: {
												type: 'string',
												description:
													'The ID of a promotion code to apply to this subscription update.',
												maxLength: 5000,
											},
										},
									},
								},
								items: {
									type: 'array',
									description:
										'The [subscription item](https://docs.stripe.com/api/subscription_items) to be updated through this flow. Currently, only up to one may be specified and subscriptions with multiple items are not updatable.',
									items: {
										type: 'object',
										required: ['id'],
										properties: {
											id: {
												type: 'string',
												description:
													'The ID of the [subscription item](https://docs.stripe.com/api/subscriptions/object#subscription_object-items-data-id) to be updated.',
												maxLength: 5000,
											},
											price: {
												type: 'string',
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
									},
								},
								subscription: {
									type: 'string',
									description: 'The ID of the subscription to be updated.',
									maxLength: 5000,
								},
							},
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
				},
				locale: {
					type: 'string',
					description:
						'The IETF language tag of the locale customer portal is displayed in. If blank or auto, the customer’s `preferred_locales` or browser’s locale is used.',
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
				on_behalf_of: {
					type: 'string',
					description:
						"The `on_behalf_of` account to use for this session. When specified, only subscriptions and invoices with this `on_behalf_of` account appear in the portal. For more information, see the [docs](https://docs.stripe.com/connect/separate-charges-and-transfers#settlement-merchant). Use the [Accounts API](https://docs.stripe.com/api/accounts/object#account_object-settings-branding) to modify the `on_behalf_of` account's branding settings, which the portal displays.",
				},
				return_url: {
					type: 'string',
					description:
						"The default URL to redirect customers to when they click on the portal's link to return to your website.",
				},
			},
			required: [],
		},
		output: { $ref: 'billing_portal.session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'charges.capture': () => ({
		id: 'charges.capture',
		method: 'POST',
		path: '/v1/charges/{charge}/capture',
		request: 'form',
		response: 'json',
		fields: [
			['charge', 'path', 'charge'],
			['amount', 'body', 'amount'],
			['application_fee', 'body', 'application_fee'],
			['application_fee_amount', 'body', 'application_fee_amount'],
			['expand', 'body', 'expand'],
			['receipt_email', 'body', 'receipt_email'],
			['statement_descriptor', 'body', 'statement_descriptor'],
			['statement_descriptor_suffix', 'body', 'statement_descriptor_suffix'],
			['transfer_data', 'body', 'transfer_data'],
			['transfer_group', 'body', 'transfer_group'],
		],
		input: {
			type: 'object',
			properties: {
				charge: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amount: {
					type: 'integer',
					description:
						'The amount to capture, which must be less than or equal to the original amount.',
				},
				application_fee: {
					type: 'integer',
					description: 'An application fee to add on to this charge.',
				},
				application_fee_amount: {
					type: 'integer',
					description:
						'An application fee amount to add on to this charge, which must be less than or equal to the original amount.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				receipt_email: {
					type: 'string',
					description:
						"The email address to send this charge's receipt to. This will override the previously-specified email address for this charge, if one was set. Receipts are only sent for payments in live mode.",
					maxLength: 800,
				},
				statement_descriptor: {
					type: 'string',
					description:
						"For a non-card charge, text that appears on the customer's statement as the statement descriptor. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors). For a card charge, this value is ignored unless you don't specify a `statement_descriptor_suffix`, in which case this value is used as the suffix.",
					maxLength: 22,
				},
				statement_descriptor_suffix: {
					type: 'string',
					description:
						"Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement. If the account has no prefix value, the suffix is concatenated to the account's statement descriptor.",
					maxLength: 22,
				},
				transfer_data: {
					type: 'object',
					description:
						'An optional dictionary including the account to automatically transfer to as part of a destination charge. [See the Connect documentation](https://docs.stripe.com/connect/destination-charges) for details.',
					properties: {
						amount: {
							type: 'integer',
							description:
								'The amount transferred to the destination account, if specified. By default, the entire charge amount is transferred to the destination account.',
						},
					},
				},
				transfer_group: {
					type: 'string',
					description:
						'A string that identifies this transaction as part of a group. `transfer_group` may only be provided if it has not been set. See the [Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-options) for details.',
				},
			},
			required: ['charge'],
		},
		output: { $ref: 'charge' },
		empty: false,
		bodyAlternatives: [],
	}),
	'charges.getRefund': () => ({
		id: 'charges.getRefund',
		method: 'GET',
		path: '/v1/charges/{charge}/refunds/{refund}',
		request: 'none',
		response: 'json',
		fields: [
			['charge', 'path', 'charge'],
			['expand', 'query', 'expand'],
			['refund', 'path', 'refund'],
		],
		input: {
			type: 'object',
			properties: {
				charge: { type: 'string' },
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				refund: { type: 'string' },
			},
			required: ['charge', 'refund'],
		},
		output: { $ref: 'refund' },
		empty: false,
		bodyAlternatives: [],
	}),
	'charges.listRefunds': () => ({
		id: 'charges.listRefunds',
		method: 'GET',
		path: '/v1/charges/{charge}/refunds',
		request: 'none',
		response: 'json',
		fields: [
			['charge', 'path', 'charge'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				charge: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
				ending_before: {
					type: 'string',
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['charge'],
		},
		output: {
			type: 'object',
			description: '',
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
		empty: false,
		bodyAlternatives: [],
	}),
	'charges.search': () => ({
		id: 'charges.search',
		method: 'GET',
		path: '/v1/charges/search',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['page', 'query', 'page'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				page: {
					type: 'string',
					maxLength: 5000,
					description:
						"A cursor for pagination across multiple pages of results. Don't include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.",
				},
				query: {
					type: 'string',
					maxLength: 5000,
					description:
						'The search query string. See [search query language](https://docs.stripe.com/search#search-query-language) and the list of supported [query fields for charges](https://docs.stripe.com/search#query-fields-for-charges).',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'next_page', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'charge' } },
				has_more: { type: 'boolean' },
				next_page: { type: 'string', nullable: true, maxLength: 5000 },
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value.",
					enum: ['search_result'],
				},
				total_count: {
					type: 'integer',
					description:
						'The total number of objects that match the query, only accurate up to 10,000.',
				},
				url: { type: 'string', maxLength: 5000 },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
