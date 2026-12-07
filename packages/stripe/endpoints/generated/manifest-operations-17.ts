// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData17: Record<string, () => unknown> = {
	'terminal.connectionTokens.create': () => ({
		id: 'terminal.connectionTokens.create',
		method: 'POST',
		path: '/v1/terminal/connection_tokens',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['location', 'body', 'location'],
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
				location: {
					type: 'string',
					description:
						'The id of the location that this connection token is scoped to. If specified the connection token will only be usable with readers assigned to that location, otherwise the connection token will be usable with all readers. Note that location scoping only applies to internet-connected readers. For more details, see [the docs on scoping connection tokens](https://docs.stripe.com/terminal/fleet/locations-and-zones?dashboard-or-api=api#connection-tokens).',
					maxLength: 5000,
				},
			},
			required: [],
		},
		output: { $ref: 'terminal.connection_token' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.locations.create': () => ({
		id: 'terminal.locations.create',
		method: 'POST',
		path: '/v1/terminal/locations',
		request: 'form',
		response: 'json',
		fields: [
			['address', 'body', 'address'],
			['address_kana', 'body', 'address_kana'],
			['address_kanji', 'body', 'address_kanji'],
			['configuration_overrides', 'body', 'configuration_overrides'],
			['display_name', 'body', 'display_name'],
			['display_name_kana', 'body', 'display_name_kana'],
			['display_name_kanji', 'body', 'display_name_kanji'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['phone', 'body', 'phone'],
		],
		input: {
			type: 'object',
			properties: {
				address: {
					type: 'object',
					description: 'The full address of the location.',
					required: ['country'],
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
				address_kana: {
					type: 'object',
					description:
						'The Kana variation of the full address of the location (Japan only).',
					properties: {
						city: {
							type: 'string',
							description: 'City or ward.',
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
							description: 'Block or building number.',
							maxLength: 5000,
						},
						line2: {
							type: 'string',
							description: 'Building details.',
							maxLength: 5000,
						},
						postal_code: {
							type: 'string',
							description: 'Postal code.',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description: 'Prefecture.',
							maxLength: 5000,
						},
						town: {
							type: 'string',
							description: 'Town or cho-me.',
							maxLength: 5000,
						},
					},
				},
				address_kanji: {
					type: 'object',
					description:
						'The Kanji variation of the full address of the location (Japan only).',
					properties: {
						city: {
							type: 'string',
							description: 'City or ward.',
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
							description: 'Block or building number.',
							maxLength: 5000,
						},
						line2: {
							type: 'string',
							description: 'Building details.',
							maxLength: 5000,
						},
						postal_code: {
							type: 'string',
							description: 'Postal code.',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description: 'Prefecture.',
							maxLength: 5000,
						},
						town: {
							type: 'string',
							description: 'Town or cho-me.',
							maxLength: 5000,
						},
					},
				},
				configuration_overrides: {
					type: 'string',
					description:
						'The ID of a configuration that will be used to customize all readers in this location.',
					maxLength: 500,
				},
				display_name: {
					type: 'string',
					description:
						'A name for the location. Maximum length is 1000 characters.',
					maxLength: 1000,
				},
				display_name_kana: {
					type: 'string',
					description:
						'The Kana variation of the name for the location (Japan only). Maximum length is 1000 characters.',
					maxLength: 1000,
				},
				display_name_kanji: {
					type: 'string',
					description:
						'The Kanji variation of the name for the location (Japan only). Maximum length is 1000 characters.',
					maxLength: 1000,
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
				phone: {
					type: 'string',
					description: 'The phone number for the location.',
				},
			},
			required: [],
		},
		output: { $ref: 'terminal.location' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.locations.delete': () => ({
		id: 'terminal.locations.delete',
		method: 'DELETE',
		path: '/v1/terminal/locations/{location}',
		request: 'none',
		response: 'json',
		fields: [['location', 'path', 'location']],
		input: {
			type: 'object',
			properties: {
				location: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['location'],
		},
		output: { $ref: 'deleted_terminal.location' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.locations.get': () => ({
		id: 'terminal.locations.get',
		method: 'GET',
		path: '/v1/terminal/locations/{location}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['location', 'path', 'location'],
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
				location: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['location'],
		},
		output: {
			anyOf: [
				{ $ref: 'terminal.location' },
				{ $ref: 'deleted_terminal.location' },
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.locations.list': () => ({
		id: 'terminal.locations.list',
		method: 'GET',
		path: '/v1/terminal/locations',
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
				data: { type: 'array', items: { $ref: 'terminal.location' } },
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
					pattern: '^/v1/terminal/locations',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.locations.update': () => ({
		id: 'terminal.locations.update',
		method: 'POST',
		path: '/v1/terminal/locations/{location}',
		request: 'form',
		response: 'json',
		fields: [
			['location', 'path', 'location'],
			['address', 'body', 'address'],
			['address_kana', 'body', 'address_kana'],
			['address_kanji', 'body', 'address_kanji'],
			['configuration_overrides', 'body', 'configuration_overrides'],
			['display_name', 'body', 'display_name'],
			['display_name_kana', 'body', 'display_name_kana'],
			['display_name_kanji', 'body', 'display_name_kanji'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['phone', 'body', 'phone'],
		],
		input: {
			type: 'object',
			properties: {
				location: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				address: {
					type: 'object',
					description:
						"The full address of the location. You can't change the location's `country`. If you need to modify the `country` field, create a new `Location` object and re-register any existing readers to that location.",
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
				address_kana: {
					type: 'object',
					description:
						'The Kana variation of the full address of the location (Japan only).',
					properties: {
						city: {
							type: 'string',
							description: 'City or ward.',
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
							description: 'Block or building number.',
							maxLength: 5000,
						},
						line2: {
							type: 'string',
							description: 'Building details.',
							maxLength: 5000,
						},
						postal_code: {
							type: 'string',
							description: 'Postal code.',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description: 'Prefecture.',
							maxLength: 5000,
						},
						town: {
							type: 'string',
							description: 'Town or cho-me.',
							maxLength: 5000,
						},
					},
				},
				address_kanji: {
					type: 'object',
					description:
						'The Kanji variation of the full address of the location (Japan only).',
					properties: {
						city: {
							type: 'string',
							description: 'City or ward.',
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
							description: 'Block or building number.',
							maxLength: 5000,
						},
						line2: {
							type: 'string',
							description: 'Building details.',
							maxLength: 5000,
						},
						postal_code: {
							type: 'string',
							description: 'Postal code.',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description: 'Prefecture.',
							maxLength: 5000,
						},
						town: {
							type: 'string',
							description: 'Town or cho-me.',
							maxLength: 5000,
						},
					},
				},
				configuration_overrides: {
					description:
						'The ID of a configuration that will be used to customize all readers in this location.',
					anyOf: [
						{ type: 'string', maxLength: 1000 },
						{ type: 'string', enum: [''] },
					],
				},
				display_name: {
					description: 'A name for the location.',
					anyOf: [
						{ type: 'string', maxLength: 1000 },
						{ type: 'string', enum: [''] },
					],
				},
				display_name_kana: {
					description:
						'The Kana variation of the name for the location (Japan only).',
					anyOf: [
						{ type: 'string', maxLength: 1000 },
						{ type: 'string', enum: [''] },
					],
				},
				display_name_kanji: {
					description:
						'The Kanji variation of the name for the location (Japan only).',
					anyOf: [
						{ type: 'string', maxLength: 1000 },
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
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				phone: {
					description: 'The phone number for the location.',
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
			},
			required: ['location'],
		},
		output: {
			anyOf: [
				{ $ref: 'terminal.location' },
				{ $ref: 'deleted_terminal.location' },
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.onboardingLinks.create': () => ({
		id: 'terminal.onboardingLinks.create',
		method: 'POST',
		path: '/v1/terminal/onboarding_links',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['link_options', 'body', 'link_options'],
			['link_type', 'body', 'link_type'],
			['on_behalf_of', 'body', 'on_behalf_of'],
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
				link_options: {
					type: 'object',
					description:
						'Specific fields needed to generate the desired link type.',
					properties: {
						apple_terms_and_conditions: {
							type: 'object',
							description:
								'The options associated with the Apple Terms and Conditions link type.',
							required: ['merchant_display_name'],
							properties: {
								allow_relinking: {
									type: 'boolean',
									description:
										'Whether the link should also support users relinking their Apple account.',
								},
								merchant_display_name: {
									type: 'string',
									description:
										"The business name of the merchant accepting Apple's Terms and Conditions.",
									maxLength: 5000,
								},
							},
						},
					},
				},
				link_type: {
					type: 'string',
					description: 'The type of link being generated.',
					enum: ['apple_terms_and_conditions'],
				},
				on_behalf_of: {
					type: 'string',
					description: 'Stripe account ID to generate the link for.',
					maxLength: 5000,
				},
			},
			required: ['link_options', 'link_type'],
		},
		output: { $ref: 'terminal.onboarding_link' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.cancelAction': () => ({
		id: 'terminal.readers.cancelAction',
		method: 'POST',
		path: '/v1/terminal/readers/{reader}/cancel_action',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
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
			required: ['reader'],
		},
		output: {
			anyOf: [{ $ref: 'terminal.reader' }, { $ref: 'deleted_terminal.reader' }],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.collectInputs': () => ({
		id: 'terminal.readers.collectInputs',
		method: 'POST',
		path: '/v1/terminal/readers/{reader}/collect_inputs',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['expand', 'body', 'expand'],
			['inputs', 'body', 'inputs'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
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
				inputs: {
					type: 'array',
					description:
						'List of inputs to be collected from the customer using the Reader. Maximum 5 inputs.',
					items: {
						type: 'object',
						required: ['custom_text', 'type'],
						properties: {
							custom_text: {
								type: 'object',
								description:
									'Customize the text which will be displayed while collecting this input',
								required: ['title'],
								properties: {
									description: {
										type: 'string',
										description:
											'The description which will be displayed when collecting this input',
										maxLength: 500,
									},
									skip_button: {
										type: 'string',
										description:
											'Custom text for the skip button. Maximum 14 characters.',
										maxLength: 14,
									},
									submit_button: {
										type: 'string',
										description:
											'Custom text for the submit button. Maximum 30 characters.',
										maxLength: 30,
									},
									title: {
										type: 'string',
										description:
											'The title which will be displayed when collecting this input',
										maxLength: 40,
									},
								},
							},
							required: {
								type: 'boolean',
								description:
									'Indicate that this input is required, disabling the skip button',
							},
							selection: {
								type: 'object',
								description: 'Options for the `selection` input',
								required: ['choices'],
								properties: {
									choices: {
										type: 'array',
										description: 'List of choices for the `selection` input',
										items: {
											type: 'object',
											required: ['id', 'text'],
											properties: {
												id: {
													type: 'string',
													description: 'The unique identifier for this choice',
													maxLength: 50,
												},
												style: {
													type: 'string',
													description:
														'The style of the button which will be shown for this choice. Can be `primary` or `secondary`.',
													enum: ['primary', 'secondary'],
												},
												text: {
													type: 'string',
													description:
														'The text which will be shown on the button for this choice',
													maxLength: 30,
												},
											},
										},
									},
								},
							},
							toggles: {
								type: 'array',
								description:
									'List of toggles to be displayed and customization for the toggles',
								items: {
									type: 'object',
									properties: {
										default_value: {
											type: 'string',
											description:
												'The default value of the toggle. Can be `enabled` or `disabled`.',
											enum: ['disabled', 'enabled'],
										},
										description: {
											type: 'string',
											description:
												'The description which will be displayed for the toggle. Maximum 50 characters. At least one of title or description must be provided.',
											maxLength: 50,
										},
										title: {
											type: 'string',
											description:
												'The title which will be displayed for the toggle. Maximum 50 characters. At least one of title or description must be provided.',
											maxLength: 50,
										},
									},
								},
							},
							type: {
								type: 'string',
								description: 'The type of input to collect',
								enum: [
									'email',
									'numeric',
									'phone',
									'selection',
									'signature',
									'text',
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
			},
			required: ['inputs', 'reader'],
		},
		output: { $ref: 'terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.collectPaymentMethod': () => ({
		id: 'terminal.readers.collectPaymentMethod',
		method: 'POST',
		path: '/v1/terminal/readers/{reader}/collect_payment_method',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['collect_config', 'body', 'collect_config'],
			['expand', 'body', 'expand'],
			['payment_intent', 'body', 'payment_intent'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				collect_config: {
					type: 'object',
					description:
						'Configuration overrides for this collection, such as tipping, surcharging, and customer cancellation settings.',
					properties: {
						allow_redisplay: {
							type: 'string',
							description:
								'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow.',
							enum: ['always', 'limited', 'unspecified'],
						},
						enable_customer_cancellation: {
							type: 'boolean',
							description: 'Enables cancel button on transaction screens.',
						},
						skip_tipping: {
							type: 'boolean',
							description:
								'Override showing a tipping selection screen on this transaction.',
						},
						tipping: {
							type: 'object',
							description: 'Tipping configuration for this transaction.',
							properties: {
								amount_eligible: {
									type: 'integer',
									description:
										'Amount used to calculate tip suggestions on tipping selection screen for this transaction. Must be a positive integer in the smallest currency unit (e.g., 100 cents to represent $1.00 or 100 to represent ¥100, a zero-decimal currency).',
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
				payment_intent: {
					type: 'string',
					description:
						'The ID of the PaymentIntent to collect a payment method for.',
					maxLength: 5000,
				},
			},
			required: ['payment_intent', 'reader'],
		},
		output: { $ref: 'terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.confirmPaymentIntent': () => ({
		id: 'terminal.readers.confirmPaymentIntent',
		method: 'POST',
		path: '/v1/terminal/readers/{reader}/confirm_payment_intent',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['confirm_config', 'body', 'confirm_config'],
			['expand', 'body', 'expand'],
			['payment_intent', 'body', 'payment_intent'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				confirm_config: {
					type: 'object',
					description:
						'Configuration overrides for this confirmation, such as surcharge settings and return URL.',
					properties: {
						return_url: {
							type: 'string',
							description:
								"The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site. If you'd prefer to redirect to a mobile application, you can alternatively supply an application URI scheme.",
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				payment_intent: {
					type: 'string',
					description: 'The ID of the PaymentIntent to confirm.',
					maxLength: 5000,
				},
			},
			required: ['payment_intent', 'reader'],
		},
		output: { $ref: 'terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.create': () => ({
		id: 'terminal.readers.create',
		method: 'POST',
		path: '/v1/terminal/readers',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['label', 'body', 'label'],
			['location', 'body', 'location'],
			['metadata', 'body', 'metadata'],
			['registration_code', 'body', 'registration_code'],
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
				label: {
					type: 'string',
					description:
						'Custom label given to the reader for easier identification. If no label is specified, the registration code will be used.',
					maxLength: 5000,
				},
				location: {
					type: 'string',
					description: 'The location to assign the reader to.',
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
				registration_code: {
					type: 'string',
					description:
						'A code generated by the reader used for registering to an account.',
					maxLength: 5000,
				},
			},
			required: ['registration_code'],
		},
		output: { $ref: 'terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.delete': () => ({
		id: 'terminal.readers.delete',
		method: 'DELETE',
		path: '/v1/terminal/readers/{reader}',
		request: 'none',
		response: 'json',
		fields: [['reader', 'path', 'reader']],
		input: {
			type: 'object',
			properties: {
				reader: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['reader'],
		},
		output: { $ref: 'deleted_terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.get': () => ({
		id: 'terminal.readers.get',
		method: 'GET',
		path: '/v1/terminal/readers/{reader}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['reader', 'path', 'reader'],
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
				reader: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['reader'],
		},
		output: {
			anyOf: [{ $ref: 'terminal.reader' }, { $ref: 'deleted_terminal.reader' }],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.list': () => ({
		id: 'terminal.readers.list',
		method: 'GET',
		path: '/v1/terminal/readers',
		request: 'none',
		response: 'json',
		fields: [
			['device_type', 'query', 'device_type'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['location', 'query', 'location'],
			['serial_number', 'query', 'serial_number'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				device_type: {
					type: 'string',
					enum: [
						'bbpos_chipper2x',
						'bbpos_wisepad3',
						'bbpos_wisepos_e',
						'mobile_phone_reader',
						'simulated_stripe_s700',
						'simulated_stripe_s710',
						'simulated_stripe_t600',
						'simulated_verifone_m425',
						'simulated_verifone_p630',
						'simulated_verifone_ux700',
						'simulated_verifone_v660p',
						'simulated_wisepos_e',
						'stripe_m2',
						'stripe_s700',
						'stripe_s700_devkit',
						'stripe_s710',
						'stripe_s710_devkit',
						'stripe_t600',
						'stripe_t600_devkit',
						'verifone_P400',
						'verifone_m425',
						'verifone_p630',
						'verifone_ux700',
						'verifone_ux700_devkit',
						'verifone_v660p',
						'verifone_v660p_devkit',
					],
					description: 'Filters readers by device type',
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
				location: {
					type: 'string',
					maxLength: 5000,
					description:
						'A location ID to filter the response list to only readers at the specific location',
				},
				serial_number: {
					type: 'string',
					maxLength: 5000,
					description: 'Filters readers by serial number',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['offline', 'online'],
					description:
						'A status filter to filter readers to only offline or online readers',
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
					description: 'A list of readers',
					items: { $ref: 'terminal.reader' },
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
	'terminal.readers.processPaymentIntent': () => ({
		id: 'terminal.readers.processPaymentIntent',
		method: 'POST',
		path: '/v1/terminal/readers/{reader}/process_payment_intent',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['expand', 'body', 'expand'],
			['payment_intent', 'body', 'payment_intent'],
			['process_config', 'body', 'process_config'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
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
				payment_intent: {
					type: 'string',
					description: 'The ID of the PaymentIntent to process on the reader.',
					maxLength: 5000,
				},
				process_config: {
					type: 'object',
					description:
						'Configuration overrides for this transaction, such as tipping and customer cancellation settings.',
					properties: {
						allow_redisplay: {
							type: 'string',
							description:
								'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow.',
							enum: ['always', 'limited', 'unspecified'],
						},
						enable_customer_cancellation: {
							type: 'boolean',
							description: 'Enables cancel button on transaction screens.',
						},
						return_url: {
							type: 'string',
							description:
								"The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site. If you'd prefer to redirect to a mobile application, you can alternatively supply an application URI scheme.",
						},
						skip_tipping: {
							type: 'boolean',
							description:
								'Override showing a tipping selection screen on this transaction.',
						},
						tipping: {
							type: 'object',
							description: 'Tipping configuration for this transaction.',
							properties: {
								amount_eligible: {
									type: 'integer',
									description:
										'Amount used to calculate tip suggestions on tipping selection screen for this transaction. Must be a positive integer in the smallest currency unit (e.g., 100 cents to represent $1.00 or 100 to represent ¥100, a zero-decimal currency).',
								},
							},
						},
					},
				},
			},
			required: ['payment_intent', 'reader'],
		},
		output: { $ref: 'terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.processSetupIntent': () => ({
		id: 'terminal.readers.processSetupIntent',
		method: 'POST',
		path: '/v1/terminal/readers/{reader}/process_setup_intent',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['allow_redisplay', 'body', 'allow_redisplay'],
			['expand', 'body', 'expand'],
			['process_config', 'body', 'process_config'],
			['setup_intent', 'body', 'setup_intent'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				allow_redisplay: {
					type: 'string',
					description:
						'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow.',
					enum: ['always', 'limited', 'unspecified'],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				process_config: {
					type: 'object',
					description:
						'Configuration overrides for this setup, such as MOTO and customer cancellation settings.',
					properties: {
						enable_customer_cancellation: {
							type: 'boolean',
							description: 'Enables cancel button on transaction screens.',
						},
					},
				},
				setup_intent: {
					type: 'string',
					description: 'The ID of the SetupIntent to process on the reader.',
					maxLength: 5000,
				},
			},
			required: ['allow_redisplay', 'reader', 'setup_intent'],
		},
		output: { $ref: 'terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.refundPayment': () => ({
		id: 'terminal.readers.refundPayment',
		method: 'POST',
		path: '/v1/terminal/readers/{reader}/refund_payment',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['amount', 'body', 'amount'],
			['charge', 'body', 'charge'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['payment_intent', 'body', 'payment_intent'],
			['refund_application_fee', 'body', 'refund_application_fee'],
			['refund_payment_config', 'body', 'refund_payment_config'],
			['reverse_transfer', 'body', 'reverse_transfer'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amount: {
					type: 'integer',
					description:
						'A positive integer in __cents__ representing how much of this charge to refund.',
				},
				charge: {
					type: 'string',
					description: 'ID of the Charge to refund.',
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
				payment_intent: {
					type: 'string',
					description: 'ID of the PaymentIntent to refund.',
					maxLength: 5000,
				},
				refund_application_fee: {
					type: 'boolean',
					description:
						'Boolean indicating whether the application fee should be refunded when refunding this charge. If a full charge refund is given, the full application fee will be refunded. Otherwise, the application fee will be refunded in an amount proportional to the amount of the charge refunded. An application fee can be refunded only by the application that created the charge.',
				},
				refund_payment_config: {
					type: 'object',
					description:
						'Configuration overrides for this refund, such as customer cancellation settings.',
					properties: {
						enable_customer_cancellation: {
							type: 'boolean',
							description: 'Enables cancel button on transaction screens.',
						},
					},
				},
				reverse_transfer: {
					type: 'boolean',
					description:
						'Boolean indicating whether the transfer should be reversed when refunding this charge. The transfer will be reversed proportionally to the amount being refunded (either the entire or partial amount). A transfer can be reversed only by the application that created the charge.',
				},
			},
			required: ['reader'],
		},
		output: { $ref: 'terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.setReaderDisplay': () => ({
		id: 'terminal.readers.setReaderDisplay',
		method: 'POST',
		path: '/v1/terminal/readers/{reader}/set_reader_display',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['cart', 'body', 'cart'],
			['expand', 'body', 'expand'],
			['type', 'body', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				cart: {
					type: 'object',
					description:
						'Cart details to display on the reader screen, including line items, amounts, and currency.',
					required: ['currency', 'line_items', 'total'],
					properties: {
						currency: {
							type: 'string',
							format: 'currency',
							description:
								'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
						},
						line_items: {
							type: 'array',
							description: 'Array of line items to display.',
							items: {
								type: 'object',
								required: ['amount', 'description', 'quantity'],
								properties: {
									amount: {
										type: 'integer',
										description:
											'The price of the item in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
									},
									description: {
										type: 'string',
										description: 'The description or name of the item.',
										maxLength: 5000,
									},
									quantity: {
										type: 'integer',
										description:
											'The quantity of the line item being purchased.',
									},
								},
							},
						},
						tax: {
							type: 'integer',
							description:
								'The amount of tax in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
						},
						total: {
							type: 'integer',
							description:
								'Total balance of cart due in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
						},
					},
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
						'Type of information to display. Only `cart` is currently supported.',
					enum: ['cart'],
				},
			},
			required: ['reader', 'type'],
		},
		output: { $ref: 'terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.readers.update': () => ({
		id: 'terminal.readers.update',
		method: 'POST',
		path: '/v1/terminal/readers/{reader}',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['expand', 'body', 'expand'],
			['label', 'body', 'label'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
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
				label: {
					description: 'The new label of the reader.',
					anyOf: [
						{ type: 'string', maxLength: 5000 },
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
			},
			required: ['reader'],
		},
		output: {
			anyOf: [{ $ref: 'terminal.reader' }, { $ref: 'deleted_terminal.reader' }],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.confirmationTokens.create': () => ({
		id: 'testHelpers.confirmationTokens.create',
		method: 'POST',
		path: '/v1/test_helpers/confirmation_tokens',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['payment_method', 'body', 'payment_method'],
			['payment_method_data', 'body', 'payment_method_data'],
			['payment_method_options', 'body', 'payment_method_options'],
			['return_url', 'body', 'return_url'],
			['setup_future_usage', 'body', 'setup_future_usage'],
			['shipping', 'body', 'shipping'],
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
				payment_method: {
					type: 'string',
					description: 'ID of an existing PaymentMethod.',
					maxLength: 5000,
				},
				payment_method_data: {
					type: 'object',
					description:
						'If provided, this hash will be used to create a PaymentMethod.',
					required: ['type'],
					properties: {
						acss_debit: {
							type: 'object',
							description:
								'If this is an `acss_debit` PaymentMethod, this hash contains details about the ACSS Debit payment method.',
							required: [
								'account_number',
								'institution_number',
								'transit_number',
							],
							properties: {
								account_number: {
									type: 'string',
									description: "Customer's bank account number.",
									maxLength: 5000,
								},
								institution_number: {
									type: 'string',
									description: "Institution number of the customer's bank.",
									maxLength: 5000,
								},
								transit_number: {
									type: 'string',
									description: "Transit number of the customer's bank.",
									maxLength: 5000,
								},
							},
						},
						affirm: {
							type: 'object',
							description:
								'If this is an `affirm` PaymentMethod, this hash contains details about the Affirm payment method.',
							properties: {},
						},
						afterpay_clearpay: {
							type: 'object',
							description:
								'If this is an `AfterpayClearpay` PaymentMethod, this hash contains details about the AfterpayClearpay payment method.',
							properties: {},
						},
						alipay: {
							type: 'object',
							description:
								'If this is an `Alipay` PaymentMethod, this hash contains details about the Alipay payment method.',
							properties: {},
						},
						allow_redisplay: {
							type: 'string',
							description:
								'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to `unspecified`.',
							enum: ['always', 'limited', 'unspecified'],
						},
						alma: {
							type: 'object',
							description:
								'If this is an Alma PaymentMethod, this hash contains details about the Alma payment method.',
							properties: {},
						},
						amazon_pay: {
							type: 'object',
							description:
								'If this is an AmazonPay PaymentMethod, this hash contains details about the AmazonPay payment method.',
							properties: {},
						},
						au_becs_debit: {
							type: 'object',
							description:
								'If this is an `au_becs_debit` PaymentMethod, this hash contains details about the bank account.',
							required: ['account_number', 'bsb_number'],
							properties: {
								account_number: {
									type: 'string',
									description: 'The account number for the bank account.',
									maxLength: 5000,
								},
								bsb_number: {
									type: 'string',
									description: 'Bank-State-Branch number of the bank account.',
									maxLength: 5000,
								},
							},
						},
						bacs_debit: {
							type: 'object',
							description:
								'If this is a `bacs_debit` PaymentMethod, this hash contains details about the Bacs Direct Debit bank account.',
							properties: {
								account_number: {
									type: 'string',
									description:
										'Account number of the bank account that the funds will be debited from.',
									maxLength: 5000,
								},
								sort_code: {
									type: 'string',
									description:
										'Sort code of the bank account. (e.g., `10-20-30`)',
									maxLength: 5000,
								},
							},
						},
						bancontact: {
							type: 'object',
							description:
								'If this is a `bancontact` PaymentMethod, this hash contains details about the Bancontact payment method.',
							properties: {},
						},
						billie: {
							type: 'object',
							description:
								'If this is a `billie` PaymentMethod, this hash contains details about the Billie payment method.',
							properties: {},
						},
						billing_details: {
							type: 'object',
							description:
								'Billing information associated with the PaymentMethod that may be used or required by particular types of payment methods.',
							properties: {
								address: {
									description: 'Billing address.',
									anyOf: [
										{
											type: 'object',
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
										{ type: 'string', enum: [''] },
									],
								},
								email: {
									description: 'Email address.',
									anyOf: [
										{ type: 'string', maxLength: 800 },
										{ type: 'string', enum: [''] },
									],
								},
								name: {
									description: 'Full name.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								phone: {
									description: 'Billing phone number (including extension).',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								tax_id: {
									type: 'string',
									description:
										'Taxpayer identification number. Used only for transactions between LATAM buyers and non-LATAM sellers.',
									maxLength: 5000,
								},
							},
						},
						bizum: {
							type: 'object',
							description:
								'If this is a `bizum` PaymentMethod, this hash contains details about the Bizum payment method.',
							properties: {},
						},
						blik: {
							type: 'object',
							description:
								'If this is a `blik` PaymentMethod, this hash contains details about the BLIK payment method.',
							properties: {},
						},
						boleto: {
							type: 'object',
							description:
								'If this is a `boleto` PaymentMethod, this hash contains details about the Boleto payment method.',
							required: ['tax_id'],
							properties: {
								tax_id: {
									type: 'string',
									description:
										'The tax ID of the customer (CPF for individual consumers or CNPJ for businesses consumers)',
									maxLength: 5000,
								},
							},
						},
						cashapp: {
							type: 'object',
							description:
								'If this is a `cashapp` PaymentMethod, this hash contains details about the Cash App Pay payment method.',
							properties: {},
						},
						crypto: {
							type: 'object',
							description:
								'If this is a Crypto PaymentMethod, this hash contains details about the Crypto payment method.',
							properties: {},
						},
						customer_balance: {
							type: 'object',
							description:
								'If this is a `customer_balance` PaymentMethod, this hash contains details about the CustomerBalance payment method.',
							properties: {},
						},
						eps: {
							type: 'object',
							description:
								'If this is an `eps` PaymentMethod, this hash contains details about the EPS payment method.',
							properties: {
								bank: {
									type: 'string',
									description: "The customer's bank.",
									enum: [
										'arzte_und_apotheker_bank',
										'austrian_anadi_bank_ag',
										'bank_austria',
										'bankhaus_carl_spangler',
										'bankhaus_schelhammer_und_schattera_ag',
										'bawag_psk_ag',
										'bks_bank_ag',
										'brull_kallmus_bank_ag',
										'btv_vier_lander_bank',
										'capital_bank_grawe_gruppe_ag',
										'deutsche_bank_ag',
										'dolomitenbank',
										'easybank_ag',
										'erste_bank_und_sparkassen',
										'hypo_alpeadriabank_international_ag',
										'hypo_bank_burgenland_aktiengesellschaft',
										'hypo_noe_lb_fur_niederosterreich_u_wien',
										'hypo_oberosterreich_salzburg_steiermark',
										'hypo_tirol_bank_ag',
										'hypo_vorarlberg_bank_ag',
										'marchfelder_bank',
										'oberbank_ag',
										'raiffeisen_bankengruppe_osterreich',
										'schoellerbank_ag',
										'sparda_bank_wien',
										'volksbank_gruppe',
										'volkskreditbank_ag',
										'vr_bank_braunau',
									],
									maxLength: 5000,
								},
							},
						},
						fpx: {
							type: 'object',
							description:
								'If this is an `fpx` PaymentMethod, this hash contains details about the FPX payment method.',
							required: ['bank'],
							properties: {
								account_holder_type: {
									type: 'string',
									description: 'Account holder type for FPX transaction',
									enum: ['company', 'individual'],
									maxLength: 5000,
								},
								bank: {
									type: 'string',
									description: "The customer's bank.",
									enum: [
										'affin_bank',
										'agrobank',
										'alliance_bank',
										'ambank',
										'bank_islam',
										'bank_muamalat',
										'bank_of_china',
										'bank_rakyat',
										'bnp_paribas',
										'bsn',
										'cimb',
										'citibank',
										'deutsche_bank',
										'hong_leong_bank',
										'hsbc',
										'kfh',
										'maybank2e',
										'maybank2u',
										'mbsb_bank',
										'ocbc',
										'pb_enterprise',
										'public_bank',
										'rhb',
										'standard_chartered',
										'uob',
									],
									maxLength: 5000,
								},
							},
						},
						giropay: {
							type: 'object',
							description:
								'If this is a `giropay` PaymentMethod, this hash contains details about the Giropay payment method.',
							properties: {},
						},
						grabpay: {
							type: 'object',
							description:
								'If this is a `grabpay` PaymentMethod, this hash contains details about the GrabPay payment method.',
							properties: {},
						},
						ideal: {
							type: 'object',
							description:
								'If this is an `ideal` PaymentMethod, this hash contains details about the iDEAL payment method.',
							properties: {
								bank: {
									type: 'string',
									description:
										"The customer's bank. Only use this parameter for existing customers. Don't use it for new customers.",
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
									maxLength: 5000,
								},
							},
						},
						interac_present: {
							type: 'object',
							description:
								'If this is an `interac_present` PaymentMethod, this hash contains details about the Interac Present payment method.',
							properties: {},
						},
						kakao_pay: {
							type: 'object',
							description:
								'If this is a `kakao_pay` PaymentMethod, this hash contains details about the Kakao Pay payment method.',
							properties: {},
						},
						klarna: {
							type: 'object',
							description:
								'If this is a `klarna` PaymentMethod, this hash contains details about the Klarna payment method.',
							properties: {
								dob: {
									type: 'object',
									description: "Customer's date of birth",
									required: ['day', 'month', 'year'],
									properties: {
										day: {
											type: 'integer',
											description: 'The day of birth, between 1 and 31.',
										},
										month: {
											type: 'integer',
											description: 'The month of birth, between 1 and 12.',
										},
										year: {
											type: 'integer',
											description: 'The four-digit year of birth.',
										},
									},
								},
							},
						},
						konbini: {
							type: 'object',
							description:
								'If this is a `konbini` PaymentMethod, this hash contains details about the Konbini payment method.',
							properties: {},
						},
						kr_card: {
							type: 'object',
							description:
								'If this is a `kr_card` PaymentMethod, this hash contains details about the Korean Card payment method.',
							properties: {},
						},
						link: {
							type: 'object',
							description:
								'If this is an `Link` PaymentMethod, this hash contains details about the Link payment method (Link is also known as Onelink in the UK).',
							properties: {},
						},
						mb_way: {
							type: 'object',
							description:
								'If this is a MB WAY PaymentMethod, this hash contains details about the MB WAY payment method.',
							properties: {},
						},
						metadata: {
							type: 'object',
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
							additionalProperties: { type: 'string' },
						},
						mobilepay: {
							type: 'object',
							description:
								'If this is a `mobilepay` PaymentMethod, this hash contains details about the MobilePay payment method.',
							properties: {},
						},
						multibanco: {
							type: 'object',
							description:
								'If this is a `multibanco` PaymentMethod, this hash contains details about the Multibanco payment method.',
							properties: {},
						},
						naver_pay: {
							type: 'object',
							description:
								'If this is a `naver_pay` PaymentMethod, this hash contains details about the Naver Pay payment method.',
							properties: {
								funding: {
									type: 'string',
									description:
										'Whether to use Naver Pay points or a card to fund this transaction. If not provided, this defaults to `card`.',
									enum: ['card', 'points'],
								},
							},
						},
						nz_bank_account: {
							type: 'object',
							description:
								'If this is an nz_bank_account PaymentMethod, this hash contains details about the nz_bank_account payment method.',
							required: [
								'account_number',
								'bank_code',
								'branch_code',
								'suffix',
							],
							properties: {
								account_holder_name: {
									type: 'string',
									description:
										'The name on the bank account. Only required if the account holder name is different from the name of the authorized signatory collected in the PaymentMethod’s billing details.',
									maxLength: 5000,
								},
								account_number: {
									type: 'string',
									description: 'The account number for the bank account.',
									maxLength: 5000,
								},
								bank_code: {
									type: 'string',
									description: "The numeric code for the bank account's bank.",
									maxLength: 5000,
								},
								branch_code: {
									type: 'string',
									description:
										"The numeric code for the bank account's bank branch.",
									maxLength: 5000,
								},
								reference: { type: 'string', maxLength: 128 },
								suffix: {
									type: 'string',
									description: 'The suffix of the bank account number.',
									maxLength: 5000,
								},
							},
						},
						oxxo: {
							type: 'object',
							description:
								'If this is an `oxxo` PaymentMethod, this hash contains details about the OXXO payment method.',
							properties: {},
						},
						p24: {
							type: 'object',
							description:
								'If this is a `p24` PaymentMethod, this hash contains details about the P24 payment method.',
							properties: {
								bank: {
									type: 'string',
									description: "The customer's bank.",
									enum: [
										'alior_bank',
										'bank_millennium',
										'bank_nowy_bfg_sa',
										'bank_pekao_sa',
										'banki_spbdzielcze',
										'blik',
										'bnp_paribas',
										'boz',
										'citi_handlowy',
										'credit_agricole',
										'envelobank',
										'etransfer_pocztowy24',
										'getin_bank',
										'ideabank',
										'ing',
										'inteligo',
										'mbank_mtransfer',
										'nest_przelew',
										'noble_pay',
										'pbac_z_ipko',
										'plus_bank',
										'santander_przelew24',
										'tmobile_usbugi_bankowe',
										'toyota_bank',
										'velobank',
										'volkswagen_bank',
									],
								},
							},
						},
						pay_by_bank: {
							type: 'object',
							description:
								'If this is a `pay_by_bank` PaymentMethod, this hash contains details about the PayByBank payment method.',
							properties: {},
						},
						payco: {
							type: 'object',
							description:
								'If this is a `payco` PaymentMethod, this hash contains details about the PAYCO payment method.',
							properties: {},
						},
						paynow: {
							type: 'object',
							description:
								'If this is a `paynow` PaymentMethod, this hash contains details about the PayNow payment method.',
							properties: {},
						},
						paypal: {
							type: 'object',
							description:
								'If this is a `paypal` PaymentMethod, this hash contains details about the PayPal payment method.',
							properties: {},
						},
						paypay: {
							type: 'object',
							description:
								'If this is a `paypay` PaymentMethod, this hash contains details about the PayPay payment method.',
							properties: {},
						},
						payto: {
							type: 'object',
							description:
								'If this is a `payto` PaymentMethod, this hash contains details about the PayTo payment method.',
							properties: {
								account_number: {
									type: 'string',
									description: 'The account number for the bank account.',
									maxLength: 5000,
								},
								bsb_number: {
									type: 'string',
									description: 'Bank-State-Branch number of the bank account.',
									maxLength: 5000,
								},
								pay_id: {
									type: 'string',
									description: 'The PayID alias for the bank account.',
									maxLength: 5000,
								},
							},
						},
						pix: {
							type: 'object',
							description:
								'If this is a `pix` PaymentMethod, this hash contains details about the Pix payment method.',
							properties: {},
						},
						promptpay: {
							type: 'object',
							description:
								'If this is a `promptpay` PaymentMethod, this hash contains details about the PromptPay payment method.',
							properties: {},
						},
						radar_options: {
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
						},
						revolut_pay: {
							type: 'object',
							description:
								'If this is a `revolut_pay` PaymentMethod, this hash contains details about the Revolut Pay payment method.',
							properties: {},
						},
						samsung_pay: {
							type: 'object',
							description:
								'If this is a `samsung_pay` PaymentMethod, this hash contains details about the SamsungPay payment method.',
							properties: {},
						},
						satispay: {
							type: 'object',
							description:
								'If this is a `satispay` PaymentMethod, this hash contains details about the Satispay payment method.',
							properties: {},
						},
						scalapay: {
							type: 'object',
							description:
								'If this is a Scalapay PaymentMethod, this hash contains details about the Scalapay payment method.',
							properties: {},
						},
						sepa_debit: {
							type: 'object',
							description:
								'If this is a `sepa_debit` PaymentMethod, this hash contains details about the SEPA debit bank account.',
							required: ['iban'],
							properties: {
								iban: {
									type: 'string',
									description: 'IBAN of the bank account.',
									maxLength: 5000,
								},
							},
						},
						sequra: {
							type: 'object',
							description:
								'If this is a SeQura PaymentMethod, this hash contains details about the SeQura payment method.',
							properties: {},
						},
						sofort: {
							type: 'object',
							description:
								'If this is a `sofort` PaymentMethod, this hash contains details about the SOFORT payment method.',
							required: ['country'],
							properties: {
								country: {
									type: 'string',
									description:
										'Two-letter ISO code representing the country the bank account is located in.',
									enum: ['AT', 'BE', 'DE', 'ES', 'IT', 'NL'],
								},
							},
						},
						sunbit: {
							type: 'object',
							description:
								'If this is a `sunbit` PaymentMethod, this hash contains details about the Sunbit payment method.',
							properties: {},
						},
						swish: {
							type: 'object',
							description:
								'If this is a `swish` PaymentMethod, this hash contains details about the Swish payment method.',
							properties: {},
						},
						twint: {
							type: 'object',
							description:
								'If this is a TWINT PaymentMethod, this hash contains details about the TWINT payment method.',
							properties: {},
						},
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
						upi: {
							type: 'object',
							description:
								'If this is a `upi` PaymentMethod, this hash contains details about the UPI payment method.',
							properties: {
								mandate_options: {
									type: 'object',
									description:
										'Configuration options for setting up an eMandate',
									properties: {
										amount: {
											type: 'integer',
											description: 'Amount to be charged for future payments.',
										},
										amount_type: {
											type: 'string',
											description:
												'One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.',
											enum: ['fixed', 'maximum'],
										},
										description: {
											type: 'string',
											description:
												'A description of the mandate or subscription that is meant to be displayed to the customer.',
											maxLength: 20,
										},
										end_date: {
											type: 'integer',
											format: 'unix-time',
											description: 'End date of the mandate or subscription.',
										},
									},
								},
							},
						},
						us_bank_account: {
							type: 'object',
							description:
								'If this is an `us_bank_account` PaymentMethod, this hash contains details about the US bank account payment method.',
							properties: {
								account_holder_type: {
									type: 'string',
									description: 'Account holder type: individual or company.',
									enum: ['company', 'individual'],
								},
								account_number: {
									type: 'string',
									description: 'Account number of the bank account.',
									maxLength: 5000,
								},
								account_type: {
									type: 'string',
									description:
										'Account type: checkings or savings. Defaults to checking if omitted.',
									enum: ['checking', 'savings'],
								},
								financial_connections_account: {
									type: 'string',
									description:
										'The ID of a Financial Connections Account to use as a payment method.',
									maxLength: 5000,
								},
								routing_number: {
									type: 'string',
									description: 'Routing number of the bank account.',
									maxLength: 5000,
								},
							},
						},
						wechat_pay: {
							type: 'object',
							description:
								'If this is an `wechat_pay` PaymentMethod, this hash contains details about the wechat_pay payment method.',
							properties: {},
						},
						zip: {
							type: 'object',
							description:
								'If this is a `zip` PaymentMethod, this hash contains details about the Zip payment method.',
							properties: {},
						},
					},
				},
				payment_method_options: {
					type: 'object',
					description:
						'Payment-method-specific configuration for this ConfirmationToken.',
					properties: {
						card: {
							type: 'object',
							description:
								'Configuration for any card payments confirmed using this ConfirmationToken.',
							properties: {
								installments: {
									type: 'object',
									description:
										'Installment configuration for payments confirmed using this ConfirmationToken.',
									required: ['plan'],
									properties: {
										plan: {
											type: 'object',
											description:
												'The selected installment plan to use for this payment attempt. This parameter can only be provided during confirmation.',
											required: ['type'],
											properties: {
												count: {
													type: 'integer',
													description:
														'For `fixed_count` installment plans, this is required. It represents the number of installment payments your customer will make to their credit card.',
												},
												interval: {
													type: 'string',
													description:
														'For `fixed_count` installment plans, this is required. It represents the interval between installment payments your customer will make to their credit card. One of `month`.',
													enum: ['month'],
												},
												type: {
													type: 'string',
													description:
														'Type of installment plan, one of `fixed_count`, `bonus`, or `revolving`.',
													enum: ['bonus', 'fixed_count', 'revolving'],
												},
											},
										},
									},
								},
							},
						},
					},
				},
				return_url: {
					type: 'string',
					description: 'Return URL used to confirm the Intent.',
				},
				setup_future_usage: {
					type: 'string',
					description:
						"Indicates that you intend to make future payments with this ConfirmationToken's payment method. The presence of this property will [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the PaymentIntent's Customer, if present, after the PaymentIntent is confirmed and any required actions from the user are complete.",
					enum: ['off_session', 'on_session'],
				},
				shipping: {
					type: 'object',
					description: 'Shipping information for this ConfirmationToken.',
					required: ['address', 'name'],
					properties: {
						address: {
							type: 'object',
							description: 'Shipping address',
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
							description: 'Recipient name.',
							maxLength: 5000,
						},
						phone: {
							description: 'Recipient phone (including extension)',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
			},
			required: [],
		},
		output: { $ref: 'confirmation_token' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.customers.fundCashBalance': () => ({
		id: 'testHelpers.customers.fundCashBalance',
		method: 'POST',
		path: '/v1/test_helpers/customers/{customer}/fund_cash_balance',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'path', 'customer'],
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['expand', 'body', 'expand'],
			['reference', 'body', 'reference'],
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
						'Amount to be used for this test cash balance transaction. A positive integer representing how much to fund in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (e.g., 100 cents to fund $1.00 or 100 to fund ¥100, a zero-decimal currency).',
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
				reference: {
					type: 'string',
					description:
						"A description of the test funding. This simulates free-text references supplied by customers when making bank transfers to their cash balance. You can use this to test how Stripe's [reconciliation algorithm](https://docs.stripe.com/payments/customer-balance/reconciliation) applies to different user inputs.",
					maxLength: 5000,
				},
			},
			required: ['amount', 'currency', 'customer'],
		},
		output: { $ref: 'customer_cash_balance_transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.authorizations.capture': () => ({
		id: 'testHelpers.issuing.authorizations.capture',
		method: 'POST',
		path: '/v1/test_helpers/issuing/authorizations/{authorization}/capture',
		request: 'form',
		response: 'json',
		fields: [
			['authorization', 'path', 'authorization'],
			['capture_amount', 'body', 'capture_amount'],
			['close_authorization', 'body', 'close_authorization'],
			['expand', 'body', 'expand'],
			['purchase_details', 'body', 'purchase_details'],
		],
		input: {
			type: 'object',
			properties: {
				authorization: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				capture_amount: {
					type: 'integer',
					description:
						'The amount to capture from the authorization. If not provided, the full amount of the authorization will be captured. This amount is in the authorization currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
				},
				close_authorization: {
					type: 'boolean',
					description:
						'Whether to close the authorization after capture. Defaults to true. Set to false to enable multi-capture flows.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				purchase_details: {
					type: 'object',
					description:
						'Additional purchase information that is optionally provided by the merchant.',
					properties: {
						fleet: {
							type: 'object',
							description:
								'Fleet-specific information for transactions using Fleet cards.',
							properties: {
								cardholder_prompt_data: {
									type: 'object',
									description:
										'Answers to prompts presented to the cardholder at the point of sale. Prompted fields vary depending on the configuration of your physical fleet cards. Typical points of sale support only numeric entry.',
									properties: {
										driver_id: {
											type: 'string',
											description: 'Driver ID.',
											maxLength: 5000,
										},
										odometer: {
											type: 'integer',
											description: 'Odometer reading.',
										},
										unspecified_id: {
											type: 'string',
											description:
												'An alphanumeric ID. This field is used when a vehicle ID, driver ID, or generic ID is entered by the cardholder, but the merchant or card network did not specify the prompt type.',
											maxLength: 5000,
										},
										user_id: {
											type: 'string',
											description: 'User ID.',
											maxLength: 5000,
										},
										vehicle_number: {
											type: 'string',
											description: 'Vehicle number.',
											maxLength: 5000,
										},
									},
								},
								purchase_type: {
									type: 'string',
									description:
										'The type of purchase. One of `fuel_purchase`, `non_fuel_purchase`, or `fuel_and_non_fuel_purchase`.',
									enum: [
										'fuel_and_non_fuel_purchase',
										'fuel_purchase',
										'non_fuel_purchase',
									],
									maxLength: 5000,
								},
								reported_breakdown: {
									type: 'object',
									description:
										'More information about the total amount. This information is not guaranteed to be accurate as some merchants may provide unreliable data.',
									properties: {
										fuel: {
											type: 'object',
											description: 'Breakdown of fuel portion of the purchase.',
											properties: {
												gross_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Gross fuel amount that should equal Fuel Volume multiplied by Fuel Unit Cost, inclusive of taxes.',
												},
											},
										},
										non_fuel: {
											type: 'object',
											description:
												'Breakdown of non-fuel portion of the purchase.',
											properties: {
												gross_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Gross non-fuel amount that should equal the sum of the line items, inclusive of taxes.',
												},
											},
										},
										tax: {
											type: 'object',
											description:
												'Information about tax included in this transaction.',
											properties: {
												local_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Amount of state or provincial Sales Tax included in the transaction amount. Null if not reported by merchant or not subject to tax.',
												},
												national_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Amount of national Sales Tax or VAT included in the transaction amount. Null if not reported by merchant or not subject to tax.',
												},
											},
										},
									},
								},
								service_type: {
									type: 'string',
									description:
										'The type of fuel service. One of `non_fuel_transaction`, `full_service`, or `self_service`.',
									enum: [
										'full_service',
										'non_fuel_transaction',
										'self_service',
									],
									maxLength: 5000,
								},
							},
						},
						flight: {
							type: 'object',
							description:
								'Information about the flight that was purchased with this transaction.',
							properties: {
								departure_at: {
									type: 'integer',
									format: 'unix-time',
									description: 'The time that the flight departed.',
								},
								passenger_name: {
									type: 'string',
									description: 'The name of the passenger.',
									maxLength: 5000,
								},
								refundable: {
									type: 'boolean',
									description: 'Whether the ticket is refundable.',
								},
								segments: {
									type: 'array',
									description: 'The legs of the trip.',
									items: {
										type: 'object',
										properties: {
											arrival_airport_code: {
												type: 'string',
												description:
													"The three-letter IATA airport code of the flight's destination.",
												maxLength: 3,
											},
											carrier: {
												type: 'string',
												description: 'The airline carrier code.',
												maxLength: 5000,
											},
											departure_airport_code: {
												type: 'string',
												description:
													'The three-letter IATA airport code that the flight departed from.',
												maxLength: 3,
											},
											flight_number: {
												type: 'string',
												description: 'The flight number.',
												maxLength: 5000,
											},
											service_class: {
												type: 'string',
												description: "The flight's service class.",
												maxLength: 5000,
											},
											stopover_allowed: {
												type: 'boolean',
												description:
													'Whether a stopover is allowed on this flight.',
											},
										},
									},
								},
								travel_agency: {
									type: 'string',
									description: 'The travel agency that issued the ticket.',
									maxLength: 5000,
								},
							},
						},
						fuel: {
							type: 'object',
							description:
								'Information about fuel that was purchased with this transaction.',
							properties: {
								industry_product_code: {
									type: 'string',
									description:
										'[Conexxus Payment System Product Code](https://www.conexxus.org/conexxus-payment-system-product-codes) identifying the primary fuel product purchased.',
									maxLength: 5000,
								},
								quantity_decimal: {
									type: 'string',
									format: 'decimal',
									description:
										'The quantity of `unit`s of fuel that was dispensed, represented as a decimal string with at most 12 decimal places.',
								},
								type: {
									type: 'string',
									description:
										'The type of fuel that was purchased. One of `diesel`, `unleaded_plus`, `unleaded_regular`, `unleaded_super`, or `other`.',
									enum: [
										'diesel',
										'other',
										'unleaded_plus',
										'unleaded_regular',
										'unleaded_super',
									],
									maxLength: 5000,
								},
								unit: {
									type: 'string',
									description:
										'The units for `quantity_decimal`. One of `charging_minute`, `imperial_gallon`, `kilogram`, `kilowatt_hour`, `liter`, `pound`, `us_gallon`, or `other`.',
									enum: [
										'charging_minute',
										'imperial_gallon',
										'kilogram',
										'kilowatt_hour',
										'liter',
										'other',
										'pound',
										'us_gallon',
									],
									maxLength: 5000,
								},
								unit_cost_decimal: {
									type: 'string',
									format: 'decimal',
									description:
										'The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.',
								},
							},
						},
						lodging: {
							type: 'object',
							description:
								'Information about lodging that was purchased with this transaction.',
							properties: {
								check_in_at: {
									type: 'integer',
									format: 'unix-time',
									description: 'The time of checking into the lodging.',
								},
								nights: {
									type: 'integer',
									description: 'The number of nights stayed at the lodging.',
								},
							},
						},
						receipt: {
							type: 'array',
							description: 'The line items in the purchase.',
							items: {
								type: 'object',
								properties: {
									description: { type: 'string', maxLength: 26 },
									quantity: { type: 'string', format: 'decimal' },
									total: { type: 'integer' },
									unit_cost: { type: 'integer' },
								},
							},
						},
						reference: {
							type: 'string',
							description: 'A merchant-specific order number.',
							maxLength: 5000,
						},
					},
				},
			},
			required: ['authorization'],
		},
		output: { $ref: 'issuing.authorization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.authorizations.create': () => ({
		id: 'testHelpers.issuing.authorizations.create',
		method: 'POST',
		path: '/v1/test_helpers/issuing/authorizations',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['amount_details', 'body', 'amount_details'],
			['authorization_method', 'body', 'authorization_method'],
			['card', 'body', 'card'],
			['currency', 'body', 'currency'],
			['expand', 'body', 'expand'],
			['fleet', 'body', 'fleet'],
			[
				'fraud_disputability_likelihood',
				'body',
				'fraud_disputability_likelihood',
			],
			['fuel', 'body', 'fuel'],
			['is_amount_controllable', 'body', 'is_amount_controllable'],
			['merchant_amount', 'body', 'merchant_amount'],
			['merchant_currency', 'body', 'merchant_currency'],
			['merchant_data', 'body', 'merchant_data'],
			['network_data', 'body', 'network_data'],
			['risk_assessment', 'body', 'risk_assessment'],
			['verification_data', 'body', 'verification_data'],
			['wallet', 'body', 'wallet'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description:
						"The total amount to attempt to authorize. This amount is in the provided currency, or defaults to the card's currency, and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).",
				},
				amount_details: {
					type: 'object',
					description:
						'Detailed breakdown of amount components. These amounts are denominated in `currency` and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
					properties: {
						atm_fee: {
							type: 'integer',
							description: 'The ATM withdrawal fee.',
						},
						cashback_amount: {
							type: 'integer',
							description: 'The amount of cash requested by the cardholder.',
						},
					},
				},
				authorization_method: {
					type: 'string',
					description:
						'How the card details were provided. Defaults to online.',
					enum: ['chip', 'contactless', 'keyed_in', 'online', 'swipe'],
				},
				card: {
					type: 'string',
					description: 'Card associated with this authorization.',
					maxLength: 5000,
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'The currency of the authorization. If not provided, defaults to the currency of the card. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				fleet: {
					type: 'object',
					description:
						'Fleet-specific information for authorizations using Fleet cards.',
					properties: {
						cardholder_prompt_data: {
							type: 'object',
							description:
								'Answers to prompts presented to the cardholder at the point of sale. Prompted fields vary depending on the configuration of your physical fleet cards. Typical points of sale support only numeric entry.',
							properties: {
								driver_id: {
									type: 'string',
									description: 'Driver ID.',
									maxLength: 5000,
								},
								odometer: { type: 'integer', description: 'Odometer reading.' },
								unspecified_id: {
									type: 'string',
									description:
										'An alphanumeric ID. This field is used when a vehicle ID, driver ID, or generic ID is entered by the cardholder, but the merchant or card network did not specify the prompt type.',
									maxLength: 5000,
								},
								user_id: {
									type: 'string',
									description: 'User ID.',
									maxLength: 5000,
								},
								vehicle_number: {
									type: 'string',
									description: 'Vehicle number.',
									maxLength: 5000,
								},
							},
						},
						purchase_type: {
							type: 'string',
							description:
								'The type of purchase. One of `fuel_purchase`, `non_fuel_purchase`, or `fuel_and_non_fuel_purchase`.',
							enum: [
								'fuel_and_non_fuel_purchase',
								'fuel_purchase',
								'non_fuel_purchase',
							],
							maxLength: 5000,
						},
						reported_breakdown: {
							type: 'object',
							description:
								'More information about the total amount. This information is not guaranteed to be accurate as some merchants may provide unreliable data.',
							properties: {
								fuel: {
									type: 'object',
									description: 'Breakdown of fuel portion of the purchase.',
									properties: {
										gross_amount_decimal: {
											type: 'string',
											format: 'decimal',
											description:
												'Gross fuel amount that should equal Fuel Volume multiplied by Fuel Unit Cost, inclusive of taxes.',
										},
									},
								},
								non_fuel: {
									type: 'object',
									description: 'Breakdown of non-fuel portion of the purchase.',
									properties: {
										gross_amount_decimal: {
											type: 'string',
											format: 'decimal',
											description:
												'Gross non-fuel amount that should equal the sum of the line items, inclusive of taxes.',
										},
									},
								},
								tax: {
									type: 'object',
									description:
										'Information about tax included in this transaction.',
									properties: {
										local_amount_decimal: {
											type: 'string',
											format: 'decimal',
											description:
												'Amount of state or provincial Sales Tax included in the transaction amount. Null if not reported by merchant or not subject to tax.',
										},
										national_amount_decimal: {
											type: 'string',
											format: 'decimal',
											description:
												'Amount of national Sales Tax or VAT included in the transaction amount. Null if not reported by merchant or not subject to tax.',
										},
									},
								},
							},
						},
						service_type: {
							type: 'string',
							description:
								'The type of fuel service. One of `non_fuel_transaction`, `full_service`, or `self_service`.',
							enum: ['full_service', 'non_fuel_transaction', 'self_service'],
							maxLength: 5000,
						},
					},
				},
				fraud_disputability_likelihood: {
					type: 'string',
					description:
						'Probability that this transaction can be disputed in the event of fraud. Assessed by comparing the characteristics of the authorization to card network rules.',
					enum: ['neutral', 'unknown', 'very_likely', 'very_unlikely'],
				},
				fuel: {
					type: 'object',
					description:
						'Information about fuel that was purchased with this transaction.',
					properties: {
						industry_product_code: {
							type: 'string',
							description:
								'[Conexxus Payment System Product Code](https://www.conexxus.org/conexxus-payment-system-product-codes) identifying the primary fuel product purchased.',
							maxLength: 5000,
						},
						quantity_decimal: {
							type: 'string',
							format: 'decimal',
							description:
								'The quantity of `unit`s of fuel that was dispensed, represented as a decimal string with at most 12 decimal places.',
						},
						type: {
							type: 'string',
							description:
								'The type of fuel that was purchased. One of `diesel`, `unleaded_plus`, `unleaded_regular`, `unleaded_super`, or `other`.',
							enum: [
								'diesel',
								'other',
								'unleaded_plus',
								'unleaded_regular',
								'unleaded_super',
							],
							maxLength: 5000,
						},
						unit: {
							type: 'string',
							description:
								'The units for `quantity_decimal`. One of `charging_minute`, `imperial_gallon`, `kilogram`, `kilowatt_hour`, `liter`, `pound`, `us_gallon`, or `other`.',
							enum: [
								'charging_minute',
								'imperial_gallon',
								'kilogram',
								'kilowatt_hour',
								'liter',
								'other',
								'pound',
								'us_gallon',
							],
							maxLength: 5000,
						},
						unit_cost_decimal: {
							type: 'string',
							format: 'decimal',
							description:
								'The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.',
						},
					},
				},
				is_amount_controllable: {
					type: 'boolean',
					description:
						'If set `true`, you may provide [amount](https://docs.stripe.com/api/issuing/authorizations/approve#approve_issuing_authorization-amount) to control how much to hold for the authorization.',
				},
				merchant_amount: {
					type: 'integer',
					description:
						'The total amount to attempt to authorize. This amount is in the provided merchant currency, and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
				},
				merchant_currency: {
					type: 'string',
					format: 'currency',
					description:
						'The currency of the authorization. If not provided, defaults to the currency of the card. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				merchant_data: {
					type: 'object',
					description:
						'Details about the seller (grocery store, e-commerce website, etc.) where the card authorization happened.',
					properties: {
						category: {
							type: 'string',
							description:
								"A categorization of the seller's type of business. See our [merchant categories guide](https://docs.stripe.com/issuing/merchant-categories) for a list of possible values.",
							enum: [
								'ac_refrigeration_repair',
								'accounting_bookkeeping_services',
								'advertising_services',
								'agricultural_cooperative',
								'airlines_air_carriers',
								'airports_flying_fields',
								'ambulance_services',
								'amusement_parks_carnivals',
								'antique_reproductions',
								'antique_shops',
								'aquariums',
								'architectural_surveying_services',
								'art_dealers_and_galleries',
								'artists_supply_and_craft_shops',
								'auto_and_home_supply_stores',
								'auto_body_repair_shops',
								'auto_paint_shops',
								'auto_service_shops',
								'automated_cash_disburse',
								'automated_fuel_dispensers',
								'automobile_associations',
								'automotive_parts_and_accessories_stores',
								'automotive_tire_stores',
								'bail_and_bond_payments',
								'bakeries',
								'bands_orchestras',
								'barber_and_beauty_shops',
								'betting_casino_gambling',
								'bicycle_shops',
								'billiard_pool_establishments',
								'boat_dealers',
								'boat_rentals_and_leases',
								'book_stores',
								'books_periodicals_and_newspapers',
								'bowling_alleys',
								'bus_lines',
								'business_secretarial_schools',
								'buying_shopping_services',
								'cable_satellite_and_other_pay_television_and_radio',
								'camera_and_photographic_supply_stores',
								'candy_nut_and_confectionery_stores',
								'car_and_truck_dealers_new_used',
								'car_and_truck_dealers_used_only',
								'car_rental_agencies',
								'car_washes',
								'carpentry_services',
								'carpet_upholstery_cleaning',
								'caterers',
								'charitable_and_social_service_organizations_fundraising',
								'chemicals_and_allied_products',
								'child_care_services',
								'childrens_and_infants_wear_stores',
								'chiropodists_podiatrists',
								'chiropractors',
								'cigar_stores_and_stands',
								'civic_social_fraternal_associations',
								'cleaning_and_maintenance',
								'clothing_rental',
								'colleges_universities',
								'commercial_equipment',
								'commercial_footwear',
								'commercial_photography_art_and_graphics',
								'commuter_transport_and_ferries',
								'computer_network_services',
								'computer_programming',
								'computer_repair',
								'computer_software_stores',
								'computers_peripherals_and_software',
								'concrete_work_services',
								'construction_materials',
								'consulting_public_relations',
								'correspondence_schools',
								'cosmetic_stores',
								'counseling_services',
								'country_clubs',
								'courier_services',
								'court_costs',
								'credit_reporting_agencies',
								'cruise_lines',
								'dairy_products_stores',
								'dance_hall_studios_schools',
								'dating_escort_services',
								'dentists_orthodontists',
								'department_stores',
								'detective_agencies',
								'digital_goods_applications',
								'digital_goods_games',
								'digital_goods_large_volume',
								'digital_goods_media',
								'direct_marketing_catalog_merchant',
								'direct_marketing_combination_catalog_and_retail_merchant',
								'direct_marketing_inbound_telemarketing',
								'direct_marketing_insurance_services',
								'direct_marketing_other',
								'direct_marketing_outbound_telemarketing',
								'direct_marketing_subscription',
								'direct_marketing_travel',
								'discount_stores',
								'doctors',
								'door_to_door_sales',
								'drapery_window_covering_and_upholstery_stores',
								'drinking_places',
								'drug_stores_and_pharmacies',
								'drugs_drug_proprietaries_and_druggist_sundries',
								'dry_cleaners',
								'durable_goods',
								'duty_free_stores',
								'eating_places_restaurants',
								'educational_services',
								'electric_razor_stores',
								'electric_vehicle_charging',
								'electrical_parts_and_equipment',
								'electrical_services',
								'electronics_repair_shops',
								'electronics_stores',
								'elementary_secondary_schools',
								'emergency_services_gcas_visa_use_only',
								'employment_temp_agencies',
								'equipment_rental',
								'exterminating_services',
								'family_clothing_stores',
								'fast_food_restaurants',
								'financial_institutions',
								'fines_government_administrative_entities',
								'fireplace_fireplace_screens_and_accessories_stores',
								'floor_covering_stores',
								'florists',
								'florists_supplies_nursery_stock_and_flowers',
								'freezer_and_locker_meat_provisioners',
								'fuel_dealers_non_automotive',
								'funeral_services_crematories',
								'furniture_home_furnishings_and_equipment_stores_except_appliances',
								'furniture_repair_refinishing',
								'furriers_and_fur_shops',
								'general_services',
								'gift_card_novelty_and_souvenir_shops',
								'glass_paint_and_wallpaper_stores',
								'glassware_crystal_stores',
								'golf_courses_public',
								'government_licensed_horse_dog_racing_us_region_only',
								'government_licensed_online_casions_online_gambling_us_region_only',
								'government_owned_lotteries_non_us_region',
								'government_owned_lotteries_us_region_only',
								'government_services',
								'grocery_stores_supermarkets',
								'hardware_equipment_and_supplies',
								'hardware_stores',
								'health_and_beauty_spas',
								'hearing_aids_sales_and_supplies',
								'heating_plumbing_a_c',
								'hobby_toy_and_game_shops',
								'home_supply_warehouse_stores',
								'hospitals',
								'hotels_motels_and_resorts',
								'household_appliance_stores',
								'industrial_supplies',
								'information_retrieval_services',
								'insurance_default',
								'insurance_underwriting_premiums',
								'intra_company_purchases',
								'jewelry_stores_watches_clocks_and_silverware_stores',
								'landscaping_services',
								'laundries',
								'laundry_cleaning_services',
								'legal_services_attorneys',
								'luggage_and_leather_goods_stores',
								'lumber_building_materials_stores',
								'manual_cash_disburse',
								'marinas_service_and_supplies',
								'marketplaces',
								'masonry_stonework_and_plaster',
								'massage_parlors',
								'medical_and_dental_labs',
								'medical_dental_ophthalmic_and_hospital_equipment_and_supplies',
								'medical_services',
								'membership_organizations',
								'mens_and_boys_clothing_and_accessories_stores',
								'mens_womens_clothing_stores',
								'metal_service_centers',
								'miscellaneous_apparel_and_accessory_shops',
								'miscellaneous_auto_dealers',
								'miscellaneous_business_services',
								'miscellaneous_food_stores',
								'miscellaneous_general_merchandise',
								'miscellaneous_general_services',
								'miscellaneous_home_furnishing_specialty_stores',
								'miscellaneous_publishing_and_printing',
								'miscellaneous_recreation_services',
								'miscellaneous_repair_shops',
								'miscellaneous_specialty_retail',
								'mobile_home_dealers',
								'motion_picture_theaters',
								'motor_freight_carriers_and_trucking',
								'motor_homes_dealers',
								'motor_vehicle_supplies_and_new_parts',
								'motorcycle_shops_and_dealers',
								'motorcycle_shops_dealers',
								'music_stores_musical_instruments_pianos_and_sheet_music',
								'news_dealers_and_newsstands',
								'non_fi_money_orders',
								'non_fi_stored_value_card_purchase_load',
								'nondurable_goods',
								'nurseries_lawn_and_garden_supply_stores',
								'nursing_personal_care',
								'office_and_commercial_furniture',
								'opticians_eyeglasses',
								'optometrists_ophthalmologist',
								'orthopedic_goods_prosthetic_devices',
								'osteopaths',
								'package_stores_beer_wine_and_liquor',
								'paints_varnishes_and_supplies',
								'parking_lots_garages',
								'passenger_railways',
								'pawn_shops',
								'pet_shops_pet_food_and_supplies',
								'petroleum_and_petroleum_products',
								'photo_developing',
								'photographic_photocopy_microfilm_equipment_and_supplies',
								'photographic_studios',
								'picture_video_production',
								'piece_goods_notions_and_other_dry_goods',
								'plumbing_heating_equipment_and_supplies',
								'political_organizations',
								'postal_services_government_only',
								'precious_stones_and_metals_watches_and_jewelry',
								'professional_services',
								'public_warehousing_and_storage',
								'quick_copy_repro_and_blueprint',
								'railroads',
								'real_estate_agents_and_managers_rentals',
								'record_stores',
								'recreational_vehicle_rentals',
								'religious_goods_stores',
								'religious_organizations',
								'roofing_siding_sheet_metal',
								'secretarial_support_services',
								'security_brokers_dealers',
								'service_stations',
								'sewing_needlework_fabric_and_piece_goods_stores',
								'shoe_repair_hat_cleaning',
								'shoe_stores',
								'small_appliance_repair',
								'snowmobile_dealers',
								'special_trade_services',
								'specialty_cleaning',
								'sporting_goods_stores',
								'sporting_recreation_camps',
								'sports_and_riding_apparel_stores',
								'sports_clubs_fields',
								'stamp_and_coin_stores',
								'stationary_office_supplies_printing_and_writing_paper',
								'stationery_stores_office_and_school_supply_stores',
								'swimming_pools_sales',
								't_ui_travel_germany',
								'tailors_alterations',
								'tax_payments_government_agencies',
								'tax_preparation_services',
								'taxicabs_limousines',
								'telecommunication_equipment_and_telephone_sales',
								'telecommunication_services',
								'telegraph_services',
								'tent_and_awning_shops',
								'testing_laboratories',
								'theatrical_ticket_agencies',
								'timeshares',
								'tire_retreading_and_repair',
								'tolls_bridge_fees',
								'tourist_attractions_and_exhibits',
								'towing_services',
								'trailer_parks_campgrounds',
								'transportation_services',
								'travel_agencies_tour_operators',
								'truck_stop_iteration',
								'truck_utility_trailer_rentals',
								'typesetting_plate_making_and_related_services',
								'typewriter_stores',
								'u_s_federal_government_agencies_or_departments',
								'uniforms_commercial_clothing',
								'used_merchandise_and_secondhand_stores',
								'utilities',
								'variety_stores',
								'veterinary_services',
								'video_amusement_game_supplies',
								'video_game_arcades',
								'video_tape_rental_stores',
								'vocational_trade_schools',
								'watch_jewelry_repair',
								'welding_repair',
								'wholesale_clubs',
								'wig_and_toupee_stores',
								'wires_money_orders',
								'womens_accessory_and_specialty_shops',
								'womens_ready_to_wear_stores',
								'wrecking_and_salvage_yards',
							],
							maxLength: 5000,
						},
						city: {
							type: 'string',
							description: 'City where the seller is located',
							maxLength: 5000,
						},
						country: {
							type: 'string',
							description: 'Country where the seller is located',
							maxLength: 5000,
						},
						name: {
							type: 'string',
							description: 'Name of the seller',
							maxLength: 5000,
						},
						network_id: {
							type: 'string',
							description:
								'Identifier assigned to the seller by the card network. Different card networks may assign different network_id fields to the same merchant.',
							maxLength: 5000,
						},
						postal_code: {
							type: 'string',
							description: 'Postal code where the seller is located',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description: 'State where the seller is located',
							maxLength: 5000,
						},
						terminal_id: {
							type: 'string',
							description:
								'An ID assigned by the seller to the location of the sale.',
							maxLength: 5000,
						},
						url: {
							type: 'string',
							description: 'URL provided by the merchant on a 3DS request',
							maxLength: 5000,
						},
					},
				},
				network_data: {
					type: 'object',
					description:
						'Details about the authorization, such as identifiers, set by the card network.',
					properties: {
						acquiring_institution_id: {
							type: 'string',
							description:
								'Identifier assigned to the acquirer by the card network.',
							maxLength: 5000,
						},
					},
				},
				risk_assessment: {
					type: 'object',
					description:
						'Stripe’s assessment of the fraud risk for this authorization.',
					properties: {
						card_testing_risk: {
							type: 'object',
							description:
								"Stripe's assessment of this authorization's likelihood of being card testing activity.",
							required: ['level'],
							properties: {
								invalid_account_number_decline_rate_past_hour: {
									type: 'integer',
									description:
										'The % of declines due to a card number not existing in the past hour, taking place at the same merchant. Higher rates correspond to a greater probability of card testing activity, meaning bad actors may be attempting different card number combinations to guess a correct one. Takes on values between 0 and 100.',
								},
								invalid_credentials_decline_rate_past_hour: {
									type: 'integer',
									description:
										'The % of declines due to incorrect verification data (like CVV or expiry) in the past hour, taking place at the same merchant. Higher rates correspond to a greater probability of bad actors attempting to utilize valid card credentials at merchants with verification requirements. Takes on values between 0 and 100.',
								},
								level: {
									type: 'string',
									description:
										'The likelihood that this authorization is associated with card testing activity. This is assessed by evaluating decline activity over the last hour.',
									enum: [
										'elevated',
										'highest',
										'low',
										'normal',
										'not_assessed',
										'unknown',
									],
								},
							},
						},
						fraud_risk: {
							type: 'object',
							description:
								'Stripe’s assessment of this authorization’s likelihood to be fraudulent.',
							required: ['level'],
							properties: {
								level: {
									type: 'string',
									description:
										'Stripe’s assessment of the likelihood of fraud on an authorization.',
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
									description:
										'Stripe’s numerical model score assessing the likelihood of fraudulent activity. A higher score means a higher likelihood of fraudulent activity, and anything above 25 is considered high risk.',
								},
							},
						},
						merchant_dispute_risk: {
							type: 'object',
							description:
								'The dispute risk of the merchant (the seller on a purchase) on an authorization based on all Stripe Issuing activity.',
							required: ['level'],
							properties: {
								dispute_rate: {
									type: 'integer',
									description:
										'The dispute rate observed across all Stripe Issuing authorizations for this merchant. For example, a value of 50 means 50% of authorizations from this merchant on Stripe Issuing have resulted in a dispute. Higher values mean a higher likelihood the authorization is disputed. Takes on values between 0 and 100.',
								},
								level: {
									type: 'string',
									description:
										'The likelihood that authorizations from this merchant will result in a dispute based on their history on Stripe Issuing.',
									enum: [
										'elevated',
										'highest',
										'low',
										'normal',
										'not_assessed',
										'unknown',
									],
								},
							},
						},
					},
				},
				verification_data: {
					type: 'object',
					description:
						'Verifications that Stripe performed on information that the cardholder provided to the merchant.',
					properties: {
						address_line1_check: {
							type: 'string',
							description:
								'Whether the cardholder provided an address first line and if it matched the cardholder’s `billing.address.line1`.',
							enum: ['match', 'mismatch', 'not_provided'],
						},
						address_postal_code_check: {
							type: 'string',
							description:
								'Whether the cardholder provided a postal code and if it matched the cardholder’s `billing.address.postal_code`.',
							enum: ['match', 'mismatch', 'not_provided'],
						},
						authentication_exemption: {
							type: 'object',
							description: 'The exemption applied to this authorization.',
							required: ['claimed_by', 'type'],
							properties: {
								claimed_by: {
									type: 'string',
									description:
										'The entity that requested the exemption, either the acquiring merchant or the Issuing user.',
									enum: ['acquirer', 'issuer'],
								},
								type: {
									type: 'string',
									description:
										'The specific exemption claimed for this authorization.',
									enum: [
										'low_value_transaction',
										'transaction_risk_analysis',
										'unknown',
									],
								},
							},
						},
						cvc_check: {
							type: 'string',
							description:
								'Whether the cardholder provided a CVC and if it matched Stripe’s record.',
							enum: ['match', 'mismatch', 'not_provided'],
						},
						expiry_check: {
							type: 'string',
							description:
								'Whether the cardholder provided an expiry date and if it matched Stripe’s record.',
							enum: ['match', 'mismatch', 'not_provided'],
						},
						three_d_secure: {
							type: 'object',
							description: '3D Secure details.',
							required: ['result'],
							properties: {
								result: {
									type: 'string',
									description:
										'The outcome of the 3D Secure authentication request.',
									enum: [
										'attempt_acknowledged',
										'authenticated',
										'failed',
										'required',
									],
								},
							},
						},
					},
				},
				wallet: {
					type: 'string',
					description:
						'The digital wallet used for this transaction. One of `apple_pay`, `google_pay`, or `samsung_pay`. Will populate as `null` when no digital wallet was utilized.',
					enum: ['apple_pay', 'google_pay', 'samsung_pay'],
				},
			},
			required: ['card'],
		},
		output: { $ref: 'issuing.authorization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.authorizations.expire': () => ({
		id: 'testHelpers.issuing.authorizations.expire',
		method: 'POST',
		path: '/v1/test_helpers/issuing/authorizations/{authorization}/expire',
		request: 'form',
		response: 'json',
		fields: [
			['authorization', 'path', 'authorization'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				authorization: {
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
			required: ['authorization'],
		},
		output: { $ref: 'issuing.authorization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.authorizations.finalizeAmount': () => ({
		id: 'testHelpers.issuing.authorizations.finalizeAmount',
		method: 'POST',
		path: '/v1/test_helpers/issuing/authorizations/{authorization}/finalize_amount',
		request: 'form',
		response: 'json',
		fields: [
			['authorization', 'path', 'authorization'],
			['expand', 'body', 'expand'],
			['final_amount', 'body', 'final_amount'],
			['fleet', 'body', 'fleet'],
			['fuel', 'body', 'fuel'],
		],
		input: {
			type: 'object',
			properties: {
				authorization: {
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
				final_amount: {
					type: 'integer',
					description:
						'The final authorization amount that will be captured by the merchant. This amount is in the authorization currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
				},
				fleet: {
					type: 'object',
					description:
						'Fleet-specific information for authorizations using Fleet cards.',
					properties: {
						cardholder_prompt_data: {
							type: 'object',
							description:
								'Answers to prompts presented to the cardholder at the point of sale. Prompted fields vary depending on the configuration of your physical fleet cards. Typical points of sale support only numeric entry.',
							properties: {
								driver_id: {
									type: 'string',
									description: 'Driver ID.',
									maxLength: 5000,
								},
								odometer: { type: 'integer', description: 'Odometer reading.' },
								unspecified_id: {
									type: 'string',
									description:
										'An alphanumeric ID. This field is used when a vehicle ID, driver ID, or generic ID is entered by the cardholder, but the merchant or card network did not specify the prompt type.',
									maxLength: 5000,
								},
								user_id: {
									type: 'string',
									description: 'User ID.',
									maxLength: 5000,
								},
								vehicle_number: {
									type: 'string',
									description: 'Vehicle number.',
									maxLength: 5000,
								},
							},
						},
						purchase_type: {
							type: 'string',
							description:
								'The type of purchase. One of `fuel_purchase`, `non_fuel_purchase`, or `fuel_and_non_fuel_purchase`.',
							enum: [
								'fuel_and_non_fuel_purchase',
								'fuel_purchase',
								'non_fuel_purchase',
							],
							maxLength: 5000,
						},
						reported_breakdown: {
							type: 'object',
							description:
								'More information about the total amount. This information is not guaranteed to be accurate as some merchants may provide unreliable data.',
							properties: {
								fuel: {
									type: 'object',
									description: 'Breakdown of fuel portion of the purchase.',
									properties: {
										gross_amount_decimal: {
											type: 'string',
											format: 'decimal',
											description:
												'Gross fuel amount that should equal Fuel Volume multiplied by Fuel Unit Cost, inclusive of taxes.',
										},
									},
								},
								non_fuel: {
									type: 'object',
									description: 'Breakdown of non-fuel portion of the purchase.',
									properties: {
										gross_amount_decimal: {
											type: 'string',
											format: 'decimal',
											description:
												'Gross non-fuel amount that should equal the sum of the line items, inclusive of taxes.',
										},
									},
								},
								tax: {
									type: 'object',
									description:
										'Information about tax included in this transaction.',
									properties: {
										local_amount_decimal: {
											type: 'string',
											format: 'decimal',
											description:
												'Amount of state or provincial Sales Tax included in the transaction amount. Null if not reported by merchant or not subject to tax.',
										},
										national_amount_decimal: {
											type: 'string',
											format: 'decimal',
											description:
												'Amount of national Sales Tax or VAT included in the transaction amount. Null if not reported by merchant or not subject to tax.',
										},
									},
								},
							},
						},
						service_type: {
							type: 'string',
							description:
								'The type of fuel service. One of `non_fuel_transaction`, `full_service`, or `self_service`.',
							enum: ['full_service', 'non_fuel_transaction', 'self_service'],
							maxLength: 5000,
						},
					},
				},
				fuel: {
					type: 'object',
					description:
						'Information about fuel that was purchased with this transaction.',
					properties: {
						industry_product_code: {
							type: 'string',
							description:
								'[Conexxus Payment System Product Code](https://www.conexxus.org/conexxus-payment-system-product-codes) identifying the primary fuel product purchased.',
							maxLength: 5000,
						},
						quantity_decimal: {
							type: 'string',
							format: 'decimal',
							description:
								'The quantity of `unit`s of fuel that was dispensed, represented as a decimal string with at most 12 decimal places.',
						},
						type: {
							type: 'string',
							description:
								'The type of fuel that was purchased. One of `diesel`, `unleaded_plus`, `unleaded_regular`, `unleaded_super`, or `other`.',
							enum: [
								'diesel',
								'other',
								'unleaded_plus',
								'unleaded_regular',
								'unleaded_super',
							],
							maxLength: 5000,
						},
						unit: {
							type: 'string',
							description:
								'The units for `quantity_decimal`. One of `charging_minute`, `imperial_gallon`, `kilogram`, `kilowatt_hour`, `liter`, `pound`, `us_gallon`, or `other`.',
							enum: [
								'charging_minute',
								'imperial_gallon',
								'kilogram',
								'kilowatt_hour',
								'liter',
								'other',
								'pound',
								'us_gallon',
							],
							maxLength: 5000,
						},
						unit_cost_decimal: {
							type: 'string',
							format: 'decimal',
							description:
								'The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.',
						},
					},
				},
			},
			required: ['authorization', 'final_amount'],
		},
		output: { $ref: 'issuing.authorization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.authorizations.increment': () => ({
		id: 'testHelpers.issuing.authorizations.increment',
		method: 'POST',
		path: '/v1/test_helpers/issuing/authorizations/{authorization}/increment',
		request: 'form',
		response: 'json',
		fields: [
			['authorization', 'path', 'authorization'],
			['expand', 'body', 'expand'],
			['increment_amount', 'body', 'increment_amount'],
			['is_amount_controllable', 'body', 'is_amount_controllable'],
		],
		input: {
			type: 'object',
			properties: {
				authorization: {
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
				increment_amount: {
					type: 'integer',
					description:
						'The amount to increment the authorization by. This amount is in the authorization currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
				},
				is_amount_controllable: {
					type: 'boolean',
					description:
						'If set `true`, you may provide [amount](https://docs.stripe.com/api/issuing/authorizations/approve#approve_issuing_authorization-amount) to control how much to hold for the authorization.',
				},
			},
			required: ['authorization', 'increment_amount'],
		},
		output: { $ref: 'issuing.authorization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.authorizations.respond': () => ({
		id: 'testHelpers.issuing.authorizations.respond',
		method: 'POST',
		path: '/v1/test_helpers/issuing/authorizations/{authorization}/fraud_challenges/respond',
		request: 'form',
		response: 'json',
		fields: [
			['authorization', 'path', 'authorization'],
			['confirmed', 'body', 'confirmed'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				authorization: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				confirmed: {
					type: 'boolean',
					description:
						'Whether to simulate the user confirming that the transaction was legitimate (true) or telling Stripe that it was fraudulent (false).',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['authorization', 'confirmed'],
		},
		output: { $ref: 'issuing.authorization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.authorizations.reverse': () => ({
		id: 'testHelpers.issuing.authorizations.reverse',
		method: 'POST',
		path: '/v1/test_helpers/issuing/authorizations/{authorization}/reverse',
		request: 'form',
		response: 'json',
		fields: [
			['authorization', 'path', 'authorization'],
			['expand', 'body', 'expand'],
			['reverse_amount', 'body', 'reverse_amount'],
		],
		input: {
			type: 'object',
			properties: {
				authorization: {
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
				reverse_amount: {
					type: 'integer',
					description:
						'The amount to reverse from the authorization. If not provided, the full amount of the authorization will be reversed. This amount is in the authorization currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
				},
			},
			required: ['authorization'],
		},
		output: { $ref: 'issuing.authorization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.cards.deliverCard': () => ({
		id: 'testHelpers.issuing.cards.deliverCard',
		method: 'POST',
		path: '/v1/test_helpers/issuing/cards/{card}/shipping/deliver',
		request: 'form',
		response: 'json',
		fields: [
			['card', 'path', 'card'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				card: {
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
			required: ['card'],
		},
		output: { $ref: 'issuing.card' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.cards.failCard': () => ({
		id: 'testHelpers.issuing.cards.failCard',
		method: 'POST',
		path: '/v1/test_helpers/issuing/cards/{card}/shipping/fail',
		request: 'form',
		response: 'json',
		fields: [
			['card', 'path', 'card'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				card: {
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
			required: ['card'],
		},
		output: { $ref: 'issuing.card' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.cards.returnCard': () => ({
		id: 'testHelpers.issuing.cards.returnCard',
		method: 'POST',
		path: '/v1/test_helpers/issuing/cards/{card}/shipping/return',
		request: 'form',
		response: 'json',
		fields: [
			['card', 'path', 'card'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				card: {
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
			required: ['card'],
		},
		output: { $ref: 'issuing.card' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.cards.shipCard': () => ({
		id: 'testHelpers.issuing.cards.shipCard',
		method: 'POST',
		path: '/v1/test_helpers/issuing/cards/{card}/shipping/ship',
		request: 'form',
		response: 'json',
		fields: [
			['card', 'path', 'card'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				card: {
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
			required: ['card'],
		},
		output: { $ref: 'issuing.card' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.cards.submitCard': () => ({
		id: 'testHelpers.issuing.cards.submitCard',
		method: 'POST',
		path: '/v1/test_helpers/issuing/cards/{card}/shipping/submit',
		request: 'form',
		response: 'json',
		fields: [
			['card', 'path', 'card'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				card: {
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
			required: ['card'],
		},
		output: { $ref: 'issuing.card' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.personalizationDesigns.activate': () => ({
		id: 'testHelpers.issuing.personalizationDesigns.activate',
		method: 'POST',
		path: '/v1/test_helpers/issuing/personalization_designs/{personalization_design}/activate',
		request: 'form',
		response: 'json',
		fields: [
			['personalization_design', 'path', 'personalization_design'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				personalization_design: {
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
			required: ['personalization_design'],
		},
		output: { $ref: 'issuing.personalization_design' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.personalizationDesigns.deactivate': () => ({
		id: 'testHelpers.issuing.personalizationDesigns.deactivate',
		method: 'POST',
		path: '/v1/test_helpers/issuing/personalization_designs/{personalization_design}/deactivate',
		request: 'form',
		response: 'json',
		fields: [
			['personalization_design', 'path', 'personalization_design'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				personalization_design: {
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
			required: ['personalization_design'],
		},
		output: { $ref: 'issuing.personalization_design' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.personalizationDesigns.reject': () => ({
		id: 'testHelpers.issuing.personalizationDesigns.reject',
		method: 'POST',
		path: '/v1/test_helpers/issuing/personalization_designs/{personalization_design}/reject',
		request: 'form',
		response: 'json',
		fields: [
			['personalization_design', 'path', 'personalization_design'],
			['expand', 'body', 'expand'],
			['rejection_reasons', 'body', 'rejection_reasons'],
		],
		input: {
			type: 'object',
			properties: {
				personalization_design: {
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
				rejection_reasons: {
					type: 'object',
					description: 'The reason(s) the personalization design was rejected.',
					properties: {
						card_logo: {
							type: 'array',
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
				},
			},
			required: ['personalization_design', 'rejection_reasons'],
		},
		output: { $ref: 'issuing.personalization_design' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.transactions.createForceCapture': () => ({
		id: 'testHelpers.issuing.transactions.createForceCapture',
		method: 'POST',
		path: '/v1/test_helpers/issuing/transactions/create_force_capture',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['card', 'body', 'card'],
			['currency', 'body', 'currency'],
			['expand', 'body', 'expand'],
			['merchant_data', 'body', 'merchant_data'],
			['purchase_details', 'body', 'purchase_details'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description:
						'The total amount to attempt to capture. This amount is in the provided currency, or defaults to the cards currency, and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
				},
				card: {
					type: 'string',
					description: 'Card associated with this transaction.',
					maxLength: 5000,
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'The currency of the capture. If not provided, defaults to the currency of the card. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				merchant_data: {
					type: 'object',
					description:
						'Details about the seller (grocery store, e-commerce website, etc.) where the card authorization happened.',
					properties: {
						category: {
							type: 'string',
							description:
								"A categorization of the seller's type of business. See our [merchant categories guide](https://docs.stripe.com/issuing/merchant-categories) for a list of possible values.",
							enum: [
								'ac_refrigeration_repair',
								'accounting_bookkeeping_services',
								'advertising_services',
								'agricultural_cooperative',
								'airlines_air_carriers',
								'airports_flying_fields',
								'ambulance_services',
								'amusement_parks_carnivals',
								'antique_reproductions',
								'antique_shops',
								'aquariums',
								'architectural_surveying_services',
								'art_dealers_and_galleries',
								'artists_supply_and_craft_shops',
								'auto_and_home_supply_stores',
								'auto_body_repair_shops',
								'auto_paint_shops',
								'auto_service_shops',
								'automated_cash_disburse',
								'automated_fuel_dispensers',
								'automobile_associations',
								'automotive_parts_and_accessories_stores',
								'automotive_tire_stores',
								'bail_and_bond_payments',
								'bakeries',
								'bands_orchestras',
								'barber_and_beauty_shops',
								'betting_casino_gambling',
								'bicycle_shops',
								'billiard_pool_establishments',
								'boat_dealers',
								'boat_rentals_and_leases',
								'book_stores',
								'books_periodicals_and_newspapers',
								'bowling_alleys',
								'bus_lines',
								'business_secretarial_schools',
								'buying_shopping_services',
								'cable_satellite_and_other_pay_television_and_radio',
								'camera_and_photographic_supply_stores',
								'candy_nut_and_confectionery_stores',
								'car_and_truck_dealers_new_used',
								'car_and_truck_dealers_used_only',
								'car_rental_agencies',
								'car_washes',
								'carpentry_services',
								'carpet_upholstery_cleaning',
								'caterers',
								'charitable_and_social_service_organizations_fundraising',
								'chemicals_and_allied_products',
								'child_care_services',
								'childrens_and_infants_wear_stores',
								'chiropodists_podiatrists',
								'chiropractors',
								'cigar_stores_and_stands',
								'civic_social_fraternal_associations',
								'cleaning_and_maintenance',
								'clothing_rental',
								'colleges_universities',
								'commercial_equipment',
								'commercial_footwear',
								'commercial_photography_art_and_graphics',
								'commuter_transport_and_ferries',
								'computer_network_services',
								'computer_programming',
								'computer_repair',
								'computer_software_stores',
								'computers_peripherals_and_software',
								'concrete_work_services',
								'construction_materials',
								'consulting_public_relations',
								'correspondence_schools',
								'cosmetic_stores',
								'counseling_services',
								'country_clubs',
								'courier_services',
								'court_costs',
								'credit_reporting_agencies',
								'cruise_lines',
								'dairy_products_stores',
								'dance_hall_studios_schools',
								'dating_escort_services',
								'dentists_orthodontists',
								'department_stores',
								'detective_agencies',
								'digital_goods_applications',
								'digital_goods_games',
								'digital_goods_large_volume',
								'digital_goods_media',
								'direct_marketing_catalog_merchant',
								'direct_marketing_combination_catalog_and_retail_merchant',
								'direct_marketing_inbound_telemarketing',
								'direct_marketing_insurance_services',
								'direct_marketing_other',
								'direct_marketing_outbound_telemarketing',
								'direct_marketing_subscription',
								'direct_marketing_travel',
								'discount_stores',
								'doctors',
								'door_to_door_sales',
								'drapery_window_covering_and_upholstery_stores',
								'drinking_places',
								'drug_stores_and_pharmacies',
								'drugs_drug_proprietaries_and_druggist_sundries',
								'dry_cleaners',
								'durable_goods',
								'duty_free_stores',
								'eating_places_restaurants',
								'educational_services',
								'electric_razor_stores',
								'electric_vehicle_charging',
								'electrical_parts_and_equipment',
								'electrical_services',
								'electronics_repair_shops',
								'electronics_stores',
								'elementary_secondary_schools',
								'emergency_services_gcas_visa_use_only',
								'employment_temp_agencies',
								'equipment_rental',
								'exterminating_services',
								'family_clothing_stores',
								'fast_food_restaurants',
								'financial_institutions',
								'fines_government_administrative_entities',
								'fireplace_fireplace_screens_and_accessories_stores',
								'floor_covering_stores',
								'florists',
								'florists_supplies_nursery_stock_and_flowers',
								'freezer_and_locker_meat_provisioners',
								'fuel_dealers_non_automotive',
								'funeral_services_crematories',
								'furniture_home_furnishings_and_equipment_stores_except_appliances',
								'furniture_repair_refinishing',
								'furriers_and_fur_shops',
								'general_services',
								'gift_card_novelty_and_souvenir_shops',
								'glass_paint_and_wallpaper_stores',
								'glassware_crystal_stores',
								'golf_courses_public',
								'government_licensed_horse_dog_racing_us_region_only',
								'government_licensed_online_casions_online_gambling_us_region_only',
								'government_owned_lotteries_non_us_region',
								'government_owned_lotteries_us_region_only',
								'government_services',
								'grocery_stores_supermarkets',
								'hardware_equipment_and_supplies',
								'hardware_stores',
								'health_and_beauty_spas',
								'hearing_aids_sales_and_supplies',
								'heating_plumbing_a_c',
								'hobby_toy_and_game_shops',
								'home_supply_warehouse_stores',
								'hospitals',
								'hotels_motels_and_resorts',
								'household_appliance_stores',
								'industrial_supplies',
								'information_retrieval_services',
								'insurance_default',
								'insurance_underwriting_premiums',
								'intra_company_purchases',
								'jewelry_stores_watches_clocks_and_silverware_stores',
								'landscaping_services',
								'laundries',
								'laundry_cleaning_services',
								'legal_services_attorneys',
								'luggage_and_leather_goods_stores',
								'lumber_building_materials_stores',
								'manual_cash_disburse',
								'marinas_service_and_supplies',
								'marketplaces',
								'masonry_stonework_and_plaster',
								'massage_parlors',
								'medical_and_dental_labs',
								'medical_dental_ophthalmic_and_hospital_equipment_and_supplies',
								'medical_services',
								'membership_organizations',
								'mens_and_boys_clothing_and_accessories_stores',
								'mens_womens_clothing_stores',
								'metal_service_centers',
								'miscellaneous_apparel_and_accessory_shops',
								'miscellaneous_auto_dealers',
								'miscellaneous_business_services',
								'miscellaneous_food_stores',
								'miscellaneous_general_merchandise',
								'miscellaneous_general_services',
								'miscellaneous_home_furnishing_specialty_stores',
								'miscellaneous_publishing_and_printing',
								'miscellaneous_recreation_services',
								'miscellaneous_repair_shops',
								'miscellaneous_specialty_retail',
								'mobile_home_dealers',
								'motion_picture_theaters',
								'motor_freight_carriers_and_trucking',
								'motor_homes_dealers',
								'motor_vehicle_supplies_and_new_parts',
								'motorcycle_shops_and_dealers',
								'motorcycle_shops_dealers',
								'music_stores_musical_instruments_pianos_and_sheet_music',
								'news_dealers_and_newsstands',
								'non_fi_money_orders',
								'non_fi_stored_value_card_purchase_load',
								'nondurable_goods',
								'nurseries_lawn_and_garden_supply_stores',
								'nursing_personal_care',
								'office_and_commercial_furniture',
								'opticians_eyeglasses',
								'optometrists_ophthalmologist',
								'orthopedic_goods_prosthetic_devices',
								'osteopaths',
								'package_stores_beer_wine_and_liquor',
								'paints_varnishes_and_supplies',
								'parking_lots_garages',
								'passenger_railways',
								'pawn_shops',
								'pet_shops_pet_food_and_supplies',
								'petroleum_and_petroleum_products',
								'photo_developing',
								'photographic_photocopy_microfilm_equipment_and_supplies',
								'photographic_studios',
								'picture_video_production',
								'piece_goods_notions_and_other_dry_goods',
								'plumbing_heating_equipment_and_supplies',
								'political_organizations',
								'postal_services_government_only',
								'precious_stones_and_metals_watches_and_jewelry',
								'professional_services',
								'public_warehousing_and_storage',
								'quick_copy_repro_and_blueprint',
								'railroads',
								'real_estate_agents_and_managers_rentals',
								'record_stores',
								'recreational_vehicle_rentals',
								'religious_goods_stores',
								'religious_organizations',
								'roofing_siding_sheet_metal',
								'secretarial_support_services',
								'security_brokers_dealers',
								'service_stations',
								'sewing_needlework_fabric_and_piece_goods_stores',
								'shoe_repair_hat_cleaning',
								'shoe_stores',
								'small_appliance_repair',
								'snowmobile_dealers',
								'special_trade_services',
								'specialty_cleaning',
								'sporting_goods_stores',
								'sporting_recreation_camps',
								'sports_and_riding_apparel_stores',
								'sports_clubs_fields',
								'stamp_and_coin_stores',
								'stationary_office_supplies_printing_and_writing_paper',
								'stationery_stores_office_and_school_supply_stores',
								'swimming_pools_sales',
								't_ui_travel_germany',
								'tailors_alterations',
								'tax_payments_government_agencies',
								'tax_preparation_services',
								'taxicabs_limousines',
								'telecommunication_equipment_and_telephone_sales',
								'telecommunication_services',
								'telegraph_services',
								'tent_and_awning_shops',
								'testing_laboratories',
								'theatrical_ticket_agencies',
								'timeshares',
								'tire_retreading_and_repair',
								'tolls_bridge_fees',
								'tourist_attractions_and_exhibits',
								'towing_services',
								'trailer_parks_campgrounds',
								'transportation_services',
								'travel_agencies_tour_operators',
								'truck_stop_iteration',
								'truck_utility_trailer_rentals',
								'typesetting_plate_making_and_related_services',
								'typewriter_stores',
								'u_s_federal_government_agencies_or_departments',
								'uniforms_commercial_clothing',
								'used_merchandise_and_secondhand_stores',
								'utilities',
								'variety_stores',
								'veterinary_services',
								'video_amusement_game_supplies',
								'video_game_arcades',
								'video_tape_rental_stores',
								'vocational_trade_schools',
								'watch_jewelry_repair',
								'welding_repair',
								'wholesale_clubs',
								'wig_and_toupee_stores',
								'wires_money_orders',
								'womens_accessory_and_specialty_shops',
								'womens_ready_to_wear_stores',
								'wrecking_and_salvage_yards',
							],
							maxLength: 5000,
						},
						city: {
							type: 'string',
							description: 'City where the seller is located',
							maxLength: 5000,
						},
						country: {
							type: 'string',
							description: 'Country where the seller is located',
							maxLength: 5000,
						},
						name: {
							type: 'string',
							description: 'Name of the seller',
							maxLength: 5000,
						},
						network_id: {
							type: 'string',
							description:
								'Identifier assigned to the seller by the card network. Different card networks may assign different network_id fields to the same merchant.',
							maxLength: 5000,
						},
						postal_code: {
							type: 'string',
							description: 'Postal code where the seller is located',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description: 'State where the seller is located',
							maxLength: 5000,
						},
						terminal_id: {
							type: 'string',
							description:
								'An ID assigned by the seller to the location of the sale.',
							maxLength: 5000,
						},
						url: {
							type: 'string',
							description: 'URL provided by the merchant on a 3DS request',
							maxLength: 5000,
						},
					},
				},
				purchase_details: {
					type: 'object',
					description:
						'Additional purchase information that is optionally provided by the merchant.',
					properties: {
						fleet: {
							type: 'object',
							description:
								'Fleet-specific information for transactions using Fleet cards.',
							properties: {
								cardholder_prompt_data: {
									type: 'object',
									description:
										'Answers to prompts presented to the cardholder at the point of sale. Prompted fields vary depending on the configuration of your physical fleet cards. Typical points of sale support only numeric entry.',
									properties: {
										driver_id: {
											type: 'string',
											description: 'Driver ID.',
											maxLength: 5000,
										},
										odometer: {
											type: 'integer',
											description: 'Odometer reading.',
										},
										unspecified_id: {
											type: 'string',
											description:
												'An alphanumeric ID. This field is used when a vehicle ID, driver ID, or generic ID is entered by the cardholder, but the merchant or card network did not specify the prompt type.',
											maxLength: 5000,
										},
										user_id: {
											type: 'string',
											description: 'User ID.',
											maxLength: 5000,
										},
										vehicle_number: {
											type: 'string',
											description: 'Vehicle number.',
											maxLength: 5000,
										},
									},
								},
								purchase_type: {
									type: 'string',
									description:
										'The type of purchase. One of `fuel_purchase`, `non_fuel_purchase`, or `fuel_and_non_fuel_purchase`.',
									enum: [
										'fuel_and_non_fuel_purchase',
										'fuel_purchase',
										'non_fuel_purchase',
									],
									maxLength: 5000,
								},
								reported_breakdown: {
									type: 'object',
									description:
										'More information about the total amount. This information is not guaranteed to be accurate as some merchants may provide unreliable data.',
									properties: {
										fuel: {
											type: 'object',
											description: 'Breakdown of fuel portion of the purchase.',
											properties: {
												gross_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Gross fuel amount that should equal Fuel Volume multiplied by Fuel Unit Cost, inclusive of taxes.',
												},
											},
										},
										non_fuel: {
											type: 'object',
											description:
												'Breakdown of non-fuel portion of the purchase.',
											properties: {
												gross_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Gross non-fuel amount that should equal the sum of the line items, inclusive of taxes.',
												},
											},
										},
										tax: {
											type: 'object',
											description:
												'Information about tax included in this transaction.',
											properties: {
												local_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Amount of state or provincial Sales Tax included in the transaction amount. Null if not reported by merchant or not subject to tax.',
												},
												national_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Amount of national Sales Tax or VAT included in the transaction amount. Null if not reported by merchant or not subject to tax.',
												},
											},
										},
									},
								},
								service_type: {
									type: 'string',
									description:
										'The type of fuel service. One of `non_fuel_transaction`, `full_service`, or `self_service`.',
									enum: [
										'full_service',
										'non_fuel_transaction',
										'self_service',
									],
									maxLength: 5000,
								},
							},
						},
						flight: {
							type: 'object',
							description:
								'Information about the flight that was purchased with this transaction.',
							properties: {
								departure_at: {
									type: 'integer',
									format: 'unix-time',
									description: 'The time that the flight departed.',
								},
								passenger_name: {
									type: 'string',
									description: 'The name of the passenger.',
									maxLength: 5000,
								},
								refundable: {
									type: 'boolean',
									description: 'Whether the ticket is refundable.',
								},
								segments: {
									type: 'array',
									description: 'The legs of the trip.',
									items: {
										type: 'object',
										properties: {
											arrival_airport_code: {
												type: 'string',
												description:
													"The three-letter IATA airport code of the flight's destination.",
												maxLength: 3,
											},
											carrier: {
												type: 'string',
												description: 'The airline carrier code.',
												maxLength: 5000,
											},
											departure_airport_code: {
												type: 'string',
												description:
													'The three-letter IATA airport code that the flight departed from.',
												maxLength: 3,
											},
											flight_number: {
												type: 'string',
												description: 'The flight number.',
												maxLength: 5000,
											},
											service_class: {
												type: 'string',
												description: "The flight's service class.",
												maxLength: 5000,
											},
											stopover_allowed: {
												type: 'boolean',
												description:
													'Whether a stopover is allowed on this flight.',
											},
										},
									},
								},
								travel_agency: {
									type: 'string',
									description: 'The travel agency that issued the ticket.',
									maxLength: 5000,
								},
							},
						},
						fuel: {
							type: 'object',
							description:
								'Information about fuel that was purchased with this transaction.',
							properties: {
								industry_product_code: {
									type: 'string',
									description:
										'[Conexxus Payment System Product Code](https://www.conexxus.org/conexxus-payment-system-product-codes) identifying the primary fuel product purchased.',
									maxLength: 5000,
								},
								quantity_decimal: {
									type: 'string',
									format: 'decimal',
									description:
										'The quantity of `unit`s of fuel that was dispensed, represented as a decimal string with at most 12 decimal places.',
								},
								type: {
									type: 'string',
									description:
										'The type of fuel that was purchased. One of `diesel`, `unleaded_plus`, `unleaded_regular`, `unleaded_super`, or `other`.',
									enum: [
										'diesel',
										'other',
										'unleaded_plus',
										'unleaded_regular',
										'unleaded_super',
									],
									maxLength: 5000,
								},
								unit: {
									type: 'string',
									description:
										'The units for `quantity_decimal`. One of `charging_minute`, `imperial_gallon`, `kilogram`, `kilowatt_hour`, `liter`, `pound`, `us_gallon`, or `other`.',
									enum: [
										'charging_minute',
										'imperial_gallon',
										'kilogram',
										'kilowatt_hour',
										'liter',
										'other',
										'pound',
										'us_gallon',
									],
									maxLength: 5000,
								},
								unit_cost_decimal: {
									type: 'string',
									format: 'decimal',
									description:
										'The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.',
								},
							},
						},
						lodging: {
							type: 'object',
							description:
								'Information about lodging that was purchased with this transaction.',
							properties: {
								check_in_at: {
									type: 'integer',
									format: 'unix-time',
									description: 'The time of checking into the lodging.',
								},
								nights: {
									type: 'integer',
									description: 'The number of nights stayed at the lodging.',
								},
							},
						},
						receipt: {
							type: 'array',
							description: 'The line items in the purchase.',
							items: {
								type: 'object',
								properties: {
									description: { type: 'string', maxLength: 26 },
									quantity: { type: 'string', format: 'decimal' },
									total: { type: 'integer' },
									unit_cost: { type: 'integer' },
								},
							},
						},
						reference: {
							type: 'string',
							description: 'A merchant-specific order number.',
							maxLength: 5000,
						},
					},
				},
			},
			required: ['amount', 'card'],
		},
		output: { $ref: 'issuing.transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
};
