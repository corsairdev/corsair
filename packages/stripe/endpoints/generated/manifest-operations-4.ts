// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData4: Record<string, () => unknown> = {
	'checkout.sessions.update': () => ({
		id: 'checkout.sessions.update',
		method: 'POST',
		path: '/v1/checkout/sessions/{session}',
		request: 'form',
		response: 'json',
		fields: [
			['session', 'path', 'session'],
			['collected_information', 'body', 'collected_information'],
			['expand', 'body', 'expand'],
			['line_items', 'body', 'line_items'],
			['metadata', 'body', 'metadata'],
			['payment_intent_data', 'body', 'payment_intent_data'],
			['shipping_options', 'body', 'shipping_options'],
		],
		input: {
			type: 'object',
			properties: {
				session: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				collected_information: {
					type: 'object',
					description:
						'Information about the customer collected within the Checkout Session. Can only be set when updating `embedded_page` or `elements` sessions.',
					properties: {
						shipping_details: {
							type: 'object',
							description: 'The shipping details to apply to this Session.',
							required: ['address', 'name'],
							properties: {
								address: {
									type: 'object',
									description: 'The address of the customer',
									required: ['country', 'line1'],
									properties: {
										city: {
											type: 'string',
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
											description:
												'Address line 1, such as the street, PO Box, or company name.',
											maxLength: 5000,
										},
										line2: {
											type: 'string',
											description:
												'Address line 2, such as the apartment, suite, unit, or building.',
											maxLength: 5000,
										},
										postal_code: {
											type: 'string',
											description: 'ZIP or postal code.',
											maxLength: 5000,
										},
										state: {
											type: 'string',
											description:
												'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
											maxLength: 5000,
										},
									},
								},
								name: {
									type: 'string',
									description: 'The name of customer',
									maxLength: 255,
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
				line_items: {
					type: 'array',
					description:
						"A list of items the customer is purchasing. When updating line items, you must retransmit the entire array of line items. To retain an existing line item, specify its `id`. To update an existing line item, specify its `id` along with the new values of the fields to update. To add a new line item, specify one of `price` or `price_data` and `quantity`. To remove an existing line item, omit the line item's ID from the retransmitted array. To reorder a line item, specify it at the desired position in the retransmitted array.",
					items: {
						type: 'object',
						properties: {
							adjustable_quantity: {
								type: 'object',
								description:
									'When set, provides configuration for this item’s quantity to be adjusted by the customer during Checkout.',
								required: ['enabled'],
								properties: {
									enabled: {
										type: 'boolean',
										description:
											'Set to true if the quantity can be adjusted to any positive integer. Setting to false will remove any previously specified constraints on quantity.',
									},
									maximum: {
										type: 'integer',
										description:
											'The maximum quantity the customer can purchase for the Checkout Session. By default this value is 99. You can specify a value up to 999999.',
									},
									minimum: {
										type: 'integer',
										description:
											'The minimum quantity the customer must purchase for the Checkout Session. By default this value is 0.',
									},
								},
							},
							id: {
								type: 'string',
								description: 'ID of an existing line item.',
								maxLength: 5000,
							},
							metadata: {
								description:
									'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
								anyOf: [
									{ type: 'object', additionalProperties: { type: 'string' } },
									{ type: 'string', enum: [''] },
								],
							},
							price: {
								type: 'string',
								description:
									'The ID of the [Price](https://docs.stripe.com/api/prices). One of `price` or `price_data` is required when creating a new line item.',
								maxLength: 5000,
							},
							price_data: {
								type: 'object',
								description:
									"Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline, for [dynamic pricing](https://docs.stripe.com/products-prices/how-products-and-prices-work#inline-pricing) when the amount isn't known ahead of time. One of `price` or `price_data` is required when creating a new line item.",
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
								description:
									'The quantity of the line item being purchased. Quantity should not be defined when `recurring.usage_type=metered`.',
							},
							tax_rates: {
								description:
									'The [tax rates](https://docs.stripe.com/api/tax_rates) which apply to this line item.',
								anyOf: [
									{ type: 'array', items: { type: 'string', maxLength: 5000 } },
									{ type: 'string', enum: [''] },
								],
							},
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
				payment_intent_data: {
					type: 'object',
					description:
						"A subset of parameters to apply to the PaymentIntent for Checkout Sessions in `payment` mode. You can only update these parameters when `ui_mode` is `elements` and while the session is active. If the PaymentIntent requires customer action or confirmation, updating these parameters abandons the current payment attempt and returns the PaymentIntent to `requires_payment_method`. You can't update these parameters after the PaymentIntent begins processing, requires capture, succeeds, or is canceled.",
					properties: {
						description: {
							description:
								'An arbitrary string attached to the object. Often useful for displaying to users. Pass an empty string to clear a previously configured value.',
							anyOf: [
								{ type: 'string', maxLength: 1000 },
								{ type: 'string', enum: [''] },
							],
						},
						metadata: {
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
							anyOf: [
								{ type: 'object', additionalProperties: { type: 'string' } },
								{ type: 'string', enum: [''] },
							],
						},
						setup_future_usage: {
							type: 'string',
							description:
								'Indicates that you intend to [make future payments](https://docs.stripe.com/payments/payment-intents#future-usage) with the payment method collected by this Checkout Session. When setting this to `on_session`, Checkout will show a notice to the customer that their payment details will be saved. When setting this to `off_session`, Checkout will show a notice to the customer that their payment details will be saved and used for future payments. If a Customer has been provided or Checkout creates a new Customer, Checkout will attach the payment method to the Customer. If Checkout does not...',
							enum: ['', 'off_session', 'on_session'],
						},
						statement_descriptor: {
							description:
								"Text that appears on the customer's statement as the statement descriptor for a non-card charge. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors). Setting this value for a card charge returns an error. For card charges, set the [statement_descriptor_suffix](https://docs.stripe.com/get-started/account/statement-descriptors#dynamic) instead. Pass an empty string to clear a previously configured value.",
							anyOf: [
								{ type: 'string', maxLength: 22 },
								{ type: 'string', enum: [''] },
							],
						},
						statement_descriptor_suffix: {
							description:
								"Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement. Pass an empty string to clear a previously configured value.",
							anyOf: [
								{ type: 'string', maxLength: 22 },
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				shipping_options: {
					description:
						'The shipping rate options to apply to this Session. Up to a maximum of 5.',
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
									shipping_rate_data: {
										type: 'object',
										description:
											'Parameters to be passed to Shipping Rate creation for this shipping option.',
										required: ['display_name'],
										properties: {
											delivery_estimate: {
												type: 'object',
												description:
													'The estimated range for how long shipping will take, meant to be displayable to the customer. This will appear on CheckoutSessions.',
												properties: {
													maximum: {
														type: 'object',
														description:
															'The upper bound of the estimated range. If empty, represents no upper bound i.e., infinite.',
														required: ['unit', 'value'],
														properties: {
															unit: {
																type: 'string',
																description: 'A unit of time.',
																enum: [
																	'business_day',
																	'day',
																	'hour',
																	'month',
																	'week',
																],
															},
															value: {
																type: 'integer',
																description: 'Must be greater than 0.',
															},
														},
													},
													minimum: {
														type: 'object',
														description:
															'The lower bound of the estimated range. If empty, represents no lower bound.',
														required: ['unit', 'value'],
														properties: {
															unit: {
																type: 'string',
																description: 'A unit of time.',
																enum: [
																	'business_day',
																	'day',
																	'hour',
																	'month',
																	'week',
																],
															},
															value: {
																type: 'integer',
																description: 'Must be greater than 0.',
															},
														},
													},
												},
											},
											display_name: {
												type: 'string',
												description:
													'The name of the shipping rate, meant to be displayable to the customer. This will appear on CheckoutSessions.',
												maxLength: 100,
											},
											fixed_amount: {
												type: 'object',
												description:
													'Describes a fixed amount to charge for shipping. Must be present if type is `fixed_amount`.',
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
														additionalProperties: {
															type: 'object',
															required: ['amount'],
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
																	enum: [
																		'exclusive',
																		'inclusive',
																		'unspecified',
																	],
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
											tax_behavior: {
												type: 'string',
												description:
													'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.',
												enum: ['exclusive', 'inclusive', 'unspecified'],
											},
											tax_code: {
												type: 'string',
												description:
													'A [tax code](https://docs.stripe.com/tax/tax-categories) ID. The Shipping tax code is `txcd_92010001`.',
											},
											type: {
												type: 'string',
												description:
													'The type of calculation to use on the shipping rate.',
												enum: ['fixed_amount'],
											},
										},
									},
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['session'],
		},
		output: { $ref: 'checkout.session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'climate.orders.cancel': () => ({
		id: 'climate.orders.cancel',
		method: 'POST',
		path: '/v1/climate/orders/{order}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['order', 'path', 'order'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				order: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier of the order.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['order'],
		},
		output: { $ref: 'climate.order' },
		empty: false,
		bodyAlternatives: [],
	}),
	'climate.orders.create': () => ({
		id: 'climate.orders.create',
		method: 'POST',
		path: '/v1/climate/orders',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['beneficiary', 'body', 'beneficiary'],
			['currency', 'body', 'currency'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['metric_tons', 'body', 'metric_tons'],
			['product', 'body', 'product'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description:
						'Requested amount of carbon removal units. Either this or `metric_tons` must be specified.',
				},
				beneficiary: {
					type: 'object',
					description:
						'Publicly sharable reference for the end beneficiary of carbon removal. Assumed to be the Stripe account if not set.',
					required: ['public_name'],
					properties: {
						public_name: {
							type: 'string',
							description:
								'Publicly displayable name for the end beneficiary of carbon removal.',
							maxLength: 5000,
						},
					},
				},
				currency: {
					type: 'string',
					description:
						"Request currency for the order as a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a supported [settlement currency for your account](https://stripe.com/docs/currencies). If omitted, the account's default currency will be used.",
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				metric_tons: {
					type: 'string',
					format: 'decimal',
					description:
						'Requested number of tons for the order. Either this or `amount` must be specified.',
				},
				product: {
					type: 'string',
					description: 'Unique identifier of the Climate product.',
					maxLength: 5000,
				},
			},
			required: ['product'],
		},
		output: { $ref: 'climate.order' },
		empty: false,
		bodyAlternatives: [],
	}),
	'climate.orders.get': () => ({
		id: 'climate.orders.get',
		method: 'GET',
		path: '/v1/climate/orders/{order}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['order', 'path', 'order'],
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
				order: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier of the order.',
				},
			},
			required: ['order'],
		},
		output: { $ref: 'climate.order' },
		empty: false,
		bodyAlternatives: [],
	}),
	'climate.orders.list': () => ({
		id: 'climate.orders.list',
		method: 'GET',
		path: '/v1/climate/orders',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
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
				data: { type: 'array', items: { $ref: 'climate.order' } },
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
					pattern: '^/v1/climate/orders',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'climate.orders.update': () => ({
		id: 'climate.orders.update',
		method: 'POST',
		path: '/v1/climate/orders/{order}',
		request: 'form',
		response: 'json',
		fields: [
			['order', 'path', 'order'],
			['beneficiary', 'body', 'beneficiary'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				order: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier of the order.',
				},
				beneficiary: {
					description:
						'Publicly sharable reference for the end beneficiary of carbon removal. Assumed to be the Stripe account if not set.',
					anyOf: [
						{
							type: 'object',
							required: ['public_name'],
							properties: {
								public_name: {
									description:
										'Publicly displayable name for the end beneficiary of carbon removal.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
			},
			required: ['order'],
		},
		output: { $ref: 'climate.order' },
		empty: false,
		bodyAlternatives: [],
	}),
	'climate.products.get': () => ({
		id: 'climate.products.get',
		method: 'GET',
		path: '/v1/climate/products/{product}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['product', 'path', 'product'],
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
				product: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['product'],
		},
		output: { $ref: 'climate.product' },
		empty: false,
		bodyAlternatives: [],
	}),
	'climate.products.list': () => ({
		id: 'climate.products.list',
		method: 'GET',
		path: '/v1/climate/products',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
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
				data: { type: 'array', items: { $ref: 'climate.product' } },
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
					pattern: '^/v1/climate/products',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'climate.suppliers.get': () => ({
		id: 'climate.suppliers.get',
		method: 'GET',
		path: '/v1/climate/suppliers/{supplier}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['supplier', 'path', 'supplier'],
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
				supplier: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['supplier'],
		},
		output: { $ref: 'climate.supplier' },
		empty: false,
		bodyAlternatives: [],
	}),
	'climate.suppliers.list': () => ({
		id: 'climate.suppliers.list',
		method: 'GET',
		path: '/v1/climate/suppliers',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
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
				data: { type: 'array', items: { $ref: 'climate.supplier' } },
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
					pattern: '^/v1/climate/suppliers',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'confirmationTokens.get': () => ({
		id: 'confirmationTokens.get',
		method: 'GET',
		path: '/v1/confirmation_tokens/{confirmation_token}',
		request: 'none',
		response: 'json',
		fields: [
			['confirmation_token', 'path', 'confirmation_token'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				confirmation_token: {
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
			required: ['confirmation_token'],
		},
		output: { $ref: 'confirmation_token' },
		empty: false,
		bodyAlternatives: [],
	}),
	'countrySpecs.get': () => ({
		id: 'countrySpecs.get',
		method: 'GET',
		path: '/v1/country_specs/{country}',
		request: 'none',
		response: 'json',
		fields: [
			['country', 'path', 'country'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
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
			required: ['country'],
		},
		output: { $ref: 'country_spec' },
		empty: false,
		bodyAlternatives: [],
	}),
	'countrySpecs.list': () => ({
		id: 'countrySpecs.list',
		method: 'GET',
		path: '/v1/country_specs',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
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
				data: { type: 'array', items: { $ref: 'country_spec' } },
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
					pattern: '^/v1/country_specs',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'coupons.delete': () => ({
		id: 'coupons.delete',
		method: 'DELETE',
		path: '/v1/coupons/{coupon}',
		request: 'none',
		response: 'json',
		fields: [['coupon', 'path', 'coupon']],
		input: {
			type: 'object',
			properties: {
				coupon: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['coupon'],
		},
		output: { $ref: 'deleted_coupon' },
		empty: false,
		bodyAlternatives: [],
	}),
	'coupons.get': () => ({
		id: 'coupons.get',
		method: 'GET',
		path: '/v1/coupons/{coupon}',
		request: 'none',
		response: 'json',
		fields: [
			['coupon', 'path', 'coupon'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				coupon: {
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
			required: ['coupon'],
		},
		output: { $ref: 'coupon' },
		empty: false,
		bodyAlternatives: [],
	}),
	'coupons.update': () => ({
		id: 'coupons.update',
		method: 'POST',
		path: '/v1/coupons/{coupon}',
		request: 'form',
		response: 'json',
		fields: [
			['coupon', 'path', 'coupon'],
			['currency_options', 'body', 'currency_options'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				coupon: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				currency_options: {
					type: 'object',
					description:
						'Coupons defined in each available currency option (only supported if the coupon is amount-based). Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).',
					additionalProperties: {
						type: 'object',
						required: ['amount_off'],
						properties: {
							amount_off: {
								type: 'integer',
								description:
									'A positive integer representing the amount to subtract from an invoice total.',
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
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				name: {
					type: 'string',
					description:
						'Name of the coupon displayed to customers on, for instance invoices, or receipts. By default the `id` is shown if `name` is not set.',
					maxLength: 40,
				},
			},
			required: ['coupon'],
		},
		output: { $ref: 'coupon' },
		empty: false,
		bodyAlternatives: [],
	}),
	'creditNotes.create': () => ({
		id: 'creditNotes.create',
		method: 'POST',
		path: '/v1/credit_notes',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['credit_amount', 'body', 'credit_amount'],
			['effective_at', 'body', 'effective_at'],
			['email_type', 'body', 'email_type'],
			['expand', 'body', 'expand'],
			['invoice', 'body', 'invoice'],
			['lines', 'body', 'lines'],
			['memo', 'body', 'memo'],
			['metadata', 'body', 'metadata'],
			['out_of_band_amount', 'body', 'out_of_band_amount'],
			['reason', 'body', 'reason'],
			['refund_amount', 'body', 'refund_amount'],
			['refunds', 'body', 'refunds'],
			['shipping_cost', 'body', 'shipping_cost'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description:
						'The integer amount in cents (or local equivalent) representing the total amount of the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.',
				},
				credit_amount: {
					type: 'integer',
					description:
						"The integer amount in cents (or local equivalent) representing the amount to credit the customer's balance, which will be automatically applied to their next invoice.",
				},
				effective_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						"The date when this credit note is in effect. Same as `created` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the credit note PDF.",
				},
				email_type: {
					type: 'string',
					description:
						'Type of email to send to the customer, one of `credit_note` or `none` and the default is `credit_note`.',
					enum: ['credit_note', 'none'],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				invoice: {
					type: 'string',
					description: 'ID of the invoice.',
					maxLength: 5000,
				},
				lines: {
					type: 'array',
					description:
						'Line items that make up the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.',
					items: {
						type: 'object',
						required: ['type'],
						properties: {
							amount: {
								type: 'integer',
								description:
									'The line item amount to credit. Only valid when `type` is `invoice_line_item`. If invoice is set up with `automatic_tax[enabled]=true`, this amount is tax exclusive',
							},
							description: {
								type: 'string',
								description:
									'The description of the credit note line item. Only valid when the `type` is `custom_line_item`.',
								maxLength: 5000,
							},
							invoice_line_item: {
								type: 'string',
								description:
									'The invoice line item to credit. Only valid when the `type` is `invoice_line_item`.',
								maxLength: 5000,
							},
							metadata: {
								type: 'object',
								description:
									'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
								additionalProperties: { type: 'string' },
							},
							quantity: {
								type: 'integer',
								description: 'The line item quantity to credit.',
							},
							tax_amounts: {
								description:
									'A list of up to 20 tax amounts for the credit note line item. Not valid when `tax_rates` is used or if invoice is set up with `automatic_tax[enabled]=true`.',
								anyOf: [
									{
										type: 'array',
										items: {
											type: 'object',
											required: ['amount', 'tax_rate', 'taxable_amount'],
											properties: {
												amount: {
													type: 'integer',
													description:
														'The amount, in cents (or local equivalent), of the tax.',
												},
												tax_rate: {
													type: 'string',
													description:
														'The id of the tax rate for this tax amount. The tax rate must have been automatically created by Stripe.',
													maxLength: 5000,
												},
												taxable_amount: {
													type: 'integer',
													description:
														'The amount on which tax is calculated, in cents (or local equivalent).',
												},
											},
										},
									},
									{ type: 'string', enum: [''] },
								],
							},
							tax_rates: {
								description:
									'The tax rates which apply to the credit note line item. Only valid when the `type` is `custom_line_item` and `tax_amounts` is not used.',
								anyOf: [
									{ type: 'array', items: { type: 'string', maxLength: 5000 } },
									{ type: 'string', enum: [''] },
								],
							},
							type: {
								type: 'string',
								description:
									'Type of the credit note line item, one of `invoice_line_item` or `custom_line_item`. `custom_line_item` is not valid when the invoice is set up with `automatic_tax[enabled]=true`.',
								enum: ['custom_line_item', 'invoice_line_item'],
							},
							unit_amount: {
								type: 'integer',
								description:
									'The integer unit amount in cents (or local equivalent) of the credit note line item. This `unit_amount` will be multiplied by the quantity to get the full amount to credit for this line item. Only valid when `type` is `custom_line_item`.',
							},
							unit_amount_decimal: {
								type: 'string',
								format: 'decimal',
								description:
									'Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
							},
						},
					},
				},
				memo: {
					type: 'string',
					description: "The credit note's memo appears on the credit note PDF.",
					maxLength: 5000,
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				out_of_band_amount: {
					type: 'integer',
					description:
						'The integer amount in cents (or local equivalent) representing the amount that is credited outside of Stripe.',
				},
				reason: {
					type: 'string',
					description:
						'Reason for issuing this credit note, one of `duplicate`, `fraudulent`, `order_change`, or `product_unsatisfactory`',
					enum: [
						'duplicate',
						'fraudulent',
						'order_change',
						'product_unsatisfactory',
					],
				},
				refund_amount: {
					type: 'integer',
					description:
						'The integer amount in cents (or local equivalent) representing the amount to refund. If set, a refund will be created for the charge associated with the invoice.',
				},
				refunds: {
					type: 'array',
					description: 'Refunds to link to this credit note.',
					items: {
						type: 'object',
						properties: {
							amount_refunded: {
								type: 'integer',
								description:
									'Amount of the refund that applies to this credit note, in cents (or local equivalent). Defaults to the entire refund amount.',
							},
							payment_record_refund: {
								type: 'object',
								description:
									'The PaymentRecord refund details to link to this credit note. Required when `type` is `payment_record_refund`.',
								required: ['payment_record', 'refund_group'],
								properties: {
									payment_record: {
										type: 'string',
										description:
											'The ID of the PaymentRecord with the refund to link to this credit note.',
										maxLength: 5000,
									},
									refund_group: {
										type: 'string',
										description:
											'The PaymentRecord refund group to link to this credit note. For refunds processed off-Stripe, this will correspond to the `processor_details.custom.refund_reference` field provided when reporting the refund on the PaymentRecord.',
										maxLength: 5000,
									},
								},
							},
							refund: {
								type: 'string',
								description:
									'ID of an existing refund to link this credit note to. Required when `type` is `refund`.',
							},
							type: {
								type: 'string',
								description:
									'Type of the refund, one of `refund` or `payment_record_refund`. Defaults to `refund`.',
								enum: ['payment_record_refund', 'refund'],
							},
						},
					},
				},
				shipping_cost: {
					type: 'object',
					description:
						'When shipping_cost contains the shipping_rate from the invoice, the shipping_cost is included in the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.',
					properties: {
						shipping_rate: {
							type: 'string',
							description: 'The ID of the shipping rate to use for this order.',
							maxLength: 5000,
						},
					},
				},
			},
			required: ['invoice'],
		},
		output: { $ref: 'credit_note' },
		empty: false,
		bodyAlternatives: [],
	}),
	'creditNotes.get': () => ({
		id: 'creditNotes.get',
		method: 'GET',
		path: '/v1/credit_notes/{id}',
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
		output: { $ref: 'credit_note' },
		empty: false,
		bodyAlternatives: [],
	}),
	'creditNotes.list': () => ({
		id: 'creditNotes.list',
		method: 'GET',
		path: '/v1/credit_notes',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['customer', 'query', 'customer'],
			['customer_account', 'query', 'customer_account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['invoice', 'query', 'invoice'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return credit notes that were created during the given date interval.',
				},
				customer: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return credit notes for the customer specified by this customer ID.',
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return credit notes for the account representing the customer specified by this account ID.',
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
				invoice: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return credit notes for the invoice specified by this invoice ID.',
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
				data: { type: 'array', items: { $ref: 'credit_note' } },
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
	'creditNotes.listLines': () => ({
		id: 'creditNotes.listLines',
		method: 'GET',
		path: '/v1/credit_notes/{credit_note}/lines',
		request: 'none',
		response: 'json',
		fields: [
			['credit_note', 'path', 'credit_note'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				credit_note: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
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
			required: ['credit_note'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'credit_note_line_item' },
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
	'creditNotes.preview': () => ({
		id: 'creditNotes.preview',
		method: 'GET',
		path: '/v1/credit_notes/preview',
		request: 'none',
		response: 'json',
		fields: [
			['amount', 'query', 'amount'],
			['credit_amount', 'query', 'credit_amount'],
			['effective_at', 'query', 'effective_at'],
			['email_type', 'query', 'email_type'],
			['expand', 'query', 'expand'],
			['invoice', 'query', 'invoice'],
			['lines', 'query', 'lines'],
			['memo', 'query', 'memo'],
			['metadata', 'query', 'metadata'],
			['out_of_band_amount', 'query', 'out_of_band_amount'],
			['reason', 'query', 'reason'],
			['refund_amount', 'query', 'refund_amount'],
			['refunds', 'query', 'refunds'],
			['shipping_cost', 'query', 'shipping_cost'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description:
						'The integer amount in cents (or local equivalent) representing the total amount of the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.',
				},
				credit_amount: {
					type: 'integer',
					description:
						"The integer amount in cents (or local equivalent) representing the amount to credit the customer's balance, which will be automatically applied to their next invoice.",
				},
				effective_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						"The date when this credit note is in effect. Same as `created` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the credit note PDF.",
				},
				email_type: {
					type: 'string',
					enum: ['credit_note', 'none'],
					description:
						'Type of email to send to the customer, one of `credit_note` or `none` and the default is `credit_note`.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				invoice: {
					type: 'string',
					maxLength: 5000,
					description: 'ID of the invoice.',
				},
				lines: {
					type: 'array',
					items: {
						type: 'object',
						required: ['type'],
						properties: {
							amount: {
								type: 'integer',
								description:
									'The line item amount to credit. Only valid when `type` is `invoice_line_item`. If invoice is set up with `automatic_tax[enabled]=true`, this amount is tax exclusive',
							},
							description: {
								type: 'string',
								description:
									'The description of the credit note line item. Only valid when the `type` is `custom_line_item`.',
								maxLength: 5000,
							},
							invoice_line_item: {
								type: 'string',
								description:
									'The invoice line item to credit. Only valid when the `type` is `invoice_line_item`.',
								maxLength: 5000,
							},
							metadata: {
								type: 'object',
								description:
									'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
								additionalProperties: { type: 'string' },
							},
							quantity: {
								type: 'integer',
								description: 'The line item quantity to credit.',
							},
							tax_amounts: {
								description:
									'A list of up to 20 tax amounts for the credit note line item. Not valid when `tax_rates` is used or if invoice is set up with `automatic_tax[enabled]=true`.',
								anyOf: [
									{
										type: 'array',
										items: {
											type: 'object',
											required: ['amount', 'tax_rate', 'taxable_amount'],
											properties: {
												amount: {
													type: 'integer',
													description:
														'The amount, in cents (or local equivalent), of the tax.',
												},
												tax_rate: {
													type: 'string',
													description:
														'The id of the tax rate for this tax amount. The tax rate must have been automatically created by Stripe.',
													maxLength: 5000,
												},
												taxable_amount: {
													type: 'integer',
													description:
														'The amount on which tax is calculated, in cents (or local equivalent).',
												},
											},
										},
									},
									{ type: 'string', enum: [''] },
								],
							},
							tax_rates: {
								description:
									'The tax rates which apply to the credit note line item. Only valid when the `type` is `custom_line_item` and `tax_amounts` is not used.',
								anyOf: [
									{ type: 'array', items: { type: 'string', maxLength: 5000 } },
									{ type: 'string', enum: [''] },
								],
							},
							type: {
								type: 'string',
								description:
									'Type of the credit note line item, one of `invoice_line_item` or `custom_line_item`. `custom_line_item` is not valid when the invoice is set up with `automatic_tax[enabled]=true`.',
								enum: ['custom_line_item', 'invoice_line_item'],
							},
							unit_amount: {
								type: 'integer',
								description:
									'The integer unit amount in cents (or local equivalent) of the credit note line item. This `unit_amount` will be multiplied by the quantity to get the full amount to credit for this line item. Only valid when `type` is `custom_line_item`.',
							},
							unit_amount_decimal: {
								type: 'string',
								format: 'decimal',
								description:
									'Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
							},
						},
					},
					description:
						'Line items that make up the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.',
				},
				memo: {
					type: 'string',
					maxLength: 5000,
					description: "The credit note's memo appears on the credit note PDF.",
				},
				metadata: {
					type: 'object',
					additionalProperties: { type: 'string' },
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
				},
				out_of_band_amount: {
					type: 'integer',
					description:
						'The integer amount in cents (or local equivalent) representing the amount that is credited outside of Stripe.',
				},
				reason: {
					type: 'string',
					enum: [
						'duplicate',
						'fraudulent',
						'order_change',
						'product_unsatisfactory',
					],
					description:
						'Reason for issuing this credit note, one of `duplicate`, `fraudulent`, `order_change`, or `product_unsatisfactory`',
				},
				refund_amount: {
					type: 'integer',
					description:
						'The integer amount in cents (or local equivalent) representing the amount to refund. If set, a refund will be created for the charge associated with the invoice.',
				},
				refunds: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							amount_refunded: {
								type: 'integer',
								description:
									'Amount of the refund that applies to this credit note, in cents (or local equivalent). Defaults to the entire refund amount.',
							},
							payment_record_refund: {
								type: 'object',
								description:
									'The PaymentRecord refund details to link to this credit note. Required when `type` is `payment_record_refund`.',
								required: ['payment_record', 'refund_group'],
								properties: {
									payment_record: {
										type: 'string',
										description:
											'The ID of the PaymentRecord with the refund to link to this credit note.',
										maxLength: 5000,
									},
									refund_group: {
										type: 'string',
										description:
											'The PaymentRecord refund group to link to this credit note. For refunds processed off-Stripe, this will correspond to the `processor_details.custom.refund_reference` field provided when reporting the refund on the PaymentRecord.',
										maxLength: 5000,
									},
								},
							},
							refund: {
								type: 'string',
								description:
									'ID of an existing refund to link this credit note to. Required when `type` is `refund`.',
							},
							type: {
								type: 'string',
								description:
									'Type of the refund, one of `refund` or `payment_record_refund`. Defaults to `refund`.',
								enum: ['payment_record_refund', 'refund'],
							},
						},
					},
					description: 'Refunds to link to this credit note.',
				},
				shipping_cost: {
					type: 'object',
					properties: {
						shipping_rate: {
							type: 'string',
							description: 'The ID of the shipping rate to use for this order.',
							maxLength: 5000,
						},
					},
					description:
						'When shipping_cost contains the shipping_rate from the invoice, the shipping_cost is included in the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.',
				},
			},
			required: ['invoice'],
		},
		output: { $ref: 'credit_note' },
		empty: false,
		bodyAlternatives: [],
	}),
	'creditNotes.previewLines': () => ({
		id: 'creditNotes.previewLines',
		method: 'GET',
		path: '/v1/credit_notes/preview/lines',
		request: 'none',
		response: 'json',
		fields: [
			['amount', 'query', 'amount'],
			['credit_amount', 'query', 'credit_amount'],
			['effective_at', 'query', 'effective_at'],
			['email_type', 'query', 'email_type'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['invoice', 'query', 'invoice'],
			['limit', 'query', 'limit'],
			['lines', 'query', 'lines'],
			['memo', 'query', 'memo'],
			['metadata', 'query', 'metadata'],
			['out_of_band_amount', 'query', 'out_of_band_amount'],
			['reason', 'query', 'reason'],
			['refund_amount', 'query', 'refund_amount'],
			['refunds', 'query', 'refunds'],
			['shipping_cost', 'query', 'shipping_cost'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description:
						'The integer amount in cents (or local equivalent) representing the total amount of the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.',
				},
				credit_amount: {
					type: 'integer',
					description:
						"The integer amount in cents (or local equivalent) representing the amount to credit the customer's balance, which will be automatically applied to their next invoice.",
				},
				effective_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						"The date when this credit note is in effect. Same as `created` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the credit note PDF.",
				},
				email_type: {
					type: 'string',
					enum: ['credit_note', 'none'],
					description:
						'Type of email to send to the customer, one of `credit_note` or `none` and the default is `credit_note`.',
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
				invoice: {
					type: 'string',
					maxLength: 5000,
					description: 'ID of the invoice.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				lines: {
					type: 'array',
					items: {
						type: 'object',
						required: ['type'],
						properties: {
							amount: {
								type: 'integer',
								description:
									'The line item amount to credit. Only valid when `type` is `invoice_line_item`. If invoice is set up with `automatic_tax[enabled]=true`, this amount is tax exclusive',
							},
							description: {
								type: 'string',
								description:
									'The description of the credit note line item. Only valid when the `type` is `custom_line_item`.',
								maxLength: 5000,
							},
							invoice_line_item: {
								type: 'string',
								description:
									'The invoice line item to credit. Only valid when the `type` is `invoice_line_item`.',
								maxLength: 5000,
							},
							metadata: {
								type: 'object',
								description:
									'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
								additionalProperties: { type: 'string' },
							},
							quantity: {
								type: 'integer',
								description: 'The line item quantity to credit.',
							},
							tax_amounts: {
								description:
									'A list of up to 20 tax amounts for the credit note line item. Not valid when `tax_rates` is used or if invoice is set up with `automatic_tax[enabled]=true`.',
								anyOf: [
									{
										type: 'array',
										items: {
											type: 'object',
											required: ['amount', 'tax_rate', 'taxable_amount'],
											properties: {
												amount: {
													type: 'integer',
													description:
														'The amount, in cents (or local equivalent), of the tax.',
												},
												tax_rate: {
													type: 'string',
													description:
														'The id of the tax rate for this tax amount. The tax rate must have been automatically created by Stripe.',
													maxLength: 5000,
												},
												taxable_amount: {
													type: 'integer',
													description:
														'The amount on which tax is calculated, in cents (or local equivalent).',
												},
											},
										},
									},
									{ type: 'string', enum: [''] },
								],
							},
							tax_rates: {
								description:
									'The tax rates which apply to the credit note line item. Only valid when the `type` is `custom_line_item` and `tax_amounts` is not used.',
								anyOf: [
									{ type: 'array', items: { type: 'string', maxLength: 5000 } },
									{ type: 'string', enum: [''] },
								],
							},
							type: {
								type: 'string',
								description:
									'Type of the credit note line item, one of `invoice_line_item` or `custom_line_item`. `custom_line_item` is not valid when the invoice is set up with `automatic_tax[enabled]=true`.',
								enum: ['custom_line_item', 'invoice_line_item'],
							},
							unit_amount: {
								type: 'integer',
								description:
									'The integer unit amount in cents (or local equivalent) of the credit note line item. This `unit_amount` will be multiplied by the quantity to get the full amount to credit for this line item. Only valid when `type` is `custom_line_item`.',
							},
							unit_amount_decimal: {
								type: 'string',
								format: 'decimal',
								description:
									'Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
							},
						},
					},
					description:
						'Line items that make up the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.',
				},
				memo: {
					type: 'string',
					maxLength: 5000,
					description: "The credit note's memo appears on the credit note PDF.",
				},
				metadata: {
					type: 'object',
					additionalProperties: { type: 'string' },
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
				},
				out_of_band_amount: {
					type: 'integer',
					description:
						'The integer amount in cents (or local equivalent) representing the amount that is credited outside of Stripe.',
				},
				reason: {
					type: 'string',
					enum: [
						'duplicate',
						'fraudulent',
						'order_change',
						'product_unsatisfactory',
					],
					description:
						'Reason for issuing this credit note, one of `duplicate`, `fraudulent`, `order_change`, or `product_unsatisfactory`',
				},
				refund_amount: {
					type: 'integer',
					description:
						'The integer amount in cents (or local equivalent) representing the amount to refund. If set, a refund will be created for the charge associated with the invoice.',
				},
				refunds: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							amount_refunded: {
								type: 'integer',
								description:
									'Amount of the refund that applies to this credit note, in cents (or local equivalent). Defaults to the entire refund amount.',
							},
							payment_record_refund: {
								type: 'object',
								description:
									'The PaymentRecord refund details to link to this credit note. Required when `type` is `payment_record_refund`.',
								required: ['payment_record', 'refund_group'],
								properties: {
									payment_record: {
										type: 'string',
										description:
											'The ID of the PaymentRecord with the refund to link to this credit note.',
										maxLength: 5000,
									},
									refund_group: {
										type: 'string',
										description:
											'The PaymentRecord refund group to link to this credit note. For refunds processed off-Stripe, this will correspond to the `processor_details.custom.refund_reference` field provided when reporting the refund on the PaymentRecord.',
										maxLength: 5000,
									},
								},
							},
							refund: {
								type: 'string',
								description:
									'ID of an existing refund to link this credit note to. Required when `type` is `refund`.',
							},
							type: {
								type: 'string',
								description:
									'Type of the refund, one of `refund` or `payment_record_refund`. Defaults to `refund`.',
								enum: ['payment_record_refund', 'refund'],
							},
						},
					},
					description: 'Refunds to link to this credit note.',
				},
				shipping_cost: {
					type: 'object',
					properties: {
						shipping_rate: {
							type: 'string',
							description: 'The ID of the shipping rate to use for this order.',
							maxLength: 5000,
						},
					},
					description:
						'When shipping_cost contains the shipping_rate from the invoice, the shipping_cost is included in the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['invoice'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'credit_note_line_item' },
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
	'creditNotes.update': () => ({
		id: 'creditNotes.update',
		method: 'POST',
		path: '/v1/credit_notes/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
			['memo', 'body', 'memo'],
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
				memo: {
					type: 'string',
					description: 'Credit note memo.',
					maxLength: 5000,
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
			},
			required: ['id'],
		},
		output: { $ref: 'credit_note' },
		empty: false,
		bodyAlternatives: [],
	}),
	'creditNotes.voidCreditNote': () => ({
		id: 'creditNotes.voidCreditNote',
		method: 'POST',
		path: '/v1/credit_notes/{id}/void',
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
		output: { $ref: 'credit_note' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customerSessions.create': () => ({
		id: 'customerSessions.create',
		method: 'POST',
		path: '/v1/customer_sessions',
		request: 'form',
		response: 'json',
		fields: [
			['components', 'body', 'components'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				components: {
					type: 'object',
					description:
						'Configuration for each component. At least 1 component must be enabled.',
					properties: {
						active_entitlements: {
							type: 'object',
							description: 'Configuration for active entitlements.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the active entitlements is enabled.',
								},
							},
						},
						buy_button: {
							type: 'object',
							description: 'Configuration for buy button.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the buy button is enabled.',
								},
							},
						},
						customer_portal: {
							type: 'object',
							description: 'Configuration for customer portal.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the customer portal is enabled.',
								},
							},
						},
						customer_sheet: {
							type: 'object',
							description: 'Configuration for the customer sheet.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the customer sheet is enabled.',
								},
								features: {
									type: 'object',
									description:
										'This hash defines whether the customer sheet supports certain features.',
									properties: {
										payment_method_allow_redisplay_filters: {
											type: 'array',
											description:
												'A list of [`allow_redisplay`](https://docs.stripe.com/api/payment_methods/object#payment_method_object-allow_redisplay) values that controls which saved payment methods the customer sheet displays by filtering to only show payment methods with an `allow_redisplay` value that is present in this list. If not specified, defaults to ["always"]. In order to display all saved payment methods, specify ["always", "limited", "unspecified"].',
											items: {
												type: 'string',
												enum: ['always', 'limited', 'unspecified'],
											},
										},
										payment_method_remove: {
											type: 'string',
											description:
												'Controls whether the customer sheet displays the option to remove a saved payment method." Allowing buyers to remove their saved payment methods impacts subscriptions that depend on that payment method. Removing the payment method detaches the [`customer` object](https://docs.stripe.com/api/payment_methods/object#payment_method_object-customer) from that [PaymentMethod](https://docs.stripe.com/api/payment_methods).',
											enum: ['disabled', 'enabled'],
										},
									},
								},
							},
						},
						mobile_payment_element: {
							type: 'object',
							description: 'Configuration for the mobile payment element.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the mobile payment element is enabled.',
								},
								features: {
									type: 'object',
									description:
										'This hash defines whether the mobile payment element supports certain features.',
									properties: {
										payment_method_allow_redisplay_filters: {
											type: 'array',
											description:
												'A list of [`allow_redisplay`](https://docs.stripe.com/api/payment_methods/object#payment_method_object-allow_redisplay) values that controls which saved payment methods the mobile payment element displays by filtering to only show payment methods with an `allow_redisplay` value that is present in this list. If not specified, defaults to ["always"]. In order to display all saved payment methods, specify ["always", "limited", "unspecified"].',
											items: {
												type: 'string',
												enum: ['always', 'limited', 'unspecified'],
											},
										},
										payment_method_redisplay: {
											type: 'string',
											description:
												'Controls whether or not the mobile payment element shows saved payment methods.',
											enum: ['disabled', 'enabled'],
										},
										payment_method_remove: {
											type: 'string',
											description:
												'Controls whether the mobile payment element displays the option to remove a saved payment method." Allowing buyers to remove their saved payment methods impacts subscriptions that depend on that payment method. Removing the payment method detaches the [`customer` object](https://docs.stripe.com/api/payment_methods/object#payment_method_object-customer) from that [PaymentMethod](https://docs.stripe.com/api/payment_methods).',
											enum: ['disabled', 'enabled'],
										},
										payment_method_save: {
											type: 'string',
											description:
												"Controls whether the mobile payment element displays a checkbox offering to save a new payment method. If a customer checks the box, the [`allow_redisplay`](https://docs.stripe.com/api/payment_methods/object#payment_method_object-allow_redisplay) value on the PaymentMethod is set to `'always'` at confirmation time. For PaymentIntents, the [`setup_future_usage`](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-setup_future_usage) value is also set to the value defined in `payment_method_save_usage`.",
											enum: ['disabled', 'enabled'],
										},
										payment_method_save_allow_redisplay_override: {
											type: 'string',
											description:
												'Allows overriding the value of allow_override when saving a new payment method when payment_method_save is set to disabled. Use values: "always", "limited", or "unspecified". If not specified, defaults to `nil` (no override value).',
											enum: ['always', 'limited', 'unspecified'],
										},
									},
								},
							},
						},
						payment_element: {
							type: 'object',
							description: 'Configuration for the Payment Element.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the Payment Element is enabled.',
								},
								features: {
									type: 'object',
									description:
										'This hash defines whether the Payment Element supports certain features.',
									properties: {
										payment_method_allow_redisplay_filters: {
											type: 'array',
											description:
												'A list of [`allow_redisplay`](https://docs.stripe.com/api/payment_methods/object#payment_method_object-allow_redisplay) values that controls which saved payment methods the Payment Element displays by filtering to only show payment methods with an `allow_redisplay` value that is present in this list. If not specified, defaults to ["always"]. In order to display all saved payment methods, specify ["always", "limited", "unspecified"].',
											items: {
												type: 'string',
												enum: ['always', 'limited', 'unspecified'],
											},
										},
										payment_method_redisplay: {
											type: 'string',
											description:
												'Controls whether or not the Payment Element shows saved payment methods. This parameter defaults to `disabled`.',
											enum: ['disabled', 'enabled'],
										},
										payment_method_redisplay_limit: {
											type: 'integer',
											description:
												'Determines the max number of saved payment methods for the Payment Element to display. This parameter defaults to `3`. The maximum redisplay limit is `10`.',
										},
										payment_method_remove: {
											type: 'string',
											description:
												'Controls whether the Payment Element displays the option to remove a saved payment method. This parameter defaults to `disabled`. Allowing buyers to remove their saved payment methods impacts subscriptions that depend on that payment method. Removing the payment method detaches the [`customer` object](https://docs.stripe.com/api/payment_methods/object#payment_method_object-customer) from that [PaymentMethod](https://docs.stripe.com/api/payment_methods).',
											enum: ['disabled', 'enabled'],
										},
										payment_method_save: {
											type: 'string',
											description:
												"Controls whether the Payment Element displays a checkbox offering to save a new payment method. This parameter defaults to `disabled`. If a customer checks the box, the [`allow_redisplay`](https://docs.stripe.com/api/payment_methods/object#payment_method_object-allow_redisplay) value on the PaymentMethod is set to `'always'` at confirmation time. For PaymentIntents, the [`setup_future_usage`](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-setup_future_usage) value is also set to the value defined in `payment_method_save_usage`.",
											enum: ['disabled', 'enabled'],
										},
										payment_method_save_usage: {
											type: 'string',
											description:
												'When using PaymentIntents and the customer checks the save checkbox, this field determines the [`setup_future_usage`](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-setup_future_usage) value used to confirm the PaymentIntent. When using SetupIntents, directly configure the [`usage`](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-usage) value on SetupIntent creation.',
											enum: ['off_session', 'on_session'],
										},
									},
								},
							},
						},
						pricing_table: {
							type: 'object',
							description: 'Configuration for the pricing table.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the pricing table is enabled.',
								},
							},
						},
					},
				},
				customer: {
					type: 'string',
					description:
						'The ID of an existing customer for which to create the Customer Session.',
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description:
						'The ID of an existing Account for which to create the Customer Session.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['components'],
		},
		output: { $ref: 'customer_session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.createBalanceTransaction': () => ({
		id: 'customers.createBalanceTransaction',
		method: 'POST',
		path: '/v1/customers/{customer}/balance_transactions',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amount: {
					type: 'integer',
					description:
						"The integer amount in **cents (or local equivalent)** to apply to the customer's credit balance.",
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						"Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies). Specifies the [`invoice_credit_balance`](https://docs.stripe.com/api/customers/object#customer_object-invoice_credit_balance) that this transaction will apply to. If the customer's `currency` is not set, it will be updated to this value.",
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 350,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['amount', 'currency', 'customer'],
		},
		output: { $ref: 'customer_balance_transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.createFundingInstructions': () => ({
		id: 'customers.createFundingInstructions',
		method: 'POST',
		path: '/v1/customers/{customer}/funding_instructions',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['bank_transfer', 'body', 'bank_transfer'],
			['currency', 'body', 'currency'],
			['expand', 'body', 'expand'],
			['funding_type', 'body', 'funding_type'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				bank_transfer: {
					type: 'object',
					description:
						'Additional parameters for `bank_transfer` funding types',
					required: ['type'],
					properties: {
						eu_bank_transfer: {
							type: 'object',
							description: 'Configuration for eu_bank_transfer funding type.',
							required: ['country'],
							properties: {
								country: {
									type: 'string',
									description:
										'The desired country code of the bank account information. Permitted values include: `DE`, `FR`, `IE`, or `NL`.',
									maxLength: 5000,
								},
							},
						},
						requested_address_types: {
							type: 'array',
							description:
								'List of address types that should be returned in the financial_addresses response. If not specified, all valid types will be returned. Permitted values include: `sort_code`, `zengin`, `iban`, or `spei`.',
							items: {
								type: 'string',
								enum: ['iban', 'sort_code', 'spei', 'zengin'],
							},
						},
						type: {
							type: 'string',
							description: 'The type of the `bank_transfer`',
							enum: [
								'eu_bank_transfer',
								'gb_bank_transfer',
								'jp_bank_transfer',
								'mx_bank_transfer',
								'us_bank_transfer',
							],
						},
					},
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				funding_type: {
					type: 'string',
					description: 'The `funding_type` to get the instructions for.',
					enum: ['bank_transfer'],
				},
			},
			required: ['bank_transfer', 'currency', 'customer', 'funding_type'],
		},
		output: { $ref: 'funding_instructions' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.createSource': () => ({
		id: 'customers.createSource',
		method: 'POST',
		path: '/v1/customers/{customer}/sources',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['source', 'body', 'source'],
			['validate', 'body', 'validate'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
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
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				source: {
					type: 'string',
					description:
						'Please refer to full [documentation](https://api.stripe.com) instead.',
					maxLength: 5000,
				},
				validate: { type: 'boolean' },
			},
			required: ['customer', 'source'],
		},
		output: { $ref: 'payment_source' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.createTaxId': () => ({
		id: 'customers.createTaxId',
		method: 'POST',
		path: '/v1/customers/{customer}/tax_ids',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['expand', 'body', 'expand'],
			['type', 'body', 'type'],
			['value', 'body', 'value'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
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
					maxLength: 5000,
				},
				value: { type: 'string', description: 'Value of the tax ID.' },
			},
			required: ['customer', 'type', 'value'],
		},
		output: { $ref: 'tax_id' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.deleteDiscount': () => ({
		id: 'customers.deleteDiscount',
		method: 'DELETE',
		path: '/v1/customers/{customer}/discount',
		request: 'none',
		response: 'json',
		fields: [['customer', 'path', 'customer']],
		input: {
			type: 'object',
			properties: {
				customer: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['customer'],
		},
		output: { $ref: 'deleted_discount' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.deleteSource': () => ({
		id: 'customers.deleteSource',
		method: 'DELETE',
		path: '/v1/customers/{customer}/sources/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				customer: { type: 'string', maxLength: 5000 },
				id: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['customer', 'id'],
		},
		output: {
			anyOf: [{ $ref: 'payment_source' }, { $ref: 'deleted_payment_source' }],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.deleteTaxId': () => ({
		id: 'customers.deleteTaxId',
		method: 'DELETE',
		path: '/v1/customers/{customer}/tax_ids/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				customer: { type: 'string', maxLength: 5000 },
				id: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
			},
			required: ['customer', 'id'],
		},
		output: { $ref: 'deleted_tax_id' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.getBalanceTransaction': () => ({
		id: 'customers.getBalanceTransaction',
		method: 'GET',
		path: '/v1/customers/{customer}/balance_transactions/{transaction}',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['expand', 'query', 'expand'],
			['transaction', 'path', 'transaction'],
		],
		input: {
			type: 'object',
			properties: {
				customer: { type: 'string', maxLength: 5000 },
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				transaction: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
			},
			required: ['customer', 'transaction'],
		},
		output: { $ref: 'customer_balance_transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.getCashBalance': () => ({
		id: 'customers.getCashBalance',
		method: 'GET',
		path: '/v1/customers/{customer}/cash_balance',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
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
			required: ['customer'],
		},
		output: { $ref: 'cash_balance' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.getCashBalanceTransaction': () => ({
		id: 'customers.getCashBalanceTransaction',
		method: 'GET',
		path: '/v1/customers/{customer}/cash_balance_transactions/{transaction}',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['expand', 'query', 'expand'],
			['transaction', 'path', 'transaction'],
		],
		input: {
			type: 'object',
			properties: {
				customer: { type: 'string', maxLength: 5000 },
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				transaction: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
			},
			required: ['customer', 'transaction'],
		},
		output: { $ref: 'customer_cash_balance_transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.getPaymentMethod': () => ({
		id: 'customers.getPaymentMethod',
		method: 'GET',
		path: '/v1/customers/{customer}/payment_methods/{payment_method}',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['expand', 'query', 'expand'],
			['payment_method', 'path', 'payment_method'],
		],
		input: {
			type: 'object',
			properties: {
				customer: { type: 'string', maxLength: 5000 },
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				payment_method: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['customer', 'payment_method'],
		},
		output: { $ref: 'payment_method' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.getSource': () => ({
		id: 'customers.getSource',
		method: 'GET',
		path: '/v1/customers/{customer}/sources/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				customer: { type: 'string', maxLength: 5000 },
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: { type: 'string', maxLength: 500 },
			},
			required: ['customer', 'id'],
		},
		output: { $ref: 'payment_source' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.getTaxId': () => ({
		id: 'customers.getTaxId',
		method: 'GET',
		path: '/v1/customers/{customer}/tax_ids/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				customer: { type: 'string', maxLength: 5000 },
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
			},
			required: ['customer', 'id'],
		},
		output: { $ref: 'tax_id' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.listBalanceTransactions': () => ({
		id: 'customers.listBalanceTransactions',
		method: 'GET',
		path: '/v1/customers/{customer}/balance_transactions',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['customer', 'path', 'customer'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['invoice', 'query', 'invoice'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return customer balance transactions that were created during the given date interval.',
				},
				customer: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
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
				invoice: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return transactions that are related to the specified invoice.',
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
			required: ['customer'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'customer_balance_transaction' },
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
	'customers.listCashBalanceTransactions': () => ({
		id: 'customers.listCashBalanceTransactions',
		method: 'GET',
		path: '/v1/customers/{customer}/cash_balance_transactions',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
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
					description: 'Unique identifier for the object.',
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
			required: ['customer'],
		},
		output: {
			type: 'object',
			description:
				'Customers with certain payments enabled have a cash balance, representing funds that were paid by the customer to a merchant, but have not yet been allocated to a payment. Cash Balance Transactions represent when funds are moved into or out of this balance. This includes funding by the customer, allocation to payments, and refunds to the customer.',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'customer_cash_balance_transaction' },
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
	'customers.listPaymentMethods': () => ({
		id: 'customers.listPaymentMethods',
		method: 'GET',
		path: '/v1/customers/{customer}/payment_methods',
		request: 'none',
		response: 'json',
		fields: [
			['allow_redisplay', 'query', 'allow_redisplay'],
			['customer', 'path', 'customer'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				allow_redisplay: {
					type: 'string',
					enum: ['always', 'limited', 'unspecified'],
					description:
						'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow.',
				},
				customer: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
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
				type: {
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
						'custom',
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
					description:
						'An optional filter on the list, based on the object `type` field. Without the filter, the list includes all current and future payment method types. If your integration expects only one type of payment method in the response, make sure to provide a type value in the request.',
				},
			},
			required: ['customer'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'payment_method' } },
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
	'customers.listSources': () => ({
		id: 'customers.listSources',
		method: 'GET',
		path: '/v1/customers/{customer}/sources',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['object', 'query', 'object'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				customer: { type: 'string', maxLength: 5000 },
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
				object: {
					type: 'string',
					maxLength: 5000,
					description: 'Filter sources according to a particular object type.',
				},
				starting_after: {
					type: 'string',
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['customer'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'payment_source' },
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
	'customers.listTaxIds': () => ({
		id: 'customers.listTaxIds',
		method: 'GET',
		path: '/v1/customers/{customer}/tax_ids',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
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
					description: 'Unique identifier for the object.',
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
			required: ['customer'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'tax_id' },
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
	'customers.search': () => ({
		id: 'customers.search',
		method: 'GET',
		path: '/v1/customers/search',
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
						'The search query string. See [search query language](https://docs.stripe.com/search#search-query-language) and the list of supported [query fields for customers](https://docs.stripe.com/search#query-fields-for-customers).',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'next_page', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'customer' } },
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
	'customers.update': () => ({
		id: 'customers.update',
		method: 'POST',
		path: '/v1/customers/{customer}',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['address', 'body', 'address'],
			['balance', 'body', 'balance'],
			['business_name', 'body', 'business_name'],
			['cash_balance', 'body', 'cash_balance'],
			['default_source', 'body', 'default_source'],
			['description', 'body', 'description'],
			['email', 'body', 'email'],
			['expand', 'body', 'expand'],
			['individual_name', 'body', 'individual_name'],
			['invoice_prefix', 'body', 'invoice_prefix'],
			['invoice_settings', 'body', 'invoice_settings'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
			['next_invoice_sequence', 'body', 'next_invoice_sequence'],
			['phone', 'body', 'phone'],
			['preferred_locales', 'body', 'preferred_locales'],
			['shipping', 'body', 'shipping'],
			['source', 'body', 'source'],
			['tax', 'body', 'tax'],
			['tax_exempt', 'body', 'tax_exempt'],
			['validate', 'body', 'validate'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				address: {
					description:
						"The customer's address. Learn about [country-specific requirements for calculating tax](https://docs.stripe.com/invoicing/taxes?dashboard-or-api=dashboard#set-up-customer).",
					anyOf: [
						{
							type: 'object',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 5000,
								},
								country: {
									type: 'string',
									description:
										'A freeform text field for the country. However, in order to activate some tax features, the format should be a two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				balance: {
					type: 'integer',
					description:
						"An integer amount in cents (or local equivalent) that represents the customer's current balance, which affect the customer's future invoices. A negative amount represents a credit that decreases the amount due on an invoice; a positive amount increases the amount due on an invoice.",
				},
				business_name: {
					description:
						"The customer's business name. This may be up to *150 characters*.",
					anyOf: [
						{ type: 'string', maxLength: 150 },
						{ type: 'string', enum: [''] },
					],
				},
				cash_balance: {
					type: 'object',
					description:
						'Balance information and default balance settings for this customer.',
					properties: {
						settings: {
							type: 'object',
							description:
								"Settings controlling the behavior of the customer's cash balance, such as reconciliation of funds received.",
							properties: {
								reconciliation_mode: {
									type: 'string',
									description:
										'Controls how funds transferred by the customer are applied to payment intents and invoices. Valid options are `automatic`, `manual`, or `merchant_default`. For more information about these reconciliation modes, see [Reconciliation](https://docs.stripe.com/payments/customer-balance/reconciliation).',
									enum: ['automatic', 'manual', 'merchant_default'],
								},
							},
						},
					},
				},
				default_source: {
					type: 'string',
					description:
						"If you are using payment methods created via the PaymentMethods API, see the [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/update#update_customer-invoice_settings-default_payment_method) parameter. Provide the ID of a payment source already attached to this customer to make it this customer's default payment source. If you want to add a new payment source and make it the default, see the [source](https://docs.stripe.com/api/customers/update#update_customer-source) property.",
					maxLength: 500,
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string that you can attach to a customer object. It is displayed alongside the customer in the dashboard.',
					maxLength: 5000,
				},
				email: {
					type: 'string',
					description:
						"Customer's email address. It's displayed alongside the customer in your dashboard and can be useful for searching and tracking. This may be up to *512 characters*.",
					maxLength: 512,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				individual_name: {
					description:
						"The customer's full name. This may be up to *150 characters*.",
					anyOf: [
						{ type: 'string', maxLength: 150 },
						{ type: 'string', enum: [''] },
					],
				},
				invoice_prefix: {
					type: 'string',
					description:
						'The prefix for the customer used to generate unique invoice numbers. Must be 1–12 uppercase letters or numbers.',
					maxLength: 5000,
				},
				invoice_settings: {
					type: 'object',
					description: 'Default invoice settings for this customer.',
					properties: {
						custom_fields: {
							description:
								'The list of up to 4 default custom fields to be displayed on invoices for this customer. When updating, pass an empty string to remove previously-defined fields.',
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
						default_payment_method: {
							type: 'string',
							description:
								"ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices.",
							maxLength: 5000,
						},
						footer: {
							type: 'string',
							description:
								'Default footer to be displayed on invoices for this customer.',
							maxLength: 5000,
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
												'ID of the invoice rendering template to use for future invoices.',
											maxLength: 5000,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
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
					type: 'string',
					description: "The customer's full name or business name.",
					maxLength: 256,
				},
				next_invoice_sequence: {
					type: 'integer',
					description:
						"The sequence to be used on the customer's next invoice. Defaults to 1.",
				},
				phone: {
					type: 'string',
					description: "The customer's phone number.",
					maxLength: 20,
				},
				preferred_locales: {
					type: 'array',
					description: "Customer's preferred languages, ordered by preference.",
					items: { type: 'string', maxLength: 5000 },
				},
				shipping: {
					description:
						"The customer's shipping information. Appears on invoices emailed to this customer.",
					anyOf: [
						{
							type: 'object',
							required: ['address', 'name'],
							properties: {
								address: {
									type: 'object',
									description: 'Customer shipping address.',
									properties: {
										city: {
											type: 'string',
											description: 'City, district, suburb, town, or village.',
											maxLength: 5000,
										},
										country: {
											type: 'string',
											description:
												'A freeform text field for the country. However, in order to activate some tax features, the format should be a two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
											maxLength: 5000,
										},
										line1: {
											type: 'string',
											description:
												'Address line 1, such as the street, PO Box, or company name.',
											maxLength: 5000,
										},
										line2: {
											type: 'string',
											description:
												'Address line 2, such as the apartment, suite, unit, or building.',
											maxLength: 5000,
										},
										postal_code: {
											type: 'string',
											description: 'ZIP or postal code.',
											maxLength: 5000,
										},
										state: {
											type: 'string',
											description:
												'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
											maxLength: 5000,
										},
									},
								},
								name: {
									type: 'string',
									description: 'Customer name.',
									maxLength: 5000,
								},
								phone: {
									type: 'string',
									description: 'Customer phone (including extension).',
									maxLength: 5000,
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				source: { type: 'string', maxLength: 5000 },
				tax: {
					type: 'object',
					description: 'Tax details about the customer.',
					properties: {
						ip_address: {
							description:
								'A recent IP address of the customer used for tax reporting and tax location inference. Stripe recommends updating the IP address when a new PaymentMethod is attached or the address field on the customer is updated. We recommend against updating this field more frequently since it could result in unexpected tax location/reporting outcomes.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
						validate_location: {
							type: 'string',
							description:
								'A flag that indicates when Stripe should validate the customer tax location. Defaults to `auto`.',
							enum: ['auto', 'deferred', 'immediately'],
						},
					},
				},
				tax_exempt: {
					type: 'string',
					description:
						"The customer's tax exemption. One of `none`, `exempt`, or `reverse`.",
					enum: ['', 'exempt', 'none', 'reverse'],
				},
				validate: { type: 'boolean' },
			},
			required: ['customer'],
		},
		output: { $ref: 'customer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.updateBalanceTransaction': () => ({
		id: 'customers.updateBalanceTransaction',
		method: 'POST',
		path: '/v1/customers/{customer}/balance_transactions/{transaction}',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['transaction', 'path', 'transaction'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				customer: { type: 'string', maxLength: 5000 },
				transaction: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 350,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['customer', 'transaction'],
		},
		output: { $ref: 'customer_balance_transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.updateCashBalance': () => ({
		id: 'customers.updateCashBalance',
		method: 'POST',
		path: '/v1/customers/{customer}/cash_balance',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['expand', 'body', 'expand'],
			['settings', 'body', 'settings'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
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
				settings: {
					type: 'object',
					description: 'A hash of settings for this cash balance.',
					properties: {
						reconciliation_mode: {
							type: 'string',
							description:
								'Controls how funds transferred by the customer are applied to payment intents and invoices. Valid options are `automatic`, `manual`, or `merchant_default`. For more information about these reconciliation modes, see [Reconciliation](https://docs.stripe.com/payments/customer-balance/reconciliation).',
							enum: ['automatic', 'manual', 'merchant_default'],
						},
					},
				},
			},
			required: ['customer'],
		},
		output: { $ref: 'cash_balance' },
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.updateSource': () => ({
		id: 'customers.updateSource',
		method: 'POST',
		path: '/v1/customers/{customer}/sources/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['id', 'path', 'id'],
			['account_holder_name', 'body', 'account_holder_name'],
			['account_holder_type', 'body', 'account_holder_type'],
			['address_city', 'body', 'address_city'],
			['address_country', 'body', 'address_country'],
			['address_line1', 'body', 'address_line1'],
			['address_line2', 'body', 'address_line2'],
			['address_state', 'body', 'address_state'],
			['address_zip', 'body', 'address_zip'],
			['exp_month', 'body', 'exp_month'],
			['exp_year', 'body', 'exp_year'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
			['owner', 'body', 'owner'],
		],
		input: {
			type: 'object',
			properties: {
				customer: { type: 'string', maxLength: 5000 },
				id: { type: 'string', maxLength: 5000 },
				account_holder_name: {
					type: 'string',
					description:
						'The name of the person or business that owns the bank account.',
					maxLength: 5000,
				},
				account_holder_type: {
					type: 'string',
					description:
						'The type of entity that holds the account. This can be either `individual` or `company`.',
					enum: ['company', 'individual'],
					maxLength: 5000,
				},
				address_city: {
					type: 'string',
					description: 'City/District/Suburb/Town/Village.',
					maxLength: 5000,
				},
				address_country: {
					type: 'string',
					description:
						'Billing address country, if provided when creating card.',
					maxLength: 5000,
				},
				address_line1: {
					type: 'string',
					description: 'Address line 1 (Street address/PO Box/Company name).',
					maxLength: 5000,
				},
				address_line2: {
					type: 'string',
					description: 'Address line 2 (Apartment/Suite/Unit/Building).',
					maxLength: 5000,
				},
				address_state: {
					type: 'string',
					description: 'State/County/Province/Region.',
					maxLength: 5000,
				},
				address_zip: {
					type: 'string',
					description: 'ZIP or postal code.',
					maxLength: 5000,
				},
				exp_month: {
					type: 'string',
					description:
						'Two digit number representing the card’s expiration month.',
					maxLength: 5000,
				},
				exp_year: {
					type: 'string',
					description:
						'Four digit number representing the card’s expiration year.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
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
					type: 'string',
					description: 'Cardholder name.',
					maxLength: 5000,
				},
				owner: {
					type: 'object',
					properties: {
						address: {
							type: 'object',
							description: "Owner's address.",
							properties: {
								city: {
									type: 'string',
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
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						email: {
							type: 'string',
							description: "Owner's email address.",
							maxLength: 800,
						},
						name: {
							type: 'string',
							description: "Owner's full name.",
							maxLength: 5000,
						},
						phone: {
							type: 'string',
							description: "Owner's phone number.",
							maxLength: 5000,
						},
					},
				},
			},
			required: ['customer', 'id'],
		},
		output: {
			anyOf: [{ $ref: 'card' }, { $ref: 'bank_account' }, { $ref: 'source' }],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'customers.verify': () => ({
		id: 'customers.verify',
		method: 'POST',
		path: '/v1/customers/{customer}/sources/{id}/verify',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['id', 'path', 'id'],
			['amounts', 'body', 'amounts'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				customer: { type: 'string', maxLength: 5000 },
				id: {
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
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['customer', 'id'],
		},
		output: { $ref: 'bank_account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'disputes.close': () => ({
		id: 'disputes.close',
		method: 'POST',
		path: '/v1/disputes/{dispute}/close',
		request: 'form',
		response: 'json',
		fields: [
			['dispute', 'path', 'dispute'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				dispute: {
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
			required: ['dispute'],
		},
		output: { $ref: 'dispute' },
		empty: false,
		bodyAlternatives: [],
	}),
	'disputes.get': () => ({
		id: 'disputes.get',
		method: 'GET',
		path: '/v1/disputes/{dispute}',
		request: 'none',
		response: 'json',
		fields: [
			['dispute', 'path', 'dispute'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				dispute: {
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
			required: ['dispute'],
		},
		output: { $ref: 'dispute' },
		empty: false,
		bodyAlternatives: [],
	}),
	'disputes.list': () => ({
		id: 'disputes.list',
		method: 'GET',
		path: '/v1/disputes',
		request: 'none',
		response: 'json',
		fields: [
			['charge', 'query', 'charge'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['payment_intent', 'query', 'payment_intent'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				charge: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return disputes associated to the charge specified by this charge ID.',
				},
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return disputes that were created during the given date interval.',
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
				payment_intent: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return disputes associated to the PaymentIntent specified by this PaymentIntent ID.',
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
				data: { type: 'array', items: { $ref: 'dispute' } },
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
					pattern: '^/v1/disputes',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
