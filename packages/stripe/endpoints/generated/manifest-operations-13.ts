// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData13: Record<string, () => unknown> = {
	'reviews.list': () => ({
		id: 'reviews.list',
		method: 'GET',
		path: '/v1/reviews',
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
						'Only return reviews that were created during the given date interval.',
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
				data: { type: 'array', items: { $ref: 'review' } },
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
	'setupAttempts.list': () => ({
		id: 'setupAttempts.list',
		method: 'GET',
		path: '/v1/setup_attempts',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['setup_intent', 'query', 'setup_intent'],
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
						'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp or a dictionary with a number of different query options.',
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
				setup_intent: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return SetupAttempts created by the SetupIntent specified by this ID.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['setup_intent'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'setup_attempt' } },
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
					pattern: '^/v1/setup_attempts',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'setupIntents.cancel': () => ({
		id: 'setupIntents.cancel',
		method: 'POST',
		path: '/v1/setup_intents/{intent}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['intent', 'path', 'intent'],
			['cancellation_reason', 'body', 'cancellation_reason'],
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
				cancellation_reason: {
					type: 'string',
					description:
						'Reason for canceling this SetupIntent. Possible values are: `abandoned`, `requested_by_customer`, or `duplicate`',
					enum: ['abandoned', 'duplicate', 'requested_by_customer'],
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
		output: { $ref: 'setup_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
	'setupIntents.confirm': () => ({
		id: 'setupIntents.confirm',
		method: 'POST',
		path: '/v1/setup_intents/{intent}/confirm',
		request: 'form',
		response: 'json',
		fields: [
			['intent', 'path', 'intent'],
			['allowed_payment_method_types', 'body', 'allowed_payment_method_types'],
			['confirmation_token', 'body', 'confirmation_token'],
			['expand', 'body', 'expand'],
			['mandate_data', 'body', 'mandate_data'],
			['payment_method', 'body', 'payment_method'],
			['payment_method_data', 'body', 'payment_method_data'],
			['payment_method_options', 'body', 'payment_method_options'],
			['return_url', 'body', 'return_url'],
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
						'The list of payment method types to allow for this SetupIntent. Stripe will only use methods in this list when determining the payment methods to offer. A list of valid payment method types can be found [here](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type).',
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
				confirmation_token: {
					type: 'string',
					description:
						'ID of the ConfirmationToken used to confirm this SetupIntent. If the provided ConfirmationToken contains properties that are also being provided in this request, such as `payment_method`, then the values in this request will take precedence.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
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
				payment_method: {
					type: 'string',
					description:
						'The ID of a PaymentMethod to attach to this SetupIntent.',
					maxLength: 5000,
				},
				payment_method_data: {
					type: 'object',
					description:
						'When included, this hash creates a PaymentMethod that is set as the [`payment_method`](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-payment_method) value in the SetupIntent.',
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
						'Payment method-specific configuration for this SetupIntent.',
					properties: {
						acss_debit: {
							type: 'object',
							description:
								'If this is a `acss_debit` SetupIntent, this sub-hash contains details about the ACSS Debit payment method options.',
							properties: {
								currency: {
									type: 'string',
									description:
										'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
									enum: ['cad', 'usd'],
								},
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
										default_for: {
											type: 'array',
											description:
												'List of Stripe products where this mandate can be selected automatically.',
											items: {
												type: 'string',
												enum: ['invoice', 'subscription'],
											},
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
								verification_method: {
									type: 'string',
									description:
										'Bank account verification method. The default value is `automatic`.',
									enum: ['automatic', 'instant', 'microdeposits'],
								},
							},
						},
						amazon_pay: {
							type: 'object',
							description:
								'If this is a `amazon_pay` SetupIntent, this sub-hash contains details about the AmazonPay payment method options.',
							properties: {},
						},
						bacs_debit: {
							type: 'object',
							description:
								'If this is a `bacs_debit` SetupIntent, this sub-hash contains details about the Bacs Debit payment method options.',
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
							},
						},
						bizum: {
							type: 'object',
							description:
								'If this is a `bizum` SetupIntent, this sub-hash contains details about the Bizum payment method options.',
							properties: {},
						},
						blik: {
							type: 'object',
							description:
								'If this is a `blik` PaymentMethod, this hash contains details about the BLIK payment method.',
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
							},
						},
						card: {
							type: 'object',
							description:
								'Configuration for any card setup attempted on this SetupIntent.',
							properties: {
								mandate_options: {
									type: 'object',
									description:
										'Configuration options for setting up an eMandate for cards issued in India.',
									required: [
										'amount',
										'amount_type',
										'currency',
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
										currency: {
											type: 'string',
											format: 'currency',
											description:
												'Currency in which future payments will be charged. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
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
										'When specified, this parameter signals that a card has been collected as MOTO (Mail Order Telephone Order) and thus out of scope for SCA. This parameter can only be provided during confirmation.',
								},
								network: {
									type: 'string',
									description:
										'Selected network to process this SetupIntent on. Depends on the available networks of the card attached to the SetupIntent. Can be only set confirm-time.',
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
								request_three_d_secure: {
									type: 'string',
									description:
										'We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. If not provided, this value defaults to `automatic`. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.',
									enum: ['any', 'automatic', 'challenge'],
								},
								setup_credential_usage: {
									type: 'string',
									description:
										'Set to indicate the future transaction type usage for the card being set up.',
									enum: ['installment', 'recurring', 'unscheduled'],
								},
								three_d_secure: {
									type: 'object',
									description:
										'If 3D Secure authentication was performed with a third-party provider, the authentication details to use for this setup.',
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
										network_options: {
											type: 'object',
											description:
												'Network specific 3DS fields. Network specific arguments require an explicit card brand choice. The parameter `payment_method_options.card.network`` must be populated accordingly',
											properties: {
												cartes_bancaires: {
													type: 'object',
													description: 'Cartes Bancaires-specific 3DS fields.',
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
						card_present: {
							type: 'object',
							description:
								'If this is a `card_present` PaymentMethod, this sub-hash contains details about the card-present payment method options.',
							properties: {},
						},
						klarna: {
							type: 'object',
							description:
								'If this is a `klarna` PaymentMethod, this hash contains details about the Klarna payment method options.',
							properties: {
								currency: {
									type: 'string',
									format: 'currency',
									description:
										'The currency of the SetupIntent. Three letter ISO currency code.',
								},
								on_demand: {
									type: 'object',
									description:
										'On-demand details if setting up a payment method for on-demand payments.',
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
								subscriptions: {
									description:
										'Subscription details if setting up or charging a subscription',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['interval', 'next_billing', 'reference'],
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
						link: {
							type: 'object',
							description:
								'If this is a `link` PaymentMethod, this sub-hash contains details about the Link payment method options (Link is also known as Onelink in the UK).',
							properties: {
								persistent_token: {
									type: 'string',
									description:
										'[Deprecated] This is a legacy parameter that no longer has any function.',
									maxLength: 5000,
								},
							},
						},
						paypal: {
							type: 'object',
							description:
								'If this is a `paypal` PaymentMethod, this sub-hash contains details about the PayPal payment method options.',
							properties: {
								billing_agreement_id: {
									type: 'string',
									description:
										'The PayPal Billing Agreement ID (BAID). This is an ID generated by PayPal which represents the mandate between the merchant and the customer.',
									maxLength: 5000,
								},
							},
						},
						payto: {
							type: 'object',
							description:
								'If this is a `payto` SetupIntent, this sub-hash contains details about the PayTo payment method options.',
							properties: {
								mandate_options: {
									type: 'object',
									description: 'Additional fields for Mandate creation.',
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
										start_date: {
											description:
												'Date, in YYYY-MM-DD format, from which payments will be collected. Defaults to confirmation time.',
											anyOf: [
												{ type: 'string', maxLength: 5000 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
							},
						},
						pix: {
							type: 'object',
							description:
								'If this is a `pix` SetupIntent, this sub-hash contains details about the Pix payment method options.',
							properties: {
								mandate_options: {
									type: 'object',
									description: 'Additional fields for mandate creation.',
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
							},
						},
						sepa_debit: {
							type: 'object',
							description:
								'If this is a `sepa_debit` SetupIntent, this sub-hash contains details about the SEPA Debit payment method options.',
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
							},
						},
						upi: {
							type: 'object',
							description:
								'If this is a `upi` SetupIntent, this sub-hash contains details about the UPI payment method options.',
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
								setup_future_usage: {
									type: 'string',
									enum: ['', 'none', 'off_session', 'on_session'],
								},
							},
						},
						us_bank_account: {
							type: 'object',
							description:
								'If this is a `us_bank_account` SetupIntent, this sub-hash contains details about the US bank account payment method options.',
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
								verification_method: {
									type: 'string',
									description:
										'Bank account verification method. The default value is `automatic`.',
									enum: ['automatic', 'instant', 'microdeposits'],
								},
							},
						},
					},
				},
				return_url: {
					type: 'string',
					description:
						"The URL to redirect your customer back to after they authenticate on the payment method's app or site. If you'd prefer to redirect to a mobile application, you can alternatively supply an application URI scheme. This parameter is only used for cards and other redirect-based payment methods.",
				},
				use_stripe_sdk: {
					type: 'boolean',
					description:
						'Set to `true` when confirming server-side and using Stripe.js, iOS, or Android client-side SDKs to handle the next actions.',
				},
			},
			required: ['intent'],
		},
		output: { $ref: 'setup_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
	'setupIntents.create': () => ({
		id: 'setupIntents.create',
		method: 'POST',
		path: '/v1/setup_intents',
		request: 'form',
		response: 'json',
		fields: [
			['allowed_payment_method_types', 'body', 'allowed_payment_method_types'],
			['attach_to_self', 'body', 'attach_to_self'],
			['automatic_payment_methods', 'body', 'automatic_payment_methods'],
			['confirm', 'body', 'confirm'],
			['confirmation_token', 'body', 'confirmation_token'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['description', 'body', 'description'],
			[
				'excluded_payment_method_types',
				'body',
				'excluded_payment_method_types',
			],
			['expand', 'body', 'expand'],
			['flow_directions', 'body', 'flow_directions'],
			['mandate_data', 'body', 'mandate_data'],
			['metadata', 'body', 'metadata'],
			['on_behalf_of', 'body', 'on_behalf_of'],
			['payment_method', 'body', 'payment_method'],
			['payment_method_configuration', 'body', 'payment_method_configuration'],
			['payment_method_data', 'body', 'payment_method_data'],
			['payment_method_options', 'body', 'payment_method_options'],
			['return_url', 'body', 'return_url'],
			['single_use', 'body', 'single_use'],
			['usage', 'body', 'usage'],
			['use_stripe_sdk', 'body', 'use_stripe_sdk'],
		],
		input: {
			type: 'object',
			properties: {
				allowed_payment_method_types: {
					type: 'array',
					description:
						'The list of payment method types to allow for this SetupIntent. Stripe will only use methods in this list when determining the payment methods to offer. A list of valid payment method types can be found [here](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type).',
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
				attach_to_self: {
					type: 'boolean',
					description:
						"If present, the SetupIntent's payment method will be attached to the in-context Stripe Account. It can only be used for this Stripe Account’s own money movement flows like InboundTransfer and OutboundTransfers. It cannot be set to true when setting up a PaymentMethod for a Customer, and defaults to false when attaching a PaymentMethod to a Customer.",
				},
				automatic_payment_methods: {
					type: 'object',
					description:
						'When you enable this parameter, this SetupIntent accepts payment methods that you enable in the Dashboard and that are compatible with its other parameters.',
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
							description: 'Whether this feature is enabled.',
						},
					},
				},
				confirm: {
					type: 'boolean',
					description:
						'Set to `true` to attempt to confirm this SetupIntent immediately. This parameter defaults to `false`. If a card is the attached payment method, you can provide a `return_url` in case further authentication is necessary.',
				},
				confirmation_token: {
					type: 'string',
					description:
						'ID of the ConfirmationToken used to confirm this SetupIntent. If the provided ConfirmationToken contains properties that are also being provided in this request, such as `payment_method`, then the values in this request will take precedence.',
					maxLength: 5000,
				},
				customer: {
					type: 'string',
					description:
						"ID of the Customer this SetupIntent belongs to, if one exists. If present, the SetupIntent's payment method will be attached to the Customer on successful setup. Payment methods attached to other Customers cannot be used with this SetupIntent.",
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description:
						"ID of the Account this SetupIntent belongs to, if one exists. If present, the SetupIntent's payment method will be attached to the Account on successful setup. Payment methods attached to other Accounts cannot be used with this SetupIntent.",
					maxLength: 5000,
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 1000,
				},
				excluded_payment_method_types: {
					type: 'array',
					description:
						'The list of payment method types to exclude from use with this SetupIntent.',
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
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				flow_directions: {
					type: 'array',
					description:
						'Indicates the directions of money movement for which this payment method is intended to be used. Include `inbound` if you intend to use the payment method as the origin to pull funds from. Include `outbound` if you intend to use the payment method as the destination to send funds to. You can include both if you intend to use the payment method for both purposes.',
					items: { type: 'string', enum: ['inbound', 'outbound'] },
				},
				mandate_data: {
					description:
						'This hash contains details about the mandate to create. This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/setup_intents/create#create_setup_intent-confirm).',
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
					],
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				on_behalf_of: {
					type: 'string',
					description: 'The Stripe account ID created for this SetupIntent.',
				},
				payment_method: {
					type: 'string',
					description:
						'The ID of a PaymentMethod to attach to this SetupIntent.',
					maxLength: 5000,
				},
				payment_method_configuration: {
					type: 'string',
					description:
						'The ID of the [payment method configuration](https://docs.stripe.com/api/payment_method_configurations) to use with this SetupIntent.',
					maxLength: 100,
				},
				payment_method_data: {
					type: 'object',
					description:
						'When included, this hash creates a PaymentMethod that is set as the [`payment_method`](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-payment_method) value in the SetupIntent.',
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
						'Payment method-specific configuration for this SetupIntent.',
					properties: {
						acss_debit: {
							type: 'object',
							description:
								'If this is a `acss_debit` SetupIntent, this sub-hash contains details about the ACSS Debit payment method options.',
							properties: {
								currency: {
									type: 'string',
									description:
										'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
									enum: ['cad', 'usd'],
								},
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
										default_for: {
											type: 'array',
											description:
												'List of Stripe products where this mandate can be selected automatically.',
											items: {
												type: 'string',
												enum: ['invoice', 'subscription'],
											},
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
								verification_method: {
									type: 'string',
									description:
										'Bank account verification method. The default value is `automatic`.',
									enum: ['automatic', 'instant', 'microdeposits'],
								},
							},
						},
						amazon_pay: {
							type: 'object',
							description:
								'If this is a `amazon_pay` SetupIntent, this sub-hash contains details about the AmazonPay payment method options.',
							properties: {},
						},
						bacs_debit: {
							type: 'object',
							description:
								'If this is a `bacs_debit` SetupIntent, this sub-hash contains details about the Bacs Debit payment method options.',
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
							},
						},
						bizum: {
							type: 'object',
							description:
								'If this is a `bizum` SetupIntent, this sub-hash contains details about the Bizum payment method options.',
							properties: {},
						},
						blik: {
							type: 'object',
							description:
								'If this is a `blik` PaymentMethod, this hash contains details about the BLIK payment method.',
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
							},
						},
						card: {
							type: 'object',
							description:
								'Configuration for any card setup attempted on this SetupIntent.',
							properties: {
								mandate_options: {
									type: 'object',
									description:
										'Configuration options for setting up an eMandate for cards issued in India.',
									required: [
										'amount',
										'amount_type',
										'currency',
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
										currency: {
											type: 'string',
											format: 'currency',
											description:
												'Currency in which future payments will be charged. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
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
										'When specified, this parameter signals that a card has been collected as MOTO (Mail Order Telephone Order) and thus out of scope for SCA. This parameter can only be provided during confirmation.',
								},
								network: {
									type: 'string',
									description:
										'Selected network to process this SetupIntent on. Depends on the available networks of the card attached to the SetupIntent. Can be only set confirm-time.',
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
								request_three_d_secure: {
									type: 'string',
									description:
										'We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. If not provided, this value defaults to `automatic`. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.',
									enum: ['any', 'automatic', 'challenge'],
								},
								setup_credential_usage: {
									type: 'string',
									description:
										'Set to indicate the future transaction type usage for the card being set up.',
									enum: ['installment', 'recurring', 'unscheduled'],
								},
								three_d_secure: {
									type: 'object',
									description:
										'If 3D Secure authentication was performed with a third-party provider, the authentication details to use for this setup.',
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
										network_options: {
											type: 'object',
											description:
												'Network specific 3DS fields. Network specific arguments require an explicit card brand choice. The parameter `payment_method_options.card.network`` must be populated accordingly',
											properties: {
												cartes_bancaires: {
													type: 'object',
													description: 'Cartes Bancaires-specific 3DS fields.',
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
						card_present: {
							type: 'object',
							description:
								'If this is a `card_present` PaymentMethod, this sub-hash contains details about the card-present payment method options.',
							properties: {},
						},
						klarna: {
							type: 'object',
							description:
								'If this is a `klarna` PaymentMethod, this hash contains details about the Klarna payment method options.',
							properties: {
								currency: {
									type: 'string',
									format: 'currency',
									description:
										'The currency of the SetupIntent. Three letter ISO currency code.',
								},
								on_demand: {
									type: 'object',
									description:
										'On-demand details if setting up a payment method for on-demand payments.',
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
								subscriptions: {
									description:
										'Subscription details if setting up or charging a subscription',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['interval', 'next_billing', 'reference'],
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
						link: {
							type: 'object',
							description:
								'If this is a `link` PaymentMethod, this sub-hash contains details about the Link payment method options (Link is also known as Onelink in the UK).',
							properties: {
								persistent_token: {
									type: 'string',
									description:
										'[Deprecated] This is a legacy parameter that no longer has any function.',
									maxLength: 5000,
								},
							},
						},
						paypal: {
							type: 'object',
							description:
								'If this is a `paypal` PaymentMethod, this sub-hash contains details about the PayPal payment method options.',
							properties: {
								billing_agreement_id: {
									type: 'string',
									description:
										'The PayPal Billing Agreement ID (BAID). This is an ID generated by PayPal which represents the mandate between the merchant and the customer.',
									maxLength: 5000,
								},
							},
						},
						payto: {
							type: 'object',
							description:
								'If this is a `payto` SetupIntent, this sub-hash contains details about the PayTo payment method options.',
							properties: {
								mandate_options: {
									type: 'object',
									description: 'Additional fields for Mandate creation.',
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
										start_date: {
											description:
												'Date, in YYYY-MM-DD format, from which payments will be collected. Defaults to confirmation time.',
											anyOf: [
												{ type: 'string', maxLength: 5000 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
							},
						},
						pix: {
							type: 'object',
							description:
								'If this is a `pix` SetupIntent, this sub-hash contains details about the Pix payment method options.',
							properties: {
								mandate_options: {
									type: 'object',
									description: 'Additional fields for mandate creation.',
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
							},
						},
						sepa_debit: {
							type: 'object',
							description:
								'If this is a `sepa_debit` SetupIntent, this sub-hash contains details about the SEPA Debit payment method options.',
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
							},
						},
						upi: {
							type: 'object',
							description:
								'If this is a `upi` SetupIntent, this sub-hash contains details about the UPI payment method options.',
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
								setup_future_usage: {
									type: 'string',
									enum: ['', 'none', 'off_session', 'on_session'],
								},
							},
						},
						us_bank_account: {
							type: 'object',
							description:
								'If this is a `us_bank_account` SetupIntent, this sub-hash contains details about the US bank account payment method options.',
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
								verification_method: {
									type: 'string',
									description:
										'Bank account verification method. The default value is `automatic`.',
									enum: ['automatic', 'instant', 'microdeposits'],
								},
							},
						},
					},
				},
				return_url: {
					type: 'string',
					description:
						"The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site. To redirect to a mobile application, you can alternatively supply an application URI scheme. This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/setup_intents/create#create_setup_intent-confirm).",
				},
				single_use: {
					type: 'object',
					description:
						'If you populate this hash, this SetupIntent generates a `single_use` mandate after successful completion. Single-use mandates are only valid for the following payment methods: `acss_debit`, `alipay`, `au_becs_debit`, `bacs_debit`, `bancontact`, `boleto`, `ideal`, `link`, `sepa_debit`, and `us_bank_account`.',
					required: ['amount', 'currency'],
					properties: {
						amount: {
							type: 'integer',
							description:
								'Amount the customer is granting permission to collect later. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (e.g., 100 cents to charge $1.00 or 100 to charge ¥100, a zero-decimal currency). The minimum amount is $0.50 US or [equivalent in charge currency](https://docs.stripe.com/currencies#minimum-and-maximum-charge-amounts). The amount value supports up to eight digits (e.g., a value of 99999999 for a USD charge of $999,999.99).',
						},
						currency: {
							type: 'string',
							format: 'currency',
							description:
								'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
						},
					},
				},
				usage: {
					type: 'string',
					description:
						'Indicates how the payment method is intended to be used in the future. If not provided, this value defaults to `off_session`.',
					enum: ['off_session', 'on_session'],
				},
				use_stripe_sdk: {
					type: 'boolean',
					description:
						'Set to `true` when confirming server-side and using Stripe.js, iOS, or Android client-side SDKs to handle the next actions.',
				},
			},
			required: [],
		},
		output: { $ref: 'setup_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
	'setupIntents.get': () => ({
		id: 'setupIntents.get',
		method: 'GET',
		path: '/v1/setup_intents/{intent}',
		request: 'none',
		response: 'json',
		fields: [
			['client_secret', 'query', 'client_secret'],
			['expand', 'query', 'expand'],
			['intent', 'path', 'intent'],
		],
		input: {
			type: 'object',
			properties: {
				client_secret: {
					type: 'string',
					maxLength: 5000,
					description:
						'The client secret of the SetupIntent. We require this string if you use a publishable key to retrieve the SetupIntent.',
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
			},
			required: ['intent'],
		},
		output: { $ref: 'setup_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
	'setupIntents.list': () => ({
		id: 'setupIntents.list',
		method: 'GET',
		path: '/v1/setup_intents',
		request: 'none',
		response: 'json',
		fields: [
			['attach_to_self', 'query', 'attach_to_self'],
			['created', 'query', 'created'],
			['customer', 'query', 'customer'],
			['customer_account', 'query', 'customer_account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['payment_method', 'query', 'payment_method'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				attach_to_self: {
					type: 'boolean',
					description:
						"If present, the SetupIntent's payment method will be attached to the in-context Stripe Account. It can only be used for this Stripe Account’s own money movement flows like InboundTransfer and OutboundTransfers. It cannot be set to true when setting up a PaymentMethod for a Customer, and defaults to false when attaching a PaymentMethod to a Customer.",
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
						'Only return SetupIntents for the customer specified by this customer ID.',
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return SetupIntents for the account specified by this customer ID.',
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
				payment_method: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return SetupIntents that associate with the specified payment method.',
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
				data: { type: 'array', items: { $ref: 'setup_intent' } },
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
					pattern: '^/v1/setup_intents',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
