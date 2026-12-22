// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData10: Record<string, () => unknown> = {
	'paymentIntents.incrementAuthorization': () => ({
		id: 'paymentIntents.incrementAuthorization',
		method: 'POST',
		path: '/v1/payment_intents/{intent}/increment_authorization',
		request: 'form',
		response: 'json',
		fields: [
			['intent', 'path', 'intent'],
			['amount', 'body', 'amount'],
			['amount_details', 'body', 'amount_details'],
			['application_fee_amount', 'body', 'application_fee_amount'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['hooks', 'body', 'hooks'],
			['metadata', 'body', 'metadata'],
			['payment_details', 'body', 'payment_details'],
			['statement_descriptor', 'body', 'statement_descriptor'],
			['transfer_data', 'body', 'transfer_data'],
		],
		input: {
			type: 'object',
			properties: {
				intent: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amount: {
					type: 'integer',
					description:
						'The updated total amount that you intend to collect from the cardholder. This amount must be greater than the currently authorized amount.',
				},
				amount_details: {
					type: 'object',
					description:
						'Provides industry-specific information about the amount.',
					properties: {
						discount_amount: {
							description:
								'The total discount applied on the transaction represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). An integer greater than 0. This field is mutually exclusive with the `amount_details[line_items][#][discount_amount]` field.',
							anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
						},
						enforce_arithmetic_validation: {
							type: 'boolean',
							description:
								"Set to `false` to return arithmetic validation errors in the response without failing the request. Use this when you want the operation to proceed regardless of arithmetic errors in the line item data. Omit or set to `true` to immediately return a 400 error when arithmetic validation fails. Use this for strict validation that prevents processing with line item data that has arithmetic inconsistencies. For card payments, Stripe doesn't send line item data to card networks if there's an arithmetic validation error.",
						},
						line_items: {
							description:
								'A list of line items, each containing information about a product in the PaymentIntent. There is a maximum of 200 line items.',
							anyOf: [
								{
									type: 'array',
									items: {
										type: 'object',
										required: ['product_name', 'quantity', 'unit_cost'],
										properties: {
											discount_amount: {
												type: 'integer',
												description:
													'The discount applied on this line item represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). An integer greater than 0. This field is mutually exclusive with the `amount_details[discount_amount]` field.',
											},
											payment_method_options: {
												type: 'object',
												description:
													'Payment method-specific information for line items.',
												properties: {
													card: {
														type: 'object',
														description:
															'This sub-hash contains line item details that are specific to the `card` payment method.',
														properties: {
															commodity_code: {
																type: 'string',
																description:
																	'Identifier that categorizes the items being purchased using a standardized commodity scheme such as (but not limited to) UNSPSC, NAICS, NAPCS, and so on.',
																maxLength: 12,
															},
														},
													},
													card_present: {
														type: 'object',
														description:
															'This sub-hash contains line item details that are specific to the `card_present` payment method.',
														properties: {
															commodity_code: {
																type: 'string',
																description:
																	'Identifier that categorizes the items being purchased using a standardized commodity scheme such as (but not limited to) UNSPSC, NAICS, NAPCS, and so on.',
																maxLength: 12,
															},
														},
													},
													klarna: {
														type: 'object',
														description:
															'This sub-hash contains line item details that are specific to the `klarna` payment method.',
														properties: {
															image_url: {
																type: 'string',
																description:
																	'URL to an image for the product. Max length, 4096 characters.',
																maxLength: 4096,
															},
															product_url: {
																type: 'string',
																description:
																	'URL to the product page. Max length, 4096 characters.',
																maxLength: 4096,
															},
															reference: {
																type: 'string',
																description:
																	'Unique reference for this line item to correlate it with your system’s internal records. The field is displayed in the Klarna Consumer App if passed.',
																maxLength: 255,
															},
															subscription_reference: {
																type: 'string',
																description:
																	'Reference for the subscription this line item is for.',
																maxLength: 255,
															},
														},
													},
													paypal: {
														type: 'object',
														description:
															'This sub-hash contains line item details that are specific to the `paypal` payment method.',
														properties: {
															category: {
																type: 'string',
																description: 'Type of the line item.',
																enum: [
																	'digital_goods',
																	'donation',
																	'physical_goods',
																],
															},
															description: {
																type: 'string',
																description: 'Description of the line item.',
																maxLength: 127,
															},
															sold_by: {
																type: 'string',
																description:
																	'The Stripe account ID of the connected account that sells the item.',
																maxLength: 127,
															},
														},
													},
												},
											},
											product_code: {
												type: 'string',
												description:
													'The product code of the line item, such as an SKU. Required for L3 rates. At most 12 characters long.',
												maxLength: 12,
											},
											product_name: {
												type: 'string',
												description:
													'The product name of the line item. Required for L3 rates. At most 1024 characters long. For Cards, this field is truncated to 26 alphanumeric characters before being sent to the card networks. For PayPal, this field is truncated to 127 characters.',
												maxLength: 1024,
											},
											quantity: {
												type: 'integer',
												description:
													'The quantity of items. Required for L3 rates. An integer greater than 0.',
											},
											tax: {
												type: 'object',
												description:
													'Contains information about the tax on the item.',
												required: ['total_tax_amount'],
												properties: {
													total_tax_amount: {
														type: 'integer',
														description:
															'The total amount of tax on a single line item represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Required for L3 rates. An integer greater than or equal to 0. This field is mutually exclusive with the `amount_details[tax][total_tax_amount]` field.',
													},
												},
											},
											unit_cost: {
												type: 'integer',
												description:
													'The unit cost of the line item represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Required for L3 rates. An integer greater than or equal to 0.',
											},
											unit_of_measure: {
												type: 'string',
												description:
													'A unit of measure for the line item, such as gallons, feet, meters, etc.',
												maxLength: 12,
											},
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						shipping: {
							description:
								'Contains information about the shipping portion of the amount.',
							anyOf: [
								{
									type: 'object',
									properties: {
										amount: {
											description:
												'If a physical good is being shipped, the cost of shipping represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). An integer greater than or equal to 0.',
											anyOf: [
												{ type: 'integer' },
												{ type: 'string', enum: [''] },
											],
										},
										from_postal_code: {
											description:
												'If a physical good is being shipped, the postal code of where it is being shipped from. At most 10 alphanumeric characters long, hyphens and spaces are allowed.',
											anyOf: [
												{ type: 'string', maxLength: 10 },
												{ type: 'string', enum: [''] },
											],
										},
										to_postal_code: {
											description:
												'If a physical good is being shipped, the postal code of where it is being shipped to. At most 10 alphanumeric characters long, hyphens and spaces are allowed.',
											anyOf: [
												{ type: 'string', maxLength: 10 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						tax: {
							description:
								'Contains information about the tax portion of the amount.',
							anyOf: [
								{
									type: 'object',
									required: ['total_tax_amount'],
									properties: {
										total_tax_amount: {
											type: 'integer',
											description:
												'The total amount of tax on the transaction represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Required for L2 rates. An integer greater than or equal to 0. This field is mutually exclusive with the `amount_details[line_items][#][tax][total_tax_amount]` field.',
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				application_fee_amount: {
					type: 'integer',
					description:
						"The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. The amount of the application fee collected will be capped at the total amount captured. For more information, see the PaymentIntents [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 1000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				hooks: {
					type: 'object',
					description:
						'Automations to be run during the PaymentIntent lifecycle',
					properties: {
						inputs: {
							type: 'object',
							description: 'Arguments passed in automations',
							properties: {
								tax: {
									type: 'object',
									description: 'Tax arguments for automations',
									required: ['calculation'],
									properties: {
										calculation: {
											description:
												'The [TaxCalculation](https://docs.stripe.com/api/tax/calculations) id',
											anyOf: [
												{ type: 'string', maxLength: 5000 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
							},
						},
					},
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				payment_details: {
					type: 'object',
					description:
						'Provides industry-specific information about the charge.',
					properties: {
						customer_reference: {
							description:
								'A unique value to identify the customer. This field is available only for card payments. This field is truncated to 25 alphanumeric characters, excluding spaces, before being sent to card networks.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						order_reference: {
							description:
								'A unique value assigned by the business to identify the transaction. Required for L2 and L3 rates. For Cards, this field is truncated to 25 alphanumeric characters, excluding spaces, before being sent to card networks. For Klarna, this field is truncated to 255 characters and is visible to customers when they view the order in the Klarna app.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				statement_descriptor: {
					type: 'string',
					description:
						"Text that appears on the customer's statement as the statement descriptor for a non-card or card charge. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors).",
					maxLength: 22,
				},
				transfer_data: {
					type: 'object',
					description:
						'The parameters used to automatically create a transfer after the payment is captured. Learn more about the [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).',
					properties: {
						amount: {
							type: 'integer',
							description:
								'The amount that will be transferred automatically when a charge succeeds.',
						},
					},
				},
			},
			required: ['amount', 'intent'],
		},
		output: { $ref: 'payment_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentIntents.listAmountDetailsLineItems': () => ({
		id: 'paymentIntents.listAmountDetailsLineItems',
		method: 'GET',
		path: '/v1/payment_intents/{intent}/amount_details_line_items',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['intent', 'path', 'intent'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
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
				intent: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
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
			required: ['intent'],
		},
		output: {
			type: 'object',
			description: '',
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
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentIntents.search': () => ({
		id: 'paymentIntents.search',
		method: 'GET',
		path: '/v1/payment_intents/search',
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
						'The search query string. See [search query language](https://docs.stripe.com/search#search-query-language) and the list of supported [query fields for payment intents](https://docs.stripe.com/search#query-fields-for-paymentintents).',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'next_page', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'payment_intent' } },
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
	'paymentIntents.verifyMicrodeposits': () => ({
		id: 'paymentIntents.verifyMicrodeposits',
		method: 'POST',
		path: '/v1/payment_intents/{intent}/verify_microdeposits',
		request: 'form',
		response: 'json',
		fields: [
			['intent', 'path', 'intent'],
			['amounts', 'body', 'amounts'],
			['descriptor_code', 'body', 'descriptor_code'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				intent: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amounts: {
					type: 'array',
					description:
						'Two positive integers, in *cents*, equal to the values of the microdeposits sent to the bank account.',
					items: { type: 'integer' },
				},
				descriptor_code: {
					type: 'string',
					description:
						'A six-character code starting with SM present in the microdeposit sent to the bank account.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['intent'],
		},
		output: { $ref: 'payment_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentLinks.create': () => ({
		id: 'paymentLinks.create',
		method: 'POST',
		path: '/v1/payment_links',
		request: 'form',
		response: 'json',
		fields: [
			['after_completion', 'body', 'after_completion'],
			['allow_promotion_codes', 'body', 'allow_promotion_codes'],
			['application_fee_amount', 'body', 'application_fee_amount'],
			['application_fee_percent', 'body', 'application_fee_percent'],
			['automatic_tax', 'body', 'automatic_tax'],
			['billing_address_collection', 'body', 'billing_address_collection'],
			['consent_collection', 'body', 'consent_collection'],
			['currency', 'body', 'currency'],
			['custom_fields', 'body', 'custom_fields'],
			['custom_text', 'body', 'custom_text'],
			['customer_creation', 'body', 'customer_creation'],
			['expand', 'body', 'expand'],
			['inactive_message', 'body', 'inactive_message'],
			['invoice_creation', 'body', 'invoice_creation'],
			['line_items', 'body', 'line_items'],
			['managed_payments', 'body', 'managed_payments'],
			['metadata', 'body', 'metadata'],
			['name_collection', 'body', 'name_collection'],
			['on_behalf_of', 'body', 'on_behalf_of'],
			['optional_items', 'body', 'optional_items'],
			['payment_intent_data', 'body', 'payment_intent_data'],
			['payment_method_collection', 'body', 'payment_method_collection'],
			['payment_method_options', 'body', 'payment_method_options'],
			['payment_method_types', 'body', 'payment_method_types'],
			['phone_number_collection', 'body', 'phone_number_collection'],
			['restrictions', 'body', 'restrictions'],
			['shipping_address_collection', 'body', 'shipping_address_collection'],
			['shipping_options', 'body', 'shipping_options'],
			['submit_type', 'body', 'submit_type'],
			['subscription_data', 'body', 'subscription_data'],
			['tax_id_collection', 'body', 'tax_id_collection'],
			['transfer_data', 'body', 'transfer_data'],
		],
		input: {
			type: 'object',
			properties: {
				after_completion: {
					type: 'object',
					description: 'Behavior after the purchase is complete.',
					required: ['type'],
					properties: {
						hosted_confirmation: {
							type: 'object',
							description: 'Configuration when `type=hosted_confirmation`.',
							properties: {
								custom_message: {
									type: 'string',
									description:
										'A custom message to display to the customer after the purchase is complete.',
									maxLength: 500,
								},
							},
						},
						redirect: {
							type: 'object',
							description: 'Configuration when `type=redirect`.',
							required: ['url'],
							properties: {
								url: {
									type: 'string',
									description:
										'The URL the customer will be redirected to after the purchase is complete. You can embed `{CHECKOUT_SESSION_ID}` into the URL to have the `id` of the completed [checkout session](https://docs.stripe.com/api/checkout/sessions/object#checkout_session_object-id) included.',
								},
							},
						},
						type: {
							type: 'string',
							description:
								'The specified behavior after the purchase is complete. Either `redirect` or `hosted_confirmation`.',
							enum: ['hosted_confirmation', 'redirect'],
						},
					},
				},
				allow_promotion_codes: {
					type: 'boolean',
					description: 'Enables user redeemable promotion codes.',
				},
				application_fee_amount: {
					type: 'integer',
					description:
						"The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. Can only be applied when there are no line items with recurring prices.",
				},
				application_fee_percent: {
					type: 'number',
					description:
						"A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. There must be at least 1 line item with a recurring price to use this field.",
				},
				automatic_tax: {
					type: 'object',
					description: 'Configuration for automatic tax collection.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								"Set to `true` to [calculate tax automatically](https://docs.stripe.com/tax) using the customer's location. Enabling this parameter causes the payment link to collect any billing address information necessary for tax calculation.",
						},
						liability: {
							type: 'object',
							description:
								"The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.",
							required: ['type'],
							properties: {
								account: {
									type: 'string',
									description:
										'The connected account being referenced when `type` is `account`.',
								},
								type: {
									type: 'string',
									description: 'Type of the account referenced in the request.',
									enum: ['account', 'self'],
								},
							},
						},
					},
				},
				billing_address_collection: {
					type: 'string',
					description:
						"Configuration for collecting the customer's billing address. Defaults to `auto`.",
					enum: ['auto', 'required'],
				},
				consent_collection: {
					type: 'object',
					description:
						'Configure fields to gather active consent from customers.',
					properties: {
						payment_method_reuse_agreement: {
							type: 'object',
							description:
								'Determines the display of payment method reuse agreement text in the UI. If set to `hidden`, it will hide legal text related to the reuse of a payment method.',
							required: ['position'],
							properties: {
								position: {
									type: 'string',
									description:
										"Determines the position and visibility of the payment method reuse agreement in the UI. When set to `auto`, Stripe's defaults will be used. When set to `hidden`, the payment method reuse agreement text will always be hidden in the UI.",
									enum: ['auto', 'hidden'],
								},
							},
						},
						promotions: {
							type: 'string',
							description:
								"If set to `auto`, enables the collection of customer consent for promotional communications. The Checkout Session will determine whether to display an option to opt into promotional communication from the merchant depending on the customer's locale. Only available to US merchants and US customers.",
							enum: ['auto', 'none'],
						},
						terms_of_service: {
							type: 'string',
							description:
								'If set to `required`, it requires customers to check a terms of service checkbox before being able to pay. There must be a valid terms of service URL set in your [Dashboard settings](https://dashboard.stripe.com/settings/public).',
							enum: ['none', 'required'],
						},
					},
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						"Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies) and supported by each line item's price.",
				},
				custom_fields: {
					type: 'array',
					description:
						"Collect additional information from your customer using custom fields. Up to 3 fields are supported. You can't set this parameter if `ui_mode` is `elements`.",
					items: {
						type: 'object',
						required: ['key', 'label', 'type'],
						properties: {
							dropdown: {
								type: 'object',
								description: 'Configuration for `type=dropdown` fields.',
								required: ['options'],
								properties: {
									default_value: {
										type: 'string',
										description:
											'The value that pre-fills the field on the payment page. Must match a `value` in the `options` array.',
										maxLength: 100,
									},
									options: {
										type: 'array',
										description:
											'The options available for the customer to select. Up to 200 options allowed.',
										items: {
											type: 'object',
											required: ['label', 'value'],
											properties: {
												label: {
													type: 'string',
													description:
														'The label for the option, displayed to the customer. Up to 100 characters.',
													maxLength: 100,
												},
												value: {
													type: 'string',
													description:
														'The value for this option, not displayed to the customer, used by your integration to reconcile the option selected by the customer. Must be unique to this option, alphanumeric, and up to 100 characters.',
													maxLength: 100,
												},
											},
										},
									},
								},
							},
							key: {
								type: 'string',
								description:
									'String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.',
								maxLength: 200,
							},
							label: {
								type: 'object',
								description:
									'The label for the field, displayed to the customer.',
								required: ['custom', 'type'],
								properties: {
									custom: {
										type: 'string',
										description:
											'Custom text for the label, displayed to the customer. Up to 100 characters.',
										maxLength: 100,
									},
									type: {
										type: 'string',
										description: 'The type of the label.',
										enum: ['custom'],
									},
								},
							},
							numeric: {
								type: 'object',
								description: 'Configuration for `type=numeric` fields.',
								properties: {
									default_value: {
										type: 'string',
										description:
											'The value that pre-fills the field on the payment page.',
										maxLength: 255,
									},
									maximum_length: {
										type: 'integer',
										description:
											"The maximum character length constraint for the customer's input.",
									},
									minimum_length: {
										type: 'integer',
										description:
											"The minimum character length requirement for the customer's input.",
									},
								},
							},
							optional: {
								type: 'boolean',
								description:
									'Whether the customer is required to complete the field before completing the Checkout Session. Defaults to `false`.',
							},
							text: {
								type: 'object',
								description: 'Configuration for `type=text` fields.',
								properties: {
									default_value: {
										type: 'string',
										description:
											'The value that pre-fills the field on the payment page.',
										maxLength: 255,
									},
									maximum_length: {
										type: 'integer',
										description:
											"The maximum character length constraint for the customer's input.",
									},
									minimum_length: {
										type: 'integer',
										description:
											"The minimum character length requirement for the customer's input.",
									},
								},
							},
							type: {
								type: 'string',
								description: 'The type of the field.',
								enum: ['dropdown', 'numeric', 'text'],
							},
						},
					},
				},
				custom_text: {
					type: 'object',
					description:
						"Display additional text for your customers using custom text. You can't set this parameter if `ui_mode` is `elements`.",
					properties: {
						after_submit: {
							description:
								'Custom text that should be displayed after the payment confirmation button.',
							anyOf: [
								{
									type: 'object',
									required: ['message'],
									properties: {
										message: {
											type: 'string',
											description:
												'Text can be up to 1200 characters in length.',
											maxLength: 1200,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						shipping_address: {
							description:
								'Custom text that should be displayed alongside shipping address collection.',
							anyOf: [
								{
									type: 'object',
									required: ['message'],
									properties: {
										message: {
											type: 'string',
											description:
												'Text can be up to 1200 characters in length.',
											maxLength: 1200,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						submit: {
							description:
								'Custom text that should be displayed alongside the payment confirmation button.',
							anyOf: [
								{
									type: 'object',
									required: ['message'],
									properties: {
										message: {
											type: 'string',
											description:
												'Text can be up to 1200 characters in length.',
											maxLength: 1200,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						terms_of_service_acceptance: {
							description:
								'Custom text that should be displayed in place of the default terms of service agreement text.',
							anyOf: [
								{
									type: 'object',
									required: ['message'],
									properties: {
										message: {
											type: 'string',
											description:
												'Text can be up to 1200 characters in length.',
											maxLength: 1200,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				customer_creation: {
					type: 'string',
					description:
						'Configures whether [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link create a [Customer](https://docs.stripe.com/api/customers).',
					enum: ['always', 'if_required'],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				inactive_message: {
					type: 'string',
					description:
						'The custom message to be displayed to a customer when a payment link is no longer active.',
					maxLength: 500,
				},
				invoice_creation: {
					type: 'object',
					description:
						'Generate a post-purchase Invoice for one-time payments.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description: 'Whether the feature is enabled',
						},
						invoice_data: {
							type: 'object',
							description: 'Invoice PDF configuration.',
							properties: {
								account_tax_ids: {
									description:
										'The account tax IDs associated with the invoice.',
									anyOf: [
										{
											type: 'array',
											items: { type: 'string', maxLength: 5000 },
										},
										{ type: 'string', enum: [''] },
									],
								},
								custom_fields: {
									description:
										'Default custom fields to be displayed on invoices for this customer.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['name', 'value'],
												properties: {
													name: {
														type: 'string',
														description:
															'The name of the custom field. This may be up to 40 characters.',
														maxLength: 40,
													},
													value: {
														type: 'string',
														description:
															'The value of the custom field. This may be up to 140 characters.',
														maxLength: 140,
													},
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								description: {
									type: 'string',
									description:
										'An arbitrary string attached to the object. Often useful for displaying to users.',
									maxLength: 1500,
								},
								footer: {
									type: 'string',
									description:
										'Default footer to be displayed on invoices for this customer.',
									maxLength: 5000,
								},
								issuer: {
									type: 'object',
									description:
										'The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.',
									required: ['type'],
									properties: {
										account: {
											type: 'string',
											description:
												'The connected account being referenced when `type` is `account`.',
										},
										type: {
											type: 'string',
											description:
												'Type of the account referenced in the request.',
											enum: ['account', 'self'],
										},
									},
								},
								metadata: {
									description:
										'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
									anyOf: [
										{
											type: 'object',
											additionalProperties: { type: 'string' },
										},
										{ type: 'string', enum: [''] },
									],
								},
								rendering_options: {
									description:
										'Default options for invoice PDF rendering for this customer.',
									anyOf: [
										{
											type: 'object',
											properties: {
												amount_tax_display: {
													type: 'string',
													description:
														'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`. `include_inclusive_tax` will include inclusive tax (and exclude exclusive tax) in invoice PDF amounts. `exclude_tax` will exclude all tax (inclusive and exclusive alike) from invoice PDF amounts.',
													enum: ['', 'exclude_tax', 'include_inclusive_tax'],
												},
												template: {
													type: 'string',
													description:
														'ID of the invoice rendering template to use for this invoice.',
													maxLength: 5000,
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
					},
				},
				line_items: {
					type: 'array',
					description:
						'The line items representing what is being sold. Each line item represents an item being sold. Up to 20 line items are supported.',
					items: {
						type: 'object',
						required: ['quantity'],
						properties: {
							adjustable_quantity: {
								type: 'object',
								description:
									'When set, provides configuration for this item’s quantity to be adjusted by the customer during checkout.',
								required: ['enabled'],
								properties: {
									enabled: {
										type: 'boolean',
										description:
											'Set to true if the quantity can be adjusted to any non-negative Integer.',
									},
									maximum: {
										type: 'integer',
										description:
											'The maximum quantity the customer can purchase. By default this value is 99. You can specify a value up to 999999.',
									},
									minimum: {
										type: 'integer',
										description:
											"The minimum quantity the customer can purchase. By default this value is 0. If there is only one item in the cart then that item's quantity cannot go down to 0.",
									},
								},
							},
							price: {
								type: 'string',
								description:
									'The ID of the [Price](https://docs.stripe.com/api/prices) or [Plan](https://docs.stripe.com/api/plans) object. One of `price` or `price_data` is required.',
								maxLength: 5000,
							},
							price_data: {
								type: 'object',
								description:
									'Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline. One of `price` or `price_data` is required.',
								required: ['currency'],
								properties: {
									currency: {
										type: 'string',
										format: 'currency',
										description:
											'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
									},
									product: {
										type: 'string',
										description:
											'The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to. One of `product` or `product_data` is required.',
										maxLength: 5000,
									},
									product_data: {
										type: 'object',
										description:
											'Data used to generate a new [Product](https://docs.stripe.com/api/products) object inline. One of `product` or `product_data` is required.',
										required: ['name'],
										properties: {
											description: {
												type: 'string',
												description:
													"The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.",
												maxLength: 40000,
											},
											images: {
												type: 'array',
												description:
													'A list of up to 8 URLs of images for this product, meant to be displayable to the customer.',
												items: { type: 'string' },
											},
											metadata: {
												type: 'object',
												description:
													'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
												additionalProperties: { type: 'string' },
											},
											name: {
												type: 'string',
												description:
													"The product's name, meant to be displayable to the customer.",
												maxLength: 5000,
											},
											tax_code: {
												type: 'string',
												description:
													'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
												maxLength: 5000,
											},
											tax_details: {
												type: 'object',
												description:
													'Tax details for this product, including the [tax code](https://docs.stripe.com/tax/tax-codes) and an optional performance location.',
												properties: {
													performance_location: {
														type: 'string',
														description:
															'A tax location ID. Depending on the [tax code](https://docs.stripe.com/tax/tax-for-tickets/reference/tax-location-performance), this is required, optional, or not supported.',
														maxLength: 5000,
													},
													tax_code: {
														description:
															'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
														anyOf: [
															{ type: 'string' },
															{ type: 'string', enum: [''] },
														],
													},
												},
											},
											unit_label: {
												type: 'string',
												description:
													"A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.",
												maxLength: 12,
											},
										},
									},
									recurring: {
										type: 'object',
										description:
											'The recurring components of a price such as `interval` and `interval_count`.',
										required: ['interval'],
										properties: {
											interval: {
												type: 'string',
												description:
													'Specifies billing frequency. Either `day`, `week`, `month` or `year`.',
												enum: ['day', 'month', 'week', 'year'],
											},
											interval_count: {
												type: 'integer',
												description:
													'The number of intervals between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months. Maximum of three years interval allowed (3 years, 36 months, or 156 weeks).',
											},
										},
									},
									tax_behavior: {
										type: 'string',
										description:
											'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
										enum: ['exclusive', 'inclusive', 'unspecified'],
									},
									unit_amount: {
										type: 'integer',
										description:
											'A non-negative integer in cents (or local equivalent) representing how much to charge. One of `unit_amount` or `unit_amount_decimal` is required.',
									},
									unit_amount_decimal: {
										type: 'string',
										format: 'decimal',
										description:
											'Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
									},
								},
							},
							quantity: {
								type: 'integer',
								description: 'The quantity of the line item being purchased.',
							},
						},
					},
				},
				managed_payments: {
					type: 'object',
					description:
						'Settings for Managed Payments for this Payment Link and resulting [CheckoutSessions](https://docs.stripe.com/api/checkout/sessions/object), [PaymentIntents](https://docs.stripe.com/api/payment_intents/object), [Invoices](https://docs.stripe.com/api/invoices/object), and [Subscriptions](https://docs.stripe.com/api/subscriptions/object).',
					properties: {
						enabled: {
							type: 'boolean',
							description:
								"Set to `true` to enable [Managed Payments](https://docs.stripe.com/payments/managed-payments), Stripe's merchant of record solution, for this session.",
						},
					},
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`. Metadata associated with this Payment Link will automatically be copied to [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link.',
					additionalProperties: { type: 'string' },
				},
				name_collection: {
					type: 'object',
					description:
						"Controls settings applied for collecting the customer's name.",
					properties: {
						business: {
							type: 'object',
							description:
								"Controls settings applied for collecting the customer's business name.",
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description:
										'Enable business name collection on the payment link. Defaults to `false`.',
								},
								optional: {
									type: 'boolean',
									description:
										'Whether the customer is required to provide their business name before checking out. Defaults to `false`.',
								},
							},
						},
						individual: {
							type: 'object',
							description:
								"Controls settings applied for collecting the customer's individual name.",
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description:
										'Enable individual name collection on the payment link. Defaults to `false`.',
								},
								optional: {
									type: 'boolean',
									description:
										'Whether the customer is required to provide their full name before checking out. Defaults to `false`.',
								},
							},
						},
					},
				},
				on_behalf_of: {
					type: 'string',
					description: 'The account on behalf of which to charge.',
				},
				optional_items: {
					type: 'array',
					description:
						'A list of optional items the customer can add to their order at checkout. Use this parameter to pass one-time or recurring [Prices](https://docs.stripe.com/api/prices). There is a maximum of 10 optional items allowed on a payment link, and the existing limits on the number of line items allowed on a payment link apply to the combined number of line items and optional items. There is a maximum of 20 combined line items and optional items.',
					items: {
						type: 'object',
						required: ['price', 'quantity'],
						properties: {
							adjustable_quantity: {
								type: 'object',
								description:
									'When set, provides configuration for the customer to adjust the quantity of the line item created when a customer chooses to add this optional item to their order.',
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
											'The maximum quantity of this item the customer can purchase. By default this value is 99.',
									},
									minimum: {
										type: 'integer',
										description:
											'The minimum quantity of this item the customer must purchase, if they choose to purchase it. Because this item is optional, the customer will always be able to remove it from their order, even if the `minimum` configured here is greater than 0. By default this value is 0.',
									},
								},
							},
							price: {
								type: 'string',
								description:
									'The ID of the [Price](https://docs.stripe.com/api/prices) or [Plan](https://docs.stripe.com/api/plans) object.',
								maxLength: 5000,
							},
							quantity: {
								type: 'integer',
								description:
									'The initial quantity of the line item created when a customer chooses to add this optional item to their order.',
							},
						},
					},
				},
				payment_intent_data: {
					type: 'object',
					description:
						'A subset of parameters to be passed to PaymentIntent creation for Checkout Sessions in `payment` mode.',
					properties: {
						capture_method: {
							type: 'string',
							description:
								"Controls when the funds will be captured from the customer's account.",
							enum: ['', 'automatic', 'automatic_async', 'manual'],
						},
						description: {
							type: 'string',
							description:
								'An arbitrary string attached to the object. Often useful for displaying to users.',
							maxLength: 1000,
						},
						metadata: {
							type: 'object',
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will declaratively set metadata on [Payment Intents](https://docs.stripe.com/api/payment_intents) generated from this payment link. Unlike object-level metadata, this field is declarative. Updates will clear prior values.',
							additionalProperties: { type: 'string' },
						},
						setup_future_usage: {
							type: 'string',
							description:
								'Indicates that you intend to [make future payments](https://docs.stripe.com/payments/payment-intents#future-usage) with the payment method collected by this Checkout Session. When setting this to `on_session`, Checkout will show a notice to the customer that their payment details will be saved. When setting this to `off_session`, Checkout will show a notice to the customer that their payment details will be saved and used for future payments. If a Customer has been provided or Checkout creates a new Customer,Checkout will attach the payment method to the Customer. If Checkout does not...',
							enum: ['off_session', 'on_session'],
						},
						statement_descriptor: {
							type: 'string',
							description:
								"Text that appears on the customer's statement as the statement descriptor for a non-card charge. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors). Setting this value for a card charge returns an error. For card charges, set the [statement_descriptor_suffix](https://docs.stripe.com/get-started/account/statement-descriptors#dynamic) instead.",
							maxLength: 22,
						},
						statement_descriptor_suffix: {
							type: 'string',
							description:
								"Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement.",
							maxLength: 22,
						},
						transfer_group: {
							type: 'string',
							description:
								'A string that identifies the resulting payment as part of a group. See the PaymentIntents [use case for connected accounts](https://docs.stripe.com/connect/separate-charges-and-transfers) for details.',
							maxLength: 5000,
						},
					},
				},
				payment_method_collection: {
					type: 'string',
					description:
						"Specify whether Checkout should collect a payment method. When set to `if_required`, Checkout will not collect a payment method when the total due for the session is 0.This may occur if the Checkout Session includes a free trial or a discount. Can only be set in `subscription` mode. Defaults to `always`. If you'd like information on how to collect a payment method outside of Checkout, read the guide on [configuring subscriptions with a free trial](https://docs.stripe.com/payments/checkout/free-trials).",
					enum: ['always', 'if_required'],
				},
				payment_method_options: {
					type: 'object',
					description: 'Payment-method-specific configuration.',
					properties: {
						card: {
							type: 'object',
							description: 'Configuration for `card` payment methods.',
							properties: {
								restrictions: {
									type: 'object',
									description:
										'Restrictions to apply to the card payment method. For example, you can block specific card brands.',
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
									},
								},
							},
						},
					},
				},
				payment_method_types: {
					type: 'array',
					description:
						'The list of payment method types that customers can use. If no value is passed, Stripe will dynamically show relevant payment methods from your [payment method settings](https://dashboard.stripe.com/settings/payment_methods) (20+ payment methods [supported](https://docs.stripe.com/payments/payment-methods/integration-options#payment-method-product-support)).',
					items: {
						type: 'string',
						enum: [
							'affirm',
							'afterpay_clearpay',
							'alipay',
							'alma',
							'au_becs_debit',
							'bacs_debit',
							'bancontact',
							'billie',
							'bizum',
							'blik',
							'boleto',
							'card',
							'cashapp',
							'eps',
							'fpx',
							'giropay',
							'grabpay',
							'ideal',
							'klarna',
							'konbini',
							'link',
							'mb_way',
							'mobilepay',
							'multibanco',
							'oxxo',
							'p24',
							'pay_by_bank',
							'paynow',
							'paypal',
							'paypay',
							'payto',
							'pix',
							'promptpay',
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
				phone_number_collection: {
					type: 'object',
					description:
						'Controls phone number collection settings during checkout. We recommend that you review your privacy policy and check with your legal contacts.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description: 'Set to `true` to enable phone number collection.',
						},
					},
				},
				restrictions: {
					type: 'object',
					description: 'Settings that restrict the usage of a payment link.',
					required: ['completed_sessions'],
					properties: {
						completed_sessions: {
							type: 'object',
							description:
								'Configuration for the `completed_sessions` restriction type.',
							required: ['limit'],
							properties: {
								limit: {
									type: 'integer',
									description:
										'The maximum number of checkout sessions that can be completed for the `completed_sessions` restriction to be met.',
								},
							},
						},
					},
				},
				shipping_address_collection: {
					type: 'object',
					description:
						"Configuration for collecting the customer's shipping address.",
					required: ['allowed_countries'],
					properties: {
						allowed_countries: {
							type: 'array',
							description:
								'An array of two-letter ISO country codes representing which countries Checkout should provide as options for shipping locations.',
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
				},
				shipping_options: {
					type: 'array',
					description:
						'The shipping rate options to apply to [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link.',
					items: {
						type: 'object',
						properties: {
							shipping_rate: {
								type: 'string',
								description:
									'The ID of the Shipping Rate to use for this shipping option.',
								maxLength: 5000,
							},
						},
					},
				},
				submit_type: {
					type: 'string',
					description:
						'Describes the type of transaction being performed in order to customize relevant text on the page, such as the submit button. Changing this value will also affect the hostname in the [url](https://docs.stripe.com/api/payment_links/payment_links/object#url) property (example: `donate.stripe.com`).',
					enum: ['auto', 'book', 'donate', 'pay', 'subscribe'],
				},
				subscription_data: {
					type: 'object',
					description:
						'When creating a subscription, the specified configuration data will be used. There must be at least one line item with a recurring price to use `subscription_data`.',
					properties: {
						description: {
							type: 'string',
							description:
								"The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.",
							maxLength: 500,
						},
						invoice_settings: {
							type: 'object',
							description:
								'All invoices will be billed using the specified settings.',
							properties: {
								account_tax_ids: {
									description:
										'The account tax IDs associated with the subscription. Will be set on invoices generated by the subscription.',
									anyOf: [
										{
											type: 'array',
											items: { type: 'string', maxLength: 5000 },
										},
										{ type: 'string', enum: [''] },
									],
								},
								custom_fields: {
									description:
										'A list of up to 4 custom fields to be displayed on the invoice.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['name', 'value'],
												properties: {
													name: {
														type: 'string',
														description:
															'The name of the custom field. This may be up to 40 characters.',
														maxLength: 40,
													},
													value: {
														type: 'string',
														description:
															'The value of the custom field. This may be up to 140 characters.',
														maxLength: 140,
													},
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								description: {
									type: 'string',
									description:
										'An arbitrary string attached to the object. Often useful for displaying to users.',
									maxLength: 500,
								},
								footer: {
									type: 'string',
									description: 'Footer to be displayed on the invoice.',
									maxLength: 5000,
								},
								issuer: {
									type: 'object',
									description:
										'The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.',
									required: ['type'],
									properties: {
										account: {
											type: 'string',
											description:
												'The connected account being referenced when `type` is `account`.',
										},
										type: {
											type: 'string',
											description:
												'Type of the account referenced in the request.',
											enum: ['account', 'self'],
										},
									},
								},
							},
						},
						metadata: {
							type: 'object',
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will declaratively set metadata on [Subscriptions](https://docs.stripe.com/api/subscriptions) generated from this payment link. Unlike object-level metadata, this field is declarative. Updates will clear prior values.',
							additionalProperties: { type: 'string' },
						},
						trial_period_days: {
							type: 'integer',
							description:
								'Integer representing the number of trial period days before the customer is charged for the first time. Has to be at least 1.',
						},
						trial_settings: {
							type: 'object',
							description: 'Settings related to subscription trials.',
							required: ['end_behavior'],
							properties: {
								end_behavior: {
									type: 'object',
									description:
										"Defines how the subscription should behave when the user's free trial ends.",
									required: ['missing_payment_method'],
									properties: {
										missing_payment_method: {
											type: 'string',
											description:
												'Indicates how the subscription should change when the trial ends if the user did not provide a payment method.',
											enum: ['cancel', 'create_invoice', 'pause'],
										},
									},
								},
							},
						},
					},
				},
				tax_id_collection: {
					type: 'object',
					description: 'Controls tax ID collection during checkout.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								'Enable tax ID collection during checkout. Defaults to `false`.',
						},
						required: {
							type: 'string',
							description:
								"Describes whether a tax ID is required during checkout. Defaults to `never`. You can't set this parameter if `ui_mode` is `elements`.",
							enum: ['if_supported', 'never'],
						},
					},
				},
				transfer_data: {
					type: 'object',
					description:
						'The account (if any) the payments will be attributed to for tax reporting, and where funds from each payment will be transferred to.',
					required: ['destination'],
					properties: {
						amount: {
							type: 'integer',
							description:
								'The amount that will be transferred automatically when a charge succeeds.',
						},
						destination: {
							type: 'string',
							description:
								"If specified, successful charges will be attributed to the destination account for tax reporting, and the funds from charges will be transferred to the destination account. The ID of the resulting transfer will be returned on the successful charge's `transfer` field.",
						},
					},
				},
			},
			required: ['line_items'],
		},
		output: { $ref: 'payment_link' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentLinks.get': () => ({
		id: 'paymentLinks.get',
		method: 'GET',
		path: '/v1/payment_links/{payment_link}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['payment_link', 'path', 'payment_link'],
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
				payment_link: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['payment_link'],
		},
		output: { $ref: 'payment_link' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentLinks.list': () => ({
		id: 'paymentLinks.list',
		method: 'GET',
		path: '/v1/payment_links',
		request: 'none',
		response: 'json',
		fields: [
			['active', 'query', 'active'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description:
						'Only return payment links that are active or inactive (e.g., pass `false` to list all inactive payment links).',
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
				data: { type: 'array', items: { $ref: 'payment_link' } },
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
					pattern: '^/v1/payment_links',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentLinks.listLineItems': () => ({
		id: 'paymentLinks.listLineItems',
		method: 'GET',
		path: '/v1/payment_links/{payment_link}/line_items',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['payment_link', 'path', 'payment_link'],
			['starting_after', 'query', 'starting_after'],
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
				payment_link: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['payment_link'],
		},
		output: {
			type: 'object',
			description: '',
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
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentLinks.update': () => ({
		id: 'paymentLinks.update',
		method: 'POST',
		path: '/v1/payment_links/{payment_link}',
		request: 'form',
		response: 'json',
		fields: [
			['payment_link', 'path', 'payment_link'],
			['active', 'body', 'active'],
			['after_completion', 'body', 'after_completion'],
			['allow_promotion_codes', 'body', 'allow_promotion_codes'],
			['application_fee_amount', 'body', 'application_fee_amount'],
			['application_fee_percent', 'body', 'application_fee_percent'],
			['automatic_tax', 'body', 'automatic_tax'],
			['billing_address_collection', 'body', 'billing_address_collection'],
			['consent_collection', 'body', 'consent_collection'],
			['custom_fields', 'body', 'custom_fields'],
			['custom_text', 'body', 'custom_text'],
			['customer_creation', 'body', 'customer_creation'],
			['expand', 'body', 'expand'],
			['inactive_message', 'body', 'inactive_message'],
			['invoice_creation', 'body', 'invoice_creation'],
			['line_items', 'body', 'line_items'],
			['metadata', 'body', 'metadata'],
			['name_collection', 'body', 'name_collection'],
			['on_behalf_of', 'body', 'on_behalf_of'],
			['optional_items', 'body', 'optional_items'],
			['payment_intent_data', 'body', 'payment_intent_data'],
			['payment_method_collection', 'body', 'payment_method_collection'],
			['payment_method_options', 'body', 'payment_method_options'],
			['payment_method_types', 'body', 'payment_method_types'],
			['phone_number_collection', 'body', 'phone_number_collection'],
			['restrictions', 'body', 'restrictions'],
			['shipping_address_collection', 'body', 'shipping_address_collection'],
			['shipping_options', 'body', 'shipping_options'],
			['submit_type', 'body', 'submit_type'],
			['subscription_data', 'body', 'subscription_data'],
			['tax_id_collection', 'body', 'tax_id_collection'],
			['transfer_data', 'body', 'transfer_data'],
		],
		input: {
			type: 'object',
			properties: {
				payment_link: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				active: {
					type: 'boolean',
					description:
						"Whether the payment link's `url` is active. If `false`, customers visiting the URL will be shown a page saying that the link has been deactivated.",
				},
				after_completion: {
					type: 'object',
					description: 'Behavior after the purchase is complete.',
					required: ['type'],
					properties: {
						hosted_confirmation: {
							type: 'object',
							description: 'Configuration when `type=hosted_confirmation`.',
							properties: {
								custom_message: {
									type: 'string',
									description:
										'A custom message to display to the customer after the purchase is complete.',
									maxLength: 500,
								},
							},
						},
						redirect: {
							type: 'object',
							description: 'Configuration when `type=redirect`.',
							required: ['url'],
							properties: {
								url: {
									type: 'string',
									description:
										'The URL the customer will be redirected to after the purchase is complete. You can embed `{CHECKOUT_SESSION_ID}` into the URL to have the `id` of the completed [checkout session](https://docs.stripe.com/api/checkout/sessions/object#checkout_session_object-id) included.',
								},
							},
						},
						type: {
							type: 'string',
							description:
								'The specified behavior after the purchase is complete. Either `redirect` or `hosted_confirmation`.',
							enum: ['hosted_confirmation', 'redirect'],
						},
					},
				},
				allow_promotion_codes: {
					type: 'boolean',
					description: 'Enables user redeemable promotion codes.',
				},
				application_fee_amount: {
					description:
						"The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. Can only be applied when there are no line items with recurring prices.",
					anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
				},
				application_fee_percent: {
					description:
						"A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. There must be at least 1 line item with a recurring price to use this field.",
					anyOf: [{ type: 'number' }, { type: 'string', enum: [''] }],
				},
				automatic_tax: {
					type: 'object',
					description: 'Configuration for automatic tax collection.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								"Set to `true` to [calculate tax automatically](https://docs.stripe.com/tax) using the customer's location. Enabling this parameter causes the payment link to collect any billing address information necessary for tax calculation.",
						},
						liability: {
							type: 'object',
							description:
								"The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.",
							required: ['type'],
							properties: {
								account: {
									type: 'string',
									description:
										'The connected account being referenced when `type` is `account`.',
								},
								type: {
									type: 'string',
									description: 'Type of the account referenced in the request.',
									enum: ['account', 'self'],
								},
							},
						},
					},
				},
				billing_address_collection: {
					type: 'string',
					description:
						"Configuration for collecting the customer's billing address. Defaults to `auto`.",
					enum: ['auto', 'required'],
				},
				consent_collection: {
					type: 'object',
					description:
						'Configure fields to gather active consent from customers.',
					properties: {
						payment_method_reuse_agreement: {
							type: 'object',
							description:
								'Determines the display of payment method reuse agreement text in the UI. If set to `hidden`, it will hide legal text related to the reuse of a payment method.',
							required: ['position'],
							properties: {
								position: {
									type: 'string',
									description:
										"Determines the position and visibility of the payment method reuse agreement in the UI. When set to `auto`, Stripe's defaults will be used. When set to `hidden`, the payment method reuse agreement text will always be hidden in the UI.",
									enum: ['auto', 'hidden'],
								},
							},
						},
						promotions: {
							type: 'string',
							description:
								"If set to `auto`, enables the collection of customer consent for promotional communications. The Checkout Session will determine whether to display an option to opt into promotional communication from the merchant depending on the customer's locale. Only available to US merchants and US customers.",
							enum: ['auto', 'none'],
						},
						terms_of_service: {
							type: 'string',
							description:
								'If set to `required`, it requires customers to check a terms of service checkbox before being able to pay. There must be a valid terms of service URL set in your [Dashboard settings](https://dashboard.stripe.com/settings/public).',
							enum: ['none', 'required'],
						},
					},
				},
				custom_fields: {
					description:
						"Collect additional information from your customer using custom fields. Up to 3 fields are supported. You can't set this parameter if `ui_mode` is `elements`.",
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'object',
								required: ['key', 'label', 'type'],
								properties: {
									dropdown: {
										type: 'object',
										description: 'Configuration for `type=dropdown` fields.',
										required: ['options'],
										properties: {
											default_value: {
												type: 'string',
												description:
													'The value that pre-fills the field on the payment page. Must match a `value` in the `options` array.',
												maxLength: 100,
											},
											options: {
												type: 'array',
												description:
													'The options available for the customer to select. Up to 200 options allowed.',
												items: {
													type: 'object',
													required: ['label', 'value'],
													properties: {
														label: {
															type: 'string',
															description:
																'The label for the option, displayed to the customer. Up to 100 characters.',
															maxLength: 100,
														},
														value: {
															type: 'string',
															description:
																'The value for this option, not displayed to the customer, used by your integration to reconcile the option selected by the customer. Must be unique to this option, alphanumeric, and up to 100 characters.',
															maxLength: 100,
														},
													},
												},
											},
										},
									},
									key: {
										type: 'string',
										description:
											'String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.',
										maxLength: 200,
									},
									label: {
										type: 'object',
										description:
											'The label for the field, displayed to the customer.',
										required: ['custom', 'type'],
										properties: {
											custom: {
												type: 'string',
												description:
													'Custom text for the label, displayed to the customer. Up to 100 characters.',
												maxLength: 100,
											},
											type: {
												type: 'string',
												description: 'The type of the label.',
												enum: ['custom'],
											},
										},
									},
									numeric: {
										type: 'object',
										description: 'Configuration for `type=numeric` fields.',
										properties: {
											default_value: {
												type: 'string',
												description:
													'The value that pre-fills the field on the payment page.',
												maxLength: 255,
											},
											maximum_length: {
												type: 'integer',
												description:
													"The maximum character length constraint for the customer's input.",
											},
											minimum_length: {
												type: 'integer',
												description:
													"The minimum character length requirement for the customer's input.",
											},
										},
									},
									optional: {
										type: 'boolean',
										description:
											'Whether the customer is required to complete the field before completing the Checkout Session. Defaults to `false`.',
									},
									text: {
										type: 'object',
										description: 'Configuration for `type=text` fields.',
										properties: {
											default_value: {
												type: 'string',
												description:
													'The value that pre-fills the field on the payment page.',
												maxLength: 255,
											},
											maximum_length: {
												type: 'integer',
												description:
													"The maximum character length constraint for the customer's input.",
											},
											minimum_length: {
												type: 'integer',
												description:
													"The minimum character length requirement for the customer's input.",
											},
										},
									},
									type: {
										type: 'string',
										description: 'The type of the field.',
										enum: ['dropdown', 'numeric', 'text'],
									},
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				custom_text: {
					type: 'object',
					description:
						"Display additional text for your customers using custom text. You can't set this parameter if `ui_mode` is `elements`.",
					properties: {
						after_submit: {
							description:
								'Custom text that should be displayed after the payment confirmation button.',
							anyOf: [
								{
									type: 'object',
									required: ['message'],
									properties: {
										message: {
											type: 'string',
											description:
												'Text can be up to 1200 characters in length.',
											maxLength: 1200,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						shipping_address: {
							description:
								'Custom text that should be displayed alongside shipping address collection.',
							anyOf: [
								{
									type: 'object',
									required: ['message'],
									properties: {
										message: {
											type: 'string',
											description:
												'Text can be up to 1200 characters in length.',
											maxLength: 1200,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						submit: {
							description:
								'Custom text that should be displayed alongside the payment confirmation button.',
							anyOf: [
								{
									type: 'object',
									required: ['message'],
									properties: {
										message: {
											type: 'string',
											description:
												'Text can be up to 1200 characters in length.',
											maxLength: 1200,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						terms_of_service_acceptance: {
							description:
								'Custom text that should be displayed in place of the default terms of service agreement text.',
							anyOf: [
								{
									type: 'object',
									required: ['message'],
									properties: {
										message: {
											type: 'string',
											description:
												'Text can be up to 1200 characters in length.',
											maxLength: 1200,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				customer_creation: {
					type: 'string',
					description:
						'Configures whether [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link create a [Customer](https://docs.stripe.com/api/customers).',
					enum: ['always', 'if_required'],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				inactive_message: {
					description:
						'The custom message to be displayed to a customer when a payment link is no longer active.',
					anyOf: [
						{ type: 'string', maxLength: 500 },
						{ type: 'string', enum: [''] },
					],
				},
				invoice_creation: {
					type: 'object',
					description:
						'Generate a post-purchase Invoice for one-time payments.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description: 'Whether the feature is enabled',
						},
						invoice_data: {
							type: 'object',
							description: 'Invoice PDF configuration.',
							properties: {
								account_tax_ids: {
									description:
										'The account tax IDs associated with the invoice.',
									anyOf: [
										{
											type: 'array',
											items: { type: 'string', maxLength: 5000 },
										},
										{ type: 'string', enum: [''] },
									],
								},
								custom_fields: {
									description:
										'Default custom fields to be displayed on invoices for this customer.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['name', 'value'],
												properties: {
													name: {
														type: 'string',
														description:
															'The name of the custom field. This may be up to 40 characters.',
														maxLength: 40,
													},
													value: {
														type: 'string',
														description:
															'The value of the custom field. This may be up to 140 characters.',
														maxLength: 140,
													},
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								description: {
									type: 'string',
									description:
										'An arbitrary string attached to the object. Often useful for displaying to users.',
									maxLength: 1500,
								},
								footer: {
									type: 'string',
									description:
										'Default footer to be displayed on invoices for this customer.',
									maxLength: 5000,
								},
								issuer: {
									type: 'object',
									description:
										'The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.',
									required: ['type'],
									properties: {
										account: {
											type: 'string',
											description:
												'The connected account being referenced when `type` is `account`.',
										},
										type: {
											type: 'string',
											description:
												'Type of the account referenced in the request.',
											enum: ['account', 'self'],
										},
									},
								},
								metadata: {
									description:
										'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
									anyOf: [
										{
											type: 'object',
											additionalProperties: { type: 'string' },
										},
										{ type: 'string', enum: [''] },
									],
								},
								rendering_options: {
									description:
										'Default options for invoice PDF rendering for this customer.',
									anyOf: [
										{
											type: 'object',
											properties: {
												amount_tax_display: {
													type: 'string',
													description:
														'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`. `include_inclusive_tax` will include inclusive tax (and exclude exclusive tax) in invoice PDF amounts. `exclude_tax` will exclude all tax (inclusive and exclusive alike) from invoice PDF amounts.',
													enum: ['', 'exclude_tax', 'include_inclusive_tax'],
												},
												template: {
													type: 'string',
													description:
														'ID of the invoice rendering template to use for this invoice.',
													maxLength: 5000,
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
					},
				},
				line_items: {
					type: 'array',
					description:
						'The line items representing what is being sold. Each line item represents an item being sold. Up to 20 line items are supported.',
					items: {
						type: 'object',
						required: ['id'],
						properties: {
							adjustable_quantity: {
								type: 'object',
								description:
									'When set, provides configuration for this item’s quantity to be adjusted by the customer during checkout.',
								required: ['enabled'],
								properties: {
									enabled: {
										type: 'boolean',
										description:
											'Set to true if the quantity can be adjusted to any non-negative Integer.',
									},
									maximum: {
										type: 'integer',
										description:
											'The maximum quantity the customer can purchase. By default this value is 99. You can specify a value up to 999999.',
									},
									minimum: {
										type: 'integer',
										description:
											"The minimum quantity the customer can purchase. By default this value is 0. If there is only one item in the cart then that item's quantity cannot go down to 0.",
									},
								},
							},
							id: {
								type: 'string',
								description:
									'The ID of an existing line item on the payment link.',
								maxLength: 5000,
							},
							quantity: {
								type: 'integer',
								description: 'The quantity of the line item being purchased.',
							},
						},
					},
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`. Metadata associated with this Payment Link will automatically be copied to [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link.',
					additionalProperties: { type: 'string' },
				},
				name_collection: {
					description:
						"Controls settings applied for collecting the customer's name.",
					anyOf: [
						{
							type: 'object',
							properties: {
								business: {
									type: 'object',
									description:
										"Controls settings applied for collecting the customer's business name.",
									required: ['enabled'],
									properties: {
										enabled: {
											type: 'boolean',
											description:
												'Enable business name collection on the payment link. Defaults to `false`.',
										},
										optional: {
											type: 'boolean',
											description:
												'Whether the customer is required to provide their business name before checking out. Defaults to `false`.',
										},
									},
								},
								individual: {
									type: 'object',
									description:
										"Controls settings applied for collecting the customer's individual name.",
									required: ['enabled'],
									properties: {
										enabled: {
											type: 'boolean',
											description:
												'Enable individual name collection on the payment link. Defaults to `false`.',
										},
										optional: {
											type: 'boolean',
											description:
												'Whether the customer is required to provide their full name before checking out. Defaults to `false`.',
										},
									},
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				on_behalf_of: {
					description: 'The account on behalf of which to charge.',
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
				optional_items: {
					description:
						'A list of optional items the customer can add to their order at checkout. Use this parameter to pass one-time or recurring [Prices](https://docs.stripe.com/api/prices). There is a maximum of 10 optional items allowed on a payment link, and the existing limits on the number of line items allowed on a payment link apply to the combined number of line items and optional items. There is a maximum of 20 combined line items and optional items.',
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'object',
								required: ['price', 'quantity'],
								properties: {
									adjustable_quantity: {
										type: 'object',
										description:
											'When set, provides configuration for the customer to adjust the quantity of the line item created when a customer chooses to add this optional item to their order.',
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
													'The maximum quantity of this item the customer can purchase. By default this value is 99.',
											},
											minimum: {
												type: 'integer',
												description:
													'The minimum quantity of this item the customer must purchase, if they choose to purchase it. Because this item is optional, the customer will always be able to remove it from their order, even if the `minimum` configured here is greater than 0. By default this value is 0.',
											},
										},
									},
									price: {
										type: 'string',
										description:
											'The ID of the [Price](https://docs.stripe.com/api/prices) or [Plan](https://docs.stripe.com/api/plans) object.',
										maxLength: 5000,
									},
									quantity: {
										type: 'integer',
										description:
											'The initial quantity of the line item created when a customer chooses to add this optional item to their order.',
									},
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				payment_intent_data: {
					type: 'object',
					description:
						'A subset of parameters to be passed to PaymentIntent creation for Checkout Sessions in `payment` mode.',
					properties: {
						capture_method: {
							type: 'string',
							description:
								"Controls when the funds will be captured from the customer's account.",
							enum: ['', 'automatic', 'automatic_async', 'manual'],
						},
						description: {
							description:
								'An arbitrary string attached to the object. Often useful for displaying to users.',
							anyOf: [
								{ type: 'string', maxLength: 1000 },
								{ type: 'string', enum: [''] },
							],
						},
						metadata: {
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will declaratively set metadata on [Payment Intents](https://docs.stripe.com/api/payment_intents) generated from this payment link. Unlike object-level metadata, this field is declarative. Updates will clear prior values.',
							anyOf: [
								{ type: 'object', additionalProperties: { type: 'string' } },
								{ type: 'string', enum: [''] },
							],
						},
						setup_future_usage: {
							type: 'string',
							description:
								'Indicates that you intend to [make future payments](https://docs.stripe.com/payments/payment-intents#future-usage) with the payment method collected by this Checkout Session. When setting this to `on_session`, Checkout will show a notice to the customer that their payment details will be saved. When setting this to `off_session`, Checkout will show a notice to the customer that their payment details will be saved and used for future payments. If a Customer has been provided or Checkout creates a new Customer,Checkout will attach the payment method to the Customer. If Checkout does not...',
							enum: ['', 'off_session', 'on_session'],
						},
						statement_descriptor: {
							description:
								"Text that appears on the customer's statement as the statement descriptor for a non-card charge. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors). Setting this value for a card charge returns an error. For card charges, set the [statement_descriptor_suffix](https://docs.stripe.com/get-started/account/statement-descriptors#dynamic) instead.",
							anyOf: [
								{ type: 'string', maxLength: 22 },
								{ type: 'string', enum: [''] },
							],
						},
						statement_descriptor_suffix: {
							description:
								"Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement.",
							anyOf: [
								{ type: 'string', maxLength: 22 },
								{ type: 'string', enum: [''] },
							],
						},
						transfer_group: {
							description:
								'A string that identifies the resulting payment as part of a group. See the PaymentIntents [use case for connected accounts](https://docs.stripe.com/connect/separate-charges-and-transfers) for details.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				payment_method_collection: {
					type: 'string',
					description:
						"Specify whether Checkout should collect a payment method. When set to `if_required`, Checkout will not collect a payment method when the total due for the session is 0.This may occur if the Checkout Session includes a free trial or a discount. Can only be set in `subscription` mode. Defaults to `always`. If you'd like information on how to collect a payment method outside of Checkout, read the guide on [configuring subscriptions with a free trial](https://docs.stripe.com/payments/checkout/free-trials).",
					enum: ['always', 'if_required'],
				},
				payment_method_options: {
					description: 'Payment-method-specific configuration.',
					anyOf: [
						{
							type: 'object',
							properties: {
								card: {
									description: 'Configuration for `card` payment methods.',
									anyOf: [
										{
											type: 'object',
											properties: {
												restrictions: {
													description:
														'Restrictions to apply to the card payment method. For example, you can block specific card brands.',
													anyOf: [
														{
															type: 'object',
															properties: {
																brands_blocked: {
																	description:
																		"The card brands to block. If a customer enters or selects a card belonging to a blocked brand, they can't complete the payment.",
																	anyOf: [
																		{
																			type: 'array',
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
																		{ type: 'string', enum: [''] },
																	],
																},
															},
														},
														{ type: 'string', enum: [''] },
													],
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				payment_method_types: {
					description:
						'The list of payment method types that customers can use. Pass an empty string to enable dynamic payment methods that use your [payment method settings](https://dashboard.stripe.com/settings/payment_methods).',
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: [
									'affirm',
									'afterpay_clearpay',
									'alipay',
									'alma',
									'au_becs_debit',
									'bacs_debit',
									'bancontact',
									'billie',
									'bizum',
									'blik',
									'boleto',
									'card',
									'cashapp',
									'eps',
									'fpx',
									'giropay',
									'grabpay',
									'ideal',
									'klarna',
									'konbini',
									'link',
									'mb_way',
									'mobilepay',
									'multibanco',
									'oxxo',
									'p24',
									'pay_by_bank',
									'paynow',
									'paypal',
									'paypay',
									'payto',
									'pix',
									'promptpay',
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
						{ type: 'string', enum: [''] },
					],
				},
				phone_number_collection: {
					type: 'object',
					description:
						'Controls phone number collection settings during checkout. We recommend that you review your privacy policy and check with your legal contacts.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description: 'Set to `true` to enable phone number collection.',
						},
					},
				},
				restrictions: {
					description: 'Settings that restrict the usage of a payment link.',
					anyOf: [
						{
							type: 'object',
							required: ['completed_sessions'],
							properties: {
								completed_sessions: {
									type: 'object',
									description:
										'Configuration for the `completed_sessions` restriction type.',
									required: ['limit'],
									properties: {
										limit: {
											type: 'integer',
											description:
												'The maximum number of checkout sessions that can be completed for the `completed_sessions` restriction to be met.',
										},
									},
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				shipping_address_collection: {
					description:
						"Configuration for collecting the customer's shipping address.",
					anyOf: [
						{
							type: 'object',
							required: ['allowed_countries'],
							properties: {
								allowed_countries: {
									type: 'array',
									description:
										'An array of two-letter ISO country codes representing which countries Checkout should provide as options for shipping locations.',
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
						},
						{ type: 'string', enum: [''] },
					],
				},
				shipping_options: {
					description:
						'The shipping rate options to apply to [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link.',
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'object',
								properties: {
									shipping_rate: {
										type: 'string',
										description:
											'The ID of the Shipping Rate to use for this shipping option.',
										maxLength: 5000,
									},
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				submit_type: {
					type: 'string',
					description:
						'Describes the type of transaction being performed in order to customize relevant text on the page, such as the submit button. Changing this value will also affect the hostname in the [url](https://docs.stripe.com/api/payment_links/payment_links/object#url) property (example: `donate.stripe.com`).',
					enum: ['auto', 'book', 'donate', 'pay', 'subscribe'],
				},
				subscription_data: {
					type: 'object',
					description:
						'When creating a subscription, the specified configuration data will be used. There must be at least one line item with a recurring price to use `subscription_data`.',
					properties: {
						invoice_settings: {
							type: 'object',
							description:
								'All invoices will be billed using the specified settings.',
							properties: {
								account_tax_ids: {
									description:
										'The account tax IDs associated with the subscription. Will be set on invoices generated by the subscription.',
									anyOf: [
										{
											type: 'array',
											items: { type: 'string', maxLength: 5000 },
										},
										{ type: 'string', enum: [''] },
									],
								},
								custom_fields: {
									description:
										'A list of up to 4 custom fields to be displayed on the invoice.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['name', 'value'],
												properties: {
													name: {
														type: 'string',
														description:
															'The name of the custom field. This may be up to 40 characters.',
														maxLength: 40,
													},
													value: {
														type: 'string',
														description:
															'The value of the custom field. This may be up to 140 characters.',
														maxLength: 140,
													},
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								description: {
									type: 'string',
									description:
										'An arbitrary string attached to the object. Often useful for displaying to users.',
									maxLength: 500,
								},
								footer: {
									type: 'string',
									description: 'Footer to be displayed on the invoice.',
									maxLength: 5000,
								},
								issuer: {
									type: 'object',
									description:
										'The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.',
									required: ['type'],
									properties: {
										account: {
											type: 'string',
											description:
												'The connected account being referenced when `type` is `account`.',
										},
										type: {
											type: 'string',
											description:
												'Type of the account referenced in the request.',
											enum: ['account', 'self'],
										},
									},
								},
							},
						},
						metadata: {
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will declaratively set metadata on [Subscriptions](https://docs.stripe.com/api/subscriptions) generated from this payment link. Unlike object-level metadata, this field is declarative. Updates will clear prior values.',
							anyOf: [
								{ type: 'object', additionalProperties: { type: 'string' } },
								{ type: 'string', enum: [''] },
							],
						},
						trial_period_days: {
							description:
								'Integer representing the number of trial period days before the customer is charged for the first time. Has to be at least 1.',
							anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
						},
						trial_settings: {
							description: 'Settings related to subscription trials.',
							anyOf: [
								{
									type: 'object',
									required: ['end_behavior'],
									properties: {
										end_behavior: {
											type: 'object',
											description:
												"Defines how the subscription should behave when the user's free trial ends.",
											required: ['missing_payment_method'],
											properties: {
												missing_payment_method: {
													type: 'string',
													description:
														'Indicates how the subscription should change when the trial ends if the user did not provide a payment method.',
													enum: ['cancel', 'create_invoice', 'pause'],
												},
											},
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				tax_id_collection: {
					type: 'object',
					description: 'Controls tax ID collection during checkout.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								'Enable tax ID collection during checkout. Defaults to `false`.',
						},
						required: {
							type: 'string',
							description:
								"Describes whether a tax ID is required during checkout. Defaults to `never`. You can't set this parameter if `ui_mode` is `elements`.",
							enum: ['if_supported', 'never'],
						},
					},
				},
				transfer_data: {
					description:
						'The account (if any) the payments will be attributed to for tax reporting, and where funds from each payment will be transferred to.',
					anyOf: [
						{
							type: 'object',
							required: ['destination'],
							properties: {
								amount: {
									description:
										'The amount that will be transferred automatically when a charge succeeds.',
									anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
								},
								destination: {
									type: 'string',
									description:
										"If specified, successful charges will be attributed to the destination account for tax reporting, and the funds from charges will be transferred to the destination account. The ID of the resulting transfer will be returned on the successful charge's `transfer` field.",
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['payment_link'],
		},
		output: { $ref: 'payment_link' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethodConfigurations.create': () => ({
		id: 'paymentMethodConfigurations.create',
		method: 'POST',
		path: '/v1/payment_method_configurations',
		request: 'form',
		response: 'json',
		fields: [
			['acss_debit', 'body', 'acss_debit'],
			['affirm', 'body', 'affirm'],
			['afterpay_clearpay', 'body', 'afterpay_clearpay'],
			['alipay', 'body', 'alipay'],
			['alma', 'body', 'alma'],
			['amazon_pay', 'body', 'amazon_pay'],
			['apple_pay', 'body', 'apple_pay'],
			['apple_pay_later', 'body', 'apple_pay_later'],
			['au_becs_debit', 'body', 'au_becs_debit'],
			['bacs_debit', 'body', 'bacs_debit'],
			['bancontact', 'body', 'bancontact'],
			['billie', 'body', 'billie'],
			['bizum', 'body', 'bizum'],
			['blik', 'body', 'blik'],
			['boleto', 'body', 'boleto'],
			['card', 'body', 'card'],
			['cartes_bancaires', 'body', 'cartes_bancaires'],
			['cashapp', 'body', 'cashapp'],
			['crypto', 'body', 'crypto'],
			['customer_balance', 'body', 'customer_balance'],
			['eps', 'body', 'eps'],
			['expand', 'body', 'expand'],
			['fpx', 'body', 'fpx'],
			['fr_meal_voucher_conecs', 'body', 'fr_meal_voucher_conecs'],
			['giropay', 'body', 'giropay'],
			['google_pay', 'body', 'google_pay'],
			['grabpay', 'body', 'grabpay'],
			['ideal', 'body', 'ideal'],
			['jcb', 'body', 'jcb'],
			['kakao_pay', 'body', 'kakao_pay'],
			['klarna', 'body', 'klarna'],
			['konbini', 'body', 'konbini'],
			['kr_card', 'body', 'kr_card'],
			['link', 'body', 'link'],
			['mb_way', 'body', 'mb_way'],
			['mobilepay', 'body', 'mobilepay'],
			['multibanco', 'body', 'multibanco'],
			['name', 'body', 'name'],
			['naver_pay', 'body', 'naver_pay'],
			['nz_bank_account', 'body', 'nz_bank_account'],
			['oxxo', 'body', 'oxxo'],
			['p24', 'body', 'p24'],
			['parent', 'body', 'parent'],
			['pay_by_bank', 'body', 'pay_by_bank'],
			['payco', 'body', 'payco'],
			['paynow', 'body', 'paynow'],
			['paypal', 'body', 'paypal'],
			['paypay', 'body', 'paypay'],
			['payto', 'body', 'payto'],
			['pix', 'body', 'pix'],
			['promptpay', 'body', 'promptpay'],
			['revolut_pay', 'body', 'revolut_pay'],
			['samsung_pay', 'body', 'samsung_pay'],
			['satispay', 'body', 'satispay'],
			['scalapay', 'body', 'scalapay'],
			['sepa_debit', 'body', 'sepa_debit'],
			['sequra', 'body', 'sequra'],
			['sofort', 'body', 'sofort'],
			['sunbit', 'body', 'sunbit'],
			['swish', 'body', 'swish'],
			['twint', 'body', 'twint'],
			['upi', 'body', 'upi'],
			['us_bank_account', 'body', 'us_bank_account'],
			['wechat_pay', 'body', 'wechat_pay'],
			['zip', 'body', 'zip'],
		],
		input: {
			type: 'object',
			properties: {
				acss_debit: {
					type: 'object',
					description:
						'Canadian pre-authorized debit payments, check this [page](https://docs.stripe.com/payments/acss-debit) for more details like country availability.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				affirm: {
					type: 'object',
					description:
						'[Affirm](https://www.affirm.com/) gives your customers a way to split purchases over a series of payments. Depending on the purchase, they can pay with four interest-free payments (Split Pay) or pay over a longer term (Installments), which might include interest. Check this [page](https://docs.stripe.com/payments/affirm) for more details like country availability.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				afterpay_clearpay: {
					type: 'object',
					description:
						'Afterpay gives your customers a way to pay for purchases in installments, check this [page](https://docs.stripe.com/payments/afterpay-clearpay) for more details like country availability. Afterpay is particularly popular among businesses selling fashion, beauty, and sports products.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				alipay: {
					type: 'object',
					description:
						"Alipay is a digital wallet in China that has more than a billion active users worldwide. Alipay users can pay on the web or on a mobile device using login credentials or their Alipay app. Alipay has a low dispute rate and reduces fraud by authenticating payments using the customer's login credentials. Check this [page](https://docs.stripe.com/payments/alipay) for more details.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				alma: {
					type: 'object',
					description:
						'Alma is a Buy Now, Pay Later payment method that offers customers the ability to pay in 2, 3, or 4 installments.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				amazon_pay: {
					type: 'object',
					description:
						'Amazon Pay is a wallet payment method that lets your customers check out the same way as on Amazon.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				apple_pay: {
					type: 'object',
					description:
						'Stripe users can accept [Apple Pay](https://stripe.com/payments/apple-pay) in iOS applications in iOS 9 and later, and on the web in Safari starting with iOS 10 or macOS Sierra. There are no additional fees to process Apple Pay payments, and the [pricing](https://stripe.com/pricing) is the same as other card transactions. Check this [page](https://docs.stripe.com/apple-pay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				apple_pay_later: {
					type: 'object',
					description:
						'Apple Pay Later, a payment method for customers to buy now and pay later, gives your customers a way to split purchases into four installments across six weeks.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				au_becs_debit: {
					type: 'object',
					description:
						'Stripe users in Australia can accept Bulk Electronic Clearing System (BECS) direct debit payments from customers with an Australian bank account. Check this [page](https://docs.stripe.com/payments/au-becs-debit) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				bacs_debit: {
					type: 'object',
					description:
						'Stripe users in the UK can accept Bacs Direct Debit payments from customers with a UK bank account, check this [page](https://docs.stripe.com/payments/payment-methods/bacs-debit) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				bancontact: {
					type: 'object',
					description:
						'Bancontact is the most popular online payment method in Belgium, with over 15 million cards in circulation. [Customers](https://docs.stripe.com/api/customers) use a Bancontact card or mobile app linked to a Belgian bank account to make online payments that are secure, guaranteed, and confirmed immediately. Check this [page](https://docs.stripe.com/payments/bancontact) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				billie: {
					type: 'object',
					description:
						'Billie is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that offers businesses Pay by Invoice where they offer payment terms ranging from 7-120 days. Customers are redirected from your website or app, authorize the payment with Billie, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				bizum: {
					type: 'object',
					description:
						'To enable Bizum, buyers need a Spanish IBAN from a bank connected to Bizum. Within their banking app, they can enable Bizum and link their mobile number to their IBAN.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				blik: {
					type: 'object',
					description:
						'BLIK is a [single use](https://docs.stripe.com/payments/payment-methods#usage) payment method that requires customers to authenticate their payments. When customers want to pay online using BLIK, they request a six-digit code from their banking application and enter it into the payment collection form. Check this [page](https://docs.stripe.com/payments/blik) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				boleto: {
					type: 'object',
					description:
						'Boleto is an official (regulated by the Central Bank of Brazil) payment method in Brazil. Check this [page](https://docs.stripe.com/payments/boleto) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				card: {
					type: 'object',
					description:
						'Cards are a popular way for consumers and businesses to pay online or in person. Stripe supports global and local card networks.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				cartes_bancaires: {
					type: 'object',
					description:
						"Cartes Bancaires is France's local card network. More than 95% of these cards are co-branded with either Visa or Mastercard, meaning you can process these cards over either Cartes Bancaires or the Visa or Mastercard networks. Check this [page](https://docs.stripe.com/payments/cartes-bancaires) for more details.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				cashapp: {
					type: 'object',
					description:
						'Cash App is a popular consumer app in the US that allows customers to bank, invest, send, and receive money using their digital wallet. Check this [page](https://docs.stripe.com/payments/cash-app-pay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				crypto: {
					type: 'object',
					description:
						'[Stablecoin payments](https://docs.stripe.com/payments/stablecoin-payments) enable customers to pay in stablecoins like USDC from 100s of wallets including Phantom and Metamask.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				customer_balance: {
					type: 'object',
					description:
						'Uses a customer’s [cash balance](https://docs.stripe.com/payments/customer-balance) for the payment. The cash balance can be funded via a bank transfer. Check this [page](https://docs.stripe.com/payments/bank-transfers) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				eps: {
					type: 'object',
					description:
						'EPS is an Austria-based payment method that allows customers to complete transactions online using their bank credentials. EPS is supported by all Austrian banks and is accepted by over 80% of Austrian online retailers. Check this [page](https://docs.stripe.com/payments/eps) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				fpx: {
					type: 'object',
					description:
						'Financial Process Exchange (FPX) is a Malaysia-based payment method that allows customers to complete transactions online using their bank credentials. Bank Negara Malaysia (BNM), the Central Bank of Malaysia, and eleven other major Malaysian financial institutions are members of the PayNet Group, which owns and operates FPX. It is one of the most popular online payment methods in Malaysia, with nearly 90 million transactions in 2018 according to BNM. Check this [page](https://docs.stripe.com/payments/fpx) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				fr_meal_voucher_conecs: {
					type: 'object',
					description:
						'Meal vouchers in France, or “titres-restaurant”, is a local benefits program commonly offered by employers for their employees to purchase prepared food and beverages on working days. Check this [page](https://docs.stripe.com/payments/meal-vouchers/fr-meal-vouchers) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				giropay: {
					type: 'object',
					description:
						'giropay is a German payment method based on online banking, introduced in 2006. It allows customers to complete transactions online using their online banking environment, with funds debited from their bank account. Depending on their bank, customers confirm payments on giropay using a second factor of authentication or a PIN. giropay accounts for 10% of online checkouts in Germany. Check this [page](https://docs.stripe.com/payments/giropay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				google_pay: {
					type: 'object',
					description:
						"Google Pay allows customers to make payments in your app or website using any credit or debit card saved to their Google Account, including those from Google Play, YouTube, Chrome, or an Android device. Use the Google Pay API to request any credit or debit card stored in your customer's Google account. Check this [page](https://docs.stripe.com/google-pay) for more details.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				grabpay: {
					type: 'object',
					description:
						'GrabPay is a payment method developed by [Grab](https://www.grab.com/sg/consumer/finance/pay/). GrabPay is a digital wallet - customers maintain a balance in their wallets that they pay out with. Check this [page](https://docs.stripe.com/payments/grabpay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				ideal: {
					type: 'object',
					description:
						'iDEAL is a Netherlands-based payment method that allows customers to complete transactions online using their bank credentials. All major Dutch banks are members of Currence, the scheme that operates iDEAL, making it the most popular online payment method in the Netherlands with a share of online transactions close to 55%. Check this [page](https://docs.stripe.com/payments/ideal) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				jcb: {
					type: 'object',
					description:
						'JCB is a credit card company based in Japan. JCB is currently available in Japan to businesses approved by JCB, and available to all businesses in Australia, Canada, Hong Kong, Japan, New Zealand, Singapore, Switzerland, United Kingdom, United States, and all countries in the European Economic Area except Iceland. Check this [page](https://support.stripe.com/questions/accepting-japan-credit-bureau-%28jcb%29-payments) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				kakao_pay: {
					type: 'object',
					description:
						'Kakao Pay is a popular local wallet available in South Korea.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				klarna: {
					type: 'object',
					description:
						"Klarna gives customers a range of [payment options](https://docs.stripe.com/payments/klarna#payment-options) during checkout. Available payment options vary depending on the customer's billing address and the transaction amount. These payment options make it convenient for customers to purchase items in all price ranges. Check this [page](https://docs.stripe.com/payments/klarna) for more details.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				konbini: {
					type: 'object',
					description:
						'Konbini allows customers in Japan to pay for bills and online purchases at convenience stores with cash. Check this [page](https://docs.stripe.com/payments/konbini) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				kr_card: {
					type: 'object',
					description:
						'Korean cards let users pay using locally issued cards from South Korea.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				link: {
					type: 'object',
					description:
						'[Link](https://docs.stripe.com/payments/link) is a payment method network. With Link, users save their payment details once, then reuse that information to pay with one click for any business on the network.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				mb_way: {
					type: 'object',
					description:
						'MB WAY is the most popular wallet in Portugal. After entering their phone number in your checkout, customers approve the payment directly in their MB WAY app. Check this [page](https://docs.stripe.com/payments/mb-way) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				mobilepay: {
					type: 'object',
					description:
						'MobilePay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) card wallet payment method used in Denmark and Finland. It allows customers to [authenticate and approve](https://docs.stripe.com/payments/payment-methods#customer-actions) payments using the MobilePay app. Check this [page](https://docs.stripe.com/payments/mobilepay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				multibanco: {
					type: 'object',
					description:
						'Stripe users in Europe and the United States can accept Multibanco payments from customers in Portugal using [Sources](https://stripe.com/docs/sources)—a single integration path for creating payments using any supported method.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				name: {
					type: 'string',
					description: 'Configuration name.',
					maxLength: 100,
				},
				naver_pay: {
					type: 'object',
					description:
						'Naver Pay is a popular local wallet available in South Korea.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				nz_bank_account: {
					type: 'object',
					description:
						'Stripe users in New Zealand can accept Bulk Electronic Clearing System (BECS) direct debit payments from customers with a New Zeland bank account. Check this [page](https://docs.stripe.com/payments/nz-bank-account) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				oxxo: {
					type: 'object',
					description:
						'OXXO is a Mexican chain of convenience stores with thousands of locations across Latin America and represents nearly 20% of online transactions in Mexico. OXXO allows customers to pay bills and online purchases in-store with cash. Check this [page](https://docs.stripe.com/payments/oxxo) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				p24: {
					type: 'object',
					description:
						'Przelewy24 is a Poland-based payment method aggregator that allows customers to complete transactions online using bank transfers and other methods. Bank transfers account for 30% of online payments in Poland and Przelewy24 provides a way for customers to pay with over 165 banks. Check this [page](https://docs.stripe.com/payments/p24) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				parent: {
					type: 'string',
					description:
						"Configuration's parent configuration. Specify to create a child configuration.",
					maxLength: 100,
				},
				pay_by_bank: {
					type: 'object',
					description:
						'Pay by bank is a redirect payment method backed by bank transfers. A customer is redirected to their bank to authorize a bank transfer for a given amount. This removes a lot of the error risks inherent in waiting for the customer to initiate a transfer themselves, and is less expensive than card payments.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				payco: {
					type: 'object',
					description:
						'PAYCO is a [single-use](https://docs.stripe.com/payments/payment-methods#usage local wallet available in South Korea.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				paynow: {
					type: 'object',
					description:
						'PayNow is a Singapore-based payment method that allows customers to make a payment using their preferred app from participating banks and participating non-bank financial institutions. Check this [page](https://docs.stripe.com/payments/paynow) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				paypal: {
					type: 'object',
					description:
						'PayPal, a digital wallet popular with customers in Europe, allows your customers worldwide to pay using their PayPal account. Check this [page](https://docs.stripe.com/payments/paypal) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				paypay: {
					type: 'object',
					description:
						'Customers can pay with PayPay online or using the PayPay app.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				payto: {
					type: 'object',
					description:
						'PayTo is a [real-time](https://docs.stripe.com/payments/real-time) payment method that enables customers in Australia to pay by providing their bank account details. Customers must accept a mandate authorizing you to debit their account. Check this [page](https://docs.stripe.com/payments/payto) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				pix: {
					type: 'object',
					description:
						'Pix is a payment method popular in Brazil. When paying with Pix, customers authenticate and approve payments by scanning a QR code in their preferred banking app. Check this [page](https://docs.stripe.com/payments/pix) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				promptpay: {
					type: 'object',
					description:
						'PromptPay is a Thailand-based payment method that allows customers to make a payment using their preferred app from participating banks. Check this [page](https://docs.stripe.com/payments/promptpay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				revolut_pay: {
					type: 'object',
					description:
						'Revolut Pay, developed by Revolut, a global finance app, is a digital wallet payment method. Revolut Pay uses the customer’s stored balance or cards to fund the payment, and offers the option for non-Revolut customers to save their details after their first purchase.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				samsung_pay: {
					type: 'object',
					description:
						'Samsung Pay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage local wallet available in South Korea.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				satispay: {
					type: 'object',
					description:
						'Satispay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method where customers are required to [authenticate](https://docs.stripe.com/payments/payment-methods#customer-actions) their payment. Customers pay by being redirected from your website or app, authorizing the payment with Satispay, then returning to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				scalapay: {
					type: 'object',
					description:
						'Scalapay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that lets customers pay in 3 or 4 installments. Customers are redirected from your website or app, authorize the payment with Scalapay, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				sepa_debit: {
					type: 'object',
					description:
						'The [Single Euro Payments Area (SEPA)](https://en.wikipedia.org/wiki/Single_Euro_Payments_Area) is an initiative of the European Union to simplify payments within and across member countries. SEPA established and enforced banking standards to allow for the direct debiting of every EUR-denominated bank account within the SEPA region, check this [page](https://docs.stripe.com/payments/sepa-debit) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				sequra: {
					type: 'object',
					description:
						'SeQura is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that offers customers payment terms ranging from 7-120 days. Customers are redirected from your website or app, authorize the payment with SeQura, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				sofort: {
					type: 'object',
					description:
						'Stripe users in Europe and the United States can use the [Payment Intents API](https://stripe.com/docs/payments/payment-intents)—a single integration path for creating payments using any supported method—to accept [Sofort](https://www.sofort.com/) payments from customers. Check this [page](https://docs.stripe.com/payments/sofort) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				sunbit: {
					type: 'object',
					description:
						'Sunbit is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method where customers choose to pay in 3, 6, or 12 installments. Customers are redirected from your website or app, authorize the payment with Sunbit, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				swish: {
					type: 'object',
					description:
						'Swish is a [real-time](https://docs.stripe.com/payments/real-time) payment method popular in Sweden. It allows customers to [authenticate and approve](https://docs.stripe.com/payments/payment-methods#customer-actions) payments using the Swish mobile app and the Swedish BankID mobile app. Check this [page](https://docs.stripe.com/payments/swish) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				twint: {
					type: 'object',
					description:
						'Twint is a payment method popular in Switzerland. It allows customers to pay using their mobile phone. Check this [page](https://docs.stripe.com/payments/twint) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				upi: {
					type: 'object',
					description:
						"Unified Payment Interface (UPI) is India's leading payment method with exponential growth since it launched in 2016.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				us_bank_account: {
					type: 'object',
					description:
						'Stripe users in the United States can accept ACH direct debit payments from customers with a US bank account using the Automated Clearing House (ACH) payments system operated by Nacha. Check this [page](https://docs.stripe.com/payments/ach-direct-debit) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				wechat_pay: {
					type: 'object',
					description:
						"WeChat, owned by Tencent, is China's leading mobile app with over 1 billion monthly active users. Chinese consumers can use WeChat Pay to pay for goods and services inside of businesses' apps and websites. WeChat Pay users buy most frequently in gaming, e-commerce, travel, online education, and food/nutrition. Check this [page](https://docs.stripe.com/payments/wechat-pay) for more details.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				zip: {
					type: 'object',
					description:
						'Zip gives your customers a way to split purchases over a series of payments. Check this [page](https://docs.stripe.com/payments/zip) for more details like country availability.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
			},
			required: [],
		},
		output: { $ref: 'payment_method_configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethodConfigurations.get': () => ({
		id: 'paymentMethodConfigurations.get',
		method: 'GET',
		path: '/v1/payment_method_configurations/{configuration}',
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
		output: { $ref: 'payment_method_configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethodConfigurations.list': () => ({
		id: 'paymentMethodConfigurations.list',
		method: 'GET',
		path: '/v1/payment_method_configurations',
		request: 'none',
		response: 'json',
		fields: [
			['active', 'query', 'active'],
			['application', 'query', 'application'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description: 'Whether the configuration is active.',
				},
				application: {
					anyOf: [
						{ type: 'string', maxLength: 100 },
						{ type: 'string', enum: [''] },
					],
					description: 'The Connect application to filter by.',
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
					items: { $ref: 'payment_method_configuration' },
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
					pattern: '^/v1/payment_method_configurations',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
