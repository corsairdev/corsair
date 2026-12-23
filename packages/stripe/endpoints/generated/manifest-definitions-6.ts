// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData6: Record<string, () => unknown> = {
	payment_intent_next_action: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			alipay_handle_redirect: {
				$ref: 'payment_intent_next_action_alipay_handle_redirect',
			},
			blik_authorize: { $ref: 'payment_intent_next_action_blik_authorize' },
			boleto_display_details: { $ref: 'payment_intent_next_action_boleto' },
			card_await_notification: {
				$ref: 'payment_intent_next_action_card_await_notification',
			},
			cashapp_handle_redirect_or_display_qr_code: {
				$ref: 'payment_intent_next_action_cashapp_handle_redirect_or_display_qr_code',
			},
			display_bank_transfer_instructions: {
				$ref: 'payment_intent_next_action_display_bank_transfer_instructions',
			},
			klarna_display_qr_code: {
				$ref: 'payment_intent_next_action_klarna_display_qr_code',
			},
			konbini_display_details: { $ref: 'payment_intent_next_action_konbini' },
			multibanco_display_details: {
				$ref: 'payment_intent_next_action_display_multibanco_details',
			},
			oxxo_display_details: {
				$ref: 'payment_intent_next_action_display_oxxo_details',
			},
			paynow_display_qr_code: {
				$ref: 'payment_intent_next_action_paynow_display_qr_code',
			},
			pix_display_qr_code: {
				$ref: 'payment_intent_next_action_pix_display_qr_code',
			},
			promptpay_display_qr_code: {
				$ref: 'payment_intent_next_action_promptpay_display_qr_code',
			},
			redirect_to_url: { $ref: 'payment_intent_next_action_redirect_to_url' },
			swish_handle_redirect_or_display_qr_code: {
				$ref: 'payment_intent_next_action_swish_handle_redirect_or_display_qr_code',
			},
			type: {
				type: 'string',
				description:
					'Type of the next action to perform. Refer to the other child attributes under `next_action` for available values. Examples include: `redirect_to_url`, `use_stripe_sdk`, `alipay_handle_redirect`, `oxxo_display_details`, or `verify_with_microdeposits`.',
				maxLength: 5000,
			},
			upi_handle_redirect_or_display_qr_code: {
				$ref: 'payment_intent_next_action_upi_handle_redirect_or_display_qr_code',
			},
			use_stripe_sdk: {
				type: 'object',
				description:
					'When confirming a PaymentIntent with Stripe.js, Stripe.js depends on the contents of this dictionary to invoke authentication flows. The shape of the contents is subject to change and is only intended to be used by Stripe.js.',
				additionalProperties: true,
			},
			verify_with_microdeposits: {
				$ref: 'payment_intent_next_action_verify_with_microdeposits',
			},
			wechat_pay_display_qr_code: {
				$ref: 'payment_intent_next_action_wechat_pay_display_qr_code',
			},
			wechat_pay_redirect_to_android_app: {
				$ref: 'payment_intent_next_action_wechat_pay_redirect_to_android_app',
			},
			wechat_pay_redirect_to_ios_app: {
				$ref: 'payment_intent_next_action_wechat_pay_redirect_to_ios_app',
			},
		},
	}),
	payment_intent_next_action_alipay_handle_redirect: () => ({
		type: 'object',
		description: '',
		required: ['native_data', 'native_url', 'return_url', 'url'],
		properties: {
			native_data: {
				type: 'string',
				nullable: true,
				description:
					'The native data to be used with Alipay SDK you must redirect your customer to in order to authenticate the payment in an Android App.',
				maxLength: 5000,
			},
			native_url: {
				type: 'string',
				nullable: true,
				description:
					'The native URL you must redirect your customer to in order to authenticate the payment in an iOS App.',
				maxLength: 5000,
			},
			return_url: {
				type: 'string',
				nullable: true,
				description:
					'If the customer does not exit their browser while authenticating, they will be redirected to this specified URL after completion.',
				maxLength: 5000,
			},
			url: {
				type: 'string',
				nullable: true,
				description:
					'The URL you must redirect your customer to in order to authenticate the payment.',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_blik_authorize: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_intent_next_action_boleto: () => ({
		type: 'object',
		description: '',
		required: ['expires_at', 'hosted_voucher_url', 'number', 'pdf'],
		properties: {
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'The timestamp after which the boleto expires.',
			},
			hosted_voucher_url: {
				type: 'string',
				nullable: true,
				description:
					'The URL to the hosted boleto voucher page, which allows customers to view the boleto voucher.',
				maxLength: 5000,
			},
			number: {
				type: 'string',
				nullable: true,
				description: 'The boleto number.',
				maxLength: 5000,
			},
			pdf: {
				type: 'string',
				nullable: true,
				description: 'The URL to the downloadable boleto voucher PDF.',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_card_await_notification: () => ({
		type: 'object',
		description: '',
		required: ['charge_attempt_at', 'customer_approval_required'],
		properties: {
			charge_attempt_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The time that payment will be attempted. If customer approval is required, they need to provide approval before this time.',
			},
			customer_approval_required: {
				type: 'boolean',
				nullable: true,
				description:
					'For payments greater than INR 15000, the customer must provide explicit approval of the payment with their bank. For payments of lower amount, no customer action is required.',
			},
		},
	}),
	payment_intent_next_action_cashapp_handle_redirect_or_display_qr_code:
		() => ({
			type: 'object',
			description: '',
			required: ['hosted_instructions_url', 'mobile_auth_url', 'qr_code'],
			properties: {
				hosted_instructions_url: {
					type: 'string',
					description:
						'The URL to the hosted Cash App Pay instructions page, which allows customers to view the QR code, and supports QR code refreshing on expiration.',
					maxLength: 5000,
				},
				mobile_auth_url: {
					type: 'string',
					description: 'The url for mobile redirect based auth',
					maxLength: 5000,
				},
				qr_code: { $ref: 'payment_intent_next_action_cashapp_qr_code' },
			},
		}),
	payment_intent_next_action_cashapp_qr_code: () => ({
		type: 'object',
		description: '',
		required: ['expires_at', 'image_url_png', 'image_url_svg'],
		properties: {
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'The date (unix timestamp) when the QR code expires.',
			},
			image_url_png: {
				type: 'string',
				description: 'The image_url_png string used to render QR code',
				maxLength: 5000,
			},
			image_url_svg: {
				type: 'string',
				description: 'The image_url_svg string used to render QR code',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_display_bank_transfer_instructions: () => ({
		type: 'object',
		description: '',
		required: [
			'amount_remaining',
			'currency',
			'hosted_instructions_url',
			'reference',
			'type',
		],
		properties: {
			amount_remaining: {
				type: 'integer',
				nullable: true,
				description:
					'The remaining amount that needs to be transferred to complete the payment.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				nullable: true,
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			financial_addresses: {
				type: 'array',
				description:
					'A list of financial addresses that can be used to fund the customer balance',
				items: { $ref: 'funding_instructions_bank_transfer_financial_address' },
			},
			hosted_instructions_url: {
				type: 'string',
				nullable: true,
				description:
					'A link to a hosted page that guides your customer through completing the transfer.',
				maxLength: 5000,
			},
			reference: {
				type: 'string',
				nullable: true,
				description:
					'A string identifying this payment. Instruct your customer to include this code in the reference or memo field of their bank transfer.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description: 'Type of bank transfer',
				enum: [
					'eu_bank_transfer',
					'gb_bank_transfer',
					'jp_bank_transfer',
					'mx_bank_transfer',
					'us_bank_transfer',
				],
			},
		},
	}),
	payment_intent_next_action_display_multibanco_details: () => ({
		type: 'object',
		description: '',
		required: ['entity', 'expires_at', 'hosted_voucher_url', 'reference'],
		properties: {
			entity: {
				type: 'string',
				nullable: true,
				description: 'Entity number associated with this Multibanco payment.',
				maxLength: 5000,
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'The timestamp at which the Multibanco voucher expires.',
			},
			hosted_voucher_url: {
				type: 'string',
				nullable: true,
				description:
					'The URL for the hosted Multibanco voucher page, which allows customers to view a Multibanco voucher.',
				maxLength: 5000,
			},
			reference: {
				type: 'string',
				nullable: true,
				description:
					'Reference number associated with this Multibanco payment.',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_display_oxxo_details: () => ({
		type: 'object',
		description: '',
		required: ['expires_after', 'hosted_voucher_url', 'number'],
		properties: {
			expires_after: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'The timestamp after which the OXXO voucher expires.',
			},
			hosted_voucher_url: {
				type: 'string',
				nullable: true,
				description:
					'The URL for the hosted OXXO voucher page, which allows customers to view and print an OXXO voucher.',
				maxLength: 5000,
			},
			number: {
				type: 'string',
				nullable: true,
				description: 'OXXO reference number.',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_klarna_display_qr_code: () => ({
		type: 'object',
		description: '',
		required: ['data', 'expires_at', 'image_url_png', 'image_url_svg'],
		properties: {
			data: {
				type: 'string',
				description: 'The data being used to generate QR code',
				maxLength: 5000,
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'The timestamp at which the QR code expires.',
			},
			image_url_png: {
				type: 'string',
				description: 'The image_url_png string used to render QR code',
				maxLength: 5000,
			},
			image_url_svg: {
				type: 'string',
				description: 'The image_url_svg string used to render QR code',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_konbini: () => ({
		type: 'object',
		description: '',
		required: ['expires_at', 'hosted_voucher_url', 'stores'],
		properties: {
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The timestamp at which the pending Konbini payment expires.',
			},
			hosted_voucher_url: {
				type: 'string',
				nullable: true,
				description:
					'The URL for the Konbini payment instructions page, which allows customers to view and print a Konbini voucher.',
				maxLength: 5000,
			},
			stores: { $ref: 'payment_intent_next_action_konbini_stores' },
		},
	}),
	payment_intent_next_action_konbini_familymart: () => ({
		type: 'object',
		description: '',
		required: ['payment_code'],
		properties: {
			confirmation_number: {
				type: 'string',
				description: 'The confirmation number.',
				maxLength: 5000,
			},
			payment_code: {
				type: 'string',
				description: 'The payment code.',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_konbini_lawson: () => ({
		type: 'object',
		description: '',
		required: ['payment_code'],
		properties: {
			confirmation_number: {
				type: 'string',
				description: 'The confirmation number.',
				maxLength: 5000,
			},
			payment_code: {
				type: 'string',
				description: 'The payment code.',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_konbini_ministop: () => ({
		type: 'object',
		description: '',
		required: ['payment_code'],
		properties: {
			confirmation_number: {
				type: 'string',
				description: 'The confirmation number.',
				maxLength: 5000,
			},
			payment_code: {
				type: 'string',
				description: 'The payment code.',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_konbini_seicomart: () => ({
		type: 'object',
		description: '',
		required: ['payment_code'],
		properties: {
			confirmation_number: {
				type: 'string',
				description: 'The confirmation number.',
				maxLength: 5000,
			},
			payment_code: {
				type: 'string',
				description: 'The payment code.',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_konbini_stores: () => ({
		type: 'object',
		description: '',
		required: ['familymart', 'lawson', 'ministop', 'seicomart'],
		properties: {
			familymart: {
				nullable: true,
				description: 'FamilyMart instruction details.',
				anyOf: [{ $ref: 'payment_intent_next_action_konbini_familymart' }],
			},
			lawson: {
				nullable: true,
				description: 'Lawson instruction details.',
				anyOf: [{ $ref: 'payment_intent_next_action_konbini_lawson' }],
			},
			ministop: {
				nullable: true,
				description: 'Ministop instruction details.',
				anyOf: [{ $ref: 'payment_intent_next_action_konbini_ministop' }],
			},
			seicomart: {
				nullable: true,
				description: 'Seicomart instruction details.',
				anyOf: [{ $ref: 'payment_intent_next_action_konbini_seicomart' }],
			},
		},
	}),
	payment_intent_next_action_paynow_display_qr_code: () => ({
		type: 'object',
		description: '',
		required: [
			'data',
			'hosted_instructions_url',
			'image_url_png',
			'image_url_svg',
		],
		properties: {
			data: {
				type: 'string',
				description:
					'The raw data string used to generate QR code, it should be used together with QR code library.',
				maxLength: 5000,
			},
			hosted_instructions_url: {
				type: 'string',
				nullable: true,
				description:
					'The URL to the hosted PayNow instructions page, which allows customers to view the PayNow QR code.',
				maxLength: 5000,
			},
			image_url_png: {
				type: 'string',
				description: 'The image_url_png string used to render QR code',
				maxLength: 5000,
			},
			image_url_svg: {
				type: 'string',
				description: 'The image_url_svg string used to render QR code',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_pix_display_qr_code: () => ({
		type: 'object',
		description: '',
		properties: {
			data: {
				type: 'string',
				description:
					'The raw data string used to generate QR code, it should be used together with QR code library.',
				maxLength: 5000,
			},
			expires_at: {
				type: 'integer',
				description: 'The date (unix timestamp) when the PIX expires.',
			},
			hosted_instructions_url: {
				type: 'string',
				description:
					'The URL to the hosted pix instructions page, which allows customers to view the pix QR code.',
				maxLength: 5000,
			},
			image_url_png: {
				type: 'string',
				description: 'The image_url_png string used to render png QR code',
				maxLength: 5000,
			},
			image_url_svg: {
				type: 'string',
				description: 'The image_url_svg string used to render svg QR code',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_promptpay_display_qr_code: () => ({
		type: 'object',
		description: '',
		required: [
			'data',
			'hosted_instructions_url',
			'image_url_png',
			'image_url_svg',
		],
		properties: {
			data: {
				type: 'string',
				description:
					'The raw data string used to generate QR code, it should be used together with QR code library.',
				maxLength: 5000,
			},
			hosted_instructions_url: {
				type: 'string',
				description:
					'The URL to the hosted PromptPay instructions page, which allows customers to view the PromptPay QR code.',
				maxLength: 5000,
			},
			image_url_png: {
				type: 'string',
				description:
					'The PNG path used to render the QR code, can be used as the source in an HTML img tag',
				maxLength: 5000,
			},
			image_url_svg: {
				type: 'string',
				description:
					'The SVG path used to render the QR code, can be used as the source in an HTML img tag',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_redirect_to_url: () => ({
		type: 'object',
		description: '',
		required: ['return_url', 'url'],
		properties: {
			return_url: {
				type: 'string',
				nullable: true,
				description:
					'If the customer does not exit their browser while authenticating, they will be redirected to this specified URL after completion.',
				maxLength: 5000,
			},
			url: {
				type: 'string',
				nullable: true,
				description:
					'The URL you must redirect your customer to in order to authenticate the payment.',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_swish_handle_redirect_or_display_qr_code: () => ({
		type: 'object',
		description: '',
		required: ['hosted_instructions_url', 'mobile_auth_url', 'qr_code'],
		properties: {
			hosted_instructions_url: {
				type: 'string',
				description:
					'The URL to the hosted Swish instructions page, which allows customers to view the QR code.',
				maxLength: 5000,
			},
			mobile_auth_url: {
				type: 'string',
				description:
					'The url for mobile redirect based auth (for internal use only and not typically available in standard API requests).',
				maxLength: 5000,
			},
			qr_code: { $ref: 'payment_intent_next_action_swish_qr_code' },
		},
	}),
	payment_intent_next_action_swish_qr_code: () => ({
		type: 'object',
		description: '',
		required: ['data', 'expires_at', 'image_url_png', 'image_url_svg'],
		properties: {
			data: {
				type: 'string',
				description:
					'The raw data string used to generate QR code, it should be used together with QR code library.',
				maxLength: 5000,
			},
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'The timestamp at which the QR code expires.',
			},
			image_url_png: {
				type: 'string',
				description: 'The image_url_png string used to render QR code',
				maxLength: 5000,
			},
			image_url_svg: {
				type: 'string',
				description: 'The image_url_svg string used to render QR code',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_upi_handle_redirect_or_display_qr_code: () => ({
		type: 'object',
		description: '',
		required: ['hosted_instructions_url', 'qr_code'],
		properties: {
			hosted_instructions_url: {
				type: 'string',
				description:
					'The URL to the hosted UPI instructions page, which allows customers to view the QR code.',
				maxLength: 5000,
			},
			qr_code: { $ref: 'payment_intent_next_action_upiqr_code' },
		},
	}),
	payment_intent_next_action_upiqr_code: () => ({
		type: 'object',
		description: '',
		required: ['expires_at', 'image_url_png', 'image_url_svg'],
		properties: {
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				description: 'The date (unix timestamp) when the QR code expires.',
			},
			image_url_png: {
				type: 'string',
				description: 'The image_url_png string used to render QR code',
				maxLength: 5000,
			},
			image_url_svg: {
				type: 'string',
				description: 'The image_url_svg string used to render QR code',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_verify_with_microdeposits: () => ({
		type: 'object',
		description: '',
		required: ['arrival_date', 'hosted_verification_url', 'microdeposit_type'],
		properties: {
			arrival_date: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The timestamp when the microdeposits are expected to land. Null for instant microdeposits.',
			},
			hosted_verification_url: {
				type: 'string',
				description:
					'The URL for the hosted verification page, which allows customers to verify their bank account.',
				maxLength: 5000,
			},
			microdeposit_type: {
				type: 'string',
				nullable: true,
				description:
					'The type of the microdeposit sent to the customer. Used to distinguish between different verification methods.',
				enum: ['amounts', 'descriptor_code'],
			},
		},
	}),
	payment_intent_next_action_wechat_pay_display_qr_code: () => ({
		type: 'object',
		description: '',
		required: [
			'data',
			'hosted_instructions_url',
			'image_data_url',
			'image_url_png',
			'image_url_svg',
		],
		properties: {
			data: {
				type: 'string',
				description: 'The data being used to generate QR code',
				maxLength: 5000,
			},
			hosted_instructions_url: {
				type: 'string',
				description:
					'The URL to the hosted WeChat Pay instructions page, which allows customers to view the WeChat Pay QR code.',
				maxLength: 5000,
			},
			image_data_url: {
				type: 'string',
				description: 'The base64 image data for a pre-generated QR code',
				maxLength: 5000,
			},
			image_url_png: {
				type: 'string',
				description: 'The image_url_png string used to render QR code',
				maxLength: 5000,
			},
			image_url_svg: {
				type: 'string',
				description: 'The image_url_svg string used to render QR code',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_wechat_pay_redirect_to_android_app: () => ({
		type: 'object',
		description: '',
		required: [
			'app_id',
			'nonce_str',
			'package',
			'partner_id',
			'prepay_id',
			'sign',
			'timestamp',
		],
		properties: {
			app_id: {
				type: 'string',
				description: 'app_id is the APP ID registered on WeChat open platform',
				maxLength: 5000,
			},
			nonce_str: {
				type: 'string',
				description: 'nonce_str is a random string',
				maxLength: 5000,
			},
			package: {
				type: 'string',
				description: 'package is static value',
				maxLength: 5000,
			},
			partner_id: {
				type: 'string',
				description: 'an unique merchant ID assigned by WeChat Pay',
				maxLength: 5000,
			},
			prepay_id: {
				type: 'string',
				description: 'an unique trading ID assigned by WeChat Pay',
				maxLength: 5000,
			},
			sign: { type: 'string', description: 'A signature', maxLength: 5000 },
			timestamp: {
				type: 'string',
				description: 'Specifies the current time in epoch format',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_next_action_wechat_pay_redirect_to_ios_app: () => ({
		type: 'object',
		description: '',
		required: ['native_url'],
		properties: {
			native_url: {
				type: 'string',
				description: 'An universal link that redirect to WeChat Pay app',
				maxLength: 5000,
			},
		},
	}),
	payment_intent_payment_method_options: () => ({
		type: 'object',
		description: '',
		properties: {
			acss_debit: { $ref: 'payment_intent_payment_method_options_acss_debit' },
			affirm: { $ref: 'payment_method_options_affirm' },
			afterpay_clearpay: { $ref: 'payment_method_options_afterpay_clearpay' },
			alipay: { $ref: 'payment_method_options_alipay' },
			alma: { $ref: 'payment_method_options_alma' },
			amazon_pay: { $ref: 'payment_method_options_amazon_pay' },
			au_becs_debit: {
				$ref: 'payment_intent_payment_method_options_au_becs_debit',
			},
			bacs_debit: { $ref: 'payment_intent_payment_method_options_bacs_debit' },
			bancontact: { $ref: 'payment_method_options_bancontact' },
			billie: { $ref: 'payment_method_options_billie' },
			bizum: { $ref: 'payment_method_options_bizum' },
			blik: { $ref: 'payment_intent_payment_method_options_blik' },
			boleto: { $ref: 'payment_method_options_boleto' },
			card: { $ref: 'payment_intent_payment_method_options_card' },
			card_present: { $ref: 'payment_method_options_card_present' },
			cashapp: { $ref: 'payment_method_options_cashapp' },
			crypto: { $ref: 'payment_method_options_crypto' },
			customer_balance: { $ref: 'payment_method_options_customer_balance' },
			eps: { $ref: 'payment_intent_payment_method_options_eps' },
			fpx: { $ref: 'payment_method_options_fpx' },
			giropay: { $ref: 'payment_method_options_giropay' },
			grabpay: { $ref: 'payment_method_options_grabpay' },
			ideal: { $ref: 'payment_method_options_ideal' },
			interac_present: { $ref: 'payment_method_options_interac_present' },
			kakao_pay: {
				$ref: 'payment_flows_private_payment_methods_kakao_pay_payment_method_options',
			},
			klarna: { $ref: 'payment_method_options_klarna' },
			konbini: { $ref: 'payment_method_options_konbini' },
			kr_card: { $ref: 'payment_method_options_kr_card' },
			link: { $ref: 'payment_intent_payment_method_options_link' },
			mb_way: { $ref: 'payment_method_options_mb_way' },
			mobilepay: { $ref: 'payment_intent_payment_method_options_mobilepay' },
			multibanco: { $ref: 'payment_method_options_multibanco' },
			naver_pay: {
				$ref: 'payment_flows_private_payment_methods_naver_pay_payment_method_options',
			},
			nz_bank_account: {
				$ref: 'payment_intent_payment_method_options_nz_bank_account',
			},
			oxxo: { $ref: 'payment_method_options_oxxo' },
			p24: { $ref: 'payment_method_options_p24' },
			pay_by_bank: { $ref: 'payment_method_options_pay_by_bank' },
			payco: {
				$ref: 'payment_flows_private_payment_methods_payco_payment_method_options',
			},
			paynow: { $ref: 'payment_method_options_paynow' },
			paypal: { $ref: 'payment_method_options_paypal' },
			paypay: { $ref: 'payment_method_options_paypay' },
			payto: { $ref: 'payment_intent_payment_method_options_payto' },
			pix: { $ref: 'payment_method_options_pix' },
			promptpay: { $ref: 'payment_method_options_promptpay' },
			revolut_pay: { $ref: 'payment_method_options_revolut_pay' },
			samsung_pay: {
				$ref: 'payment_flows_private_payment_methods_samsung_pay_payment_method_options',
			},
			satispay: { $ref: 'payment_method_options_satispay' },
			scalapay: { $ref: 'payment_method_options_scalapay' },
			sepa_debit: { $ref: 'payment_intent_payment_method_options_sepa_debit' },
			sequra: { $ref: 'payment_method_options_sequra' },
			sofort: { $ref: 'payment_method_options_sofort' },
			sunbit: { $ref: 'payment_method_options_sunbit' },
			swish: { $ref: 'payment_intent_payment_method_options_swish' },
			twint: { $ref: 'payment_method_options_twint' },
			upi: { $ref: 'payment_method_options_upi' },
			us_bank_account: {
				$ref: 'payment_intent_payment_method_options_us_bank_account',
			},
			wechat_pay: { $ref: 'payment_method_options_wechat_pay' },
			zip: { $ref: 'payment_method_options_zip' },
		},
	}),
	payment_intent_payment_method_options_acss_debit: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'payment_intent_payment_method_options_mandate_options_acss_debit',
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
				description:
					'Bank account verification method. The default value is `automatic`.',
				enum: ['automatic', 'instant', 'microdeposits'],
			},
		},
	}),
	payment_intent_payment_method_options_au_becs_debit: () => ({
		type: 'object',
		description: '',
		properties: {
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
	}),
	payment_intent_payment_method_options_bacs_debit: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'payment_intent_payment_method_options_mandate_options_bacs_debit',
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
	}),
	payment_intent_payment_method_options_blik: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'payment_intent_payment_method_options_mandate_options_blik',
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	payment_intent_payment_method_options_card: () => ({
		type: 'object',
		description: '',
		required: [
			'installments',
			'mandate_options',
			'network',
			'request_three_d_secure',
		],
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			installments: {
				nullable: true,
				description:
					'Installment details for this payment. For more information, see the [installments integration guide](https://docs.stripe.com/payments/installments).',
				anyOf: [{ $ref: 'payment_method_options_card_installments' }],
			},
			mandate_options: {
				nullable: true,
				description:
					'Configuration options for setting up an eMandate for cards issued in India.',
				anyOf: [{ $ref: 'payment_method_options_card_mandate_options' }],
			},
			network: {
				type: 'string',
				nullable: true,
				description:
					'Selected network to process this payment intent on. Depends on the available networks of the card attached to the payment intent. Can be only set confirm-time.',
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
				nullable: true,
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
				enum: ['none', 'off_session', 'on_session'],
			},
			statement_descriptor_suffix_kana: {
				type: 'string',
				description:
					'Provides information about a card payment that customers see on their statements. Concatenated with the Kana prefix (shortened Kana descriptor) or Kana statement descriptor that’s set on the account to form the complete statement descriptor. Maximum 22 characters. On card statements, the *concatenation* of both prefix and suffix (including separators) will appear truncated to 22 characters.',
				maxLength: 5000,
			},
			statement_descriptor_suffix_kanji: {
				type: 'string',
				description:
					'Provides information about a card payment that customers see on their statements. Concatenated with the Kanji prefix (shortened Kanji descriptor) or Kanji statement descriptor that’s set on the account to form the complete statement descriptor. Maximum 17 characters. On card statements, the *concatenation* of both prefix and suffix (including separators) will appear truncated to 17 characters.',
				maxLength: 5000,
			},
			stored_credential_usage: {
				type: 'string',
				description:
					'Selected usage to indicate the transaction type of the off-session payment.',
				enum: ['installment', 'recurring', 'unscheduled'],
			},
		},
	}),
	payment_intent_payment_method_options_eps: () => ({
		type: 'object',
		description: '',
		properties: {
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	payment_intent_payment_method_options_link: () => ({
		type: 'object',
		description: '',
		required: ['persistent_token'],
		properties: {
			capture_method: {
				type: 'string',
				description:
					"Controls when the funds will be captured from the customer's account.",
				enum: ['manual'],
			},
			persistent_token: {
				type: 'string',
				nullable: true,
				description:
					'[Deprecated] This is a legacy parameter that no longer has any function.',
				maxLength: 5000,
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	payment_intent_payment_method_options_mandate_options_acss_debit: () => ({
		type: 'object',
		description: '',
		required: ['interval_description', 'payment_schedule', 'transaction_type'],
		properties: {
			custom_mandate_url: {
				type: 'string',
				description: 'A URL for custom mandate text',
				maxLength: 5000,
			},
			interval_description: {
				type: 'string',
				nullable: true,
				description:
					"Description of the interval. Only required if the 'payment_schedule' parameter is 'interval' or 'combined'.",
				maxLength: 5000,
			},
			payment_schedule: {
				type: 'string',
				nullable: true,
				description: 'Payment schedule for the mandate.',
				enum: ['combined', 'interval', 'sporadic'],
			},
			transaction_type: {
				type: 'string',
				nullable: true,
				description: 'Transaction type of the mandate.',
				enum: ['business', 'personal'],
			},
		},
	}),
	payment_intent_payment_method_options_mandate_options_bacs_debit: () => ({
		type: 'object',
		description: '',
		properties: {
			reference_prefix: {
				type: 'string',
				description:
					"Prefix used to generate the Mandate reference. Must be at most 12 characters long. Must consist of only uppercase letters, numbers, spaces, or the following special characters: '/', '_', '-', '&', '.'. Cannot begin with 'DDIC' or 'STRIPE'.",
				maxLength: 5000,
			},
		},
	}),
	payment_intent_payment_method_options_mandate_options_blik: () => ({
		type: 'object',
		description: '',
		required: ['expires_at', 'type'],
		properties: {
			expires_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'Date at which the mandate expires.',
			},
			type: {
				type: 'string',
				nullable: true,
				description: 'Type of the mandate.',
				enum: ['off_session'],
			},
		},
	}),
	payment_intent_payment_method_options_mandate_options_payto: () => ({
		type: 'object',
		description: '',
		required: [
			'amount',
			'amount_type',
			'end_date',
			'payment_schedule',
			'payments_per_period',
			'purpose',
		],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description:
					'Amount that will be collected. It is required when `amount_type` is `fixed`.',
			},
			amount_type: {
				type: 'string',
				nullable: true,
				description:
					'The type of amount that will be collected. The amount charged must be exact or up to the value of `amount` param for `fixed` or `maximum` type respectively. Defaults to `maximum`.',
				enum: ['fixed', 'maximum'],
			},
			end_date: {
				type: 'string',
				nullable: true,
				description:
					'Date, in YYYY-MM-DD format, after which payments will not be collected. Defaults to no end date.',
				maxLength: 5000,
			},
			payment_schedule: {
				type: 'string',
				nullable: true,
				description:
					'The periodicity at which payments will be collected. Defaults to `adhoc`.',
				enum: [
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
				type: 'integer',
				nullable: true,
				description:
					'The number of payments that will be made during a payment period. Defaults to 1 except for when `payment_schedule` is `adhoc`. In that case, it defaults to no limit.',
			},
			purpose: {
				type: 'string',
				nullable: true,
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
	}),
	payment_intent_payment_method_options_mandate_options_sepa_debit: () => ({
		type: 'object',
		description: '',
		properties: {
			reference_prefix: {
				type: 'string',
				description:
					"Prefix used to generate the Mandate reference. Must be at most 12 characters long. Must consist of only uppercase letters, numbers, spaces, or the following special characters: '/', '_', '-', '&', '.'. Cannot begin with 'STRIPE'.",
				maxLength: 5000,
			},
		},
	}),
	payment_intent_payment_method_options_mobilepay: () => ({
		type: 'object',
		description: '',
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
	}),
	payment_intent_payment_method_options_nz_bank_account: () => ({
		type: 'object',
		description: '',
		properties: {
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
	}),
	payment_intent_payment_method_options_payto: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'payment_intent_payment_method_options_mandate_options_payto',
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none', 'off_session'],
			},
		},
	}),
	payment_intent_payment_method_options_sepa_debit: () => ({
		type: 'object',
		description: '',
		properties: {
			mandate_options: {
				$ref: 'payment_intent_payment_method_options_mandate_options_sepa_debit',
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
	}),
	payment_intent_payment_method_options_swish: () => ({
		type: 'object',
		description: '',
		required: ['reference'],
		properties: {
			reference: {
				type: 'string',
				nullable: true,
				description:
					'A reference for this payment to be displayed in the Swish app.',
				maxLength: 35,
			},
			setup_future_usage: {
				type: 'string',
				description:
					"Indicates that you intend to make future payments with this PaymentIntent's payment method. If you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](https://docs.stripe.com/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](https://docs.stripe.com/api/payment_methods/attach) the payment method to a Customer after the transaction completes. If the payment method is `card_present` and isn't a digital...",
				enum: ['none'],
			},
		},
	}),
	payment_intent_payment_method_options_us_bank_account: () => ({
		type: 'object',
		description: '',
		properties: {
			financial_connections: { $ref: 'linked_account_options_common' },
			mandate_options: {
				$ref: 'payment_method_options_us_bank_account_mandate_options',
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
			transaction_purpose: {
				type: 'string',
				description: 'The purpose of the transaction.',
				enum: ['goods', 'other', 'services', 'unspecified'],
			},
			verification_method: {
				type: 'string',
				description:
					'Bank account verification method. The default value is `automatic`.',
				enum: ['automatic', 'instant', 'microdeposits'],
			},
		},
	}),
	payment_intent_processing: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			card: { $ref: 'payment_intent_card_processing' },
			type: {
				type: 'string',
				description:
					'Type of the payment method for which payment is in `processing` state, one of `card`.',
				enum: ['card'],
			},
		},
	}),
	payment_intent_processing_customer_notification: () => ({
		type: 'object',
		description: '',
		required: ['approval_requested', 'completes_at'],
		properties: {
			approval_requested: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether customer approval has been requested for this payment. For payments greater than INR 15000 or mandate amount, the customer must provide explicit approval of the payment with their bank.',
			},
			completes_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'If customer approval is required, they need to provide approval before this time.',
			},
		},
	}),
	payment_link: () => ({
		type: 'object',
		description:
			'A payment link is a shareable URL that will take your customers to a hosted payment page. A payment link can be shared and used multiple times. When a customer opens a payment link it will open a new [checkout session](https://docs.stripe.com/api/checkout/sessions) to render the payment page. You can use [checkout session events](https://docs.stripe.com/api/events/types#event_types-checkout.session.completed) to track payments through payment links. Related guide: [Payment Links API](https://docs.stripe.com/payment-links)',
		required: [
			'active',
			'after_completion',
			'allow_promotion_codes',
			'application',
			'application_fee_amount',
			'application_fee_percent',
			'automatic_tax',
			'billing_address_collection',
			'consent_collection',
			'currency',
			'custom_fields',
			'custom_text',
			'customer_creation',
			'id',
			'inactive_message',
			'invoice_creation',
			'livemode',
			'managed_payments',
			'metadata',
			'object',
			'on_behalf_of',
			'payment_intent_data',
			'payment_method_collection',
			'payment_method_options',
			'payment_method_types',
			'phone_number_collection',
			'restrictions',
			'shipping_address_collection',
			'shipping_options',
			'submit_type',
			'subscription_data',
			'tax_id_collection',
			'transfer_data',
			'url',
		],
		properties: {
			active: {
				type: 'boolean',
				description:
					"Whether the payment link's `url` is active. If `false`, customers visiting the URL will be shown a page saying that the link has been deactivated.",
			},
			after_completion: { $ref: 'payment_links_resource_after_completion' },
			allow_promotion_codes: {
				type: 'boolean',
				description: 'Whether user redeemable promotion codes are enabled.',
			},
			application: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded application or deleted_application object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the Connect application that created the Payment Link.',
			},
			application_fee_amount: {
				type: 'integer',
				nullable: true,
				description:
					"The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account.",
			},
			application_fee_percent: {
				type: 'number',
				nullable: true,
				description:
					"This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account.",
			},
			automatic_tax: { $ref: 'payment_links_resource_automatic_tax' },
			billing_address_collection: {
				type: 'string',
				description:
					"Configuration for collecting the customer's billing address. Defaults to `auto`.",
				enum: ['auto', 'required'],
			},
			consent_collection: {
				nullable: true,
				description:
					'When set, provides configuration to gather active consent from customers.',
				anyOf: [{ $ref: 'payment_links_resource_consent_collection' }],
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			custom_fields: {
				type: 'array',
				description:
					"Collect additional information from your customer using custom fields. Up to 3 fields are supported. You can't set this parameter if `ui_mode` is `elements`.",
				items: { $ref: 'payment_links_resource_custom_fields' },
			},
			custom_text: { $ref: 'payment_links_resource_custom_text' },
			customer_creation: {
				type: 'string',
				description: 'Configuration for Customer creation during checkout.',
				enum: ['always', 'if_required'],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			inactive_message: {
				type: 'string',
				nullable: true,
				description:
					'The custom message to be displayed to a customer when a payment link is no longer active.',
				maxLength: 5000,
			},
			invoice_creation: {
				nullable: true,
				description:
					'Configuration for creating invoice for payment mode payment links.',
				anyOf: [{ $ref: 'payment_links_resource_invoice_creation' }],
			},
			line_items: {
				type: 'object',
				description: 'The line items representing what is being sold.',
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
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			managed_payments: {
				nullable: true,
				description:
					'Settings for Managed Payments for this Payment Link and resulting [CheckoutSessions](https://docs.stripe.com/api/checkout/sessions/object), [PaymentIntents](https://docs.stripe.com/api/payment_intents/object), [Invoices](https://docs.stripe.com/api/invoices/object), and [Subscriptions](https://docs.stripe.com/api/subscriptions/object).',
				anyOf: [{ $ref: 'payment_pages_checkout_session_managed_payments' }],
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			name_collection: { $ref: 'payment_links_resource_name_collection' },
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['payment_link'],
			},
			on_behalf_of: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded account object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The account on behalf of which to charge. See the [Connect documentation](https://support.stripe.com/questions/sending-invoices-on-behalf-of-connected-accounts) for details.',
			},
			optional_items: {
				type: 'array',
				nullable: true,
				description:
					'The optional items presented to the customer at checkout.',
				items: { $ref: 'payment_links_resource_optional_item' },
			},
			payment_intent_data: {
				nullable: true,
				description:
					'Indicates the parameters to be passed to PaymentIntent creation during checkout.',
				anyOf: [{ $ref: 'payment_links_resource_payment_intent_data' }],
			},
			payment_method_collection: {
				type: 'string',
				description:
					'Configuration for collecting a payment method during checkout. Defaults to `always`.',
				enum: ['always', 'if_required'],
			},
			payment_method_options: {
				nullable: true,
				description: 'Payment-method-specific configuration.',
				anyOf: [{ $ref: 'payment_links_resource_payment_method_options' }],
			},
			payment_method_types: {
				type: 'array',
				nullable: true,
				description:
					"The list of payment method types that customers can use. When `null`, Stripe will dynamically show relevant payment methods you've enabled in your [payment method settings](https://dashboard.stripe.com/settings/payment_methods).",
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
				$ref: 'payment_links_resource_phone_number_collection',
			},
			restrictions: {
				nullable: true,
				description: 'Settings that restrict the usage of a payment link.',
				anyOf: [{ $ref: 'payment_links_resource_restrictions' }],
			},
			shipping_address_collection: {
				nullable: true,
				description:
					"Configuration for collecting the customer's shipping address.",
				anyOf: [{ $ref: 'payment_links_resource_shipping_address_collection' }],
			},
			shipping_options: {
				type: 'array',
				description: 'The shipping rate options applied to the session.',
				items: { $ref: 'payment_links_resource_shipping_option' },
			},
			submit_type: {
				type: 'string',
				description:
					'Indicates the type of transaction being performed which customizes relevant text on the page, such as the submit button.',
				enum: ['auto', 'book', 'donate', 'pay', 'subscribe'],
			},
			subscription_data: {
				nullable: true,
				description:
					'When creating a subscription, the specified configuration data will be used. There must be at least one line item with a recurring price to use `subscription_data`.',
				anyOf: [{ $ref: 'payment_links_resource_subscription_data' }],
			},
			tax_id_collection: { $ref: 'payment_links_resource_tax_id_collection' },
			transfer_data: {
				nullable: true,
				description:
					'The account (if any) the payments will be attributed to for tax reporting, and where funds from each payment will be transferred to.',
				anyOf: [{ $ref: 'payment_links_resource_transfer_data' }],
			},
			url: {
				type: 'string',
				description: 'The public URL that can be shared with customers.',
				maxLength: 5000,
			},
		},
	}),
	payment_links_resource_after_completion: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			hosted_confirmation: {
				$ref: 'payment_links_resource_completion_behavior_confirmation_page',
			},
			redirect: { $ref: 'payment_links_resource_completion_behavior_redirect' },
			type: {
				type: 'string',
				description: 'The specified behavior after the purchase is complete.',
				enum: ['hosted_confirmation', 'redirect'],
			},
		},
	}),
	payment_links_resource_automatic_tax: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'liability'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					"If `true`, tax will be calculated automatically using the customer's location.",
			},
			liability: {
				nullable: true,
				description:
					"The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.",
				anyOf: [{ $ref: 'connect_account_reference' }],
			},
		},
	}),
	payment_links_resource_business_name: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'optional'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Indicates whether business name collection is enabled for the payment link.',
			},
			optional: {
				type: 'boolean',
				description:
					'Whether the customer is required to complete the field before checking out. Defaults to `false`.',
			},
		},
	}),
	payment_links_resource_card_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['restrictions'],
		properties: {
			restrictions: {
				nullable: true,
				description:
					'Restrictions to apply to the card payment method. For example, you can block specific card brands.',
				anyOf: [{ $ref: 'payment_links_resource_card_restrictions' }],
			},
		},
	}),
	payment_links_resource_card_restrictions: () => ({
		type: 'object',
		description: '',
		required: ['brands_blocked'],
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
	}),
	payment_links_resource_completed_sessions: () => ({
		type: 'object',
		description: '',
		required: ['count', 'limit'],
		properties: {
			count: {
				type: 'integer',
				description:
					'The current number of checkout sessions that have been completed on the payment link which count towards the `completed_sessions` restriction to be met.',
			},
			limit: {
				type: 'integer',
				description:
					'The maximum number of checkout sessions that can be completed for the `completed_sessions` restriction to be met.',
			},
		},
	}),
	payment_links_resource_completion_behavior_confirmation_page: () => ({
		type: 'object',
		description: '',
		required: ['custom_message'],
		properties: {
			custom_message: {
				type: 'string',
				nullable: true,
				description:
					'The custom message that is displayed to the customer after the purchase is complete.',
				maxLength: 5000,
			},
		},
	}),
	payment_links_resource_completion_behavior_redirect: () => ({
		type: 'object',
		description: '',
		required: ['url'],
		properties: {
			url: {
				type: 'string',
				description:
					'The URL the customer will be redirected to after the purchase is complete.',
				maxLength: 5000,
			},
		},
	}),
	payment_links_resource_consent_collection: () => ({
		type: 'object',
		description: '',
		required: [
			'payment_method_reuse_agreement',
			'promotions',
			'terms_of_service',
		],
		properties: {
			payment_method_reuse_agreement: {
				nullable: true,
				description:
					'Settings related to the payment method reuse text shown in the Checkout UI.',
				anyOf: [
					{ $ref: 'payment_links_resource_payment_method_reuse_agreement' },
				],
			},
			promotions: {
				type: 'string',
				nullable: true,
				description:
					'If set to `auto`, enables the collection of customer consent for promotional communications.',
				enum: ['auto', 'none'],
			},
			terms_of_service: {
				type: 'string',
				nullable: true,
				description:
					"If set to `required`, it requires cutomers to accept the terms of service before being able to pay. If set to `none`, customers won't be shown a checkbox to accept the terms of service.",
				enum: ['none', 'required'],
			},
		},
	}),
	payment_links_resource_custom_fields: () => ({
		type: 'object',
		description: '',
		required: ['key', 'label', 'optional', 'type'],
		properties: {
			dropdown: { $ref: 'payment_links_resource_custom_fields_dropdown' },
			key: {
				type: 'string',
				description:
					'String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.',
				maxLength: 5000,
			},
			label: { $ref: 'payment_links_resource_custom_fields_label' },
			numeric: { $ref: 'payment_links_resource_custom_fields_numeric' },
			optional: {
				type: 'boolean',
				description:
					'Whether the customer is required to complete the field before completing the Checkout Session. Defaults to `false`.',
			},
			text: { $ref: 'payment_links_resource_custom_fields_text' },
			type: {
				type: 'string',
				description: 'The type of the field.',
				enum: ['dropdown', 'numeric', 'text'],
			},
		},
	}),
	payment_links_resource_custom_fields_dropdown: () => ({
		type: 'object',
		description: '',
		required: ['default_value', 'options'],
		properties: {
			default_value: {
				type: 'string',
				nullable: true,
				description: 'The value that pre-fills on the payment page.',
				maxLength: 5000,
			},
			options: {
				type: 'array',
				description:
					'The options available for the customer to select. Up to 200 options allowed.',
				items: { $ref: 'payment_links_resource_custom_fields_dropdown_option' },
			},
		},
	}),
	payment_links_resource_custom_fields_dropdown_option: () => ({
		type: 'object',
		description: '',
		required: ['label', 'value'],
		properties: {
			label: {
				type: 'string',
				description:
					'The label for the option, displayed to the customer. Up to 100 characters.',
				maxLength: 5000,
			},
			value: {
				type: 'string',
				description:
					'The value for this option, not displayed to the customer, used by your integration to reconcile the option selected by the customer. Must be unique to this option, alphanumeric, and up to 100 characters.',
				maxLength: 5000,
			},
		},
	}),
	payment_links_resource_custom_fields_label: () => ({
		type: 'object',
		description: '',
		required: ['custom', 'type'],
		properties: {
			custom: {
				type: 'string',
				nullable: true,
				description:
					'Custom text for the label, displayed to the customer. Up to 100 characters.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description: 'The type of the label.',
				enum: ['custom'],
			},
		},
	}),
	payment_links_resource_custom_fields_numeric: () => ({
		type: 'object',
		description: '',
		required: ['default_value', 'maximum_length', 'minimum_length'],
		properties: {
			default_value: {
				type: 'string',
				nullable: true,
				description: 'The value that pre-fills the field on the payment page.',
				maxLength: 5000,
			},
			maximum_length: {
				type: 'integer',
				nullable: true,
				description:
					"The maximum character length constraint for the customer's input.",
			},
			minimum_length: {
				type: 'integer',
				nullable: true,
				description:
					"The minimum character length requirement for the customer's input.",
			},
		},
	}),
	payment_links_resource_custom_fields_text: () => ({
		type: 'object',
		description: '',
		required: ['default_value', 'maximum_length', 'minimum_length'],
		properties: {
			default_value: {
				type: 'string',
				nullable: true,
				description: 'The value that pre-fills the field on the payment page.',
				maxLength: 5000,
			},
			maximum_length: {
				type: 'integer',
				nullable: true,
				description:
					"The maximum character length constraint for the customer's input.",
			},
			minimum_length: {
				type: 'integer',
				nullable: true,
				description:
					"The minimum character length requirement for the customer's input.",
			},
		},
	}),
	payment_links_resource_custom_text: () => ({
		type: 'object',
		description: '',
		required: [
			'after_submit',
			'shipping_address',
			'submit',
			'terms_of_service_acceptance',
		],
		properties: {
			after_submit: {
				nullable: true,
				description:
					'Custom text that should be displayed after the payment confirmation button.',
				anyOf: [{ $ref: 'payment_links_resource_custom_text_position' }],
			},
			shipping_address: {
				nullable: true,
				description:
					'Custom text that should be displayed alongside shipping address collection.',
				anyOf: [{ $ref: 'payment_links_resource_custom_text_position' }],
			},
			submit: {
				nullable: true,
				description:
					'Custom text that should be displayed alongside the payment confirmation button.',
				anyOf: [{ $ref: 'payment_links_resource_custom_text_position' }],
			},
			terms_of_service_acceptance: {
				nullable: true,
				description:
					'Custom text that should be displayed in place of the default terms of service agreement text.',
				anyOf: [{ $ref: 'payment_links_resource_custom_text_position' }],
			},
		},
	}),
	payment_links_resource_custom_text_position: () => ({
		type: 'object',
		description: '',
		required: ['message'],
		properties: {
			message: {
				type: 'string',
				description: 'Text can be up to 1200 characters in length.',
				maxLength: 1200,
			},
		},
	}),
	payment_links_resource_individual_name: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'optional'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Indicates whether individual name collection is enabled for the payment link.',
			},
			optional: {
				type: 'boolean',
				description:
					'Whether the customer is required to complete the field before checking out. Defaults to `false`.',
			},
		},
	}),
	payment_links_resource_invoice_creation: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'invoice_data'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Enable creating an invoice on successful payment.',
			},
			invoice_data: {
				nullable: true,
				description:
					'Configuration for the invoice. Default invoice values will be used if unspecified.',
				anyOf: [{ $ref: 'payment_links_resource_invoice_settings' }],
			},
		},
	}),
	payment_links_resource_invoice_settings: () => ({
		type: 'object',
		description: '',
		required: [
			'account_tax_ids',
			'custom_fields',
			'description',
			'footer',
			'issuer',
			'metadata',
			'rendering_options',
		],
		properties: {
			account_tax_ids: {
				type: 'array',
				nullable: true,
				description: 'The account tax IDs associated with the invoice.',
				items: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded tax_id or deleted_tax_id object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
				},
			},
			custom_fields: {
				type: 'array',
				nullable: true,
				description:
					'A list of up to 4 custom fields to be displayed on the invoice.',
				items: { $ref: 'invoice_setting_custom_field' },
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			footer: {
				type: 'string',
				nullable: true,
				description: 'Footer to be displayed on the invoice.',
				maxLength: 5000,
			},
			issuer: {
				nullable: true,
				description:
					'The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.',
				anyOf: [{ $ref: 'connect_account_reference' }],
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			rendering_options: {
				nullable: true,
				description: 'Options for invoice PDF rendering.',
				anyOf: [{ $ref: 'invoice_setting_checkout_rendering_options' }],
			},
		},
	}),
	payment_links_resource_name_collection: () => ({
		type: 'object',
		description: '',
		properties: {
			business: { $ref: 'payment_links_resource_business_name' },
			individual: { $ref: 'payment_links_resource_individual_name' },
		},
	}),
	payment_links_resource_optional_item: () => ({
		type: 'object',
		description: '',
		required: ['adjustable_quantity', 'price', 'quantity'],
		properties: {
			adjustable_quantity: {
				nullable: true,
				anyOf: [
					{ $ref: 'payment_links_resource_optional_item_adjustable_quantity' },
				],
			},
			price: { type: 'string', maxLength: 5000 },
			quantity: { type: 'integer' },
		},
	}),
	payment_links_resource_optional_item_adjustable_quantity: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'maximum', 'minimum'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Set to true if the quantity can be adjusted to any non-negative integer.',
			},
			maximum: {
				type: 'integer',
				nullable: true,
				description:
					'The maximum quantity of this item the customer can purchase. By default this value is 99.',
			},
			minimum: {
				type: 'integer',
				nullable: true,
				description:
					'The minimum quantity of this item the customer must purchase, if they choose to purchase it. Because this item is optional, the customer will always be able to remove it from their order, even if the `minimum` configured here is greater than 0. By default this value is 0.',
			},
		},
	}),
	payment_links_resource_payment_intent_data: () => ({
		type: 'object',
		description: '',
		required: [
			'capture_method',
			'description',
			'metadata',
			'setup_future_usage',
			'statement_descriptor',
			'statement_descriptor_suffix',
			'transfer_group',
		],
		properties: {
			capture_method: {
				type: 'string',
				nullable: true,
				description:
					"Indicates when the funds will be captured from the customer's account.",
				enum: ['automatic', 'automatic_async', 'manual'],
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will set metadata on [Payment Intents](https://docs.stripe.com/api/payment_intents) generated from this payment link.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			setup_future_usage: {
				type: 'string',
				nullable: true,
				description:
					'Indicates that you intend to make future payments with the payment method collected during checkout.',
				enum: ['off_session', 'on_session'],
			},
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					"For a non-card payment, information about the charge that appears on the customer's statement when this payment succeeds in creating a charge.",
				maxLength: 5000,
			},
			statement_descriptor_suffix: {
				type: 'string',
				nullable: true,
				description:
					"For a card payment, information about the charge that appears on the customer's statement when this payment succeeds in creating a charge. Concatenated with the account's statement descriptor prefix to form the complete statement descriptor.",
				maxLength: 5000,
			},
			transfer_group: {
				type: 'string',
				nullable: true,
				description:
					'A string that identifies the resulting payment as part of a group. See the PaymentIntents [use case for connected accounts](https://docs.stripe.com/connect/separate-charges-and-transfers) for details.',
				maxLength: 5000,
			},
		},
	}),
	payment_links_resource_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['card'],
		properties: {
			card: {
				nullable: true,
				description: 'Configuration for `card` payment methods.',
				anyOf: [{ $ref: 'payment_links_resource_card_payment_method_options' }],
			},
		},
	}),
	payment_links_resource_payment_method_reuse_agreement: () => ({
		type: 'object',
		description: '',
		required: ['position'],
		properties: {
			position: {
				type: 'string',
				description:
					"Determines the position and visibility of the payment method reuse agreement in the UI. When set to `auto`, Stripe's defaults will be used. When set to `hidden`, the payment method reuse agreement text will always be hidden in the UI.",
				enum: ['auto', 'hidden'],
			},
		},
	}),
	payment_links_resource_phone_number_collection: () => ({
		type: 'object',
		description: '',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'If `true`, a phone number will be collected during checkout.',
			},
		},
	}),
	payment_links_resource_restrictions: () => ({
		type: 'object',
		description: '',
		required: ['completed_sessions'],
		properties: {
			completed_sessions: { $ref: 'payment_links_resource_completed_sessions' },
		},
	}),
	payment_links_resource_shipping_address_collection: () => ({
		type: 'object',
		description: '',
		required: ['allowed_countries'],
		properties: {
			allowed_countries: {
				type: 'array',
				description:
					'An array of two-letter ISO country codes representing which countries Checkout should provide as options for shipping locations. Unsupported country codes: `AS, CX, CC, CU, HM, IR, KP, MH, FM, NF, MP, PW, SD, SY, UM, VI`.',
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
	}),
	payment_links_resource_shipping_option: () => ({
		type: 'object',
		description: '',
		required: ['shipping_amount', 'shipping_rate'],
		properties: {
			shipping_amount: {
				type: 'integer',
				description:
					'A non-negative integer in cents representing how much to charge.',
			},
			shipping_rate: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded shipping_rate object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The ID of the Shipping Rate to use for this shipping option.',
			},
		},
	}),
	payment_links_resource_subscription_data: () => ({
		type: 'object',
		description: '',
		required: [
			'description',
			'invoice_settings',
			'metadata',
			'trial_period_days',
			'trial_settings',
		],
		properties: {
			description: {
				type: 'string',
				nullable: true,
				description:
					"The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.",
				maxLength: 5000,
			},
			invoice_settings: {
				$ref: 'payment_links_resource_subscription_data_invoice_settings',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will set metadata on [Subscriptions](https://docs.stripe.com/api/subscriptions) generated from this payment link.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			trial_period_days: {
				type: 'integer',
				nullable: true,
				description:
					'Integer representing the number of trial period days before the customer is charged for the first time.',
			},
			trial_settings: {
				nullable: true,
				description: 'Settings related to subscription trials.',
				anyOf: [{ $ref: 'subscriptions_trials_resource_trial_settings' }],
			},
		},
	}),
	payment_links_resource_subscription_data_invoice_settings: () => ({
		type: 'object',
		description: '',
		required: [
			'account_tax_ids',
			'custom_fields',
			'description',
			'footer',
			'issuer',
		],
		properties: {
			account_tax_ids: {
				type: 'array',
				nullable: true,
				description:
					'The account tax IDs associated with the subscription. Will be set on invoices generated by the subscription.',
				items: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded tax_id or deleted_tax_id object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
				},
			},
			custom_fields: {
				type: 'array',
				nullable: true,
				description:
					'A list of up to 4 custom fields to be displayed on the invoice.',
				items: { $ref: 'invoice_setting_custom_field' },
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			footer: {
				type: 'string',
				nullable: true,
				description: 'Footer to be displayed on the invoice.',
				maxLength: 5000,
			},
			issuer: { $ref: 'connect_account_reference' },
		},
	}),
	payment_links_resource_tax_id_collection: () => ({
		type: 'object',
		description: '',
		required: ['enabled', 'required'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Indicates whether tax ID collection is enabled for the session.',
			},
			required: { type: 'string', enum: ['if_supported', 'never'] },
		},
	}),
	payment_links_resource_transfer_data: () => ({
		type: 'object',
		description: '',
		required: ['amount', 'destination'],
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description:
					'The amount in cents (or local equivalent) that will be transferred to the destination account. By default, the entire amount is transferred to the destination.',
			},
			destination: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded account object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The connected account receiving the transfer.',
			},
		},
	}),
	payment_method: () => ({
		type: 'object',
		description:
			"PaymentMethod objects represent your customer's payment instruments. You can use them with [PaymentIntents](https://docs.stripe.com/payments/payment-intents) to collect payments or save them to Customer objects to store instrument details for future payments. Related guides: [Payment Methods](https://docs.stripe.com/payments/payment-methods) and [More Payment Scenarios](https://docs.stripe.com/payments/more-payment-scenarios).",
		required: [
			'billing_details',
			'created',
			'customer',
			'customer_account',
			'id',
			'livemode',
			'metadata',
			'object',
			'type',
		],
		properties: {
			acss_debit: { $ref: 'payment_method_acss_debit' },
			affirm: { $ref: 'payment_method_affirm' },
			afterpay_clearpay: { $ref: 'payment_method_afterpay_clearpay' },
			alipay: { $ref: 'payment_flows_private_payment_methods_alipay' },
			allow_redisplay: {
				type: 'string',
				description:
					'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to “unspecified”.',
				enum: ['always', 'limited', 'unspecified'],
			},
			alma: { $ref: 'payment_method_alma' },
			amazon_pay: { $ref: 'payment_method_amazon_pay' },
			au_becs_debit: { $ref: 'payment_method_au_becs_debit' },
			bacs_debit: { $ref: 'payment_method_bacs_debit' },
			bancontact: { $ref: 'payment_method_bancontact' },
			billie: { $ref: 'payment_method_billie' },
			billing_details: { $ref: 'billing_details' },
			bizum: { $ref: 'payment_method_bizum' },
			blik: { $ref: 'payment_method_blik' },
			boleto: { $ref: 'payment_method_boleto' },
			card: { $ref: 'payment_method_card' },
			card_present: { $ref: 'payment_method_card_present' },
			cashapp: { $ref: 'payment_method_cashapp' },
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			crypto: { $ref: 'payment_method_crypto' },
			custom: { $ref: 'payment_method_custom' },
			customer: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded customer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the Customer to which this PaymentMethod is saved. This will not be set when the PaymentMethod has not been saved to a Customer.',
			},
			customer_account: { type: 'string', nullable: true, maxLength: 5000 },
			customer_balance: { $ref: 'payment_method_customer_balance' },
			eps: { $ref: 'payment_method_eps' },
			fpx: { $ref: 'payment_method_fpx' },
			giropay: { $ref: 'payment_method_giropay' },
			grabpay: { $ref: 'payment_method_grabpay' },
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			ideal: { $ref: 'payment_method_ideal' },
			interac_present: { $ref: 'payment_method_interac_present' },
			kakao_pay: { $ref: 'payment_method_kakao_pay' },
			klarna: { $ref: 'payment_method_klarna' },
			konbini: { $ref: 'payment_method_konbini' },
			kr_card: { $ref: 'payment_method_kr_card' },
			link: { $ref: 'payment_method_link' },
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			mb_way: { $ref: 'payment_method_mb_way' },
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			mobilepay: { $ref: 'payment_method_mobilepay' },
			multibanco: { $ref: 'payment_method_multibanco' },
			naver_pay: { $ref: 'payment_method_naver_pay' },
			nz_bank_account: { $ref: 'payment_method_nz_bank_account' },
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['payment_method'],
			},
			oxxo: { $ref: 'payment_method_oxxo' },
			p24: { $ref: 'payment_method_p24' },
			pay_by_bank: { $ref: 'payment_method_pay_by_bank' },
			payco: { $ref: 'payment_method_payco' },
			paynow: { $ref: 'payment_method_paynow' },
			paypal: { $ref: 'payment_method_paypal' },
			paypay: { $ref: 'payment_method_paypay' },
			payto: { $ref: 'payment_method_payto' },
			pix: { $ref: 'payment_method_pix' },
			promptpay: { $ref: 'payment_method_promptpay' },
			radar_options: { $ref: 'radar_radar_options' },
			revolut_pay: { $ref: 'payment_method_revolut_pay' },
			samsung_pay: { $ref: 'payment_method_samsung_pay' },
			satispay: { $ref: 'payment_method_satispay' },
			scalapay: { $ref: 'payment_method_scalapay' },
			sepa_debit: { $ref: 'payment_method_sepa_debit' },
			sequra: { $ref: 'payment_method_sequra' },
			sofort: { $ref: 'payment_method_sofort' },
			sunbit: { $ref: 'payment_method_sunbit' },
			swish: { $ref: 'payment_method_swish' },
			twint: { $ref: 'payment_method_twint' },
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
					'card',
					'card_present',
					'cashapp',
					'crypto',
					'custom',
					'customer_balance',
					'eps',
					'fpx',
					'giropay',
					'grabpay',
					'ideal',
					'interac_present',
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
			upi: { $ref: 'payment_method_upi' },
			us_bank_account: { $ref: 'payment_method_us_bank_account' },
			wechat_pay: { $ref: 'payment_method_wechat_pay' },
			zip: { $ref: 'payment_method_zip' },
		},
	}),
	payment_method_acss_debit: () => ({
		type: 'object',
		description: '',
		required: [
			'bank_name',
			'fingerprint',
			'institution_number',
			'last4',
			'transit_number',
		],
		properties: {
			bank_name: {
				type: 'string',
				nullable: true,
				description: 'Name of the bank associated with the bank account.',
				maxLength: 5000,
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.',
				maxLength: 5000,
			},
			institution_number: {
				type: 'string',
				nullable: true,
				description: 'Institution number of the bank account.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'Last four digits of the bank account number.',
				maxLength: 5000,
			},
			transit_number: {
				type: 'string',
				nullable: true,
				description: 'Transit number of the bank account.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_affirm: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_afterpay_clearpay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_alma: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_amazon_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_au_becs_debit: () => ({
		type: 'object',
		description: '',
		required: ['bsb_number', 'fingerprint', 'last4'],
		properties: {
			bsb_number: {
				type: 'string',
				nullable: true,
				description:
					'Six-digit number identifying bank and branch associated with this bank account.',
				maxLength: 5000,
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'Last four digits of the bank account number.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_bacs_debit: () => ({
		type: 'object',
		description: '',
		required: ['fingerprint', 'last4', 'sort_code'],
		properties: {
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'Last four digits of the bank account number.',
				maxLength: 5000,
			},
			sort_code: {
				type: 'string',
				nullable: true,
				description: 'Sort code of the bank account. (e.g., `10-20-30`)',
				maxLength: 5000,
			},
		},
	}),
	payment_method_bancontact: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_billie: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_bizum: () => ({
		type: 'object',
		description: '',
		properties: {
			buyer_id: {
				type: 'string',
				nullable: true,
				description:
					'A unique identifier for the buyer as determined by the local payment processor.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_blik: () => ({
		type: 'object',
		description: '',
		properties: {
			buyer_id: {
				type: 'string',
				nullable: true,
				description:
					'A unique and immutable identifier assigned by BLIK to every buyer.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_boleto: () => ({
		type: 'object',
		description: '',
		required: ['tax_id'],
		properties: {
			tax_id: {
				type: 'string',
				description: 'Uniquely identifies the customer tax id (CNPJ or CPF)',
				maxLength: 5000,
			},
		},
	}),
	payment_method_card: () => ({
		type: 'object',
		description: '',
		required: [
			'brand',
			'checks',
			'country',
			'display_brand',
			'exp_month',
			'exp_year',
			'funding',
			'generated_from',
			'last4',
			'networks',
			'regulated_status',
			'three_d_secure_usage',
			'wallet',
		],
		properties: {
			brand: {
				type: 'string',
				description:
					'Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.',
				maxLength: 5000,
			},
			checks: {
				nullable: true,
				description: 'Checks on Card address and CVC if provided.',
				anyOf: [{ $ref: 'payment_method_card_checks' }],
			},
			country: {
				type: 'string',
				nullable: true,
				description:
					"Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.",
				maxLength: 5000,
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'A high-level description of the type of cards issued in this range. (For internal use only and not typically available in standard API requests.)',
				maxLength: 5000,
			},
			display_brand: {
				type: 'string',
				nullable: true,
				description:
					"The brand to use when displaying the card, this accounts for customer's brand choice on dual-branded cards. Can be `american_express`, `cartes_bancaires`, `diners_club`, `discover`, `eftpos_australia`, `interac`, `jcb`, `mastercard`, `union_pay`, `visa`, or `other` and may contain more values in the future.",
				maxLength: 5000,
			},
			exp_month: {
				type: 'integer',
				description:
					"Two-digit number representing the card's expiration month.",
			},
			exp_year: {
				type: 'integer',
				description:
					"Four-digit number representing the card's expiration year.",
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular card number. You can use this attribute to check whether two customers who’ve signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number. *As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*',
				maxLength: 5000,
			},
			funding: {
				type: 'string',
				description:
					'Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.',
				maxLength: 5000,
			},
			generated_from: {
				nullable: true,
				description:
					'Details of the original PaymentMethod that created this object.',
				anyOf: [{ $ref: 'payment_method_card_generated_card' }],
			},
			iin: {
				type: 'string',
				nullable: true,
				description:
					'Issuer identification number of the card. (For internal use only and not typically available in standard API requests.)',
				maxLength: 5000,
			},
			issuer: {
				type: 'string',
				nullable: true,
				description:
					"The name of the card's issuing bank. (For internal use only and not typically available in standard API requests.)",
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				description: 'The last four digits of the card.',
				maxLength: 5000,
			},
			networks: {
				nullable: true,
				description:
					'Contains information about card networks that can be used to process the payment.',
				anyOf: [{ $ref: 'networks' }],
			},
			regulated_status: {
				type: 'string',
				nullable: true,
				description: 'Status of a card based on the card issuer.',
				enum: ['regulated', 'unregulated'],
			},
			three_d_secure_usage: {
				nullable: true,
				description:
					'Contains details on how this Card may be used for 3D Secure authentication.',
				anyOf: [{ $ref: 'three_d_secure_usage' }],
			},
			wallet: {
				nullable: true,
				description:
					'If this Card is part of a card wallet, this contains the details of the card wallet.',
				anyOf: [{ $ref: 'payment_method_card_wallet' }],
			},
		},
	}),
	payment_method_card_checks: () => ({
		type: 'object',
		description: '',
		required: ['address_line1_check', 'address_postal_code_check', 'cvc_check'],
		properties: {
			address_line1_check: {
				type: 'string',
				nullable: true,
				description:
					'If an address line1 was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.',
				maxLength: 5000,
			},
			address_postal_code_check: {
				type: 'string',
				nullable: true,
				description:
					'If an address postal code was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.',
				maxLength: 5000,
			},
			cvc_check: {
				type: 'string',
				nullable: true,
				description:
					'If a CVC was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_card_generated_card: () => ({
		type: 'object',
		description: '',
		required: ['charge', 'payment_method_details', 'setup_attempt'],
		properties: {
			charge: {
				type: 'string',
				nullable: true,
				description: 'The charge that created this object.',
				maxLength: 5000,
			},
			payment_method_details: {
				nullable: true,
				description:
					'Transaction-specific details of the payment method used in the payment.',
				anyOf: [{ $ref: 'card_generated_from_payment_method_details' }],
			},
			setup_attempt: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded setup_attempt object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the SetupAttempt that generated this PaymentMethod, if any.',
			},
		},
	}),
	payment_method_card_present: () => ({
		type: 'object',
		description: '',
		required: [
			'brand',
			'brand_product',
			'cardholder_name',
			'country',
			'exp_month',
			'exp_year',
			'fingerprint',
			'funding',
			'last4',
			'networks',
			'offline',
			'preferred_locales',
			'read_method',
		],
		properties: {
			brand: {
				type: 'string',
				nullable: true,
				description:
					'Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.',
				maxLength: 5000,
			},
			brand_product: {
				type: 'string',
				nullable: true,
				description:
					'The [product code](https://stripe.com/docs/card-product-codes) that identifies the specific program or product associated with a card.',
				maxLength: 5000,
			},
			cardholder_name: {
				type: 'string',
				nullable: true,
				description:
					'The cardholder name as read from the card, in [ISO 7813](https://en.wikipedia.org/wiki/ISO/IEC_7813) format. May include alphanumeric characters, special characters and first/last name separator (`/`). In some cases, the cardholder name may not be available depending on how the issuer has configured the card. Cardholder name is typically not available on swipe or contactless payments, such as those made with Apple Pay and Google Pay.',
				maxLength: 5000,
			},
			country: {
				type: 'string',
				nullable: true,
				description:
					"Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.",
				maxLength: 5000,
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'A high-level description of the type of cards issued in this range. (For internal use only and not typically available in standard API requests.)',
				maxLength: 5000,
			},
			exp_month: {
				type: 'integer',
				description:
					"Two-digit number representing the card's expiration month.",
			},
			exp_year: {
				type: 'integer',
				description:
					"Four-digit number representing the card's expiration year.",
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular card number. You can use this attribute to check whether two customers who’ve signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number. *As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*',
				maxLength: 5000,
			},
			funding: {
				type: 'string',
				nullable: true,
				description:
					'Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.',
				maxLength: 5000,
			},
			iin: {
				type: 'string',
				nullable: true,
				description:
					'Issuer identification number of the card. (For internal use only and not typically available in standard API requests.)',
				maxLength: 5000,
			},
			issuer: {
				type: 'string',
				nullable: true,
				description:
					"The name of the card's issuing bank. (For internal use only and not typically available in standard API requests.)",
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'The last four digits of the card.',
				maxLength: 5000,
			},
			networks: {
				nullable: true,
				description:
					'Contains information about card networks that can be used to process the payment.',
				anyOf: [{ $ref: 'payment_method_card_present_networks' }],
			},
			offline: {
				nullable: true,
				description: 'Details about payment methods collected offline.',
				anyOf: [{ $ref: 'payment_method_details_card_present_offline' }],
			},
			preferred_locales: {
				type: 'array',
				nullable: true,
				description:
					"The languages that the issuing bank recommends using for localizing any customer-facing text, as read from the card. Referenced from EMV tag 5F2D, data encoded on the card's chip.",
				items: { type: 'string', maxLength: 5000 },
			},
			read_method: {
				type: 'string',
				nullable: true,
				description: 'How card details were read in this transaction.',
				enum: [
					'contact_emv',
					'contactless_emv',
					'contactless_magstripe_mode',
					'magnetic_stripe_fallback',
					'magnetic_stripe_track2',
				],
			},
			wallet: {
				$ref: 'payment_flows_private_payment_methods_card_present_common_wallet',
			},
		},
	}),
	payment_method_card_present_networks: () => ({
		type: 'object',
		description: '',
		required: ['available', 'preferred'],
		properties: {
			available: {
				type: 'array',
				description:
					'All networks available for selection via [payment_method_options.card.network](https://docs.stripe.com/api/payment_intents/confirm#confirm_payment_intent-payment_method_options-card-network).',
				items: { type: 'string', maxLength: 5000 },
			},
			preferred: {
				type: 'string',
				nullable: true,
				description: 'The preferred network for the card.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_card_wallet: () => ({
		type: 'object',
		description: '',
		required: ['dynamic_last4', 'type'],
		properties: {
			amex_express_checkout: {
				$ref: 'payment_method_card_wallet_amex_express_checkout',
			},
			apple_pay: { $ref: 'payment_method_card_wallet_apple_pay' },
			dynamic_last4: {
				type: 'string',
				nullable: true,
				description:
					'(For tokenized numbers only.) The last four digits of the device account number.',
				maxLength: 5000,
			},
			google_pay: { $ref: 'payment_method_card_wallet_google_pay' },
			link: { $ref: 'payment_method_card_wallet_link' },
			masterpass: { $ref: 'payment_method_card_wallet_masterpass' },
			samsung_pay: { $ref: 'payment_method_card_wallet_samsung_pay' },
			type: {
				type: 'string',
				description:
					'The type of the card wallet, one of `amex_express_checkout`, `apple_pay`, `google_pay`, `masterpass`, `samsung_pay`, `visa_checkout`, or `link`. An additional hash is included on the Wallet subhash with a name matching this value. It contains additional information specific to the card wallet type.',
				enum: [
					'amex_express_checkout',
					'apple_pay',
					'google_pay',
					'link',
					'masterpass',
					'samsung_pay',
					'visa_checkout',
				],
			},
			visa_checkout: { $ref: 'payment_method_card_wallet_visa_checkout' },
		},
	}),
	payment_method_card_wallet_amex_express_checkout: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_card_wallet_apple_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_card_wallet_google_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_card_wallet_link: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_card_wallet_masterpass: () => ({
		type: 'object',
		description: '',
		required: ['billing_address', 'email', 'name', 'shipping_address'],
		properties: {
			billing_address: {
				nullable: true,
				description:
					"Owner's verified billing address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				anyOf: [{ $ref: 'address' }],
			},
			email: {
				type: 'string',
				nullable: true,
				description:
					"Owner's verified email. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				maxLength: 5000,
			},
			name: {
				type: 'string',
				nullable: true,
				description:
					"Owner's verified full name. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				maxLength: 5000,
			},
			shipping_address: {
				nullable: true,
				description:
					"Owner's verified shipping address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				anyOf: [{ $ref: 'address' }],
			},
		},
	}),
	payment_method_card_wallet_samsung_pay: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_card_wallet_visa_checkout: () => ({
		type: 'object',
		description: '',
		required: ['billing_address', 'email', 'name', 'shipping_address'],
		properties: {
			billing_address: {
				nullable: true,
				description:
					"Owner's verified billing address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				anyOf: [{ $ref: 'address' }],
			},
			email: {
				type: 'string',
				nullable: true,
				description:
					"Owner's verified email. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				maxLength: 5000,
			},
			name: {
				type: 'string',
				nullable: true,
				description:
					"Owner's verified full name. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				maxLength: 5000,
			},
			shipping_address: {
				nullable: true,
				description:
					"Owner's verified shipping address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				anyOf: [{ $ref: 'address' }],
			},
		},
	}),
	payment_method_cashapp: () => ({
		type: 'object',
		description: '',
		required: ['buyer_id', 'cashtag'],
		properties: {
			buyer_id: {
				type: 'string',
				nullable: true,
				description:
					'A unique and immutable identifier assigned by Cash App to every buyer.',
				maxLength: 5000,
			},
			cashtag: {
				type: 'string',
				nullable: true,
				description: 'A public identifier for buyers using Cash App.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_config_biz_payment_method_configuration_details: () => ({
		type: 'object',
		description: '',
		required: ['id', 'parent'],
		properties: {
			id: {
				type: 'string',
				description: 'ID of the payment method configuration used.',
				maxLength: 5000,
			},
			parent: {
				type: 'string',
				nullable: true,
				description: 'ID of the parent payment method configuration used.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_config_resource_display_preference: () => ({
		type: 'object',
		description: '',
		required: ['overridable', 'preference', 'value'],
		properties: {
			overridable: {
				type: 'boolean',
				nullable: true,
				description:
					"For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.",
			},
			preference: {
				type: 'string',
				description: "The account's display preference.",
				enum: ['none', 'off', 'on'],
			},
			value: {
				type: 'string',
				description: 'The effective display preference value.',
				enum: ['off', 'on'],
			},
		},
	}),
	payment_method_config_resource_payment_method_properties: () => ({
		type: 'object',
		description: '',
		required: ['available', 'display_preference'],
		properties: {
			available: {
				type: 'boolean',
				description:
					"Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.",
			},
			display_preference: {
				$ref: 'payment_method_config_resource_display_preference',
			},
		},
	}),
	payment_method_configuration: () => ({
		type: 'object',
		description:
			"PaymentMethodConfigurations control which payment methods are displayed to your customers when you don't explicitly specify payment method types. You can have multiple configurations with different sets of payment methods for different scenarios. There are two types of PaymentMethodConfigurations. Which is used depends on the [charge type](https://docs.stripe.com/connect/charges): **Direct** configurations apply to payments created on your account, including Connect destination charges, Connect separate charges and transfers, and payments not involving Connect. **Child** configurations...",
		required: [
			'active',
			'application',
			'id',
			'is_default',
			'livemode',
			'name',
			'object',
			'parent',
		],
		properties: {
			acss_debit: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			active: {
				type: 'boolean',
				description: 'Whether the configuration can be used for new payments.',
			},
			affirm: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			afterpay_clearpay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			alipay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			alma: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			amazon_pay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			apple_pay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			application: {
				type: 'string',
				nullable: true,
				description:
					'For child configs, the Connect application associated with the configuration.',
				maxLength: 5000,
			},
			au_becs_debit: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			bacs_debit: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			bancontact: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			billie: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			bizum: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			blik: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			boleto: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			card: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			cartes_bancaires: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			cashapp: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			crypto: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			customer_balance: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			eps: { $ref: 'payment_method_config_resource_payment_method_properties' },
			fpx: { $ref: 'payment_method_config_resource_payment_method_properties' },
			giropay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			google_pay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			grabpay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			ideal: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			is_default: {
				type: 'boolean',
				description:
					'The default configuration is used whenever a payment method configuration is not specified.',
			},
			jcb: { $ref: 'payment_method_config_resource_payment_method_properties' },
			kakao_pay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			klarna: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			konbini: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			kr_card: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			link: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			mb_way: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			mobilepay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			multibanco: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			name: {
				type: 'string',
				description: "The configuration's name.",
				maxLength: 5000,
			},
			naver_pay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			nz_bank_account: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['payment_method_configuration'],
			},
			oxxo: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			p24: { $ref: 'payment_method_config_resource_payment_method_properties' },
			parent: {
				type: 'string',
				nullable: true,
				description:
					"For child configs, the configuration's parent configuration.",
				maxLength: 5000,
			},
			pay_by_bank: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			payco: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			paynow: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			paypal: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			paypay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			payto: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			pix: { $ref: 'payment_method_config_resource_payment_method_properties' },
			promptpay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			revolut_pay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			samsung_pay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			satispay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			scalapay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			sepa_debit: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			sequra: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			sofort: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			sunbit: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			swish: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			twint: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			upi: { $ref: 'payment_method_config_resource_payment_method_properties' },
			us_bank_account: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			wechat_pay: {
				$ref: 'payment_method_config_resource_payment_method_properties',
			},
			zip: { $ref: 'payment_method_config_resource_payment_method_properties' },
		},
	}),
	payment_method_crypto: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_custom: () => ({
		type: 'object',
		description: '',
		required: ['display_name', 'logo', 'type'],
		properties: {
			display_name: {
				type: 'string',
				nullable: true,
				description:
					'Display name of the Dashboard-only CustomPaymentMethodType.',
				maxLength: 5000,
			},
			logo: {
				nullable: true,
				description:
					'Contains information about the Dashboard-only CustomPaymentMethodType logo.',
				anyOf: [{ $ref: 'custom_logo' }],
			},
			type: {
				type: 'string',
				description:
					'ID of the Dashboard-only CustomPaymentMethodType. Not expandable.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_customer_balance: () => ({
		type: 'object',
		description: '',
		properties: {},
	}),
	payment_method_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			ach_credit_transfer: {
				$ref: 'payment_method_details_ach_credit_transfer',
			},
			ach_debit: { $ref: 'payment_method_details_ach_debit' },
			acss_debit: { $ref: 'payment_method_details_acss_debit' },
			affirm: { $ref: 'payment_method_details_affirm' },
			afterpay_clearpay: { $ref: 'payment_method_details_afterpay_clearpay' },
			alipay: { $ref: 'payment_method_details_alipay' },
			alma: { $ref: 'payment_method_details_alma' },
			amazon_pay: { $ref: 'payment_method_details_amazon_pay' },
			au_becs_debit: { $ref: 'payment_method_details_au_becs_debit' },
			bacs_debit: { $ref: 'payment_method_details_bacs_debit' },
			bancontact: { $ref: 'payment_method_details_bancontact' },
			billie: { $ref: 'payment_method_details_billie' },
			bizum: { $ref: 'payment_method_details_bizum' },
			blik: { $ref: 'payment_method_details_blik' },
			boleto: { $ref: 'payment_method_details_boleto' },
			card: { $ref: 'payment_method_details_card' },
			card_present: { $ref: 'payment_method_details_card_present' },
			cashapp: { $ref: 'payment_method_details_cashapp' },
			crypto: { $ref: 'payment_method_details_crypto' },
			customer_balance: { $ref: 'payment_method_details_customer_balance' },
			eps: { $ref: 'payment_method_details_eps' },
			fpx: { $ref: 'payment_method_details_fpx' },
			giropay: { $ref: 'payment_method_details_giropay' },
			grabpay: { $ref: 'payment_method_details_grabpay' },
			ideal: { $ref: 'payment_method_details_ideal' },
			interac_present: { $ref: 'payment_method_details_interac_present' },
			kakao_pay: { $ref: 'payment_method_details_kakao_pay' },
			klarna: { $ref: 'payment_method_details_klarna' },
			konbini: { $ref: 'payment_method_details_konbini' },
			kr_card: { $ref: 'payment_method_details_kr_card' },
			link: { $ref: 'payment_method_details_link' },
			mb_way: { $ref: 'payment_method_details_mb_way' },
			mobilepay: { $ref: 'payment_method_details_mobilepay' },
			multibanco: { $ref: 'payment_method_details_multibanco' },
			naver_pay: { $ref: 'payment_method_details_naver_pay' },
			nz_bank_account: { $ref: 'payment_method_details_nz_bank_account' },
			oxxo: { $ref: 'payment_method_details_oxxo' },
			p24: { $ref: 'payment_method_details_p24' },
			pay_by_bank: { $ref: 'payment_method_details_pay_by_bank' },
			payco: { $ref: 'payment_method_details_payco' },
			paynow: { $ref: 'payment_method_details_paynow' },
			paypal: { $ref: 'payment_method_details_paypal' },
			paypay: { $ref: 'payment_method_details_paypay' },
			payto: { $ref: 'payment_method_details_payto' },
			pix: { $ref: 'payment_method_details_pix' },
			promptpay: { $ref: 'payment_method_details_promptpay' },
			revolut_pay: { $ref: 'payment_method_details_revolut_pay' },
			samsung_pay: { $ref: 'payment_method_details_samsung_pay' },
			satispay: { $ref: 'payment_method_details_satispay' },
			scalapay: { $ref: 'payment_method_details_scalapay' },
			sepa_credit_transfer: {
				$ref: 'payment_method_details_sepa_credit_transfer',
			},
			sepa_debit: { $ref: 'payment_method_details_sepa_debit' },
			sequra: { $ref: 'payment_method_details_sequra' },
			sofort: { $ref: 'payment_method_details_sofort' },
			stripe_account: { $ref: 'payment_method_details_stripe_account' },
			sunbit: { $ref: 'payment_method_details_sunbit' },
			swish: { $ref: 'payment_method_details_swish' },
			twint: { $ref: 'payment_method_details_twint' },
			type: {
				type: 'string',
				description:
					'The type of transaction-specific details of the payment method used in the payment. See [PaymentMethod.type](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type) for the full list of possible types. An additional hash is included on `payment_method_details` with a name matching this value. It contains information specific to the payment method.',
				maxLength: 5000,
			},
			upi: { $ref: 'payment_method_details_upi' },
			us_bank_account: { $ref: 'payment_method_details_us_bank_account' },
			wechat: { $ref: 'payment_method_details_wechat' },
			wechat_pay: { $ref: 'payment_method_details_wechat_pay' },
			zip: { $ref: 'payment_method_details_zip' },
		},
	}),
	payment_method_details_ach_credit_transfer: () => ({
		type: 'object',
		description: '',
		required: ['account_number', 'bank_name', 'routing_number', 'swift_code'],
		properties: {
			account_number: {
				type: 'string',
				nullable: true,
				description: 'Account number to transfer funds to.',
				maxLength: 5000,
			},
			bank_name: {
				type: 'string',
				nullable: true,
				description: 'Name of the bank associated with the routing number.',
				maxLength: 5000,
			},
			routing_number: {
				type: 'string',
				nullable: true,
				description:
					'Routing transit number for the bank account to transfer funds to.',
				maxLength: 5000,
			},
			swift_code: {
				type: 'string',
				nullable: true,
				description:
					'SWIFT code of the bank associated with the routing number.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_ach_debit: () => ({
		type: 'object',
		description: '',
		required: [
			'account_holder_type',
			'bank_name',
			'country',
			'fingerprint',
			'last4',
			'routing_number',
		],
		properties: {
			account_holder_type: {
				type: 'string',
				nullable: true,
				description:
					'Type of entity that holds the account. This can be either `individual` or `company`.',
				enum: ['company', 'individual'],
			},
			bank_name: {
				type: 'string',
				nullable: true,
				description: 'Name of the bank associated with the bank account.',
				maxLength: 5000,
			},
			country: {
				type: 'string',
				nullable: true,
				description:
					'Two-letter ISO code representing the country the bank account is located in.',
				maxLength: 5000,
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'Last four digits of the bank account number.',
				maxLength: 5000,
			},
			routing_number: {
				type: 'string',
				nullable: true,
				description: 'Routing transit number of the bank account.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_acss_debit: () => ({
		type: 'object',
		description: '',
		required: [
			'bank_name',
			'fingerprint',
			'institution_number',
			'last4',
			'transit_number',
		],
		properties: {
			bank_name: {
				type: 'string',
				nullable: true,
				description: 'Name of the bank associated with the bank account.',
				maxLength: 5000,
			},
			expected_debit_date: {
				type: 'string',
				description:
					"Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
				maxLength: 5000,
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.',
				maxLength: 5000,
			},
			institution_number: {
				type: 'string',
				nullable: true,
				description: 'Institution number of the bank account',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'Last four digits of the bank account number.',
				maxLength: 5000,
			},
			mandate: {
				type: 'string',
				description: 'ID of the mandate used to make this payment.',
				maxLength: 5000,
			},
			transit_number: {
				type: 'string',
				nullable: true,
				description: 'Transit number of the bank account.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_affirm: () => ({
		type: 'object',
		description: '',
		required: ['transaction_id'],
		properties: {
			location: {
				type: 'string',
				description: 'ID of the location that this reader is assigned to.',
				maxLength: 5000,
			},
			reader: {
				type: 'string',
				description: 'ID of the reader this transaction was made on.',
				maxLength: 5000,
			},
			transaction_id: {
				type: 'string',
				nullable: true,
				description: 'The Affirm transaction ID associated with this payment.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_afterpay_clearpay: () => ({
		type: 'object',
		description: '',
		required: ['order_id', 'reference'],
		properties: {
			order_id: {
				type: 'string',
				nullable: true,
				description:
					'The Afterpay order ID associated with this payment intent.',
				maxLength: 5000,
			},
			reference: {
				type: 'string',
				nullable: true,
				description:
					"Order identifier shown to the merchant in Afterpay's online portal.",
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_alipay: () => ({
		type: 'object',
		description: '',
		required: ['fingerprint', 'transaction_id'],
		properties: {
			buyer_id: {
				type: 'string',
				description:
					'Uniquely identifies this particular Alipay account. You can use this attribute to check whether two Alipay accounts are the same.',
				maxLength: 5000,
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular Alipay account. You can use this attribute to check whether two Alipay accounts are the same.',
				maxLength: 5000,
			},
			transaction_id: {
				type: 'string',
				nullable: true,
				description: 'Transaction ID of this particular Alipay transaction.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_alma: () => ({
		type: 'object',
		description: '',
		required: ['transaction_id'],
		properties: {
			installments: {
				$ref: 'payment_flows_private_payment_methods_alma_details_resource_installments',
			},
			transaction_id: {
				type: 'string',
				nullable: true,
				description: 'The Alma transaction ID associated with this payment.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_amazon_pay: () => ({
		type: 'object',
		description: '',
		required: ['transaction_id'],
		properties: {
			funding: { $ref: 'amazon_pay_underlying_payment_method_funding_details' },
			transaction_id: {
				type: 'string',
				nullable: true,
				description:
					'The Amazon Pay transaction ID associated with this payment.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_au_becs_debit: () => ({
		type: 'object',
		description: '',
		required: ['bsb_number', 'fingerprint', 'last4'],
		properties: {
			bsb_number: {
				type: 'string',
				nullable: true,
				description: 'Bank-State-Branch number of the bank account.',
				maxLength: 5000,
			},
			expected_debit_date: {
				type: 'string',
				description:
					"Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
				maxLength: 5000,
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'Last four digits of the bank account number.',
				maxLength: 5000,
			},
			mandate: {
				type: 'string',
				description: 'ID of the mandate used to make this payment.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_bacs_debit: () => ({
		type: 'object',
		description: '',
		required: ['fingerprint', 'last4', 'mandate', 'sort_code'],
		properties: {
			expected_debit_date: {
				type: 'string',
				description:
					"Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
				maxLength: 5000,
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.',
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'Last four digits of the bank account number.',
				maxLength: 5000,
			},
			mandate: {
				type: 'string',
				nullable: true,
				description: 'ID of the mandate used to make this payment.',
				maxLength: 5000,
			},
			sort_code: {
				type: 'string',
				nullable: true,
				description: 'Sort code of the bank account. (e.g., `10-20-30`)',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_bancontact: () => ({
		type: 'object',
		description: '',
		required: [
			'bank_code',
			'bank_name',
			'bic',
			'generated_sepa_debit',
			'generated_sepa_debit_mandate',
			'iban_last4',
			'preferred_language',
			'verified_name',
		],
		properties: {
			bank_code: {
				type: 'string',
				nullable: true,
				description: 'Bank code of bank associated with the bank account.',
				maxLength: 5000,
			},
			bank_name: {
				type: 'string',
				nullable: true,
				description: 'Name of the bank associated with the bank account.',
				maxLength: 5000,
			},
			bic: {
				type: 'string',
				nullable: true,
				description:
					'Bank Identifier Code of the bank associated with the bank account.',
				maxLength: 5000,
			},
			generated_sepa_debit: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_method object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of the SEPA Direct Debit PaymentMethod which was generated by this Charge.',
			},
			generated_sepa_debit_mandate: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded mandate object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The mandate for the SEPA Direct Debit PaymentMethod which was generated by this Charge.',
			},
			iban_last4: {
				type: 'string',
				nullable: true,
				description: 'Last four characters of the IBAN.',
				maxLength: 5000,
			},
			preferred_language: {
				type: 'string',
				nullable: true,
				description:
					'Preferred language of the Bancontact authorization page that the customer is redirected to. Can be one of `en`, `de`, `fr`, or `nl`',
				enum: ['de', 'en', 'fr', 'nl'],
			},
			verified_name: {
				type: 'string',
				nullable: true,
				description:
					"Owner's verified full name. Values are verified or provided by Bancontact directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_billie: () => ({
		type: 'object',
		description: '',
		required: ['transaction_id'],
		properties: {
			transaction_id: {
				type: 'string',
				nullable: true,
				description: 'The Billie transaction ID associated with this payment.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_bizum: () => ({
		type: 'object',
		description: '',
		required: ['buyer_id', 'transaction_id'],
		properties: {
			buyer_id: {
				type: 'string',
				nullable: true,
				description:
					'A unique identifier for the buyer as determined by the local payment processor.',
				maxLength: 5000,
			},
			transaction_id: {
				type: 'string',
				nullable: true,
				description: 'The Bizum transaction ID associated with this payment.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_blik: () => ({
		type: 'object',
		description: '',
		required: ['buyer_id'],
		properties: {
			buyer_id: {
				type: 'string',
				nullable: true,
				description:
					'A unique and immutable identifier assigned by BLIK to every buyer.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_boleto: () => ({
		type: 'object',
		description: '',
		required: ['tax_id'],
		properties: {
			tax_id: {
				type: 'string',
				description:
					'The tax ID of the customer (CPF for individuals consumers or CNPJ for businesses consumers)',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_card: () => ({
		type: 'object',
		description: '',
		required: [
			'amount_authorized',
			'authorization_code',
			'brand',
			'checks',
			'country',
			'electronic_commerce_indicator',
			'exp_month',
			'exp_year',
			'funding',
			'installments',
			'last4',
			'mandate',
			'network',
			'network_transaction_id',
			'regulated_status',
			'three_d_secure',
			'transaction_link_id',
			'wallet',
		],
		properties: {
			amount_authorized: {
				type: 'integer',
				nullable: true,
				description: 'The authorized amount.',
			},
			authorization_code: {
				type: 'string',
				nullable: true,
				description: 'Authorization code on the charge.',
				maxLength: 5000,
			},
			brand: {
				type: 'string',
				nullable: true,
				description:
					'Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.',
				maxLength: 5000,
			},
			capture_before: {
				type: 'integer',
				format: 'unix-time',
				description:
					'When using manual capture, a future timestamp at which the charge will be automatically refunded if uncaptured.',
			},
			checks: {
				nullable: true,
				description:
					'Check results by Card networks on Card address and CVC at time of payment.',
				anyOf: [{ $ref: 'payment_method_details_card_checks' }],
			},
			country: {
				type: 'string',
				nullable: true,
				description:
					"Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.",
				maxLength: 5000,
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'A high-level description of the type of cards issued in this range. (For internal use only and not typically available in standard API requests.)',
				maxLength: 5000,
			},
			electronic_commerce_indicator: {
				type: 'string',
				nullable: true,
				description:
					"The Electronic Commerce Indicator (ECI) returned by the card network in the authorization response. Indicates the level of authentication used. Only populated for Visa and Mastercard transactions. This is the network's final ECI and can differ from the request value. An authenticated ECI alone doesn't determine liability shift.",
				maxLength: 5000,
			},
			exp_month: {
				type: 'integer',
				description:
					"Two-digit number representing the card's expiration month.",
			},
			exp_year: {
				type: 'integer',
				description:
					"Four-digit number representing the card's expiration year.",
			},
			extended_authorization: {
				$ref: 'payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_extended_authorization_extended_authorization',
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular card number. You can use this attribute to check whether two customers who’ve signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number. *As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*',
				maxLength: 5000,
			},
			funding: {
				type: 'string',
				nullable: true,
				description:
					'Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.',
				maxLength: 5000,
			},
			iin: {
				type: 'string',
				nullable: true,
				description:
					'Issuer identification number of the card. (For internal use only and not typically available in standard API requests.)',
				maxLength: 5000,
			},
			incremental_authorization: {
				$ref: 'payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_incremental_authorization_incremental_authorization',
			},
			installments: {
				nullable: true,
				description:
					'Installment details for this payment. For more information, see the [installments integration guide](https://docs.stripe.com/payments/installments).',
				anyOf: [{ $ref: 'payment_method_details_card_installments' }],
			},
			issuer: {
				type: 'string',
				nullable: true,
				description:
					"The name of the card's issuing bank. (For internal use only and not typically available in standard API requests.)",
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'The last four digits of the card.',
				maxLength: 5000,
			},
			mandate: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded mandate object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'ID of the mandate used to make this payment or created by it.',
			},
			moto: {
				type: 'boolean',
				nullable: true,
				description:
					'True if this payment was marked as MOTO and out of scope for SCA.',
			},
			multicapture: {
				$ref: 'payment_flows_private_payment_methods_card_details_api_resource_multicapture',
			},
			network: {
				type: 'string',
				nullable: true,
				description:
					'Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.',
				maxLength: 5000,
			},
			network_token: {
				nullable: true,
				description:
					'If this card has network token credentials, this contains the details of the network token credentials.',
				anyOf: [{ $ref: 'payment_method_details_card_network_token' }],
			},
			network_transaction_id: {
				type: 'string',
				nullable: true,
				description:
					'This is used by the financial networks to identify a transaction. Visa calls this the Transaction ID, Mastercard calls this the Trace ID, and American Express calls this the Acquirer Reference Data. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.',
				maxLength: 5000,
			},
			overcapture: {
				$ref: 'payment_flows_private_payment_methods_card_details_api_resource_enterprise_features_overcapture_overcapture',
			},
			regulated_status: {
				type: 'string',
				nullable: true,
				description: 'Status of a card based on the card issuer.',
				enum: ['regulated', 'unregulated'],
			},
			setup_credential_usage: {
				type: 'string',
				description:
					'The payment_method_options.card.setup_credential_usage value that was passed when setup_future_usage was present at confirmation, one of `recurring`, `unscheduled`, or `installment`',
				enum: ['installment', 'recurring', 'unscheduled'],
			},
			stored_credential_usage: {
				type: 'string',
				description:
					'The payment_method_options.card.stored_credential_usage value that was passed for an off session, merchant-initiated transaction.',
				enum: ['installment', 'recurring', 'unscheduled'],
			},
			three_d_secure: {
				nullable: true,
				description:
					'Populated if this transaction used 3D Secure authentication.',
				anyOf: [{ $ref: 'three_d_secure_details_charge' }],
			},
			transaction_link_id: {
				type: 'string',
				nullable: true,
				description:
					'Transaction Link ID (TLID) is a unique identifier for a transaction. This is used by some card networks, such as Mastercard, for transaction linking, in addition to Network Transaction IDs. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.',
				maxLength: 22,
			},
			wallet: {
				nullable: true,
				description:
					'If this Card is part of a card wallet, this contains the details of the card wallet.',
				anyOf: [{ $ref: 'payment_method_details_card_wallet' }],
			},
		},
	}),
	payment_method_details_card_checks: () => ({
		type: 'object',
		description: '',
		required: ['address_line1_check', 'address_postal_code_check', 'cvc_check'],
		properties: {
			address_line1_check: {
				type: 'string',
				nullable: true,
				description:
					'If an address line1 was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.',
				maxLength: 5000,
			},
			address_postal_code_check: {
				type: 'string',
				nullable: true,
				description:
					'If an address postal code was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.',
				maxLength: 5000,
			},
			cvc_check: {
				type: 'string',
				nullable: true,
				description:
					'If a CVC was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.',
				maxLength: 5000,
			},
		},
	}),
	payment_method_details_card_installments: () => ({
		type: 'object',
		description: '',
		required: ['plan'],
		properties: {
			plan: {
				nullable: true,
				description: 'Installment plan selected for the payment.',
				anyOf: [{ $ref: 'payment_method_details_card_installments_plan' }],
			},
		},
	}),
	payment_method_details_card_installments_plan: () => ({
		type: 'object',
		description: '',
		required: ['count', 'interval', 'type'],
		properties: {
			count: {
				type: 'integer',
				nullable: true,
				description:
					'For `fixed_count` installment plans, this is the number of installment payments your customer will make to their credit card.',
			},
			interval: {
				type: 'string',
				nullable: true,
				description:
					'For `fixed_count` installment plans, this is the interval between installment payments your customer will make to their credit card. One of `month`.',
				enum: ['month'],
			},
			type: {
				type: 'string',
				description:
					'Type of installment plan, one of `fixed_count`, `bonus`, or `revolving`.',
				enum: ['bonus', 'fixed_count', 'revolving'],
			},
		},
	}),
	payment_method_details_card_network_token: () => ({
		type: 'object',
		description: '',
		required: ['used'],
		properties: {
			used: {
				type: 'boolean',
				description:
					'Indicates if Stripe used a network token, either user provided or Stripe managed when processing the transaction.',
			},
		},
	}),
	payment_method_details_card_present: () => ({
		type: 'object',
		description: '',
		required: [
			'amount_authorized',
			'brand',
			'brand_product',
			'cardholder_name',
			'country',
			'emv_auth_data',
			'exp_month',
			'exp_year',
			'fingerprint',
			'funding',
			'generated_card',
			'incremental_authorization_supported',
			'last4',
			'network',
			'network_transaction_id',
			'offline',
			'overcapture_supported',
			'preferred_locales',
			'read_method',
			'receipt',
		],
		properties: {
			amount_authorized: {
				type: 'integer',
				nullable: true,
				description: 'The authorized amount',
			},
			brand: {
				type: 'string',
				nullable: true,
				description:
					'Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.',
				maxLength: 5000,
			},
			brand_product: {
				type: 'string',
				nullable: true,
				description:
					'The [product code](https://stripe.com/docs/card-product-codes) that identifies the specific program or product associated with a card.',
				maxLength: 5000,
			},
			capture_before: {
				type: 'integer',
				format: 'unix-time',
				description:
					'When using manual capture, a future timestamp after which the charge will be automatically refunded if uncaptured.',
			},
			cardholder_name: {
				type: 'string',
				nullable: true,
				description:
					'The cardholder name as read from the card, in [ISO 7813](https://en.wikipedia.org/wiki/ISO/IEC_7813) format. May include alphanumeric characters, special characters and first/last name separator (`/`). In some cases, the cardholder name may not be available depending on how the issuer has configured the card. Cardholder name is typically not available on swipe or contactless payments, such as those made with Apple Pay and Google Pay.',
				maxLength: 5000,
			},
			country: {
				type: 'string',
				nullable: true,
				description:
					"Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.",
				maxLength: 5000,
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'A high-level description of the type of cards issued in this range. (For internal use only and not typically available in standard API requests.)',
				maxLength: 5000,
			},
			emv_auth_data: {
				type: 'string',
				nullable: true,
				description: 'Authorization response cryptogram.',
				maxLength: 5000,
			},
			exp_month: {
				type: 'integer',
				description:
					"Two-digit number representing the card's expiration month.",
			},
			exp_year: {
				type: 'integer',
				description:
					"Four-digit number representing the card's expiration year.",
			},
			fingerprint: {
				type: 'string',
				nullable: true,
				description:
					'Uniquely identifies this particular card number. You can use this attribute to check whether two customers who’ve signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number. *As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*',
				maxLength: 5000,
			},
			funding: {
				type: 'string',
				nullable: true,
				description:
					'Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.',
				maxLength: 5000,
			},
			generated_card: {
				type: 'string',
				nullable: true,
				description:
					'ID of a card PaymentMethod generated from the card_present PaymentMethod that may be attached to a Customer for future transactions. Only present if it was possible to generate a card PaymentMethod.',
				maxLength: 5000,
			},
			iin: {
				type: 'string',
				nullable: true,
				description:
					'Issuer identification number of the card. (For internal use only and not typically available in standard API requests.)',
				maxLength: 5000,
			},
			incremental_authorization_supported: {
				type: 'boolean',
				description:
					'Whether this [PaymentIntent](https://docs.stripe.com/api/payment_intents) is eligible for incremental authorizations. Request support using [request_incremental_authorization_support](https://docs.stripe.com/api/payment_intents/create#create_payment_intent-payment_method_options-card_present-request_incremental_authorization_support).',
			},
			issuer: {
				type: 'string',
				nullable: true,
				description:
					"The name of the card's issuing bank. (For internal use only and not typically available in standard API requests.)",
				maxLength: 5000,
			},
			last4: {
				type: 'string',
				nullable: true,
				description: 'The last four digits of the card.',
				maxLength: 5000,
			},
			location: {
				type: 'string',
				description:
					"ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.",
				maxLength: 5000,
			},
			network: {
				type: 'string',
				nullable: true,
				description:
					'Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.',
				maxLength: 5000,
			},
			network_transaction_id: {
				type: 'string',
				nullable: true,
				description:
					'This is used by the financial networks to identify a transaction. Visa calls this the Transaction ID, Mastercard calls this the Trace ID, and American Express calls this the Acquirer Reference Data. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.',
				maxLength: 5000,
			},
			offline: {
				nullable: true,
				description: 'Details about payments collected offline.',
				anyOf: [{ $ref: 'payment_method_details_card_present_offline' }],
			},
			overcapture_supported: {
				type: 'boolean',
				description:
					'Defines whether the authorized amount can be over-captured or not',
			},
			preferred_locales: {
				type: 'array',
				nullable: true,
				description:
					"The languages that the issuing bank recommends using for localizing any customer-facing text, as read from the card. Referenced from EMV tag 5F2D, data encoded on the card's chip.",
				items: { type: 'string', maxLength: 5000 },
			},
			read_method: {
				type: 'string',
				nullable: true,
				description: 'How card details were read in this transaction.',
				enum: [
					'contact_emv',
					'contactless_emv',
					'contactless_magstripe_mode',
					'magnetic_stripe_fallback',
					'magnetic_stripe_track2',
				],
			},
			reader: {
				type: 'string',
				description:
					'ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.',
				maxLength: 5000,
			},
			receipt: {
				nullable: true,
				description:
					'A collection of fields required to be displayed on receipts. Only required for EMV transactions.',
				anyOf: [{ $ref: 'payment_method_details_card_present_receipt' }],
			},
			wallet: {
				$ref: 'payment_flows_private_payment_methods_card_present_common_wallet',
			},
		},
	}),
	payment_method_details_card_present_offline: () => ({
		type: 'object',
		description: '',
		required: ['stored_at', 'type'],
		properties: {
			stored_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description: 'Time at which the payment was collected while offline',
			},
			type: {
				type: 'string',
				nullable: true,
				description:
					'The method used to process this payment method offline. Only deferred is allowed.',
				enum: ['deferred'],
			},
		},
	}),
};
