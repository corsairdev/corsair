// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData6: Record<string, () => unknown> = {
	'invoices.create': () => ({
		id: 'invoices.create',
		method: 'POST',
		path: '/v1/invoices',
		request: 'form',
		response: 'json',
		fields: [
			['account_tax_ids', 'body', 'account_tax_ids'],
			['application_fee_amount', 'body', 'application_fee_amount'],
			['auto_advance', 'body', 'auto_advance'],
			['automatic_tax', 'body', 'automatic_tax'],
			['automatically_finalizes_at', 'body', 'automatically_finalizes_at'],
			['collection_method', 'body', 'collection_method'],
			['currency', 'body', 'currency'],
			['custom_fields', 'body', 'custom_fields'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['days_until_due', 'body', 'days_until_due'],
			['default_payment_method', 'body', 'default_payment_method'],
			['default_source', 'body', 'default_source'],
			['default_tax_rates', 'body', 'default_tax_rates'],
			['description', 'body', 'description'],
			['discounts', 'body', 'discounts'],
			['due_date', 'body', 'due_date'],
			['effective_at', 'body', 'effective_at'],
			['expand', 'body', 'expand'],
			['footer', 'body', 'footer'],
			['from_invoice', 'body', 'from_invoice'],
			['issuer', 'body', 'issuer'],
			['metadata', 'body', 'metadata'],
			['number', 'body', 'number'],
			['on_behalf_of', 'body', 'on_behalf_of'],
			['payment_settings', 'body', 'payment_settings'],
			[
				'pending_invoice_items_behavior',
				'body',
				'pending_invoice_items_behavior',
			],
			['rendering', 'body', 'rendering'],
			['shipping_cost', 'body', 'shipping_cost'],
			['shipping_details', 'body', 'shipping_details'],
			['statement_descriptor', 'body', 'statement_descriptor'],
			['subscription', 'body', 'subscription'],
			['transfer_data', 'body', 'transfer_data'],
		],
		input: {
			type: 'object',
			properties: {
				account_tax_ids: {
					description:
						'The account tax IDs associated with the invoice. Only editable when the invoice is a draft.',
					anyOf: [
						{ type: 'array', items: { type: 'string', maxLength: 5000 } },
						{ type: 'string', enum: [''] },
					],
				},
				application_fee_amount: {
					type: 'integer',
					description:
						"A fee in cents (or local equivalent) that will be applied to the invoice and transferred to the application owner's Stripe account. The request must be made with an OAuth key or the Stripe-Account header in order to take an application fee. For more information, see the application fees [documentation](https://docs.stripe.com/billing/invoices/connect#collecting-fees).",
				},
				auto_advance: {
					type: 'boolean',
					description:
						"Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action. Defaults to false.",
				},
				automatic_tax: {
					type: 'object',
					description: 'Settings for automatic tax lookup for this invoice.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								'Whether Stripe automatically computes tax on this invoice. Note that incompatible invoice items (invoice items with manually specified [tax rates](https://docs.stripe.com/api/tax_rates), negative amounts, or `tax_behavior=unspecified`) cannot be added to automatic tax invoices.',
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
				automatically_finalizes_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						"The time when this invoice should be scheduled to finalize (up to 5 years in the future). The invoice is finalized at this time if it's still in draft state.",
				},
				collection_method: {
					type: 'string',
					description:
						'Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this invoice using the default source attached to the customer. When sending an invoice, Stripe will email this invoice to the customer with payment instructions. Defaults to `charge_automatically`.',
					enum: ['charge_automatically', 'send_invoice'],
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'The currency to create this invoice in. Defaults to that of `customer` if not specified.',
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
				customer: {
					type: 'string',
					description: 'The ID of the customer to bill.',
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description: 'The ID of the account to bill.',
					maxLength: 5000,
				},
				days_until_due: {
					type: 'integer',
					description:
						'The number of days from when the invoice is created until it is due. Valid only for invoices where `collection_method=send_invoice`.',
				},
				default_payment_method: {
					type: 'string',
					description:
						"ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. If not set, defaults to the subscription's default payment method, if any, or to the default payment method in the customer's invoice settings.",
					maxLength: 5000,
				},
				default_source: {
					type: 'string',
					description:
						"ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state. If not set, defaults to the subscription's default source, if any, or to the customer's default source.",
					maxLength: 5000,
				},
				default_tax_rates: {
					type: 'array',
					description:
						'The tax rates that will apply to any line item that does not have `tax_rates` set.',
					items: { type: 'string', maxLength: 5000 },
				},
				description: {
					type: 'string',
					description:
						"An arbitrary string attached to the object. Often useful for displaying to users. Referenced as 'memo' in the Dashboard.",
					maxLength: 1500,
				},
				discounts: {
					description:
						"The coupons and promotion codes to redeem into discounts for the invoice. If not specified, inherits the discount from the invoice's customer. Pass an empty string to avoid inheriting any discounts.",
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
				due_date: {
					type: 'integer',
					format: 'unix-time',
					description:
						'The date on which payment for this invoice is due. Valid only for invoices where `collection_method=send_invoice`.',
				},
				effective_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						"The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the invoice PDF and receipt.",
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				footer: {
					type: 'string',
					description: 'Footer to be displayed on the invoice.',
					maxLength: 5000,
				},
				from_invoice: {
					type: 'object',
					description:
						'Revise an existing invoice. The new invoice will be created in `status=draft`. See the [revision documentation](https://docs.stripe.com/invoicing/invoice-revisions) for more details.',
					required: ['action', 'invoice'],
					properties: {
						action: {
							type: 'string',
							description:
								"The relation between the new invoice and the original invoice. Currently, only 'revision' is permitted",
							enum: ['revision'],
							maxLength: 5000,
						},
						invoice: {
							type: 'string',
							description: 'The `id` of the invoice that will be cloned.',
							maxLength: 5000,
						},
					},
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
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				number: {
					type: 'string',
					description:
						'Set the number for this invoice. If no number is present then a number will be assigned automatically when the invoice is finalized. In many markets, regulations require invoices to be unique, sequential and / or gapless. You are responsible for ensuring this is true across all your different invoicing systems in the event that you edit the invoice number using our API. If you use only Stripe for your invoices and do not change invoice numbers, Stripe handles this aspect of compliance for you automatically.',
					maxLength: 26,
				},
				on_behalf_of: {
					type: 'string',
					description:
						'The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.',
				},
				payment_settings: {
					type: 'object',
					description:
						'Configuration settings for the PaymentIntent that is generated when the invoice is finalized.',
					properties: {
						default_mandate: {
							description:
								"ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's default_payment_method or default_source, if set.",
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						payment_method_options: {
							type: 'object',
							description:
								'Payment-method-specific configuration to provide to the invoice’s PaymentIntent.',
							properties: {
								acss_debit: {
									description:
										'If paying by `acss_debit`, this sub-hash contains details about the Canadian pre-authorized debit payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{
											type: 'object',
											properties: {
												mandate_options: {
													type: 'object',
													description: 'Additional fields for Mandate creation',
													properties: {
														transaction_type: {
															type: 'string',
															description: 'Transaction type of the mandate.',
															enum: ['business', 'personal'],
														},
													},
												},
												verification_method: {
													type: 'string',
													description: 'Verification method for the intent',
													enum: ['automatic', 'instant', 'microdeposits'],
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								bancontact: {
									description:
										'If paying by `bancontact`, this sub-hash contains details about the Bancontact payment method options to pass to the invoice’s PaymentIntent.',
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
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								billie: {
									description:
										'If paying by `billie`, this sub-hash contains details about the Billie payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{
											type: 'object',
											properties: {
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
																					description:
																						'Two-letter country code.',
																					maxLength: 5000,
																				},
																				line1: {
																					type: 'string',
																					description:
																						'Address line 1 (for example, street, PO Box, or company name).',
																					maxLength: 5000,
																				},
																				line2: {
																					type: 'string',
																					description:
																						'Address line 2 (for example, apartment, suite, unit, or building).',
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
																	description: 'VAT ID number.',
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
								blik: {
									description:
										'If paying by `blik`, this sub-hash contains details about the Blik payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{ type: 'object', properties: {} },
										{ type: 'string', enum: [''] },
									],
								},
								card: {
									description:
										'If paying by `card`, this sub-hash contains details about the Card payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{
											type: 'object',
											properties: {
												installments: {
													type: 'object',
													description:
														'Installment configuration for payments attempted on this invoice. For more information, see the [installments integration guide](https://docs.stripe.com/payments/installments).',
													properties: {
														enabled: {
															type: 'boolean',
															description:
																'Setting to true enables installments for this invoice. Setting to false will prevent any selected plan from applying to a payment.',
														},
														plan: {
															description:
																'The selected installment plan to use for this invoice.',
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
																			enum: [
																				'bonus',
																				'fixed_count',
																				'revolving',
																			],
																		},
																	},
																},
																{ type: 'string', enum: [''] },
															],
														},
													},
												},
												request_three_d_secure: {
													type: 'string',
													description:
														'We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.',
													enum: ['any', 'automatic', 'challenge'],
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								customer_balance: {
									description:
										'If paying by `customer_balance`, this sub-hash contains details about the Bank transfer payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{
											type: 'object',
											properties: {
												bank_transfer: {
													type: 'object',
													description:
														'Configuration for the bank transfer funding type, if the `funding_type` is set to `bank_transfer`.',
													properties: {
														eu_bank_transfer: {
															type: 'object',
															description:
																'Configuration for eu_bank_transfer funding type.',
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
														type: {
															type: 'string',
															description:
																'The bank transfer type that can be used for funding. Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.',
														},
													},
												},
												funding_type: {
													type: 'string',
													description:
														'The funding method type to be used when there are not enough funds in the customer balance. Permitted values include: `bank_transfer`.',
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								konbini: {
									description:
										'If paying by `konbini`, this sub-hash contains details about the Konbini payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{ type: 'object', properties: {} },
										{ type: 'string', enum: [''] },
									],
								},
								payto: {
									description:
										'If paying by `payto`, this sub-hash contains details about the PayTo payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{
											type: 'object',
											properties: {
												mandate_options: {
													type: 'object',
													description:
														'Additional fields for Mandate creation.',
													properties: {
														amount: {
															type: 'integer',
															description:
																"The maximum amount that can be collected in a single invoice. If you don't specify a maximum, then there is no limit.",
														},
														purpose: {
															type: 'string',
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
													},
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								pix: {
									description:
										'If paying by `pix`, this sub-hash contains details about the Pix payment method options to pass to the invoice’s PaymentIntent.',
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
														'The number of seconds after PaymentIntent confirmation when the Pix expires (between 60 and 1209600, inclusive). If unspecified, defaults to 14400 seconds (4 hours).',
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								sepa_debit: {
									description:
										'If paying by `sepa_debit`, this sub-hash contains details about the SEPA Direct Debit payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{ type: 'object', properties: {} },
										{ type: 'string', enum: [''] },
									],
								},
								upi: {
									description:
										'If paying by `upi`, this sub-hash contains details about the UPI payment method options to pass to the invoice’s PaymentIntent.',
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
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								us_bank_account: {
									description:
										'If paying by `us_bank_account`, this sub-hash contains details about the ACH direct debit payment method options to pass to the invoice’s PaymentIntent.',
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
													},
												},
												verification_method: {
													type: 'string',
													description: 'Verification method for the intent',
													enum: ['automatic', 'instant', 'microdeposits'],
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						payment_method_types: {
							description:
								'The list of payment method types (e.g. card) to provide to the invoice’s PaymentIntent. If not set, Stripe attempts to automatically determine the types to use by looking at the invoice’s default payment method, the subscription’s default payment method, the customer’s default payment method, and your [invoice template settings](https://dashboard.stripe.com/settings/billing/invoice).',
							anyOf: [
								{
									type: 'array',
									items: {
										type: 'string',
										enum: [
											'ach_credit_transfer',
											'ach_debit',
											'acss_debit',
											'affirm',
											'alipay',
											'amazon_pay',
											'au_becs_debit',
											'bacs_debit',
											'bancontact',
											'billie',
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
											'jp_credit_transfer',
											'kakao_pay',
											'klarna',
											'konbini',
											'kr_card',
											'link',
											'mb_way',
											'multibanco',
											'naver_pay',
											'nz_bank_account',
											'p24',
											'pay_by_bank',
											'payco',
											'paynow',
											'paypal',
											'payto',
											'pix',
											'promptpay',
											'revolut_pay',
											'satispay',
											'sepa_credit_transfer',
											'sepa_debit',
											'sequra',
											'sofort',
											'swish',
											'twint',
											'upi',
											'us_bank_account',
											'wechat_pay',
										],
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				pending_invoice_items_behavior: {
					type: 'string',
					description:
						'How to handle pending invoice items on invoice creation. Defaults to `exclude` if the parameter is omitted.',
					enum: ['exclude', 'include'],
				},
				rendering: {
					type: 'object',
					description:
						'The rendering-related settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.',
					properties: {
						amount_tax_display: {
							type: 'string',
							description:
								'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`. `include_inclusive_tax` will include inclusive tax (and exclude exclusive tax) in invoice PDF amounts. `exclude_tax` will exclude all tax (inclusive and exclusive alike) from invoice PDF amounts.',
							enum: ['', 'exclude_tax', 'include_inclusive_tax'],
						},
						pdf: {
							type: 'object',
							description: 'Invoice pdf rendering options',
							properties: {
								page_size: {
									type: 'string',
									description:
										'Page size for invoice PDF. Can be set to `a4`, `letter`, or `auto`. If set to `auto`, invoice PDF page size defaults to `a4` for customers with Japanese locale and `letter` for customers with other locales.',
									enum: ['a4', 'auto', 'letter'],
								},
							},
						},
						template: {
							type: 'string',
							description:
								'ID of the invoice rendering template to use for this invoice.',
							maxLength: 5000,
						},
						template_version: {
							description:
								'The specific version of invoice rendering template to use for this invoice.',
							anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
						},
					},
				},
				shipping_cost: {
					type: 'object',
					description: 'Settings for the cost of shipping for this invoice.',
					properties: {
						shipping_rate: {
							type: 'string',
							description: 'The ID of the shipping rate to use for this order.',
							maxLength: 5000,
						},
						shipping_rate_data: {
							type: 'object',
							description:
								'Parameters to create a new ad-hoc shipping rate for this order.',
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
									description:
										'The type of calculation to use on the shipping rate.',
									enum: ['fixed_amount'],
								},
							},
						},
					},
				},
				shipping_details: {
					type: 'object',
					description:
						'Shipping details for the invoice. The Invoice PDF will use the `shipping_details` value if it is set, otherwise the PDF will render the shipping address from the customer.',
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
				statement_descriptor: {
					type: 'string',
					description:
						"Extra information about a charge for the customer's credit card statement. It must contain at least one letter. If not specified and this invoice is part of a subscription, the default `statement_descriptor` will be set to the first subscription item's product's `statement_descriptor`.",
					maxLength: 22,
				},
				subscription: {
					type: 'string',
					description:
						"The ID of the subscription to invoice, if any. If set, the created invoice will only include pending invoice items for that subscription. The subscription's billing cycle and regular subscription events won't be affected.",
					maxLength: 5000,
				},
				transfer_data: {
					type: 'object',
					description:
						"If specified, the funds from the invoice will be transferred to the destination and the ID of the resulting transfer will be found on the invoice's charge.",
					required: ['destination'],
					properties: {
						amount: {
							type: 'integer',
							description:
								'The amount that will be transferred automatically when the invoice is paid. If no amount is set, the full amount is transferred.',
						},
						destination: {
							type: 'string',
							description: 'ID of an existing, connected Stripe account.',
						},
					},
				},
			},
			required: [],
		},
		output: { $ref: 'invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.createPreview': () => ({
		id: 'invoices.createPreview',
		method: 'POST',
		path: '/v1/invoices/create_preview',
		request: 'form',
		response: 'json',
		fields: [
			['automatic_tax', 'body', 'automatic_tax'],
			['currency', 'body', 'currency'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['customer_details', 'body', 'customer_details'],
			['discounts', 'body', 'discounts'],
			['expand', 'body', 'expand'],
			['invoice_items', 'body', 'invoice_items'],
			['issuer', 'body', 'issuer'],
			['on_behalf_of', 'body', 'on_behalf_of'],
			['preview_mode', 'body', 'preview_mode'],
			['schedule', 'body', 'schedule'],
			['schedule_details', 'body', 'schedule_details'],
			['subscription', 'body', 'subscription'],
			['subscription_details', 'body', 'subscription_details'],
		],
		input: {
			type: 'object',
			properties: {
				automatic_tax: {
					type: 'object',
					description:
						'Settings for automatic tax lookup for this invoice preview.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								'Whether Stripe automatically computes tax on this invoice. Note that incompatible invoice items (invoice items with manually specified [tax rates](https://docs.stripe.com/api/tax_rates), negative amounts, or `tax_behavior=unspecified`) cannot be added to automatic tax invoices.',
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
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'The currency to preview this invoice in. Defaults to that of `customer` if not specified.',
				},
				customer: {
					type: 'string',
					description:
						"The identifier of the customer whose upcoming invoice you're retrieving. If `automatic_tax` is enabled then one of `customer`, `customer_details`, `subscription`, or `schedule` must be set.",
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description:
						"The identifier of the account representing the customer whose upcoming invoice you're retrieving. If `automatic_tax` is enabled then one of `customer`, `customer_account`, `customer_details`, `subscription`, or `schedule` must be set.",
					maxLength: 5000,
				},
				customer_details: {
					type: 'object',
					description:
						'Details about the customer you want to invoice or overrides for an existing customer. If `automatic_tax` is enabled then one of `customer`, `customer_details`, `subscription`, or `schedule` must be set.',
					properties: {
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
													description:
														'City, district, suburb, town, or village.',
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
						tax: {
							type: 'object',
							description: 'Tax details about the customer.',
							properties: {
								ip_address: {
									description:
										'A recent IP address of the customer used for tax reporting and tax location inference. Stripe recommends updating the IP address when a new PaymentMethod is attached or the address field on the customer is updated. We recommend against updating this field more frequently since it could result in unexpected tax location/reporting outcomes.',
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						tax_exempt: {
							type: 'string',
							description:
								"The customer's tax exemption. One of `none`, `exempt`, or `reverse`.",
							enum: ['', 'exempt', 'none', 'reverse'],
						},
						tax_ids: {
							type: 'array',
							description: "The customer's tax IDs.",
							items: {
								type: 'object',
								required: ['type', 'value'],
								properties: {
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
									value: {
										type: 'string',
										description: 'Value of the tax ID.',
									},
								},
							},
						},
					},
				},
				discounts: {
					description:
						'The coupons to redeem into discounts for the invoice preview. If not specified, inherits the discount from the subscription or customer. This works for both coupons directly applied to an invoice and coupons applied to a subscription. Pass an empty string to avoid inheriting any discounts.',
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
				invoice_items: {
					type: 'array',
					description:
						'List of invoice items to add or update in the upcoming invoice preview (up to 250).',
					items: {
						type: 'object',
						properties: {
							amount: {
								type: 'integer',
								description:
									'The integer amount in cents (or local equivalent) of previewed invoice item.',
							},
							currency: {
								type: 'string',
								format: 'currency',
								description:
									'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies). Only applicable to new invoice items.',
							},
							description: {
								type: 'string',
								description:
									'An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.',
								maxLength: 5000,
							},
							discountable: {
								type: 'boolean',
								description:
									'Explicitly controls whether discounts apply to this invoice item. Defaults to true, except for negative invoice items.',
							},
							discounts: {
								description:
									'The coupons to redeem into discounts for the invoice item in the preview.',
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
							invoiceitem: {
								type: 'string',
								description:
									'The ID of the invoice item to update in preview. If not specified, a new invoice item will be added to the preview of the upcoming invoice.',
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
							period: {
								type: 'object',
								description:
									'The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.',
								required: ['end', 'start'],
								properties: {
									end: {
										type: 'integer',
										format: 'unix-time',
										description:
											'The end of the period, which must be greater than or equal to the start. This value is inclusive.',
									},
									start: {
										type: 'integer',
										format: 'unix-time',
										description:
											'The start of the period. This value is inclusive.',
									},
								},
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
									'Non-negative integer. The quantity of units for the invoice item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.',
							},
							quantity_decimal: {
								type: 'string',
								format: 'decimal',
								description:
									'Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.',
							},
							tax_behavior: {
								type: 'string',
								description:
									'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
								enum: ['exclusive', 'inclusive', 'unspecified'],
							},
							tax_code: {
								description:
									'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
								anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
							},
							tax_rates: {
								description:
									'The tax rates that apply to the item. When set, any `default_tax_rates` do not apply to this item.',
								anyOf: [
									{ type: 'array', items: { type: 'string', maxLength: 5000 } },
									{ type: 'string', enum: [''] },
								],
							},
							unit_amount: {
								type: 'integer',
								description:
									"The integer unit amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. This unit_amount will be multiplied by the quantity to get the full amount. If you want to apply a credit to the customer's account, pass a negative unit_amount.",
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
				on_behalf_of: {
					description:
						'The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.',
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
				preview_mode: {
					type: 'string',
					description:
						'Customizes the types of values to include when calculating the invoice. Defaults to `next` if unspecified.',
					enum: ['next', 'recurring'],
				},
				schedule: {
					type: 'string',
					description:
						"The identifier of the schedule whose upcoming invoice you'd like to retrieve. Cannot be used with subscription or subscription fields.",
					maxLength: 5000,
				},
				schedule_details: {
					type: 'object',
					description:
						'The schedule creation or modification params to apply as a preview. Cannot be used with `subscription` or `subscription_` prefixed fields.',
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
						end_behavior: {
							type: 'string',
							description:
								'Behavior of the subscription schedule and underlying subscription when it ends. Possible values are `release` or `cancel` with the default being `release`. `release` will end the subscription schedule and keep the underlying subscription running. `cancel` will end the subscription schedule and cancel the underlying subscription.',
							enum: ['cancel', 'release'],
						},
						pause_schedules: {
							description:
								'The subscription\'s pause behavior and optional resume behavior. You can provide one entry. Include its `key` to update an existing pause schedule. Omit `pause_schedules` to leave the existing schedule unchanged, or pass an empty string (`""`) to clear it.',
							anyOf: [
								{
									type: 'array',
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
												description:
													'Configuration for when and how the subscription resumes.',
												anyOf: [
													{
														type: 'object',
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
																		enum: [
																			'always_invoice',
																			'create_prorations',
																			'none',
																		],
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
								},
								{ type: 'string', enum: [''] },
							],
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
											{
												type: 'array',
												items: { type: 'string', maxLength: 5000 },
											},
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
										description:
											'The date at which this phase of the subscription schedule ends. If set, `duration` must not be set.',
										anyOf: [
											{ type: 'integer', format: 'unix-time' },
											{ type: 'string', enum: ['now'], maxLength: 5000 },
										],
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
											days_until_due: {
												type: 'integer',
												description:
													'Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `billing=charge_automatically`.',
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
									start_date: {
										description:
											'The date at which this phase of the subscription schedule starts or `now`. Must be set on the first phase. Prefer to specify `now` over an explicit timestamp when appropriate to avoid unexpected behavior due to request delays or clock skew resulting in the phase being slightly backdated or postdated.',
										anyOf: [
											{ type: 'integer', format: 'unix-time' },
											{ type: 'string', enum: ['now'], maxLength: 5000 },
										],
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
												description:
													'ID of an existing, connected Stripe account.',
											},
										},
									},
									trial: {
										type: 'boolean',
										description:
											'If set to true the entire phase is counted as a trial and the customer will not be charged for any fees.',
									},
									trial_end: {
										description:
											'Sets the phase to trialing from the start date to this date. Must be within the phase. When previewing an update, if combined with `trial=true`, it must match the phase end date.',
										anyOf: [
											{ type: 'integer', format: 'unix-time' },
											{ type: 'string', enum: ['now'], maxLength: 5000 },
										],
									},
								},
							},
						},
						proration_behavior: {
							type: 'string',
							description:
								'In cases where the `schedule_details` params update the currently active phase, specifies if and how to prorate at the time of the request.',
							enum: ['always_invoice', 'create_prorations', 'none'],
						},
					},
				},
				subscription: {
					type: 'string',
					description:
						"The identifier of the subscription for which you'd like to retrieve the upcoming invoice. If not provided, but a `subscription_details.items` is provided, you will preview creating a subscription with those items. If neither `subscription` nor `subscription_details.items` is provided, you will retrieve the next upcoming invoice from among the customer's subscriptions.",
					maxLength: 5000,
				},
				subscription_details: {
					type: 'object',
					description:
						'The subscription creation or modification params to apply as a preview. Cannot be used with `schedule` or `schedule_details` fields.',
					properties: {
						billing_cycle_anchor: {
							type: 'object',
							description:
								"For new subscriptions, a future timestamp to anchor the subscription's [billing cycle](https://docs.stripe.com/subscriptions/billing-cycle). This is used to determine the date of the first full invoice, and, for plans with `month` or `year` intervals, the day of the month for subsequent invoices. For existing subscriptions, the value can only be set to `now` or `unchanged`.",
							required: ['type'],
							properties: {
								timestamp: {
									type: 'integer',
									format: 'unix-time',
									description:
										"A timestamp to use as the subscription's billing cycle anchor. Only valid when `type` is `timestamp`.",
								},
								type: {
									type: 'string',
									description:
										"Determines how the subscription's billing cycle anchor behaves for the invoice preview.",
									enum: ['now', 'timestamp', 'unchanged'],
								},
							},
						},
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
						billing_schedules: {
							description: 'Sets the billing schedules for the subscription.',
							anyOf: [
								{
									type: 'array',
									items: {
										type: 'object',
										properties: {
											applies_to: {
												type: 'array',
												description:
													'Configure billing schedule differently for individual subscription items.',
												items: {
													type: 'object',
													required: ['type'],
													properties: {
														price: {
															type: 'string',
															description: 'The ID of the price object.',
															maxLength: 5000,
														},
														type: {
															type: 'string',
															description:
																'Controls which subscription items the billing schedule applies to.',
															enum: ['price'],
														},
													},
												},
											},
											bill_until: {
												type: 'object',
												description:
													'The end date for the billing schedule. You must not set this earlier than current period end for every applicable subscription item.',
												required: ['type'],
												properties: {
													duration: {
														type: 'object',
														description: 'Specifies the billing period.',
														required: ['interval'],
														properties: {
															interval: {
																type: 'string',
																description:
																	'Specifies billing duration. Either `day`, `week`, `month` or `year`.',
																enum: ['day', 'month', 'week', 'year'],
															},
															interval_count: {
																type: 'integer',
																description:
																	'The multiplier applied to the interval.',
															},
														},
													},
													timestamp: {
														type: 'integer',
														format: 'unix-time',
														description:
															'The end date of the billing schedule.',
													},
													type: {
														type: 'string',
														description:
															'Describes how the billing schedule will determine the end date. Either `duration` or `timestamp`.',
														enum: ['duration', 'timestamp'],
													},
												},
											},
											key: {
												type: 'string',
												description:
													'Specify a key for the billing schedule. Must be unique to this field, alphanumeric, and up to 200 characters. If not provided, a unique key will be generated.',
												maxLength: 200,
											},
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						cancel_at: {
							description:
								'A timestamp at which the subscription should cancel. If set to a date before the current period ends, this will cause a proration if prorations have been enabled using `proration_behavior`. If set during a future period, this will always cause a proration for that period.',
							anyOf: [
								{ type: 'integer', format: 'unix-time' },
								{ type: 'string', enum: [''] },
								{
									type: 'string',
									enum: [
										'max_billed_until',
										'max_period_end',
										'min_period_end',
									],
								},
							],
						},
						cancel_at_period_end: {
							type: 'boolean',
							description:
								'Indicate whether this subscription should cancel at the end of the current period (`current_period_end`). Defaults to `false`.',
						},
						cancel_now: {
							type: 'boolean',
							description:
								'This simulates the subscription being canceled or expired immediately.',
						},
						default_tax_rates: {
							description:
								'If provided, the invoice returned will preview updating or creating a subscription with these default tax rates. The default tax rates will apply to any line item that does not have `tax_rates` set.',
							anyOf: [
								{ type: 'array', items: { type: 'string', maxLength: 5000 } },
								{ type: 'string', enum: [''] },
							],
						},
						items: {
							type: 'array',
							description:
								'A list of up to 20 subscription items, each with an attached price.',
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
									clear_usage: {
										type: 'boolean',
										description:
											'Delete all usage for a given subscription item. You must pass this when deleting a usage records subscription item. `clear_usage` has no effect if the plan has a billing meter attached.',
									},
									current_trial: {
										type: 'object',
										description:
											'The trial offer to apply to this subscription item.',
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
									deleted: {
										type: 'boolean',
										description:
											'A flag that, if set to `true`, will delete the specified item.',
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
									id: {
										type: 'string',
										description:
											"Subscription item to update. If you omit `id`, the API adds a new subscription item rather than updating the existing one. See [Changing a subscription's price](https://docs.stripe.com/billing/subscriptions/change-price#changing).",
										maxLength: 5000,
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
									plan: {
										type: 'string',
										description: 'Plan ID for this item, as a string.',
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
									quantity: {
										type: 'integer',
										description: 'Quantity for this item.',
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
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
							anyOf: [
								{ type: 'object', additionalProperties: { type: 'string' } },
								{ type: 'string', enum: [''] },
							],
						},
						pause: {
							type: 'object',
							description:
								"Previews the invoice that would be generated when pausing the subscription. Passing an empty hash won't preview pausing and instead returns the next invoice. To receive a preview invoice, set `invoicing_behavior` to `invoice`. A preview isn't available if the `bill_for` options produce no billable amounts. `pending_invoice_item` never has a preview available because pausing wouldn't generate an invoice, and paused subscriptions don't generate invoices either.",
							properties: {
								bill_for: {
									type: 'object',
									description:
										'Controls what to bill for when pausing the subscription.',
									properties: {
										outstanding_usage_through: {
											type: 'object',
											description:
												'Controls when to bill for metered usage in the current period. Defaults to `{ type: "now" }`.',
											required: ['type'],
											properties: {
												type: {
													type: 'string',
													description:
														'When to bill metered usage in the current period.',
													enum: ['none', 'now'],
												},
											},
										},
										unused_time_from: {
											type: 'object',
											description:
												'Controls when to credit for unused time on licensed items. Defaults to `{ type: "now" }`.',
											required: ['type'],
											properties: {
												type: {
													type: 'string',
													description: 'When to credit for unused time.',
													enum: ['item_current_period_start', 'none', 'now'],
												},
											},
										},
									},
								},
								invoicing_behavior: {
									type: 'string',
									description:
										'Determines how to handle debits and credits when pausing. Defaults to `pending_invoice_item`.',
									enum: ['invoice', 'pending_invoice_item'],
								},
								type: {
									type: 'string',
									description:
										'The type of pause to apply. Defaults to `subscription`.',
									enum: ['subscription'],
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
								"If previewing an update to a subscription, and doing proration, `subscription_details.proration_date` forces the proration to be calculated as though the update was done at the specified time. The time given must be within the current subscription period and within the current phase of the schedule backing this subscription, if the schedule exists. If set, `subscription`, and one of `subscription_details.items`, or `subscription_details.trial_end` are required. Also, `subscription_details.proration_behavior` cannot be set to 'none'.",
						},
						resume_at: {
							type: 'string',
							description:
								'For paused subscriptions, setting `subscription_details.resume_at` to `now` will preview the invoice that will be generated if the subscription is resumed.',
							enum: ['now'],
							maxLength: 5000,
						},
						start_date: {
							type: 'integer',
							format: 'unix-time',
							description:
								'Date a subscription is intended to start (can be future or past).',
						},
						trial_end: {
							description:
								'If provided, the invoice returned will preview updating or creating a subscription with that trial end. If set, one of `subscription_details.items` or `subscription` is required.',
							anyOf: [
								{ type: 'string', enum: ['now'], maxLength: 5000 },
								{ type: 'integer', format: 'unix-time' },
							],
						},
					},
				},
			},
			required: [],
		},
		output: { $ref: 'invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.delete': () => ({
		id: 'invoices.delete',
		method: 'DELETE',
		path: '/v1/invoices/{invoice}',
		request: 'none',
		response: 'json',
		fields: [['invoice', 'path', 'invoice']],
		input: {
			type: 'object',
			properties: {
				invoice: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['invoice'],
		},
		output: { $ref: 'deleted_invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.finalizeInvoice': () => ({
		id: 'invoices.finalizeInvoice',
		method: 'POST',
		path: '/v1/invoices/{invoice}/finalize',
		request: 'form',
		response: 'json',
		fields: [
			['invoice', 'path', 'invoice'],
			['auto_advance', 'body', 'auto_advance'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				invoice: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				auto_advance: {
					type: 'boolean',
					description:
						"Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action.",
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['invoice'],
		},
		output: { $ref: 'invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.get': () => ({
		id: 'invoices.get',
		method: 'GET',
		path: '/v1/invoices/{invoice}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['invoice', 'path', 'invoice'],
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
				invoice: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['invoice'],
		},
		output: { $ref: 'invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.list': () => ({
		id: 'invoices.list',
		method: 'GET',
		path: '/v1/invoices',
		request: 'none',
		response: 'json',
		fields: [
			['collection_method', 'query', 'collection_method'],
			['created', 'query', 'created'],
			['customer', 'query', 'customer'],
			['customer_account', 'query', 'customer_account'],
			['due_date', 'query', 'due_date'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
			['subscription', 'query', 'subscription'],
		],
		input: {
			type: 'object',
			properties: {
				collection_method: {
					type: 'string',
					enum: ['charge_automatically', 'send_invoice'],
					description:
						'The collection method of the invoice to retrieve. Either `charge_automatically` or `send_invoice`.',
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
						'Only return invoices that were created during the given date interval.',
				},
				customer: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return invoices for the customer specified by this customer ID.',
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return invoices for the account representing the customer specified by this account ID.',
				},
				due_date: {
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
					enum: ['draft', 'open', 'paid', 'uncollectible', 'void'],
					description:
						'The status of the invoice, one of `draft`, `open`, `paid`, `uncollectible`, or `void`. [Learn more](https://docs.stripe.com/billing/invoices/workflow#workflow-overview)',
				},
				subscription: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return invoices for the subscription specified by this subscription ID.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'invoice' } },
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
					pattern: '^/v1/invoices',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.listLines': () => ({
		id: 'invoices.listLines',
		method: 'GET',
		path: '/v1/invoices/{invoice}/lines',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['invoice', 'path', 'invoice'],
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
				invoice: {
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
					items: { $ref: 'line_item' },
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
	'invoices.markUncollectible': () => ({
		id: 'invoices.markUncollectible',
		method: 'POST',
		path: '/v1/invoices/{invoice}/mark_uncollectible',
		request: 'form',
		response: 'json',
		fields: [
			['invoice', 'path', 'invoice'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				invoice: {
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
			required: ['invoice'],
		},
		output: { $ref: 'invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.pay': () => ({
		id: 'invoices.pay',
		method: 'POST',
		path: '/v1/invoices/{invoice}/pay',
		request: 'form',
		response: 'json',
		fields: [
			['invoice', 'path', 'invoice'],
			['expand', 'body', 'expand'],
			['forgive', 'body', 'forgive'],
			['mandate', 'body', 'mandate'],
			['off_session', 'body', 'off_session'],
			['paid_out_of_band', 'body', 'paid_out_of_band'],
			['payment_method', 'body', 'payment_method'],
			['source', 'body', 'source'],
		],
		input: {
			type: 'object',
			properties: {
				invoice: {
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
				forgive: {
					type: 'boolean',
					description:
						"In cases where the source used to pay the invoice has insufficient funds, passing `forgive=true` controls whether a charge should be attempted for the full amount available on the source, up to the amount to fully pay the invoice. This effectively forgives the difference between the amount available on the source and the amount due. Passing `forgive=false` will fail the charge if the source hasn't been pre-funded with the right amount. An example for this case is with ACH Credit Transfers and wires: if the amount wired is less than the amount due by a small amount, you might want to...",
				},
				mandate: {
					description:
						"ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the payment_method param or the invoice's default_payment_method or default_source, if set.",
					anyOf: [
						{ type: 'string', maxLength: 5000 },
						{ type: 'string', enum: [''] },
					],
				},
				off_session: {
					type: 'boolean',
					description:
						'Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to `true` (off-session).',
				},
				paid_out_of_band: {
					type: 'boolean',
					description:
						'Boolean representing whether an invoice is paid outside of Stripe. This will result in no charge being made. Defaults to `false`.',
				},
				payment_method: {
					type: 'string',
					description:
						'A PaymentMethod to be charged. The PaymentMethod must be the ID of a PaymentMethod belonging to the customer associated with the invoice being paid.',
					maxLength: 5000,
				},
				source: {
					type: 'string',
					description:
						'A payment source to be charged. The source must be the ID of a source belonging to the customer associated with the invoice being paid.',
					maxLength: 5000,
				},
			},
			required: ['invoice'],
		},
		output: { $ref: 'invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.removeLines': () => ({
		id: 'invoices.removeLines',
		method: 'POST',
		path: '/v1/invoices/{invoice}/remove_lines',
		request: 'form',
		response: 'json',
		fields: [
			['invoice', 'path', 'invoice'],
			['expand', 'body', 'expand'],
			['invoice_metadata', 'body', 'invoice_metadata'],
			['lines', 'body', 'lines'],
		],
		input: {
			type: 'object',
			properties: {
				invoice: {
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
				invoice_metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				lines: {
					type: 'array',
					description: 'The line items to remove.',
					items: {
						type: 'object',
						required: ['behavior', 'id'],
						properties: {
							behavior: {
								type: 'string',
								description:
									'Either `delete` or `unassign`. Deleted line items are permanently deleted. Unassigned line items can be reassigned to an invoice.',
								enum: ['delete', 'unassign'],
							},
							id: {
								type: 'string',
								description:
									'ID of an existing line item to remove from this invoice.',
								maxLength: 5000,
							},
						},
					},
				},
			},
			required: ['invoice', 'lines'],
		},
		output: { $ref: 'invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.search': () => ({
		id: 'invoices.search',
		method: 'GET',
		path: '/v1/invoices/search',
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
						'The search query string. See [search query language](https://docs.stripe.com/search#search-query-language) and the list of supported [query fields for invoices](https://docs.stripe.com/search#query-fields-for-invoices).',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'next_page', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'invoice' } },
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
	'invoices.sendInvoice': () => ({
		id: 'invoices.sendInvoice',
		method: 'POST',
		path: '/v1/invoices/{invoice}/send',
		request: 'form',
		response: 'json',
		fields: [
			['invoice', 'path', 'invoice'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				invoice: {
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
			required: ['invoice'],
		},
		output: { $ref: 'invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.update': () => ({
		id: 'invoices.update',
		method: 'POST',
		path: '/v1/invoices/{invoice}',
		request: 'form',
		response: 'json',
		fields: [
			['invoice', 'path', 'invoice'],
			['account_tax_ids', 'body', 'account_tax_ids'],
			['application_fee_amount', 'body', 'application_fee_amount'],
			['auto_advance', 'body', 'auto_advance'],
			['automatic_tax', 'body', 'automatic_tax'],
			['automatically_finalizes_at', 'body', 'automatically_finalizes_at'],
			['collection_method', 'body', 'collection_method'],
			['custom_fields', 'body', 'custom_fields'],
			['days_until_due', 'body', 'days_until_due'],
			['default_payment_method', 'body', 'default_payment_method'],
			['default_source', 'body', 'default_source'],
			['default_tax_rates', 'body', 'default_tax_rates'],
			['description', 'body', 'description'],
			['discounts', 'body', 'discounts'],
			['due_date', 'body', 'due_date'],
			['effective_at', 'body', 'effective_at'],
			['expand', 'body', 'expand'],
			['footer', 'body', 'footer'],
			['issuer', 'body', 'issuer'],
			['metadata', 'body', 'metadata'],
			['number', 'body', 'number'],
			['on_behalf_of', 'body', 'on_behalf_of'],
			['payment_settings', 'body', 'payment_settings'],
			['rendering', 'body', 'rendering'],
			['shipping_cost', 'body', 'shipping_cost'],
			['shipping_details', 'body', 'shipping_details'],
			['statement_descriptor', 'body', 'statement_descriptor'],
			['transfer_data', 'body', 'transfer_data'],
		],
		input: {
			type: 'object',
			properties: {
				invoice: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				account_tax_ids: {
					description:
						'The account tax IDs associated with the invoice. Only editable when the invoice is a draft.',
					anyOf: [
						{ type: 'array', items: { type: 'string', maxLength: 5000 } },
						{ type: 'string', enum: [''] },
					],
				},
				application_fee_amount: {
					type: 'integer',
					description:
						"A fee in cents (or local equivalent) that will be applied to the invoice and transferred to the application owner's Stripe account. The request must be made with an OAuth key or the Stripe-Account header in order to take an application fee. For more information, see the application fees [documentation](https://docs.stripe.com/billing/invoices/connect#collecting-fees).",
				},
				auto_advance: {
					type: 'boolean',
					description:
						'Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice.',
				},
				automatic_tax: {
					type: 'object',
					description: 'Settings for automatic tax lookup for this invoice.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								'Whether Stripe automatically computes tax on this invoice. Note that incompatible invoice items (invoice items with manually specified [tax rates](https://docs.stripe.com/api/tax_rates), negative amounts, or `tax_behavior=unspecified`) cannot be added to automatic tax invoices.',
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
				automatically_finalizes_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						"The time when this invoice should be scheduled to finalize (up to 5 years in the future). The invoice is finalized at this time if it's still in draft state. To turn off automatic finalization, set `auto_advance` to false.",
				},
				collection_method: {
					type: 'string',
					description:
						'Either `charge_automatically` or `send_invoice`. This field can be updated only on `draft` invoices.',
					enum: ['charge_automatically', 'send_invoice'],
				},
				custom_fields: {
					description:
						'A list of up to 4 custom fields to be displayed on the invoice. If a value for `custom_fields` is specified, the list specified will replace the existing custom field list on this invoice. Pass an empty string to remove previously-defined fields.',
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
						'The number of days from which the invoice is created until it is due. Only valid for invoices where `collection_method=send_invoice`. This field can only be updated on `draft` invoices.',
				},
				default_payment_method: {
					type: 'string',
					description:
						"ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. If not set, defaults to the subscription's default payment method, if any, or to the default payment method in the customer's invoice settings.",
					maxLength: 5000,
				},
				default_source: {
					description:
						"ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state. If not set, defaults to the subscription's default source, if any, or to the customer's default source.",
					anyOf: [
						{ type: 'string', maxLength: 5000 },
						{ type: 'string', enum: [''] },
					],
				},
				default_tax_rates: {
					description:
						'The tax rates that will apply to any line item that does not have `tax_rates` set. Pass an empty string to remove previously-defined tax rates.',
					anyOf: [
						{ type: 'array', items: { type: 'string', maxLength: 5000 } },
						{ type: 'string', enum: [''] },
					],
				},
				description: {
					type: 'string',
					description:
						"An arbitrary string attached to the object. Often useful for displaying to users. Referenced as 'memo' in the Dashboard.",
					maxLength: 1500,
				},
				discounts: {
					description:
						'The discounts that will apply to the invoice. Pass an empty string to remove previously-defined discounts.',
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
				due_date: {
					type: 'integer',
					format: 'unix-time',
					description:
						'The date on which payment for this invoice is due. Only valid for invoices where `collection_method=send_invoice`. This field can only be updated on `draft` invoices.',
				},
				effective_at: {
					description:
						"The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the invoice PDF and receipt.",
					anyOf: [
						{ type: 'integer', format: 'unix-time' },
						{ type: 'string', enum: [''] },
					],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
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
							description: 'Type of the account referenced in the request.',
							enum: ['account', 'self'],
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
				number: {
					description:
						'Set the number for this invoice. If no number is present then a number will be assigned automatically when the invoice is finalized. In many markets, regulations require invoices to be unique, sequential and / or gapless. You are responsible for ensuring this is true across all your different invoicing systems in the event that you edit the invoice number using our API. If you use only Stripe for your invoices and do not change invoice numbers, Stripe handles this aspect of compliance for you automatically.',
					anyOf: [
						{ type: 'string', maxLength: 26 },
						{ type: 'string', enum: [''] },
					],
				},
				on_behalf_of: {
					description:
						'The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.',
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
				payment_settings: {
					type: 'object',
					description:
						'Configuration settings for the PaymentIntent that is generated when the invoice is finalized.',
					properties: {
						default_mandate: {
							description:
								"ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's default_payment_method or default_source, if set.",
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						payment_method_options: {
							type: 'object',
							description:
								'Payment-method-specific configuration to provide to the invoice’s PaymentIntent.',
							properties: {
								acss_debit: {
									description:
										'If paying by `acss_debit`, this sub-hash contains details about the Canadian pre-authorized debit payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{
											type: 'object',
											properties: {
												mandate_options: {
													type: 'object',
													description: 'Additional fields for Mandate creation',
													properties: {
														transaction_type: {
															type: 'string',
															description: 'Transaction type of the mandate.',
															enum: ['business', 'personal'],
														},
													},
												},
												verification_method: {
													type: 'string',
													description: 'Verification method for the intent',
													enum: ['automatic', 'instant', 'microdeposits'],
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								bancontact: {
									description:
										'If paying by `bancontact`, this sub-hash contains details about the Bancontact payment method options to pass to the invoice’s PaymentIntent.',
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
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								billie: {
									description:
										'If paying by `billie`, this sub-hash contains details about the Billie payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{
											type: 'object',
											properties: {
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
																					description:
																						'Two-letter country code.',
																					maxLength: 5000,
																				},
																				line1: {
																					type: 'string',
																					description:
																						'Address line 1 (for example, street, PO Box, or company name).',
																					maxLength: 5000,
																				},
																				line2: {
																					type: 'string',
																					description:
																						'Address line 2 (for example, apartment, suite, unit, or building).',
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
																	description: 'VAT ID number.',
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
								blik: {
									description:
										'If paying by `blik`, this sub-hash contains details about the Blik payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{ type: 'object', properties: {} },
										{ type: 'string', enum: [''] },
									],
								},
								card: {
									description:
										'If paying by `card`, this sub-hash contains details about the Card payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{
											type: 'object',
											properties: {
												installments: {
													type: 'object',
													description:
														'Installment configuration for payments attempted on this invoice. For more information, see the [installments integration guide](https://docs.stripe.com/payments/installments).',
													properties: {
														enabled: {
															type: 'boolean',
															description:
																'Setting to true enables installments for this invoice. Setting to false will prevent any selected plan from applying to a payment.',
														},
														plan: {
															description:
																'The selected installment plan to use for this invoice.',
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
																			enum: [
																				'bonus',
																				'fixed_count',
																				'revolving',
																			],
																		},
																	},
																},
																{ type: 'string', enum: [''] },
															],
														},
													},
												},
												request_three_d_secure: {
													type: 'string',
													description:
														'We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.',
													enum: ['any', 'automatic', 'challenge'],
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								customer_balance: {
									description:
										'If paying by `customer_balance`, this sub-hash contains details about the Bank transfer payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{
											type: 'object',
											properties: {
												bank_transfer: {
													type: 'object',
													description:
														'Configuration for the bank transfer funding type, if the `funding_type` is set to `bank_transfer`.',
													properties: {
														eu_bank_transfer: {
															type: 'object',
															description:
																'Configuration for eu_bank_transfer funding type.',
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
														type: {
															type: 'string',
															description:
																'The bank transfer type that can be used for funding. Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.',
														},
													},
												},
												funding_type: {
													type: 'string',
													description:
														'The funding method type to be used when there are not enough funds in the customer balance. Permitted values include: `bank_transfer`.',
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								konbini: {
									description:
										'If paying by `konbini`, this sub-hash contains details about the Konbini payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{ type: 'object', properties: {} },
										{ type: 'string', enum: [''] },
									],
								},
								payto: {
									description:
										'If paying by `payto`, this sub-hash contains details about the PayTo payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{
											type: 'object',
											properties: {
												mandate_options: {
													type: 'object',
													description:
														'Additional fields for Mandate creation.',
													properties: {
														amount: {
															type: 'integer',
															description:
																"The maximum amount that can be collected in a single invoice. If you don't specify a maximum, then there is no limit.",
														},
														purpose: {
															type: 'string',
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
													},
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								pix: {
									description:
										'If paying by `pix`, this sub-hash contains details about the Pix payment method options to pass to the invoice’s PaymentIntent.',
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
														'The number of seconds after PaymentIntent confirmation when the Pix expires (between 60 and 1209600, inclusive). If unspecified, defaults to 14400 seconds (4 hours).',
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								sepa_debit: {
									description:
										'If paying by `sepa_debit`, this sub-hash contains details about the SEPA Direct Debit payment method options to pass to the invoice’s PaymentIntent.',
									anyOf: [
										{ type: 'object', properties: {} },
										{ type: 'string', enum: [''] },
									],
								},
								upi: {
									description:
										'If paying by `upi`, this sub-hash contains details about the UPI payment method options to pass to the invoice’s PaymentIntent.',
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
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								us_bank_account: {
									description:
										'If paying by `us_bank_account`, this sub-hash contains details about the ACH direct debit payment method options to pass to the invoice’s PaymentIntent.',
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
													},
												},
												verification_method: {
													type: 'string',
													description: 'Verification method for the intent',
													enum: ['automatic', 'instant', 'microdeposits'],
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						payment_method_types: {
							description:
								'The list of payment method types (e.g. card) to provide to the invoice’s PaymentIntent. If not set, Stripe attempts to automatically determine the types to use by looking at the invoice’s default payment method, the subscription’s default payment method, the customer’s default payment method, and your [invoice template settings](https://dashboard.stripe.com/settings/billing/invoice).',
							anyOf: [
								{
									type: 'array',
									items: {
										type: 'string',
										enum: [
											'ach_credit_transfer',
											'ach_debit',
											'acss_debit',
											'affirm',
											'alipay',
											'amazon_pay',
											'au_becs_debit',
											'bacs_debit',
											'bancontact',
											'billie',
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
											'jp_credit_transfer',
											'kakao_pay',
											'klarna',
											'konbini',
											'kr_card',
											'link',
											'mb_way',
											'multibanco',
											'naver_pay',
											'nz_bank_account',
											'p24',
											'pay_by_bank',
											'payco',
											'paynow',
											'paypal',
											'payto',
											'pix',
											'promptpay',
											'revolut_pay',
											'satispay',
											'sepa_credit_transfer',
											'sepa_debit',
											'sequra',
											'sofort',
											'swish',
											'twint',
											'upi',
											'us_bank_account',
											'wechat_pay',
										],
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				rendering: {
					type: 'object',
					description:
						'The rendering-related settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.',
					properties: {
						amount_tax_display: {
							type: 'string',
							description:
								'How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`. `include_inclusive_tax` will include inclusive tax (and exclude exclusive tax) in invoice PDF amounts. `exclude_tax` will exclude all tax (inclusive and exclusive alike) from invoice PDF amounts.',
							enum: ['', 'exclude_tax', 'include_inclusive_tax'],
						},
						pdf: {
							type: 'object',
							description: 'Invoice pdf rendering options',
							properties: {
								page_size: {
									type: 'string',
									description:
										'Page size for invoice PDF. Can be set to `a4`, `letter`, or `auto`. If set to `auto`, invoice PDF page size defaults to `a4` for customers with Japanese locale and `letter` for customers with other locales.',
									enum: ['a4', 'auto', 'letter'],
								},
							},
						},
						template: {
							type: 'string',
							description:
								'ID of the invoice rendering template to use for this invoice.',
							maxLength: 5000,
						},
						template_version: {
							description:
								'The specific version of invoice rendering template to use for this invoice.',
							anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
						},
					},
				},
				shipping_cost: {
					description: 'Settings for the cost of shipping for this invoice.',
					anyOf: [
						{
							type: 'object',
							properties: {
								shipping_rate: {
									type: 'string',
									description:
										'The ID of the shipping rate to use for this order.',
									maxLength: 5000,
								},
								shipping_rate_data: {
									type: 'object',
									description:
										'Parameters to create a new ad-hoc shipping rate for this order.',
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
											description:
												'The type of calculation to use on the shipping rate.',
											enum: ['fixed_amount'],
										},
									},
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				shipping_details: {
					description:
						'Shipping details for the invoice. The Invoice PDF will use the `shipping_details` value if it is set, otherwise the PDF will render the shipping address from the customer.',
					anyOf: [
						{
							type: 'object',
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
						{ type: 'string', enum: [''] },
					],
				},
				statement_descriptor: {
					type: 'string',
					description:
						"Extra information about a charge for the customer's credit card statement. It must contain at least one letter. If not specified and this invoice is part of a subscription, the default `statement_descriptor` will be set to the first subscription item's product's `statement_descriptor`.",
					maxLength: 22,
				},
				transfer_data: {
					description:
						"If specified, the funds from the invoice will be transferred to the destination and the ID of the resulting transfer will be found on the invoice's charge. This will be unset if you POST an empty value.",
					anyOf: [
						{
							type: 'object',
							required: ['destination'],
							properties: {
								amount: {
									type: 'integer',
									description:
										'The amount that will be transferred automatically when the invoice is paid. If no amount is set, the full amount is transferred.',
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
			required: ['invoice'],
		},
		output: { $ref: 'invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
};
