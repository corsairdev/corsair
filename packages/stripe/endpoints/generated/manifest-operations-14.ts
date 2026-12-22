// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData14: Record<string, () => unknown> = {
	'setupIntents.update': () => ({
		id: 'setupIntents.update',
		method: 'POST',
		path: '/v1/setup_intents/{intent}',
		request: 'form',
		response: 'json',
		fields: [
			['intent', 'path', 'intent'],
			['allowed_payment_method_types', 'body', 'allowed_payment_method_types'],
			['attach_to_self', 'body', 'attach_to_self'],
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
			['metadata', 'body', 'metadata'],
			['payment_method', 'body', 'payment_method'],
			['payment_method_configuration', 'body', 'payment_method_configuration'],
			['payment_method_data', 'body', 'payment_method_data'],
			['payment_method_options', 'body', 'payment_method_options'],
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
					description:
						'The list of payment method types to allow for this SetupIntent. Stripe will only use methods in this list when determining the payment methods to offer. A list of valid payment method types can be found [here](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type).',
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
						{ type: 'string', enum: [''] },
					],
				},
				attach_to_self: {
					type: 'boolean',
					description:
						"If present, the SetupIntent's payment method will be attached to the in-context Stripe Account. It can only be used for this Stripe Account’s own money movement flows like InboundTransfer and OutboundTransfers. It cannot be set to true when setting up a PaymentMethod for a Customer, and defaults to false when attaching a PaymentMethod to a Customer.",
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
					description:
						'The list of payment method types to exclude from use with this SetupIntent.',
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
				flow_directions: {
					type: 'array',
					description:
						'Indicates the directions of money movement for which this payment method is intended to be used. Include `inbound` if you intend to use the payment method as the origin to pull funds from. Include `outbound` if you intend to use the payment method as the destination to send funds to. You can include both if you intend to use the payment method for both purposes.',
					items: { type: 'string', enum: ['inbound', 'outbound'] },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				payment_method: {
					type: 'string',
					description:
						'The ID of a PaymentMethod to attach to this SetupIntent. To unset this field to null, pass in an empty string.',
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
			},
			required: ['intent'],
		},
		output: { $ref: 'setup_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
	'setupIntents.verifyMicrodeposits': () => ({
		id: 'setupIntents.verifyMicrodeposits',
		method: 'POST',
		path: '/v1/setup_intents/{intent}/verify_microdeposits',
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
		output: { $ref: 'setup_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
	'shippingRates.create': () => ({
		id: 'shippingRates.create',
		method: 'POST',
		path: '/v1/shipping_rates',
		request: 'form',
		response: 'json',
		fields: [
			['delivery_estimate', 'body', 'delivery_estimate'],
			['display_name', 'body', 'display_name'],
			['expand', 'body', 'expand'],
			['fixed_amount', 'body', 'fixed_amount'],
			['metadata', 'body', 'metadata'],
			['tax_behavior', 'body', 'tax_behavior'],
			['tax_code', 'body', 'tax_code'],
			['type', 'body', 'type'],
		],
		input: {
			type: 'object',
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
									enum: ['business_day', 'day', 'hour', 'month', 'week'],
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
									enum: ['business_day', 'day', 'hour', 'month', 'week'],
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
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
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
										enum: ['exclusive', 'inclusive', 'unspecified'],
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
					description: 'The type of calculation to use on the shipping rate.',
					enum: ['fixed_amount'],
				},
			},
			required: ['display_name'],
		},
		output: { $ref: 'shipping_rate' },
		empty: false,
		bodyAlternatives: [],
	}),
	'shippingRates.get': () => ({
		id: 'shippingRates.get',
		method: 'GET',
		path: '/v1/shipping_rates/{shipping_rate_token}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['shipping_rate_token', 'path', 'shipping_rate_token'],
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
				shipping_rate_token: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['shipping_rate_token'],
		},
		output: { $ref: 'shipping_rate' },
		empty: false,
		bodyAlternatives: [],
	}),
	'shippingRates.list': () => ({
		id: 'shippingRates.list',
		method: 'GET',
		path: '/v1/shipping_rates',
		request: 'none',
		response: 'json',
		fields: [
			['active', 'query', 'active'],
			['created', 'query', 'created'],
			['currency', 'query', 'currency'],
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
						'Only return shipping rates that are active or inactive.',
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
				currency: {
					type: 'string',
					format: 'currency',
					description: 'Only return shipping rates for the given currency.',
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
				data: { type: 'array', items: { $ref: 'shipping_rate' } },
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
					pattern: '^/v1/shipping_rates',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'shippingRates.update': () => ({
		id: 'shippingRates.update',
		method: 'POST',
		path: '/v1/shipping_rates/{shipping_rate_token}',
		request: 'form',
		response: 'json',
		fields: [
			['shipping_rate_token', 'path', 'shipping_rate_token'],
			['active', 'body', 'active'],
			['expand', 'body', 'expand'],
			['fixed_amount', 'body', 'fixed_amount'],
			['metadata', 'body', 'metadata'],
			['tax_behavior', 'body', 'tax_behavior'],
		],
		input: {
			type: 'object',
			properties: {
				shipping_rate_token: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				active: {
					type: 'boolean',
					description:
						'Whether the shipping rate can be used for new purchases. Defaults to `true`.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				fixed_amount: {
					type: 'object',
					description:
						'Describes a fixed amount to charge for shipping. Must be present if type is `fixed_amount`.',
					properties: {
						currency_options: {
							type: 'object',
							description:
								'Shipping rates defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).',
							additionalProperties: {
								type: 'object',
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
										enum: ['exclusive', 'inclusive', 'unspecified'],
									},
								},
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
				tax_behavior: {
					type: 'string',
					description:
						'Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.',
					enum: ['exclusive', 'inclusive', 'unspecified'],
				},
			},
			required: ['shipping_rate_token'],
		},
		output: { $ref: 'shipping_rate' },
		empty: false,
		bodyAlternatives: [],
	}),
	'sigma.scheduledQueryRuns.get': () => ({
		id: 'sigma.scheduledQueryRuns.get',
		method: 'GET',
		path: '/v1/sigma/scheduled_query_runs/{scheduled_query_run}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['scheduled_query_run', 'path', 'scheduled_query_run'],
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
				scheduled_query_run: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['scheduled_query_run'],
		},
		output: { $ref: 'scheduled_query_run' },
		empty: false,
		bodyAlternatives: [],
	}),
	'sigma.scheduledQueryRuns.list': () => ({
		id: 'sigma.scheduledQueryRuns.list',
		method: 'GET',
		path: '/v1/sigma/scheduled_query_runs',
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
				data: { type: 'array', items: { $ref: 'scheduled_query_run' } },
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
					pattern: '^/v1/sigma/scheduled_query_runs',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'sources.sourceTransactions': () => ({
		id: 'sources.sourceTransactions',
		method: 'GET',
		path: '/v1/sources/{source}/source_transactions',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['source', 'path', 'source'],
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
				source: { type: 'string', maxLength: 5000 },
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['source'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'source_transaction' } },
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
	'sources.update': () => ({
		id: 'sources.update',
		method: 'POST',
		path: '/v1/sources/{source}',
		request: 'form',
		response: 'json',
		fields: [
			['source', 'path', 'source'],
			['amount', 'body', 'amount'],
			['expand', 'body', 'expand'],
			['mandate', 'body', 'mandate'],
			['metadata', 'body', 'metadata'],
			['owner', 'body', 'owner'],
			['source_order', 'body', 'source_order'],
		],
		input: {
			type: 'object',
			properties: {
				source: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amount: {
					type: 'integer',
					description: 'Amount associated with the source.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				mandate: {
					type: 'object',
					description:
						'Information about a mandate possibility attached to a source object (generally for bank debits) as well as its acceptance status.',
					properties: {
						acceptance: {
							type: 'object',
							description:
								'The parameters required to notify Stripe of a mandate acceptance or refusal by the customer.',
							required: ['status'],
							properties: {
								date: {
									type: 'integer',
									format: 'unix-time',
									description:
										'The Unix timestamp (in seconds) when the mandate was accepted or refused by the customer.',
								},
								ip: {
									type: 'string',
									description:
										'The IP address from which the mandate was accepted or refused by the customer.',
								},
								offline: {
									type: 'object',
									description:
										'The parameters required to store a mandate accepted offline. Should only be set if `mandate[type]` is `offline`',
									required: ['contact_email'],
									properties: {
										contact_email: {
											type: 'string',
											description:
												'An email to contact you with if a copy of the mandate is requested, required if `type` is `offline`.',
											maxLength: 800,
										},
									},
								},
								online: {
									type: 'object',
									description:
										'The parameters required to store a mandate accepted online. Should only be set if `mandate[type]` is `online`',
									properties: {
										date: {
											type: 'integer',
											format: 'unix-time',
											description:
												'The Unix timestamp (in seconds) when the mandate was accepted or refused by the customer.',
										},
										ip: {
											type: 'string',
											description:
												'The IP address from which the mandate was accepted or refused by the customer.',
										},
										user_agent: {
											type: 'string',
											description:
												'The user agent of the browser from which the mandate was accepted or refused by the customer.',
											maxLength: 5000,
										},
									},
								},
								status: {
									type: 'string',
									description:
										'The status of the mandate acceptance. Either `accepted` (the mandate was accepted) or `refused` (the mandate was refused).',
									enum: ['accepted', 'pending', 'refused', 'revoked'],
									maxLength: 5000,
								},
								type: {
									type: 'string',
									description:
										'The type of acceptance information included with the mandate. Either `online` or `offline`',
									enum: ['offline', 'online'],
									maxLength: 5000,
								},
								user_agent: {
									type: 'string',
									description:
										'The user agent of the browser from which the mandate was accepted or refused by the customer.',
									maxLength: 5000,
								},
							},
						},
						amount: {
							description:
								'The amount specified by the mandate. (Leave null for a mandate covering all amounts)',
							anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
						},
						currency: {
							type: 'string',
							format: 'currency',
							description:
								'The currency specified by the mandate. (Must match `currency` of the source)',
						},
						interval: {
							type: 'string',
							description:
								'The interval of debits permitted by the mandate. Either `one_time` (just permitting a single debit), `scheduled` (with debits on an agreed schedule or for clearly-defined events), or `variable`(for debits with any frequency)',
							enum: ['one_time', 'scheduled', 'variable'],
							maxLength: 5000,
						},
						notification_method: {
							type: 'string',
							description:
								'The method Stripe should use to notify the customer of upcoming debit instructions and/or mandate confirmation as required by the underlying debit network. Either `email` (an email is sent directly to the customer), `manual` (a `source.mandate_notification` event is sent to your webhooks endpoint and you should handle the notification) or `none` (the underlying debit network does not require any notification).',
							enum: [
								'deprecated_none',
								'email',
								'manual',
								'none',
								'stripe_email',
							],
							maxLength: 5000,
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
				owner: {
					type: 'object',
					description:
						'Information about the owner of the payment instrument that may be used or required by particular source types.',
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
				source_order: {
					type: 'object',
					description:
						'Information about the items and shipping associated with the source. Required for transactional credit (for example Klarna) sources before you can charge it.',
					properties: {
						items: {
							type: 'array',
							description: 'List of items constituting the order.',
							items: {
								type: 'object',
								properties: {
									amount: { type: 'integer' },
									currency: { type: 'string', format: 'currency' },
									description: { type: 'string', maxLength: 1000 },
									parent: {
										type: 'string',
										description: 'The ID of the SKU being ordered.',
										maxLength: 5000,
									},
									quantity: {
										type: 'integer',
										description:
											'The quantity of this order item. When type is `sku`, this is the number of instances of the SKU to be ordered.',
									},
									type: {
										type: 'string',
										enum: ['discount', 'shipping', 'sku', 'tax'],
										maxLength: 5000,
									},
								},
							},
						},
						shipping: {
							type: 'object',
							description:
								'Shipping address for the order. Required if any of the SKUs are for products that have `shippable` set to true.',
							required: ['address'],
							properties: {
								address: {
									type: 'object',
									description: 'Shipping address.',
									required: ['line1'],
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
					},
				},
			},
			required: ['source'],
		},
		output: { $ref: 'source' },
		empty: false,
		bodyAlternatives: [],
	}),
	'sources.verify': () => ({
		id: 'sources.verify',
		method: 'POST',
		path: '/v1/sources/{source}/verify',
		request: 'form',
		response: 'json',
		fields: [
			['source', 'path', 'source'],
			['expand', 'body', 'expand'],
			['values', 'body', 'values'],
		],
		input: {
			type: 'object',
			properties: {
				source: { type: 'string', maxLength: 5000 },
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				values: {
					type: 'array',
					description: 'The values needed to verify the source.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['source', 'values'],
		},
		output: { $ref: 'source' },
		empty: false,
		bodyAlternatives: [],
	}),
	'subscriptionItems.create': () => ({
		id: 'subscriptionItems.create',
		method: 'POST',
		path: '/v1/subscription_items',
		request: 'form',
		response: 'json',
		fields: [
			['billing_thresholds', 'body', 'billing_thresholds'],
			['current_trial', 'body', 'current_trial'],
			['discounts', 'body', 'discounts'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['payment_behavior', 'body', 'payment_behavior'],
			['plan', 'body', 'plan'],
			['price', 'body', 'price'],
			['price_data', 'body', 'price_data'],
			['proration_behavior', 'body', 'proration_behavior'],
			['proration_date', 'body', 'proration_date'],
			['quantity', 'body', 'quantity'],
			['subscription', 'body', 'subscription'],
			['tax_rates', 'body', 'tax_rates'],
		],
		input: {
			type: 'object',
			properties: {
				billing_thresholds: {
					description:
						'Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.',
					anyOf: [
						{
							type: 'object',
							required: ['usage_gte'],
							properties: {
								usage_gte: {
									type: 'integer',
									description:
										'Number of units that meets the billing threshold to advance the subscription to a new billing period (e.g., it takes 10 $5 units to meet a $50 [monetary threshold](https://docs.stripe.com/api/subscriptions/update#update_subscription-billing_thresholds-amount_gte))',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				current_trial: {
					type: 'object',
					description: 'The trial offer to apply to this subscription item.',
					required: ['trial_offer'],
					properties: {
						trial_offer: {
							type: 'string',
							description:
								'The ID of the trial offer to apply to the subscription item.',
							maxLength: 5000,
						},
					},
				},
				discounts: {
					description:
						'The coupons to redeem into discounts for the subscription item.',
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
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				payment_behavior: {
					type: 'string',
					description:
						'Controls how Stripe handles payment when a subscription update requires payment and `collection_method=charge_automatically`.',
					enum: [
						'allow_incomplete',
						'default_incomplete',
						'error_if_incomplete',
						'pending_if_incomplete',
					],
				},
				plan: {
					type: 'string',
					description: 'The identifier of the plan to add to the subscription.',
					maxLength: 5000,
				},
				price: {
					type: 'string',
					description: 'The ID of the price object.',
					maxLength: 5000,
				},
				price_data: {
					type: 'object',
					description:
						'Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.',
					required: ['currency', 'product', 'recurring'],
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
				proration_behavior: {
					type: 'string',
					description:
						"Determines how to handle [prorations](https://docs.stripe.com/billing/subscriptions/prorations) when the billing cycle changes (e.g., when switching plans, resetting `billing_cycle_anchor=now`, or starting a trial), or if an item's `quantity` changes. The default value is `create_prorations`.",
					enum: ['always_invoice', 'create_prorations', 'none'],
				},
				proration_date: {
					type: 'integer',
					format: 'unix-time',
					description:
						'If set, the proration will be calculated as though the subscription was updated at the given time. This can be used to apply the same proration that was previewed with the [upcoming invoice](https://docs.stripe.com/api/invoices/create_preview) endpoint.',
				},
				quantity: {
					type: 'integer',
					description:
						"The quantity you'd like to apply to the subscription item you're creating.",
				},
				subscription: {
					type: 'string',
					description: 'The identifier of the subscription to modify.',
					maxLength: 5000,
				},
				tax_rates: {
					description:
						'A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will override the [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates) on the Subscription. When updating, pass an empty string to remove previously-defined tax rates.',
					anyOf: [
						{ type: 'array', items: { type: 'string', maxLength: 5000 } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['subscription'],
		},
		output: { $ref: 'subscription_item' },
		empty: false,
		bodyAlternatives: [],
	}),
	'subscriptionItems.delete': () => ({
		id: 'subscriptionItems.delete',
		method: 'DELETE',
		path: '/v1/subscription_items/{item}',
		request: 'form',
		response: 'json',
		fields: [
			['item', 'path', 'item'],
			['clear_usage', 'body', 'clear_usage'],
			['payment_behavior', 'body', 'payment_behavior'],
			['proration_behavior', 'body', 'proration_behavior'],
			['proration_date', 'body', 'proration_date'],
		],
		input: {
			type: 'object',
			properties: {
				item: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				clear_usage: {
					type: 'boolean',
					description:
						"Delete all usage for the given subscription item. Allowed only when the current plan's `usage_type` is `metered`.",
				},
				payment_behavior: {
					type: 'string',
					description:
						'Controls how Stripe handles payment when a subscription update requires payment and `collection_method=charge_automatically`.',
					enum: [
						'allow_incomplete',
						'default_incomplete',
						'error_if_incomplete',
						'pending_if_incomplete',
					],
				},
				proration_behavior: {
					type: 'string',
					description:
						"Determines how to handle [prorations](https://docs.stripe.com/billing/subscriptions/prorations) when the billing cycle changes (e.g., when switching plans, resetting `billing_cycle_anchor=now`, or starting a trial), or if an item's `quantity` changes. The default value is `create_prorations`.",
					enum: ['always_invoice', 'create_prorations', 'none'],
				},
				proration_date: {
					type: 'integer',
					format: 'unix-time',
					description:
						'If set, the proration will be calculated as though the subscription was updated at the given time. This can be used to apply the same proration that was previewed with the [upcoming invoice](https://docs.stripe.com/api/invoices/create_preview) endpoint.',
				},
			},
			required: ['item'],
		},
		output: { $ref: 'deleted_subscription_item' },
		empty: false,
		bodyAlternatives: [],
	}),
	'subscriptionItems.get': () => ({
		id: 'subscriptionItems.get',
		method: 'GET',
		path: '/v1/subscription_items/{item}',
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
		output: { $ref: 'subscription_item' },
		empty: false,
		bodyAlternatives: [],
	}),
	'subscriptionItems.list': () => ({
		id: 'subscriptionItems.list',
		method: 'GET',
		path: '/v1/subscription_items',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['subscription', 'query', 'subscription'],
		],
		input: {
			type: 'object',
			properties: {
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
				subscription: {
					type: 'string',
					maxLength: 5000,
					description:
						'The ID of the subscription whose items will be retrieved.',
				},
			},
			required: ['subscription'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'subscription_item' } },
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
					pattern: '^/v1/subscription_items',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'subscriptionItems.update': () => ({
		id: 'subscriptionItems.update',
		method: 'POST',
		path: '/v1/subscription_items/{item}',
		request: 'form',
		response: 'json',
		fields: [
			['item', 'path', 'item'],
			['billing_thresholds', 'body', 'billing_thresholds'],
			['current_trial', 'body', 'current_trial'],
			['discounts', 'body', 'discounts'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['off_session', 'body', 'off_session'],
			['payment_behavior', 'body', 'payment_behavior'],
			['plan', 'body', 'plan'],
			['price', 'body', 'price'],
			['price_data', 'body', 'price_data'],
			['proration_behavior', 'body', 'proration_behavior'],
			['proration_date', 'body', 'proration_date'],
			['quantity', 'body', 'quantity'],
			['tax_rates', 'body', 'tax_rates'],
		],
		input: {
			type: 'object',
			properties: {
				item: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				billing_thresholds: {
					description:
						'Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.',
					anyOf: [
						{
							type: 'object',
							required: ['usage_gte'],
							properties: {
								usage_gte: {
									type: 'integer',
									description:
										'Number of units that meets the billing threshold to advance the subscription to a new billing period (e.g., it takes 10 $5 units to meet a $50 [monetary threshold](https://docs.stripe.com/api/subscriptions/update#update_subscription-billing_thresholds-amount_gte))',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				current_trial: {
					type: 'object',
					description: 'The trial offer to apply to this subscription item.',
					required: ['trial_offer'],
					properties: {
						trial_offer: {
							type: 'string',
							description:
								'The ID of the trial offer to apply to the subscription item.',
							maxLength: 5000,
						},
					},
				},
				discounts: {
					description:
						'The coupons to redeem into discounts for the subscription item.',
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
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				off_session: {
					type: 'boolean',
					description:
						'Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to `false` (on-session).',
				},
				payment_behavior: {
					type: 'string',
					description:
						'Controls how Stripe handles payment when a subscription update requires payment and `collection_method=charge_automatically`.',
					enum: [
						'allow_incomplete',
						'default_incomplete',
						'error_if_incomplete',
						'pending_if_incomplete',
					],
				},
				plan: {
					type: 'string',
					description:
						'The identifier of the new plan for this subscription item.',
					maxLength: 5000,
				},
				price: {
					type: 'string',
					description:
						"The ID of the price object. You can use either `price` or `price_data`, but not both, to set or change this item's price. If you're updating an existing item without changing its price, omit both. When changing a subscription item's price, `quantity` is set to 1 unless a `quantity` parameter is provided.",
					maxLength: 5000,
				},
				price_data: {
					type: 'object',
					description:
						"Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline. You can use either `price` or `price_data`, but not both, to set or change this item's price. If you're updating an existing item without changing its price, omit both.",
					required: ['currency', 'product', 'recurring'],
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
				proration_behavior: {
					type: 'string',
					description:
						"Determines how to handle [prorations](https://docs.stripe.com/billing/subscriptions/prorations) when the billing cycle changes (e.g., when switching plans, resetting `billing_cycle_anchor=now`, or starting a trial), or if an item's `quantity` changes. The default value is `create_prorations`.",
					enum: ['always_invoice', 'create_prorations', 'none'],
				},
				proration_date: {
					type: 'integer',
					format: 'unix-time',
					description:
						'If set, the proration will be calculated as though the subscription was updated at the given time. This can be used to apply the same proration that was previewed with the [upcoming invoice](https://docs.stripe.com/api/invoices/create_preview) endpoint.',
				},
				quantity: {
					type: 'integer',
					description:
						"The quantity you'd like to apply to the subscription item you're creating.",
				},
				tax_rates: {
					description:
						'A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will override the [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates) on the Subscription. When updating, pass an empty string to remove previously-defined tax rates.',
					anyOf: [
						{ type: 'array', items: { type: 'string', maxLength: 5000 } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['item'],
		},
		output: { $ref: 'subscription_item' },
		empty: false,
		bodyAlternatives: [],
	}),
	'subscriptionSchedules.cancel': () => ({
		id: 'subscriptionSchedules.cancel',
		method: 'POST',
		path: '/v1/subscription_schedules/{schedule}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['schedule', 'path', 'schedule'],
			['expand', 'body', 'expand'],
			['invoice_now', 'body', 'invoice_now'],
			['prorate', 'body', 'prorate'],
		],
		input: {
			type: 'object',
			properties: {
				schedule: {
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
				invoice_now: {
					type: 'boolean',
					description:
						'If the subscription schedule is `active`, indicates if a final invoice will be generated that contains any un-invoiced metered usage and new/pending proration invoice items. Defaults to `true`.',
				},
				prorate: {
					type: 'boolean',
					description:
						'If the subscription schedule is `active`, indicates if the cancellation should be prorated. Defaults to `true`.',
				},
			},
			required: ['schedule'],
		},
		output: { $ref: 'subscription_schedule' },
		empty: false,
		bodyAlternatives: [],
	}),
	'subscriptionSchedules.create': () => ({
		id: 'subscriptionSchedules.create',
		method: 'POST',
		path: '/v1/subscription_schedules',
		request: 'form',
		response: 'json',
		fields: [
			['billing_mode', 'body', 'billing_mode'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['default_settings', 'body', 'default_settings'],
			['end_behavior', 'body', 'end_behavior'],
			['expand', 'body', 'expand'],
			['from_subscription', 'body', 'from_subscription'],
			['metadata', 'body', 'metadata'],
			['pause_schedules', 'body', 'pause_schedules'],
			['phases', 'body', 'phases'],
			['start_date', 'body', 'start_date'],
		],
		input: {
			type: 'object',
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
				customer: {
					type: 'string',
					description:
						'The identifier of the customer to create the subscription schedule for.',
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description:
						'The identifier of the account to create the subscription schedule for.',
					maxLength: 5000,
				},
				default_settings: {
					type: 'object',
					description:
						"Object representing the subscription schedule's default settings.",
					properties: {
						application_fee_percent: {
							type: 'number',
							description:
								"A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. The request must be made by a platform account on a connected account in order to set an application fee percentage. For more information, see the application fees [documentation](https://stripe.com/docs/connect/subscriptions#collecting-fees-on-subscriptions).",
						},
						automatic_tax: {
							type: 'object',
							description: 'Default settings for automatic tax computation.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description:
										'Enabled automatic tax calculation which will automatically compute tax rates on all invoices generated by the subscription.',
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
											description:
												'Type of the account referenced in the request.',
											enum: ['account', 'self'],
										},
									},
								},
							},
						},
						billing_cycle_anchor: {
							type: 'string',
							description:
								'Can be set to `phase_start` to set the anchor to the start of the phase or `automatic` to automatically change it if needed. Cannot be set to `phase_start` if this phase specifies a trial. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).',
							enum: ['automatic', 'phase_start'],
						},
						billing_thresholds: {
							description:
								'Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.',
							anyOf: [
								{
									type: 'object',
									properties: {
										amount_gte: {
											type: 'integer',
											description:
												'Monetary threshold that triggers the subscription to advance to a new billing period',
										},
										reset_billing_cycle_anchor: {
											type: 'boolean',
											description:
												'Indicates if the `billing_cycle_anchor` should be reset when a threshold is reached. If true, `billing_cycle_anchor` will be updated to the date/time the threshold was last reached; otherwise, the value will remain unchanged.',
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						collection_method: {
							type: 'string',
							description:
								'Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay the underlying subscription at the end of each billing cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically` on creation.',
							enum: ['charge_automatically', 'send_invoice'],
						},
						default_payment_method: {
							type: 'string',
							description:
								"ID of the default payment method for the subscription schedule. It must belong to the customer associated with the subscription schedule. If not set, invoices will use the default payment method in the customer's invoice settings.",
							maxLength: 5000,
						},
						description: {
							description:
								'Subscription description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.',
							anyOf: [
								{ type: 'string', maxLength: 500 },
								{ type: 'string', enum: [''] },
							],
						},
						invoice_settings: {
							type: 'object',
							description:
								'All invoices will be billed using the specified settings.',
							properties: {
								account_tax_ids: {
									description:
										'The account tax IDs associated with the subscription schedule. Will be set on invoices generated by the subscription schedule.',
									anyOf: [
										{
											type: 'array',
											items: { type: 'string', maxLength: 5000 },
										},
										{ type: 'string', enum: [''] },
									],
								},
								custom_fields: {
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
										'Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `collection_method=charge_automatically`.',
								},
								description: {
									anyOf: [
										{ type: 'string', maxLength: 1500 },
										{ type: 'string', enum: [''] },
									],
								},
								footer: {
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
											description:
												'Type of the account referenced in the request.',
											enum: ['account', 'self'],
										},
									},
								},
							},
						},
						on_behalf_of: {
							description:
								"The account on behalf of which to charge, for each of the associated subscription's invoices.",
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
						transfer_data: {
							description:
								"The data with which to automatically create a Transfer for each of the associated subscription's invoices.",
							anyOf: [
								{
									type: 'object',
									required: ['destination'],
									properties: {
										amount_percent: {
											type: 'number',
											description:
												'A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination.',
										},
										destination: {
											type: 'string',
											description:
												'ID of an existing, connected Stripe account.',
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				end_behavior: {
					type: 'string',
					description:
						'Behavior of the subscription schedule and underlying subscription when it ends. Possible values are `release` or `cancel` with the default being `release`. `release` will end the subscription schedule and keep the underlying subscription running. `cancel` will end the subscription schedule and cancel the underlying subscription.',
					enum: ['cancel', 'none', 'release', 'renew'],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				from_subscription: {
					type: 'string',
					description:
						"Migrate an existing subscription to be managed by a subscription schedule. If this parameter is set, a subscription schedule will be created using the subscription's item(s), set to auto-renew using the subscription's interval. When using this parameter, other parameters (such as phase values) cannot be set. To create a subscription schedule with other modifications, we recommend making two separate API calls.",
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
				pause_schedules: {
					type: 'array',
					description:
						"Configures the subscription's pause behavior and, optionally, its resume behavior. Only one entry is supported.",
					items: {
						type: 'object',
						properties: {
							key: {
								type: 'string',
								description:
									'A unique identifier for this pause schedule entry.',
								maxLength: 40,
							},
							pause: {
								type: 'object',
								description:
									'Configuration for when and how the subscription pauses.',
								required: ['pause_at'],
								properties: {
									pause_at: {
										type: 'object',
										description: 'When to pause the subscription.',
										required: ['type'],
										properties: {
											timestamp: {
												type: 'integer',
												format: 'unix-time',
												description:
													'The Unix timestamp at which to pause the subscription. Required when `type` is `timestamp`.',
											},
											type: {
												type: 'string',
												description:
													'When to pause the subscription. Use `now` to pause immediately or `timestamp` to pause at a specific time.',
												enum: ['now', 'timestamp'],
											},
										},
									},
									settings: {
										type: 'object',
										description:
											'Settings controlling billing behavior during the pause.',
										properties: {
											bill_for: {
												type: 'object',
												description:
													'Controls what to bill for when pausing the subscription.',
												properties: {
													outstanding_usage_through: {
														type: 'object',
														description:
															'Controls whether to collect metered usage accrued up to the pause date.',
														properties: {
															type: {
																type: 'string',
																description:
																	'Determines whether to collect metered usage accrued up to the pause date. When adding a pause schedule, defaults to `pause_at`. On updates, the existing value is preserved if not provided.',
																enum: ['none', 'pause_at'],
															},
														},
													},
													unused_time_from: {
														type: 'object',
														description:
															'Controls how unused time on subscription items is credited when pausing.',
														properties: {
															type: {
																type: 'string',
																description:
																	'Determines which point in the billing period unused time is credited from. When adding a pause schedule, defaults to `pause_at`. On updates, the existing value is preserved if not provided.',
																enum: [
																	'item_current_period_start',
																	'none',
																	'pause_at',
																],
															},
														},
													},
												},
											},
											invoicing_behavior: {
												type: 'string',
												description:
													'Determines whether to generate an invoice for outstanding amounts when pausing. When adding a pause schedule, defaults to `pending_invoice_item`. On updates, the existing value is preserved if not provided.',
												enum: ['invoice', 'pending_invoice_item'],
											},
											type: {
												type: 'string',
												description:
													'The pause type. Currently only `subscription` is supported.',
												enum: ['subscription'],
											},
										},
									},
								},
							},
							resume: {
								type: 'object',
								description:
									'Configuration for when and how the subscription resumes.',
								required: ['resume_at'],
								properties: {
									resume_at: {
										type: 'object',
										description: 'When to resume the subscription.',
										required: ['type'],
										properties: {
											duration: {
												type: 'object',
												description:
													'The duration after which to resume the subscription. Required when `type` is `duration`.',
												required: ['interval'],
												properties: {
													interval: {
														type: 'string',
														description:
															'The time unit for the resume duration. One of `day`, `week`, `month`, or `year`.',
														enum: ['day', 'month', 'week', 'year'],
													},
													interval_count: {
														type: 'integer',
														description:
															'The number of intervals after which the subscription resumes.',
													},
												},
											},
											timestamp: {
												type: 'integer',
												format: 'unix-time',
												description:
													'The Unix timestamp at which to resume the subscription. Required when `type` is `timestamp`.',
											},
											type: {
												type: 'string',
												description:
													'When to resume the subscription. Use `now` to resume immediately, `duration` to resume after a set duration, or `timestamp` to resume at a specific time.',
												enum: ['duration', 'now', 'timestamp'],
											},
										},
									},
									settings: {
										type: 'object',
										description:
											'Settings controlling how the subscription resumes.',
										properties: {
											billing_cycle_anchor: {
												type: 'string',
												description:
													'Controls the billing cycle anchor when the subscription resumes. When adding a pause schedule, defaults to `resume_at`. On updates, the existing value is preserved if not provided.',
												enum: ['resume_at', 'unchanged'],
											},
											payment_behavior: {
												type: 'string',
												description:
													"Controls whether Stripe attempts payment on the resumption invoice and how payment affects the subscription's status. When adding a pause schedule, defaults to `resume_on_payment_success`. On updates, the existing value is preserved if not provided.",
												enum: [
													'resume_on_payment_attempt',
													'resume_on_payment_success',
												],
											},
											proration_behavior: {
												type: 'string',
												description:
													'Determines how to handle prorations when the subscription resumes. When adding a pause schedule, defaults to `create_prorations`. On updates, the existing value is preserved if not provided.',
												enum: ['always_invoice', 'create_prorations', 'none'],
											},
										},
									},
								},
							},
						},
					},
				},
				phases: {
					type: 'array',
					description:
						'List representing phases of the subscription schedule. Each phase can be customized to have different durations, plans, and coupons. If there are multiple phases, the `end_date` of one phase will always equal the `start_date` of the next phase.',
					items: {
						type: 'object',
						required: ['items'],
						properties: {
							add_invoice_items: {
								type: 'array',
								description:
									'A list of prices and quantities that will generate invoice items appended to the next invoice for this phase. You may pass up to 20 items.',
								items: {
									type: 'object',
									properties: {
										discountable: {
											type: 'boolean',
											description:
												'Controls whether discounts apply to this invoice item. Defaults to true if no value is provided.',
										},
										discounts: {
											type: 'array',
											description:
												'The coupons to redeem into discounts for the item.',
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
										metadata: {
											type: 'object',
											description:
												'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
											additionalProperties: { type: 'string' },
										},
										period: {
											type: 'object',
											description:
												'The period associated with this invoice item. If not set, `period.start.type` defaults to `max_item_period_start` and `period.end.type` defaults to `min_item_period_end`.',
											required: ['end', 'start'],
											properties: {
												end: {
													type: 'object',
													description: 'End of the invoice item period.',
													required: ['type'],
													properties: {
														timestamp: {
															type: 'integer',
															format: 'unix-time',
															description:
																'A precise Unix timestamp for the end of the invoice item period. Must be greater than or equal to `period.start`.',
														},
														type: {
															type: 'string',
															description:
																'Select how to calculate the end of the invoice item period.',
															enum: [
																'min_item_period_end',
																'phase_end',
																'timestamp',
															],
														},
													},
												},
												start: {
													type: 'object',
													description: 'Start of the invoice item period.',
													required: ['type'],
													properties: {
														timestamp: {
															type: 'integer',
															format: 'unix-time',
															description:
																'A precise Unix timestamp for the start of the invoice item period. Must be less than or equal to `period.end`.',
														},
														type: {
															type: 'string',
															description:
																'Select how to calculate the start of the invoice item period.',
															enum: [
																'max_item_period_start',
																'phase_start',
																'timestamp',
															],
														},
													},
												},
											},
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
												tax_behavior: {
													type: 'string',
													description:
														'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
													enum: ['exclusive', 'inclusive', 'unspecified'],
												},
												unit_amount: {
													type: 'integer',
													description:
														'A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge or a negative integer representing the amount to credit to the customer.',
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
											description: 'Quantity for this item. Defaults to 1.',
										},
										tax_rates: {
											description:
												'The tax rates which apply to the item. When set, the `default_tax_rates` do not apply to this item.',
											anyOf: [
												{
													type: 'array',
													items: { type: 'string', maxLength: 5000 },
												},
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
							},
							application_fee_percent: {
								type: 'number',
								description:
									"A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. The request must be made by a platform account on a connected account in order to set an application fee percentage. For more information, see the application fees [documentation](https://stripe.com/docs/connect/subscriptions#collecting-fees-on-subscriptions).",
							},
							automatic_tax: {
								type: 'object',
								description: 'Automatic tax settings for this phase.',
								required: ['enabled'],
								properties: {
									enabled: {
										type: 'boolean',
										description:
											'Enabled automatic tax calculation which will automatically compute tax rates on all invoices generated by the subscription.',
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
												description:
													'Type of the account referenced in the request.',
												enum: ['account', 'self'],
											},
										},
									},
								},
							},
							billing_cycle_anchor: {
								type: 'string',
								description:
									'Can be set to `phase_start` to set the anchor to the start of the phase or `automatic` to automatically change it if needed. Cannot be set to `phase_start` if this phase specifies a trial. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).',
								enum: ['automatic', 'phase_start'],
							},
							billing_thresholds: {
								description:
									'Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.',
								anyOf: [
									{
										type: 'object',
										properties: {
											amount_gte: {
												type: 'integer',
												description:
													'Monetary threshold that triggers the subscription to advance to a new billing period',
											},
											reset_billing_cycle_anchor: {
												type: 'boolean',
												description:
													'Indicates if the `billing_cycle_anchor` should be reset when a threshold is reached. If true, `billing_cycle_anchor` will be updated to the date/time the threshold was last reached; otherwise, the value will remain unchanged.',
											},
										},
									},
									{ type: 'string', enum: [''] },
								],
							},
							collection_method: {
								type: 'string',
								description:
									'Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay the underlying subscription at the end of each billing cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically` on creation.',
								enum: ['charge_automatically', 'send_invoice'],
							},
							currency: {
								type: 'string',
								format: 'currency',
								description:
									'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
							},
							default_payment_method: {
								type: 'string',
								description:
									"ID of the default payment method for the subscription schedule. It must belong to the customer associated with the subscription schedule. If not set, invoices will use the default payment method in the customer's invoice settings.",
								maxLength: 5000,
							},
							default_tax_rates: {
								description:
									"A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will set the Subscription's [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates), which means they will be the Invoice's [`default_tax_rates`](https://docs.stripe.com/api/invoices/create#create_invoice-default_tax_rates) for any Invoices issued by the Subscription during this Phase.",
								anyOf: [
									{ type: 'array', items: { type: 'string', maxLength: 5000 } },
									{ type: 'string', enum: [''] },
								],
							},
							description: {
								description:
									'Subscription description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.',
								anyOf: [
									{ type: 'string', maxLength: 500 },
									{ type: 'string', enum: [''] },
								],
							},
							discounts: {
								description:
									"The coupons to redeem into discounts for the schedule phase. If not specified, inherits the discount from the subscription's customer. Pass an empty string to avoid inheriting any discounts.",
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
							duration: {
								type: 'object',
								description:
									'The number of intervals the phase should last. If set, `end_date` must not be set.',
								required: ['interval'],
								properties: {
									interval: {
										type: 'string',
										description:
											'Specifies phase duration. Either `day`, `week`, `month` or `year`.',
										enum: ['day', 'month', 'week', 'year'],
									},
									interval_count: {
										type: 'integer',
										description: 'The multiplier applied to the interval.',
									},
								},
							},
							end_date: {
								type: 'integer',
								format: 'unix-time',
								description:
									'The date at which this phase of the subscription schedule ends. If set, `duration` must not be set.',
							},
							invoice_settings: {
								type: 'object',
								description:
									'All invoices will be billed using the specified settings.',
								properties: {
									account_tax_ids: {
										description:
											'The account tax IDs associated with this phase of the subscription schedule. Will be set on invoices generated by this phase of the subscription schedule.',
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
									days_until_due: {
										type: 'integer',
										description:
											'Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `collection_method=charge_automatically`.',
									},
									description: {
										description:
											'An arbitrary string attached to the object. Often useful for displaying to users.',
										anyOf: [
											{ type: 'string', maxLength: 1500 },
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
												description:
													'Type of the account referenced in the request.',
												enum: ['account', 'self'],
											},
										},
									},
								},
							},
							items: {
								type: 'array',
								description:
									'List of configuration items, each with an attached price, to apply during this phase of the subscription schedule.',
								items: {
									type: 'object',
									properties: {
										billing_thresholds: {
											description:
												'Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.',
											anyOf: [
												{
													type: 'object',
													required: ['usage_gte'],
													properties: {
														usage_gte: {
															type: 'integer',
															description:
																'Number of units that meets the billing threshold to advance the subscription to a new billing period (e.g., it takes 10 $5 units to meet a $50 [monetary threshold](https://docs.stripe.com/api/subscriptions/update#update_subscription-billing_thresholds-amount_gte))',
														},
													},
												},
												{ type: 'string', enum: [''] },
											],
										},
										discounts: {
											description:
												'The coupons to redeem into discounts for the subscription item.',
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
										metadata: {
											type: 'object',
											description:
												"Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to a configuration item. Metadata on a configuration item will update the underlying subscription item's `metadata` when the phase is entered, adding new keys and replacing existing keys. Individual keys in the subscription item's `metadata` can be unset by posting an empty value to them in the configuration item's `metadata`. To unset all keys in the subscription item's `metadata`, update the subscription item directly or unset every key individually from the configuration item's `metadata`.",
											additionalProperties: { type: 'string' },
										},
										plan: {
											type: 'string',
											description:
												'The plan ID to subscribe to. You may specify the same ID in `plan` and `price`.',
											maxLength: 5000,
										},
										price: {
											type: 'string',
											description: 'The ID of the price object.',
											maxLength: 5000,
										},
										price_data: {
											type: 'object',
											description:
												'Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.',
											required: ['currency', 'product', 'recurring'],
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
											description:
												"Quantity for the given price. Can be set only if the price's `usage_type` is `licensed` and not `metered`.",
										},
										tax_rates: {
											description:
												'A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will override the [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates) on the Subscription. When updating, pass an empty string to remove previously-defined tax rates.',
											anyOf: [
												{
													type: 'array',
													items: { type: 'string', maxLength: 5000 },
												},
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
							},
							metadata: {
								type: 'object',
								description:
									"Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to a phase. Metadata on a schedule's phase will update the underlying subscription's `metadata` when the phase is entered, adding new keys and replacing existing keys in the subscription's `metadata`. Individual keys in the subscription's `metadata` can be unset by posting an empty value to them in the phase's `metadata`. To unset all keys in the subscription's `metadata`, update the subscription directly or unset every key individually from the phase's `metadata`.",
								additionalProperties: { type: 'string' },
							},
							on_behalf_of: {
								type: 'string',
								description:
									"The account on behalf of which to charge, for each of the associated subscription's invoices.",
							},
							proration_behavior: {
								type: 'string',
								description:
									"Controls whether the subscription schedule should create [prorations](https://docs.stripe.com/billing/subscriptions/prorations) when transitioning to this phase if there is a difference in billing configuration. It's different from the request-level [proration_behavior](https://docs.stripe.com/api/subscription_schedules/update#update_subscription_schedule-proration_behavior) parameter which controls what happens if the update request affects the billing configuration (item price, quantity, etc.) of the current phase.",
								enum: ['always_invoice', 'create_prorations', 'none'],
							},
							transfer_data: {
								type: 'object',
								description:
									"The data with which to automatically create a Transfer for each of the associated subscription's invoices.",
								required: ['destination'],
								properties: {
									amount_percent: {
										type: 'number',
										description:
											'A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination.',
									},
									destination: {
										type: 'string',
										description: 'ID of an existing, connected Stripe account.',
									},
								},
							},
							trial: {
								type: 'boolean',
								description:
									'If set to true the entire phase is counted as a trial and the customer will not be charged for any fees.',
							},
							trial_end: {
								type: 'integer',
								format: 'unix-time',
								description:
									'Sets the phase to trialing from the start date to this date. Must be before the phase end date, can not be combined with `trial`',
							},
						},
					},
				},
				start_date: {
					description:
						'When the subscription schedule starts. We recommend using `now` so that it starts the subscription immediately, and to avoid unexpected behavior due to request delays or clock skew resulting in a slightly backdated or postdated start. You can also use a Unix timestamp to backdate the subscription so that it starts on a past date, or set a future date for the subscription to start on.',
					anyOf: [
						{ type: 'integer', format: 'unix-time' },
						{ type: 'string', enum: ['now'], maxLength: 5000 },
					],
				},
			},
			required: [],
		},
		output: { $ref: 'subscription_schedule' },
		empty: false,
		bodyAlternatives: [],
	}),
	'subscriptionSchedules.get': () => ({
		id: 'subscriptionSchedules.get',
		method: 'GET',
		path: '/v1/subscription_schedules/{schedule}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['schedule', 'path', 'schedule'],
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
				schedule: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['schedule'],
		},
		output: { $ref: 'subscription_schedule' },
		empty: false,
		bodyAlternatives: [],
	}),
	'subscriptionSchedules.list': () => ({
		id: 'subscriptionSchedules.list',
		method: 'GET',
		path: '/v1/subscription_schedules',
		request: 'none',
		response: 'json',
		fields: [
			['canceled_at', 'query', 'canceled_at'],
			['completed_at', 'query', 'completed_at'],
			['created', 'query', 'created'],
			['customer', 'query', 'customer'],
			['customer_account', 'query', 'customer_account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['released_at', 'query', 'released_at'],
			['scheduled', 'query', 'scheduled'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				canceled_at: {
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
						'Only return subscription schedules that were created canceled the given date interval.',
				},
				completed_at: {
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
						'Only return subscription schedules that completed during the given date interval.',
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
						'Only return subscription schedules that were created during the given date interval.',
				},
				customer: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return subscription schedules for the given customer. The response will not include subscription schedules for customers with a test clock attached if this parameter is not set.',
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return subscription schedules for the given account.',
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
				released_at: {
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
						'Only return subscription schedules that were released during the given date interval.',
				},
				scheduled: {
					type: 'boolean',
					description:
						'Only return subscription schedules that have not started yet.',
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
				data: { type: 'array', items: { $ref: 'subscription_schedule' } },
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
					pattern: '^/v1/subscription_schedules',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'subscriptionSchedules.release': () => ({
		id: 'subscriptionSchedules.release',
		method: 'POST',
		path: '/v1/subscription_schedules/{schedule}/release',
		request: 'form',
		response: 'json',
		fields: [
			['schedule', 'path', 'schedule'],
			['expand', 'body', 'expand'],
			['preserve_cancel_date', 'body', 'preserve_cancel_date'],
		],
		input: {
			type: 'object',
			properties: {
				schedule: {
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
				preserve_cancel_date: {
					type: 'boolean',
					description:
						'Keep any cancellation on the subscription that the schedule has set',
				},
			},
			required: ['schedule'],
		},
		output: { $ref: 'subscription_schedule' },
		empty: false,
		bodyAlternatives: [],
	}),
};
