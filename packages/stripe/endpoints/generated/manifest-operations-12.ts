// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData12: Record<string, () => unknown> = {
	'prices.update': () => ({
		id: 'prices.update',
		method: 'POST',
		path: '/v1/prices/{price}',
		request: 'form',
		response: 'json',
		fields: [
			['price', 'path', 'price'],
			['active', 'body', 'active'],
			['currency_options', 'body', 'currency_options'],
			['expand', 'body', 'expand'],
			['lookup_key', 'body', 'lookup_key'],
			['metadata', 'body', 'metadata'],
			['nickname', 'body', 'nickname'],
			['tax_behavior', 'body', 'tax_behavior'],
			['transfer_lookup_key', 'body', 'transfer_lookup_key'],
		],
		input: {
			type: 'object',
			properties: {
				price: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				active: {
					type: 'boolean',
					description:
						'Whether the price can be used for new purchases. Defaults to `true`.',
				},
				currency_options: {
					description:
						'Prices defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).',
					anyOf: [
						{
							type: 'object',
							additionalProperties: {
								type: 'object',
								properties: {
									custom_unit_amount: {
										type: 'object',
										description:
											'When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.',
										required: ['enabled'],
										properties: {
											enabled: {
												type: 'boolean',
												description:
													'Pass in `true` to enable `custom_unit_amount`, otherwise omit `custom_unit_amount`.',
											},
											maximum: {
												type: 'integer',
												description:
													'The maximum unit amount the customer can specify for this item.',
											},
											minimum: {
												type: 'integer',
												description:
													'The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.',
											},
											preset: {
												type: 'integer',
												description:
													'The starting unit amount which can be updated by the customer.',
											},
										},
									},
									tax_behavior: {
										type: 'string',
										description:
											'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
										enum: ['exclusive', 'inclusive', 'unspecified'],
									},
									tiers: {
										type: 'array',
										description:
											'Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.',
										items: {
											type: 'object',
											required: ['up_to'],
											properties: {
												flat_amount: {
													type: 'integer',
													description:
														'The flat billing amount for an entire tier, regardless of the number of units in the tier.',
												},
												flat_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Same as `flat_amount`, but accepts a decimal value representing an integer in the minor units of the currency. Only one of `flat_amount` and `flat_amount_decimal` can be set.',
												},
												unit_amount: {
													type: 'integer',
													description:
														'The per unit billing amount for each individual unit for which this tier applies.',
												},
												unit_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
												},
												up_to: {
													description:
														'Specifies the upper bound of this tier. The lower bound of a tier is the upper bound of the previous tier adding one. Use `inf` to define a fallback tier.',
													anyOf: [
														{ type: 'string', enum: ['inf'], maxLength: 5000 },
														{ type: 'integer' },
													],
												},
											},
										},
									},
									unit_amount: {
										type: 'integer',
										description:
											'A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.',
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
						{ type: 'string', enum: [''] },
					],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				lookup_key: {
					type: 'string',
					description:
						'A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.',
					maxLength: 200,
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				nickname: {
					type: 'string',
					description:
						'A brief description of the price, hidden from customers.',
					maxLength: 5000,
				},
				tax_behavior: {
					type: 'string',
					description:
						'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
					enum: ['exclusive', 'inclusive', 'unspecified'],
				},
				transfer_lookup_key: {
					type: 'boolean',
					description:
						'If set to true, will atomically remove the lookup key from the existing price, and assign it to this price.',
				},
			},
			required: ['price'],
		},
		output: { $ref: 'price' },
		empty: false,
		bodyAlternatives: [],
	}),
	'productCatalog.trialOffers.create': () => ({
		id: 'productCatalog.trialOffers.create',
		method: 'POST',
		path: '/v1/product_catalog/trial_offers',
		request: 'form',
		response: 'json',
		fields: [
			['active', 'body', 'active'],
			['duration', 'body', 'duration'],
			['end_behavior', 'body', 'end_behavior'],
			['expand', 'body', 'expand'],
			['nickname', 'body', 'nickname'],
			['price', 'body', 'price'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description:
						'Whether the trial offer can be used for new subscriptions. Defaults to true.',
				},
				duration: {
					type: 'object',
					description: 'Duration of one service period of the trial.',
					required: ['type'],
					properties: {
						relative: {
							type: 'object',
							description:
								'The relative duration of the trial period computed as the number of recurring price intervals.',
							required: ['iterations'],
							properties: {
								iterations: {
									type: 'integer',
									description:
										"The number of recurring price's interval to apply for the trial period.",
								},
							},
						},
						type: {
							type: 'string',
							description:
								'Specifies how the trial offer duration is determined.',
							enum: ['relative'],
						},
					},
				},
				end_behavior: {
					type: 'object',
					description: 'Define behavior that occurs at the end of the trial.',
					required: ['transition'],
					properties: {
						transition: {
							type: 'object',
							description: 'The transition to apply when the trial offer ends.',
							required: ['price'],
							properties: {
								price: {
									type: 'string',
									description:
										'The price to transition the recurring item to when the trial offer ends.',
									maxLength: 5000,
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
				nickname: {
					type: 'string',
					description:
						'A brief description of the trial offer, hidden from customers.',
					maxLength: 255,
				},
				price: {
					type: 'string',
					description:
						'Price configuration during the trial period (amount, billing scheme, etc).',
					maxLength: 5000,
				},
			},
			required: ['duration', 'end_behavior', 'price'],
		},
		output: { $ref: 'product_catalog.trial_offer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'productCatalog.trialOffers.get': () => ({
		id: 'productCatalog.trialOffers.get',
		method: 'GET',
		path: '/v1/product_catalog/trial_offers/{id}',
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
		output: { $ref: 'product_catalog.trial_offer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'productCatalog.trialOffers.list': () => ({
		id: 'productCatalog.trialOffers.list',
		method: 'GET',
		path: '/v1/product_catalog/trial_offers',
		request: 'none',
		response: 'json',
		fields: [
			['active', 'query', 'active'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['prices', 'query', 'prices'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description:
						'Only return trial offers that are active (`true`) or archived (`false`). If omitted, both active and archived trial offers are returned.',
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
						'Only return trial offers that were created during the given date interval.',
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
				prices: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Only return trial offers that reference these prices (during the trial period).',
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
					description: 'Details about each object.',
					items: { $ref: 'product_catalog.trial_offer' },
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
	'productCatalog.trialOffers.update': () => ({
		id: 'productCatalog.trialOffers.update',
		method: 'POST',
		path: '/v1/product_catalog/trial_offers/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['active', 'body', 'active'],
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
				active: {
					type: 'boolean',
					description: 'Whether the trial offer can be used for new purchases.',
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
		output: { $ref: 'product_catalog.trial_offer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'products.create': () => ({
		id: 'products.create',
		method: 'POST',
		path: '/v1/products',
		request: 'form',
		response: 'json',
		fields: [
			['active', 'body', 'active'],
			['default_price_data', 'body', 'default_price_data'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['id', 'body', 'id'],
			['images', 'body', 'images'],
			['marketing_features', 'body', 'marketing_features'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
			['package_dimensions', 'body', 'package_dimensions'],
			['shippable', 'body', 'shippable'],
			['statement_descriptor', 'body', 'statement_descriptor'],
			['tax_code', 'body', 'tax_code'],
			['tax_details', 'body', 'tax_details'],
			['type', 'body', 'type'],
			['unit_label', 'body', 'unit_label'],
			['url', 'body', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description:
						'Whether the product is currently available for purchase. Defaults to `true`.',
				},
				default_price_data: {
					type: 'object',
					description:
						'Data used to generate a new [Price](https://docs.stripe.com/api/prices) object. This Price will be set as the default price for this product.',
					required: ['currency'],
					properties: {
						currency: {
							type: 'string',
							format: 'currency',
							description:
								'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
						},
						currency_options: {
							type: 'object',
							description:
								'Prices defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).',
							additionalProperties: {
								type: 'object',
								properties: {
									custom_unit_amount: {
										type: 'object',
										description:
											'When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.',
										required: ['enabled'],
										properties: {
											enabled: {
												type: 'boolean',
												description:
													'Pass in `true` to enable `custom_unit_amount`, otherwise omit `custom_unit_amount`.',
											},
											maximum: {
												type: 'integer',
												description:
													'The maximum unit amount the customer can specify for this item.',
											},
											minimum: {
												type: 'integer',
												description:
													'The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.',
											},
											preset: {
												type: 'integer',
												description:
													'The starting unit amount which can be updated by the customer.',
											},
										},
									},
									tax_behavior: {
										type: 'string',
										description:
											'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
										enum: ['exclusive', 'inclusive', 'unspecified'],
									},
									tiers: {
										type: 'array',
										description:
											'Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.',
										items: {
											type: 'object',
											required: ['up_to'],
											properties: {
												flat_amount: {
													type: 'integer',
													description:
														'The flat billing amount for an entire tier, regardless of the number of units in the tier.',
												},
												flat_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Same as `flat_amount`, but accepts a decimal value representing an integer in the minor units of the currency. Only one of `flat_amount` and `flat_amount_decimal` can be set.',
												},
												unit_amount: {
													type: 'integer',
													description:
														'The per unit billing amount for each individual unit for which this tier applies.',
												},
												unit_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
												},
												up_to: {
													description:
														'Specifies the upper bound of this tier. The lower bound of a tier is the upper bound of the previous tier adding one. Use `inf` to define a fallback tier.',
													anyOf: [
														{ type: 'string', enum: ['inf'], maxLength: 5000 },
														{ type: 'integer' },
													],
												},
											},
										},
									},
									unit_amount: {
										type: 'integer',
										description:
											'A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.',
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
						custom_unit_amount: {
							type: 'object',
							description:
								'When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description:
										'Pass in `true` to enable `custom_unit_amount`, otherwise omit `custom_unit_amount`.',
								},
								maximum: {
									type: 'integer',
									description:
										'The maximum unit amount the customer can specify for this item.',
								},
								minimum: {
									type: 'integer',
									description:
										'The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.',
								},
								preset: {
									type: 'integer',
									description:
										'The starting unit amount which can be updated by the customer.',
								},
							},
						},
						metadata: {
							type: 'object',
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
							additionalProperties: { type: 'string' },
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
								'A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge. One of `unit_amount`, `unit_amount_decimal`, or `custom_unit_amount` is required.',
						},
						unit_amount_decimal: {
							type: 'string',
							format: 'decimal',
							description:
								'Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
						},
					},
				},
				description: {
					type: 'string',
					description:
						"The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.",
					maxLength: 40000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				id: {
					type: 'string',
					description:
						'An identifier will be randomly generated by Stripe. You can optionally override this ID, but the ID must be unique across all products in your Stripe account.',
					maxLength: 5000,
				},
				images: {
					type: 'array',
					description:
						'A list of up to 8 URLs of images for this product, meant to be displayable to the customer.',
					items: { type: 'string' },
				},
				marketing_features: {
					type: 'array',
					description:
						'A list of up to 15 marketing features for this product. These are displayed in [pricing tables](https://docs.stripe.com/payments/checkout/pricing-table).',
					items: {
						type: 'object',
						required: ['name'],
						properties: {
							loss_message: {
								description:
									'Optional text that describes what a customer loses by canceling, shown for this marketing feature in the Customer Portal cancellation flow. Up to 80 characters long. If you omit it when you update `marketing_features`, Stripe keeps the message stored for the feature with the same name. Duplicate names are matched in order. Set it to an empty string to remove the override. When no override is stored, eligible cancellation flows use the marketing feature name. A renamed feature is treated as a new feature, so send the message again to keep it.',
								anyOf: [
									{ type: 'string', maxLength: 5000 },
									{ type: 'string', enum: [''] },
								],
							},
							name: {
								type: 'string',
								description:
									'The marketing feature name. Up to 80 characters long.',
								maxLength: 5000,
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
				name: {
					type: 'string',
					description:
						"The product's name, meant to be displayable to the customer.",
					maxLength: 5000,
				},
				package_dimensions: {
					type: 'object',
					description: 'The dimensions of this product for shipping purposes.',
					required: ['height', 'length', 'weight', 'width'],
					properties: {
						height: {
							type: 'number',
							description:
								'Height, in inches. Maximum precision is 2 decimal places.',
						},
						length: {
							type: 'number',
							description:
								'Length, in inches. Maximum precision is 2 decimal places.',
						},
						weight: {
							type: 'number',
							description:
								'Weight, in ounces. Maximum precision is 2 decimal places.',
						},
						width: {
							type: 'number',
							description:
								'Width, in inches. Maximum precision is 2 decimal places.',
						},
					},
				},
				shippable: {
					type: 'boolean',
					description:
						'Whether this product is shipped (i.e., physical goods).',
				},
				statement_descriptor: {
					type: 'string',
					description:
						"An arbitrary string to be displayed on your customer's credit card or bank statement. While most banks display this information consistently, some may display it incorrectly or not at all. This may be up to 22 characters. The statement description may not include ``, `\\`, `\"`, `'` characters, and will appear on your customer's statement in capital letters. Non-ASCII characters are automatically stripped. It must contain at least one letter. Only used for subscription payments.",
					maxLength: 22,
				},
				tax_code: {
					type: 'string',
					description:
						'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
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
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				type: {
					type: 'string',
					description:
						'The type of the product. Defaults to `service` if not explicitly specified, enabling use of this product with Subscriptions and Plans. Set this parameter to `good` to use this product with Orders and SKUs. On API versions before `2018-02-05`, this field defaults to `good` for compatibility reasons.',
					enum: ['good', 'service'],
				},
				unit_label: {
					type: 'string',
					description:
						"A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.",
					maxLength: 12,
				},
				url: {
					type: 'string',
					description:
						'A URL of a publicly-accessible webpage for this product.',
					maxLength: 5000,
				},
			},
			required: ['name'],
		},
		output: { $ref: 'product' },
		empty: false,
		bodyAlternatives: [],
	}),
	'products.createFeature': () => ({
		id: 'products.createFeature',
		method: 'POST',
		path: '/v1/products/{product}/features',
		request: 'form',
		response: 'json',
		fields: [
			['product', 'path', 'product'],
			['entitlement_feature', 'body', 'entitlement_feature'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				product: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				entitlement_feature: {
					type: 'string',
					description:
						'The ID of the [Feature](https://docs.stripe.com/api/entitlements/feature) object attached to this product.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['entitlement_feature', 'product'],
		},
		output: { $ref: 'product_feature' },
		empty: false,
		bodyAlternatives: [],
	}),
	'products.delete': () => ({
		id: 'products.delete',
		method: 'DELETE',
		path: '/v1/products/{id}',
		request: 'none',
		response: 'json',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'deleted_product' },
		empty: false,
		bodyAlternatives: [],
	}),
	'products.deleteFeature': () => ({
		id: 'products.deleteFeature',
		method: 'DELETE',
		path: '/v1/products/{product}/features/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['product', 'path', 'product'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				product: { type: 'string', maxLength: 5000 },
			},
			required: ['id', 'product'],
		},
		output: { $ref: 'deleted_product_feature' },
		empty: false,
		bodyAlternatives: [],
	}),
	'products.get': () => ({
		id: 'products.get',
		method: 'GET',
		path: '/v1/products/{id}',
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
		output: { $ref: 'product' },
		empty: false,
		bodyAlternatives: [],
	}),
	'products.getFeature': () => ({
		id: 'products.getFeature',
		method: 'GET',
		path: '/v1/products/{product}/features/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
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
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the product_feature.',
				},
				product: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the product.',
				},
			},
			required: ['id', 'product'],
		},
		output: { $ref: 'product_feature' },
		empty: false,
		bodyAlternatives: [],
	}),
	'products.list': () => ({
		id: 'products.list',
		method: 'GET',
		path: '/v1/products',
		request: 'none',
		response: 'json',
		fields: [
			['active', 'query', 'active'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['ids', 'query', 'ids'],
			['limit', 'query', 'limit'],
			['shippable', 'query', 'shippable'],
			['starting_after', 'query', 'starting_after'],
			['type', 'query', 'type'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description:
						'Only return products that are active or inactive (e.g., pass `false` to list all inactive products).',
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
						'Only return products that were created during the given date interval.',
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
				ids: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Only return products with the given IDs. Cannot be used with [starting_after](https://docs.stripe.com/api#list_products-starting_after) or [ending_before](https://docs.stripe.com/api#list_products-ending_before).',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				shippable: {
					type: 'boolean',
					description:
						'Only return products that can be shipped (i.e., physical, not digital products).',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				type: {
					type: 'string',
					enum: ['good', 'service'],
					description: 'Only return products of this type.',
				},
				url: {
					type: 'string',
					maxLength: 5000,
					description: 'Only return products with the given url.',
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
					description: 'Details about each object.',
					items: { $ref: 'product' },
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
					pattern: '^/v1/products',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'products.listFeatures': () => ({
		id: 'products.listFeatures',
		method: 'GET',
		path: '/v1/products/{product}/features',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['product', 'path', 'product'],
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
				product: {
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
			required: ['product'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'product_feature' } },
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
	'products.search': () => ({
		id: 'products.search',
		method: 'GET',
		path: '/v1/products/search',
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
						'The search query string. See [search query language](https://docs.stripe.com/search#search-query-language) and the list of supported [query fields for products](https://docs.stripe.com/search#query-fields-for-products).',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'next_page', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'product' } },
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
	'products.update': () => ({
		id: 'products.update',
		method: 'POST',
		path: '/v1/products/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['active', 'body', 'active'],
			['default_price', 'body', 'default_price'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['images', 'body', 'images'],
			['marketing_features', 'body', 'marketing_features'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
			['package_dimensions', 'body', 'package_dimensions'],
			['shippable', 'body', 'shippable'],
			['statement_descriptor', 'body', 'statement_descriptor'],
			['tax_code', 'body', 'tax_code'],
			['tax_details', 'body', 'tax_details'],
			['unit_label', 'body', 'unit_label'],
			['url', 'body', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				active: {
					type: 'boolean',
					description: 'Whether the product is available for purchase.',
				},
				default_price: {
					type: 'string',
					description:
						'The ID of the [Price](https://docs.stripe.com/api/prices) object that is the default price for this product.',
					maxLength: 5000,
				},
				description: {
					description:
						"The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.",
					anyOf: [
						{ type: 'string', maxLength: 40000 },
						{ type: 'string', enum: [''] },
					],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				images: {
					description:
						'A list of up to 8 URLs of images for this product, meant to be displayable to the customer.',
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				marketing_features: {
					description:
						'A list of up to 15 marketing features for this product. These are displayed in [pricing tables](https://docs.stripe.com/payments/checkout/pricing-table).',
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'object',
								required: ['name'],
								properties: {
									loss_message: {
										description:
											'Optional text that describes what a customer loses by canceling, shown for this marketing feature in the Customer Portal cancellation flow. Up to 80 characters long. If you omit it when you update `marketing_features`, Stripe keeps the message stored for the feature with the same name. Duplicate names are matched in order. Set it to an empty string to remove the override. When no override is stored, eligible cancellation flows use the marketing feature name. A renamed feature is treated as a new feature, so send the message again to keep it.',
										anyOf: [
											{ type: 'string', maxLength: 5000 },
											{ type: 'string', enum: [''] },
										],
									},
									name: {
										type: 'string',
										description:
											'The marketing feature name. Up to 80 characters long.',
										maxLength: 5000,
									},
								},
							},
						},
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
				name: {
					type: 'string',
					description:
						"The product's name, meant to be displayable to the customer.",
					maxLength: 5000,
				},
				package_dimensions: {
					description: 'The dimensions of this product for shipping purposes.',
					anyOf: [
						{
							type: 'object',
							required: ['height', 'length', 'weight', 'width'],
							properties: {
								height: {
									type: 'number',
									description:
										'Height, in inches. Maximum precision is 2 decimal places.',
								},
								length: {
									type: 'number',
									description:
										'Length, in inches. Maximum precision is 2 decimal places.',
								},
								weight: {
									type: 'number',
									description:
										'Weight, in ounces. Maximum precision is 2 decimal places.',
								},
								width: {
									type: 'number',
									description:
										'Width, in inches. Maximum precision is 2 decimal places.',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				shippable: {
					type: 'boolean',
					description:
						'Whether this product is shipped (i.e., physical goods).',
				},
				statement_descriptor: {
					type: 'string',
					description:
						"An arbitrary string to be displayed on your customer's credit card or bank statement. While most banks display this information consistently, some may display it incorrectly or not at all. This may be up to 22 characters. The statement description may not include ``, `\\`, `\"`, `'` characters, and will appear on your customer's statement in capital letters. Non-ASCII characters are automatically stripped. It must contain at least one letter. May only be set if `type=service`. Only used for subscription payments.",
					maxLength: 22,
				},
				tax_code: {
					description:
						'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
				tax_details: {
					description:
						'Tax details for this product, including the [tax code](https://docs.stripe.com/tax/tax-codes) and an optional performance location.',
					anyOf: [
						{
							type: 'object',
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
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				unit_label: {
					description:
						"A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal. May only be set if `type=service`.",
					anyOf: [
						{ type: 'string', maxLength: 12 },
						{ type: 'string', enum: [''] },
					],
				},
				url: {
					description:
						'A URL of a publicly-accessible webpage for this product.',
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
			},
			required: ['id'],
		},
		output: { $ref: 'product' },
		empty: false,
		bodyAlternatives: [],
	}),
	'promotionCodes.create': () => ({
		id: 'promotionCodes.create',
		method: 'POST',
		path: '/v1/promotion_codes',
		request: 'form',
		response: 'json',
		fields: [
			['active', 'body', 'active'],
			['code', 'body', 'code'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
			['max_redemptions', 'body', 'max_redemptions'],
			['metadata', 'body', 'metadata'],
			['promotion', 'body', 'promotion'],
			['restrictions', 'body', 'restrictions'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description: 'Whether the promotion code is currently active.',
				},
				code: {
					type: 'string',
					description:
						'The customer-facing code. Regardless of case, this code must be unique across all active promotion codes for a specific customer. Valid characters are lower case letters (a-z), upper case letters (A-Z), digits (0-9), and dashes (-). If left blank, we will generate one automatically.',
					maxLength: 500,
				},
				customer: {
					type: 'string',
					description:
						'The customer who can use this promotion code. If not set, all customers can use the promotion code.',
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description:
						'The account representing the customer who can use this promotion code. If not set, all customers can use the promotion code.',
					maxLength: 5000,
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
						"The timestamp at which this promotion code will expire. If the coupon has specified a `redeems_by`, then this value cannot be after the coupon's `redeems_by`.",
				},
				max_redemptions: {
					type: 'integer',
					description:
						"A positive integer specifying the number of times the promotion code can be redeemed. If the coupon has specified a `max_redemptions`, then this value cannot be greater than the coupon's `max_redemptions`.",
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				promotion: {
					type: 'object',
					description: 'The promotion referenced by this promotion code.',
					required: ['type'],
					properties: {
						coupon: {
							type: 'string',
							description:
								'If promotion `type` is `coupon`, the coupon for this promotion code.',
							maxLength: 5000,
						},
						type: {
							type: 'string',
							description: 'Specifies the type of promotion.',
							enum: ['coupon'],
						},
					},
				},
				restrictions: {
					type: 'object',
					description:
						'Settings that restrict the redemption of the promotion code.',
					properties: {
						currency_options: {
							type: 'object',
							description:
								'Promotion codes defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies). Each currency must be different from the `minimum_amount_currency` set on the promotion code.',
							additionalProperties: {
								type: 'object',
								properties: {
									minimum_amount: {
										type: 'integer',
										description:
											'Minimum amount required to redeem this Promotion Code into a Coupon (e.g., a purchase must be $100 or more to work).',
									},
								},
							},
						},
						first_time_transaction: {
							type: 'boolean',
							description:
								'A Boolean indicating if the Promotion Code should only be redeemed for Customers without any successful payments or invoices',
						},
						minimum_amount: {
							type: 'integer',
							description:
								'Minimum amount required to redeem this Promotion Code into a Coupon (e.g., a purchase must be $100 or more to work).',
						},
						minimum_amount_currency: {
							type: 'string',
							format: 'currency',
							description:
								'Three-letter [ISO code](https://stripe.com/docs/currencies) for minimum_amount',
						},
					},
				},
			},
			required: ['promotion'],
		},
		output: { $ref: 'promotion_code' },
		empty: false,
		bodyAlternatives: [],
	}),
	'promotionCodes.get': () => ({
		id: 'promotionCodes.get',
		method: 'GET',
		path: '/v1/promotion_codes/{promotion_code}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['promotion_code', 'path', 'promotion_code'],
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
				promotion_code: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['promotion_code'],
		},
		output: { $ref: 'promotion_code' },
		empty: false,
		bodyAlternatives: [],
	}),
	'promotionCodes.list': () => ({
		id: 'promotionCodes.list',
		method: 'GET',
		path: '/v1/promotion_codes',
		request: 'none',
		response: 'json',
		fields: [
			['active', 'query', 'active'],
			['code', 'query', 'code'],
			['coupon', 'query', 'coupon'],
			['created', 'query', 'created'],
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
				active: {
					type: 'boolean',
					description: 'Filter promotion codes by whether they are active.',
				},
				code: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return promotion codes that have this case-insensitive code.',
				},
				coupon: {
					type: 'string',
					maxLength: 5000,
					description: 'Only return promotion codes for this coupon.',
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
						'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.',
				},
				customer: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return promotion codes that are restricted to this customer.',
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return promotion codes that are restricted to this account representing the customer.',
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
				data: { type: 'array', items: { $ref: 'promotion_code' } },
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
					pattern: '^/v1/promotion_codes',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'promotionCodes.update': () => ({
		id: 'promotionCodes.update',
		method: 'POST',
		path: '/v1/promotion_codes/{promotion_code}',
		request: 'form',
		response: 'json',
		fields: [
			['promotion_code', 'path', 'promotion_code'],
			['active', 'body', 'active'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['restrictions', 'body', 'restrictions'],
		],
		input: {
			type: 'object',
			properties: {
				promotion_code: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				active: {
					type: 'boolean',
					description:
						'Whether the promotion code is currently active. A promotion code can only be reactivated when the coupon is still valid and the promotion code is otherwise redeemable.',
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
				restrictions: {
					type: 'object',
					description:
						'Settings that restrict the redemption of the promotion code.',
					properties: {
						currency_options: {
							type: 'object',
							description:
								'Promotion codes defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies). Each currency must be different from the `minimum_amount_currency` set on the promotion code.',
							additionalProperties: {
								type: 'object',
								properties: {
									minimum_amount: {
										type: 'integer',
										description:
											'Minimum amount required to redeem this Promotion Code into a Coupon (e.g., a purchase must be $100 or more to work).',
									},
								},
							},
						},
					},
				},
			},
			required: ['promotion_code'],
		},
		output: { $ref: 'promotion_code' },
		empty: false,
		bodyAlternatives: [],
	}),
	'quotes.accept': () => ({
		id: 'quotes.accept',
		method: 'POST',
		path: '/v1/quotes/{quote}/accept',
		request: 'form',
		response: 'json',
		fields: [
			['quote', 'path', 'quote'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				quote: {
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
			required: ['quote'],
		},
		output: { $ref: 'quote' },
		empty: false,
		bodyAlternatives: [],
	}),
	'quotes.cancel': () => ({
		id: 'quotes.cancel',
		method: 'POST',
		path: '/v1/quotes/{quote}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['quote', 'path', 'quote'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				quote: {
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
			required: ['quote'],
		},
		output: { $ref: 'quote' },
		empty: false,
		bodyAlternatives: [],
	}),
	'quotes.create': () => ({
		id: 'quotes.create',
		method: 'POST',
		path: '/v1/quotes',
		request: 'form',
		response: 'json',
		fields: [
			['application_fee_amount', 'body', 'application_fee_amount'],
			['application_fee_percent', 'body', 'application_fee_percent'],
			['automatic_tax', 'body', 'automatic_tax'],
			['collection_method', 'body', 'collection_method'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['default_tax_rates', 'body', 'default_tax_rates'],
			['description', 'body', 'description'],
			['discounts', 'body', 'discounts'],
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
			['footer', 'body', 'footer'],
			['from_quote', 'body', 'from_quote'],
			['header', 'body', 'header'],
			['invoice_settings', 'body', 'invoice_settings'],
			['line_items', 'body', 'line_items'],
			['metadata', 'body', 'metadata'],
			['on_behalf_of', 'body', 'on_behalf_of'],
			['subscription_data', 'body', 'subscription_data'],
			['test_clock', 'body', 'test_clock'],
			['transfer_data', 'body', 'transfer_data'],
		],
		input: {
			type: 'object',
			properties: {
				application_fee_amount: {
					description:
						"The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. There cannot be any line items with recurring prices when using this field.",
					anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
				},
				application_fee_percent: {
					description:
						"A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. There must be at least 1 line item with a recurring price to use this field.",
					anyOf: [{ type: 'number' }, { type: 'string', enum: [''] }],
				},
				automatic_tax: {
					type: 'object',
					description:
						'Settings for automatic tax lookup for this quote and resulting invoices and subscriptions.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								'Controls whether Stripe will automatically compute tax on the resulting invoices or subscriptions as well as the quote itself.',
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
				collection_method: {
					type: 'string',
					description:
						'Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay invoices at the end of the subscription cycle or at invoice finalization using the default payment method attached to the subscription or customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically`.',
					enum: ['charge_automatically', 'send_invoice'],
				},
				customer: {
					type: 'string',
					description:
						'The customer for which this quote belongs to. A customer is required before finalizing the quote. Once specified, it cannot be changed.',
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description:
						'The account for which this quote belongs to. A customer or account is required before finalizing the quote. Once specified, it cannot be changed.',
					maxLength: 5000,
				},
				default_tax_rates: {
					description:
						'The tax rates that will apply to any line item that does not have `tax_rates` set.',
					anyOf: [
						{ type: 'array', items: { type: 'string', maxLength: 5000 } },
						{ type: 'string', enum: [''] },
					],
				},
				description: {
					description:
						'A description that will be displayed on the quote PDF. If no value is passed, the default description configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.',
					anyOf: [
						{ type: 'string', maxLength: 500 },
						{ type: 'string', enum: [''] },
					],
				},
				discounts: {
					description: 'The discounts applied to the quote.',
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'object',
								properties: {
									coupon: {
										type: 'string',
										description:
											'ID of the coupon to create a new discount for.',
										maxLength: 5000,
									},
									discount: {
										type: 'string',
										description:
											'ID of an existing discount on the object (or one of its ancestors) to reuse.',
										maxLength: 5000,
									},
									promotion_code: {
										type: 'string',
										description:
											'ID of the promotion code to create a new discount for.',
										maxLength: 5000,
									},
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
				expires_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'A future timestamp on which the quote will be canceled if in `open` or `draft` status. Measured in seconds since the Unix epoch. If no value is passed, the default expiration date configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.',
				},
				footer: {
					description:
						'A footer that will be displayed on the quote PDF. If no value is passed, the default footer configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.',
					anyOf: [
						{ type: 'string', maxLength: 500 },
						{ type: 'string', enum: [''] },
					],
				},
				from_quote: {
					type: 'object',
					description:
						'Clone an existing quote. The new quote will be created in `status=draft`. When using this parameter, you cannot specify any other parameters except for `expires_at`.',
					required: ['quote'],
					properties: {
						is_revision: {
							type: 'boolean',
							description:
								'Whether this quote is a revision of the previous quote.',
						},
						quote: {
							type: 'string',
							description: 'The `id` of the quote that will be cloned.',
							maxLength: 5000,
						},
					},
				},
				header: {
					description:
						'A header that will be displayed on the quote PDF. If no value is passed, the default header configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.',
					anyOf: [
						{ type: 'string', maxLength: 50 },
						{ type: 'string', enum: [''] },
					],
				},
				invoice_settings: {
					type: 'object',
					description:
						'All invoices will be billed using the specified settings.',
					properties: {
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
						days_until_due: {
							type: 'integer',
							description:
								'Number of days within which a customer must pay the invoice generated by this quote. This value will be `null` for quotes where `collection_method=charge_automatically`.',
						},
						description: {
							description:
								'An arbitrary string attached to the object. Often useful for displaying to users.',
							anyOf: [
								{ type: 'string', maxLength: 500 },
								{ type: 'string', enum: [''] },
							],
						},
						footer: {
							description: 'Footer to be displayed on the invoice.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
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
									description: 'Type of the account referenced in the request.',
									enum: ['account', 'self'],
								},
							},
						},
					},
				},
				line_items: {
					type: 'array',
					description:
						'A list of line items the customer is being quoted for. Each line item includes information about the product, the quantity, and the resulting cost.',
					items: {
						type: 'object',
						properties: {
							discounts: {
								description:
									'The discounts applied to this line item. Repeating coupons are only supported for recurring prices.',
								anyOf: [
									{
										type: 'array',
										items: {
											type: 'object',
											properties: {
												coupon: {
													type: 'string',
													description:
														'ID of the coupon to create a new discount for.',
													maxLength: 5000,
												},
												discount: {
													type: 'string',
													description:
														'ID of an existing discount on the object (or one of its ancestors) to reuse.',
													maxLength: 5000,
												},
												promotion_code: {
													type: 'string',
													description:
														'ID of the promotion code to create a new discount for.',
													maxLength: 5000,
												},
											},
										},
									},
									{ type: 'string', enum: [''] },
								],
							},
							price: {
								type: 'string',
								description:
									'The ID of the price object. One of `price` or `price_data` is required.',
								maxLength: 5000,
							},
							price_data: {
								type: 'object',
								description:
									'Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline. One of `price` or `price_data` is required.',
								required: ['currency', 'product'],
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
											'The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.',
										maxLength: 5000,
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
											'A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.',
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
								description: 'The quantity of the line item.',
							},
							tax_rates: {
								description:
									'The tax rates which apply to the line item. When set, the `default_tax_rates` on the quote do not apply to this line item.',
								anyOf: [
									{ type: 'array', items: { type: 'string', maxLength: 5000 } },
									{ type: 'string', enum: [''] },
								],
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
				on_behalf_of: {
					description: 'The account on behalf of which to charge.',
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
				subscription_data: {
					type: 'object',
					description:
						'When creating a subscription or subscription schedule, the specified configuration data will be used. There must be at least one line item with a recurring price for a subscription or subscription schedule to be created. A subscription schedule is created if `subscription_data[effective_date]` is present and in the future, otherwise a subscription is created.',
					properties: {
						billing_mode: {
							type: 'object',
							description:
								'Controls how prorations and invoices for subscriptions are calculated and orchestrated.',
							required: ['type'],
							properties: {
								flexible: {
									type: 'object',
									description: 'Configure behavior for flexible billing mode.',
									properties: {
										proration_discounts: {
											type: 'string',
											description:
												'Controls how invoices and invoice items display proration amounts and discount amounts.',
											enum: ['included', 'itemized'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Controls the calculation and orchestration of prorations and invoices for subscriptions. If no value is passed, the default is `flexible`.',
									enum: ['classic', 'flexible'],
								},
							},
						},
						description: {
							type: 'string',
							description:
								"The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.",
							maxLength: 500,
						},
						effective_date: {
							description:
								'When creating a new subscription, the date of which the subscription schedule will start after the quote is accepted. The `effective_date` is ignored if it is in the past when the quote is accepted.',
							anyOf: [
								{
									type: 'string',
									enum: ['current_period_end'],
									maxLength: 5000,
								},
								{ type: 'integer', format: 'unix-time' },
								{ type: 'string', enum: [''] },
							],
						},
						metadata: {
							type: 'object',
							description:
								"Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will set metadata on the subscription or subscription schedule when the quote is accepted. If a recurring price is included in `line_items`, this field will be passed to the resulting subscription's `metadata` field. If `subscription_data.effective_date` is used, this field will be passed to the resulting subscription schedule's `phases.metadata` field. Unlike object-level metadata, this field is declarative. Updates will clear prior values.",
							additionalProperties: { type: 'string' },
						},
						trial_period_days: {
							description:
								'Integer representing the number of trial period days before the customer is charged for the first time.',
							anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
						},
					},
				},
				test_clock: {
					type: 'string',
					description: 'ID of the test clock to attach to the quote.',
					maxLength: 5000,
				},
				transfer_data: {
					description:
						'The data with which to automatically create a Transfer for each of the invoices.',
					anyOf: [
						{
							type: 'object',
							required: ['destination'],
							properties: {
								amount: {
									type: 'integer',
									description:
										'The amount that will be transferred automatically when the invoice is paid. If no amount is set, the full amount is transferred. There cannot be any line items with recurring prices when using this field.',
								},
								amount_percent: {
									type: 'number',
									description:
										'A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination. There must be at least 1 line item with a recurring price to use this field.',
								},
								destination: {
									type: 'string',
									description: 'ID of an existing, connected Stripe account.',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: [],
		},
		output: { $ref: 'quote' },
		empty: false,
		bodyAlternatives: [],
	}),
	'quotes.finalizeQuote': () => ({
		id: 'quotes.finalizeQuote',
		method: 'POST',
		path: '/v1/quotes/{quote}/finalize',
		request: 'form',
		response: 'json',
		fields: [
			['quote', 'path', 'quote'],
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
		],
		input: {
			type: 'object',
			properties: {
				quote: {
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
					type: 'integer',
					format: 'unix-time',
					description:
						'A future timestamp on which the quote will be canceled if in `open` or `draft` status. Measured in seconds since the Unix epoch.',
				},
			},
			required: ['quote'],
		},
		output: { $ref: 'quote' },
		empty: false,
		bodyAlternatives: [],
	}),
	'quotes.get': () => ({
		id: 'quotes.get',
		method: 'GET',
		path: '/v1/quotes/{quote}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['quote', 'path', 'quote'],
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
				quote: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['quote'],
		},
		output: { $ref: 'quote' },
		empty: false,
		bodyAlternatives: [],
	}),
	'quotes.list': () => ({
		id: 'quotes.list',
		method: 'GET',
		path: '/v1/quotes',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'query', 'customer'],
			['customer_account', 'query', 'customer_account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
			['test_clock', 'query', 'test_clock'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
					type: 'string',
					maxLength: 5000,
					description: "The ID of the customer whose quotes you're retrieving.",
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						"The ID of the account representing the customer whose quotes you're retrieving.",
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
				status: {
					type: 'string',
					enum: ['accepted', 'canceled', 'draft', 'open'],
					description: 'The status of the quote.',
				},
				test_clock: {
					type: 'string',
					maxLength: 5000,
					description:
						'Provides a list of quotes that are associated with the specified test clock. The response will not include quotes with test clocks if this and the customer parameter is not set.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'quote' } },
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
					pattern: '^/v1/quotes',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'quotes.listComputedUpfrontLineItems': () => ({
		id: 'quotes.listComputedUpfrontLineItems',
		method: 'GET',
		path: '/v1/quotes/{quote}/computed_upfront_line_items',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['quote', 'path', 'quote'],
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
				quote: {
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
			required: ['quote'],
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
	'quotes.listLineItems': () => ({
		id: 'quotes.listLineItems',
		method: 'GET',
		path: '/v1/quotes/{quote}/line_items',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['quote', 'path', 'quote'],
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
				quote: {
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
			required: ['quote'],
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
	'quotes.pdf': () => ({
		id: 'quotes.pdf',
		method: 'GET',
		path: '/v1/quotes/{quote}/pdf',
		host: 'https://files.stripe.com',
		request: 'none',
		response: 'file',
		fields: [
			['expand', 'query', 'expand'],
			['quote', 'path', 'quote'],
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
				quote: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['quote'],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'quotes.update': () => ({
		id: 'quotes.update',
		method: 'POST',
		path: '/v1/quotes/{quote}',
		request: 'form',
		response: 'json',
		fields: [
			['quote', 'path', 'quote'],
			['application_fee_amount', 'body', 'application_fee_amount'],
			['application_fee_percent', 'body', 'application_fee_percent'],
			['automatic_tax', 'body', 'automatic_tax'],
			['collection_method', 'body', 'collection_method'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['default_tax_rates', 'body', 'default_tax_rates'],
			['description', 'body', 'description'],
			['discounts', 'body', 'discounts'],
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
			['footer', 'body', 'footer'],
			['header', 'body', 'header'],
			['invoice_settings', 'body', 'invoice_settings'],
			['line_items', 'body', 'line_items'],
			['metadata', 'body', 'metadata'],
			['on_behalf_of', 'body', 'on_behalf_of'],
			['subscription_data', 'body', 'subscription_data'],
			['transfer_data', 'body', 'transfer_data'],
		],
		input: {
			type: 'object',
			properties: {
				quote: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				application_fee_amount: {
					description:
						"The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. There cannot be any line items with recurring prices when using this field.",
					anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
				},
				application_fee_percent: {
					description:
						"A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. There must be at least 1 line item with a recurring price to use this field.",
					anyOf: [{ type: 'number' }, { type: 'string', enum: [''] }],
				},
				automatic_tax: {
					type: 'object',
					description:
						'Settings for automatic tax lookup for this quote and resulting invoices and subscriptions.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								'Controls whether Stripe will automatically compute tax on the resulting invoices or subscriptions as well as the quote itself.',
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
				collection_method: {
					type: 'string',
					description:
						'Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay invoices at the end of the subscription cycle or at invoice finalization using the default payment method attached to the subscription or customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically`.',
					enum: ['charge_automatically', 'send_invoice'],
				},
				customer: {
					type: 'string',
					description:
						'The customer for which this quote belongs to. A customer is required before finalizing the quote. Once specified, it cannot be changed.',
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description:
						'The account for which this quote belongs to. A customer or account is required before finalizing the quote. Once specified, it cannot be changed.',
					maxLength: 5000,
				},
				default_tax_rates: {
					description:
						'The tax rates that will apply to any line item that does not have `tax_rates` set.',
					anyOf: [
						{ type: 'array', items: { type: 'string', maxLength: 5000 } },
						{ type: 'string', enum: [''] },
					],
				},
				description: {
					description: 'A description that will be displayed on the quote PDF.',
					anyOf: [
						{ type: 'string', maxLength: 500 },
						{ type: 'string', enum: [''] },
					],
				},
				discounts: {
					description: 'The discounts applied to the quote.',
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'object',
								properties: {
									coupon: {
										type: 'string',
										description:
											'ID of the coupon to create a new discount for.',
										maxLength: 5000,
									},
									discount: {
										type: 'string',
										description:
											'ID of an existing discount on the object (or one of its ancestors) to reuse.',
										maxLength: 5000,
									},
									promotion_code: {
										type: 'string',
										description:
											'ID of the promotion code to create a new discount for.',
										maxLength: 5000,
									},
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
				expires_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'A future timestamp on which the quote will be canceled if in `open` or `draft` status. Measured in seconds since the Unix epoch.',
				},
				footer: {
					description: 'A footer that will be displayed on the quote PDF.',
					anyOf: [
						{ type: 'string', maxLength: 500 },
						{ type: 'string', enum: [''] },
					],
				},
				header: {
					description: 'A header that will be displayed on the quote PDF.',
					anyOf: [
						{ type: 'string', maxLength: 50 },
						{ type: 'string', enum: [''] },
					],
				},
				invoice_settings: {
					type: 'object',
					description:
						'All invoices will be billed using the specified settings.',
					properties: {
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
						days_until_due: {
							type: 'integer',
							description:
								'Number of days within which a customer must pay the invoice generated by this quote. This value will be `null` for quotes where `collection_method=charge_automatically`.',
						},
						description: {
							description:
								'An arbitrary string attached to the object. Often useful for displaying to users.',
							anyOf: [
								{ type: 'string', maxLength: 500 },
								{ type: 'string', enum: [''] },
							],
						},
						footer: {
							description: 'Footer to be displayed on the invoice.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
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
									description: 'Type of the account referenced in the request.',
									enum: ['account', 'self'],
								},
							},
						},
					},
				},
				line_items: {
					type: 'array',
					description:
						'A list of line items the customer is being quoted for. Each line item includes information about the product, the quantity, and the resulting cost.',
					items: {
						type: 'object',
						properties: {
							discounts: {
								description:
									'The discounts applied to this line item. Repeating coupons are only supported for recurring prices.',
								anyOf: [
									{
										type: 'array',
										items: {
											type: 'object',
											properties: {
												coupon: {
													type: 'string',
													description:
														'ID of the coupon to create a new discount for.',
													maxLength: 5000,
												},
												discount: {
													type: 'string',
													description:
														'ID of an existing discount on the object (or one of its ancestors) to reuse.',
													maxLength: 5000,
												},
												promotion_code: {
													type: 'string',
													description:
														'ID of the promotion code to create a new discount for.',
													maxLength: 5000,
												},
											},
										},
									},
									{ type: 'string', enum: [''] },
								],
							},
							id: {
								type: 'string',
								description: 'The ID of an existing line item on the quote.',
								maxLength: 5000,
							},
							price: {
								type: 'string',
								description:
									'The ID of the price object. One of `price` or `price_data` is required.',
								maxLength: 5000,
							},
							price_data: {
								type: 'object',
								description:
									'Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline. One of `price` or `price_data` is required.',
								required: ['currency', 'product'],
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
											'The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.',
										maxLength: 5000,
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
											'A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.',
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
								description: 'The quantity of the line item.',
							},
							tax_rates: {
								description:
									'The tax rates which apply to the line item. When set, the `default_tax_rates` on the quote do not apply to this line item.',
								anyOf: [
									{ type: 'array', items: { type: 'string', maxLength: 5000 } },
									{ type: 'string', enum: [''] },
								],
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
				on_behalf_of: {
					description: 'The account on behalf of which to charge.',
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
				subscription_data: {
					type: 'object',
					description:
						'When creating a subscription or subscription schedule, the specified configuration data will be used. There must be at least one line item with a recurring price for a subscription or subscription schedule to be created. A subscription schedule is created if `subscription_data[effective_date]` is present and in the future, otherwise a subscription is created.',
					properties: {
						description: {
							description:
								"The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.",
							anyOf: [
								{ type: 'string', maxLength: 500 },
								{ type: 'string', enum: [''] },
							],
						},
						effective_date: {
							description:
								'When creating a new subscription, the date of which the subscription schedule will start after the quote is accepted. The `effective_date` is ignored if it is in the past when the quote is accepted.',
							anyOf: [
								{
									type: 'string',
									enum: ['current_period_end'],
									maxLength: 5000,
								},
								{ type: 'integer', format: 'unix-time' },
								{ type: 'string', enum: [''] },
							],
						},
						metadata: {
							type: 'object',
							description:
								"Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will set metadata on the subscription or subscription schedule when the quote is accepted. If a recurring price is included in `line_items`, this field will be passed to the resulting subscription's `metadata` field. If `subscription_data.effective_date` is used, this field will be passed to the resulting subscription schedule's `phases.metadata` field. Unlike object-level metadata, this field is declarative. Updates will clear prior values.",
							additionalProperties: { type: 'string' },
						},
						trial_period_days: {
							description:
								'Integer representing the number of trial period days before the customer is charged for the first time.',
							anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
						},
					},
				},
				transfer_data: {
					description:
						'The data with which to automatically create a Transfer for each of the invoices.',
					anyOf: [
						{
							type: 'object',
							required: ['destination'],
							properties: {
								amount: {
									type: 'integer',
									description:
										'The amount that will be transferred automatically when the invoice is paid. If no amount is set, the full amount is transferred. There cannot be any line items with recurring prices when using this field.',
								},
								amount_percent: {
									type: 'number',
									description:
										'A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination. There must be at least 1 line item with a recurring price to use this field.',
								},
								destination: {
									type: 'string',
									description: 'ID of an existing, connected Stripe account.',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['quote'],
		},
		output: { $ref: 'quote' },
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.earlyFraudWarnings.get': () => ({
		id: 'radar.earlyFraudWarnings.get',
		method: 'GET',
		path: '/v1/radar/early_fraud_warnings/{early_fraud_warning}',
		request: 'none',
		response: 'json',
		fields: [
			['early_fraud_warning', 'path', 'early_fraud_warning'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				early_fraud_warning: {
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
			required: ['early_fraud_warning'],
		},
		output: { $ref: 'radar.early_fraud_warning' },
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.earlyFraudWarnings.list': () => ({
		id: 'radar.earlyFraudWarnings.list',
		method: 'GET',
		path: '/v1/radar/early_fraud_warnings',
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
					description:
						'Only return early fraud warnings for the charge specified by this charge ID.',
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
						'Only return early fraud warnings that were created during the given date interval.',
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
						'Only return early fraud warnings for charges that were created by the PaymentIntent specified by this PaymentIntent ID.',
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
				data: { type: 'array', items: { $ref: 'radar.early_fraud_warning' } },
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
					pattern: '^/v1/radar/early_fraud_warnings',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.paymentEvaluations.create': () => ({
		id: 'radar.paymentEvaluations.create',
		method: 'POST',
		path: '/v1/radar/payment_evaluations',
		request: 'form',
		response: 'json',
		fields: [
			[
				'client_device_metadata_details',
				'body',
				'client_device_metadata_details',
			],
			['customer_details', 'body', 'customer_details'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['payment_details', 'body', 'payment_details'],
		],
		input: {
			type: 'object',
			properties: {
				client_device_metadata_details: {
					type: 'object',
					description:
						'Details about the Client Device Metadata to associate with the payment evaluation.',
					required: ['radar_session'],
					properties: {
						radar_session: {
							type: 'string',
							description:
								'ID for the Radar Session to associate with the payment evaluation. A [Radar Session](https://docs.stripe.com/radar/radar-session) is a snapshot of the browser metadata and device details that help Radar make more accurate predictions on your payments.',
							maxLength: 5000,
						},
					},
				},
				customer_details: {
					type: 'object',
					description:
						'Details about the customer associated with the payment evaluation.',
					properties: {
						customer: {
							type: 'string',
							description:
								'The ID of the customer associated with the payment evaluation.',
							maxLength: 5000,
						},
						customer_account: {
							type: 'string',
							description:
								'The ID of the Account representing the customer associated with the payment evaluation.',
							maxLength: 5000,
						},
						email: {
							type: 'string',
							description: "The customer's email address.",
							maxLength: 800,
						},
						name: {
							type: 'string',
							description: "The customer's full name or business name.",
							maxLength: 5000,
						},
						phone: {
							type: 'string',
							description: "The customer's phone number.",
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
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				payment_details: {
					type: 'object',
					description: 'Details about the payment.',
					required: ['amount', 'currency', 'payment_method_details'],
					properties: {
						amount: {
							type: 'integer',
							description:
								'The intended amount to collect with this payment. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (for example, 100 cents to charge 1.00 USD or 100 to charge 100 Yen, a zero-decimal currency).',
						},
						currency: {
							type: 'string',
							format: 'currency',
							description:
								'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
						},
						description: {
							type: 'string',
							description:
								'An arbitrary string attached to the object. Often useful for displaying to users.',
							maxLength: 5000,
						},
						money_movement_details: {
							type: 'object',
							description:
								"Details about the payment's customer presence and type.",
							required: ['money_movement_type'],
							properties: {
								card: {
									type: 'object',
									description: 'Describes card money movement details.',
									properties: {
										customer_presence: {
											type: 'string',
											description:
												'Describes the presence of the customer during the payment.',
											enum: ['off_session', 'on_session'],
										},
										payment_type: {
											type: 'string',
											description: 'Describes the type of payment.',
											enum: [
												'one_off',
												'recurring',
												'setup_one_off',
												'setup_recurring',
											],
										},
									},
								},
								money_movement_type: {
									type: 'string',
									description: 'Describes the type of money movement.',
									enum: ['card'],
								},
							},
						},
						payment_method_details: {
							type: 'object',
							description:
								'Details about the payment method to use for the payment.',
							required: ['payment_method'],
							properties: {
								billing_details: {
									type: 'object',
									description:
										'Billing information associated with the payment evaluation.',
									properties: {
										address: {
											type: 'object',
											description: 'Billing address.',
											properties: {
												city: {
													type: 'string',
													description:
														'City, district, suburb, town, or village.',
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
											description: 'Email address.',
											maxLength: 800,
										},
										name: {
											type: 'string',
											description: 'Full name.',
											maxLength: 5000,
										},
										phone: {
											type: 'string',
											description:
												'Billing phone number (including extension).',
										},
									},
								},
								payment_method: {
									type: 'string',
									description:
										'ID of the payment method used in this payment evaluation.',
									maxLength: 5000,
								},
							},
						},
						shipping_details: {
							type: 'object',
							description: 'Shipping details for the payment evaluation.',
							properties: {
								address: {
									type: 'object',
									description: 'Shipping address.',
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
									description: 'Shipping name.',
									maxLength: 5000,
								},
								phone: {
									type: 'string',
									description: 'Shipping phone number.',
								},
							},
						},
						statement_descriptor: {
							type: 'string',
							description: 'Payment statement descriptor.',
							maxLength: 5000,
						},
					},
				},
			},
			required: ['customer_details', 'payment_details'],
		},
		output: { $ref: 'radar.payment_evaluation' },
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.valueListItems.create': () => ({
		id: 'radar.valueListItems.create',
		method: 'POST',
		path: '/v1/radar/value_list_items',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['value', 'body', 'value'],
			['value_list', 'body', 'value_list'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				value: {
					type: 'string',
					description:
						'The value of the item (whose type must match the type of the parent value list).',
					maxLength: 800,
				},
				value_list: {
					type: 'string',
					description:
						'The identifier of the value list which the created item will be added to.',
					maxLength: 5000,
				},
			},
			required: ['value', 'value_list'],
		},
		output: { $ref: 'radar.value_list_item' },
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.valueListItems.delete': () => ({
		id: 'radar.valueListItems.delete',
		method: 'DELETE',
		path: '/v1/radar/value_list_items/{item}',
		request: 'none',
		response: 'json',
		fields: [['item', 'path', 'item']],
		input: {
			type: 'object',
			properties: {
				item: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['item'],
		},
		output: { $ref: 'deleted_radar.value_list_item' },
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.valueListItems.get': () => ({
		id: 'radar.valueListItems.get',
		method: 'GET',
		path: '/v1/radar/value_list_items/{item}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['item', 'path', 'item'],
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
				item: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['item'],
		},
		output: { $ref: 'radar.value_list_item' },
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.valueListItems.list': () => ({
		id: 'radar.valueListItems.list',
		method: 'GET',
		path: '/v1/radar/value_list_items',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['value', 'query', 'value'],
			['value_list', 'query', 'value_list'],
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
						'Only return items that were created during the given date interval.',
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
				value: {
					type: 'string',
					maxLength: 800,
					description:
						'Return items belonging to the parent list whose value matches the specified value (using an "is like" match).',
				},
				value_list: {
					type: 'string',
					maxLength: 5000,
					description:
						'Identifier for the parent value list this item belongs to.',
				},
			},
			required: ['value_list'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'radar.value_list_item' } },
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
					pattern: '^/v1/radar/value_list_items',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.valueLists.create': () => ({
		id: 'radar.valueLists.create',
		method: 'POST',
		path: '/v1/radar/value_lists',
		request: 'form',
		response: 'json',
		fields: [
			['alias', 'body', 'alias'],
			['expand', 'body', 'expand'],
			['item_type', 'body', 'item_type'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				alias: {
					type: 'string',
					description: 'The name of the value list for use in rules.',
					maxLength: 100,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				item_type: {
					type: 'string',
					description:
						'Type of the items in the value list. One of `card_fingerprint`, `card_bin`, `crypto_fingerprint`, `email`, `ip_address`, `country`, `string`, `case_sensitive_string`, `customer_id`, `account`, `sepa_debit_fingerprint`, or `us_bank_account_fingerprint`. Use `string` if the item type is unknown or mixed.',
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
					maxLength: 5000,
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				name: {
					type: 'string',
					description: 'The human-readable name of the value list.',
					maxLength: 100,
				},
			},
			required: ['alias', 'name'],
		},
		output: { $ref: 'radar.value_list' },
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.valueLists.delete': () => ({
		id: 'radar.valueLists.delete',
		method: 'DELETE',
		path: '/v1/radar/value_lists/{value_list}',
		request: 'none',
		response: 'json',
		fields: [['value_list', 'path', 'value_list']],
		input: {
			type: 'object',
			properties: {
				value_list: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['value_list'],
		},
		output: { $ref: 'deleted_radar.value_list' },
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.valueLists.get': () => ({
		id: 'radar.valueLists.get',
		method: 'GET',
		path: '/v1/radar/value_lists/{value_list}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['value_list', 'path', 'value_list'],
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
				value_list: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['value_list'],
		},
		output: { $ref: 'radar.value_list' },
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.valueLists.list': () => ({
		id: 'radar.valueLists.list',
		method: 'GET',
		path: '/v1/radar/value_lists',
		request: 'none',
		response: 'json',
		fields: [
			['alias', 'query', 'alias'],
			['contains', 'query', 'contains'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				alias: {
					type: 'string',
					maxLength: 100,
					description:
						'The alias used to reference the value list when writing rules.',
				},
				contains: {
					type: 'string',
					maxLength: 800,
					description:
						'A value contained within a value list - returns all value lists containing this value.',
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
						'Only return value lists that were created during the given date interval.',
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
				data: { type: 'array', items: { $ref: 'radar.value_list' } },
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
					pattern: '^/v1/radar/value_lists',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'radar.valueLists.update': () => ({
		id: 'radar.valueLists.update',
		method: 'POST',
		path: '/v1/radar/value_lists/{value_list}',
		request: 'form',
		response: 'json',
		fields: [
			['value_list', 'path', 'value_list'],
			['alias', 'body', 'alias'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				value_list: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				alias: {
					type: 'string',
					description: 'The name of the value list for use in rules.',
					maxLength: 100,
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
				name: {
					type: 'string',
					description: 'The human-readable name of the value list.',
					maxLength: 100,
				},
			},
			required: ['value_list'],
		},
		output: { $ref: 'radar.value_list' },
		empty: false,
		bodyAlternatives: [],
	}),
	'refunds.cancel': () => ({
		id: 'refunds.cancel',
		method: 'POST',
		path: '/v1/refunds/{refund}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['refund', 'path', 'refund'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				refund: {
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
			required: ['refund'],
		},
		output: { $ref: 'refund' },
		empty: false,
		bodyAlternatives: [],
	}),
	'refunds.create': () => ({
		id: 'refunds.create',
		method: 'POST',
		path: '/v1/refunds',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['charge', 'body', 'charge'],
			['currency', 'body', 'currency'],
			['customer', 'body', 'customer'],
			['expand', 'body', 'expand'],
			['instructions_email', 'body', 'instructions_email'],
			['metadata', 'body', 'metadata'],
			['origin', 'body', 'origin'],
			['payment_intent', 'body', 'payment_intent'],
			['reason', 'body', 'reason'],
			['refund_application_fee', 'body', 'refund_application_fee'],
			['reverse_transfer', 'body', 'reverse_transfer'],
		],
		input: {
			type: 'object',
			properties: {
				amount: { type: 'integer' },
				charge: {
					type: 'string',
					description: 'The identifier of the charge to refund.',
					maxLength: 5000,
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				customer: {
					type: 'string',
					description: 'Customer whose customer balance to refund from.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				instructions_email: {
					type: 'string',
					description:
						'For payment methods without native refund support (e.g., Konbini, PromptPay), use this email from the customer to receive refund instructions.',
					maxLength: 800,
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				origin: {
					type: 'string',
					description: 'Origin of the refund',
					enum: ['customer_balance'],
				},
				payment_intent: {
					type: 'string',
					description: 'The identifier of the PaymentIntent to refund.',
					maxLength: 5000,
				},
				reason: {
					type: 'string',
					description:
						'String indicating the reason for the refund. If set, possible values are `duplicate`, `fraudulent`, and `requested_by_customer`. If you believe the charge to be fraudulent, specifying `fraudulent` as the reason will add the associated card and email to your [block lists](https://docs.stripe.com/radar/lists), and will also help us improve our fraud detection algorithms.',
					enum: ['duplicate', 'fraudulent', 'requested_by_customer'],
					maxLength: 5000,
				},
				refund_application_fee: {
					type: 'boolean',
					description:
						'Boolean indicating whether the application fee should be refunded when refunding this charge. If a full charge refund is given, the full application fee will be refunded. Otherwise, the application fee will be refunded in an amount proportional to the amount of the charge refunded. An application fee can be refunded only by the application that created the charge.',
				},
				reverse_transfer: {
					type: 'boolean',
					description:
						'Boolean indicating whether the transfer should be reversed when refunding this charge. The transfer will be reversed proportionally to the amount being refunded (either the entire or partial amount).A transfer can be reversed only by the application that created the charge.',
				},
			},
			required: [],
		},
		output: { $ref: 'refund' },
		empty: false,
		bodyAlternatives: [],
	}),
	'refunds.get': () => ({
		id: 'refunds.get',
		method: 'GET',
		path: '/v1/refunds/{refund}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['refund', 'path', 'refund'],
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
				refund: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
			},
			required: ['refund'],
		},
		output: { $ref: 'refund' },
		empty: false,
		bodyAlternatives: [],
	}),
	'refunds.list': () => ({
		id: 'refunds.list',
		method: 'GET',
		path: '/v1/refunds',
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
					description:
						'Only return refunds for the charge specified by this charge ID.',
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
						'Only return refunds that were created during the given date interval.',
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
				payment_intent: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return refunds for the PaymentIntent specified by this ID.',
				},
				starting_after: {
					type: 'string',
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
				data: { type: 'array', items: { $ref: 'refund' } },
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
					pattern: '^/v1/refunds',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'refunds.update': () => ({
		id: 'refunds.update',
		method: 'POST',
		path: '/v1/refunds/{refund}',
		request: 'form',
		response: 'json',
		fields: [
			['refund', 'path', 'refund'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				refund: {
					type: 'string',
					description: 'Unique identifier for the object.',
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
			required: ['refund'],
		},
		output: { $ref: 'refund' },
		empty: false,
		bodyAlternatives: [],
	}),
	'reporting.reportRuns.create': () => ({
		id: 'reporting.reportRuns.create',
		method: 'POST',
		path: '/v1/reporting/report_runs',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['parameters', 'body', 'parameters'],
			['report_type', 'body', 'report_type'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				parameters: {
					type: 'object',
					description:
						'Parameters specifying how the report should be run. Different Report Types have different required and optional parameters, listed in the [API Access to Reports](https://docs.stripe.com/reporting/statements/api) documentation.',
					properties: {
						columns: {
							type: 'array',
							description:
								'The set of report columns to include in the report output. If omitted, the Report Type is run with its default column set.',
							items: { type: 'string', maxLength: 5000 },
						},
						connected_account: {
							type: 'string',
							description:
								'Connected account ID to filter for in the report run.',
						},
						currency: {
							type: 'string',
							format: 'currency',
							description:
								'Currency of objects to be included in the report run.',
						},
						interval_end: {
							type: 'integer',
							format: 'unix-time',
							description:
								'Ending timestamp of data to be included in the report run (exclusive).',
						},
						interval_start: {
							type: 'integer',
							format: 'unix-time',
							description:
								'Starting timestamp of data to be included in the report run.',
						},
						payout: {
							type: 'string',
							description: 'Payout ID by which to filter the report run.',
						},
						reporting_category: {
							type: 'string',
							description:
								'Category of balance transactions to be included in the report run.',
							enum: [
								'advance',
								'advance_funding',
								'anticipation_repayment',
								'charge',
								'charge_failure',
								'climate_order_purchase',
								'climate_order_refund',
								'connect_collection_transfer',
								'connect_reserved_funds',
								'contribution',
								'dispute',
								'dispute_reversal',
								'fee',
								'financing_paydown',
								'financing_paydown_reversal',
								'financing_payout',
								'financing_payout_reversal',
								'issuing_authorization_hold',
								'issuing_authorization_release',
								'issuing_dispute',
								'issuing_transaction',
								'network_cost',
								'other_adjustment',
								'partial_capture_reversal',
								'payout',
								'payout_reversal',
								'platform_earning',
								'platform_earning_refund',
								'refund',
								'refund_failure',
								'risk_reserved_funds',
								'tax',
								'topup',
								'topup_reversal',
								'transfer',
								'transfer_reversal',
								'unreconciled_customer_funds',
							],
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
							enum: [
								'Africa/Abidjan',
								'Africa/Accra',
								'Africa/Addis_Ababa',
								'Africa/Algiers',
								'Africa/Asmara',
								'Africa/Asmera',
								'Africa/Bamako',
								'Africa/Bangui',
								'Africa/Banjul',
								'Africa/Bissau',
								'Africa/Blantyre',
								'Africa/Brazzaville',
								'Africa/Bujumbura',
								'Africa/Cairo',
								'Africa/Casablanca',
								'Africa/Ceuta',
								'Africa/Conakry',
								'Africa/Dakar',
								'Africa/Dar_es_Salaam',
								'Africa/Djibouti',
								'Africa/Douala',
								'Africa/El_Aaiun',
								'Africa/Freetown',
								'Africa/Gaborone',
								'Africa/Harare',
								'Africa/Johannesburg',
								'Africa/Juba',
								'Africa/Kampala',
								'Africa/Khartoum',
								'Africa/Kigali',
								'Africa/Kinshasa',
								'Africa/Lagos',
								'Africa/Libreville',
								'Africa/Lome',
								'Africa/Luanda',
								'Africa/Lubumbashi',
								'Africa/Lusaka',
								'Africa/Malabo',
								'Africa/Maputo',
								'Africa/Maseru',
								'Africa/Mbabane',
								'Africa/Mogadishu',
								'Africa/Monrovia',
								'Africa/Nairobi',
								'Africa/Ndjamena',
								'Africa/Niamey',
								'Africa/Nouakchott',
								'Africa/Ouagadougou',
								'Africa/Porto-Novo',
								'Africa/Sao_Tome',
								'Africa/Timbuktu',
								'Africa/Tripoli',
								'Africa/Tunis',
								'Africa/Windhoek',
								'America/Adak',
								'America/Anchorage',
								'America/Anguilla',
								'America/Antigua',
								'America/Araguaina',
								'America/Argentina/Buenos_Aires',
								'America/Argentina/Catamarca',
								'America/Argentina/ComodRivadavia',
								'America/Argentina/Cordoba',
								'America/Argentina/Jujuy',
								'America/Argentina/La_Rioja',
								'America/Argentina/Mendoza',
								'America/Argentina/Rio_Gallegos',
								'America/Argentina/Salta',
								'America/Argentina/San_Juan',
								'America/Argentina/San_Luis',
								'America/Argentina/Tucuman',
								'America/Argentina/Ushuaia',
								'America/Aruba',
								'America/Asuncion',
								'America/Atikokan',
								'America/Atka',
								'America/Bahia',
								'America/Bahia_Banderas',
								'America/Barbados',
								'America/Belem',
								'America/Belize',
								'America/Blanc-Sablon',
								'America/Boa_Vista',
								'America/Bogota',
								'America/Boise',
								'America/Buenos_Aires',
								'America/Cambridge_Bay',
								'America/Campo_Grande',
								'America/Cancun',
								'America/Caracas',
								'America/Catamarca',
								'America/Cayenne',
								'America/Cayman',
								'America/Chicago',
								'America/Chihuahua',
								'America/Ciudad_Juarez',
								'America/Coral_Harbour',
								'America/Cordoba',
								'America/Costa_Rica',
								'America/Coyhaique',
								'America/Creston',
								'America/Cuiaba',
								'America/Curacao',
								'America/Danmarkshavn',
								'America/Dawson',
								'America/Dawson_Creek',
								'America/Denver',
								'America/Detroit',
								'America/Dominica',
								'America/Edmonton',
								'America/Eirunepe',
								'America/El_Salvador',
								'America/Ensenada',
								'America/Fort_Nelson',
								'America/Fort_Wayne',
								'America/Fortaleza',
								'America/Glace_Bay',
								'America/Godthab',
								'America/Goose_Bay',
								'America/Grand_Turk',
								'America/Grenada',
								'America/Guadeloupe',
								'America/Guatemala',
								'America/Guayaquil',
								'America/Guyana',
								'America/Halifax',
								'America/Havana',
								'America/Hermosillo',
								'America/Indiana/Indianapolis',
								'America/Indiana/Knox',
								'America/Indiana/Marengo',
								'America/Indiana/Petersburg',
								'America/Indiana/Tell_City',
								'America/Indiana/Vevay',
								'America/Indiana/Vincennes',
								'America/Indiana/Winamac',
								'America/Indianapolis',
								'America/Inuvik',
								'America/Iqaluit',
								'America/Jamaica',
								'America/Jujuy',
								'America/Juneau',
								'America/Kentucky/Louisville',
								'America/Kentucky/Monticello',
								'America/Knox_IN',
								'America/Kralendijk',
								'America/La_Paz',
								'America/Lima',
								'America/Los_Angeles',
								'America/Louisville',
								'America/Lower_Princes',
								'America/Maceio',
								'America/Managua',
								'America/Manaus',
								'America/Marigot',
								'America/Martinique',
								'America/Matamoros',
								'America/Mazatlan',
								'America/Mendoza',
								'America/Menominee',
								'America/Merida',
								'America/Metlakatla',
								'America/Mexico_City',
								'America/Miquelon',
								'America/Moncton',
								'America/Monterrey',
								'America/Montevideo',
								'America/Montreal',
								'America/Montserrat',
								'America/Nassau',
								'America/New_York',
								'America/Nipigon',
								'America/Nome',
								'America/Noronha',
								'America/North_Dakota/Beulah',
								'America/North_Dakota/Center',
								'America/North_Dakota/New_Salem',
								'America/Nuuk',
								'America/Ojinaga',
								'America/Panama',
								'America/Pangnirtung',
								'America/Paramaribo',
								'America/Phoenix',
								'America/Port-au-Prince',
								'America/Port_of_Spain',
								'America/Porto_Acre',
								'America/Porto_Velho',
								'America/Puerto_Rico',
								'America/Punta_Arenas',
								'America/Rainy_River',
								'America/Rankin_Inlet',
								'America/Recife',
								'America/Regina',
								'America/Resolute',
								'America/Rio_Branco',
								'America/Rosario',
								'America/Santa_Isabel',
								'America/Santarem',
								'America/Santiago',
								'America/Santo_Domingo',
								'America/Sao_Paulo',
								'America/Scoresbysund',
								'America/Shiprock',
								'America/Sitka',
								'America/St_Barthelemy',
								'America/St_Johns',
								'America/St_Kitts',
								'America/St_Lucia',
								'America/St_Thomas',
								'America/St_Vincent',
								'America/Swift_Current',
								'America/Tegucigalpa',
								'America/Thule',
								'America/Thunder_Bay',
								'America/Tijuana',
								'America/Toronto',
								'America/Tortola',
								'America/Vancouver',
								'America/Virgin',
								'America/Whitehorse',
								'America/Winnipeg',
								'America/Yakutat',
								'America/Yellowknife',
								'Antarctica/Casey',
								'Antarctica/Davis',
								'Antarctica/DumontDUrville',
								'Antarctica/Macquarie',
								'Antarctica/Mawson',
								'Antarctica/McMurdo',
								'Antarctica/Palmer',
								'Antarctica/Rothera',
								'Antarctica/South_Pole',
								'Antarctica/Syowa',
								'Antarctica/Troll',
								'Antarctica/Vostok',
								'Arctic/Longyearbyen',
								'Asia/Aden',
								'Asia/Almaty',
								'Asia/Amman',
								'Asia/Anadyr',
								'Asia/Aqtau',
								'Asia/Aqtobe',
								'Asia/Ashgabat',
								'Asia/Ashkhabad',
								'Asia/Atyrau',
								'Asia/Baghdad',
								'Asia/Bahrain',
								'Asia/Baku',
								'Asia/Bangkok',
								'Asia/Barnaul',
								'Asia/Beirut',
								'Asia/Bishkek',
								'Asia/Brunei',
								'Asia/Calcutta',
								'Asia/Chita',
								'Asia/Choibalsan',
								'Asia/Chongqing',
								'Asia/Chungking',
								'Asia/Colombo',
								'Asia/Dacca',
								'Asia/Damascus',
								'Asia/Dhaka',
								'Asia/Dili',
								'Asia/Dubai',
								'Asia/Dushanbe',
								'Asia/Famagusta',
								'Asia/Gaza',
								'Asia/Harbin',
								'Asia/Hebron',
								'Asia/Ho_Chi_Minh',
								'Asia/Hong_Kong',
								'Asia/Hovd',
								'Asia/Irkutsk',
								'Asia/Istanbul',
								'Asia/Jakarta',
								'Asia/Jayapura',
								'Asia/Jerusalem',
								'Asia/Kabul',
								'Asia/Kamchatka',
								'Asia/Karachi',
								'Asia/Kashgar',
								'Asia/Kathmandu',
								'Asia/Katmandu',
								'Asia/Khandyga',
								'Asia/Kolkata',
								'Asia/Krasnoyarsk',
								'Asia/Kuala_Lumpur',
								'Asia/Kuching',
								'Asia/Kuwait',
								'Asia/Macao',
								'Asia/Macau',
								'Asia/Magadan',
								'Asia/Makassar',
								'Asia/Manila',
								'Asia/Muscat',
								'Asia/Nicosia',
								'Asia/Novokuznetsk',
								'Asia/Novosibirsk',
								'Asia/Omsk',
								'Asia/Oral',
								'Asia/Phnom_Penh',
								'Asia/Pontianak',
								'Asia/Pyongyang',
								'Asia/Qatar',
								'Asia/Qostanay',
								'Asia/Qyzylorda',
								'Asia/Rangoon',
								'Asia/Riyadh',
								'Asia/Saigon',
								'Asia/Sakhalin',
								'Asia/Samarkand',
								'Asia/Seoul',
								'Asia/Shanghai',
								'Asia/Singapore',
								'Asia/Srednekolymsk',
								'Asia/Taipei',
								'Asia/Tashkent',
								'Asia/Tbilisi',
								'Asia/Tehran',
								'Asia/Tel_Aviv',
								'Asia/Thimbu',
								'Asia/Thimphu',
								'Asia/Tokyo',
								'Asia/Tomsk',
								'Asia/Ujung_Pandang',
								'Asia/Ulaanbaatar',
								'Asia/Ulan_Bator',
								'Asia/Urumqi',
								'Asia/Ust-Nera',
								'Asia/Vientiane',
								'Asia/Vladivostok',
								'Asia/Yakutsk',
								'Asia/Yangon',
								'Asia/Yekaterinburg',
								'Asia/Yerevan',
								'Atlantic/Azores',
								'Atlantic/Bermuda',
								'Atlantic/Canary',
								'Atlantic/Cape_Verde',
								'Atlantic/Faeroe',
								'Atlantic/Faroe',
								'Atlantic/Jan_Mayen',
								'Atlantic/Madeira',
								'Atlantic/Reykjavik',
								'Atlantic/South_Georgia',
								'Atlantic/St_Helena',
								'Atlantic/Stanley',
								'Australia/ACT',
								'Australia/Adelaide',
								'Australia/Brisbane',
								'Australia/Broken_Hill',
								'Australia/Canberra',
								'Australia/Currie',
								'Australia/Darwin',
								'Australia/Eucla',
								'Australia/Hobart',
								'Australia/LHI',
								'Australia/Lindeman',
								'Australia/Lord_Howe',
								'Australia/Melbourne',
								'Australia/NSW',
								'Australia/North',
								'Australia/Perth',
								'Australia/Queensland',
								'Australia/South',
								'Australia/Sydney',
								'Australia/Tasmania',
								'Australia/Victoria',
								'Australia/West',
								'Australia/Yancowinna',
								'Brazil/Acre',
								'Brazil/DeNoronha',
								'Brazil/East',
								'Brazil/West',
								'CET',
								'CST6CDT',
								'Canada/Atlantic',
								'Canada/Central',
								'Canada/Eastern',
								'Canada/Mountain',
								'Canada/Newfoundland',
								'Canada/Pacific',
								'Canada/Saskatchewan',
								'Canada/Yukon',
								'Chile/Continental',
								'Chile/EasterIsland',
								'Cuba',
								'EET',
								'EST',
								'EST5EDT',
								'Egypt',
								'Eire',
								'Etc/GMT',
								'Etc/GMT+0',
								'Etc/GMT+1',
								'Etc/GMT+10',
								'Etc/GMT+11',
								'Etc/GMT+12',
								'Etc/GMT+2',
								'Etc/GMT+3',
								'Etc/GMT+4',
								'Etc/GMT+5',
								'Etc/GMT+6',
								'Etc/GMT+7',
								'Etc/GMT+8',
								'Etc/GMT+9',
								'Etc/GMT-0',
								'Etc/GMT-1',
								'Etc/GMT-10',
								'Etc/GMT-11',
								'Etc/GMT-12',
								'Etc/GMT-13',
								'Etc/GMT-14',
								'Etc/GMT-2',
								'Etc/GMT-3',
								'Etc/GMT-4',
								'Etc/GMT-5',
								'Etc/GMT-6',
								'Etc/GMT-7',
								'Etc/GMT-8',
								'Etc/GMT-9',
								'Etc/GMT0',
								'Etc/Greenwich',
								'Etc/UCT',
								'Etc/UTC',
								'Etc/Universal',
								'Etc/Zulu',
								'Europe/Amsterdam',
								'Europe/Andorra',
								'Europe/Astrakhan',
								'Europe/Athens',
								'Europe/Belfast',
								'Europe/Belgrade',
								'Europe/Berlin',
								'Europe/Bratislava',
								'Europe/Brussels',
								'Europe/Bucharest',
								'Europe/Budapest',
								'Europe/Busingen',
								'Europe/Chisinau',
								'Europe/Copenhagen',
								'Europe/Dublin',
								'Europe/Gibraltar',
								'Europe/Guernsey',
								'Europe/Helsinki',
								'Europe/Isle_of_Man',
								'Europe/Istanbul',
								'Europe/Jersey',
								'Europe/Kaliningrad',
								'Europe/Kiev',
								'Europe/Kirov',
								'Europe/Kyiv',
								'Europe/Lisbon',
								'Europe/Ljubljana',
								'Europe/London',
								'Europe/Luxembourg',
								'Europe/Madrid',
								'Europe/Malta',
								'Europe/Mariehamn',
								'Europe/Minsk',
								'Europe/Monaco',
								'Europe/Moscow',
								'Europe/Nicosia',
								'Europe/Oslo',
								'Europe/Paris',
								'Europe/Podgorica',
								'Europe/Prague',
								'Europe/Riga',
								'Europe/Rome',
								'Europe/Samara',
								'Europe/San_Marino',
								'Europe/Sarajevo',
								'Europe/Saratov',
								'Europe/Simferopol',
								'Europe/Skopje',
								'Europe/Sofia',
								'Europe/Stockholm',
								'Europe/Tallinn',
								'Europe/Tirane',
								'Europe/Tiraspol',
								'Europe/Ulyanovsk',
								'Europe/Uzhgorod',
								'Europe/Vaduz',
								'Europe/Vatican',
								'Europe/Vienna',
								'Europe/Vilnius',
								'Europe/Volgograd',
								'Europe/Warsaw',
								'Europe/Zagreb',
								'Europe/Zaporozhye',
								'Europe/Zurich',
								'Factory',
								'GB',
								'GB-Eire',
								'GMT',
								'GMT+0',
								'GMT-0',
								'GMT0',
								'Greenwich',
								'HST',
								'Hongkong',
								'Iceland',
								'Indian/Antananarivo',
								'Indian/Chagos',
								'Indian/Christmas',
								'Indian/Cocos',
								'Indian/Comoro',
								'Indian/Kerguelen',
								'Indian/Mahe',
								'Indian/Maldives',
								'Indian/Mauritius',
								'Indian/Mayotte',
								'Indian/Reunion',
								'Iran',
								'Israel',
								'Jamaica',
								'Japan',
								'Kwajalein',
								'Libya',
								'MET',
								'MST',
								'MST7MDT',
								'Mexico/BajaNorte',
								'Mexico/BajaSur',
								'Mexico/General',
								'NZ',
								'NZ-CHAT',
								'Navajo',
								'PRC',
								'PST8PDT',
								'Pacific/Apia',
								'Pacific/Auckland',
								'Pacific/Bougainville',
								'Pacific/Chatham',
								'Pacific/Chuuk',
								'Pacific/Easter',
								'Pacific/Efate',
								'Pacific/Enderbury',
								'Pacific/Fakaofo',
								'Pacific/Fiji',
								'Pacific/Funafuti',
								'Pacific/Galapagos',
								'Pacific/Gambier',
								'Pacific/Guadalcanal',
								'Pacific/Guam',
								'Pacific/Honolulu',
								'Pacific/Johnston',
								'Pacific/Kanton',
								'Pacific/Kiritimati',
								'Pacific/Kosrae',
								'Pacific/Kwajalein',
								'Pacific/Majuro',
								'Pacific/Marquesas',
								'Pacific/Midway',
								'Pacific/Nauru',
								'Pacific/Niue',
								'Pacific/Norfolk',
								'Pacific/Noumea',
								'Pacific/Pago_Pago',
								'Pacific/Palau',
								'Pacific/Pitcairn',
								'Pacific/Pohnpei',
								'Pacific/Ponape',
								'Pacific/Port_Moresby',
								'Pacific/Rarotonga',
								'Pacific/Saipan',
								'Pacific/Samoa',
								'Pacific/Tahiti',
								'Pacific/Tarawa',
								'Pacific/Tongatapu',
								'Pacific/Truk',
								'Pacific/Wake',
								'Pacific/Wallis',
								'Pacific/Yap',
								'Poland',
								'Portugal',
								'ROC',
								'ROK',
								'Singapore',
								'Turkey',
								'UCT',
								'US/Alaska',
								'US/Aleutian',
								'US/Arizona',
								'US/Central',
								'US/East-Indiana',
								'US/Eastern',
								'US/Hawaii',
								'US/Indiana-Starke',
								'US/Michigan',
								'US/Mountain',
								'US/Pacific',
								'US/Pacific-New',
								'US/Samoa',
								'UTC',
								'Universal',
								'W-SU',
								'WET',
								'Zulu',
							],
							maxLength: 5000,
						},
					},
				},
				report_type: {
					type: 'string',
					description:
						'The ID of the [report type](https://docs.stripe.com/reporting/statements/api#report-types) to run, such as `"balance.summary.1"`.',
				},
			},
			required: ['report_type'],
		},
		output: { $ref: 'reporting.report_run' },
		empty: false,
		bodyAlternatives: [],
	}),
	'reporting.reportRuns.get': () => ({
		id: 'reporting.reportRuns.get',
		method: 'GET',
		path: '/v1/reporting/report_runs/{report_run}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['report_run', 'path', 'report_run'],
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
				report_run: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['report_run'],
		},
		output: { $ref: 'reporting.report_run' },
		empty: false,
		bodyAlternatives: [],
	}),
	'reporting.reportRuns.list': () => ({
		id: 'reporting.reportRuns.list',
		method: 'GET',
		path: '/v1/reporting/report_runs',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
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
						'Only return Report Runs that were created during the given date interval.',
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
				data: { type: 'array', items: { $ref: 'reporting.report_run' } },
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
					pattern: '^/v1/reporting/report_runs',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'reporting.reportTypes.get': () => ({
		id: 'reporting.reportTypes.get',
		method: 'GET',
		path: '/v1/reporting/report_types/{report_type}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['report_type', 'path', 'report_type'],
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
				report_type: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
			},
			required: ['report_type'],
		},
		output: { $ref: 'reporting.report_type' },
		empty: false,
		bodyAlternatives: [],
	}),
	'reporting.reportTypes.list': () => ({
		id: 'reporting.reportTypes.list',
		method: 'GET',
		path: '/v1/reporting/report_types',
		request: 'none',
		response: 'json',
		fields: [['expand', 'query', 'expand']],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'reporting.report_type' } },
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
	'reviews.approve': () => ({
		id: 'reviews.approve',
		method: 'POST',
		path: '/v1/reviews/{review}/approve',
		request: 'form',
		response: 'json',
		fields: [
			['review', 'path', 'review'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				review: {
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
			required: ['review'],
		},
		output: { $ref: 'review' },
		empty: false,
		bodyAlternatives: [],
	}),
	'reviews.get': () => ({
		id: 'reviews.get',
		method: 'GET',
		path: '/v1/reviews/{review}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['review', 'path', 'review'],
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
				review: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['review'],
		},
		output: { $ref: 'review' },
		empty: false,
		bodyAlternatives: [],
	}),
};
