// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData3: Record<string, () => unknown> = {
	'checkout.sessions.create': () => ({
		id: 'checkout.sessions.create',
		method: 'POST',
		path: '/v1/checkout/sessions',
		request: 'form',
		response: 'json',
		fields: [
			['adaptive_pricing', 'body', 'adaptive_pricing'],
			['after_expiration', 'body', 'after_expiration'],
			['allow_promotion_codes', 'body', 'allow_promotion_codes'],
			['allowed_payment_method_types', 'body', 'allowed_payment_method_types'],
			['automatic_tax', 'body', 'automatic_tax'],
			['billing_address_collection', 'body', 'billing_address_collection'],
			['branding_settings', 'body', 'branding_settings'],
			['cancel_url', 'body', 'cancel_url'],
			['client_reference_id', 'body', 'client_reference_id'],
			['consent_collection', 'body', 'consent_collection'],
			['currency', 'body', 'currency'],
			['custom_fields', 'body', 'custom_fields'],
			['custom_text', 'body', 'custom_text'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['customer_creation', 'body', 'customer_creation'],
			['customer_email', 'body', 'customer_email'],
			['customer_update', 'body', 'customer_update'],
			['discounts', 'body', 'discounts'],
			[
				'excluded_payment_method_types',
				'body',
				'excluded_payment_method_types',
			],
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
			['integration_identifier', 'body', 'integration_identifier'],
			['invoice_creation', 'body', 'invoice_creation'],
			['line_items', 'body', 'line_items'],
			['locale', 'body', 'locale'],
			['managed_payments', 'body', 'managed_payments'],
			['metadata', 'body', 'metadata'],
			['mode', 'body', 'mode'],
			['name_collection', 'body', 'name_collection'],
			['optional_items', 'body', 'optional_items'],
			['origin_context', 'body', 'origin_context'],
			['payment_intent_data', 'body', 'payment_intent_data'],
			['payment_method_collection', 'body', 'payment_method_collection'],
			['payment_method_configuration', 'body', 'payment_method_configuration'],
			['payment_method_data', 'body', 'payment_method_data'],
			['payment_method_options', 'body', 'payment_method_options'],
			['permissions', 'body', 'permissions'],
			['phone_number_collection', 'body', 'phone_number_collection'],
			['redirect_on_completion', 'body', 'redirect_on_completion'],
			['return_url', 'body', 'return_url'],
			['saved_payment_method_options', 'body', 'saved_payment_method_options'],
			['setup_intent_data', 'body', 'setup_intent_data'],
			['shipping_address_collection', 'body', 'shipping_address_collection'],
			['shipping_options', 'body', 'shipping_options'],
			['submit_type', 'body', 'submit_type'],
			['subscription_data', 'body', 'subscription_data'],
			['success_url', 'body', 'success_url'],
			['tax_id_collection', 'body', 'tax_id_collection'],
			['ui_mode', 'body', 'ui_mode'],
			['wallet_options', 'body', 'wallet_options'],
		],
		input: {
			type: 'object',
			properties: {
				adaptive_pricing: {
					type: 'object',
					description:
						'Settings for price localization with [Adaptive Pricing](https://docs.stripe.com/payments/checkout/adaptive-pricing).',
					properties: {
						enabled: {
							type: 'boolean',
							description:
								'If set to `true`, Adaptive Pricing is available on [eligible sessions](https://docs.stripe.com/payments/currencies/localize-prices/adaptive-pricing?payment-ui=stripe-hosted#restrictions). Defaults to your [dashboard setting](https://dashboard.stripe.com/settings/adaptive-pricing).',
						},
					},
				},
				after_expiration: {
					type: 'object',
					description:
						"Configure actions after a Checkout Session has expired. You can't set this parameter if `ui_mode` is `elements`.",
					properties: {
						recovery: {
							type: 'object',
							description:
								'Configure a Checkout Session that can be used to recover an expired session.',
							required: ['enabled'],
							properties: {
								allow_promotion_codes: {
									type: 'boolean',
									description:
										'Enables user redeemable promotion codes on the recovered Checkout Sessions. Defaults to `false`',
								},
								enabled: {
									type: 'boolean',
									description:
										'If `true`, a recovery URL will be generated to recover this Checkout Session if it expires before a successful transaction is completed. It will be attached to the Checkout Session object upon expiration.',
								},
							},
						},
					},
				},
				allow_promotion_codes: {
					type: 'boolean',
					description: 'Enables user redeemable promotion codes.',
				},
				allowed_payment_method_types: {
					type: 'array',
					description:
						'A list of the types of payment methods (e.g., `card`) this Checkout Session can accept. Unlike `payment_method_types`, this acts as a filter on the dynamically computed set of eligible payment methods rather than an explicit static list. Only payment methods that are both dynamically eligible and present in this list will be offered to the customer.',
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
				},
				automatic_tax: {
					type: 'object',
					description:
						'Settings for automatic tax lookup for this session and resulting payments, invoices, and subscriptions.',
					required: ['enabled'],
					properties: {
						address_collection_precision: {
							type: 'string',
							description:
								"Controls how much address information Checkout collects when [automatic_tax](https://stripe.com/docs/api/checkout/sessions/object#checkout_session_object-automatic_tax-enabled) is enabled. Defaults to `full`, which collects the address fields needed for the most accurate tax calculation. Set to `minimal` to collect only the fields required for tax in the buyer's country, accepting potentially less precise tax calculation in exchange for a streamlined form. Only honored when `automatic_tax.enabled` is `true`, `billing_address_collection` is `auto`, the resolved tax address source is the...",
							enum: ['full', 'minimal'],
						},
						enabled: {
							type: 'boolean',
							description:
								"Set to `true` to [calculate tax automatically](https://docs.stripe.com/tax) using the customer's location. Enabling this parameter causes Checkout to collect any billing address information necessary for tax calculation.",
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
						"Specify whether Checkout should collect the customer's billing address. Defaults to `auto`.",
					enum: ['auto', 'required'],
				},
				branding_settings: {
					type: 'object',
					description:
						'The branding settings for the Checkout Session. This parameter is not allowed if ui_mode is `elements`.',
					properties: {
						background_color: {
							description:
								'A hex color value starting with `#` representing the background color for the Checkout Session.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						border_style: {
							type: 'string',
							description: 'The border style for the Checkout Session.',
							enum: ['', 'pill', 'rectangular', 'rounded'],
						},
						button_color: {
							description:
								'A hex color value starting with `#` representing the button color for the Checkout Session.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						display_name: {
							type: 'string',
							description:
								'A string to override the business name shown on the Checkout Session. This only shows at the top of the Checkout page, and your business name still appears in terms, receipts, and other places.',
							maxLength: 5000,
						},
						font_family: {
							type: 'string',
							description:
								'The font family for the Checkout Session corresponding to one of the [supported font families](https://docs.stripe.com/payments/checkout/customization/appearance?payment-ui=stripe-hosted#font-compatibility).',
							enum: [
								'',
								'be_vietnam_pro',
								'bitter',
								'chakra_petch',
								'default',
								'hahmlet',
								'inconsolata',
								'inter',
								'lato',
								'lora',
								'm_plus_1_code',
								'montserrat',
								'noto_sans',
								'noto_sans_jp',
								'noto_serif',
								'nunito',
								'open_sans',
								'pridi',
								'pt_sans',
								'pt_serif',
								'raleway',
								'roboto',
								'roboto_slab',
								'source_sans_pro',
								'titillium_web',
								'ubuntu_mono',
								'zen_maru_gothic',
							],
						},
						icon: {
							type: 'object',
							description:
								'The icon for the Checkout Session. For best results, use a square image.',
							required: ['type'],
							properties: {
								file: {
									type: 'string',
									description:
										'The ID of a [File upload](https://stripe.com/docs/api/files) representing the icon. Purpose must be `business_icon`. Required if `type` is `file` and disallowed otherwise.',
								},
								type: {
									type: 'string',
									description:
										'The type of image for the icon. Must be one of `file` or `url`.',
									enum: ['file', 'url'],
								},
								url: {
									type: 'string',
									description:
										'The URL of the image. Required if `type` is `url` and disallowed otherwise.',
								},
							},
						},
						logo: {
							type: 'object',
							description: 'The logo for the Checkout Session.',
							required: ['type'],
							properties: {
								file: {
									type: 'string',
									description:
										'The ID of a [File upload](https://stripe.com/docs/api/files) representing the logo. Purpose must be `business_logo`. Required if `type` is `file` and disallowed otherwise.',
								},
								type: {
									type: 'string',
									description:
										'The type of image for the logo. Must be one of `file` or `url`.',
									enum: ['file', 'url'],
								},
								url: {
									type: 'string',
									description:
										'The URL of the image. Required if `type` is `url` and disallowed otherwise.',
								},
							},
						},
					},
				},
				cancel_url: {
					type: 'string',
					description:
						'If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment and return to your website. This parameter is not allowed if ui_mode is `embedded_page` or `elements`.',
				},
				client_reference_id: {
					type: 'string',
					description:
						'A unique string to reference the Checkout Session. This can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
					maxLength: 200,
				},
				consent_collection: {
					type: 'object',
					description:
						'Configure fields for the Checkout Session to gather active consent from customers.',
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
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies). Required in `setup` mode when `allowed_payment_method_types` is not set.',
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
				customer: {
					type: 'string',
					description:
						"ID of an existing Customer, if one exists. In `payment` mode, the customer’s most recently saved card payment method will be used to prefill the email, name, card details, and billing address on the Checkout page. In `subscription` mode, the customer’s [default payment method](https://docs.stripe.com/api/customers/update#update_customer-invoice_settings-default_payment_method) will be used if it’s a card, otherwise the most recently saved card will be used. A valid billing address, billing name and billing email are required on the payment method for Checkout to prefill the customer's card...",
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description:
						'ID of an existing Account, if one exists. Has the same behavior as `customer`.',
					maxLength: 5000,
				},
				customer_creation: {
					type: 'string',
					description:
						"Configure whether a Checkout Session creates a [Customer](https://docs.stripe.com/api/customers) during Session confirmation. When a Customer is not created, you can still retrieve email, address, and other customer data entered in Checkout with [customer_details](https://docs.stripe.com/api/checkout/sessions/object#checkout_session_object-customer_details). Sessions that don't create Customers instead are grouped by [guest customers](https://docs.stripe.com/payments/checkout/guest-customers) in the Dashboard. Promotion codes limited to first time customers will return invalid for these...",
					enum: ['always', 'if_required'],
				},
				customer_email: {
					type: 'string',
					description:
						'If provided, this value will be used when the Customer object is created. If not provided, customers will be asked to enter their email address. Use this parameter to prefill customer data if you already have an email on file. To access information about the customer once a session is complete, use the `customer` field.',
					maxLength: 800,
				},
				customer_update: {
					type: 'object',
					description:
						'Controls what fields on Customer can be updated by the Checkout Session. Can only be provided when `customer` is provided.',
					properties: {
						address: {
							type: 'string',
							description:
								'Describes whether Checkout saves the billing address onto `customer.address`. To always collect a full billing address, use `billing_address_collection`. Defaults to `never`.',
							enum: ['auto', 'never'],
						},
						name: {
							type: 'string',
							description:
								'Describes whether Checkout saves the name onto `customer.name`. Defaults to `never`.',
							enum: ['auto', 'never'],
						},
						shipping: {
							type: 'string',
							description:
								'Describes whether Checkout saves shipping information onto `customer.shipping`. To collect shipping information, use `shipping_address_collection`. Defaults to `never`.',
							enum: ['auto', 'never'],
						},
					},
				},
				discounts: {
					type: 'array',
					description:
						'The coupon or promotion code to apply to this Session. Currently, only up to one may be specified.',
					items: {
						type: 'object',
						properties: {
							coupon: {
								type: 'string',
								description: 'The ID of the coupon to apply to this Session.',
								maxLength: 5000,
							},
							promotion_code: {
								type: 'string',
								description:
									'The ID of a promotion code to apply to this Session.',
								maxLength: 5000,
							},
						},
					},
				},
				excluded_payment_method_types: {
					type: 'array',
					description:
						'A list of the types of payment methods (e.g., `card`) that should be excluded from this Checkout Session. This should only be used when payment methods for this Checkout Session are managed through the [Stripe Dashboard](https://dashboard.stripe.com/settings/payment_methods).',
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
				expires_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'The Epoch time in seconds at which the Checkout Session will expire. It can be anywhere from 30 minutes to 24 hours after Checkout Session creation. By default, this value is 24 hours from creation.',
				},
				integration_identifier: {
					type: 'string',
					description:
						'The integration identifier for this Checkout Session. Multiple Checkout Sessions can have the same integration identifier.',
					maxLength: 200,
				},
				invoice_creation: {
					type: 'object',
					description:
						'Generate a post-purchase Invoice for one-time payments.',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description: 'Set to `true` to enable invoice creation.',
						},
						invoice_data: {
							type: 'object',
							description:
								'Parameters passed when creating invoices for payment-mode Checkout Sessions.',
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
									type: 'object',
									description:
										'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
									additionalProperties: { type: 'string' },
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
						'A list of items the customer is purchasing. Use this parameter to pass one-time or recurring [Prices](https://docs.stripe.com/api/prices). The parameter is required for `payment` and `subscription` mode. For `payment` mode, there is a maximum of 100 line items, however it is recommended to consolidate line items if there are more than a few dozen. For `subscription` mode, there is a maximum of 20 line items with recurring Prices and 20 line items with one-time Prices. Line items with one-time Prices will be on the initial invoice only.',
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
											'Set to true if the quantity can be adjusted to any non-negative integer.',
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
							metadata: {
								type: 'object',
								description:
									'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
								additionalProperties: { type: 'string' },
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
								type: 'array',
								description:
									'The [tax rates](https://docs.stripe.com/api/tax_rates) which apply to this line item.',
								items: { type: 'string', maxLength: 5000 },
							},
						},
					},
				},
				locale: {
					type: 'string',
					description:
						"The IETF language tag of the locale Checkout is displayed in. If blank or `auto`, the browser's locale is used.",
					enum: [
						'auto',
						'bg',
						'cs',
						'da',
						'de',
						'el',
						'en',
						'en-GB',
						'es',
						'es-419',
						'et',
						'fi',
						'fil',
						'fr',
						'fr-CA',
						'hi-IN',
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
				managed_payments: {
					type: 'object',
					description:
						'Settings for Managed Payments for this Checkout Session and resulting [PaymentIntents](https://docs.stripe.com/api/payment_intents/object), [Invoices](https://docs.stripe.com/api/invoices/object), and [Subscriptions](https://docs.stripe.com/api/subscriptions/object).',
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
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				mode: {
					type: 'string',
					description:
						'The mode of the Checkout Session. Pass `subscription` if the Checkout Session includes at least one recurring item.',
					enum: ['payment', 'setup', 'subscription'],
				},
				name_collection: {
					type: 'object',
					description:
						"Controls name collection settings for the session. You can configure Checkout to collect your customers' business names, individual names, or both. Each name field can be either required or optional. If a [Customer](https://docs.stripe.com/api/customers) is created or provided, the names can be saved to the Customer object as well.",
					properties: {
						business: {
							type: 'object',
							description:
								"Controls settings applied for collecting the customer's business name on the session.",
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description:
										'Enable business name collection on the Checkout Session. Defaults to `false`.',
								},
								optional: {
									type: 'boolean',
									description:
										'Whether the customer is required to provide a business name before completing the Checkout Session. Defaults to `false`.',
								},
							},
						},
						individual: {
							type: 'object',
							description:
								"Controls settings applied for collecting the customer's individual name on the session.",
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description:
										'Enable individual name collection on the Checkout Session. Defaults to `false`.',
								},
								optional: {
									type: 'boolean',
									description:
										'Whether the customer is required to provide their name before completing the Checkout Session. Defaults to `false`.',
								},
							},
						},
					},
				},
				optional_items: {
					type: 'array',
					description:
						'A list of optional items the customer can add to their order at checkout. Use this parameter to pass one-time or recurring [Prices](https://docs.stripe.com/api/prices). There is a maximum of 10 optional items allowed on a Checkout Session, and the existing limits on the number of line items allowed on a Checkout Session apply to the combined number of line items and optional items. For `payment` mode, there is a maximum of 100 combined line items and optional items, however it is recommended to consolidate items if there are more than a few dozen. For `subscription` mode, there is a...',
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
											'The maximum quantity of this item the customer can purchase. By default this value is 99. You can specify a value up to 999999.',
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
				origin_context: {
					type: 'string',
					description:
						"Where the user is coming from. This informs the optimizations that are applied to the session. You can't set this parameter if `ui_mode` is `elements`.",
					enum: ['mobile_app', 'web'],
				},
				payment_intent_data: {
					type: 'object',
					description:
						'A subset of parameters to be passed to PaymentIntent creation for Checkout Sessions in `payment` mode.',
					properties: {
						application_fee_amount: {
							type: 'integer',
							description:
								"The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. The amount of the application fee collected will be capped at the total amount captured. For more information, see the PaymentIntents [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
						},
						capture_method: {
							type: 'string',
							description:
								"Controls when the funds will be captured from the customer's account.",
							enum: ['automatic', 'automatic_async', 'manual'],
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
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
							additionalProperties: { type: 'string' },
						},
						on_behalf_of: {
							type: 'string',
							description:
								'The Stripe account ID for which these funds are intended. For details, see the PaymentIntents [use case for connected accounts](https://docs.stripe.com/docs/payments/connected-accounts).',
						},
						receipt_email: {
							type: 'string',
							description:
								'Email address that the receipt for the resulting payment will be sent to. If `receipt_email` is specified for a payment in live mode, a receipt will be sent regardless of your [email settings](https://dashboard.stripe.com/account/emails).',
							maxLength: 5000,
						},
						setup_future_usage: {
							type: 'string',
							description:
								'Indicates that you intend to [make future payments](https://docs.stripe.com/payments/payment-intents#future-usage) with the payment method collected by this Checkout Session. When setting this to `on_session`, Checkout will show a notice to the customer that their payment details will be saved. When setting this to `off_session`, Checkout will show a notice to the customer that their payment details will be saved and used for future payments. If a Customer has been provided or Checkout creates a new Customer, Checkout will attach the payment method to the Customer. If Checkout does not...',
							enum: ['off_session', 'on_session'],
						},
						shipping: {
							type: 'object',
							description: 'Shipping information for this payment.',
							required: ['address', 'name'],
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
						transfer_data: {
							type: 'object',
							description:
								'The parameters used to automatically create a Transfer when the payment succeeds. For more information, see the PaymentIntents [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).',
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
						transfer_group: {
							type: 'string',
							description:
								'A string that identifies the resulting payment as part of a group. See the PaymentIntents [use case for connected accounts](https://docs.stripe.com/connect/separate-charges-and-transfers) for details.',
						},
					},
				},
				payment_method_collection: {
					type: 'string',
					description:
						"Specify whether Checkout should collect a payment method. When set to `if_required`, Checkout will not collect a payment method when the total due for the session is 0. This may occur if the Checkout Session includes a free trial or a discount. Can only be set in `subscription` mode. Defaults to `always`. If you'd like information on how to collect a payment method outside of Checkout, read the guide on configuring [subscriptions with a free trial](https://docs.stripe.com/payments/checkout/free-trials).",
					enum: ['always', 'if_required'],
				},
				payment_method_configuration: {
					type: 'string',
					description:
						'The ID of the payment method configuration to use with this Checkout session.',
					maxLength: 100,
				},
				payment_method_data: {
					type: 'object',
					description:
						'This parameter allows you to set some attributes on the payment method created during a Checkout session.',
					properties: {
						allow_redisplay: {
							type: 'string',
							description:
								'Allow redisplay will be set on the payment method on confirmation and indicates whether this payment method can be shown again to the customer in a checkout flow. Only set this field if you wish to override the allow_redisplay value determined by Checkout.',
							enum: ['always', 'limited', 'unspecified'],
						},
					},
				},
				payment_method_options: {
					type: 'object',
					description: 'Payment-method-specific configuration.',
					properties: {
						acss_debit: {
							type: 'object',
							description:
								"contains details about the ACSS Debit payment method options. You can't set this parameter if `ui_mode` is `elements`.",
							properties: {
								currency: {
									type: 'string',
									description:
										'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies). This is only accepted for Checkout Sessions in `setup` mode.',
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
												'List of Stripe products where this mandate can be selected automatically. Only usable in `setup` mode.',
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
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session', 'on_session'],
								},
								target_date: {
									type: 'string',
									description:
										"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
									maxLength: 5000,
								},
								verification_method: {
									type: 'string',
									description: 'Verification method for the intent',
									enum: ['automatic', 'instant', 'microdeposits'],
								},
							},
						},
						affirm: {
							type: 'object',
							description:
								'contains details about the Affirm payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						afterpay_clearpay: {
							type: 'object',
							description:
								'contains details about the Afterpay Clearpay payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						alipay: {
							type: 'object',
							description:
								'contains details about the Alipay payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						alma: {
							type: 'object',
							description:
								'contains details about the Alma payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
							},
						},
						amazon_pay: {
							type: 'object',
							description:
								'contains details about the AmazonPay payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session'],
								},
							},
						},
						au_becs_debit: {
							type: 'object',
							description:
								'contains details about the AU Becs Debit payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
								target_date: {
									type: 'string',
									description:
										"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
									maxLength: 5000,
								},
							},
						},
						bacs_debit: {
							type: 'object',
							description:
								'contains details about the Bacs Debit payment method options.',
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
									enum: ['none', 'off_session', 'on_session'],
								},
								target_date: {
									type: 'string',
									description:
										"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
									maxLength: 5000,
								},
							},
						},
						bancontact: {
							type: 'object',
							description:
								'contains details about the Bancontact payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session'],
								},
							},
						},
						billie: {
							type: 'object',
							description:
								'contains details about the Billie payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
							},
						},
						blik: {
							type: 'object',
							description:
								'contains details about the BLIK payment method options.',
							properties: {
								mandate_options: {
									type: 'object',
									description: 'Additional fields for Mandate creation',
									properties: {
										expires_at: {
											type: 'integer',
											format: 'unix-time',
											description:
												'Date when the mandate expires and no further payments will be charged. If not provided, the mandate will be set to be indefinite.',
										},
									},
								},
								setup_future_usage: {
									type: 'string',
									enum: ['', 'none', 'off_session'],
								},
							},
						},
						boleto: {
							type: 'object',
							description:
								'contains details about the Boleto payment method options.',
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
									enum: ['none', 'off_session', 'on_session'],
								},
							},
						},
						card: {
							type: 'object',
							description:
								'contains details about the Card payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								installments: {
									type: 'object',
									description: 'Installment options for card payments',
									properties: {
										enabled: {
											type: 'boolean',
											description:
												'Setting to true enables installments for this Checkout Session. Setting to false will prevent any installment plan from applying to a payment.',
										},
									},
								},
								request_extended_authorization: {
									type: 'string',
									description:
										'Request ability to [capture beyond the standard authorization validity window](https://docs.stripe.com/payments/extended-authorization) for this CheckoutSession.',
									enum: ['if_available', 'never'],
								},
								request_incremental_authorization: {
									type: 'string',
									description:
										'Request ability to [increment the authorization](https://docs.stripe.com/payments/incremental-authorization) for this CheckoutSession.',
									enum: ['if_available', 'never'],
								},
								request_multicapture: {
									type: 'string',
									description:
										'Request ability to make [multiple captures](https://docs.stripe.com/payments/multicapture) for this CheckoutSession.',
									enum: ['if_available', 'never'],
								},
								request_overcapture: {
									type: 'string',
									description:
										'Request ability to [overcapture](https://docs.stripe.com/payments/overcapture) for this CheckoutSession.',
									enum: ['if_available', 'never'],
								},
								request_three_d_secure: {
									type: 'string',
									description:
										'We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. If not provided, this value defaults to `automatic`. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.',
									enum: ['any', 'automatic', 'challenge'],
								},
								restrictions: {
									type: 'object',
									description:
										"Restrictions to apply to the card payment method. For example, you can block specific card brands. You can't set this parameter if `ui_mode` is `elements`.",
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
										funding_types_blocked: {
											type: 'array',
											description:
												'Card funding types to block for this Checkout Session. Supported values are `credit`, `debit`, and `prepaid`.',
											items: {
												type: 'string',
												enum: ['credit', 'debit', 'prepaid'],
											},
										},
									},
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['off_session', 'on_session'],
								},
								statement_descriptor_suffix_kana: {
									type: 'string',
									description:
										'Provides information about a card payment that customers see on their statements. Concatenated with the Kana prefix (shortened Kana descriptor) or Kana statement descriptor that’s set on the account to form the complete statement descriptor. Maximum 22 characters. On card statements, the *concatenation* of both prefix and suffix (including separators) will appear truncated to 22 characters.',
									maxLength: 22,
								},
								statement_descriptor_suffix_kanji: {
									type: 'string',
									description:
										'Provides information about a card payment that customers see on their statements. Concatenated with the Kanji prefix (shortened Kanji descriptor) or Kanji statement descriptor that’s set on the account to form the complete statement descriptor. Maximum 17 characters. On card statements, the *concatenation* of both prefix and suffix (including separators) will appear truncated to 17 characters.',
									maxLength: 17,
								},
							},
						},
						cashapp: {
							type: 'object',
							description:
								'contains details about the Cashapp Pay payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session', 'on_session'],
								},
							},
						},
						crypto: {
							type: 'object',
							description:
								'contains details about the Crypto payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						customer_balance: {
							type: 'object',
							description:
								'contains details about the Customer Balance payment method options.',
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
												'The list of bank transfer types that this PaymentIntent is allowed to use for funding.',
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
						demo_pay: {
							type: 'object',
							description:
								'contains details about the DemoPay payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session'],
								},
							},
						},
						eps: {
							type: 'object',
							description:
								'contains details about the EPS payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						fpx: {
							type: 'object',
							description:
								'contains details about the FPX payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						giropay: {
							type: 'object',
							description:
								'contains details about the Giropay payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						grabpay: {
							type: 'object',
							description:
								'contains details about the Grabpay payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						ideal: {
							type: 'object',
							description:
								'contains details about the Ideal payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						kakao_pay: {
							type: 'object',
							description:
								'contains details about the Kakao Pay payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session'],
								},
							},
						},
						klarna: {
							type: 'object',
							description:
								'contains details about the Klarna payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
								subscriptions: {
									description:
										'Subscription details if the Checkout Session sets up a future subscription.',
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
						konbini: {
							type: 'object',
							description:
								'contains details about the Konbini payment method options.',
							properties: {
								expires_after_days: {
									type: 'integer',
									description:
										'The number of calendar days (between 1 and 60) after which Konbini payment instructions will expire. For example, if a PaymentIntent is confirmed with Konbini and `expires_after_days` set to 2 on Monday JST, the instructions will expire on Wednesday 23:59:59 JST. Defaults to 3 days.',
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						kr_card: {
							type: 'object',
							description:
								'contains details about the Korean card payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session'],
								},
							},
						},
						link: {
							type: 'object',
							description:
								'contains details about the Link payment method options (Link is also known as Onelink in the UK).',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session'],
								},
							},
						},
						mobilepay: {
							type: 'object',
							description:
								'contains details about the Mobilepay payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						multibanco: {
							type: 'object',
							description:
								'contains details about the Multibanco payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						naver_pay: {
							type: 'object',
							description:
								'contains details about the Naver Pay payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session'],
								},
							},
						},
						oxxo: {
							type: 'object',
							description:
								'contains details about the OXXO payment method options.',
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
						p24: {
							type: 'object',
							description:
								'contains details about the P24 payment method options.',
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
						pay_by_bank: {
							type: 'object',
							description:
								'contains details about the Pay By Bank payment method options.',
							properties: {},
						},
						payco: {
							type: 'object',
							description:
								'contains details about the PAYCO payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						paynow: {
							type: 'object',
							description:
								'contains details about the PayNow payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						paypal: {
							type: 'object',
							description:
								'contains details about the PayPal payment method options.',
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
						payto: {
							type: 'object',
							description:
								'contains details about the PayTo payment method options.',
							properties: {
								mandate_options: {
									type: 'object',
									description: 'Additional fields for Mandate creation',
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
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session'],
								},
							},
						},
						pix: {
							type: 'object',
							description:
								'contains details about the Pix payment method options.',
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
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session'],
								},
							},
						},
						revolut_pay: {
							type: 'object',
							description:
								'contains details about the RevolutPay payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session'],
								},
							},
						},
						samsung_pay: {
							type: 'object',
							description:
								'contains details about the Samsung Pay payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						satispay: {
							type: 'object',
							description:
								'contains details about the Satispay payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
							},
						},
						scalapay: {
							type: 'object',
							description:
								'contains details about the Scalapay payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
							},
						},
						sepa_debit: {
							type: 'object',
							description:
								'contains details about the Sepa Debit payment method options.',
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
									enum: ['none', 'off_session', 'on_session'],
								},
								target_date: {
									type: 'string',
									description:
										"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
									maxLength: 5000,
								},
							},
						},
						sequra: {
							type: 'object',
							description:
								'contains details about the SeQura payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
							},
						},
						sofort: {
							type: 'object',
							description:
								'contains details about the Sofort payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						sunbit: {
							type: 'object',
							description:
								'contains details about the Sunbit payment method options.',
							properties: {
								capture_method: {
									type: 'string',
									description:
										"Controls when the funds will be captured from the customer's account.",
									enum: ['manual'],
								},
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none'],
								},
							},
						},
						swish: {
							type: 'object',
							description:
								'contains details about the Swish payment method options.',
							properties: {
								reference: {
									type: 'string',
									description:
										'The order reference that will be displayed to customers in the Swish application. Defaults to the `id` of the Payment Intent.',
									maxLength: 5000,
								},
							},
						},
						twint: {
							type: 'object',
							description:
								'contains details about the TWINT payment method options.',
							properties: {
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session'],
								},
							},
						},
						upi: {
							type: 'object',
							description:
								'contains details about the UPI payment method options.',
							properties: {
								mandate_options: {
									type: 'object',
									description: 'Additional fields for Mandate creation',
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
								'contains details about the Us Bank Account payment method options.',
							properties: {
								financial_connections: {
									type: 'object',
									description:
										'Additional fields for Financial Connections Session creation',
									properties: {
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
								setup_future_usage: {
									type: 'string',
									description:
										"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
									enum: ['none', 'off_session', 'on_session'],
								},
								target_date: {
									type: 'string',
									description:
										"Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
									maxLength: 5000,
								},
								verification_method: {
									type: 'string',
									description: 'Verification method for the intent',
									enum: ['automatic', 'instant'],
								},
							},
						},
						wechat_pay: {
							type: 'object',
							description:
								'contains details about the WeChat Pay payment method options.',
							required: ['client'],
							properties: {
								app_id: {
									type: 'string',
									description:
										'The app ID registered with WeChat Pay. Only required when client is ios or android.',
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
					},
				},
				permissions: {
					type: 'object',
					description:
						'This property is used to set up permissions for various actions (for example, update) on the CheckoutSession object. Can only be set when creating `embedded_page` or `elements` sessions. For specific permissions, please refer to their dedicated subsections, such as `permissions.update_shipping_details`.',
					properties: {
						update_shipping_details: {
							type: 'string',
							description:
								'Determines which entity is allowed to update the shipping details. Default is `client_only`. Stripe Checkout client will automatically update the shipping details. If set to `server_only`, only your server is allowed to update the shipping details. This parameter is only supported when `ui_mode=elements`.',
							enum: ['client_only', 'server_only'],
						},
					},
				},
				phone_number_collection: {
					type: 'object',
					description:
						'Controls phone number collection settings for the session. We recommend that you review your privacy policy and check with your legal contacts before using this feature. Learn more about [collecting phone numbers with Checkout](https://docs.stripe.com/payments/checkout/phone-numbers).',
					required: ['enabled'],
					properties: {
						enabled: {
							type: 'boolean',
							description:
								'Set to `true` to enable phone number collection. Can only be set in `payment` and `subscription` mode.',
						},
					},
				},
				redirect_on_completion: {
					type: 'string',
					description:
						'This parameter applies to `ui_mode: embedded_page`. Learn more about the [redirect behavior](https://docs.stripe.com/payments/checkout/custom-success-page?payment-ui=embedded-form) of embedded sessions. Defaults to `always`.',
					enum: ['always', 'if_required', 'never'],
				},
				return_url: {
					type: 'string',
					description:
						"The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site. This parameter is required if `ui_mode` is `embedded_page` or `elements` and redirect-based payment methods are enabled on the session.",
				},
				saved_payment_method_options: {
					type: 'object',
					description:
						'Controls saved payment method settings for the session. Only available in `payment` and `subscription` mode.',
					properties: {
						allow_redisplay_filters: {
							type: 'array',
							description:
								'Uses the `allow_redisplay` value of each saved payment method to filter the set presented to a returning customer. By default, only saved payment methods with ’allow_redisplay: ‘always’ are shown in Checkout.',
							items: {
								type: 'string',
								enum: ['always', 'limited', 'unspecified'],
							},
						},
						payment_method_remove: {
							type: 'string',
							description:
								'Enable customers to choose if they wish to remove their saved payment methods. Disabled by default.',
							enum: ['disabled', 'enabled'],
						},
						payment_method_save: {
							type: 'string',
							description:
								'Enable customers to choose if they wish to save their payment method for future use. Disabled by default.',
							enum: ['disabled', 'enabled'],
						},
					},
				},
				setup_intent_data: {
					type: 'object',
					description:
						'A subset of parameters to be passed to SetupIntent creation for Checkout Sessions in `setup` mode.',
					properties: {
						description: {
							type: 'string',
							description:
								'An arbitrary string attached to the object. Often useful for displaying to users.',
							maxLength: 1000,
						},
						metadata: {
							type: 'object',
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
							additionalProperties: { type: 'string' },
						},
						on_behalf_of: {
							type: 'string',
							description:
								'The Stripe account for which the setup is intended.',
						},
					},
				},
				shipping_address_collection: {
					type: 'object',
					description:
						'When set, provides configuration for Checkout to collect a shipping address from a customer.',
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
						'The shipping rate options to apply to this Session. Up to a maximum of 5.',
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
				},
				submit_type: {
					type: 'string',
					description:
						"Describes the type of transaction being performed by Checkout in order to customize relevant text on the page, such as the submit button. `submit_type` can only be specified on Checkout Sessions in `payment` or `subscription` mode. If blank or `auto`, `pay` is used. You can't set this parameter if `ui_mode` is `elements`.",
					enum: ['auto', 'book', 'donate', 'pay', 'subscribe'],
				},
				subscription_data: {
					type: 'object',
					description:
						'A subset of parameters to be passed to subscription creation for Checkout Sessions in `subscription` mode.',
					properties: {
						application_fee_percent: {
							type: 'number',
							description:
								"A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. To use an application fee percent, the request must be made on behalf of another account, using the `Stripe-Account` header or an OAuth key. For more information, see the application fees [documentation](https://stripe.com/docs/connect/subscriptions#collecting-fees-on-subscriptions).",
						},
						billing_cycle_anchor: {
							type: 'integer',
							format: 'unix-time',
							description:
								"A future timestamp to anchor the subscription's billing cycle for new subscriptions.",
						},
						billing_cycle_anchor_config: {
							type: 'object',
							description:
								"Configures when the subscription schedule's billing cycle anchors to a specific day of the week or month.",
							required: ['day_of_month'],
							properties: {
								day_of_month: {
									type: 'integer',
									description:
										'The day of the month the anchor should be. Ranges from 1 to 31.',
								},
								hour: {
									type: 'integer',
									description:
										'The hour of the day the anchor should be. Ranges from 0 to 23.',
								},
								minute: {
									type: 'integer',
									description:
										'The minute of the hour the anchor should be. Ranges from 0 to 59.',
								},
								month: {
									type: 'integer',
									description:
										'The month to start full cycle periods. Ranges from 1 to 12.',
								},
								second: {
									type: 'integer',
									description:
										'The second of the minute the anchor should be. Ranges from 0 to 59.',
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
						default_tax_rates: {
							type: 'array',
							description:
								'The tax rates that will apply to any subscription item that does not have `tax_rates` set. Invoices created will have their `default_tax_rates` populated from the subscription.',
							items: { type: 'string', maxLength: 5000 },
						},
						description: {
							type: 'string',
							description:
								"The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in the [customer portal](https://docs.stripe.com/customer-management).",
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
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
							additionalProperties: { type: 'string' },
						},
						on_behalf_of: {
							type: 'string',
							description:
								"The account on behalf of which to charge, for each of the subscription's invoices.",
						},
						pending_invoice_item_interval: {
							type: 'object',
							description:
								'Specifies an interval for how often to bill for any pending invoice items. It is analogous to calling [Create an invoice](https://docs.stripe.com/api#create_invoice) for the given subscription at the specified interval.',
							required: ['interval'],
							properties: {
								interval: {
									type: 'string',
									description:
										'Specifies invoicing frequency. Either `day`, `week`, `month` or `year`.',
									enum: ['day', 'month', 'week', 'year'],
								},
								interval_count: {
									type: 'integer',
									description:
										'The number of intervals between invoices. For example, `interval=month` and `interval_count=3` bills every 3 months. Maximum of one year interval allowed (1 year, 12 months, or 52 weeks).',
								},
							},
						},
						proration_behavior: {
							type: 'string',
							description:
								'Determines how to handle prorations resulting from the `billing_cycle_anchor`. If no value is passed, the default is `create_prorations`.',
							enum: ['create_prorations', 'none'],
						},
						transfer_data: {
							type: 'object',
							description:
								"If specified, the funds from the subscription's invoices will be transferred to the destination and the ID of the resulting transfers will be found on the resulting charges.",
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
						trial_end: {
							type: 'integer',
							format: 'unix-time',
							description:
								'Unix timestamp representing the end of the trial period the customer will get before being charged for the first time. Has to be at least 48 hours in the future.',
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
				success_url: {
					type: 'string',
					description:
						"The URL to which Stripe should send customers when payment or setup is complete. This parameter is not allowed if ui_mode is `embedded_page` or `elements`. If you'd like to use information from the successful Checkout Session on your page, read the guide on [customizing your success page](https://docs.stripe.com/payments/checkout/custom-success-page).",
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
				ui_mode: {
					type: 'string',
					description: 'The UI mode of the Session. Defaults to `hosted_page`.',
					enum: ['elements', 'embedded_page', 'form', 'hosted_page'],
				},
				wallet_options: {
					type: 'object',
					description: 'Wallet-specific configuration.',
					properties: {
						link: {
							type: 'object',
							description:
								'contains details about the Link wallet options (Link is also known as Onelink in the UK).',
							properties: {
								display: {
									type: 'string',
									description:
										'Specifies whether Checkout should display Link as a payment option. By default, Checkout will display all the supported wallets that the Checkout Session was created with. This is the `auto` behavior, and it is the default choice.',
									enum: ['auto', 'never'],
								},
							},
						},
					},
				},
			},
			required: [],
		},
		output: { $ref: 'checkout.session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'checkout.sessions.expire': () => ({
		id: 'checkout.sessions.expire',
		method: 'POST',
		path: '/v1/checkout/sessions/{session}/expire',
		request: 'form',
		response: 'json',
		fields: [
			['session', 'path', 'session'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				session: {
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
			required: ['session'],
		},
		output: { $ref: 'checkout.session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'checkout.sessions.get': () => ({
		id: 'checkout.sessions.get',
		method: 'GET',
		path: '/v1/checkout/sessions/{session}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['session', 'path', 'session'],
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
				session: {
					type: 'string',
					maxLength: 66,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['session'],
		},
		output: { $ref: 'checkout.session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'checkout.sessions.list': () => ({
		id: 'checkout.sessions.list',
		method: 'GET',
		path: '/v1/checkout/sessions',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['customer', 'query', 'customer'],
			['customer_account', 'query', 'customer_account'],
			['customer_details', 'query', 'customer_details'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['payment_intent', 'query', 'payment_intent'],
			['payment_link', 'query', 'payment_link'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
			['subscription', 'query', 'subscription'],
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
						'Only return Checkout Sessions that were created during the given date interval.',
				},
				customer: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return the Checkout Sessions for the Customer specified.',
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return the Checkout Sessions for the Account specified.',
				},
				customer_details: {
					type: 'object',
					required: ['email'],
					properties: {
						email: {
							type: 'string',
							description: "Customer's email address.",
							maxLength: 800,
						},
					},
					description:
						'Only return the Checkout Sessions for the Customer details specified.',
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
						'Only return the Checkout Session for the PaymentIntent specified.',
				},
				payment_link: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return the Checkout Sessions for the Payment Link specified.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['complete', 'expired', 'open'],
					description:
						'Only return the Checkout Sessions matching the given status.',
				},
				subscription: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return the Checkout Session for the subscription specified.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'checkout.session' } },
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
	'checkout.sessions.listLineItems': () => ({
		id: 'checkout.sessions.listLineItems',
		method: 'GET',
		path: '/v1/checkout/sessions/{session}/line_items',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['session', 'path', 'session'],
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
				session: {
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
			required: ['session'],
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
};
