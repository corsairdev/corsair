// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData9: Record<string, () => unknown> = {
	'paymentIntents.confirm': () => ({
		id: 'paymentIntents.confirm',
		method: 'POST',
		path: '/v1/payment_intents/{intent}/confirm',
		request: 'form',
		response: 'json',
		fields: [
			['intent', 'path', 'intent'],
			['allowed_payment_method_types', 'body', 'allowed_payment_method_types'],
			['amount_details', 'body', 'amount_details'],
			['amount_to_confirm', 'body', 'amount_to_confirm'],
			['capture_method', 'body', 'capture_method'],
			['confirmation_token', 'body', 'confirmation_token'],
			['error_on_requires_action', 'body', 'error_on_requires_action'],
			[
				'excluded_payment_method_types',
				'body',
				'excluded_payment_method_types',
			],
			['expand', 'body', 'expand'],
			['hooks', 'body', 'hooks'],
			['mandate', 'body', 'mandate'],
			['mandate_data', 'body', 'mandate_data'],
			['off_session', 'body', 'off_session'],
			['payment_details', 'body', 'payment_details'],
			['payment_method', 'body', 'payment_method'],
			['payment_method_data', 'body', 'payment_method_data'],
			['payment_method_options', 'body', 'payment_method_options'],
			['radar_options', 'body', 'radar_options'],
			['receipt_email', 'body', 'receipt_email'],
			['return_url', 'body', 'return_url'],
			['setup_future_usage', 'body', 'setup_future_usage'],
			['shipping', 'body', 'shipping'],
			['use_stripe_sdk', 'body', 'use_stripe_sdk'],
		],
		input: {
			type: 'object',
			properties: {
				intent: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				allowed_payment_method_types: {
					type: 'array',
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
				amount_details: {
					description:
						'Provides industry-specific information about the amount.',
					anyOf: [
						{
							type: 'object',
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
																		description:
																			'Description of the line item.',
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
						{ type: 'string', enum: [''] },
					],
				},
				amount_to_confirm: {
					type: 'integer',
					description:
						'Amount to confirm on the PaymentIntent. Defaults to `amount` if not provided.',
				},
				capture_method: {
					type: 'string',
					description:
						"Controls when the funds will be captured from the customer's account.",
					enum: ['automatic', 'automatic_async', 'manual'],
				},
				confirmation_token: {
					type: 'string',
					description:
						'ID of the ConfirmationToken used to confirm this PaymentIntent. If the provided ConfirmationToken contains properties that are also being provided in this request, such as `payment_method`, then the values in this request will take precedence.',
					maxLength: 5000,
				},
				error_on_requires_action: {
					type: 'boolean',
					description:
						'Set to `true` to fail the payment attempt if the PaymentIntent transitions into `requires_action`. This parameter is intended for simpler integrations that do not handle customer actions, like [saving cards without authentication](https://docs.stripe.com/payments/save-card-without-authentication).',
				},
				excluded_payment_method_types: {
					description:
						'The list of payment method types to exclude from use with this payment.',
					anyOf: [
						{
							type: 'array',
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
						{ type: 'string', enum: [''] },
					],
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
				mandate: {
					type: 'string',
					description: "ID of the mandate that's used for this payment.",
					maxLength: 5000,
				},
				mandate_data: {
					anyOf: [
						{
							type: 'object',
							required: ['customer_acceptance'],
							properties: {
								customer_acceptance: {
									type: 'object',
									description:
										'This hash contains details about the customer acceptance of the Mandate.',
									required: ['type'],
									properties: {
										accepted_at: {
											type: 'integer',
											format: 'unix-time',
											description:
												'The time at which the customer accepted the Mandate.',
										},
										offline: {
											type: 'object',
											description:
												'If this is a Mandate accepted offline, this hash contains details about the offline acceptance.',
											properties: {},
										},
										online: {
											type: 'object',
											description:
												'If this is a Mandate accepted online, this hash contains details about the online acceptance.',
											required: ['ip_address', 'user_agent'],
											properties: {
												ip_address: {
													type: 'string',
													description:
														'The IP address from which the Mandate was accepted by the customer.',
												},
												user_agent: {
													type: 'string',
													description:
														'The user agent of the browser from which the Mandate was accepted by the customer.',
													maxLength: 5000,
												},
											},
										},
										type: {
											type: 'string',
											description:
												'The type of customer acceptance information included with the Mandate. One of `online` or `offline`.',
											enum: ['offline', 'online'],
											maxLength: 5000,
										},
									},
								},
							},
						},
						{ type: 'string', enum: [''] },
						{
							type: 'object',
							description:
								'This hash contains details about the Mandate to create',
							required: ['customer_acceptance'],
							properties: {
								customer_acceptance: {
									type: 'object',
									description:
										'This hash contains details about the customer acceptance of the Mandate.',
									required: ['online', 'type'],
									properties: {
										online: {
											type: 'object',
											description:
												'If this is a Mandate accepted online, this hash contains details about the online acceptance.',
											properties: {
												ip_address: {
													type: 'string',
													description:
														'The IP address from which the Mandate was accepted by the customer.',
												},
												user_agent: {
													type: 'string',
													description:
														'The user agent of the browser from which the Mandate was accepted by the customer.',
													maxLength: 5000,
												},
											},
										},
										type: {
											type: 'string',
											description:
												'The type of customer acceptance information included with the Mandate.',
											enum: ['online'],
											maxLength: 5000,
										},
									},
								},
							},
						},
					],
				},
				off_session: {
					description:
						"Set to `true` to indicate that the customer isn't in your checkout flow during this payment attempt and can't authenticate. Use this parameter in scenarios where you collect payment method details and [charge them later](https://docs.stripe.com/payments/save-during-payment).",
					anyOf: [
						{ type: 'boolean' },
						{ type: 'string', enum: ['one_off', 'recurring'], maxLength: 5000 },
					],
				},
				payment_details: {
					description:
						'Provides industry-specific information about the charge.',
					anyOf: [
						{
							type: 'object',
							properties: {
								car_rental_data: {
									description: 'Car rental data for this PaymentIntent.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['drop_off', 'pickup', 'total'],
												properties: {
													affiliate: {
														type: 'object',
														description:
															'Affiliate (such as travel agency) details for the rental.',
														properties: {
															code: {
																type: 'string',
																description: 'Affiliate partner code.',
																maxLength: 20,
															},
															name: {
																type: 'string',
																description: 'Name of affiliate partner.',
																maxLength: 255,
															},
														},
													},
													booking_number: {
														type: 'string',
														description:
															'Booking confirmation number for the car rental.',
														maxLength: 255,
													},
													carrier_name: {
														type: 'string',
														description: 'Name of the car rental company.',
														maxLength: 255,
													},
													customer_service_phone_number: {
														type: 'string',
														description:
															'Customer service phone number for the car rental company.',
													},
													days_rented: {
														type: 'integer',
														description:
															'Number of days the car is being rented.',
													},
													distance: {
														type: 'object',
														description: 'Distance details for the rental.',
														required: ['amount', 'unit'],
														properties: {
															amount: {
																type: 'integer',
																description: 'Distance traveled.',
															},
															unit: {
																type: 'string',
																description:
																	'Unit of measurement for the distance traveled. One of `miles` or `kilometers`.',
																enum: ['kilometers', 'miles'],
															},
														},
													},
													drivers: {
														type: 'array',
														description: 'List of drivers for the rental.',
														items: {
															type: 'object',
															required: ['name'],
															properties: {
																date_of_birth: {
																	type: 'object',
																	description: "Driver's date of birth.",
																	required: ['day', 'month', 'year'],
																	properties: {
																		day: {
																			type: 'integer',
																			description: 'Day of birth (1-31).',
																		},
																		month: {
																			type: 'integer',
																			description: 'Month of birth (1-12).',
																		},
																		year: {
																			type: 'integer',
																			description:
																				'Year of birth (must be greater than 1900).',
																		},
																	},
																},
																driver_identification_number: {
																	type: 'string',
																	description:
																		"Driver's identification number.",
																	maxLength: 20,
																},
																driver_tax_number: {
																	type: 'string',
																	description: "Driver's tax number.",
																	maxLength: 20,
																},
																name: {
																	type: 'string',
																	description: "Driver's full name.",
																	maxLength: 198,
																},
															},
														},
													},
													drop_off: {
														type: 'object',
														description: 'Drop-off location details.',
														required: ['address', 'time'],
														properties: {
															address: {
																type: 'object',
																description: 'Address of the rental location.',
																required: [
																	'city',
																	'country',
																	'line1',
																	'postal_code',
																],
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
															location_name: {
																type: 'string',
																description: 'Location name.',
																maxLength: 38,
															},
															time: {
																type: 'integer',
																format: 'unix-time',
																description: 'Timestamp for the location.',
															},
														},
													},
													insurances: {
														type: 'array',
														description: 'Insurance details for the rental.',
														items: {
															type: 'object',
															required: ['amount', 'insurance_type'],
															properties: {
																amount: {
																	type: 'integer',
																	description:
																		'Amount of the insurance coverage in cents.',
																},
																currency: {
																	type: 'string',
																	format: 'currency',
																	description:
																		'Currency of the insurance amount.',
																},
																insurance_company_name: {
																	type: 'string',
																	description: 'Name of the insurance company.',
																	maxLength: 255,
																},
																insurance_type: {
																	type: 'string',
																	description: 'Type of insurance coverage.',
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
														},
													},
													no_show_indicator: {
														type: 'boolean',
														description:
															'Indicates if the customer was a no-show.',
													},
													pickup: {
														type: 'object',
														description: 'Pickup location details.',
														required: ['address', 'time'],
														properties: {
															address: {
																type: 'object',
																description: 'Address of the rental location.',
																required: [
																	'city',
																	'country',
																	'line1',
																	'postal_code',
																],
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
															location_name: {
																type: 'string',
																description: 'Location name.',
																maxLength: 38,
															},
															time: {
																type: 'integer',
																format: 'unix-time',
																description: 'Timestamp for the location.',
															},
														},
													},
													renter_name: {
														type: 'string',
														description:
															'Name of the person renting the vehicle.',
														maxLength: 198,
													},
													total: {
														type: 'object',
														description: 'Total cost breakdown for the rental.',
														required: ['amount'],
														properties: {
															amount: {
																type: 'integer',
																description: 'Total amount in cents.',
															},
															currency: {
																type: 'string',
																format: 'currency',
																description: 'Currency of the amount.',
															},
															discounts: {
																type: 'object',
																description: 'Discount details for the rental.',
																properties: {
																	corporate_client_code: {
																		type: 'string',
																		description:
																			'Corporate client discount code.',
																		maxLength: 20,
																	},
																	coupon: {
																		type: 'string',
																		description:
																			'Coupon code applied to the rental.',
																		maxLength: 25,
																	},
																	maximum_free_miles_or_kilometers: {
																		type: 'integer',
																		description:
																			'Maximum number of free miles or kilometers included.',
																	},
																},
															},
															extra_charges: {
																type: 'array',
																description:
																	'Additional charges for the rental.',
																items: {
																	type: 'object',
																	required: ['amount', 'type'],
																	properties: {
																		amount: {
																			type: 'integer',
																			description:
																				'Amount of the extra charge in cents.',
																		},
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
																},
															},
															rate_per_unit: {
																type: 'integer',
																description: 'Rate per unit for the rental.',
															},
															rate_unit: {
																type: 'string',
																description:
																	'Unit of measurement for the rate.',
																enum: [
																	'days',
																	'kilometers',
																	'miles',
																	'months',
																	'weeks',
																],
															},
															tax: {
																type: 'object',
																description: 'Tax breakdown for the rental.',
																properties: {
																	tax_exempt_indicator: {
																		type: 'boolean',
																		description:
																			'Indicates if the transaction is tax exempt.',
																	},
																	tax_items: {
																		type: 'array',
																		description: 'Array of tax details.',
																		items: {
																			type: 'object',
																			properties: {
																				amount: {
																					type: 'integer',
																					description: 'Tax amount.',
																				},
																				rate: {
																					type: 'integer',
																					description: 'Tax rate applied.',
																				},
																				type: {
																					type: 'string',
																					description: 'Type of tax applied.',
																					maxLength: 40,
																				},
																			},
																		},
																	},
																},
															},
														},
													},
													vehicle: {
														type: 'object',
														description: 'Vehicle details for the rental.',
														properties: {
															make: {
																type: 'string',
																description: 'Make of the rental vehicle.',
																maxLength: 40,
															},
															model: {
																type: 'string',
																description: 'Model of the rental vehicle.',
																maxLength: 40,
															},
															odometer: {
																type: 'integer',
																description:
																	'Odometer reading at the time of rental.',
															},
															type: {
																type: 'string',
																description: 'Type of the rental vehicle.',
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
																description: 'Class of the rental vehicle.',
																enum: [
																	'business',
																	'economy',
																	'first_class',
																	'premium_economy',
																],
															},
															vehicle_identification_number: {
																type: 'string',
																description:
																	'Vehicle identification number (VIN).',
																maxLength: 20,
															},
														},
													},
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								customer_reference: {
									description:
										'A unique value to identify the customer. This field is available only for card payments. This field is truncated to 25 alphanumeric characters, excluding spaces, before being sent to card networks.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								lodging_data: {
									description: 'Lodging data for this PaymentIntent.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['checkin_at', 'checkout_at', 'total'],
												properties: {
													accommodation: {
														type: 'object',
														description:
															'Accommodation details for the lodging.',
														properties: {
															accommodation_type: {
																type: 'string',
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
															bed_type: {
																type: 'string',
																description: 'Bed type.',
																maxLength: 20,
															},
															daily_rate_amount: {
																type: 'integer',
																description:
																	'Daily accommodation rate in cents.',
															},
															nights: {
																type: 'integer',
																description: 'Number of nights.',
															},
															number_of_rooms: {
																type: 'integer',
																description:
																	'Number of rooms, cabanas, apartments, and so on.',
															},
															rate_type: {
																type: 'string',
																description: 'Rate type.',
																maxLength: 20,
															},
															smoking_indicator: {
																type: 'boolean',
																description: 'Whether smoking is allowed.',
															},
														},
													},
													affiliate: {
														type: 'object',
														description: 'Affiliate details if applicable.',
														properties: {
															code: {
																type: 'string',
																description: 'Affiliate partner code.',
																maxLength: 20,
															},
															name: {
																type: 'string',
																description: 'Affiliate partner name.',
																maxLength: 255,
															},
														},
													},
													booking_number: {
														type: 'string',
														description:
															'Booking confirmation number for the lodging.',
														maxLength: 255,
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
														description:
															'Customer service phone number for the lodging company.',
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
															type: 'object',
															required: ['name'],
															properties: {
																name: {
																	type: 'string',
																	description: "Guest's full name.",
																	maxLength: 198,
																},
															},
														},
													},
													host: {
														type: 'object',
														description: 'Host details for the lodging.',
														properties: {
															address: {
																type: 'object',
																description: 'Address of the host.',
																required: [
																	'city',
																	'country',
																	'line1',
																	'postal_code',
																],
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
															country_of_domicile: {
																type: 'string',
																description: "Host's country of domicile.",
																maxLength: 5000,
															},
															host_reference: {
																type: 'string',
																description: 'Reference number for the host.',
																maxLength: 255,
															},
															host_type: {
																type: 'string',
																description: 'Type of host.',
																enum: [
																	'hostel',
																	'hotel',
																	'owner',
																	'rental_agency',
																],
															},
															name: {
																type: 'string',
																description:
																	'Name of the lodging property or host.',
																maxLength: 255,
															},
															number_of_reservations: {
																type: 'integer',
																description:
																	'Total number of reservations for the host.',
															},
															property_phone_number: {
																type: 'string',
																description: 'Property phone number.',
															},
															registered_at: {
																type: 'integer',
																format: 'unix-time',
																description: "Host's registration date.",
															},
														},
													},
													insurances: {
														type: 'array',
														description: 'List of insurances for the lodging.',
														items: {
															type: 'object',
															required: ['amount', 'insurance_type'],
															properties: {
																amount: {
																	type: 'integer',
																	description:
																		'Price of the insurance coverage in cents.',
																},
																currency: {
																	type: 'string',
																	format: 'currency',
																	description:
																		'Currency of the insurance amount.',
																},
																insurance_company_name: {
																	type: 'string',
																	description: 'Name of the insurance company.',
																	maxLength: 255,
																},
																insurance_type: {
																	type: 'string',
																	description: 'Type of insurance coverage.',
																	enum: [
																		'bankruptcy',
																		'cancelation',
																		'emergency',
																		'medical',
																	],
																},
															},
														},
													},
													no_show_indicator: {
														type: 'boolean',
														description: 'Whether the renter is a no-show.',
													},
													renter_id_number: {
														type: 'string',
														description: 'Renter ID number for the lodging.',
														maxLength: 25,
													},
													renter_name: {
														type: 'string',
														description: 'Renter name for the lodging.',
														maxLength: 198,
													},
													total: {
														type: 'object',
														description: 'Total details for the lodging.',
														required: ['amount'],
														properties: {
															amount: {
																type: 'integer',
																description:
																	'Total price of the lodging reservation in cents.',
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
																type: 'object',
																description:
																	'Discount details for the lodging.',
																properties: {
																	corporate_client_code: {
																		type: 'string',
																		description:
																			'Corporate client discount code.',
																		maxLength: 20,
																	},
																	coupon: {
																		type: 'string',
																		description: 'Coupon code.',
																		maxLength: 25,
																	},
																},
															},
															extra_charges: {
																type: 'array',
																description:
																	'Additional charges for the lodging.',
																items: {
																	type: 'object',
																	properties: {
																		amount: {
																			type: 'integer',
																			description:
																				'Amount of the extra charge in cents.',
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
																},
															},
															prepaid_amount: {
																type: 'integer',
																description: 'Prepaid amount in cents.',
															},
															tax: {
																type: 'object',
																description:
																	'Tax breakdown for the lodging reservation.',
																properties: {
																	tax_exempt_indicator: {
																		type: 'boolean',
																		description:
																			'Indicates whether the transaction is tax exempt.',
																	},
																	tax_items: {
																		type: 'array',
																		description: 'Tax details.',
																		items: {
																			type: 'object',
																			properties: {
																				amount: {
																					type: 'integer',
																					description: 'Tax amount in cents.',
																				},
																				rate: {
																					type: 'integer',
																					description: 'Tax rate.',
																				},
																				type: {
																					type: 'string',
																					description: 'Type of tax applied.',
																					maxLength: 40,
																				},
																			},
																		},
																	},
																},
															},
														},
													},
												},
											},
										},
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
						{ type: 'string', enum: [''] },
					],
				},
				payment_method: {
					type: 'string',
					description:
						'The ID of a PaymentMethod to attach to this PaymentIntent. If the payment method is attached to a Customer, it must match the [customer](https://docs.stripe.com/api#create_payment_intent-customer) that is set on this PaymentIntent.',
					maxLength: 5000,
				},
				payment_method_data: {
					type: 'object',
					description:
						'If provided, this hash will be used to create a PaymentMethod. The new PaymentMethod will appear in the [payment_method](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-payment_method) property on the PaymentIntent.',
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
						'Payment method-specific configuration for this PaymentIntent.',
					properties: {
						acss_debit: {
							description:
								'If this is a `acss_debit` PaymentMethod, this sub-hash contains details about the ACSS Debit payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										mandate_options: {
											type: 'object',
											description: 'Additional fields for Mandate creation',
											properties: {
												custom_mandate_url: {
													description:
														'A URL for custom mandate text to render during confirmation step. The URL will be rendered with additional GET parameters `payment_intent` and `payment_intent_client_secret` when confirming a Payment Intent, or `setup_intent` and `setup_intent_client_secret` when confirming a Setup Intent.',
													anyOf: [
														{ type: 'string' },
														{ type: 'string', enum: [''] },
													],
												},
												interval_description: {
													type: 'string',
													description:
														"Description of the mandate interval. Only required if 'payment_schedule' parameter is 'interval' or 'combined'.",
													maxLength: 500,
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
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session', 'on_session'],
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
								},
								{ type: 'string', enum: [''] },
							],
						},
						affirm: {
							description:
								'If this is an `affirm` PaymentMethod, this sub-hash contains details about the Affirm payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										preferred_locale: {
											type: 'string',
											description:
												'Preferred language of the Affirm authorization page that the customer is redirected to.',
											maxLength: 30,
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						afterpay_clearpay: {
							description:
								'If this is a `afterpay_clearpay` PaymentMethod, this sub-hash contains details about the Afterpay Clearpay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										reference: {
											type: 'string',
											description:
												'An internal identifier or reference that this payment corresponds to. You must limit the identifier to 128 characters, and it can only contain letters, numbers, underscores, backslashes, and dashes. This field differs from the statement descriptor and item name.',
											maxLength: 128,
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						alipay: {
							description:
								'If this is a `alipay` PaymentMethod, this sub-hash contains details about the Alipay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						alma: {
							description:
								'If this is a `alma` PaymentMethod, this sub-hash contains details about the Alma payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						amazon_pay: {
							description:
								'If this is a `amazon_pay` PaymentMethod, this sub-hash contains details about the Amazon Pay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						au_becs_debit: {
							description:
								'If this is a `au_becs_debit` PaymentMethod, this sub-hash contains details about the AU BECS Direct Debit payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session', 'on_session'],
										},
										target_date: {
											type: 'string',
											description:
												"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
											maxLength: 5000,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						bacs_debit: {
							description:
								'If this is a `bacs_debit` PaymentMethod, this sub-hash contains details about the BACS Debit payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										mandate_options: {
											type: 'object',
											description: 'Additional fields for Mandate creation',
											properties: {
												reference_prefix: {
													description:
														"Prefix used to generate the Mandate reference. Must be at most 12 characters long. Must consist of only uppercase letters, numbers, spaces, or the following special characters: '/', '_', '-', '&', '.'. Cannot begin with 'DDIC' or 'STRIPE'.",
													anyOf: [
														{ type: 'string', maxLength: 12 },
														{ type: 'string', enum: [''] },
													],
												},
											},
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session', 'on_session'],
										},
										target_date: {
											type: 'string',
											description:
												"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
											maxLength: 5000,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						bancontact: {
							description:
								'If this is a `bancontact` PaymentMethod, this sub-hash contains details about the Bancontact payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										preferred_language: {
											type: 'string',
											description:
												'Preferred language of the Bancontact authorization page that the customer is redirected to.',
											enum: ['de', 'en', 'fr', 'nl'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						billie: {
							description:
								'If this is a `billie` PaymentMethod, this sub-hash contains details about the Billie payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										company_details: {
											description:
												"Registration details about the buyer's organization.",
											anyOf: [
												{
													type: 'object',
													properties: {
														registered_address: {
															description:
																'The address the company or entity is registered with.',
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
																			description: 'Two-letter country code.',
																			maxLength: 5000,
																		},
																		line1: {
																			type: 'string',
																			description:
																				'Address line 1 (e.g., street, PO Box, or company name).',
																			maxLength: 5000,
																		},
																		line2: {
																			type: 'string',
																			description:
																				'Address line 2 (e.g., apartment, suite, unit, or building).',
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
																				'State, county, province, or region.',
																			maxLength: 5000,
																		},
																	},
																},
																{ type: 'string', enum: [''] },
															],
														},
														registered_name: {
															type: 'string',
															description: 'Company or entity name.',
															maxLength: 5000,
														},
														registration_number: {
															type: 'string',
															description:
																'The official registration number for the given registration type.',
															maxLength: 5000,
														},
														registration_type: {
															type: 'string',
															description:
																'Type of registration the company or entity holds in their registered country.',
															enum: [
																'',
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
															description: 'VAT id number',
															maxLength: 5000,
														},
													},
												},
												{ type: 'string', enum: [''] },
											],
										},
										reference: {
											type: 'string',
											description:
												'An identifier or reference that this payment corresponds to.',
											maxLength: 5000,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						bizum: {
							description:
								'If this is a `bizum` PaymentMethod, this sub-hash contains details about the Bizum payment method options.',
							anyOf: [
								{ type: 'object', properties: {} },
								{ type: 'string', enum: [''] },
							],
						},
						blik: {
							description:
								'If this is a `blik` PaymentMethod, this sub-hash contains details about the BLIK payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										code: {
											type: 'string',
											description:
												'The 6-digit BLIK code that a customer has generated using their banking application. Can only be set on confirmation.',
											maxLength: 5000,
										},
										mandate_options: {
											type: 'object',
											description: 'Details of the BLIK mandate',
											properties: {
												expires_at: {
													type: 'integer',
													format: 'unix-time',
													description: 'Expiry date of the mandate.',
												},
											},
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						boleto: {
							description:
								'If this is a `boleto` PaymentMethod, this sub-hash contains details about the Boleto payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										expires_after_days: {
											type: 'integer',
											description:
												'The number of calendar days before a Boleto voucher expires. For example, if you create a Boleto voucher on Monday and you set expires_after_days to 2, the Boleto invoice will expire on Wednesday at 23:59 America/Sao_Paulo time.',
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session', 'on_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						card: {
							description:
								'Configuration for any card payments attempted on this PaymentIntent.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										cvc_token: {
											type: 'string',
											description:
												'A single-use `cvc_update` Token that represents a card CVC value. When provided, the CVC value will be verified during the card payment attempt. This parameter can only be provided during confirmation.',
											maxLength: 5000,
										},
										installments: {
											type: 'object',
											description:
												'Installment configuration for payments attempted on this PaymentIntent. For more information, see the [installments integration guide](https://docs.stripe.com/payments/installments).',
											properties: {
												enabled: {
													type: 'boolean',
													description:
														'Setting to true enables installments for this PaymentIntent. This will cause the response to contain a list of available installment plans. Setting to false will prevent any selected plan from applying to a charge.',
												},
												plan: {
													description:
														'The selected installment plan to use for this payment attempt. This parameter can only be provided during confirmation.',
													anyOf: [
														{
															type: 'object',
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
														{ type: 'string', enum: [''] },
													],
												},
											},
										},
										mandate_options: {
											type: 'object',
											description:
												'Configuration options for setting up an eMandate for cards issued in India.',
											required: [
												'amount',
												'amount_type',
												'interval',
												'reference',
												'start_date',
											],
											properties: {
												amount: {
													type: 'integer',
													description:
														'Amount to be charged for future payments, specified in the presentment currency.',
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
													maxLength: 200,
												},
												end_date: {
													type: 'integer',
													format: 'unix-time',
													description:
														'End date of the mandate or subscription. If not provided, the mandate will be active until canceled. If provided, end date should be after start date.',
												},
												interval: {
													type: 'string',
													description:
														'Specifies payment frequency. One of `day`, `week`, `month`, `year`, or `sporadic`.',
													enum: ['day', 'month', 'sporadic', 'week', 'year'],
												},
												interval_count: {
													type: 'integer',
													description:
														'The number of intervals between payments. For example, `interval=month` and `interval_count=3` indicates one payment every three months. Maximum of one year interval allowed (1 year, 12 months, or 52 weeks). This parameter is optional when `interval=sporadic`.',
												},
												reference: {
													type: 'string',
													description:
														'Unique identifier for the mandate or subscription.',
													maxLength: 80,
												},
												start_date: {
													type: 'integer',
													format: 'unix-time',
													description:
														'Start date of the mandate or subscription. Start date should not be lesser than yesterday.',
												},
												supported_types: {
													type: 'array',
													description:
														'Specifies the type of mandates supported. Possible values are `india`.',
													items: { type: 'string', enum: ['india'] },
												},
											},
										},
										moto: {
											type: 'boolean',
											description:
												'When specified, this parameter indicates that a transaction will be marked as MOTO (Mail Order Telephone Order) and thus out of scope for SCA. This parameter can only be provided during confirmation.',
										},
										network: {
											type: 'string',
											description:
												'Selected network to process this PaymentIntent on. Depends on the available networks of the card attached to the PaymentIntent. Can be only set confirm-time.',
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
											maxLength: 5000,
										},
										request_extended_authorization: {
											type: 'string',
											description:
												'Request ability to [capture beyond the standard authorization validity window](https://docs.stripe.com/payments/extended-authorization) for this PaymentIntent.',
											enum: ['if_available', 'never'],
										},
										request_incremental_authorization: {
											type: 'string',
											description:
												'Request ability to [increment the authorization](https://docs.stripe.com/payments/incremental-authorization) for this PaymentIntent.',
											enum: ['if_available', 'never'],
										},
										request_multicapture: {
											type: 'string',
											description:
												'Request ability to make [multiple captures](https://docs.stripe.com/payments/multicapture) for this PaymentIntent.',
											enum: ['if_available', 'never'],
										},
										request_overcapture: {
											type: 'string',
											description:
												'Request ability to [overcapture](https://docs.stripe.com/payments/overcapture) for this PaymentIntent.',
											enum: ['if_available', 'never'],
										},
										request_three_d_secure: {
											type: 'string',
											description:
												'We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. If not provided, this value defaults to `automatic`. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.',
											enum: ['any', 'automatic', 'challenge'],
										},
										require_cvc_recollection: {
											type: 'boolean',
											description:
												'When enabled, using a card that is attached to a customer will require the CVC to be provided again (i.e. using the cvc_token parameter).',
										},
										setup_credential_usage: {
											type: 'string',
											description:
												'Set to indicate the future transaction type usage for the card being set up.',
											enum: ['installment', 'recurring', 'unscheduled'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session', 'on_session'],
										},
										statement_descriptor_suffix_kana: {
											description:
												'Provides information about a card payment that customers see on their statements. Concatenated with the Kana prefix (shortened Kana descriptor) or Kana statement descriptor that’s set on the account to form the complete statement descriptor. Maximum 22 characters. On card statements, the *concatenation* of both prefix and suffix (including separators) will appear truncated to 22 characters.',
											anyOf: [
												{ type: 'string', maxLength: 22 },
												{ type: 'string', enum: [''] },
											],
										},
										statement_descriptor_suffix_kanji: {
											description:
												'Provides information about a card payment that customers see on their statements. Concatenated with the Kanji prefix (shortened Kanji descriptor) or Kanji statement descriptor that’s set on the account to form the complete statement descriptor. Maximum 17 characters. On card statements, the *concatenation* of both prefix and suffix (including separators) will appear truncated to 17 characters.',
											anyOf: [
												{ type: 'string', maxLength: 17 },
												{ type: 'string', enum: [''] },
											],
										},
										stored_credential_usage: {
											type: 'string',
											description:
												'Use this parameter in scenarios where you collect card details and [charge them later](https://stripe.com/docs/payments/cards/charging-saved-cards). When making an off session payment with a previously saved card (that was saved with a SetupIntent or with a PaymentIntent with `setup_future_usage`), set this parameter to indicate the type of transaction. You can set this parameter at any time before or during PaymentIntent confirmation, and confirm this PaymentIntent with `off_session=true`. Note that this parameter is currently unsupported with the `setup_future_usage` parameter.',
											enum: ['installment', 'recurring', 'unscheduled'],
										},
										three_d_secure: {
											type: 'object',
											description:
												'If 3D Secure authentication was performed with a third-party provider, the authentication details to use for this payment.',
											required: ['cryptogram', 'transaction_id', 'version'],
											properties: {
												ares_trans_status: {
													type: 'string',
													description:
														'The `transStatus` returned from the card Issuer’s ACS in the ARes.',
													enum: ['A', 'C', 'I', 'N', 'R', 'U', 'Y'],
												},
												cryptogram: {
													type: 'string',
													description:
														'The cryptogram, also known as the "authentication value" (AAV, CAVV or AEVV). This value is 20 bytes, base64-encoded into a 28-character string. (Most 3D Secure providers will return the base64-encoded version, which is what you should specify here.)',
													maxLength: 5000,
												},
												electronic_commerce_indicator: {
													type: 'string',
													description:
														'The Electronic Commerce Indicator (ECI) is returned by your 3D Secure provider and indicates what degree of authentication was performed.',
													enum: ['01', '02', '05', '06', '07'],
												},
												exemption_indicator: {
													type: 'string',
													description:
														'The exemption requested via 3DS and accepted by the issuer at authentication time.',
													enum: ['low_risk', 'none'],
												},
												network_options: {
													type: 'object',
													description:
														'Network specific 3DS fields. Network specific arguments require an explicit card brand choice. The parameter `payment_method_options.card.network`` must be populated accordingly',
													properties: {
														cartes_bancaires: {
															type: 'object',
															description:
																'Cartes Bancaires-specific 3DS fields.',
															required: ['cb_avalgo'],
															properties: {
																cb_avalgo: {
																	type: 'string',
																	description:
																		"The cryptogram calculation algorithm used by the card Issuer's ACS to calculate the Authentication cryptogram. Also known as `cavvAlgorithm`. messageExtension: CB-AVALGO",
																	enum: ['0', '1', '2', '3', '4', 'A'],
																},
																cb_exemption: {
																	type: 'string',
																	description:
																		'The exemption indicator returned from Cartes Bancaires in the ARes. message extension: CB-EXEMPTION; string (4 characters) This is a 3 byte bitmap (low significant byte first and most significant bit first) that has been Base64 encoded',
																	maxLength: 4,
																},
																cb_score: {
																	type: 'integer',
																	description:
																		'The risk score returned from Cartes Bancaires in the ARes. message extension: CB-SCORE; numeric value 0-99',
																},
															},
														},
													},
												},
												requestor_challenge_indicator: {
													type: 'string',
													description:
														"The challenge indicator (`threeDSRequestorChallengeInd`) which was requested in the AReq sent to the card Issuer's ACS. A string containing 2 digits from 01-99.",
													maxLength: 2,
												},
												transaction_id: {
													type: 'string',
													description:
														'For 3D Secure 1, the XID. For 3D Secure 2, the Directory Server Transaction ID (dsTransID).',
													maxLength: 5000,
												},
												version: {
													type: 'string',
													description:
														'The version of 3D Secure that was performed.',
													enum: ['1.0.2', '2.1.0', '2.2.0', '2.3.0', '2.3.1'],
												},
											},
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						card_present: {
							description:
								'If this is a `card_present` PaymentMethod, this sub-hash contains details about the Card Present payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['manual', 'manual_preferred'],
										},
										request_extended_authorization: {
											type: 'boolean',
											description:
												'Request ability to capture this payment beyond the standard [authorization validity window](https://docs.stripe.com/terminal/features/extended-authorizations#authorization-validity)',
										},
										request_incremental_authorization_support: {
											type: 'boolean',
											description:
												'Request ability to [increment](https://docs.stripe.com/terminal/features/incremental-authorizations) this PaymentIntent if the combination of MCC and card brand is eligible. Check [incremental_authorization_supported](https://docs.stripe.com/api/charges/object#charge_object-payment_method_details-card_present-incremental_authorization_supported) in the [Confirm](https://docs.stripe.com/api/payment_intents/confirm) response to verify support.',
										},
										routing: {
											type: 'object',
											description:
												'Network routing priority on co-branded EMV cards supporting domestic debit and international card schemes.',
											properties: {
												requested_priority: {
													type: 'string',
													description: 'Routing requested priority',
													enum: ['domestic', 'international'],
												},
											},
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						cashapp: {
							description:
								'If this is a `cashapp` PaymentMethod, this sub-hash contains details about the Cash App Pay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session', 'on_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						crypto: {
							description:
								'If this is a `crypto` PaymentMethod, this sub-hash contains details about the Crypto payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						customer_balance: {
							description:
								'If this is a `customer balance` PaymentMethod, this sub-hash contains details about the customer balance payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										bank_transfer: {
											type: 'object',
											description:
												'Configuration for the bank transfer funding type, if the `funding_type` is set to `bank_transfer`.',
											required: ['type'],
											properties: {
												eu_bank_transfer: {
													type: 'object',
													description:
														'Configuration for the eu_bank_transfer funding type.',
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
														enum: [
															'aba',
															'iban',
															'sepa',
															'sort_code',
															'spei',
															'swift',
															'zengin',
														],
													},
												},
												type: {
													type: 'string',
													description:
														'The list of bank transfer types that this PaymentIntent is allowed to use for funding Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.',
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
										funding_type: {
											type: 'string',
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
								},
								{ type: 'string', enum: [''] },
							],
						},
						eps: {
							description:
								'If this is a `eps` PaymentMethod, this sub-hash contains details about the EPS payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						fpx: {
							description:
								'If this is a `fpx` PaymentMethod, this sub-hash contains details about the FPX payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						giropay: {
							description:
								'If this is a `giropay` PaymentMethod, this sub-hash contains details about the Giropay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						grabpay: {
							description:
								'If this is a `grabpay` PaymentMethod, this sub-hash contains details about the Grabpay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						ideal: {
							description:
								'If this is a `ideal` PaymentMethod, this sub-hash contains details about the Ideal payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						interac_present: {
							description:
								'If this is a `interac_present` PaymentMethod, this sub-hash contains details about the Card Present payment method options.',
							anyOf: [
								{ type: 'object', properties: {} },
								{ type: 'string', enum: [''] },
							],
						},
						kakao_pay: {
							description:
								'If this is a `kakao_pay` PaymentMethod, this sub-hash contains details about the Kakao Pay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						klarna: {
							description:
								'If this is a `klarna` PaymentMethod, this sub-hash contains details about the Klarna payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										on_demand: {
											type: 'object',
											description:
												'On-demand details if setting up or charging an on-demand payment.',
											properties: {
												average_amount: {
													type: 'integer',
													description:
														'Your average amount value. You can use a value across your customer base, or segment based on customer type, country, etc.',
												},
												maximum_amount: {
													type: 'integer',
													description:
														'The maximum value you may charge a customer per purchase. You can use a value across your customer base, or segment based on customer type, country, etc.',
												},
												minimum_amount: {
													type: 'integer',
													description:
														'The lowest or minimum value you may charge a customer per purchase. You can use a value across your customer base, or segment based on customer type, country, etc.',
												},
												purchase_interval: {
													type: 'string',
													description:
														'Interval at which the customer is making purchases',
													enum: ['day', 'month', 'week', 'year'],
												},
												purchase_interval_count: {
													type: 'integer',
													description:
														'The number of `purchase_interval` between charges',
												},
											},
										},
										preferred_locale: {
											type: 'string',
											description:
												'Preferred language of the Klarna authorization page that the customer is redirected to',
											enum: [
												'cs-CZ',
												'da-DK',
												'de-AT',
												'de-CH',
												'de-DE',
												'el-GR',
												'en-AT',
												'en-AU',
												'en-BE',
												'en-CA',
												'en-CH',
												'en-CZ',
												'en-DE',
												'en-DK',
												'en-ES',
												'en-FI',
												'en-FR',
												'en-GB',
												'en-GR',
												'en-IE',
												'en-IT',
												'en-NL',
												'en-NO',
												'en-NZ',
												'en-PL',
												'en-PT',
												'en-RO',
												'en-SE',
												'en-US',
												'es-ES',
												'es-US',
												'fi-FI',
												'fr-BE',
												'fr-CA',
												'fr-CH',
												'fr-FR',
												'it-CH',
												'it-IT',
												'nb-NO',
												'nl-BE',
												'nl-NL',
												'pl-PL',
												'pt-PT',
												'ro-RO',
												'sv-FI',
												'sv-SE',
											],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none', 'off_session', 'on_session'],
										},
										subscriptions: {
											description:
												'Subscription details if setting up or charging a subscription.',
											anyOf: [
												{
													type: 'array',
													items: {
														type: 'object',
														required: ['interval', 'reference'],
														properties: {
															interval: {
																type: 'string',
																description:
																	'Unit of time between subscription charges.',
																enum: ['day', 'month', 'week', 'year'],
															},
															interval_count: {
																type: 'integer',
																description:
																	'The number of intervals (specified in the `interval` attribute) between subscription charges. For example, `interval=month` and `interval_count=3` charges every 3 months.',
															},
															name: {
																type: 'string',
																description: 'Name for subscription.',
																maxLength: 255,
															},
															next_billing: {
																type: 'object',
																description:
																	'Describes the upcoming charge for this subscription.',
																required: ['amount', 'date'],
																properties: {
																	amount: {
																		type: 'integer',
																		description:
																			'The amount of the next charge for the subscription.',
																	},
																	date: {
																		type: 'string',
																		description:
																			'The date of the next charge for the subscription in YYYY-MM-DD format.',
																		maxLength: 5000,
																	},
																},
															},
															reference: {
																type: 'string',
																description:
																	'A non-customer-facing reference to correlate subscription charges in the Klarna app. Use a value that persists across subscription charges.',
																maxLength: 255,
															},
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
						konbini: {
							description:
								'If this is a `konbini` PaymentMethod, this sub-hash contains details about the Konbini payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										confirmation_number: {
											description:
												"An optional 10 to 11 digit numeric-only string determining the confirmation code at applicable convenience stores. Must not consist of only zeroes and could be rejected in case of insufficient uniqueness. We recommend to use the customer's phone number.",
											anyOf: [
												{ type: 'string', maxLength: 11 },
												{ type: 'string', enum: [''] },
											],
										},
										expires_after_days: {
											description:
												'The number of calendar days (between 1 and 60) after which Konbini payment instructions will expire. For example, if a PaymentIntent is confirmed with Konbini and `expires_after_days` set to 2 on Monday JST, the instructions will expire on Wednesday 23:59:59 JST. Defaults to 3 days.',
											anyOf: [
												{ type: 'integer' },
												{ type: 'string', enum: [''] },
											],
										},
										expires_at: {
											description:
												'The timestamp at which the Konbini payment instructions will expire. Only one of `expires_after_days` or `expires_at` may be set.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
										product_description: {
											description:
												'A product descriptor of up to 22 characters, which will appear to customers at the convenience store.',
											anyOf: [
												{ type: 'string', maxLength: 22 },
												{ type: 'string', enum: [''] },
											],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						kr_card: {
							description:
								'If this is a `kr_card` PaymentMethod, this sub-hash contains details about the KR Card payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						link: {
							description:
								'If this is a `link` PaymentMethod, this sub-hash contains details about the Link payment method options (Link is also known as Onelink in the UK).',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										persistent_token: {
											type: 'string',
											description:
												'[Deprecated] This is a legacy parameter that no longer has any function.',
											maxLength: 5000,
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						mb_way: {
							description:
								'If this is a `mb_way` PaymentMethod, this sub-hash contains details about the MB WAY payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						mobilepay: {
							description:
								'If this is a `MobilePay` PaymentMethod, this sub-hash contains details about the MobilePay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						multibanco: {
							description:
								'If this is a `multibanco` PaymentMethod, this sub-hash contains details about the Multibanco payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						naver_pay: {
							description:
								'If this is a `naver_pay` PaymentMethod, this sub-hash contains details about the Naver Pay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						nz_bank_account: {
							description:
								'If this is a `nz_bank_account` PaymentMethod, this sub-hash contains details about the NZ BECS Direct Debit payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session', 'on_session'],
										},
										target_date: {
											type: 'string',
											description:
												"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
											maxLength: 5000,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						oxxo: {
							description:
								'If this is a `oxxo` PaymentMethod, this sub-hash contains details about the OXXO payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										expires_after_days: {
											type: 'integer',
											description:
												'The number of calendar days before an OXXO voucher expires. For example, if you create an OXXO voucher on Monday and you set expires_after_days to 2, the OXXO invoice will expire on Wednesday at 23:59 America/Mexico_City time.',
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						p24: {
							description:
								'If this is a `p24` PaymentMethod, this sub-hash contains details about the Przelewy24 payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
										tos_shown_and_accepted: {
											type: 'boolean',
											description:
												'Confirm that the payer has accepted the P24 terms and conditions.',
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						pay_by_bank: {
							description:
								'If this is a `pay_by_bank` PaymentMethod, this sub-hash contains details about the PayByBank payment method options.',
							anyOf: [
								{ type: 'object', properties: {} },
								{ type: 'string', enum: [''] },
							],
						},
						payco: {
							description:
								'If this is a `payco` PaymentMethod, this sub-hash contains details about the PAYCO payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						paynow: {
							description:
								'If this is a `paynow` PaymentMethod, this sub-hash contains details about the PayNow payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						paypal: {
							description:
								'If this is a `paypal` PaymentMethod, this sub-hash contains details about the PayPal payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds will be captured from the customer's account.",
											enum: ['', 'manual'],
										},
										preferred_locale: {
											type: 'string',
											description:
												'[Preferred locale](https://docs.stripe.com/payments/paypal/supported-locales) of the PayPal checkout page that the customer is redirected to.',
											enum: [
												'cs-CZ',
												'da-DK',
												'de-AT',
												'de-DE',
												'de-LU',
												'el-GR',
												'en-GB',
												'en-US',
												'es-ES',
												'fi-FI',
												'fr-BE',
												'fr-FR',
												'fr-LU',
												'hu-HU',
												'it-IT',
												'nl-BE',
												'nl-NL',
												'pl-PL',
												'pt-PT',
												'sk-SK',
												'sv-SE',
											],
										},
										reference: {
											type: 'string',
											description:
												"A reference of the PayPal transaction visible to customer which is mapped to PayPal's invoice ID. This must be a globally unique ID if you have configured in your PayPal settings to block multiple payments per invoice ID.",
											maxLength: 127,
										},
										risk_correlation_id: {
											type: 'string',
											description:
												'The risk correlation ID for an on-session payment using a saved PayPal payment method.',
											maxLength: 32,
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						paypay: {
							description:
								'If this is a `paypay` PaymentMethod, this sub-hash contains details about the PayPay payment method options.',
							anyOf: [
								{ type: 'object', properties: {} },
								{ type: 'string', enum: [''] },
							],
						},
						payto: {
							description:
								'If this is a `payto` PaymentMethod, this sub-hash contains details about the PayTo payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										mandate_options: {
											type: 'object',
											description:
												'Additional fields for Mandate creation. Only `purpose` field is configurable for PayTo PaymentIntent with `setup_future_usage=none`. Other fields are only applicable to PayTo PaymentIntent with `setup_future_usage=off_session`',
											properties: {
												amount: {
													description:
														'Amount that will be collected. It is required when `amount_type` is `fixed`.',
													anyOf: [
														{ type: 'integer' },
														{ type: 'string', enum: [''] },
													],
												},
												amount_type: {
													type: 'string',
													description:
														'The type of amount that will be collected. The amount charged must be exact or up to the value of `amount` param for `fixed` or `maximum` type respectively. Defaults to `maximum`.',
													enum: ['', 'fixed', 'maximum'],
												},
												end_date: {
													description:
														'Date, in YYYY-MM-DD format, after which payments will not be collected. Defaults to no end date.',
													anyOf: [
														{ type: 'string', maxLength: 5000 },
														{ type: 'string', enum: [''] },
													],
												},
												payment_schedule: {
													type: 'string',
													description:
														'The periodicity at which payments will be collected. Defaults to `adhoc`.',
													enum: [
														'',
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
													description:
														'The number of payments that will be made during a payment period. Defaults to 1 except for when `payment_schedule` is `adhoc`. In that case, it defaults to no limit.',
													anyOf: [
														{ type: 'integer' },
														{ type: 'string', enum: [''] },
													],
												},
												purpose: {
													type: 'string',
													description:
														'The purpose for which payments are made. Has a default value based on your merchant category code.',
													enum: [
														'',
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
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						pix: {
							description:
								'If this is a `pix` PaymentMethod, this sub-hash contains details about the Pix payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										amount_includes_iof: {
											type: 'string',
											description:
												'Determines if the amount includes the IOF tax. Defaults to `never`.',
											enum: ['always', 'never'],
										},
										expires_after_seconds: {
											type: 'integer',
											description:
												'The number of seconds after PaymentIntent confirmation when the Pix expires (between 60 and 1209600, inclusive). If neither expiration option is supplied, defaults to 14400 seconds (4 hours). Mutually exclusive with `expires_at`.',
										},
										expires_at: {
											type: 'integer',
											format: 'unix-time',
											description:
												'The absolute Unix timestamp at which the Pix expires, between 60 and 1209600 seconds from the current time. If neither expiration option is supplied, the Pix expires 14400 seconds (4 hours) after PaymentIntent confirmation. Mutually exclusive with `expires_after_seconds`.',
										},
										mandate_options: {
											type: 'object',
											description:
												'Additional fields for mandate creation. Only applicable when `setup_future_usage=off_session`.',
											properties: {
												amount: {
													type: 'integer',
													description:
														'Amount to be charged for future payments. Required when `amount_type=fixed`. If not provided for `amount_type=maximum`, defaults to 40000.',
												},
												amount_includes_iof: {
													type: 'string',
													description:
														'Determines if the amount includes the IOF tax. Defaults to `never`.',
													enum: ['always', 'never'],
												},
												amount_type: {
													type: 'string',
													description: 'Type of amount. Defaults to `maximum`.',
													enum: ['fixed', 'maximum'],
												},
												currency: {
													type: 'string',
													format: 'currency',
													description:
														'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Only `brl` is supported currently.',
												},
												end_date: {
													type: 'string',
													description:
														'Date when the mandate expires and no further payments will be charged, in `YYYY-MM-DD`. If not provided, the mandate will be active until canceled. If provided, end date should be after start date.',
													maxLength: 5000,
												},
												payment_schedule: {
													type: 'string',
													description:
														'Schedule at which the future payments will be charged. Defaults to `monthly`.',
													enum: [
														'halfyearly',
														'monthly',
														'quarterly',
														'weekly',
														'yearly',
													],
												},
												reference: {
													type: 'string',
													description:
														'Subscription name displayed to buyers in their bank app. Defaults to the displayable business name.',
													maxLength: 35,
												},
												start_date: {
													type: 'string',
													description:
														'Start date of the mandate, in `YYYY-MM-DD`. Start date should be at least 3 days in the future. Defaults to 3 days after the current date.',
													maxLength: 5000,
												},
											},
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						promptpay: {
							description:
								'If this is a `promptpay` PaymentMethod, this sub-hash contains details about the PromptPay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						revolut_pay: {
							description:
								'If this is a `revolut_pay` PaymentMethod, this sub-hash contains details about the Revolut Pay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						samsung_pay: {
							description:
								'If this is a `samsung_pay` PaymentMethod, this sub-hash contains details about the Samsung Pay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						satispay: {
							description:
								'If this is a `satispay` PaymentMethod, this sub-hash contains details about the Satispay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session', 'on_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						scalapay: {
							description:
								'If this is a `scalapay` PaymentMethod, this sub-hash contains details about the ScalaPay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						sepa_debit: {
							description:
								'If this is a `sepa_debit` PaymentIntent, this sub-hash contains details about the SEPA Debit payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										mandate_options: {
											type: 'object',
											description: 'Additional fields for Mandate creation',
											properties: {
												reference_prefix: {
													description:
														"Prefix used to generate the Mandate reference. Must be at most 12 characters long. Must consist of only uppercase letters, numbers, spaces, or the following special characters: '/', '_', '-', '&', '.'. Cannot begin with 'STRIPE'.",
													anyOf: [
														{ type: 'string', maxLength: 12 },
														{ type: 'string', enum: [''] },
													],
												},
											},
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session', 'on_session'],
										},
										target_date: {
											type: 'string',
											description:
												"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
											maxLength: 5000,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						sequra: {
							description:
								'If this is a `sequra` PaymentMethod, this sub-hash contains details about the SeQura payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						sofort: {
							description:
								'If this is a `sofort` PaymentMethod, this sub-hash contains details about the SOFORT payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										preferred_language: {
											type: 'string',
											description: 'Language shown to the payer on redirect.',
											enum: ['', 'de', 'en', 'es', 'fr', 'it', 'nl', 'pl'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						sunbit: {
							description:
								'If this is a `sunbit` PaymentMethod, this sub-hash contains details about the Sunbit payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										capture_method: {
											type: 'string',
											description:
												"Controls when the funds are captured from the customer's account. If provided, this parameter overrides the behavior of the top-level [capture_method](https://docs.stripe.com/api/payment_intents/update#update_payment_intent-capture_method) for this payment method type when finalizing the payment with this payment method type. If `capture_method` is already set on the PaymentIntent, providing an empty value for this parameter unsets the stored value for this payment method type.",
											enum: ['', 'manual'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						swish: {
							description:
								'If this is a `Swish` PaymentMethod, this sub-hash contains details about the Swish payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										reference: {
											description:
												'A reference for this payment to be displayed in the Swish app.',
											anyOf: [
												{ type: 'string', maxLength: 5000 },
												{ type: 'string', enum: [''] },
											],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						twint: {
							description:
								'If this is a `twint` PaymentMethod, this sub-hash contains details about the TWINT payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none', 'off_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						upi: {
							description:
								'If this is a `upi` PaymentIntent, this sub-hash contains details about the UPI payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										mandate_options: {
											type: 'object',
											description:
												'Configuration options for setting up an eMandate',
											properties: {
												amount: {
													type: 'integer',
													description:
														'Amount to be charged for future payments.',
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
													description:
														'End date of the mandate or subscription.',
												},
											},
										},
										setup_future_usage: {
											type: 'string',
											enum: ['', 'none', 'off_session', 'on_session'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						us_bank_account: {
							description:
								'If this is a `us_bank_account` PaymentMethod, this sub-hash contains details about the US bank account payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										financial_connections: {
											type: 'object',
											description:
												'Additional fields for Financial Connections Session creation',
											properties: {
												filters: {
													type: 'object',
													description:
														'Provide filters for the linked accounts that the customer can select for the payment method.',
													properties: {
														account_subcategories: {
															type: 'array',
															description:
																'The account subcategories to use to filter for selectable accounts. Valid subcategories are `checking` and `savings`.',
															items: {
																type: 'string',
																enum: ['checking', 'savings'],
																maxLength: 5000,
															},
														},
													},
												},
												permissions: {
													type: 'array',
													description:
														'The list of permissions to request. If this parameter is passed, the `payment_method` permission must be included. Valid permissions include: `balances`, `ownership`, `payment_method`, and `transactions`.',
													items: {
														type: 'string',
														enum: [
															'balances',
															'ownership',
															'payment_method',
															'transactions',
														],
														maxLength: 5000,
													},
												},
												prefetch: {
													type: 'array',
													description:
														'List of data features that you would like to retrieve upon account creation.',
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
										},
										mandate_options: {
											type: 'object',
											description: 'Additional fields for Mandate creation',
											properties: {
												collection_method: {
													type: 'string',
													description:
														'The method used to collect offline mandate customer acceptance.',
													enum: ['', 'paper'],
												},
											},
										},
										networks: {
											type: 'object',
											description:
												'Additional fields for network related functions',
											properties: {
												requested: {
													type: 'array',
													description:
														'Triggers validations to run across the selected networks',
													items: {
														type: 'string',
														enum: ['ach', 'us_domestic_wire'],
													},
												},
											},
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['', 'none', 'off_session', 'on_session'],
										},
										target_date: {
											type: 'string',
											description:
												"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
											maxLength: 5000,
										},
										transaction_purpose: {
											type: 'string',
											description: 'The purpose of the transaction.',
											enum: ['', 'goods', 'other', 'services', 'unspecified'],
										},
										verification_method: {
											type: 'string',
											description:
												'Bank account verification method. The default value is `automatic`.',
											enum: ['automatic', 'instant', 'microdeposits'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						wechat_pay: {
							description:
								'If this is a `wechat_pay` PaymentMethod, this sub-hash contains details about the WeChat Pay payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										app_id: {
											type: 'string',
											description:
												'The app ID registered with WeChat Pay. Only required when client is ios, android, or mini_program.',
											maxLength: 5000,
										},
										client: {
											type: 'string',
											description:
												'The client type that the end customer will pay from',
											enum: ['android', 'ios', 'web'],
										},
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						zip: {
							description:
								'If this is a `zip` PaymentMethod, this sub-hash contains details about the Zip payment method options.',
							anyOf: [
								{
									type: 'object',
									properties: {
										setup_future_usage: {
											type: 'string',
											description:
												"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
											enum: ['none'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				radar_options: {
					type: 'object',
					description:
						'Options to configure Radar. Learn more about [Radar Sessions](https://docs.stripe.com/radar/radar-session).',
					properties: {
						referrer: {
							description:
								"The referrer URL of the current checkout session. You can use this to supply session-level referrer data when a Radar Session isn't available or doesn't contain a referrer.",
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						session: {
							type: 'string',
							description:
								'A [Radar Session](https://docs.stripe.com/radar/radar-session) is a snapshot of the browser metadata and device details that help Radar make more accurate predictions on your payments.',
							maxLength: 5000,
						},
					},
				},
				receipt_email: {
					description:
						'Email address that the receipt for the resulting payment will be sent to. If `receipt_email` is specified for a payment in live mode, a receipt will be sent regardless of your [email settings](https://dashboard.stripe.com/account/emails).',
					anyOf: [
						{ type: 'string', maxLength: 5000 },
						{ type: 'string', enum: [''] },
					],
				},
				return_url: {
					type: 'string',
					description:
						"The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site. If you'd prefer to redirect to a mobile application, you can alternatively supply an application URI scheme. This parameter is only used for cards and other redirect-based payment methods.",
				},
				setup_future_usage: {
					type: 'string',
					description:
						"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
					enum: ['', 'off_session', 'on_session'],
				},
				shipping: {
					description: 'Shipping information for this PaymentIntent.',
					anyOf: [
						{
							type: 'object',
							required: ['address', 'name'],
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
								carrier: {
									type: 'string',
									description:
										'The delivery service that shipped a physical product, such as Fedex, UPS, USPS, etc.',
									maxLength: 5000,
								},
								name: {
									type: 'string',
									description: 'Recipient name.',
									maxLength: 5000,
								},
								phone: {
									type: 'string',
									description: 'Recipient phone (including extension).',
									maxLength: 5000,
								},
								tracking_number: {
									type: 'string',
									description:
										'The tracking number for a physical product, obtained from the delivery service. If multiple tracking numbers were generated for this purchase, please separate them with commas.',
									maxLength: 5000,
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				use_stripe_sdk: {
					type: 'boolean',
					description:
						'Set to `true` when confirming server-side and using Stripe.js, iOS, or Android client-side SDKs to handle the next actions.',
				},
			},
			required: ['intent'],
		},
		output: { $ref: 'payment_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
};
