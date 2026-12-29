// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const invoiceItemShape = z.union([
	z.strictObject({
		variant_id: z.string().min(1),
		quantity: z.int().min(1).max(999999).optional(),
	}),
	z.strictObject({
		variant: z.strictObject({
			allow_multiple_quantity: z.union([z.boolean(), z.null()]).optional(),
			application_fee_amount: z.union([z.number(), z.null()]).optional(),
			billing_period: z.union([z.int().min(2).max(365), z.null()]).optional(),
			billing_type: z
				.union([
					z.union([
						z.literal(null),
						z.literal('renewal'),
						z.literal('one_time'),
					]),
					z.null(),
				])
				.optional(),
			currency: z.enum([
				'usd',
				'sgd',
				'inr',
				'aud',
				'brl',
				'cad',
				'dkk',
				'eur',
				'nok',
				'gbp',
				'sek',
				'chf',
				'hkd',
				'huf',
				'jpy',
				'mxn',
				'myr',
				'pln',
				'czk',
				'nzd',
				'aed',
				'eth',
				'ape',
				'cop',
				'ron',
				'thb',
				'bgn',
				'idr',
				'dop',
				'php',
				'try',
				'krw',
				'twd',
				'vnd',
				'pkr',
				'clp',
				'uyu',
				'ars',
				'zar',
				'dzd',
				'tnd',
				'mad',
				'kes',
				'kwd',
				'jod',
				'all',
				'xcd',
				'amd',
				'bsd',
				'bhd',
				'bob',
				'bam',
				'khr',
				'crc',
				'xof',
				'egp',
				'etb',
				'gmd',
				'ghs',
				'gtq',
				'gyd',
				'ils',
				'jmd',
				'mop',
				'mga',
				'mur',
				'mdl',
				'mnt',
				'nad',
				'ngn',
				'mkd',
				'omr',
				'pyg',
				'pen',
				'qar',
				'rwf',
				'sar',
				'rsd',
				'lkr',
				'tzs',
				'ttd',
				'uzs',
				'rub',
				'btc',
				'cny',
				'usdt',
				'kzt',
				'awg',
				'whop_usd',
				'xau',
				'hnl',
			]),
			description: z.union([z.string(), z.null()]).optional(),
			expiration_days: z.union([z.int(), z.null()]).optional(),
			force_create_new_plan: z.union([z.boolean(), z.null()]).optional(),
			initial_price: z.union([z.number(), z.null()]).optional(),
			internal_notes: z.union([z.string(), z.null()]).optional(),
			override_tax_type: z
				.union([
					z.union([
						z.literal(null),
						z.literal('exclusive'),
						z.literal('inclusive'),
						z.literal('unspecified'),
					]),
					z.null(),
				])
				.optional(),
			product: z
				.union([
					z.strictObject({
						collect_shipping_address: z
							.union([z.boolean(), z.null()])
							.optional(),
						custom_statement_descriptor: z
							.union([z.string(), z.null()])
							.optional(),
						description: z.union([z.string(), z.null()]).optional(),
						external_identifier: z.string(),
						global_affiliate_percentage: z
							.union([z.number(), z.null()])
							.optional(),
						global_affiliate_status: z
							.union([
								z.union([
									z.literal(null),
									z.literal('enabled'),
									z.literal('disabled'),
								]),
								z.null(),
							])
							.optional(),
						headline: z.union([z.string(), z.null()]).optional(),
						product_tax_code_id: z.union([z.string(), z.null()]).optional(),
						redirect_purchase_url: z.union([z.string(), z.null()]).optional(),
						route: z.union([z.string(), z.null()]).optional(),
						title: z.string(),
						visibility: z
							.enum(['visible', 'hidden', 'archived', 'quick_link'])
							.optional(),
					}),
					z.null(),
				])
				.optional(),
			product_id: z.union([z.string(), z.null()]).optional(),
			redirect_url: z.union([z.string(), z.null()]).optional(),
			renewal_price: z.union([z.number(), z.null()]).optional(),
			split_pay_required_payments: z.union([z.int(), z.null()]).optional(),
			title: z.union([z.string(), z.null()]).optional(),
			trial_period_days: z.union([z.int(), z.null()]).optional(),
			visibility: z
				.union([
					z.union([
						z.literal(null),
						z.literal('visible'),
						z.literal('hidden'),
						z.literal('archived'),
						z.literal('quick_link'),
					]),
					z.null(),
				])
				.optional(),
		}),
		quantity: z.int().min(1).max(999999).optional(),
		description: z.string().max(1000).nullish(),
	}),
]);

const invoiceItem = invoiceItemShape.refine(
	(item) =>
		!('variant' in item) ||
		item.variant.allow_multiple_quantity !== false ||
		(item.quantity ?? 1) <= 1,
	'This invoice variant permits a quantity of one.',
);

const invoiceItems = z
	.array(invoiceItem)
	.min(1)
	.max(50)
	.refine((items) => {
		const ids = items.flatMap((item) =>
			'variant_id' in item ? [item.variant_id] : [],
		);
		return new Set(ids).size === ids.length;
	}, 'Each invoice variant may appear only once. Use quantity for additional units.');

const operations = {
	'checkoutConfigurations.list': define(
		'GET',
		'/api/v1/checkout_configurations',
		{
			account_id: z.string(),
			variant_id: z.string().optional(),
			created_before: z.string().optional(),
			created_after: z.string().optional(),
			order: z.enum(['created_at']).optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						account_id: z.string().nullish(),
						affiliate_code: z.unknown().nullish(),
						created_at: z.string().nullish(),
						currency: z.unknown().nullish(),
						effective_payment_method_configuration: z.unknown().nullish(),
						id: z.string().nullish(),
						metadata: z.unknown().nullish(),
						mode: z.string().nullish(),
						payment_method_configuration: z.unknown().nullish(),
						purchase_url: z.unknown().nullish(),
						redirect_url: z.unknown().nullish(),
						three_ds_level: z.unknown().nullish(),
						updated_at: z.string().nullish(),
						variant: z.unknown().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'account_id',
				'variant_id',
				'created_before',
				'created_after',
				'order',
				'direction',
				'first',
				'after',
			],
		},
	),
	'checkoutConfigurations.create': define(
		'POST',
		'/api/v1/checkout_configurations',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z
				.strictObject({
					account_id: z.string().optional(),
					affiliate_code: z.union([z.string(), z.null()]).optional(),
					checkout_styling: z
						.union([
							z.strictObject({
								background_color: z.union([z.string(), z.null()]).optional(),
								border_style: z
									.union([
										z.union([
											z.literal('rounded'),
											z.literal('pill'),
											z.literal('rectangular'),
											z.literal(null),
										]),
										z.null(),
									])
									.optional(),
								button_color: z.union([z.string(), z.null()]).optional(),
								font_family: z.union([z.string(), z.null()]).optional(),
							}),
							z.null(),
						])
						.optional(),
					currency: z.union([z.string(), z.null()]).optional(),
					metadata: z.record(z.string(), z.string()).nullish(),
					mode: z.enum(['payment', 'setup']).optional(),
					payment_method_configuration: z
						.union([
							z.strictObject({
								disabled: z
									.array(
										z.enum([
											'acss_debit',
											'addi',
											'affirm',
											'afterpay_clearpay',
											'alipay',
											'alipayhk',
											'alma',
											'alma_3x',
											'alma_4x',
											'amazon_pay',
											'apple',
											'apple_pay',
											'au_bank_transfer',
											'au_becs_debit',
											'bacs_debit',
											'bancolombia',
											'bancontact',
											'bank_wire',
											'billie',
											'bizum',
											'blik',
											'boleto',
											'bre_b',
											'ca_bank_transfer',
											'capchase_pay',
											'card',
											'card_present',
											'card_installments_three',
											'card_installments_six',
											'card_installments_twelve',
											'cashapp',
											'claritypay',
											'coinbase',
											'crypto',
											'crypto_subscription',
											'custom',
											'customer_balance',
											'demo_pay',
											'duitnow_qr',
											'efecty',
											'eps',
											'eu_bank_transfer',
											'fpx',
											'flex_pay',
											'gb_bank_transfer',
											'gcash',
											'giropay',
											'google_pay',
											'gopay',
											'grabpay',
											'id_bank_transfer',
											'ideal',
											'interac',
											'international_bank_wire',
											'kakao_pay',
											'klarna',
											'klarna_pay_later',
											'klarna_pay_now',
											'konbini',
											'kr_card',
											'kr_market',
											'kriya',
											'kueski',
											'link',
											'mb_way',
											'm_pesa',
											'mercado_pago',
											'mercado_pago_ar',
											'mercado_pago_mx',
											'mobilepay',
											'modo',
											'mondu',
											'multibanco',
											'naver_pay',
											'nequi',
											'netbanking',
											'ng_bank',
											'ng_bank_transfer',
											'ng_card',
											'ng_market',
											'ng_ussd',
											'ng_wallet',
											'nupay',
											'nz_bank_account',
											'oney',
											'oney_3x',
											'oney_4x',
											'opay',
											'oxxo',
											'p24',
											'pago_efectivo',
											'pse',
											'pay_by_bank',
											'payco',
											'paynow',
											'paypal',
											'paypal_express',
											'paypay',
											'payto',
											'payto_email',
											'payto_phone',
											'payto_bank_account',
											'pix',
											'pix_automatico',
											'platform_balance',
											'promptpay',
											'qris',
											'rapipago',
											'rechnung',
											'revolut_pay',
											'samsung_pay',
											'satispay',
											'scalapay',
											'sencillito',
											'sepa_debit',
											'sequra',
											'servipag',
											'sezzle',
											'shop_pay',
											'shopeepay',
											'sofort',
											'south_korea_market',
											'spei',
											'splitit',
											'sunbit',
											'swish',
											'tabby',
											'tamara',
											'touch_n_go',
											'twint',
											'upi',
											'us_bank_account',
											'us_bank_transfer',
											'venmo',
											'verve',
											'vipps',
											'webpay',
											'wechat_pay',
											'whop_pay',
											'yape',
											'zip',
											'coinflow',
											'unknown',
										]),
									)
									.optional(),
								enabled: z
									.array(
										z.enum([
											'acss_debit',
											'addi',
											'affirm',
											'afterpay_clearpay',
											'alipay',
											'alipayhk',
											'alma',
											'alma_3x',
											'alma_4x',
											'amazon_pay',
											'apple',
											'apple_pay',
											'au_bank_transfer',
											'au_becs_debit',
											'bacs_debit',
											'bancolombia',
											'bancontact',
											'bank_wire',
											'billie',
											'bizum',
											'blik',
											'boleto',
											'bre_b',
											'ca_bank_transfer',
											'capchase_pay',
											'card',
											'card_present',
											'card_installments_three',
											'card_installments_six',
											'card_installments_twelve',
											'cashapp',
											'claritypay',
											'coinbase',
											'crypto',
											'crypto_subscription',
											'custom',
											'customer_balance',
											'demo_pay',
											'duitnow_qr',
											'efecty',
											'eps',
											'eu_bank_transfer',
											'fpx',
											'flex_pay',
											'gb_bank_transfer',
											'gcash',
											'giropay',
											'google_pay',
											'gopay',
											'grabpay',
											'id_bank_transfer',
											'ideal',
											'interac',
											'international_bank_wire',
											'kakao_pay',
											'klarna',
											'klarna_pay_later',
											'klarna_pay_now',
											'konbini',
											'kr_card',
											'kr_market',
											'kriya',
											'kueski',
											'link',
											'mb_way',
											'm_pesa',
											'mercado_pago',
											'mercado_pago_ar',
											'mercado_pago_mx',
											'mobilepay',
											'modo',
											'mondu',
											'multibanco',
											'naver_pay',
											'nequi',
											'netbanking',
											'ng_bank',
											'ng_bank_transfer',
											'ng_card',
											'ng_market',
											'ng_ussd',
											'ng_wallet',
											'nupay',
											'nz_bank_account',
											'oney',
											'oney_3x',
											'oney_4x',
											'opay',
											'oxxo',
											'p24',
											'pago_efectivo',
											'pse',
											'pay_by_bank',
											'payco',
											'paynow',
											'paypal',
											'paypal_express',
											'paypay',
											'payto',
											'payto_email',
											'payto_phone',
											'payto_bank_account',
											'pix',
											'pix_automatico',
											'platform_balance',
											'promptpay',
											'qris',
											'rapipago',
											'rechnung',
											'revolut_pay',
											'samsung_pay',
											'satispay',
											'scalapay',
											'sencillito',
											'sepa_debit',
											'sequra',
											'servipag',
											'sezzle',
											'shop_pay',
											'shopeepay',
											'sofort',
											'south_korea_market',
											'spei',
											'splitit',
											'sunbit',
											'swish',
											'tabby',
											'tamara',
											'touch_n_go',
											'twint',
											'upi',
											'us_bank_account',
											'us_bank_transfer',
											'venmo',
											'verve',
											'vipps',
											'webpay',
											'wechat_pay',
											'whop_pay',
											'yape',
											'zip',
											'coinflow',
											'unknown',
										]),
									)
									.optional(),
								include_platform_defaults: z.boolean().optional(),
							}),
							z.null(),
						])
						.optional(),
					redirect_url: z.union([z.string(), z.null()]).optional(),
					three_ds_level: z
						.union([
							z.union([
								z.literal('mandate_challenge'),
								z.literal('mandate_if_required'),
								z.literal('frictionless_if_required'),
								z.literal(null),
							]),
							z.null(),
						])
						.optional(),
					variant: z
						.union([
							z.strictObject({
								account_id: z.union([z.string(), z.null()]).optional(),
								application_fee_amount: z
									.union([z.number(), z.null()])
									.optional(),
								billing_period: z.union([z.int(), z.null()]).optional(),
								billing_type: z
									.union([
										z.union([
											z.literal('renewal'),
											z.literal('one_time'),
											z.literal(null),
										]),
										z.null(),
									])
									.optional(),
								currency: z.union([z.string(), z.null()]).optional(),
								description: z.union([z.string(), z.null()]).optional(),
								expiration_days: z.union([z.int(), z.null()]).optional(),
								force_create_new_plan: z
									.union([z.boolean(), z.null()])
									.optional(),
								initial_price: z.union([z.number(), z.null()]).optional(),
								metadata: z.record(z.string(), z.string()).nullish(),
								override_tax_type: z.union([z.string(), z.null()]).optional(),
								payment_method_configuration: z
									.union([
										z.strictObject({
											disabled: z
												.array(
													z.enum([
														'acss_debit',
														'addi',
														'affirm',
														'afterpay_clearpay',
														'alipay',
														'alipayhk',
														'alma',
														'alma_3x',
														'alma_4x',
														'amazon_pay',
														'apple',
														'apple_pay',
														'au_bank_transfer',
														'au_becs_debit',
														'bacs_debit',
														'bancolombia',
														'bancontact',
														'bank_wire',
														'billie',
														'bizum',
														'blik',
														'boleto',
														'bre_b',
														'ca_bank_transfer',
														'capchase_pay',
														'card',
														'card_present',
														'card_installments_three',
														'card_installments_six',
														'card_installments_twelve',
														'cashapp',
														'claritypay',
														'coinbase',
														'crypto',
														'crypto_subscription',
														'custom',
														'customer_balance',
														'demo_pay',
														'duitnow_qr',
														'efecty',
														'eps',
														'eu_bank_transfer',
														'fpx',
														'flex_pay',
														'gb_bank_transfer',
														'gcash',
														'giropay',
														'google_pay',
														'gopay',
														'grabpay',
														'id_bank_transfer',
														'ideal',
														'interac',
														'international_bank_wire',
														'kakao_pay',
														'klarna',
														'klarna_pay_later',
														'klarna_pay_now',
														'konbini',
														'kr_card',
														'kr_market',
														'kriya',
														'kueski',
														'link',
														'mb_way',
														'm_pesa',
														'mercado_pago',
														'mercado_pago_ar',
														'mercado_pago_mx',
														'mobilepay',
														'modo',
														'mondu',
														'multibanco',
														'naver_pay',
														'nequi',
														'netbanking',
														'ng_bank',
														'ng_bank_transfer',
														'ng_card',
														'ng_market',
														'ng_ussd',
														'ng_wallet',
														'nupay',
														'nz_bank_account',
														'oney',
														'oney_3x',
														'oney_4x',
														'opay',
														'oxxo',
														'p24',
														'pago_efectivo',
														'pse',
														'pay_by_bank',
														'payco',
														'paynow',
														'paypal',
														'paypal_express',
														'paypay',
														'payto',
														'payto_email',
														'payto_phone',
														'payto_bank_account',
														'pix',
														'pix_automatico',
														'platform_balance',
														'promptpay',
														'qris',
														'rapipago',
														'rechnung',
														'revolut_pay',
														'samsung_pay',
														'satispay',
														'scalapay',
														'sencillito',
														'sepa_debit',
														'sequra',
														'servipag',
														'sezzle',
														'shop_pay',
														'shopeepay',
														'sofort',
														'south_korea_market',
														'spei',
														'splitit',
														'sunbit',
														'swish',
														'tabby',
														'tamara',
														'touch_n_go',
														'twint',
														'upi',
														'us_bank_account',
														'us_bank_transfer',
														'venmo',
														'verve',
														'vipps',
														'webpay',
														'wechat_pay',
														'whop_pay',
														'yape',
														'zip',
														'coinflow',
														'unknown',
													]),
												)
												.optional(),
											enabled: z
												.array(
													z.enum([
														'acss_debit',
														'addi',
														'affirm',
														'afterpay_clearpay',
														'alipay',
														'alipayhk',
														'alma',
														'alma_3x',
														'alma_4x',
														'amazon_pay',
														'apple',
														'apple_pay',
														'au_bank_transfer',
														'au_becs_debit',
														'bacs_debit',
														'bancolombia',
														'bancontact',
														'bank_wire',
														'billie',
														'bizum',
														'blik',
														'boleto',
														'bre_b',
														'ca_bank_transfer',
														'capchase_pay',
														'card',
														'card_present',
														'card_installments_three',
														'card_installments_six',
														'card_installments_twelve',
														'cashapp',
														'claritypay',
														'coinbase',
														'crypto',
														'crypto_subscription',
														'custom',
														'customer_balance',
														'demo_pay',
														'duitnow_qr',
														'efecty',
														'eps',
														'eu_bank_transfer',
														'fpx',
														'flex_pay',
														'gb_bank_transfer',
														'gcash',
														'giropay',
														'google_pay',
														'gopay',
														'grabpay',
														'id_bank_transfer',
														'ideal',
														'interac',
														'international_bank_wire',
														'kakao_pay',
														'klarna',
														'klarna_pay_later',
														'klarna_pay_now',
														'konbini',
														'kr_card',
														'kr_market',
														'kriya',
														'kueski',
														'link',
														'mb_way',
														'm_pesa',
														'mercado_pago',
														'mercado_pago_ar',
														'mercado_pago_mx',
														'mobilepay',
														'modo',
														'mondu',
														'multibanco',
														'naver_pay',
														'nequi',
														'netbanking',
														'ng_bank',
														'ng_bank_transfer',
														'ng_card',
														'ng_market',
														'ng_ussd',
														'ng_wallet',
														'nupay',
														'nz_bank_account',
														'oney',
														'oney_3x',
														'oney_4x',
														'opay',
														'oxxo',
														'p24',
														'pago_efectivo',
														'pse',
														'pay_by_bank',
														'payco',
														'paynow',
														'paypal',
														'paypal_express',
														'paypay',
														'payto',
														'payto_email',
														'payto_phone',
														'payto_bank_account',
														'pix',
														'pix_automatico',
														'platform_balance',
														'promptpay',
														'qris',
														'rapipago',
														'rechnung',
														'revolut_pay',
														'samsung_pay',
														'satispay',
														'scalapay',
														'sencillito',
														'sepa_debit',
														'sequra',
														'servipag',
														'sezzle',
														'shop_pay',
														'shopeepay',
														'sofort',
														'south_korea_market',
														'spei',
														'splitit',
														'sunbit',
														'swish',
														'tabby',
														'tamara',
														'touch_n_go',
														'twint',
														'upi',
														'us_bank_account',
														'us_bank_transfer',
														'venmo',
														'verve',
														'vipps',
														'webpay',
														'wechat_pay',
														'whop_pay',
														'yape',
														'zip',
														'coinflow',
														'unknown',
													]),
												)
												.optional(),
											include_platform_defaults: z.boolean().optional(),
										}),
										z.null(),
									])
									.optional(),
								product_id: z.union([z.string(), z.null()]).optional(),
								release_method: z
									.union([
										z.union([
											z.literal('buy_now'),
											z.literal('waitlist'),
											z.literal(null),
										]),
										z.null(),
									])
									.optional(),
								renewal_price: z.union([z.number(), z.null()]).optional(),
								stock: z.union([z.int(), z.null()]).optional(),
								three_ds_level: z
									.union([
										z.union([
											z.literal('mandate_challenge'),
											z.literal('mandate_if_required'),
											z.literal('frictionless_if_required'),
											z.literal(null),
										]),
										z.null(),
									])
									.optional(),
								title: z.union([z.string(), z.null()]).optional(),
								trial_period_days: z.union([z.int(), z.null()]).optional(),
								unlimited_stock: z.union([z.boolean(), z.null()]).optional(),
								visibility: z
									.union([
										z.union([
											z.literal('visible'),
											z.literal('hidden'),
											z.literal('archived'),
											z.literal('quick_link'),
											z.literal(null),
										]),
										z.null(),
									])
									.optional(),
							}),
							z.null(),
						])
						.optional(),
					variant_id: z.union([z.string(), z.null()]).optional(),
				})
				.optional(),
		},
		z.looseObject({
			account_id: z.string().nullish(),
			affiliate_code: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.union([z.string(), z.null()]).nullish(),
			effective_payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.unknown()).nullish(),
						enabled: z.array(z.unknown()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			id: z.string().nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			mode: z.string().nullish(),
			payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.unknown()).nullish(),
						enabled: z.array(z.unknown()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			purchase_url: z.union([z.string(), z.null()]).nullish(),
			redirect_url: z.union([z.string(), z.null()]).nullish(),
			three_ds_level: z.union([z.string(), z.null()]).nullish(),
			updated_at: z.string().nullish(),
			variant: z
				.union([
					z.looseObject({
						adaptive_pricing_enabled: z.boolean().nullish(),
						billing_period: z.unknown().nullish(),
						billing_type: z.string().nullish(),
						currency: z.string().nullish(),
						expiration_days: z.unknown().nullish(),
						id: z.string().nullish(),
						initial_price: z.number().nullish(),
						release_method: z.string().nullish(),
						renewal_price: z.number().nullish(),
						three_ds_level: z.unknown().nullish(),
						trial_period_days: z.unknown().nullish(),
						visibility: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'checkoutConfigurations.delete': define(
		'DELETE',
		'/api/v1/checkout_configurations/{id}',
		{ id: z.string().min(1) },
		z.looseObject({ deleted: z.boolean().nullish(), id: z.string().nullish() }),
		{},
	),
	'checkoutConfigurations.get': define(
		'GET',
		'/api/v1/checkout_configurations/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			account_id: z.string().nullish(),
			affiliate_code: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.union([z.string(), z.null()]).nullish(),
			effective_payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.unknown()).nullish(),
						enabled: z.array(z.unknown()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			id: z.string().nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			mode: z.string().nullish(),
			payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.unknown()).nullish(),
						enabled: z.array(z.unknown()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			purchase_url: z.union([z.string(), z.null()]).nullish(),
			redirect_url: z.union([z.string(), z.null()]).nullish(),
			three_ds_level: z.union([z.string(), z.null()]).nullish(),
			updated_at: z.string().nullish(),
			variant: z
				.union([
					z.looseObject({
						adaptive_pricing_enabled: z.boolean().nullish(),
						billing_period: z.unknown().nullish(),
						billing_type: z.string().nullish(),
						currency: z.string().nullish(),
						expiration_days: z.unknown().nullish(),
						id: z.string().nullish(),
						initial_price: z.number().nullish(),
						release_method: z.string().nullish(),
						renewal_price: z.number().nullish(),
						three_ds_level: z.unknown().nullish(),
						trial_period_days: z.unknown().nullish(),
						visibility: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{},
	),
	'invoices.list': define(
		'GET',
		'/api/v1/invoices',
		{
			account_id: z.string().optional(),
			status: z
				.enum([
					'draft',
					'open',
					'authorized',
					'paid',
					'pending',
					'uncollectible',
					'unresolved',
					'void',
				])
				.optional(),
			statuses: z
				.array(
					z.enum([
						'draft',
						'open',
						'authorized',
						'paid',
						'pending',
						'uncollectible',
						'unresolved',
						'void',
					]),
				)
				.optional(),
			overdue: z.boolean().optional(),
			scheduled: z.boolean().optional(),
			member_id: z.string().optional(),
			product_id: z.string().optional(),
			variant_id: z.string().optional(),
			query: z.string().max(255).optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			order: z
				.enum(['created_at', 'due_at', 'status', 'scheduled_send_at'])
				.optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
			include_total_count: z.boolean().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						account: z
							.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
							})
							.nullish(),
						account_id: z.string().nullish(),
						amount_due: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						billing_address: z
							.union([
								z.looseObject({
									city: z.unknown().nullish(),
									country: z.unknown().nullish(),
									line1: z.unknown().nullish(),
									line2: z.unknown().nullish(),
									name: z.unknown().nullish(),
									postal_code: z.unknown().nullish(),
									state: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						buyer_fee_amount: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						buyer_fee_percentage: z.number().nullish(),
						charge_at_subscription_start: z.boolean().nullish(),
						checkout_link: z.unknown().nullish(),
						created_at: z.string().nullish(),
						customer_name: z.unknown().nullish(),
						deletable: z.boolean().nullish(),
						due_at: z.unknown().nullish(),
						email_address: z.unknown().nullish(),
						id: z.string().nullish(),
						invoice_prefix: z.unknown().nullish(),
						issued_at: z.unknown().nullish(),
						line_items: z
							.array(
								z.looseObject({
									description: z.unknown().nullish(),
									discount_amount: z.unknown().nullish(),
									id: z.unknown().nullish(),
									initial_price: z.unknown().nullish(),
									label: z.unknown().nullish(),
									product_id: z.unknown().nullish(),
									quantity: z.unknown().nullish(),
									subtotal: z.unknown().nullish(),
									tax_amount: z.unknown().nullish(),
									trial_period_days: z.unknown().nullish(),
									unit_amount: z.unknown().nullish(),
									variant_id: z.unknown().nullish(),
								}),
							)
							.nullish(),
						mailing_address_id: z.unknown().nullish(),
						member_id: z.unknown().nullish(),
						membership_id: z.unknown().nullish(),
						memo: z.unknown().nullish(),
						metadata: z.record(z.string(), z.string()).nullish(),
						number: z.string().nullish(),
						object: z.string().nullish(),
						overdue: z.boolean().nullish(),
						paid_at: z.unknown().nullish(),
						payment_method_configuration: z
							.union([
								z.looseObject({
									disabled: z.unknown().nullish(),
									enabled: z.unknown().nullish(),
									include_platform_defaults: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						payment_method_id: z.unknown().nullish(),
						pdf_download_url: z.unknown().nullish(),
						quote: z
							.union([
								z.looseObject({
									accepted_at: z.unknown().nullish(),
									amount_paid: z.unknown().nullish(),
									amount_remaining: z.unknown().nullish(),
									deposit_amount: z.unknown().nullish(),
									deposit_percentage: z.unknown().nullish(),
									invoice_ids: z.unknown().nullish(),
									payment_url: z.unknown().nullish(),
									sent_at: z.unknown().nullish(),
									signature_url: z.unknown().nullish(),
									signer_email: z.unknown().nullish(),
									signer_name: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						recipient_emails: z.array(z.string()).nullish(),
						scheduled_charge_at: z.unknown().nullish(),
						scheduled_collection_method: z.unknown().nullish(),
						scheduled_send_at: z.unknown().nullish(),
						sends_on_due_date: z.boolean().nullish(),
						status: z.string().nullish(),
						subscription_starts_at: z.unknown().nullish(),
						subtotal: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						tax_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						time_zone: z.string().nullish(),
						total: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						totals_status: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
					total_count: z.union([z.number(), z.null()]).nullish(),
					total_count_capped: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'account_id',
				'status',
				'statuses',
				'overdue',
				'scheduled',
				'member_id',
				'product_id',
				'variant_id',
				'query',
				'created_after',
				'created_before',
				'order',
				'direction',
				'first',
				'after',
				'last',
				'before',
				'include_total_count',
			],
		},
	),
	'invoices.create': define(
		'POST',
		'/api/v1/invoices',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				account_id: z.string(),
				billing_address: z
					.union([
						z.strictObject({
							city: z.string(),
							country: z.string(),
							line1: z.string(),
							line2: z.union([z.string(), z.null()]).optional(),
							name: z.union([z.string(), z.null()]).optional(),
							phone: z.union([z.string(), z.null()]).optional(),
							postal_code: z.string(),
							state: z.union([z.string(), z.null()]).optional(),
						}),
						z.null(),
					])
					.optional(),
				buyer_fee_percentage: z.number().min(0).max(100).optional(),
				charge_at_subscription_start: z.boolean().optional(),
				customer_name: z.union([z.string(), z.null()]).optional(),
				due_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
				email_address: z.union([z.string(), z.null()]).optional(),
				items: invoiceItems,
				mailing_address_id: z.union([z.string(), z.null()]).optional(),
				member_id: z.union([z.string(), z.null()]).optional(),
				memo: z.union([z.string().max(1000), z.null()]).optional(),
				metadata: z.record(z.string(), z.string()).optional(),
				payment_method_configuration: z
					.union([
						z.strictObject({
							disabled: z.array(
								z.enum([
									'acss_debit',
									'addi',
									'affirm',
									'afterpay_clearpay',
									'alipay',
									'alipayhk',
									'alma',
									'alma_3x',
									'alma_4x',
									'amazon_pay',
									'apple',
									'apple_pay',
									'au_bank_transfer',
									'au_becs_debit',
									'bacs_debit',
									'bancolombia',
									'bancontact',
									'bank_wire',
									'billie',
									'bizum',
									'blik',
									'boleto',
									'bre_b',
									'ca_bank_transfer',
									'capchase_pay',
									'card',
									'card_present',
									'card_installments_three',
									'card_installments_six',
									'card_installments_twelve',
									'cashapp',
									'claritypay',
									'coinbase',
									'crypto',
									'crypto_subscription',
									'custom',
									'customer_balance',
									'demo_pay',
									'duitnow_qr',
									'efecty',
									'eps',
									'eu_bank_transfer',
									'fpx',
									'flex_pay',
									'gb_bank_transfer',
									'gcash',
									'giropay',
									'google_pay',
									'gopay',
									'grabpay',
									'id_bank_transfer',
									'ideal',
									'interac',
									'international_bank_wire',
									'kakao_pay',
									'klarna',
									'klarna_pay_later',
									'klarna_pay_now',
									'konbini',
									'kr_card',
									'kr_market',
									'kriya',
									'kueski',
									'link',
									'mb_way',
									'm_pesa',
									'mercado_pago',
									'mercado_pago_ar',
									'mercado_pago_mx',
									'mobilepay',
									'modo',
									'mondu',
									'multibanco',
									'naver_pay',
									'nequi',
									'netbanking',
									'ng_bank',
									'ng_bank_transfer',
									'ng_card',
									'ng_market',
									'ng_ussd',
									'ng_wallet',
									'nupay',
									'nz_bank_account',
									'oney',
									'oney_3x',
									'oney_4x',
									'opay',
									'oxxo',
									'p24',
									'pago_efectivo',
									'pse',
									'pay_by_bank',
									'payco',
									'paynow',
									'paypal',
									'paypal_express',
									'paypay',
									'payto',
									'payto_email',
									'payto_phone',
									'payto_bank_account',
									'pix',
									'pix_automatico',
									'platform_balance',
									'promptpay',
									'qris',
									'rapipago',
									'rechnung',
									'revolut_pay',
									'samsung_pay',
									'satispay',
									'scalapay',
									'sencillito',
									'sepa_debit',
									'sequra',
									'servipag',
									'sezzle',
									'shop_pay',
									'shopeepay',
									'sofort',
									'south_korea_market',
									'spei',
									'splitit',
									'sunbit',
									'swish',
									'tabby',
									'tamara',
									'touch_n_go',
									'twint',
									'upi',
									'us_bank_account',
									'us_bank_transfer',
									'venmo',
									'verve',
									'vipps',
									'webpay',
									'wechat_pay',
									'whop_pay',
									'yape',
									'zip',
									'coinflow',
									'unknown',
								]),
							),
							enabled: z.array(
								z.enum([
									'acss_debit',
									'addi',
									'affirm',
									'afterpay_clearpay',
									'alipay',
									'alipayhk',
									'alma',
									'alma_3x',
									'alma_4x',
									'amazon_pay',
									'apple',
									'apple_pay',
									'au_bank_transfer',
									'au_becs_debit',
									'bacs_debit',
									'bancolombia',
									'bancontact',
									'bank_wire',
									'billie',
									'bizum',
									'blik',
									'boleto',
									'bre_b',
									'ca_bank_transfer',
									'capchase_pay',
									'card',
									'card_present',
									'card_installments_three',
									'card_installments_six',
									'card_installments_twelve',
									'cashapp',
									'claritypay',
									'coinbase',
									'crypto',
									'crypto_subscription',
									'custom',
									'customer_balance',
									'demo_pay',
									'duitnow_qr',
									'efecty',
									'eps',
									'eu_bank_transfer',
									'fpx',
									'flex_pay',
									'gb_bank_transfer',
									'gcash',
									'giropay',
									'google_pay',
									'gopay',
									'grabpay',
									'id_bank_transfer',
									'ideal',
									'interac',
									'international_bank_wire',
									'kakao_pay',
									'klarna',
									'klarna_pay_later',
									'klarna_pay_now',
									'konbini',
									'kr_card',
									'kr_market',
									'kriya',
									'kueski',
									'link',
									'mb_way',
									'm_pesa',
									'mercado_pago',
									'mercado_pago_ar',
									'mercado_pago_mx',
									'mobilepay',
									'modo',
									'mondu',
									'multibanco',
									'naver_pay',
									'nequi',
									'netbanking',
									'ng_bank',
									'ng_bank_transfer',
									'ng_card',
									'ng_market',
									'ng_ussd',
									'ng_wallet',
									'nupay',
									'nz_bank_account',
									'oney',
									'oney_3x',
									'oney_4x',
									'opay',
									'oxxo',
									'p24',
									'pago_efectivo',
									'pse',
									'pay_by_bank',
									'payco',
									'paynow',
									'paypal',
									'paypal_express',
									'paypay',
									'payto',
									'payto_email',
									'payto_phone',
									'payto_bank_account',
									'pix',
									'pix_automatico',
									'platform_balance',
									'promptpay',
									'qris',
									'rapipago',
									'rechnung',
									'revolut_pay',
									'samsung_pay',
									'satispay',
									'scalapay',
									'sencillito',
									'sepa_debit',
									'sequra',
									'servipag',
									'sezzle',
									'shop_pay',
									'shopeepay',
									'sofort',
									'south_korea_market',
									'spei',
									'splitit',
									'sunbit',
									'swish',
									'tabby',
									'tamara',
									'touch_n_go',
									'twint',
									'upi',
									'us_bank_account',
									'us_bank_transfer',
									'venmo',
									'verve',
									'vipps',
									'webpay',
									'wechat_pay',
									'whop_pay',
									'yape',
									'zip',
									'coinflow',
									'unknown',
								]),
							),
							include_platform_defaults: z.boolean().optional(),
						}),
						z.null(),
					])
					.optional(),
				payment_method_id: z.union([z.string(), z.null()]).optional(),
				recipient_emails: z.array(z.email()).max(50).optional(),
				subscription_starts_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
				time_zone: z.union([z.string(), z.null()]).optional(),
			}),
		},
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			account_id: z.string().nullish(),
			amount_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			buyer_fee_amount: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			buyer_fee_percentage: z.number().nullish(),
			charge_at_subscription_start: z.boolean().nullish(),
			checkout_link: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			customer_name: z.union([z.string(), z.null()]).nullish(),
			deletable: z.boolean().nullish(),
			due_at: z.union([z.string(), z.null()]).nullish(),
			email_address: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			invoice_prefix: z.union([z.string(), z.null()]).nullish(),
			issued_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						description: z.unknown().nullish(),
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						initial_price: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						quantity: z.number().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						tax_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						trial_period_days: z.unknown().nullish(),
						unit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
					}),
				)
				.nullish(),
			mailing_address_id: z.union([z.string(), z.null()]).nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			memo: z.union([z.string(), z.null()]).nullish(),
			metadata: z.record(z.string(), z.string()).nullish(),
			number: z.string().nullish(),
			object: z.string().nullish(),
			overdue: z.boolean().nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			pdf_download_url: z.union([z.string(), z.null()]).nullish(),
			quote: z
				.union([
					z.looseObject({
						accepted_at: z.unknown().nullish(),
						amount_paid: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						amount_remaining: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						deposit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						deposit_percentage: z.unknown().nullish(),
						invoice_ids: z.array(z.string()).nullish(),
						payment_url: z.unknown().nullish(),
						sent_at: z.string().nullish(),
						signature_url: z.unknown().nullish(),
						signer_email: z.unknown().nullish(),
						signer_name: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			recipient_emails: z.array(z.string()).nullish(),
			scheduled_charge_at: z.union([z.string(), z.null()]).nullish(),
			scheduled_collection_method: z.union([z.string(), z.null()]).nullish(),
			scheduled_send_at: z.union([z.string(), z.null()]).nullish(),
			sends_on_due_date: z.boolean().nullish(),
			status: z.string().nullish(),
			subscription_starts_at: z.union([z.string(), z.null()]).nullish(),
			subtotal: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			tax_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			time_zone: z.string().nullish(),
			total: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			totals_status: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'invoices.delete': define(
		'DELETE',
		'/api/v1/invoices/{id}',
		{ id: z.string().min(1) },
		z.looseObject({ deleted: z.boolean().nullish(), id: z.string().nullish() }),
		{},
	),
	'invoices.get': define(
		'GET',
		'/api/v1/invoices/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			account_id: z.string().nullish(),
			amount_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			buyer_fee_amount: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			buyer_fee_percentage: z.number().nullish(),
			charge_at_subscription_start: z.boolean().nullish(),
			checkout_link: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			customer_name: z.union([z.string(), z.null()]).nullish(),
			deletable: z.boolean().nullish(),
			due_at: z.union([z.string(), z.null()]).nullish(),
			email_address: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			invoice_prefix: z.union([z.string(), z.null()]).nullish(),
			issued_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						description: z.unknown().nullish(),
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						initial_price: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						quantity: z.number().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						tax_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						trial_period_days: z.unknown().nullish(),
						unit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
					}),
				)
				.nullish(),
			mailing_address_id: z.union([z.string(), z.null()]).nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			memo: z.union([z.string(), z.null()]).nullish(),
			metadata: z.record(z.string(), z.string()).nullish(),
			number: z.string().nullish(),
			object: z.string().nullish(),
			overdue: z.boolean().nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			pdf_download_url: z.union([z.string(), z.null()]).nullish(),
			quote: z
				.union([
					z.looseObject({
						accepted_at: z.unknown().nullish(),
						amount_paid: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						amount_remaining: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						deposit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						deposit_percentage: z.unknown().nullish(),
						invoice_ids: z.array(z.string()).nullish(),
						payment_url: z.unknown().nullish(),
						sent_at: z.string().nullish(),
						signature_url: z.unknown().nullish(),
						signer_email: z.unknown().nullish(),
						signer_name: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			recipient_emails: z.array(z.string()).nullish(),
			scheduled_charge_at: z.union([z.string(), z.null()]).nullish(),
			scheduled_collection_method: z.union([z.string(), z.null()]).nullish(),
			scheduled_send_at: z.union([z.string(), z.null()]).nullish(),
			sends_on_due_date: z.boolean().nullish(),
			status: z.string().nullish(),
			subscription_starts_at: z.union([z.string(), z.null()]).nullish(),
			subtotal: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			tax_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			time_zone: z.string().nullish(),
			total: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			totals_status: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{},
	),
	'invoices.update': define(
		'PATCH',
		'/api/v1/invoices/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				billing_address: z
					.union([
						z.strictObject({
							city: z.string(),
							country: z.string(),
							line1: z.string(),
							line2: z.union([z.string(), z.null()]).optional(),
							name: z.union([z.string(), z.null()]).optional(),
							phone: z.union([z.string(), z.null()]).optional(),
							postal_code: z.string(),
							state: z.union([z.string(), z.null()]).optional(),
						}),
						z.null(),
					])
					.optional(),
				buyer_fee_percentage: z.number().min(0).max(100).optional(),
				charge_at_subscription_start: z.boolean().optional(),
				due_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
				items: invoiceItems.optional(),
				mailing_address_id: z.union([z.string(), z.null()]).optional(),
				member_id: z.union([z.string(), z.null()]).optional(),
				memo: z.union([z.string().max(1000), z.null()]).optional(),
				metadata: z.record(z.string(), z.string()).optional(),
				payment_method_configuration: z
					.union([
						z.strictObject({
							disabled: z.array(
								z.enum([
									'acss_debit',
									'addi',
									'affirm',
									'afterpay_clearpay',
									'alipay',
									'alipayhk',
									'alma',
									'alma_3x',
									'alma_4x',
									'amazon_pay',
									'apple',
									'apple_pay',
									'au_bank_transfer',
									'au_becs_debit',
									'bacs_debit',
									'bancolombia',
									'bancontact',
									'bank_wire',
									'billie',
									'bizum',
									'blik',
									'boleto',
									'bre_b',
									'ca_bank_transfer',
									'capchase_pay',
									'card',
									'card_present',
									'card_installments_three',
									'card_installments_six',
									'card_installments_twelve',
									'cashapp',
									'claritypay',
									'coinbase',
									'crypto',
									'crypto_subscription',
									'custom',
									'customer_balance',
									'demo_pay',
									'duitnow_qr',
									'efecty',
									'eps',
									'eu_bank_transfer',
									'fpx',
									'flex_pay',
									'gb_bank_transfer',
									'gcash',
									'giropay',
									'google_pay',
									'gopay',
									'grabpay',
									'id_bank_transfer',
									'ideal',
									'interac',
									'international_bank_wire',
									'kakao_pay',
									'klarna',
									'klarna_pay_later',
									'klarna_pay_now',
									'konbini',
									'kr_card',
									'kr_market',
									'kriya',
									'kueski',
									'link',
									'mb_way',
									'm_pesa',
									'mercado_pago',
									'mercado_pago_ar',
									'mercado_pago_mx',
									'mobilepay',
									'modo',
									'mondu',
									'multibanco',
									'naver_pay',
									'nequi',
									'netbanking',
									'ng_bank',
									'ng_bank_transfer',
									'ng_card',
									'ng_market',
									'ng_ussd',
									'ng_wallet',
									'nupay',
									'nz_bank_account',
									'oney',
									'oney_3x',
									'oney_4x',
									'opay',
									'oxxo',
									'p24',
									'pago_efectivo',
									'pse',
									'pay_by_bank',
									'payco',
									'paynow',
									'paypal',
									'paypal_express',
									'paypay',
									'payto',
									'payto_email',
									'payto_phone',
									'payto_bank_account',
									'pix',
									'pix_automatico',
									'platform_balance',
									'promptpay',
									'qris',
									'rapipago',
									'rechnung',
									'revolut_pay',
									'samsung_pay',
									'satispay',
									'scalapay',
									'sencillito',
									'sepa_debit',
									'sequra',
									'servipag',
									'sezzle',
									'shop_pay',
									'shopeepay',
									'sofort',
									'south_korea_market',
									'spei',
									'splitit',
									'sunbit',
									'swish',
									'tabby',
									'tamara',
									'touch_n_go',
									'twint',
									'upi',
									'us_bank_account',
									'us_bank_transfer',
									'venmo',
									'verve',
									'vipps',
									'webpay',
									'wechat_pay',
									'whop_pay',
									'yape',
									'zip',
									'coinflow',
									'unknown',
								]),
							),
							enabled: z.array(
								z.enum([
									'acss_debit',
									'addi',
									'affirm',
									'afterpay_clearpay',
									'alipay',
									'alipayhk',
									'alma',
									'alma_3x',
									'alma_4x',
									'amazon_pay',
									'apple',
									'apple_pay',
									'au_bank_transfer',
									'au_becs_debit',
									'bacs_debit',
									'bancolombia',
									'bancontact',
									'bank_wire',
									'billie',
									'bizum',
									'blik',
									'boleto',
									'bre_b',
									'ca_bank_transfer',
									'capchase_pay',
									'card',
									'card_present',
									'card_installments_three',
									'card_installments_six',
									'card_installments_twelve',
									'cashapp',
									'claritypay',
									'coinbase',
									'crypto',
									'crypto_subscription',
									'custom',
									'customer_balance',
									'demo_pay',
									'duitnow_qr',
									'efecty',
									'eps',
									'eu_bank_transfer',
									'fpx',
									'flex_pay',
									'gb_bank_transfer',
									'gcash',
									'giropay',
									'google_pay',
									'gopay',
									'grabpay',
									'id_bank_transfer',
									'ideal',
									'interac',
									'international_bank_wire',
									'kakao_pay',
									'klarna',
									'klarna_pay_later',
									'klarna_pay_now',
									'konbini',
									'kr_card',
									'kr_market',
									'kriya',
									'kueski',
									'link',
									'mb_way',
									'm_pesa',
									'mercado_pago',
									'mercado_pago_ar',
									'mercado_pago_mx',
									'mobilepay',
									'modo',
									'mondu',
									'multibanco',
									'naver_pay',
									'nequi',
									'netbanking',
									'ng_bank',
									'ng_bank_transfer',
									'ng_card',
									'ng_market',
									'ng_ussd',
									'ng_wallet',
									'nupay',
									'nz_bank_account',
									'oney',
									'oney_3x',
									'oney_4x',
									'opay',
									'oxxo',
									'p24',
									'pago_efectivo',
									'pse',
									'pay_by_bank',
									'payco',
									'paynow',
									'paypal',
									'paypal_express',
									'paypay',
									'payto',
									'payto_email',
									'payto_phone',
									'payto_bank_account',
									'pix',
									'pix_automatico',
									'platform_balance',
									'promptpay',
									'qris',
									'rapipago',
									'rechnung',
									'revolut_pay',
									'samsung_pay',
									'satispay',
									'scalapay',
									'sencillito',
									'sepa_debit',
									'sequra',
									'servipag',
									'sezzle',
									'shop_pay',
									'shopeepay',
									'sofort',
									'south_korea_market',
									'spei',
									'splitit',
									'sunbit',
									'swish',
									'tabby',
									'tamara',
									'touch_n_go',
									'twint',
									'upi',
									'us_bank_account',
									'us_bank_transfer',
									'venmo',
									'verve',
									'vipps',
									'webpay',
									'wechat_pay',
									'whop_pay',
									'yape',
									'zip',
									'coinflow',
									'unknown',
								]),
							),
							include_platform_defaults: z.boolean().optional(),
						}),
						z.null(),
					])
					.optional(),
				payment_method_id: z.union([z.string(), z.null()]).optional(),
				recipient_emails: z.array(z.email()).max(50).optional(),
				subscription_starts_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
				time_zone: z.union([z.string(), z.null()]).optional(),
			}),
		},
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			account_id: z.string().nullish(),
			amount_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			buyer_fee_amount: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			buyer_fee_percentage: z.number().nullish(),
			charge_at_subscription_start: z.boolean().nullish(),
			checkout_link: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			customer_name: z.union([z.string(), z.null()]).nullish(),
			deletable: z.boolean().nullish(),
			due_at: z.union([z.string(), z.null()]).nullish(),
			email_address: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			invoice_prefix: z.union([z.string(), z.null()]).nullish(),
			issued_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						description: z.unknown().nullish(),
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						initial_price: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						quantity: z.number().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						tax_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						trial_period_days: z.unknown().nullish(),
						unit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
					}),
				)
				.nullish(),
			mailing_address_id: z.union([z.string(), z.null()]).nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			memo: z.union([z.string(), z.null()]).nullish(),
			metadata: z.record(z.string(), z.string()).nullish(),
			number: z.string().nullish(),
			object: z.string().nullish(),
			overdue: z.boolean().nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			pdf_download_url: z.union([z.string(), z.null()]).nullish(),
			quote: z
				.union([
					z.looseObject({
						accepted_at: z.unknown().nullish(),
						amount_paid: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						amount_remaining: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						deposit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						deposit_percentage: z.unknown().nullish(),
						invoice_ids: z.array(z.string()).nullish(),
						payment_url: z.unknown().nullish(),
						sent_at: z.string().nullish(),
						signature_url: z.unknown().nullish(),
						signer_email: z.unknown().nullish(),
						signer_name: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			recipient_emails: z.array(z.string()).nullish(),
			scheduled_charge_at: z.union([z.string(), z.null()]).nullish(),
			scheduled_collection_method: z.union([z.string(), z.null()]).nullish(),
			scheduled_send_at: z.union([z.string(), z.null()]).nullish(),
			sends_on_due_date: z.boolean().nullish(),
			status: z.string().nullish(),
			subscription_starts_at: z.union([z.string(), z.null()]).nullish(),
			subtotal: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			tax_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			time_zone: z.string().nullish(),
			total: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			totals_status: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'invoices.charge': define(
		'POST',
		'/api/v1/invoices/{id}/charge',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z
				.strictObject({
					payment_method_id: z.union([z.string(), z.null()]).optional(),
				})
				.optional(),
		},
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			account_id: z.string().nullish(),
			amount_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			buyer_fee_amount: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			buyer_fee_percentage: z.number().nullish(),
			charge_at_subscription_start: z.boolean().nullish(),
			checkout_link: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			customer_name: z.union([z.string(), z.null()]).nullish(),
			deletable: z.boolean().nullish(),
			due_at: z.union([z.string(), z.null()]).nullish(),
			email_address: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			invoice_prefix: z.union([z.string(), z.null()]).nullish(),
			issued_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						description: z.unknown().nullish(),
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						initial_price: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						quantity: z.number().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						tax_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						trial_period_days: z.unknown().nullish(),
						unit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
					}),
				)
				.nullish(),
			mailing_address_id: z.union([z.string(), z.null()]).nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			memo: z.union([z.string(), z.null()]).nullish(),
			metadata: z.record(z.string(), z.string()).nullish(),
			number: z.string().nullish(),
			object: z.string().nullish(),
			overdue: z.boolean().nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			pdf_download_url: z.union([z.string(), z.null()]).nullish(),
			quote: z
				.union([
					z.looseObject({
						accepted_at: z.unknown().nullish(),
						amount_paid: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						amount_remaining: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						deposit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						deposit_percentage: z.unknown().nullish(),
						invoice_ids: z.array(z.string()).nullish(),
						payment_url: z.unknown().nullish(),
						sent_at: z.string().nullish(),
						signature_url: z.unknown().nullish(),
						signer_email: z.unknown().nullish(),
						signer_name: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			recipient_emails: z.array(z.string()).nullish(),
			scheduled_charge_at: z.union([z.string(), z.null()]).nullish(),
			scheduled_collection_method: z.union([z.string(), z.null()]).nullish(),
			scheduled_send_at: z.union([z.string(), z.null()]).nullish(),
			sends_on_due_date: z.boolean().nullish(),
			status: z.string().nullish(),
			subscription_starts_at: z.union([z.string(), z.null()]).nullish(),
			subtotal: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			tax_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			time_zone: z.string().nullish(),
			total: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			totals_status: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'invoices.issue': define(
		'POST',
		'/api/v1/invoices/{id}/issue',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z
				.strictObject({
					charge_at: z
						.union([z.iso.datetime({ offset: true }), z.null()])
						.optional(),
					collection_method: z
						.union([
							z.union([
								z.literal('charge_automatically'),
								z.literal('send_invoice'),
								z.literal(null),
							]),
							z.null(),
						])
						.optional(),
				})
				.optional(),
		},
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			account_id: z.string().nullish(),
			amount_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			buyer_fee_amount: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			buyer_fee_percentage: z.number().nullish(),
			charge_at_subscription_start: z.boolean().nullish(),
			checkout_link: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			customer_name: z.union([z.string(), z.null()]).nullish(),
			deletable: z.boolean().nullish(),
			due_at: z.union([z.string(), z.null()]).nullish(),
			email_address: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			invoice_prefix: z.union([z.string(), z.null()]).nullish(),
			issued_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						description: z.unknown().nullish(),
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						initial_price: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						quantity: z.number().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						tax_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						trial_period_days: z.unknown().nullish(),
						unit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
					}),
				)
				.nullish(),
			mailing_address_id: z.union([z.string(), z.null()]).nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			memo: z.union([z.string(), z.null()]).nullish(),
			metadata: z.record(z.string(), z.string()).nullish(),
			number: z.string().nullish(),
			object: z.string().nullish(),
			overdue: z.boolean().nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			pdf_download_url: z.union([z.string(), z.null()]).nullish(),
			quote: z
				.union([
					z.looseObject({
						accepted_at: z.unknown().nullish(),
						amount_paid: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						amount_remaining: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						deposit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						deposit_percentage: z.unknown().nullish(),
						invoice_ids: z.array(z.string()).nullish(),
						payment_url: z.unknown().nullish(),
						sent_at: z.string().nullish(),
						signature_url: z.unknown().nullish(),
						signer_email: z.unknown().nullish(),
						signer_name: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			recipient_emails: z.array(z.string()).nullish(),
			scheduled_charge_at: z.union([z.string(), z.null()]).nullish(),
			scheduled_collection_method: z.union([z.string(), z.null()]).nullish(),
			scheduled_send_at: z.union([z.string(), z.null()]).nullish(),
			sends_on_due_date: z.boolean().nullish(),
			status: z.string().nullish(),
			subscription_starts_at: z.union([z.string(), z.null()]).nullish(),
			subtotal: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			tax_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			time_zone: z.string().nullish(),
			total: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			totals_status: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'invoices.markInvoiceUncollectible': define(
		'POST',
		'/api/v1/invoices/{id}/mark_uncollectible',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			account_id: z.string().nullish(),
			amount_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			buyer_fee_amount: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			buyer_fee_percentage: z.number().nullish(),
			charge_at_subscription_start: z.boolean().nullish(),
			checkout_link: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			customer_name: z.union([z.string(), z.null()]).nullish(),
			deletable: z.boolean().nullish(),
			due_at: z.union([z.string(), z.null()]).nullish(),
			email_address: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			invoice_prefix: z.union([z.string(), z.null()]).nullish(),
			issued_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						description: z.unknown().nullish(),
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						initial_price: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						quantity: z.number().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						tax_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						trial_period_days: z.unknown().nullish(),
						unit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
					}),
				)
				.nullish(),
			mailing_address_id: z.union([z.string(), z.null()]).nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			memo: z.union([z.string(), z.null()]).nullish(),
			metadata: z.record(z.string(), z.string()).nullish(),
			number: z.string().nullish(),
			object: z.string().nullish(),
			overdue: z.boolean().nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			pdf_download_url: z.union([z.string(), z.null()]).nullish(),
			quote: z
				.union([
					z.looseObject({
						accepted_at: z.unknown().nullish(),
						amount_paid: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						amount_remaining: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						deposit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						deposit_percentage: z.unknown().nullish(),
						invoice_ids: z.array(z.string()).nullish(),
						payment_url: z.unknown().nullish(),
						sent_at: z.string().nullish(),
						signature_url: z.unknown().nullish(),
						signer_email: z.unknown().nullish(),
						signer_name: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			recipient_emails: z.array(z.string()).nullish(),
			scheduled_charge_at: z.union([z.string(), z.null()]).nullish(),
			scheduled_collection_method: z.union([z.string(), z.null()]).nullish(),
			scheduled_send_at: z.union([z.string(), z.null()]).nullish(),
			sends_on_due_date: z.boolean().nullish(),
			status: z.string().nullish(),
			subscription_starts_at: z.union([z.string(), z.null()]).nullish(),
			subtotal: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			tax_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			time_zone: z.string().nullish(),
			total: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			totals_status: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ headers: ['Idempotency-Key'] },
	),
	'invoices.send': define(
		'POST',
		'/api/v1/invoices/{id}/send',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z
				.strictObject({
					charge_at: z
						.union([z.iso.datetime({ offset: true }), z.null()])
						.optional(),
					collection_method: z
						.union([
							z.union([
								z.literal('charge_automatically'),
								z.literal('send_invoice'),
								z.literal(null),
							]),
							z.null(),
						])
						.optional(),
					message: z.union([z.string().max(1000), z.null()]).optional(),
					quote: z
						.union([
							z.strictObject({
								deposit_amount: z.union([z.number(), z.null()]).optional(),
								deposit_percentage: z.union([z.number(), z.null()]).optional(),
							}),
							z.null(),
						])
						.optional(),
					send_as: z.enum(['invoice', 'quote']).optional(),
					send_at: z
						.union([z.iso.datetime({ offset: true }), z.null()])
						.optional(),
				})
				.optional(),
		},
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			account_id: z.string().nullish(),
			amount_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			buyer_fee_amount: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			buyer_fee_percentage: z.number().nullish(),
			charge_at_subscription_start: z.boolean().nullish(),
			checkout_link: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			customer_name: z.union([z.string(), z.null()]).nullish(),
			deletable: z.boolean().nullish(),
			due_at: z.union([z.string(), z.null()]).nullish(),
			email_address: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			invoice_prefix: z.union([z.string(), z.null()]).nullish(),
			issued_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						description: z.unknown().nullish(),
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						initial_price: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						quantity: z.number().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						tax_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						trial_period_days: z.unknown().nullish(),
						unit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
					}),
				)
				.nullish(),
			mailing_address_id: z.union([z.string(), z.null()]).nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			memo: z.union([z.string(), z.null()]).nullish(),
			metadata: z.record(z.string(), z.string()).nullish(),
			number: z.string().nullish(),
			object: z.string().nullish(),
			overdue: z.boolean().nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			pdf_download_url: z.union([z.string(), z.null()]).nullish(),
			quote: z
				.union([
					z.looseObject({
						accepted_at: z.unknown().nullish(),
						amount_paid: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						amount_remaining: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						deposit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						deposit_percentage: z.unknown().nullish(),
						invoice_ids: z.array(z.string()).nullish(),
						payment_url: z.unknown().nullish(),
						sent_at: z.string().nullish(),
						signature_url: z.unknown().nullish(),
						signer_email: z.unknown().nullish(),
						signer_name: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			recipient_emails: z.array(z.string()).nullish(),
			scheduled_charge_at: z.union([z.string(), z.null()]).nullish(),
			scheduled_collection_method: z.union([z.string(), z.null()]).nullish(),
			scheduled_send_at: z.union([z.string(), z.null()]).nullish(),
			sends_on_due_date: z.boolean().nullish(),
			status: z.string().nullish(),
			subscription_starts_at: z.union([z.string(), z.null()]).nullish(),
			subtotal: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			tax_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			time_zone: z.string().nullish(),
			total: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			totals_status: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'invoices.listInvoiceSends': define(
		'GET',
		'/api/v1/invoices/{id}/sends',
		{
			id: z.string().min(1),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						actor: z
							.union([
								z.looseObject({
									badges: z.unknown().nullish(),
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									profile_picture: z.unknown().nullish(),
									username: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						kind: z.string().nullish(),
						recipient_count: z.number().nullish(),
						recipients: z.array(z.string()).nullish(),
						sent_at: z.string().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{ query: ['first', 'after', 'last', 'before'] },
	),
	'invoices.unschedule': define(
		'POST',
		'/api/v1/invoices/{id}/unschedule',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			account_id: z.string().nullish(),
			amount_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			buyer_fee_amount: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			buyer_fee_percentage: z.number().nullish(),
			charge_at_subscription_start: z.boolean().nullish(),
			checkout_link: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			customer_name: z.union([z.string(), z.null()]).nullish(),
			deletable: z.boolean().nullish(),
			due_at: z.union([z.string(), z.null()]).nullish(),
			email_address: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			invoice_prefix: z.union([z.string(), z.null()]).nullish(),
			issued_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						description: z.unknown().nullish(),
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						initial_price: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						quantity: z.number().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						tax_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						trial_period_days: z.unknown().nullish(),
						unit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
					}),
				)
				.nullish(),
			mailing_address_id: z.union([z.string(), z.null()]).nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			memo: z.union([z.string(), z.null()]).nullish(),
			metadata: z.record(z.string(), z.string()).nullish(),
			number: z.string().nullish(),
			object: z.string().nullish(),
			overdue: z.boolean().nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			pdf_download_url: z.union([z.string(), z.null()]).nullish(),
			quote: z
				.union([
					z.looseObject({
						accepted_at: z.unknown().nullish(),
						amount_paid: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						amount_remaining: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						deposit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						deposit_percentage: z.unknown().nullish(),
						invoice_ids: z.array(z.string()).nullish(),
						payment_url: z.unknown().nullish(),
						sent_at: z.string().nullish(),
						signature_url: z.unknown().nullish(),
						signer_email: z.unknown().nullish(),
						signer_name: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			recipient_emails: z.array(z.string()).nullish(),
			scheduled_charge_at: z.union([z.string(), z.null()]).nullish(),
			scheduled_collection_method: z.union([z.string(), z.null()]).nullish(),
			scheduled_send_at: z.union([z.string(), z.null()]).nullish(),
			sends_on_due_date: z.boolean().nullish(),
			status: z.string().nullish(),
			subscription_starts_at: z.union([z.string(), z.null()]).nullish(),
			subtotal: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			tax_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			time_zone: z.string().nullish(),
			total: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			totals_status: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ headers: ['Idempotency-Key'] },
	),
	'invoices.void': define(
		'POST',
		'/api/v1/invoices/{id}/void',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			account_id: z.string().nullish(),
			amount_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			buyer_fee_amount: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			buyer_fee_percentage: z.number().nullish(),
			charge_at_subscription_start: z.boolean().nullish(),
			checkout_link: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			customer_name: z.union([z.string(), z.null()]).nullish(),
			deletable: z.boolean().nullish(),
			due_at: z.union([z.string(), z.null()]).nullish(),
			email_address: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			invoice_prefix: z.union([z.string(), z.null()]).nullish(),
			issued_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						description: z.unknown().nullish(),
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						initial_price: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						quantity: z.number().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						tax_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						trial_period_days: z.unknown().nullish(),
						unit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
					}),
				)
				.nullish(),
			mailing_address_id: z.union([z.string(), z.null()]).nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			memo: z.union([z.string(), z.null()]).nullish(),
			metadata: z.record(z.string(), z.string()).nullish(),
			number: z.string().nullish(),
			object: z.string().nullish(),
			overdue: z.boolean().nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			pdf_download_url: z.union([z.string(), z.null()]).nullish(),
			quote: z
				.union([
					z.looseObject({
						accepted_at: z.unknown().nullish(),
						amount_paid: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						amount_remaining: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						deposit_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						deposit_percentage: z.unknown().nullish(),
						invoice_ids: z.array(z.string()).nullish(),
						payment_url: z.unknown().nullish(),
						sent_at: z.string().nullish(),
						signature_url: z.unknown().nullish(),
						signer_email: z.unknown().nullish(),
						signer_name: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			recipient_emails: z.array(z.string()).nullish(),
			scheduled_charge_at: z.union([z.string(), z.null()]).nullish(),
			scheduled_collection_method: z.union([z.string(), z.null()]).nullish(),
			scheduled_send_at: z.union([z.string(), z.null()]).nullish(),
			sends_on_due_date: z.boolean().nullish(),
			status: z.string().nullish(),
			subscription_starts_at: z.union([z.string(), z.null()]).nullish(),
			subtotal: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			tax_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			time_zone: z.string().nullish(),
			total: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			totals_status: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ headers: ['Idempotency-Key'] },
	),
	'members.list': define(
		'GET',
		'/api/v1/members',
		{
			account_id: z.string().optional(),
			access_level: z.enum(['no_access', 'admin', 'customer']).optional(),
			status: z.enum(['joined', 'left']).optional(),
			user_ids: z.array(z.string()).optional(),
			most_recent_actions: z
				.array(
					z.enum([
						'canceling',
						'churned',
						'finished_split_pay',
						'paused',
						'paid_subscriber',
						'paid_once',
						'expiring',
						'joined',
						'left',
						'trialing',
						'pending_entry',
						'renewing',
						'past_due',
					]),
				)
				.optional(),
			membership_status: z.enum(['active', 'inactive']).optional(),
			product_ids: z.array(z.string()).optional(),
			variant_ids: z.array(z.string()).optional(),
			promo_code_ids: z.array(z.string()).optional(),
			affiliate_id: z.string().optional(),
			buyer_account_ids: z.array(z.string()).optional(),
			metadata: z.json().optional(),
			support_status: z
				.enum(['needs_reply', 'responded', 'resolved'])
				.optional(),
			query: z.string().optional(),
			created_after: z.string().optional(),
			created_before: z.string().optional(),
			order: z
				.enum([
					'created_at',
					'joined_at',
					'last_accessed_at',
					'last_activity_at',
					'most_recent_action_at',
					'usd_total_spent',
					'needs_reply',
				])
				.optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
			include_total_count: z.boolean().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						access_level: z.string().nullish(),
						account_id: z.string().nullish(),
						buyer_account_id: z.unknown().nullish(),
						created_at: z.string().nullish(),
						display_name: z.string().nullish(),
						earnings_usd: z
							.union([
								z.looseObject({
									last_24_hours: z.unknown().nullish(),
									last_30_days: z.unknown().nullish(),
									last_7_days: z.unknown().nullish(),
									lifetime: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						email: z.unknown().nullish(),
						id: z.string().nullish(),
						joined_at: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						last_activity: z.union([z.unknown(), z.null()]).nullish(),
						last_activity_at: z.unknown().nullish(),
						metadata: z.unknown().nullish(),
						most_recent_action: z.unknown().nullish(),
						most_recent_action_at: z.unknown().nullish(),
						name: z.unknown().nullish(),
						phone_number: z.unknown().nullish(),
						status: z.string().nullish(),
						token_balance: z.number().nullish(),
						unsubscribe_status: z.unknown().nullish(),
						usd_total_spent: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						user: z
							.union([
								z.looseObject({
									badges: z.unknown().nullish(),
									city: z.unknown().nullish(),
									country: z.unknown().nullish(),
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									profile_picture: z.unknown().nullish(),
									state: z.unknown().nullish(),
									username: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
					total_count: z.union([z.number(), z.null()]).nullish(),
					total_count_capped: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'account_id',
				'access_level',
				'status',
				'user_ids',
				'most_recent_actions',
				'membership_status',
				'product_ids',
				'variant_ids',
				'promo_code_ids',
				'affiliate_id',
				'buyer_account_ids',
				'metadata',
				'support_status',
				'query',
				'created_after',
				'created_before',
				'order',
				'direction',
				'first',
				'after',
				'last',
				'before',
				'include_total_count',
			],
		},
	),
	'members.create': define(
		'POST',
		'/api/v1/members',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				account_id: z.string().optional(),
				email: z.email(),
				name: z.string().optional(),
			}),
		},
		z.looseObject({
			access_level: z.string().nullish(),
			account_id: z.string().nullish(),
			buyer_account_id: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			display_name: z.string().nullish(),
			earnings_usd: z
				.union([
					z.looseObject({
						last_24_hours: z.string().nullish(),
						last_30_days: z.string().nullish(),
						last_7_days: z.string().nullish(),
						lifetime: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			email: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			joined_at: z.string().nullish(),
			last_accessed_at: z.union([z.string(), z.null()]).nullish(),
			last_activity: z
				.union([
					z.union([
						z.looseObject({
							author: z.unknown().nullish(),
							channel_id: z.string().nullish(),
							created_at: z.string().nullish(),
							id: z.string().nullish(),
							plain_content: z.unknown().nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							event_name: z.string().nullish(),
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					]),
					z.null(),
				])
				.nullish(),
			last_activity_at: z.union([z.string(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			name: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			token_balance: z.number().nullish(),
			unsubscribe_status: z.union([z.string(), z.null()]).nullish(),
			usd_total_spent: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			user: z
				.union([
					z.looseObject({
						badges: z
							.array(z.looseObject({ type: z.unknown().nullish() }))
							.nullish(),
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
						profile_picture: z
							.looseObject({ url: z.string().nullish() })
							.nullish(),
						state: z.unknown().nullish(),
						username: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'members.get': define(
		'GET',
		'/api/v1/members/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			access_level: z.string().nullish(),
			account_id: z.string().nullish(),
			buyer_account_id: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			display_name: z.string().nullish(),
			earnings_usd: z
				.union([
					z.looseObject({
						last_24_hours: z.string().nullish(),
						last_30_days: z.string().nullish(),
						last_7_days: z.string().nullish(),
						lifetime: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			email: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			joined_at: z.string().nullish(),
			last_accessed_at: z.union([z.string(), z.null()]).nullish(),
			last_activity: z
				.union([
					z.union([
						z.looseObject({
							author: z.unknown().nullish(),
							channel_id: z.string().nullish(),
							created_at: z.string().nullish(),
							id: z.string().nullish(),
							plain_content: z.unknown().nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							event_name: z.string().nullish(),
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					]),
					z.null(),
				])
				.nullish(),
			last_activity_at: z.union([z.string(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			name: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			token_balance: z.number().nullish(),
			unsubscribe_status: z.union([z.string(), z.null()]).nullish(),
			usd_total_spent: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			user: z
				.union([
					z.looseObject({
						badges: z
							.array(z.looseObject({ type: z.unknown().nullish() }))
							.nullish(),
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
						profile_picture: z
							.looseObject({ url: z.string().nullish() })
							.nullish(),
						state: z.unknown().nullish(),
						username: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{},
	),
	'members.update': define(
		'PATCH',
		'/api/v1/members/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				metadata: z
					.union([
						z.record(
							z.string(),
							z.union([z.string(), z.number(), z.boolean(), z.null()]),
						),
						z.null(),
					])
					.optional(),
				name: z.union([z.string().max(255), z.null()]).optional(),
				unsubscribe_status: z
					.union([
						z.union([z.literal('unsubscribed'), z.literal(null)]),
						z.null(),
					])
					.optional(),
			}),
		},
		z.looseObject({
			access_level: z.string().nullish(),
			account_id: z.string().nullish(),
			buyer_account_id: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			display_name: z.string().nullish(),
			earnings_usd: z
				.union([
					z.looseObject({
						last_24_hours: z.string().nullish(),
						last_30_days: z.string().nullish(),
						last_7_days: z.string().nullish(),
						lifetime: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			email: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			joined_at: z.string().nullish(),
			last_accessed_at: z.union([z.string(), z.null()]).nullish(),
			last_activity: z
				.union([
					z.union([
						z.looseObject({
							author: z.unknown().nullish(),
							channel_id: z.string().nullish(),
							created_at: z.string().nullish(),
							id: z.string().nullish(),
							plain_content: z.unknown().nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							event_name: z.string().nullish(),
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					]),
					z.null(),
				])
				.nullish(),
			last_activity_at: z.union([z.string(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			name: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			token_balance: z.number().nullish(),
			unsubscribe_status: z.union([z.string(), z.null()]).nullish(),
			usd_total_spent: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			user: z
				.union([
					z.looseObject({
						badges: z
							.array(z.looseObject({ type: z.unknown().nullish() }))
							.nullish(),
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
						profile_picture: z
							.looseObject({ url: z.string().nullish() })
							.nullish(),
						state: z.unknown().nullish(),
						username: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{ body: 'body' },
	),
	'members.listMemberLogs': define(
		'GET',
		'/api/v1/members/{id}/logs',
		{
			id: z.string().min(1),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						action: z.unknown().nullish(),
						actor: z.unknown().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{ query: ['first', 'after', 'last', 'before'] },
	),
	'members.unsubscribe': define(
		'POST',
		'/api/v1/members/{id}/unsubscribe',
		{
			id: z.string().min(1),
			token: z.string(),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.never(),
		{ query: ['token'], headers: ['Idempotency-Key'] },
	),
	'members.listMemberNotes': define(
		'GET',
		'/api/v1/members/{member_id}/notes',
		{
			member_id: z.string().min(1),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
			include_total_count: z.boolean().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						author: z
							.union([
								z.looseObject({
									badges: z.unknown().nullish(),
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									profile_picture: z.unknown().nullish(),
									username: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						content: z.string().nullish(),
						created_at: z.string().nullish(),
						id: z.string().nullish(),
						member_id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
					total_count: z.union([z.number(), z.null()]).nullish(),
					total_count_capped: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{ query: ['first', 'after', 'last', 'before', 'include_total_count'] },
	),
	'members.createMemberNote': define(
		'POST',
		'/api/v1/members/{member_id}/notes',
		{
			member_id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({ content: z.string() }),
		},
		z.looseObject({
			author: z
				.union([
					z.looseObject({
						badges: z
							.array(z.looseObject({ type: z.unknown().nullish() }))
							.nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
						profile_picture: z
							.looseObject({ url: z.string().nullish() })
							.nullish(),
						username: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			content: z.string().nullish(),
			created_at: z.string().nullish(),
			id: z.string().nullish(),
			member_id: z.string().nullish(),
			user_id: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'members.deleteMemberNote': define(
		'DELETE',
		'/api/v1/members/{member_id}/notes/{id}',
		{ member_id: z.string().min(1), id: z.string().min(1) },
		z.looseObject({ deleted: z.boolean().nullish(), id: z.string().nullish() }),
		{},
	),
	'memberships.list': define(
		'GET',
		'/api/v1/memberships',
		{
			account_id: z.string().optional(),
			user_id: z.string().optional(),
			member_id: z.string().optional(),
			external_account: z.string().optional(),
			status: z
				.enum([
					'active',
					'trialing',
					'scheduled',
					'past_due',
					'completed',
					'canceled',
					'expired',
					'canceling',
					'paused',
					'expiring',
					'one_time',
					'unclaimed',
					'banned',
				])
				.optional(),
			statuses: z
				.array(
					z.enum([
						'active',
						'trialing',
						'scheduled',
						'past_due',
						'completed',
						'canceled',
						'expired',
						'canceling',
						'paused',
						'expiring',
						'one_time',
						'unclaimed',
						'banned',
					]),
				)
				.optional(),
			product_id: z.string().optional(),
			product_ids: z.array(z.string()).optional(),
			variant_id: z.string().optional(),
			variant_ids: z.array(z.string()).optional(),
			promo_code_ids: z.array(z.string()).optional(),
			created_after: z.string().optional(),
			created_before: z.string().optional(),
			order: z.enum(['created_at']).optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
			include_total_count: z.boolean().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						account: z
							.looseObject({
								banner_image_url: z.unknown().nullish(),
								id: z.string().nullish(),
								logo_url: z.unknown().nullish(),
								route: z.string().nullish(),
								title: z.string().nullish(),
							})
							.nullish(),
						affiliate: z
							.union([
								z.looseObject({
									applies_to_payments: z.unknown().nullish(),
									commission_amount: z.unknown().nullish(),
									commission_percentage: z.unknown().nullish(),
									commission_source: z.unknown().nullish(),
									commission_type: z.unknown().nullish(),
									enabled: z.unknown().nullish(),
									id: z.unknown().nullish(),
									user_id: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						billing_period_days: z.unknown().nullish(),
						cancel_at_period_end: z.boolean().nullish(),
						cancel_discount: z
							.union([
								z.looseObject({
									code: z.unknown().nullish(),
									discounted_payments: z.unknown().nullish(),
									discounted_renewal_price: z.unknown().nullish(),
									percentage: z.unknown().nullish(),
									promo_code_id: z.unknown().nullish(),
									renewal_price: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						cancel_option: z.unknown().nullish(),
						canceled_at: z.unknown().nullish(),
						cancellation_reason: z.unknown().nullish(),
						cancels_at: z.unknown().nullish(),
						collection_method: z.unknown().nullish(),
						created_at: z.string().nullish(),
						current_period_end: z.unknown().nullish(),
						current_period_start: z.unknown().nullish(),
						expires_at: z.unknown().nullish(),
						external_accounts: z.unknown().nullish(),
						feedback_option: z
							.union([
								z.looseObject({ label: z.unknown().nullish() }),
								z.null(),
							])
							.nullish(),
						id: z.string().nullish(),
						initial_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						latest_variant_change: z
							.union([
								z.looseObject({
									created_at: z.unknown().nullish(),
									payment_id: z.unknown().nullish(),
									status: z.unknown().nullish(),
									variant_id: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						license_key: z.unknown().nullish(),
						manage_url: z.unknown().nullish(),
						member: z
							.union([
								z.looseObject({
									access_level: z.unknown().nullish(),
									last_accessed_at: z.unknown().nullish(),
									position: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						member_id: z.unknown().nullish(),
						metadata: z.looseObject({}).nullish(),
						most_recent_action: z.unknown().nullish(),
						most_recent_action_at: z.unknown().nullish(),
						phone_number: z.unknown().nullish(),
						product: z
							.looseObject({
								id: z.string().nullish(),
								logo_url: z.unknown().nullish(),
								title: z.string().nullish(),
							})
							.nullish(),
						product_id: z.string().nullish(),
						promo_code_id: z.unknown().nullish(),
						renewal_price: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						scheduled_variant_id: z.unknown().nullish(),
						split_pay_current_payments: z.unknown().nullish(),
						split_pay_required_payments: z.unknown().nullish(),
						status: z.string().nullish(),
						updated_at: z.string().nullish(),
						user_id: z.unknown().nullish(),
						variant_id: z.string().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
					total_count: z.union([z.number(), z.null()]).nullish(),
					total_count_capped: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'account_id',
				'user_id',
				'member_id',
				'external_account',
				'status',
				'statuses',
				'product_id',
				'product_ids',
				'variant_id',
				'variant_ids',
				'promo_code_ids',
				'created_after',
				'created_before',
				'order',
				'direction',
				'first',
				'after',
				'last',
				'before',
				'include_total_count',
			],
		},
	),
	'memberships.invite': define(
		'POST',
		'/api/v1/memberships/invite',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.union([
				z.strictObject({ user_id: z.string(), variant_id: z.string() }),
				z.strictObject({ email: z.email(), variant_id: z.string() }),
			]),
		},
		z.looseObject({ invitation_sent: z.boolean().nullish() }),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'memberships.get': define(
		'GET',
		'/api/v1/memberships/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			account: z
				.looseObject({
					banner_image_url: z.union([z.string(), z.null()]).nullish(),
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					route: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						applies_to_payments: z.string().nullish(),
						commission_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						commission_percentage: z.unknown().nullish(),
						commission_source: z.string().nullish(),
						commission_type: z.string().nullish(),
						enabled: z.boolean().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_period_days: z.union([z.number(), z.null()]).nullish(),
			cancel_at_period_end: z.boolean().nullish(),
			cancel_discount: z
				.union([
					z.looseObject({
						code: z.string().nullish(),
						discounted_payments: z.unknown().nullish(),
						discounted_renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						promo_code_id: z.string().nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			cancel_option: z.union([z.string(), z.null()]).nullish(),
			canceled_at: z.union([z.string(), z.null()]).nullish(),
			cancellation_reason: z.union([z.string(), z.null()]).nullish(),
			cancels_at: z.union([z.string(), z.null()]).nullish(),
			collection_method: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			current_period_end: z.union([z.string(), z.null()]).nullish(),
			current_period_start: z.union([z.string(), z.null()]).nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			external_accounts: z
				.union([
					z.array(
						z.looseObject({
							external_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			feedback_option: z
				.union([z.looseObject({ label: z.string().nullish() }), z.null()])
				.nullish(),
			id: z.string().nullish(),
			initial_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			latest_variant_change: z
				.union([
					z.looseObject({
						created_at: z.string().nullish(),
						payment_id: z.string().nullish(),
						status: z.string().nullish(),
						variant_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			license_key: z.union([z.string(), z.null()]).nullish(),
			manage_url: z.union([z.string(), z.null()]).nullish(),
			member: z
				.union([
					z.looseObject({
						access_level: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						position: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.looseObject({}).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			product: z
				.looseObject({
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			product_id: z.string().nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			renewal_price: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			scheduled_variant_id: z.union([z.string(), z.null()]).nullish(),
			split_pay_current_payments: z.union([z.number(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.string().nullish(),
		}),
		{},
	),
	'memberships.update': define(
		'PATCH',
		'/api/v1/memberships/{id}',
		{
			id: z.string().min(1),
			body: z
				.strictObject({
					billing_period_days: z.int().min(1).max(365).optional(),
					cancel_at_period_end: z.boolean().optional(),
					cancels_at: z
						.union([z.iso.datetime({ offset: true }), z.null()])
						.optional(),
					current_period_end: z
						.union([z.iso.datetime({ offset: true }), z.iso.date()])
						.optional(),
					metadata: z.record(z.string(), z.json()).optional(),
					payment_method_id: z.string().optional(),
					renewal_price: z.number().optional(),
					scheduled_variant_id: z.union([z.string(), z.null()]).optional(),
				})
				.refine(
					(fields) =>
						fields.current_period_end === undefined ||
						Object.entries(fields).every(
							([name, value]) =>
								value === undefined ||
								name === 'current_period_end' ||
								name === 'renewal_price',
						),
					{
						path: ['current_period_end'],
						message:
							'A renewal date change can only be combined with renewal_price.',
					},
				)
				.optional(),
		},
		z.looseObject({
			account: z
				.looseObject({
					banner_image_url: z.union([z.string(), z.null()]).nullish(),
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					route: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						applies_to_payments: z.string().nullish(),
						commission_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						commission_percentage: z.unknown().nullish(),
						commission_source: z.string().nullish(),
						commission_type: z.string().nullish(),
						enabled: z.boolean().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_period_days: z.union([z.number(), z.null()]).nullish(),
			cancel_at_period_end: z.boolean().nullish(),
			cancel_discount: z
				.union([
					z.looseObject({
						code: z.string().nullish(),
						discounted_payments: z.unknown().nullish(),
						discounted_renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						promo_code_id: z.string().nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			cancel_option: z.union([z.string(), z.null()]).nullish(),
			canceled_at: z.union([z.string(), z.null()]).nullish(),
			cancellation_reason: z.union([z.string(), z.null()]).nullish(),
			cancels_at: z.union([z.string(), z.null()]).nullish(),
			collection_method: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			current_period_end: z.union([z.string(), z.null()]).nullish(),
			current_period_start: z.union([z.string(), z.null()]).nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			external_accounts: z
				.union([
					z.array(
						z.looseObject({
							external_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			feedback_option: z
				.union([z.looseObject({ label: z.string().nullish() }), z.null()])
				.nullish(),
			id: z.string().nullish(),
			initial_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			latest_variant_change: z
				.union([
					z.looseObject({
						created_at: z.string().nullish(),
						payment_id: z.string().nullish(),
						status: z.string().nullish(),
						variant_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			license_key: z.union([z.string(), z.null()]).nullish(),
			manage_url: z.union([z.string(), z.null()]).nullish(),
			member: z
				.union([
					z.looseObject({
						access_level: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						position: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.looseObject({}).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			product: z
				.looseObject({
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			product_id: z.string().nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			renewal_price: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			scheduled_variant_id: z.union([z.string(), z.null()]).nullish(),
			split_pay_current_payments: z.union([z.number(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'memberships.applyPromoCode': define(
		'POST',
		'/api/v1/memberships/{id}/apply_promo_code',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({ promo_code: z.string() }).optional(),
		},
		z.looseObject({
			account: z
				.looseObject({
					banner_image_url: z.union([z.string(), z.null()]).nullish(),
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					route: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						applies_to_payments: z.string().nullish(),
						commission_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						commission_percentage: z.unknown().nullish(),
						commission_source: z.string().nullish(),
						commission_type: z.string().nullish(),
						enabled: z.boolean().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_period_days: z.union([z.number(), z.null()]).nullish(),
			cancel_at_period_end: z.boolean().nullish(),
			cancel_discount: z
				.union([
					z.looseObject({
						code: z.string().nullish(),
						discounted_payments: z.unknown().nullish(),
						discounted_renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						promo_code_id: z.string().nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			cancel_option: z.union([z.string(), z.null()]).nullish(),
			canceled_at: z.union([z.string(), z.null()]).nullish(),
			cancellation_reason: z.union([z.string(), z.null()]).nullish(),
			cancels_at: z.union([z.string(), z.null()]).nullish(),
			collection_method: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			current_period_end: z.union([z.string(), z.null()]).nullish(),
			current_period_start: z.union([z.string(), z.null()]).nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			external_accounts: z
				.union([
					z.array(
						z.looseObject({
							external_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			feedback_option: z
				.union([z.looseObject({ label: z.string().nullish() }), z.null()])
				.nullish(),
			id: z.string().nullish(),
			initial_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			latest_variant_change: z
				.union([
					z.looseObject({
						created_at: z.string().nullish(),
						payment_id: z.string().nullish(),
						status: z.string().nullish(),
						variant_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			license_key: z.union([z.string(), z.null()]).nullish(),
			manage_url: z.union([z.string(), z.null()]).nullish(),
			member: z
				.union([
					z.looseObject({
						access_level: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						position: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.looseObject({}).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			product: z
				.looseObject({
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			product_id: z.string().nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			renewal_price: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			scheduled_variant_id: z.union([z.string(), z.null()]).nullish(),
			split_pay_current_payments: z.union([z.number(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'memberships.assignAffiliate': define(
		'POST',
		'/api/v1/memberships/{id}/assign_affiliate',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z
				.strictObject({
					commission_type: z.enum(['flat_fee', 'percentage']),
					commission_value: z.number(),
					email: z.string().optional(),
					user_id: z.string().optional(),
					username: z.string().optional(),
				})
				.optional(),
		},
		z.looseObject({
			account: z
				.looseObject({
					banner_image_url: z.union([z.string(), z.null()]).nullish(),
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					route: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						applies_to_payments: z.string().nullish(),
						commission_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						commission_percentage: z.unknown().nullish(),
						commission_source: z.string().nullish(),
						commission_type: z.string().nullish(),
						enabled: z.boolean().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_period_days: z.union([z.number(), z.null()]).nullish(),
			cancel_at_period_end: z.boolean().nullish(),
			cancel_discount: z
				.union([
					z.looseObject({
						code: z.string().nullish(),
						discounted_payments: z.unknown().nullish(),
						discounted_renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						promo_code_id: z.string().nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			cancel_option: z.union([z.string(), z.null()]).nullish(),
			canceled_at: z.union([z.string(), z.null()]).nullish(),
			cancellation_reason: z.union([z.string(), z.null()]).nullish(),
			cancels_at: z.union([z.string(), z.null()]).nullish(),
			collection_method: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			current_period_end: z.union([z.string(), z.null()]).nullish(),
			current_period_start: z.union([z.string(), z.null()]).nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			external_accounts: z
				.union([
					z.array(
						z.looseObject({
							external_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			feedback_option: z
				.union([z.looseObject({ label: z.string().nullish() }), z.null()])
				.nullish(),
			id: z.string().nullish(),
			initial_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			latest_variant_change: z
				.union([
					z.looseObject({
						created_at: z.string().nullish(),
						payment_id: z.string().nullish(),
						status: z.string().nullish(),
						variant_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			license_key: z.union([z.string(), z.null()]).nullish(),
			manage_url: z.union([z.string(), z.null()]).nullish(),
			member: z
				.union([
					z.looseObject({
						access_level: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						position: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.looseObject({}).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			product: z
				.looseObject({
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			product_id: z.string().nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			renewal_price: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			scheduled_variant_id: z.union([z.string(), z.null()]).nullish(),
			split_pay_current_payments: z.union([z.number(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'memberships.cancel': define(
		'POST',
		'/api/v1/memberships/{id}/cancel',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z
				.strictObject({
					cancel_at_period_end: z.boolean().optional(),
					feedback_option_id: z.string().optional(),
					reason: z.string().optional(),
				})
				.optional(),
		},
		z.looseObject({
			account: z
				.looseObject({
					banner_image_url: z.union([z.string(), z.null()]).nullish(),
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					route: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						applies_to_payments: z.string().nullish(),
						commission_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						commission_percentage: z.unknown().nullish(),
						commission_source: z.string().nullish(),
						commission_type: z.string().nullish(),
						enabled: z.boolean().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_period_days: z.union([z.number(), z.null()]).nullish(),
			cancel_at_period_end: z.boolean().nullish(),
			cancel_discount: z
				.union([
					z.looseObject({
						code: z.string().nullish(),
						discounted_payments: z.unknown().nullish(),
						discounted_renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						promo_code_id: z.string().nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			cancel_option: z.union([z.string(), z.null()]).nullish(),
			canceled_at: z.union([z.string(), z.null()]).nullish(),
			cancellation_reason: z.union([z.string(), z.null()]).nullish(),
			cancels_at: z.union([z.string(), z.null()]).nullish(),
			collection_method: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			current_period_end: z.union([z.string(), z.null()]).nullish(),
			current_period_start: z.union([z.string(), z.null()]).nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			external_accounts: z
				.union([
					z.array(
						z.looseObject({
							external_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			feedback_option: z
				.union([z.looseObject({ label: z.string().nullish() }), z.null()])
				.nullish(),
			id: z.string().nullish(),
			initial_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			latest_variant_change: z
				.union([
					z.looseObject({
						created_at: z.string().nullish(),
						payment_id: z.string().nullish(),
						status: z.string().nullish(),
						variant_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			license_key: z.union([z.string(), z.null()]).nullish(),
			manage_url: z.union([z.string(), z.null()]).nullish(),
			member: z
				.union([
					z.looseObject({
						access_level: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						position: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.looseObject({}).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			product: z
				.looseObject({
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			product_id: z.string().nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			renewal_price: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			scheduled_variant_id: z.union([z.string(), z.null()]).nullish(),
			split_pay_current_payments: z.union([z.number(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'memberships.changeVariant': define(
		'POST',
		'/api/v1/memberships/{id}/change_variant',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				proration_behavior: z.enum(['charge_now', 'none']).optional(),
				variant_id: z.string(),
			}),
		},
		z.looseObject({
			account: z
				.looseObject({
					banner_image_url: z.union([z.string(), z.null()]).nullish(),
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					route: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						applies_to_payments: z.string().nullish(),
						commission_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						commission_percentage: z.unknown().nullish(),
						commission_source: z.string().nullish(),
						commission_type: z.string().nullish(),
						enabled: z.boolean().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_period_days: z.union([z.number(), z.null()]).nullish(),
			cancel_at_period_end: z.boolean().nullish(),
			cancel_discount: z
				.union([
					z.looseObject({
						code: z.string().nullish(),
						discounted_payments: z.unknown().nullish(),
						discounted_renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						promo_code_id: z.string().nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			cancel_option: z.union([z.string(), z.null()]).nullish(),
			canceled_at: z.union([z.string(), z.null()]).nullish(),
			cancellation_reason: z.union([z.string(), z.null()]).nullish(),
			cancels_at: z.union([z.string(), z.null()]).nullish(),
			collection_method: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			current_period_end: z.union([z.string(), z.null()]).nullish(),
			current_period_start: z.union([z.string(), z.null()]).nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			external_accounts: z
				.union([
					z.array(
						z.looseObject({
							external_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			feedback_option: z
				.union([z.looseObject({ label: z.string().nullish() }), z.null()])
				.nullish(),
			id: z.string().nullish(),
			initial_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			latest_variant_change: z
				.union([
					z.looseObject({
						created_at: z.string().nullish(),
						payment_id: z.string().nullish(),
						status: z.string().nullish(),
						variant_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			license_key: z.union([z.string(), z.null()]).nullish(),
			manage_url: z.union([z.string(), z.null()]).nullish(),
			member: z
				.union([
					z.looseObject({
						access_level: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						position: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.looseObject({}).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			product: z
				.looseObject({
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			product_id: z.string().nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			renewal_price: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			scheduled_variant_id: z.union([z.string(), z.null()]).nullish(),
			split_pay_current_payments: z.union([z.number(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'memberships.extend': define(
		'POST',
		'/api/v1/memberships/{id}/extend',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({ days: z.int().min(1) }).optional(),
		},
		z.looseObject({
			account: z
				.looseObject({
					banner_image_url: z.union([z.string(), z.null()]).nullish(),
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					route: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						applies_to_payments: z.string().nullish(),
						commission_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						commission_percentage: z.unknown().nullish(),
						commission_source: z.string().nullish(),
						commission_type: z.string().nullish(),
						enabled: z.boolean().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_period_days: z.union([z.number(), z.null()]).nullish(),
			cancel_at_period_end: z.boolean().nullish(),
			cancel_discount: z
				.union([
					z.looseObject({
						code: z.string().nullish(),
						discounted_payments: z.unknown().nullish(),
						discounted_renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						promo_code_id: z.string().nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			cancel_option: z.union([z.string(), z.null()]).nullish(),
			canceled_at: z.union([z.string(), z.null()]).nullish(),
			cancellation_reason: z.union([z.string(), z.null()]).nullish(),
			cancels_at: z.union([z.string(), z.null()]).nullish(),
			collection_method: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			current_period_end: z.union([z.string(), z.null()]).nullish(),
			current_period_start: z.union([z.string(), z.null()]).nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			external_accounts: z
				.union([
					z.array(
						z.looseObject({
							external_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			feedback_option: z
				.union([z.looseObject({ label: z.string().nullish() }), z.null()])
				.nullish(),
			id: z.string().nullish(),
			initial_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			latest_variant_change: z
				.union([
					z.looseObject({
						created_at: z.string().nullish(),
						payment_id: z.string().nullish(),
						status: z.string().nullish(),
						variant_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			license_key: z.union([z.string(), z.null()]).nullish(),
			manage_url: z.union([z.string(), z.null()]).nullish(),
			member: z
				.union([
					z.looseObject({
						access_level: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						position: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.looseObject({}).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			product: z
				.looseObject({
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			product_id: z.string().nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			renewal_price: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			scheduled_variant_id: z.union([z.string(), z.null()]).nullish(),
			split_pay_current_payments: z.union([z.number(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'memberships.pause': define(
		'POST',
		'/api/v1/memberships/{id}/pause',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({ until: z.string().optional() }).optional(),
		},
		z.looseObject({
			account: z
				.looseObject({
					banner_image_url: z.union([z.string(), z.null()]).nullish(),
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					route: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						applies_to_payments: z.string().nullish(),
						commission_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						commission_percentage: z.unknown().nullish(),
						commission_source: z.string().nullish(),
						commission_type: z.string().nullish(),
						enabled: z.boolean().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_period_days: z.union([z.number(), z.null()]).nullish(),
			cancel_at_period_end: z.boolean().nullish(),
			cancel_discount: z
				.union([
					z.looseObject({
						code: z.string().nullish(),
						discounted_payments: z.unknown().nullish(),
						discounted_renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						promo_code_id: z.string().nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			cancel_option: z.union([z.string(), z.null()]).nullish(),
			canceled_at: z.union([z.string(), z.null()]).nullish(),
			cancellation_reason: z.union([z.string(), z.null()]).nullish(),
			cancels_at: z.union([z.string(), z.null()]).nullish(),
			collection_method: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			current_period_end: z.union([z.string(), z.null()]).nullish(),
			current_period_start: z.union([z.string(), z.null()]).nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			external_accounts: z
				.union([
					z.array(
						z.looseObject({
							external_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			feedback_option: z
				.union([z.looseObject({ label: z.string().nullish() }), z.null()])
				.nullish(),
			id: z.string().nullish(),
			initial_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			latest_variant_change: z
				.union([
					z.looseObject({
						created_at: z.string().nullish(),
						payment_id: z.string().nullish(),
						status: z.string().nullish(),
						variant_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			license_key: z.union([z.string(), z.null()]).nullish(),
			manage_url: z.union([z.string(), z.null()]).nullish(),
			member: z
				.union([
					z.looseObject({
						access_level: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						position: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.looseObject({}).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			product: z
				.looseObject({
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			product_id: z.string().nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			renewal_price: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			scheduled_variant_id: z.union([z.string(), z.null()]).nullish(),
			split_pay_current_payments: z.union([z.number(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'memberships.reactivate': define(
		'POST',
		'/api/v1/memberships/{id}/reactivate',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z
				.strictObject({ days: z.int().min(1).max(1095).optional() })
				.optional(),
		},
		z.looseObject({
			account: z
				.looseObject({
					banner_image_url: z.union([z.string(), z.null()]).nullish(),
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					route: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						applies_to_payments: z.string().nullish(),
						commission_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						commission_percentage: z.unknown().nullish(),
						commission_source: z.string().nullish(),
						commission_type: z.string().nullish(),
						enabled: z.boolean().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_period_days: z.union([z.number(), z.null()]).nullish(),
			cancel_at_period_end: z.boolean().nullish(),
			cancel_discount: z
				.union([
					z.looseObject({
						code: z.string().nullish(),
						discounted_payments: z.unknown().nullish(),
						discounted_renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						promo_code_id: z.string().nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			cancel_option: z.union([z.string(), z.null()]).nullish(),
			canceled_at: z.union([z.string(), z.null()]).nullish(),
			cancellation_reason: z.union([z.string(), z.null()]).nullish(),
			cancels_at: z.union([z.string(), z.null()]).nullish(),
			collection_method: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			current_period_end: z.union([z.string(), z.null()]).nullish(),
			current_period_start: z.union([z.string(), z.null()]).nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			external_accounts: z
				.union([
					z.array(
						z.looseObject({
							external_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			feedback_option: z
				.union([z.looseObject({ label: z.string().nullish() }), z.null()])
				.nullish(),
			id: z.string().nullish(),
			initial_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			latest_variant_change: z
				.union([
					z.looseObject({
						created_at: z.string().nullish(),
						payment_id: z.string().nullish(),
						status: z.string().nullish(),
						variant_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			license_key: z.union([z.string(), z.null()]).nullish(),
			manage_url: z.union([z.string(), z.null()]).nullish(),
			member: z
				.union([
					z.looseObject({
						access_level: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						position: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.looseObject({}).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			product: z
				.looseObject({
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			product_id: z.string().nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			renewal_price: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			scheduled_variant_id: z.union([z.string(), z.null()]).nullish(),
			split_pay_current_payments: z.union([z.number(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'memberships.resume': define(
		'POST',
		'/api/v1/memberships/{id}/resume',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.looseObject({
			account: z
				.looseObject({
					banner_image_url: z.union([z.string(), z.null()]).nullish(),
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					route: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						applies_to_payments: z.string().nullish(),
						commission_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						commission_percentage: z.unknown().nullish(),
						commission_source: z.string().nullish(),
						commission_type: z.string().nullish(),
						enabled: z.boolean().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_period_days: z.union([z.number(), z.null()]).nullish(),
			cancel_at_period_end: z.boolean().nullish(),
			cancel_discount: z
				.union([
					z.looseObject({
						code: z.string().nullish(),
						discounted_payments: z.unknown().nullish(),
						discounted_renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						promo_code_id: z.string().nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			cancel_option: z.union([z.string(), z.null()]).nullish(),
			canceled_at: z.union([z.string(), z.null()]).nullish(),
			cancellation_reason: z.union([z.string(), z.null()]).nullish(),
			cancels_at: z.union([z.string(), z.null()]).nullish(),
			collection_method: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			current_period_end: z.union([z.string(), z.null()]).nullish(),
			current_period_start: z.union([z.string(), z.null()]).nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			external_accounts: z
				.union([
					z.array(
						z.looseObject({
							external_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			feedback_option: z
				.union([z.looseObject({ label: z.string().nullish() }), z.null()])
				.nullish(),
			id: z.string().nullish(),
			initial_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			latest_variant_change: z
				.union([
					z.looseObject({
						created_at: z.string().nullish(),
						payment_id: z.string().nullish(),
						status: z.string().nullish(),
						variant_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			license_key: z.union([z.string(), z.null()]).nullish(),
			manage_url: z.union([z.string(), z.null()]).nullish(),
			member: z
				.union([
					z.looseObject({
						access_level: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						position: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.looseObject({}).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			product: z
				.looseObject({
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			product_id: z.string().nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			renewal_price: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			scheduled_variant_id: z.union([z.string(), z.null()]).nullish(),
			split_pay_current_payments: z.union([z.number(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.string().nullish(),
		}),
		{ headers: ['Idempotency-Key'] },
	),
	'memberships.resyncAccess': define(
		'POST',
		'/api/v1/memberships/{id}/resync_access',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.looseObject({
			account: z
				.looseObject({
					banner_image_url: z.union([z.string(), z.null()]).nullish(),
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					route: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						applies_to_payments: z.string().nullish(),
						commission_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						commission_percentage: z.unknown().nullish(),
						commission_source: z.string().nullish(),
						commission_type: z.string().nullish(),
						enabled: z.boolean().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_period_days: z.union([z.number(), z.null()]).nullish(),
			cancel_at_period_end: z.boolean().nullish(),
			cancel_discount: z
				.union([
					z.looseObject({
						code: z.string().nullish(),
						discounted_payments: z.unknown().nullish(),
						discounted_renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						promo_code_id: z.string().nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			cancel_option: z.union([z.string(), z.null()]).nullish(),
			canceled_at: z.union([z.string(), z.null()]).nullish(),
			cancellation_reason: z.union([z.string(), z.null()]).nullish(),
			cancels_at: z.union([z.string(), z.null()]).nullish(),
			collection_method: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			current_period_end: z.union([z.string(), z.null()]).nullish(),
			current_period_start: z.union([z.string(), z.null()]).nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			external_accounts: z
				.union([
					z.array(
						z.looseObject({
							external_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			feedback_option: z
				.union([z.looseObject({ label: z.string().nullish() }), z.null()])
				.nullish(),
			id: z.string().nullish(),
			initial_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			latest_variant_change: z
				.union([
					z.looseObject({
						created_at: z.string().nullish(),
						payment_id: z.string().nullish(),
						status: z.string().nullish(),
						variant_id: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			license_key: z.union([z.string(), z.null()]).nullish(),
			manage_url: z.union([z.string(), z.null()]).nullish(),
			member: z
				.union([
					z.looseObject({
						access_level: z.string().nullish(),
						last_accessed_at: z.unknown().nullish(),
						position: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.looseObject({}).nullish(),
			most_recent_action: z.union([z.string(), z.null()]).nullish(),
			most_recent_action_at: z.union([z.string(), z.null()]).nullish(),
			phone_number: z.union([z.string(), z.null()]).nullish(),
			product: z
				.looseObject({
					id: z.string().nullish(),
					logo_url: z.union([z.string(), z.null()]).nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			product_id: z.string().nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			renewal_price: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			scheduled_variant_id: z.union([z.string(), z.null()]).nullish(),
			split_pay_current_payments: z.union([z.number(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.string().nullish(),
		}),
		{ headers: ['Idempotency-Key'] },
	),
	'payments.list': define(
		'GET',
		'/api/v1/payments',
		{
			mode: z.enum(['account_sales', 'user_sales']).optional(),
			account_id: z.string().optional(),
			status: z
				.enum([
					'open',
					'authorized',
					'paid',
					'pending',
					'uncollectible',
					'unresolved',
					'void',
				])
				.optional(),
			tracking_status: z
				.enum([
					'unknown',
					'pre_transit',
					'in_transit',
					'out_for_delivery',
					'delivered',
					'available_for_pickup',
					'return_to_sender',
					'failure',
					'cancelled',
					'error',
					'needs_tracking',
					'missing_tracking',
				])
				.optional(),
			billing_reason: z
				.enum([
					'subscription_create',
					'subscription_cycle',
					'subscription_update',
					'one_time',
					'manual',
					'subscription',
					'add_on',
					'variant_change',
				])
				.optional(),
			currency: z.string().optional(),
			user_id: z.string().optional(),
			query: z.string().optional(),
			include_subaccounts: z.boolean().optional(),
			member_id: z.string().optional(),
			membership_id: z.string().optional(),
			product_id: z.string().optional(),
			variant_id: z.string().optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			statuses: z
				.array(
					z.enum([
						'open',
						'authorized',
						'paid',
						'pending',
						'uncollectible',
						'unresolved',
						'void',
					]),
				)
				.optional(),
			substatuses: z
				.array(
					z.enum([
						'succeeded',
						'requires_capture',
						'pending',
						'failed',
						'blocked',
						'past_due',
						'canceled',
						'price_too_low',
						'uncollectible',
						'refunded',
						'auto_refunded',
						'partially_refunded',
						'dispute_warning',
						'dispute_needs_response',
						'dispute_warning_needs_response',
						'resolution_needs_response',
						'dispute_under_review',
						'dispute_warning_under_review',
						'resolution_under_review',
						'dispute_won',
						'dispute_warning_closed',
						'resolution_won',
						'dispute_lost',
						'dispute_closed',
						'resolution_lost',
						'drafted',
						'incomplete',
						'unresolved',
					]),
				)
				.optional(),
			billing_reasons: z
				.array(
					z.enum([
						'subscription_create',
						'subscription_cycle',
						'subscription_update',
						'one_time',
						'manual',
						'subscription',
						'add_on',
						'variant_change',
					]),
				)
				.optional(),
			currencies: z.array(z.string()).optional(),
			min_amount: z.number().min(0).optional(),
			max_amount: z.number().min(0).optional(),
			variant_ids: z.array(z.string()).optional(),
			product_ids: z.array(z.string()).optional(),
			payment_methods: z
				.array(
					z.enum([
						'mastercard',
						'visa',
						'amex',
						'discover',
						'unionpay',
						'jcb',
						'diners',
						'link',
						'troy',
						'visadankort',
						'visabancontact',
						'china_union_pay',
						'rupay',
						'jcbrupay',
						'elo',
						'maestro',
						'tarjeta_naranja',
						'cirrus',
						'nspk_mir',
						'verve',
						'ebt',
						'private_label',
						'local_brand',
						'uatp',
						'wexcard',
						'uzcard',
						'meeza',
						'hrg_store_card',
						'girocard',
						'fuel_card',
						'dankort',
						'carnet',
						'atm_card',
						'china_union_payuzcard',
						'codensa',
						'cabal',
						'hipercard',
						'jcblankapay',
						'cmi',
						'aura',
						'accel',
						'culiance',
						'nyce',
						'pulse',
						'star',
						'eftpos',
						'alelo',
						'edenred',
						'sodexo',
						'unknown',
						'acss_debit',
						'addi',
						'affirm',
						'afterpay_clearpay',
						'alipay',
						'alipayhk',
						'alma',
						'alma_3x',
						'alma_4x',
						'amazon_pay',
						'apple',
						'apple_pay',
						'au_bank_transfer',
						'au_becs_debit',
						'bacs_debit',
						'bancolombia',
						'bancontact',
						'bank_wire',
						'billie',
						'bizum',
						'blik',
						'boleto',
						'bre_b',
						'ca_bank_transfer',
						'capchase_pay',
						'card',
						'card_present',
						'card_installments_three',
						'card_installments_six',
						'card_installments_twelve',
						'cashapp',
						'claritypay',
						'coinbase',
						'crypto',
						'crypto_subscription',
						'custom',
						'customer_balance',
						'demo_pay',
						'duitnow_qr',
						'efecty',
						'eps',
						'eu_bank_transfer',
						'fpx',
						'flex_pay',
						'gb_bank_transfer',
						'gcash',
						'giropay',
						'google_pay',
						'gopay',
						'grabpay',
						'id_bank_transfer',
						'ideal',
						'interac',
						'international_bank_wire',
						'kakao_pay',
						'klarna',
						'klarna_pay_later',
						'klarna_pay_now',
						'konbini',
						'kr_card',
						'kr_market',
						'kriya',
						'kueski',
						'mb_way',
						'm_pesa',
						'mercado_pago',
						'mercado_pago_ar',
						'mercado_pago_mx',
						'mobilepay',
						'modo',
						'mondu',
						'multibanco',
						'naver_pay',
						'nequi',
						'netbanking',
						'ng_bank',
						'ng_bank_transfer',
						'ng_card',
						'ng_market',
						'ng_ussd',
						'ng_wallet',
						'nupay',
						'nz_bank_account',
						'oney',
						'oney_3x',
						'oney_4x',
						'opay',
						'oxxo',
						'p24',
						'pago_efectivo',
						'pse',
						'pay_by_bank',
						'payco',
						'paynow',
						'paypal',
						'paypal_express',
						'paypay',
						'payto',
						'payto_email',
						'payto_phone',
						'payto_bank_account',
						'pix',
						'pix_automatico',
						'platform_balance',
						'promptpay',
						'qris',
						'rapipago',
						'rechnung',
						'revolut_pay',
						'samsung_pay',
						'satispay',
						'scalapay',
						'sencillito',
						'sepa_debit',
						'sequra',
						'servipag',
						'sezzle',
						'shop_pay',
						'shopeepay',
						'sofort',
						'south_korea_market',
						'spei',
						'splitit',
						'sunbit',
						'swish',
						'tabby',
						'tamara',
						'touch_n_go',
						'twint',
						'upi',
						'us_bank_account',
						'us_bank_transfer',
						'venmo',
						'vipps',
						'webpay',
						'wechat_pay',
						'whop_pay',
						'yape',
						'zip',
						'coinflow',
						'tap_to_pay',
					]),
				)
				.optional(),
			tracking_states: z
				.array(
					z.enum([
						'unknown',
						'pre_transit',
						'in_transit',
						'out_for_delivery',
						'delivered',
						'available_for_pickup',
						'return_to_sender',
						'failure',
						'cancelled',
						'error',
						'needs_tracking',
						'missing_tracking',
					]),
				)
				.optional(),
			refunded_after: z.iso.datetime({ offset: true }).optional(),
			refunded_before: z.iso.datetime({ offset: true }).optional(),
			dispute_alerted_after: z.iso.datetime({ offset: true }).optional(),
			dispute_alerted_before: z.iso.datetime({ offset: true }).optional(),
			dispute_created_after: z.iso.datetime({ offset: true }).optional(),
			dispute_created_before: z.iso.datetime({ offset: true }).optional(),
			order: z
				.enum([
					'created_at',
					'paid_at',
					'amount',
					'status',
					'product',
					'plan',
					'method',
				])
				.optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
			include_total_count: z.boolean().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						account_id: z.unknown().nullish(),
						amount_after_fees: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						amount_charged: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						auto_capture_at: z.unknown().nullish(),
						auto_refunded: z.boolean().nullish(),
						billing_address: z
							.union([
								z.looseObject({
									city: z.unknown().nullish(),
									country: z.unknown().nullish(),
									line1: z.unknown().nullish(),
									line2: z.unknown().nullish(),
									name: z.unknown().nullish(),
									postal_code: z.unknown().nullish(),
									state: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						billing_reason: z.union([z.string(), z.null()]).nullish(),
						capture_expires_at: z.unknown().nullish(),
						checkout_configuration_id: z.unknown().nullish(),
						checkout_origin: z.unknown().nullish(),
						checkout_surface: z.unknown().nullish(),
						client_secret: z.unknown().nullish(),
						created_at: z.string().nullish(),
						currency: z.string().nullish(),
						customer_email: z.unknown().nullish(),
						customer_phone: z.unknown().nullish(),
						decline_code: z.union([z.string(), z.null()]).nullish(),
						dispute_alerted_at: z.unknown().nullish(),
						dispute_created_at: z.unknown().nullish(),
						failure_message: z.unknown().nullish(),
						financing_installments_count: z.unknown().nullish(),
						financing_max_qualified_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						holds: z
							.array(
								z.looseObject({
									amount: z.unknown().nullish(),
									percentage: z.unknown().nullish(),
									release_at: z.unknown().nullish(),
									type: z.unknown().nullish(),
								}),
							)
							.nullish(),
						id: z.string().nullish(),
						insured: z.unknown().nullish(),
						ip_address: z.unknown().nullish(),
						last_payment_attempt_at: z.unknown().nullish(),
						line_items: z
							.array(
								z.looseObject({
									discount_amount: z.unknown().nullish(),
									id: z.unknown().nullish(),
									label: z.unknown().nullish(),
									product_id: z.unknown().nullish(),
									product_title: z.unknown().nullish(),
									quantity: z.unknown().nullish(),
									refunded_quantity: z.unknown().nullish(),
									shippable_quantity: z.unknown().nullish(),
									shipped_quantity: z.unknown().nullish(),
									sku: z.unknown().nullish(),
									subtotal: z.unknown().nullish(),
									variant_id: z.unknown().nullish(),
									variant_title: z.unknown().nullish(),
								}),
							)
							.nullish(),
						member_id: z.unknown().nullish(),
						membership_id: z.unknown().nullish(),
						metadata: z.unknown().nullish(),
						missing_tracking: z.unknown().nullish(),
						needs_tracking: z.unknown().nullish(),
						next_payment_attempt_at: z.unknown().nullish(),
						paid_at: z.unknown().nullish(),
						payment_instrument: z
							.union([
								z.looseObject({
									card: z.unknown().nullish(),
									crypto: z.unknown().nullish(),
									display_name: z.unknown().nullish(),
									icons: z.unknown().nullish(),
									installment_count: z.unknown().nullish(),
									payment_method_type: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						payment_method_id: z.unknown().nullish(),
						payment_method_type: z.union([z.string(), z.null()]).nullish(),
						payment_rule_matches: z
							.array(
								z.looseObject({
									action: z.unknown().nullish(),
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
								}),
							)
							.nullish(),
						payments_failed: z.number().nullish(),
						presentment_refunded_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						presentment_total: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						product_id: z.unknown().nullish(),
						promo_code_id: z.unknown().nullish(),
						quote_id: z.unknown().nullish(),
						recovery_url: z.unknown().nullish(),
						refundable: z.boolean().nullish(),
						refunded_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						refunded_at: z.unknown().nullish(),
						resolution_center_ineligible_reason: z.unknown().nullish(),
						response_due_at: z.unknown().nullish(),
						retryable: z.boolean().nullish(),
						risk_score: z.unknown().nullish(),
						risk_signals: z.unknown().nullish(),
						settlement_time_at: z.unknown().nullish(),
						shipment_id: z.unknown().nullish(),
						shipping_address: z
							.union([
								z.looseObject({
									city: z.unknown().nullish(),
									country: z.unknown().nullish(),
									line1: z.unknown().nullish(),
									line2: z.unknown().nullish(),
									name: z.unknown().nullish(),
									postal_code: z.unknown().nullish(),
									state: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						statement_descriptor: z.unknown().nullish(),
						status: z.string().nullish(),
						substatus: z.string().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						surcharge: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						tax: z
							.looseObject({
								amount: z.unknown().nullish(),
								behavior: z.unknown().nullish(),
								breakdown: z.unknown().nullish(),
								charged_amount: z.unknown().nullish(),
								presentment_amount: z.unknown().nullish(),
								refunded_amount: z
									.looseObject({
										amount: z.unknown().nullish(),
										currency: z.unknown().nullish(),
										decimals: z.unknown().nullish(),
										display_decimals: z.unknown().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						three_ds_verified: z.boolean().nullish(),
						total: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						updated_at: z.string().nullish(),
						usd_total: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						user: z
							.union([
								z.looseObject({
									badges: z.unknown().nullish(),
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									profile_picture: z.unknown().nullish(),
									username: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						user_agent: z.unknown().nullish(),
						variant_id: z.unknown().nullish(),
						verification_checks: z
							.union([
								z.looseObject({
									address_line1: z.unknown().nullish(),
									arn: z.unknown().nullish(),
									authorization_code: z.unknown().nullish(),
									card_holder_name: z.unknown().nullish(),
									card_security_code: z.unknown().nullish(),
									zip_code: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						voidable: z.boolean().nullish(),
						wuid: z.unknown().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
					total_count: z.union([z.number(), z.null()]).nullish(),
					total_count_capped: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'mode',
				'account_id',
				'status',
				'tracking_status',
				'billing_reason',
				'currency',
				'user_id',
				'query',
				'include_subaccounts',
				'member_id',
				'membership_id',
				'product_id',
				'variant_id',
				'created_before',
				'created_after',
				'statuses',
				'substatuses',
				'billing_reasons',
				'currencies',
				'min_amount',
				'max_amount',
				'variant_ids',
				'product_ids',
				'payment_methods',
				'tracking_states',
				'refunded_after',
				'refunded_before',
				'dispute_alerted_after',
				'dispute_alerted_before',
				'dispute_created_after',
				'dispute_created_before',
				'order',
				'direction',
				'first',
				'after',
				'last',
				'before',
				'include_total_count',
			],
		},
	),
	'payments.create': define(
		'POST',
		'/api/v1/payments',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				account_id: z.string(),
				promo_code: z.union([z.string(), z.null()]).optional(),
				promo_code_id: z.union([z.string(), z.null()]).optional(),
				variant: z
					.strictObject({
						allow_multiple_quantity: z
							.union([z.boolean(), z.null()])
							.optional(),
						application_fee_amount: z.union([z.number(), z.null()]).optional(),
						billing_period: z.union([z.int(), z.null()]).optional(),
						billing_type: z
							.union([
								z.union([
									z.literal(null),
									z.literal('renewal'),
									z.literal('one_time'),
								]),
								z.null(),
							])
							.optional(),
						currency: z.enum([
							'usd',
							'sgd',
							'inr',
							'aud',
							'brl',
							'cad',
							'dkk',
							'eur',
							'nok',
							'gbp',
							'sek',
							'chf',
							'hkd',
							'huf',
							'jpy',
							'mxn',
							'myr',
							'pln',
							'czk',
							'nzd',
							'aed',
							'eth',
							'ape',
							'cop',
							'ron',
							'thb',
							'bgn',
							'idr',
							'dop',
							'php',
							'try',
							'krw',
							'twd',
							'vnd',
							'pkr',
							'clp',
							'uyu',
							'ars',
							'zar',
							'dzd',
							'tnd',
							'mad',
							'kes',
							'kwd',
							'jod',
							'all',
							'xcd',
							'amd',
							'bsd',
							'bhd',
							'bob',
							'bam',
							'khr',
							'crc',
							'xof',
							'egp',
							'etb',
							'gmd',
							'ghs',
							'gtq',
							'gyd',
							'ils',
							'jmd',
							'mop',
							'mga',
							'mur',
							'mdl',
							'mnt',
							'nad',
							'ngn',
							'mkd',
							'omr',
							'pyg',
							'pen',
							'qar',
							'rwf',
							'sar',
							'rsd',
							'lkr',
							'tzs',
							'ttd',
							'uzs',
							'rub',
							'btc',
							'cny',
							'usdt',
							'kzt',
							'awg',
							'whop_usd',
							'xau',
							'hnl',
						]),
						description: z.union([z.string(), z.null()]).optional(),
						expiration_days: z.union([z.int(), z.null()]).optional(),
						force_create_new_plan: z.union([z.boolean(), z.null()]).optional(),
						initial_price: z.union([z.number(), z.null()]).optional(),
						internal_notes: z.union([z.string(), z.null()]).optional(),
						override_tax_type: z
							.union([
								z.union([
									z.literal(null),
									z.literal('exclusive'),
									z.literal('inclusive'),
									z.literal('unspecified'),
								]),
								z.null(),
							])
							.optional(),
						product: z
							.union([
								z.strictObject({
									collect_shipping_address: z
										.union([z.boolean(), z.null()])
										.optional(),
									custom_statement_descriptor: z
										.union([z.string(), z.null()])
										.optional(),
									description: z.union([z.string(), z.null()]).optional(),
									external_identifier: z.string(),
									global_affiliate_percentage: z
										.union([z.number(), z.null()])
										.optional(),
									global_affiliate_status: z
										.union([
											z.union([
												z.literal(null),
												z.literal('enabled'),
												z.literal('disabled'),
											]),
											z.null(),
										])
										.optional(),
									headline: z.union([z.string(), z.null()]).optional(),
									product_tax_code_id: z
										.union([z.string(), z.null()])
										.optional(),
									redirect_purchase_url: z
										.union([z.string(), z.null()])
										.optional(),
									route: z.union([z.string(), z.null()]).optional(),
									title: z.string(),
									visibility: z
										.enum(['visible', 'hidden', 'archived', 'quick_link'])
										.optional(),
								}),
								z.null(),
							])
							.optional(),
						product_id: z.union([z.string(), z.null()]).optional(),
						redirect_url: z.union([z.string(), z.null()]).optional(),
						renewal_price: z.union([z.number(), z.null()]).optional(),
						split_pay_required_payments: z
							.union([z.int(), z.null()])
							.optional(),
						title: z.union([z.string(), z.null()]).optional(),
						trial_period_days: z.union([z.int(), z.null()]).optional(),
						visibility: z
							.union([
								z.union([
									z.literal(null),
									z.literal('visible'),
									z.literal('hidden'),
									z.literal('archived'),
									z.literal('quick_link'),
								]),
								z.null(),
							])
							.optional(),
					})
					.optional(),
				variant_id: z.string().optional(),
				affiliate_code: z.union([z.string(), z.null()]).optional(),
				allow_multiple_free_memberships: z
					.union([z.boolean(), z.null()])
					.optional(),
				apply_surcharge: z.union([z.boolean(), z.null()]).optional(),
				auto_capture_after_minutes: z
					.union([z.int().min(5).max(5760), z.null()])
					.optional(),
				billing_address: z
					.union([
						z.strictObject({
							city: z.union([z.string(), z.null()]).optional(),
							country: z.union([z.string(), z.null()]).optional(),
							line1: z.union([z.string(), z.null()]).optional(),
							line2: z.union([z.string(), z.null()]).optional(),
							name: z.union([z.string(), z.null()]).optional(),
							postal_code: z.union([z.string(), z.null()]).optional(),
							state: z.union([z.string(), z.null()]).optional(),
						}),
						z.null(),
					])
					.optional(),
				capture: z.union([z.boolean(), z.null()]).optional(),
				confirmation_token: z.union([z.string(), z.null()]).optional(),
				discount: z
					.union([
						z.union([
							z.strictObject({
								percentage: z.number().max(100),
								type: z.enum(['percentage']),
							}),
							z.strictObject({
								amount_off: z.strictObject({
									amount: z.union([z.string(), z.number()]),
									currency: z.string(),
								}),
								type: z.enum(['flat_amount']),
							}),
						]),
						z.null(),
					])
					.optional(),
				email: z.union([z.string(), z.null()]).optional(),
				ip_address: z.union([z.string(), z.null()]).optional(),
				line_items: z.array(z.json()).min(1).max(50).optional(),
				member_id: z.union([z.string(), z.null()]).optional(),
				membership_id: z.union([z.string(), z.null()]).optional(),
				metadata: z
					.union([z.record(z.string(), z.string()), z.null()])
					.optional(),
				off_session: z.union([z.boolean(), z.null()]).optional(),
				payment_method: z
					.union([
						z.strictObject({
							card_present: z
								.strictObject({
									platform: z.enum(['ios', 'android']),
									reader: z
										.enum(['tap_to_pay', 'bluetooth_reader', 'smart_reader'])
										.optional(),
									send_receipt_email: z.boolean().optional(),
								})
								.optional(),
							paypal: z
								.strictObject({ request_shipping: z.boolean().optional() })
								.optional(),
							type: z.enum(['card_present', 'paypal']),
						}),
						z.null(),
					])
					.optional(),
				payment_method_id: z.union([z.string(), z.null()]).optional(),
				quote_id: z.union([z.string(), z.null()]).optional(),
				return_url: z.union([z.string(), z.null()]).optional(),
				setup_future_usage: z
					.union([
						z.union([z.literal('off_session'), z.literal(null)]),
						z.null(),
					])
					.optional(),
				shipping_address: z
					.union([
						z.strictObject({
							city: z.union([z.string(), z.null()]).optional(),
							country: z.union([z.string(), z.null()]).optional(),
							line1: z.union([z.string(), z.null()]).optional(),
							line2: z.union([z.string(), z.null()]).optional(),
							name: z.union([z.string(), z.null()]).optional(),
							postal_code: z.union([z.string(), z.null()]).optional(),
							state: z.union([z.string(), z.null()]).optional(),
						}),
						z.null(),
					])
					.optional(),
				statement_descriptor: z.union([z.string(), z.null()]).optional(),
			}),
		},
		z.looseObject({
			account_id: z.union([z.string(), z.null()]).nullish(),
			amount_after_fees: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			amount_charged: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			auto_capture_at: z.union([z.string(), z.null()]).nullish(),
			auto_refunded: z.boolean().nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_reason: z.union([z.string(), z.null()]).nullish(),
			capture_expires_at: z.union([z.string(), z.null()]).nullish(),
			checkout_configuration_id: z.union([z.string(), z.null()]).nullish(),
			checkout_origin: z.union([z.string(), z.null()]).nullish(),
			checkout_surface: z.union([z.string(), z.null()]).nullish(),
			client_secret: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			customer_email: z.union([z.string(), z.null()]).nullish(),
			customer_phone: z.union([z.string(), z.null()]).nullish(),
			decline_code: z.union([z.string(), z.null()]).nullish(),
			dispute_alerted_at: z.union([z.string(), z.null()]).nullish(),
			dispute_created_at: z.union([z.string(), z.null()]).nullish(),
			failure_message: z.union([z.string(), z.null()]).nullish(),
			financing_installments_count: z.union([z.number(), z.null()]).nullish(),
			financing_max_qualified_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			holds: z
				.array(
					z.looseObject({
						amount: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						release_at: z.unknown().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			id: z.string().nullish(),
			insured: z.union([z.boolean(), z.null()]).nullish(),
			ip_address: z.union([z.string(), z.null()]).nullish(),
			last_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						product_title: z.unknown().nullish(),
						quantity: z.number().nullish(),
						refunded_quantity: z.number().nullish(),
						shippable_quantity: z.number().nullish(),
						shipped_quantity: z.number().nullish(),
						sku: z.unknown().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
						variant_title: z.unknown().nullish(),
					}),
				)
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			missing_tracking: z.union([z.boolean(), z.null()]).nullish(),
			needs_tracking: z.union([z.boolean(), z.null()]).nullish(),
			next_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_instrument: z
				.union([
					z.looseObject({
						card: z
							.union([
								z.looseObject({
									brand: z.unknown().nullish(),
									exp_month: z.unknown().nullish(),
									exp_year: z.unknown().nullish(),
									issuer_identification_number: z.unknown().nullish(),
									issuing_country: z.unknown().nullish(),
									last4: z.unknown().nullish(),
									network_transaction_id: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						crypto: z
							.union([
								z.looseObject({
									deposit_address: z.unknown().nullish(),
									network: z.unknown().nullish(),
									sender_address: z.unknown().nullish(),
									token: z.unknown().nullish(),
									token_amount: z.unknown().nullish(),
									transaction_hash: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						display_name: z.string().nullish(),
						icons: z
							.looseObject({
								card: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
								square: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						installment_count: z.unknown().nullish(),
						payment_method_type: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			payment_method_type: z.union([z.string(), z.null()]).nullish(),
			payment_rule_matches: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
					}),
				)
				.nullish(),
			payments_failed: z.number().nullish(),
			presentment_refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			presentment_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			product_id: z.union([z.string(), z.null()]).nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			quote_id: z.union([z.string(), z.null()]).nullish(),
			recovery_url: z.union([z.string(), z.null()]).nullish(),
			refundable: z.boolean().nullish(),
			refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			refunded_at: z.union([z.string(), z.null()]).nullish(),
			resolution_center_ineligible_reason: z
				.union([z.string(), z.null()])
				.nullish(),
			response_due_at: z.union([z.string(), z.null()]).nullish(),
			retryable: z.boolean().nullish(),
			risk_score: z.union([z.number(), z.null()]).nullish(),
			risk_signals: z.union([z.looseObject({}), z.null()]).nullish(),
			settlement_time_at: z.union([z.string(), z.null()]).nullish(),
			shipment_id: z.union([z.string(), z.null()]).nullish(),
			shipping_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			statement_descriptor: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			substatus: z.string().nullish(),
			subtotal: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			surcharge: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			tax: z
				.looseObject({
					amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					behavior: z.union([z.string(), z.null()]).nullish(),
					breakdown: z.union([z.array(z.unknown()), z.null()]).nullish(),
					charged_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					presentment_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					refunded_amount: z
						.looseObject({
							amount: z.string().nullish(),
							currency: z.string().nullish(),
							decimals: z.number().nullish(),
							display_decimals: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			three_ds_verified: z.boolean().nullish(),
			total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			updated_at: z.string().nullish(),
			usd_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user: z
				.union([
					z.looseObject({
						badges: z
							.array(z.looseObject({ type: z.unknown().nullish() }))
							.nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
						profile_picture: z
							.looseObject({ url: z.string().nullish() })
							.nullish(),
						username: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user_agent: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.union([z.string(), z.null()]).nullish(),
			verification_checks: z
				.union([
					z.looseObject({
						address_line1: z.unknown().nullish(),
						arn: z.unknown().nullish(),
						authorization_code: z.unknown().nullish(),
						card_holder_name: z.unknown().nullish(),
						card_security_code: z.unknown().nullish(),
						zip_code: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			voidable: z.boolean().nullish(),
			wuid: z.union([z.string(), z.null()]).nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'payments.retrievePaymentSummary': define(
		'GET',
		'/api/v1/payments/summary',
		{
			groups: z.array(z.enum(['substatus', 'currency'])).optional(),
			account_id: z.string().optional(),
			statuses: z
				.array(
					z.enum([
						'open',
						'authorized',
						'paid',
						'pending',
						'uncollectible',
						'unresolved',
						'void',
					]),
				)
				.optional(),
			substatuses: z
				.array(
					z.enum([
						'succeeded',
						'requires_capture',
						'pending',
						'failed',
						'blocked',
						'past_due',
						'canceled',
						'price_too_low',
						'uncollectible',
						'refunded',
						'auto_refunded',
						'partially_refunded',
						'dispute_warning',
						'dispute_needs_response',
						'dispute_warning_needs_response',
						'resolution_needs_response',
						'dispute_under_review',
						'dispute_warning_under_review',
						'resolution_under_review',
						'dispute_won',
						'dispute_warning_closed',
						'resolution_won',
						'dispute_lost',
						'dispute_closed',
						'resolution_lost',
						'drafted',
						'incomplete',
						'unresolved',
					]),
				)
				.optional(),
			billing_reasons: z
				.array(
					z.enum([
						'subscription_create',
						'subscription_cycle',
						'subscription_update',
						'one_time',
						'manual',
						'subscription',
						'add_on',
						'variant_change',
					]),
				)
				.optional(),
			currencies: z.array(z.string()).optional(),
			min_amount: z.number().min(0).optional(),
			max_amount: z.number().min(0).optional(),
			variant_ids: z.array(z.string()).optional(),
			product_ids: z.array(z.string()).optional(),
			payment_methods: z
				.array(
					z.enum([
						'mastercard',
						'visa',
						'amex',
						'discover',
						'unionpay',
						'jcb',
						'diners',
						'link',
						'troy',
						'visadankort',
						'visabancontact',
						'china_union_pay',
						'rupay',
						'jcbrupay',
						'elo',
						'maestro',
						'tarjeta_naranja',
						'cirrus',
						'nspk_mir',
						'verve',
						'ebt',
						'private_label',
						'local_brand',
						'uatp',
						'wexcard',
						'uzcard',
						'meeza',
						'hrg_store_card',
						'girocard',
						'fuel_card',
						'dankort',
						'carnet',
						'atm_card',
						'china_union_payuzcard',
						'codensa',
						'cabal',
						'hipercard',
						'jcblankapay',
						'cmi',
						'aura',
						'accel',
						'culiance',
						'nyce',
						'pulse',
						'star',
						'eftpos',
						'alelo',
						'edenred',
						'sodexo',
						'unknown',
						'acss_debit',
						'addi',
						'affirm',
						'afterpay_clearpay',
						'alipay',
						'alipayhk',
						'alma',
						'alma_3x',
						'alma_4x',
						'amazon_pay',
						'apple',
						'apple_pay',
						'au_bank_transfer',
						'au_becs_debit',
						'bacs_debit',
						'bancolombia',
						'bancontact',
						'bank_wire',
						'billie',
						'bizum',
						'blik',
						'boleto',
						'bre_b',
						'ca_bank_transfer',
						'capchase_pay',
						'card',
						'card_present',
						'card_installments_three',
						'card_installments_six',
						'card_installments_twelve',
						'cashapp',
						'claritypay',
						'coinbase',
						'crypto',
						'crypto_subscription',
						'custom',
						'customer_balance',
						'demo_pay',
						'duitnow_qr',
						'efecty',
						'eps',
						'eu_bank_transfer',
						'fpx',
						'flex_pay',
						'gb_bank_transfer',
						'gcash',
						'giropay',
						'google_pay',
						'gopay',
						'grabpay',
						'id_bank_transfer',
						'ideal',
						'interac',
						'international_bank_wire',
						'kakao_pay',
						'klarna',
						'klarna_pay_later',
						'klarna_pay_now',
						'konbini',
						'kr_card',
						'kr_market',
						'kriya',
						'kueski',
						'mb_way',
						'm_pesa',
						'mercado_pago',
						'mercado_pago_ar',
						'mercado_pago_mx',
						'mobilepay',
						'modo',
						'mondu',
						'multibanco',
						'naver_pay',
						'nequi',
						'netbanking',
						'ng_bank',
						'ng_bank_transfer',
						'ng_card',
						'ng_market',
						'ng_ussd',
						'ng_wallet',
						'nupay',
						'nz_bank_account',
						'oney',
						'oney_3x',
						'oney_4x',
						'opay',
						'oxxo',
						'p24',
						'pago_efectivo',
						'pse',
						'pay_by_bank',
						'payco',
						'paynow',
						'paypal',
						'paypal_express',
						'paypay',
						'payto',
						'payto_email',
						'payto_phone',
						'payto_bank_account',
						'pix',
						'pix_automatico',
						'platform_balance',
						'promptpay',
						'qris',
						'rapipago',
						'rechnung',
						'revolut_pay',
						'samsung_pay',
						'satispay',
						'scalapay',
						'sencillito',
						'sepa_debit',
						'sequra',
						'servipag',
						'sezzle',
						'shop_pay',
						'shopeepay',
						'sofort',
						'south_korea_market',
						'spei',
						'splitit',
						'sunbit',
						'swish',
						'tabby',
						'tamara',
						'touch_n_go',
						'twint',
						'upi',
						'us_bank_account',
						'us_bank_transfer',
						'venmo',
						'vipps',
						'webpay',
						'wechat_pay',
						'whop_pay',
						'yape',
						'zip',
						'coinflow',
						'tap_to_pay',
					]),
				)
				.optional(),
			tracking_states: z
				.array(
					z.enum([
						'unknown',
						'pre_transit',
						'in_transit',
						'out_for_delivery',
						'delivered',
						'available_for_pickup',
						'return_to_sender',
						'failure',
						'cancelled',
						'error',
						'needs_tracking',
						'missing_tracking',
					]),
				)
				.optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			refunded_after: z.iso.datetime({ offset: true }).optional(),
			refunded_before: z.iso.datetime({ offset: true }).optional(),
			dispute_alerted_after: z.iso.datetime({ offset: true }).optional(),
			dispute_alerted_before: z.iso.datetime({ offset: true }).optional(),
			dispute_created_after: z.iso.datetime({ offset: true }).optional(),
			dispute_created_before: z.iso.datetime({ offset: true }).optional(),
			query: z.string().optional(),
			include_subaccounts: z.boolean().optional(),
		},
		z.looseObject({
			groups: z
				.looseObject({
					currency: z.record(z.string(), z.number()).nullish(),
					substatus: z
						.looseObject({
							auto_refunded: z.number().nullish(),
							blocked: z.number().nullish(),
							canceled: z.number().nullish(),
							dispute_closed: z.number().nullish(),
							dispute_lost: z.number().nullish(),
							dispute_needs_response: z.number().nullish(),
							dispute_under_review: z.number().nullish(),
							dispute_warning: z.number().nullish(),
							dispute_warning_closed: z.number().nullish(),
							dispute_warning_needs_response: z.number().nullish(),
							dispute_warning_under_review: z.number().nullish(),
							dispute_won: z.number().nullish(),
							drafted: z.number().nullish(),
							failed: z.number().nullish(),
							incomplete: z.number().nullish(),
							partially_refunded: z.number().nullish(),
							past_due: z.number().nullish(),
							pending: z.number().nullish(),
							price_too_low: z.number().nullish(),
							refunded: z.number().nullish(),
							requires_capture: z.number().nullish(),
							resolution_lost: z.number().nullish(),
							resolution_needs_response: z.number().nullish(),
							resolution_under_review: z.number().nullish(),
							resolution_won: z.number().nullish(),
							succeeded: z.number().nullish(),
							uncollectible: z.number().nullish(),
							unresolved: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			total: z.number().nullish(),
		}),
		{
			query: [
				'groups',
				'account_id',
				'statuses',
				'substatuses',
				'billing_reasons',
				'currencies',
				'min_amount',
				'max_amount',
				'variant_ids',
				'product_ids',
				'payment_methods',
				'tracking_states',
				'created_after',
				'created_before',
				'refunded_after',
				'refunded_before',
				'dispute_alerted_after',
				'dispute_alerted_before',
				'dispute_created_after',
				'dispute_created_before',
				'query',
				'include_subaccounts',
			],
		},
	),
	'payments.get': define(
		'GET',
		'/api/v1/payments/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			account_id: z.union([z.string(), z.null()]).nullish(),
			amount_after_fees: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			amount_charged: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			auto_capture_at: z.union([z.string(), z.null()]).nullish(),
			auto_refunded: z.boolean().nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_reason: z.union([z.string(), z.null()]).nullish(),
			capture_expires_at: z.union([z.string(), z.null()]).nullish(),
			checkout_configuration_id: z.union([z.string(), z.null()]).nullish(),
			checkout_origin: z.union([z.string(), z.null()]).nullish(),
			checkout_surface: z.union([z.string(), z.null()]).nullish(),
			client_secret: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			customer_email: z.union([z.string(), z.null()]).nullish(),
			customer_phone: z.union([z.string(), z.null()]).nullish(),
			decline_code: z.union([z.string(), z.null()]).nullish(),
			dispute_alerted_at: z.union([z.string(), z.null()]).nullish(),
			dispute_created_at: z.union([z.string(), z.null()]).nullish(),
			failure_message: z.union([z.string(), z.null()]).nullish(),
			financing_installments_count: z.union([z.number(), z.null()]).nullish(),
			financing_max_qualified_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			holds: z
				.array(
					z.looseObject({
						amount: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						release_at: z.unknown().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			id: z.string().nullish(),
			insured: z.union([z.boolean(), z.null()]).nullish(),
			ip_address: z.union([z.string(), z.null()]).nullish(),
			last_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						product_title: z.unknown().nullish(),
						quantity: z.number().nullish(),
						refunded_quantity: z.number().nullish(),
						shippable_quantity: z.number().nullish(),
						shipped_quantity: z.number().nullish(),
						sku: z.unknown().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
						variant_title: z.unknown().nullish(),
					}),
				)
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			missing_tracking: z.union([z.boolean(), z.null()]).nullish(),
			needs_tracking: z.union([z.boolean(), z.null()]).nullish(),
			next_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_instrument: z
				.union([
					z.looseObject({
						card: z
							.union([
								z.looseObject({
									brand: z.unknown().nullish(),
									exp_month: z.unknown().nullish(),
									exp_year: z.unknown().nullish(),
									issuer_identification_number: z.unknown().nullish(),
									issuing_country: z.unknown().nullish(),
									last4: z.unknown().nullish(),
									network_transaction_id: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						crypto: z
							.union([
								z.looseObject({
									deposit_address: z.unknown().nullish(),
									network: z.unknown().nullish(),
									sender_address: z.unknown().nullish(),
									token: z.unknown().nullish(),
									token_amount: z.unknown().nullish(),
									transaction_hash: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						display_name: z.string().nullish(),
						icons: z
							.looseObject({
								card: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
								square: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						installment_count: z.unknown().nullish(),
						payment_method_type: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			payment_method_type: z.union([z.string(), z.null()]).nullish(),
			payment_rule_matches: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
					}),
				)
				.nullish(),
			payments_failed: z.number().nullish(),
			presentment_refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			presentment_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			product_id: z.union([z.string(), z.null()]).nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			quote_id: z.union([z.string(), z.null()]).nullish(),
			recovery_url: z.union([z.string(), z.null()]).nullish(),
			refundable: z.boolean().nullish(),
			refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			refunded_at: z.union([z.string(), z.null()]).nullish(),
			resolution_center_ineligible_reason: z
				.union([z.string(), z.null()])
				.nullish(),
			response_due_at: z.union([z.string(), z.null()]).nullish(),
			retryable: z.boolean().nullish(),
			risk_score: z.union([z.number(), z.null()]).nullish(),
			risk_signals: z.union([z.looseObject({}), z.null()]).nullish(),
			settlement_time_at: z.union([z.string(), z.null()]).nullish(),
			shipment_id: z.union([z.string(), z.null()]).nullish(),
			shipping_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			statement_descriptor: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			substatus: z.string().nullish(),
			subtotal: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			surcharge: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			tax: z
				.looseObject({
					amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					behavior: z.union([z.string(), z.null()]).nullish(),
					breakdown: z.union([z.array(z.unknown()), z.null()]).nullish(),
					charged_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					presentment_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					refunded_amount: z
						.looseObject({
							amount: z.string().nullish(),
							currency: z.string().nullish(),
							decimals: z.number().nullish(),
							display_decimals: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			three_ds_verified: z.boolean().nullish(),
			total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			updated_at: z.string().nullish(),
			usd_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user: z
				.union([
					z.looseObject({
						badges: z
							.array(z.looseObject({ type: z.unknown().nullish() }))
							.nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
						profile_picture: z
							.looseObject({ url: z.string().nullish() })
							.nullish(),
						username: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user_agent: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.union([z.string(), z.null()]).nullish(),
			verification_checks: z
				.union([
					z.looseObject({
						address_line1: z.unknown().nullish(),
						arn: z.unknown().nullish(),
						authorization_code: z.unknown().nullish(),
						card_holder_name: z.unknown().nullish(),
						card_security_code: z.unknown().nullish(),
						zip_code: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			voidable: z.boolean().nullish(),
			wuid: z.union([z.string(), z.null()]).nullish(),
		}),
		{},
	),
	'payments.update': define(
		'PATCH',
		'/api/v1/payments/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				line_items: z.array(z.json()).max(55).optional(),
				return_url: z.string().optional(),
				shipping_address: z
					.union([
						z.strictObject({
							city: z.union([z.string(), z.null()]).optional(),
							country: z.union([z.string(), z.null()]).optional(),
							line1: z.union([z.string(), z.null()]).optional(),
							line2: z.union([z.string(), z.null()]).optional(),
							name: z.union([z.string(), z.null()]).optional(),
							postal_code: z.union([z.string(), z.null()]).optional(),
							state: z.union([z.string(), z.null()]).optional(),
						}),
						z.null(),
					])
					.optional(),
			}),
		},
		z.looseObject({
			account_id: z.union([z.string(), z.null()]).nullish(),
			amount_after_fees: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			amount_charged: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			auto_capture_at: z.union([z.string(), z.null()]).nullish(),
			auto_refunded: z.boolean().nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_reason: z.union([z.string(), z.null()]).nullish(),
			capture_expires_at: z.union([z.string(), z.null()]).nullish(),
			checkout_configuration_id: z.union([z.string(), z.null()]).nullish(),
			checkout_origin: z.union([z.string(), z.null()]).nullish(),
			checkout_surface: z.union([z.string(), z.null()]).nullish(),
			client_secret: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			customer_email: z.union([z.string(), z.null()]).nullish(),
			customer_phone: z.union([z.string(), z.null()]).nullish(),
			decline_code: z.union([z.string(), z.null()]).nullish(),
			dispute_alerted_at: z.union([z.string(), z.null()]).nullish(),
			dispute_created_at: z.union([z.string(), z.null()]).nullish(),
			failure_message: z.union([z.string(), z.null()]).nullish(),
			financing_installments_count: z.union([z.number(), z.null()]).nullish(),
			financing_max_qualified_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			holds: z
				.array(
					z.looseObject({
						amount: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						release_at: z.unknown().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			id: z.string().nullish(),
			insured: z.union([z.boolean(), z.null()]).nullish(),
			ip_address: z.union([z.string(), z.null()]).nullish(),
			last_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						product_title: z.unknown().nullish(),
						quantity: z.number().nullish(),
						refunded_quantity: z.number().nullish(),
						shippable_quantity: z.number().nullish(),
						shipped_quantity: z.number().nullish(),
						sku: z.unknown().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
						variant_title: z.unknown().nullish(),
					}),
				)
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			missing_tracking: z.union([z.boolean(), z.null()]).nullish(),
			needs_tracking: z.union([z.boolean(), z.null()]).nullish(),
			next_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_instrument: z
				.union([
					z.looseObject({
						card: z
							.union([
								z.looseObject({
									brand: z.unknown().nullish(),
									exp_month: z.unknown().nullish(),
									exp_year: z.unknown().nullish(),
									issuer_identification_number: z.unknown().nullish(),
									issuing_country: z.unknown().nullish(),
									last4: z.unknown().nullish(),
									network_transaction_id: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						crypto: z
							.union([
								z.looseObject({
									deposit_address: z.unknown().nullish(),
									network: z.unknown().nullish(),
									sender_address: z.unknown().nullish(),
									token: z.unknown().nullish(),
									token_amount: z.unknown().nullish(),
									transaction_hash: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						display_name: z.string().nullish(),
						icons: z
							.looseObject({
								card: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
								square: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						installment_count: z.unknown().nullish(),
						payment_method_type: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			payment_method_type: z.union([z.string(), z.null()]).nullish(),
			payment_rule_matches: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
					}),
				)
				.nullish(),
			payments_failed: z.number().nullish(),
			presentment_refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			presentment_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			product_id: z.union([z.string(), z.null()]).nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			quote_id: z.union([z.string(), z.null()]).nullish(),
			recovery_url: z.union([z.string(), z.null()]).nullish(),
			refundable: z.boolean().nullish(),
			refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			refunded_at: z.union([z.string(), z.null()]).nullish(),
			resolution_center_ineligible_reason: z
				.union([z.string(), z.null()])
				.nullish(),
			response_due_at: z.union([z.string(), z.null()]).nullish(),
			retryable: z.boolean().nullish(),
			risk_score: z.union([z.number(), z.null()]).nullish(),
			risk_signals: z.union([z.looseObject({}), z.null()]).nullish(),
			settlement_time_at: z.union([z.string(), z.null()]).nullish(),
			shipment_id: z.union([z.string(), z.null()]).nullish(),
			shipping_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			statement_descriptor: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			substatus: z.string().nullish(),
			subtotal: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			surcharge: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			tax: z
				.looseObject({
					amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					behavior: z.union([z.string(), z.null()]).nullish(),
					breakdown: z.union([z.array(z.unknown()), z.null()]).nullish(),
					charged_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					presentment_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					refunded_amount: z
						.looseObject({
							amount: z.string().nullish(),
							currency: z.string().nullish(),
							decimals: z.number().nullish(),
							display_decimals: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			three_ds_verified: z.boolean().nullish(),
			total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			updated_at: z.string().nullish(),
			usd_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user: z
				.union([
					z.looseObject({
						badges: z
							.array(z.looseObject({ type: z.unknown().nullish() }))
							.nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
						profile_picture: z
							.looseObject({ url: z.string().nullish() })
							.nullish(),
						username: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user_agent: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.union([z.string(), z.null()]).nullish(),
			verification_checks: z
				.union([
					z.looseObject({
						address_line1: z.unknown().nullish(),
						arn: z.unknown().nullish(),
						authorization_code: z.unknown().nullish(),
						card_holder_name: z.unknown().nullish(),
						card_security_code: z.unknown().nullish(),
						zip_code: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			voidable: z.boolean().nullish(),
			wuid: z.union([z.string(), z.null()]).nullish(),
		}),
		{ body: 'body' },
	),
	'payments.attachBuyer': define(
		'POST',
		'/api/v1/payments/{id}/attach_buyer',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({ email: z.string().optional() }),
		},
		z.looseObject({
			account: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			auto_capture_at: z.union([z.string(), z.null()]).nullish(),
			capture_expires_at: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			last_payment_error: z
				.union([
					z.looseObject({
						code: z.unknown().nullish(),
						decline_code: z.unknown().nullish(),
						message: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			next_action: z
				.union([
					z.union([
						z.looseObject({
							data: z
								.looseObject({
									frame_max_width: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							render: z.array(z.unknown()).nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							data: z.unknown().nullish(),
							render: z.array(z.unknown()).nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							data: z
								.looseObject({ expires_at: z.unknown().nullish() })
								.nullish(),
							render: z.array(z.unknown()).nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							data: z
								.looseObject({ client_secret: z.unknown().nullish() })
								.nullish(),
							type: z.string().nullish(),
						}),
					]),
					z.null(),
				])
				.nullish(),
			object: z.string().nullish(),
			processing_details: z
				.union([
					z.looseObject({ expected_by: z.unknown().nullish() }),
					z.null(),
				])
				.nullish(),
			return_url: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'payments.capture': define(
		'POST',
		'/api/v1/payments/{id}/capture',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z
				.strictObject({
					amount: z.union([z.number().min(0), z.null()]).optional(),
					metadata: z
						.union([z.record(z.string(), z.string()), z.null()])
						.optional(),
				})
				.optional(),
		},
		z.looseObject({
			account: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			auto_capture_at: z.union([z.string(), z.null()]).nullish(),
			capture_expires_at: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			last_payment_error: z
				.union([
					z.looseObject({
						code: z.unknown().nullish(),
						decline_code: z.unknown().nullish(),
						message: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			next_action: z
				.union([
					z.union([
						z.looseObject({
							data: z
								.looseObject({
									frame_max_width: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							render: z.array(z.unknown()).nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							data: z.unknown().nullish(),
							render: z.array(z.unknown()).nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							data: z
								.looseObject({ expires_at: z.unknown().nullish() })
								.nullish(),
							render: z.array(z.unknown()).nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							data: z
								.looseObject({ client_secret: z.unknown().nullish() })
								.nullish(),
							type: z.string().nullish(),
						}),
					]),
					z.null(),
				])
				.nullish(),
			object: z.string().nullish(),
			processing_details: z
				.union([
					z.looseObject({ expected_by: z.unknown().nullish() }),
					z.null(),
				])
				.nullish(),
			return_url: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'payments.listPaymentFees': define(
		'GET',
		'/api/v1/payments/{id}/fees',
		{ id: z.string().min(1) },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						amount: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						collected_at: z.unknown().nullish(),
						description: z.unknown().nullish(),
						label: z.string().nullish(),
						origin: z.string().nullish(),
						settlement_amount: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'payments.refund': define(
		'POST',
		'/api/v1/payments/{id}/refund',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z
				.strictObject({
					destination_wallet: z.union([z.string(), z.null()]).optional(),
					metadata: z
						.union([z.record(z.string(), z.string()), z.null()])
						.optional(),
					partial_amount: z.union([z.number(), z.null()]).optional(),
				})
				.optional(),
		},
		z.looseObject({
			account_id: z.union([z.string(), z.null()]).nullish(),
			amount_after_fees: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			amount_charged: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			auto_capture_at: z.union([z.string(), z.null()]).nullish(),
			auto_refunded: z.boolean().nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_reason: z.union([z.string(), z.null()]).nullish(),
			capture_expires_at: z.union([z.string(), z.null()]).nullish(),
			checkout_configuration_id: z.union([z.string(), z.null()]).nullish(),
			checkout_origin: z.union([z.string(), z.null()]).nullish(),
			checkout_surface: z.union([z.string(), z.null()]).nullish(),
			client_secret: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			customer_email: z.union([z.string(), z.null()]).nullish(),
			customer_phone: z.union([z.string(), z.null()]).nullish(),
			decline_code: z.union([z.string(), z.null()]).nullish(),
			dispute_alerted_at: z.union([z.string(), z.null()]).nullish(),
			dispute_created_at: z.union([z.string(), z.null()]).nullish(),
			failure_message: z.union([z.string(), z.null()]).nullish(),
			financing_installments_count: z.union([z.number(), z.null()]).nullish(),
			financing_max_qualified_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			holds: z
				.array(
					z.looseObject({
						amount: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						release_at: z.unknown().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			id: z.string().nullish(),
			insured: z.union([z.boolean(), z.null()]).nullish(),
			ip_address: z.union([z.string(), z.null()]).nullish(),
			last_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						product_title: z.unknown().nullish(),
						quantity: z.number().nullish(),
						refunded_quantity: z.number().nullish(),
						shippable_quantity: z.number().nullish(),
						shipped_quantity: z.number().nullish(),
						sku: z.unknown().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
						variant_title: z.unknown().nullish(),
					}),
				)
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			missing_tracking: z.union([z.boolean(), z.null()]).nullish(),
			needs_tracking: z.union([z.boolean(), z.null()]).nullish(),
			next_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_instrument: z
				.union([
					z.looseObject({
						card: z
							.union([
								z.looseObject({
									brand: z.unknown().nullish(),
									exp_month: z.unknown().nullish(),
									exp_year: z.unknown().nullish(),
									issuer_identification_number: z.unknown().nullish(),
									issuing_country: z.unknown().nullish(),
									last4: z.unknown().nullish(),
									network_transaction_id: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						crypto: z
							.union([
								z.looseObject({
									deposit_address: z.unknown().nullish(),
									network: z.unknown().nullish(),
									sender_address: z.unknown().nullish(),
									token: z.unknown().nullish(),
									token_amount: z.unknown().nullish(),
									transaction_hash: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						display_name: z.string().nullish(),
						icons: z
							.looseObject({
								card: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
								square: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						installment_count: z.unknown().nullish(),
						payment_method_type: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			payment_method_type: z.union([z.string(), z.null()]).nullish(),
			payment_rule_matches: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
					}),
				)
				.nullish(),
			payments_failed: z.number().nullish(),
			presentment_refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			presentment_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			product_id: z.union([z.string(), z.null()]).nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			quote_id: z.union([z.string(), z.null()]).nullish(),
			recovery_url: z.union([z.string(), z.null()]).nullish(),
			refundable: z.boolean().nullish(),
			refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			refunded_at: z.union([z.string(), z.null()]).nullish(),
			resolution_center_ineligible_reason: z
				.union([z.string(), z.null()])
				.nullish(),
			response_due_at: z.union([z.string(), z.null()]).nullish(),
			retryable: z.boolean().nullish(),
			risk_score: z.union([z.number(), z.null()]).nullish(),
			risk_signals: z.union([z.looseObject({}), z.null()]).nullish(),
			settlement_time_at: z.union([z.string(), z.null()]).nullish(),
			shipment_id: z.union([z.string(), z.null()]).nullish(),
			shipping_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			statement_descriptor: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			substatus: z.string().nullish(),
			subtotal: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			surcharge: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			tax: z
				.looseObject({
					amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					behavior: z.union([z.string(), z.null()]).nullish(),
					breakdown: z.union([z.array(z.unknown()), z.null()]).nullish(),
					charged_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					presentment_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					refunded_amount: z
						.looseObject({
							amount: z.string().nullish(),
							currency: z.string().nullish(),
							decimals: z.number().nullish(),
							display_decimals: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			three_ds_verified: z.boolean().nullish(),
			total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			updated_at: z.string().nullish(),
			usd_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user: z
				.union([
					z.looseObject({
						badges: z
							.array(z.looseObject({ type: z.unknown().nullish() }))
							.nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
						profile_picture: z
							.looseObject({ url: z.string().nullish() })
							.nullish(),
						username: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user_agent: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.union([z.string(), z.null()]).nullish(),
			verification_checks: z
				.union([
					z.looseObject({
						address_line1: z.unknown().nullish(),
						arn: z.unknown().nullish(),
						authorization_code: z.unknown().nullish(),
						card_holder_name: z.unknown().nullish(),
						card_security_code: z.unknown().nullish(),
						zip_code: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			voidable: z.boolean().nullish(),
			wuid: z.union([z.string(), z.null()]).nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'payments.retry': define(
		'POST',
		'/api/v1/payments/{id}/retry',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.looseObject({
			account_id: z.union([z.string(), z.null()]).nullish(),
			amount_after_fees: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			amount_charged: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			auto_capture_at: z.union([z.string(), z.null()]).nullish(),
			auto_refunded: z.boolean().nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_reason: z.union([z.string(), z.null()]).nullish(),
			capture_expires_at: z.union([z.string(), z.null()]).nullish(),
			checkout_configuration_id: z.union([z.string(), z.null()]).nullish(),
			checkout_origin: z.union([z.string(), z.null()]).nullish(),
			checkout_surface: z.union([z.string(), z.null()]).nullish(),
			client_secret: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			customer_email: z.union([z.string(), z.null()]).nullish(),
			customer_phone: z.union([z.string(), z.null()]).nullish(),
			decline_code: z.union([z.string(), z.null()]).nullish(),
			dispute_alerted_at: z.union([z.string(), z.null()]).nullish(),
			dispute_created_at: z.union([z.string(), z.null()]).nullish(),
			failure_message: z.union([z.string(), z.null()]).nullish(),
			financing_installments_count: z.union([z.number(), z.null()]).nullish(),
			financing_max_qualified_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			holds: z
				.array(
					z.looseObject({
						amount: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						release_at: z.unknown().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			id: z.string().nullish(),
			insured: z.union([z.boolean(), z.null()]).nullish(),
			ip_address: z.union([z.string(), z.null()]).nullish(),
			last_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						product_title: z.unknown().nullish(),
						quantity: z.number().nullish(),
						refunded_quantity: z.number().nullish(),
						shippable_quantity: z.number().nullish(),
						shipped_quantity: z.number().nullish(),
						sku: z.unknown().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
						variant_title: z.unknown().nullish(),
					}),
				)
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			missing_tracking: z.union([z.boolean(), z.null()]).nullish(),
			needs_tracking: z.union([z.boolean(), z.null()]).nullish(),
			next_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_instrument: z
				.union([
					z.looseObject({
						card: z
							.union([
								z.looseObject({
									brand: z.unknown().nullish(),
									exp_month: z.unknown().nullish(),
									exp_year: z.unknown().nullish(),
									issuer_identification_number: z.unknown().nullish(),
									issuing_country: z.unknown().nullish(),
									last4: z.unknown().nullish(),
									network_transaction_id: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						crypto: z
							.union([
								z.looseObject({
									deposit_address: z.unknown().nullish(),
									network: z.unknown().nullish(),
									sender_address: z.unknown().nullish(),
									token: z.unknown().nullish(),
									token_amount: z.unknown().nullish(),
									transaction_hash: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						display_name: z.string().nullish(),
						icons: z
							.looseObject({
								card: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
								square: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						installment_count: z.unknown().nullish(),
						payment_method_type: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			payment_method_type: z.union([z.string(), z.null()]).nullish(),
			payment_rule_matches: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
					}),
				)
				.nullish(),
			payments_failed: z.number().nullish(),
			presentment_refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			presentment_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			product_id: z.union([z.string(), z.null()]).nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			quote_id: z.union([z.string(), z.null()]).nullish(),
			recovery_url: z.union([z.string(), z.null()]).nullish(),
			refundable: z.boolean().nullish(),
			refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			refunded_at: z.union([z.string(), z.null()]).nullish(),
			resolution_center_ineligible_reason: z
				.union([z.string(), z.null()])
				.nullish(),
			response_due_at: z.union([z.string(), z.null()]).nullish(),
			retryable: z.boolean().nullish(),
			risk_score: z.union([z.number(), z.null()]).nullish(),
			risk_signals: z.union([z.looseObject({}), z.null()]).nullish(),
			settlement_time_at: z.union([z.string(), z.null()]).nullish(),
			shipment_id: z.union([z.string(), z.null()]).nullish(),
			shipping_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			statement_descriptor: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			substatus: z.string().nullish(),
			subtotal: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			surcharge: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			tax: z
				.looseObject({
					amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					behavior: z.union([z.string(), z.null()]).nullish(),
					breakdown: z.union([z.array(z.unknown()), z.null()]).nullish(),
					charged_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					presentment_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					refunded_amount: z
						.looseObject({
							amount: z.string().nullish(),
							currency: z.string().nullish(),
							decimals: z.number().nullish(),
							display_decimals: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			three_ds_verified: z.boolean().nullish(),
			total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			updated_at: z.string().nullish(),
			usd_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user: z
				.union([
					z.looseObject({
						badges: z
							.array(z.looseObject({ type: z.unknown().nullish() }))
							.nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
						profile_picture: z
							.looseObject({ url: z.string().nullish() })
							.nullish(),
						username: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user_agent: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.union([z.string(), z.null()]).nullish(),
			verification_checks: z
				.union([
					z.looseObject({
						address_line1: z.unknown().nullish(),
						arn: z.unknown().nullish(),
						authorization_code: z.unknown().nullish(),
						card_holder_name: z.unknown().nullish(),
						card_security_code: z.unknown().nullish(),
						zip_code: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			voidable: z.boolean().nullish(),
			wuid: z.union([z.string(), z.null()]).nullish(),
		}),
		{ headers: ['Idempotency-Key'] },
	),
	'payments.void': define(
		'POST',
		'/api/v1/payments/{id}/void',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.looseObject({
			account_id: z.union([z.string(), z.null()]).nullish(),
			amount_after_fees: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			amount_charged: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			auto_capture_at: z.union([z.string(), z.null()]).nullish(),
			auto_refunded: z.boolean().nullish(),
			billing_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			billing_reason: z.union([z.string(), z.null()]).nullish(),
			capture_expires_at: z.union([z.string(), z.null()]).nullish(),
			checkout_configuration_id: z.union([z.string(), z.null()]).nullish(),
			checkout_origin: z.union([z.string(), z.null()]).nullish(),
			checkout_surface: z.union([z.string(), z.null()]).nullish(),
			client_secret: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			customer_email: z.union([z.string(), z.null()]).nullish(),
			customer_phone: z.union([z.string(), z.null()]).nullish(),
			decline_code: z.union([z.string(), z.null()]).nullish(),
			dispute_alerted_at: z.union([z.string(), z.null()]).nullish(),
			dispute_created_at: z.union([z.string(), z.null()]).nullish(),
			failure_message: z.union([z.string(), z.null()]).nullish(),
			financing_installments_count: z.union([z.number(), z.null()]).nullish(),
			financing_max_qualified_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			holds: z
				.array(
					z.looseObject({
						amount: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						percentage: z.unknown().nullish(),
						release_at: z.unknown().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			id: z.string().nullish(),
			insured: z.union([z.boolean(), z.null()]).nullish(),
			ip_address: z.union([z.string(), z.null()]).nullish(),
			last_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			line_items: z
				.array(
					z.looseObject({
						discount_amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						id: z.unknown().nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						product_title: z.unknown().nullish(),
						quantity: z.number().nullish(),
						refunded_quantity: z.number().nullish(),
						shippable_quantity: z.number().nullish(),
						shipped_quantity: z.number().nullish(),
						sku: z.unknown().nullish(),
						subtotal: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						variant_id: z.unknown().nullish(),
						variant_title: z.unknown().nullish(),
					}),
				)
				.nullish(),
			member_id: z.union([z.string(), z.null()]).nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			missing_tracking: z.union([z.boolean(), z.null()]).nullish(),
			needs_tracking: z.union([z.boolean(), z.null()]).nullish(),
			next_payment_attempt_at: z.union([z.string(), z.null()]).nullish(),
			paid_at: z.union([z.string(), z.null()]).nullish(),
			payment_instrument: z
				.union([
					z.looseObject({
						card: z
							.union([
								z.looseObject({
									brand: z.unknown().nullish(),
									exp_month: z.unknown().nullish(),
									exp_year: z.unknown().nullish(),
									issuer_identification_number: z.unknown().nullish(),
									issuing_country: z.unknown().nullish(),
									last4: z.unknown().nullish(),
									network_transaction_id: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						crypto: z
							.union([
								z.looseObject({
									deposit_address: z.unknown().nullish(),
									network: z.unknown().nullish(),
									sender_address: z.unknown().nullish(),
									token: z.unknown().nullish(),
									token_amount: z.unknown().nullish(),
									transaction_hash: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						display_name: z.string().nullish(),
						icons: z
							.looseObject({
								card: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
								square: z
									.looseObject({
										dark: z.unknown().nullish(),
										light: z.unknown().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						installment_count: z.unknown().nullish(),
						payment_method_type: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			payment_method_id: z.union([z.string(), z.null()]).nullish(),
			payment_method_type: z.union([z.string(), z.null()]).nullish(),
			payment_rule_matches: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
					}),
				)
				.nullish(),
			payments_failed: z.number().nullish(),
			presentment_refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			presentment_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			product_id: z.union([z.string(), z.null()]).nullish(),
			promo_code_id: z.union([z.string(), z.null()]).nullish(),
			quote_id: z.union([z.string(), z.null()]).nullish(),
			recovery_url: z.union([z.string(), z.null()]).nullish(),
			refundable: z.boolean().nullish(),
			refunded_amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			refunded_at: z.union([z.string(), z.null()]).nullish(),
			resolution_center_ineligible_reason: z
				.union([z.string(), z.null()])
				.nullish(),
			response_due_at: z.union([z.string(), z.null()]).nullish(),
			retryable: z.boolean().nullish(),
			risk_score: z.union([z.number(), z.null()]).nullish(),
			risk_signals: z.union([z.looseObject({}), z.null()]).nullish(),
			settlement_time_at: z.union([z.string(), z.null()]).nullish(),
			shipment_id: z.union([z.string(), z.null()]).nullish(),
			shipping_address: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						country: z.unknown().nullish(),
						line1: z.unknown().nullish(),
						line2: z.unknown().nullish(),
						name: z.unknown().nullish(),
						postal_code: z.unknown().nullish(),
						state: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			statement_descriptor: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			substatus: z.string().nullish(),
			subtotal: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			surcharge: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			tax: z
				.looseObject({
					amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					behavior: z.union([z.string(), z.null()]).nullish(),
					breakdown: z.union([z.array(z.unknown()), z.null()]).nullish(),
					charged_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					presentment_amount: z
						.union([
							z.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					refunded_amount: z
						.looseObject({
							amount: z.string().nullish(),
							currency: z.string().nullish(),
							decimals: z.number().nullish(),
							display_decimals: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			three_ds_verified: z.boolean().nullish(),
			total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			updated_at: z.string().nullish(),
			usd_total: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user: z
				.union([
					z.looseObject({
						badges: z
							.array(z.looseObject({ type: z.unknown().nullish() }))
							.nullish(),
						id: z.string().nullish(),
						name: z.unknown().nullish(),
						profile_picture: z
							.looseObject({ url: z.string().nullish() })
							.nullish(),
						username: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			user_agent: z.union([z.string(), z.null()]).nullish(),
			variant_id: z.union([z.string(), z.null()]).nullish(),
			verification_checks: z
				.union([
					z.looseObject({
						address_line1: z.unknown().nullish(),
						arn: z.unknown().nullish(),
						authorization_code: z.unknown().nullish(),
						card_holder_name: z.unknown().nullish(),
						card_security_code: z.unknown().nullish(),
						zip_code: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			voidable: z.boolean().nullish(),
			wuid: z.union([z.string(), z.null()]).nullish(),
		}),
		{ headers: ['Idempotency-Key'] },
	),
	'plans.list': define(
		'GET',
		'/api/v1/plans',
		{
			account_id: z.string().optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			order: z
				.enum([
					'id',
					'active_members_count',
					'created_at',
					'internal_notes',
					'expiration_days',
				])
				.optional(),
			release_methods: z.array(z.string()).optional(),
			visibilities: z.array(z.string()).optional(),
			billing_types: z.array(z.string()).optional(),
			product_ids: z.array(z.string()).optional(),
			sku: z.string().optional(),
			created_before: z.string().optional(),
			created_after: z.string().optional(),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						account: z
							.union([
								z.looseObject({
									id: z.unknown().nullish(),
									title: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						adaptive_pricing_enabled: z.boolean().nullish(),
						allow_multiple_quantity: z.boolean().nullish(),
						attributes: z.unknown().nullish(),
						billing_period: z.unknown().nullish(),
						billing_type: z.string().nullish(),
						cancel_discount_intervals: z.unknown().nullish(),
						cancel_discount_percentage: z.unknown().nullish(),
						checkout_styling: z.unknown().nullish(),
						created_at: z.string().nullish(),
						currency: z.string().nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									field_type: z.unknown().nullish(),
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									order: z.unknown().nullish(),
									placeholder: z.unknown().nullish(),
									required: z.unknown().nullish(),
								}),
							)
							.nullish(),
						description: z.unknown().nullish(),
						expiration_days: z.unknown().nullish(),
						formatted_price: z.string().nullish(),
						id: z.string().nullish(),
						image: z.unknown().nullish(),
						initial_price: z.number().nullish(),
						initial_price_due: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						internal_notes: z.unknown().nullish(),
						invoice: z.unknown().nullish(),
						member_count: z.unknown().nullish(),
						metadata: z.unknown().nullish(),
						offer_cancel_discount: z.unknown().nullish(),
						payment_method_configuration: z.unknown().nullish(),
						product: z.unknown().nullish(),
						purchase_url: z.string().nullish(),
						redirect_url: z.unknown().nullish(),
						release_method: z.string().nullish(),
						renewal_price: z.number().nullish(),
						sku: z.unknown().nullish(),
						split_pay_required_payments: z.unknown().nullish(),
						stock: z.unknown().nullish(),
						strike_through_initial_price: z.unknown().nullish(),
						strike_through_renewal_price: z.unknown().nullish(),
						three_ds_level: z.unknown().nullish(),
						title: z.unknown().nullish(),
						trial_period_days: z.unknown().nullish(),
						unlimited_stock: z.boolean().nullish(),
						updated_at: z.string().nullish(),
						visibility: z.string().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'account_id',
				'direction',
				'order',
				'release_methods',
				'visibilities',
				'billing_types',
				'product_ids',
				'sku',
				'created_before',
				'created_after',
				'first',
				'after',
				'last',
				'before',
			],
		},
	),
	'plans.create': define(
		'POST',
		'/api/v1/plans',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				account_id: z.string().optional(),
				adaptive_pricing_enabled: z.union([z.boolean(), z.null()]).optional(),
				allow_multiple_quantity: z.boolean().optional(),
				attributes: z.record(z.string(), z.string()).nullish(),
				billing_period: z.union([z.int(), z.null()]).optional(),
				billing_type: z.string().optional(),
				cancel_discount_intervals: z.union([z.int(), z.null()]).optional(),
				cancel_discount_percentage: z
					.union([z.int().min(1).max(100), z.null()])
					.optional(),
				checkout_styling: z.record(z.string(), z.json()).nullish(),
				currency: z.string().optional(),
				custom_fields: z
					.union([
						z.array(
							z.strictObject({
								field_type: z.enum(['text']).optional(),
								id: z.string().optional(),
								name: z.string().optional(),
								order: z.int().optional(),
								placeholder: z.union([z.string(), z.null()]).optional(),
								required: z.boolean().optional(),
							}),
						),
						z.null(),
					])
					.optional(),
				description: z.union([z.string(), z.null()]).optional(),
				expiration_days: z.union([z.int(), z.null()]).optional(),
				image: z
					.union([
						z.strictObject({
							direct_upload_id: z.string().optional(),
							id: z.string().optional(),
						}),
						z.null(),
					])
					.optional(),
				initial_price: z.union([z.number(), z.null()]).optional(),
				internal_notes: z.union([z.string(), z.null()]).optional(),
				metadata: z.record(z.string(), z.string()).nullish(),
				offer_cancel_discount: z.union([z.boolean(), z.null()]).optional(),
				override_tax_type: z.string().optional(),
				payment_method_configuration: z
					.union([
						z.strictObject({
							disabled: z
								.array(
									z.enum([
										'acss_debit',
										'addi',
										'affirm',
										'afterpay_clearpay',
										'alipay',
										'alipayhk',
										'alma',
										'alma_3x',
										'alma_4x',
										'amazon_pay',
										'apple',
										'apple_pay',
										'au_bank_transfer',
										'au_becs_debit',
										'bacs_debit',
										'bancolombia',
										'bancontact',
										'bank_wire',
										'billie',
										'bizum',
										'blik',
										'boleto',
										'bre_b',
										'ca_bank_transfer',
										'capchase_pay',
										'card',
										'card_present',
										'card_installments_three',
										'card_installments_six',
										'card_installments_twelve',
										'cashapp',
										'claritypay',
										'coinbase',
										'crypto',
										'crypto_subscription',
										'custom',
										'customer_balance',
										'demo_pay',
										'duitnow_qr',
										'efecty',
										'eps',
										'eu_bank_transfer',
										'fpx',
										'flex_pay',
										'gb_bank_transfer',
										'gcash',
										'giropay',
										'google_pay',
										'gopay',
										'grabpay',
										'id_bank_transfer',
										'ideal',
										'interac',
										'international_bank_wire',
										'kakao_pay',
										'klarna',
										'klarna_pay_later',
										'klarna_pay_now',
										'konbini',
										'kr_card',
										'kr_market',
										'kriya',
										'kueski',
										'link',
										'mb_way',
										'm_pesa',
										'mercado_pago',
										'mercado_pago_ar',
										'mercado_pago_mx',
										'mobilepay',
										'modo',
										'mondu',
										'multibanco',
										'naver_pay',
										'nequi',
										'netbanking',
										'ng_bank',
										'ng_bank_transfer',
										'ng_card',
										'ng_market',
										'ng_ussd',
										'ng_wallet',
										'nupay',
										'nz_bank_account',
										'oney',
										'oney_3x',
										'oney_4x',
										'opay',
										'oxxo',
										'p24',
										'pago_efectivo',
										'pse',
										'pay_by_bank',
										'payco',
										'paynow',
										'paypal',
										'paypal_express',
										'paypay',
										'payto',
										'payto_email',
										'payto_phone',
										'payto_bank_account',
										'pix',
										'pix_automatico',
										'platform_balance',
										'promptpay',
										'qris',
										'rapipago',
										'rechnung',
										'revolut_pay',
										'samsung_pay',
										'satispay',
										'scalapay',
										'sencillito',
										'sepa_debit',
										'sequra',
										'servipag',
										'sezzle',
										'shop_pay',
										'shopeepay',
										'sofort',
										'south_korea_market',
										'spei',
										'splitit',
										'sunbit',
										'swish',
										'tabby',
										'tamara',
										'touch_n_go',
										'twint',
										'upi',
										'us_bank_account',
										'us_bank_transfer',
										'venmo',
										'verve',
										'vipps',
										'webpay',
										'wechat_pay',
										'whop_pay',
										'yape',
										'zip',
										'coinflow',
										'unknown',
									]),
								)
								.optional(),
							enabled: z
								.array(
									z.enum([
										'acss_debit',
										'addi',
										'affirm',
										'afterpay_clearpay',
										'alipay',
										'alipayhk',
										'alma',
										'alma_3x',
										'alma_4x',
										'amazon_pay',
										'apple',
										'apple_pay',
										'au_bank_transfer',
										'au_becs_debit',
										'bacs_debit',
										'bancolombia',
										'bancontact',
										'bank_wire',
										'billie',
										'bizum',
										'blik',
										'boleto',
										'bre_b',
										'ca_bank_transfer',
										'capchase_pay',
										'card',
										'card_present',
										'card_installments_three',
										'card_installments_six',
										'card_installments_twelve',
										'cashapp',
										'claritypay',
										'coinbase',
										'crypto',
										'crypto_subscription',
										'custom',
										'customer_balance',
										'demo_pay',
										'duitnow_qr',
										'efecty',
										'eps',
										'eu_bank_transfer',
										'fpx',
										'flex_pay',
										'gb_bank_transfer',
										'gcash',
										'giropay',
										'google_pay',
										'gopay',
										'grabpay',
										'id_bank_transfer',
										'ideal',
										'interac',
										'international_bank_wire',
										'kakao_pay',
										'klarna',
										'klarna_pay_later',
										'klarna_pay_now',
										'konbini',
										'kr_card',
										'kr_market',
										'kriya',
										'kueski',
										'link',
										'mb_way',
										'm_pesa',
										'mercado_pago',
										'mercado_pago_ar',
										'mercado_pago_mx',
										'mobilepay',
										'modo',
										'mondu',
										'multibanco',
										'naver_pay',
										'nequi',
										'netbanking',
										'ng_bank',
										'ng_bank_transfer',
										'ng_card',
										'ng_market',
										'ng_ussd',
										'ng_wallet',
										'nupay',
										'nz_bank_account',
										'oney',
										'oney_3x',
										'oney_4x',
										'opay',
										'oxxo',
										'p24',
										'pago_efectivo',
										'pse',
										'pay_by_bank',
										'payco',
										'paynow',
										'paypal',
										'paypal_express',
										'paypay',
										'payto',
										'payto_email',
										'payto_phone',
										'payto_bank_account',
										'pix',
										'pix_automatico',
										'platform_balance',
										'promptpay',
										'qris',
										'rapipago',
										'rechnung',
										'revolut_pay',
										'samsung_pay',
										'satispay',
										'scalapay',
										'sencillito',
										'sepa_debit',
										'sequra',
										'servipag',
										'sezzle',
										'shop_pay',
										'shopeepay',
										'sofort',
										'south_korea_market',
										'spei',
										'splitit',
										'sunbit',
										'swish',
										'tabby',
										'tamara',
										'touch_n_go',
										'twint',
										'upi',
										'us_bank_account',
										'us_bank_transfer',
										'venmo',
										'verve',
										'vipps',
										'webpay',
										'wechat_pay',
										'whop_pay',
										'yape',
										'zip',
										'coinflow',
										'unknown',
									]),
								)
								.optional(),
							include_platform_defaults: z.boolean().optional(),
						}),
						z.null(),
					])
					.optional(),
				product_id: z.string().optional(),
				release_method: z.string().optional(),
				renewal_price: z.union([z.number(), z.null()]).optional(),
				sku: z.union([z.string(), z.null()]).optional(),
				split_pay_required_payments: z
					.union([z.int().min(2).max(115), z.null()])
					.optional(),
				stock: z.union([z.int(), z.null()]).optional(),
				three_ds_level: z
					.union([
						z.union([
							z.literal('mandate_challenge'),
							z.literal('mandate_if_required'),
							z.literal('frictionless_if_required'),
							z.literal(null),
						]),
						z.null(),
					])
					.optional(),
				title: z.union([z.string().max(30), z.null()]).optional(),
				trial_period_days: z.union([z.int(), z.null()]).optional(),
				unlimited_stock: z.union([z.boolean(), z.null()]).optional(),
				visibility: z.string().optional(),
			}),
		},
		z.looseObject({
			account: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			adaptive_pricing_enabled: z.boolean().nullish(),
			allow_multiple_quantity: z.boolean().nullish(),
			attributes: z
				.union([z.record(z.string(), z.string()), z.null()])
				.nullish(),
			billing_period: z.union([z.number(), z.null()]).nullish(),
			billing_type: z.string().nullish(),
			cancel_discount_intervals: z.union([z.number(), z.null()]).nullish(),
			cancel_discount_percentage: z.union([z.number(), z.null()]).nullish(),
			checkout_styling: z.union([z.looseObject({}), z.null()]).nullish(),
			collect_tax: z.boolean().nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			custom_fields: z
				.array(
					z.looseObject({
						field_type: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						order: z.number().nullish(),
						placeholder: z.unknown().nullish(),
						required: z.boolean().nullish(),
					}),
				)
				.nullish(),
			deletable: z.union([z.boolean(), z.null()]).nullish(),
			description: z.union([z.string(), z.null()]).nullish(),
			effective_payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			expiration_days: z.union([z.number(), z.null()]).nullish(),
			formatted_price: z.string().nullish(),
			id: z.string().nullish(),
			image: z.union([z.looseObject({}), z.null()]).nullish(),
			initial_price: z.number().nullish(),
			initial_price_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			internal_notes: z.union([z.string(), z.null()]).nullish(),
			invoice: z.union([z.looseObject({}), z.null()]).nullish(),
			member_count: z.union([z.number(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			offer_cancel_discount: z.union([z.boolean(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([z.looseObject({}), z.null()])
				.nullish(),
			product: z.union([z.looseObject({}), z.null()]).nullish(),
			purchase_url: z.string().nullish(),
			redirect_url: z.union([z.string(), z.null()]).nullish(),
			release_method: z.string().nullish(),
			renewal_price: z.number().nullish(),
			sku: z.union([z.string(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			stock: z.union([z.number(), z.null()]).nullish(),
			strike_through_initial_price: z.union([z.number(), z.null()]).nullish(),
			strike_through_renewal_price: z.union([z.number(), z.null()]).nullish(),
			tax_type: z.string().nullish(),
			three_ds_level: z.union([z.string(), z.null()]).nullish(),
			title: z.union([z.string(), z.null()]).nullish(),
			trial_period_days: z.union([z.number(), z.null()]).nullish(),
			unlimited_stock: z.boolean().nullish(),
			unpaid_invoice_count: z.union([z.number(), z.null()]).nullish(),
			updated_at: z.string().nullish(),
			visibility: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'plans.delete': define(
		'DELETE',
		'/api/v1/plans/{id}',
		{ id: z.string().min(1) },
		z.looseObject({ deleted: z.boolean().nullish(), id: z.string().nullish() }),
		{},
	),
	'plans.get': define(
		'GET',
		'/api/v1/plans/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			account: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			adaptive_pricing_enabled: z.boolean().nullish(),
			allow_multiple_quantity: z.boolean().nullish(),
			attributes: z
				.union([z.record(z.string(), z.string()), z.null()])
				.nullish(),
			billing_period: z.union([z.number(), z.null()]).nullish(),
			billing_type: z.string().nullish(),
			cancel_discount_intervals: z.union([z.number(), z.null()]).nullish(),
			cancel_discount_percentage: z.union([z.number(), z.null()]).nullish(),
			checkout_styling: z.union([z.looseObject({}), z.null()]).nullish(),
			collect_tax: z.boolean().nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			custom_fields: z
				.array(
					z.looseObject({
						field_type: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						order: z.number().nullish(),
						placeholder: z.unknown().nullish(),
						required: z.boolean().nullish(),
					}),
				)
				.nullish(),
			deletable: z.union([z.boolean(), z.null()]).nullish(),
			description: z.union([z.string(), z.null()]).nullish(),
			effective_payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			expiration_days: z.union([z.number(), z.null()]).nullish(),
			formatted_price: z.string().nullish(),
			id: z.string().nullish(),
			image: z.union([z.looseObject({}), z.null()]).nullish(),
			initial_price: z.number().nullish(),
			initial_price_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			internal_notes: z.union([z.string(), z.null()]).nullish(),
			invoice: z.union([z.looseObject({}), z.null()]).nullish(),
			member_count: z.union([z.number(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			offer_cancel_discount: z.union([z.boolean(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([z.looseObject({}), z.null()])
				.nullish(),
			product: z.union([z.looseObject({}), z.null()]).nullish(),
			purchase_url: z.string().nullish(),
			redirect_url: z.union([z.string(), z.null()]).nullish(),
			release_method: z.string().nullish(),
			renewal_price: z.number().nullish(),
			sku: z.union([z.string(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			stock: z.union([z.number(), z.null()]).nullish(),
			strike_through_initial_price: z.union([z.number(), z.null()]).nullish(),
			strike_through_renewal_price: z.union([z.number(), z.null()]).nullish(),
			tax_type: z.string().nullish(),
			three_ds_level: z.union([z.string(), z.null()]).nullish(),
			title: z.union([z.string(), z.null()]).nullish(),
			trial_period_days: z.union([z.number(), z.null()]).nullish(),
			unlimited_stock: z.boolean().nullish(),
			unpaid_invoice_count: z.union([z.number(), z.null()]).nullish(),
			updated_at: z.string().nullish(),
			visibility: z.string().nullish(),
		}),
		{},
	),
	'plans.update': define(
		'PATCH',
		'/api/v1/plans/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				adaptive_pricing_enabled: z.union([z.boolean(), z.null()]).optional(),
				allow_multiple_quantity: z.boolean().optional(),
				attributes: z.record(z.string(), z.string()).nullish(),
				billing_period: z.union([z.int(), z.null()]).optional(),
				cancel_discount_intervals: z.union([z.int(), z.null()]).optional(),
				cancel_discount_percentage: z
					.union([z.int().min(1).max(100), z.null()])
					.optional(),
				checkout_styling: z.record(z.string(), z.json()).nullish(),
				currency: z.string().optional(),
				custom_fields: z
					.union([
						z.array(
							z.strictObject({
								field_type: z.enum(['text']).optional(),
								id: z.string().optional(),
								name: z.string().optional(),
								order: z.int().optional(),
								placeholder: z.union([z.string(), z.null()]).optional(),
								required: z.boolean().optional(),
							}),
						),
						z.null(),
					])
					.optional(),
				description: z.union([z.string(), z.null()]).optional(),
				expiration_days: z.union([z.int(), z.null()]).optional(),
				image: z
					.union([
						z.strictObject({
							direct_upload_id: z.string().optional(),
							id: z.string().optional(),
						}),
						z.null(),
					])
					.optional(),
				initial_price: z.union([z.number(), z.null()]).optional(),
				internal_notes: z.union([z.string(), z.null()]).optional(),
				metadata: z.record(z.string(), z.string()).nullish(),
				offer_cancel_discount: z.union([z.boolean(), z.null()]).optional(),
				override_tax_type: z.string().optional(),
				payment_method_configuration: z
					.union([
						z.strictObject({
							disabled: z
								.array(
									z.enum([
										'acss_debit',
										'addi',
										'affirm',
										'afterpay_clearpay',
										'alipay',
										'alipayhk',
										'alma',
										'alma_3x',
										'alma_4x',
										'amazon_pay',
										'apple',
										'apple_pay',
										'au_bank_transfer',
										'au_becs_debit',
										'bacs_debit',
										'bancolombia',
										'bancontact',
										'bank_wire',
										'billie',
										'bizum',
										'blik',
										'boleto',
										'bre_b',
										'ca_bank_transfer',
										'capchase_pay',
										'card',
										'card_present',
										'card_installments_three',
										'card_installments_six',
										'card_installments_twelve',
										'cashapp',
										'claritypay',
										'coinbase',
										'crypto',
										'crypto_subscription',
										'custom',
										'customer_balance',
										'demo_pay',
										'duitnow_qr',
										'efecty',
										'eps',
										'eu_bank_transfer',
										'fpx',
										'flex_pay',
										'gb_bank_transfer',
										'gcash',
										'giropay',
										'google_pay',
										'gopay',
										'grabpay',
										'id_bank_transfer',
										'ideal',
										'interac',
										'international_bank_wire',
										'kakao_pay',
										'klarna',
										'klarna_pay_later',
										'klarna_pay_now',
										'konbini',
										'kr_card',
										'kr_market',
										'kriya',
										'kueski',
										'link',
										'mb_way',
										'm_pesa',
										'mercado_pago',
										'mercado_pago_ar',
										'mercado_pago_mx',
										'mobilepay',
										'modo',
										'mondu',
										'multibanco',
										'naver_pay',
										'nequi',
										'netbanking',
										'ng_bank',
										'ng_bank_transfer',
										'ng_card',
										'ng_market',
										'ng_ussd',
										'ng_wallet',
										'nupay',
										'nz_bank_account',
										'oney',
										'oney_3x',
										'oney_4x',
										'opay',
										'oxxo',
										'p24',
										'pago_efectivo',
										'pse',
										'pay_by_bank',
										'payco',
										'paynow',
										'paypal',
										'paypal_express',
										'paypay',
										'payto',
										'payto_email',
										'payto_phone',
										'payto_bank_account',
										'pix',
										'pix_automatico',
										'platform_balance',
										'promptpay',
										'qris',
										'rapipago',
										'rechnung',
										'revolut_pay',
										'samsung_pay',
										'satispay',
										'scalapay',
										'sencillito',
										'sepa_debit',
										'sequra',
										'servipag',
										'sezzle',
										'shop_pay',
										'shopeepay',
										'sofort',
										'south_korea_market',
										'spei',
										'splitit',
										'sunbit',
										'swish',
										'tabby',
										'tamara',
										'touch_n_go',
										'twint',
										'upi',
										'us_bank_account',
										'us_bank_transfer',
										'venmo',
										'verve',
										'vipps',
										'webpay',
										'wechat_pay',
										'whop_pay',
										'yape',
										'zip',
										'coinflow',
										'unknown',
									]),
								)
								.optional(),
							enabled: z
								.array(
									z.enum([
										'acss_debit',
										'addi',
										'affirm',
										'afterpay_clearpay',
										'alipay',
										'alipayhk',
										'alma',
										'alma_3x',
										'alma_4x',
										'amazon_pay',
										'apple',
										'apple_pay',
										'au_bank_transfer',
										'au_becs_debit',
										'bacs_debit',
										'bancolombia',
										'bancontact',
										'bank_wire',
										'billie',
										'bizum',
										'blik',
										'boleto',
										'bre_b',
										'ca_bank_transfer',
										'capchase_pay',
										'card',
										'card_present',
										'card_installments_three',
										'card_installments_six',
										'card_installments_twelve',
										'cashapp',
										'claritypay',
										'coinbase',
										'crypto',
										'crypto_subscription',
										'custom',
										'customer_balance',
										'demo_pay',
										'duitnow_qr',
										'efecty',
										'eps',
										'eu_bank_transfer',
										'fpx',
										'flex_pay',
										'gb_bank_transfer',
										'gcash',
										'giropay',
										'google_pay',
										'gopay',
										'grabpay',
										'id_bank_transfer',
										'ideal',
										'interac',
										'international_bank_wire',
										'kakao_pay',
										'klarna',
										'klarna_pay_later',
										'klarna_pay_now',
										'konbini',
										'kr_card',
										'kr_market',
										'kriya',
										'kueski',
										'link',
										'mb_way',
										'm_pesa',
										'mercado_pago',
										'mercado_pago_ar',
										'mercado_pago_mx',
										'mobilepay',
										'modo',
										'mondu',
										'multibanco',
										'naver_pay',
										'nequi',
										'netbanking',
										'ng_bank',
										'ng_bank_transfer',
										'ng_card',
										'ng_market',
										'ng_ussd',
										'ng_wallet',
										'nupay',
										'nz_bank_account',
										'oney',
										'oney_3x',
										'oney_4x',
										'opay',
										'oxxo',
										'p24',
										'pago_efectivo',
										'pse',
										'pay_by_bank',
										'payco',
										'paynow',
										'paypal',
										'paypal_express',
										'paypay',
										'payto',
										'payto_email',
										'payto_phone',
										'payto_bank_account',
										'pix',
										'pix_automatico',
										'platform_balance',
										'promptpay',
										'qris',
										'rapipago',
										'rechnung',
										'revolut_pay',
										'samsung_pay',
										'satispay',
										'scalapay',
										'sencillito',
										'sepa_debit',
										'sequra',
										'servipag',
										'sezzle',
										'shop_pay',
										'shopeepay',
										'sofort',
										'south_korea_market',
										'spei',
										'splitit',
										'sunbit',
										'swish',
										'tabby',
										'tamara',
										'touch_n_go',
										'twint',
										'upi',
										'us_bank_account',
										'us_bank_transfer',
										'venmo',
										'verve',
										'vipps',
										'webpay',
										'wechat_pay',
										'whop_pay',
										'yape',
										'zip',
										'coinflow',
										'unknown',
									]),
								)
								.optional(),
							include_platform_defaults: z.boolean().optional(),
						}),
						z.null(),
					])
					.optional(),
				release_method: z.string().optional(),
				renewal_price: z.union([z.number(), z.null()]).optional(),
				sku: z.union([z.string(), z.null()]).optional(),
				split_pay_required_payments: z
					.union([z.int().min(2).max(115), z.null()])
					.optional(),
				stock: z.union([z.int(), z.null()]).optional(),
				strike_through_initial_price: z
					.union([z.number(), z.null()])
					.optional(),
				strike_through_renewal_price: z
					.union([z.number(), z.null()])
					.optional(),
				three_ds_level: z
					.union([
						z.union([
							z.literal('mandate_challenge'),
							z.literal('mandate_if_required'),
							z.literal('frictionless_if_required'),
							z.literal(null),
						]),
						z.null(),
					])
					.optional(),
				title: z.union([z.string().max(30), z.null()]).optional(),
				trial_period_days: z.union([z.int(), z.null()]).optional(),
				unlimited_stock: z.union([z.boolean(), z.null()]).optional(),
				visibility: z.string().optional(),
			}),
		},
		z.looseObject({
			account: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			adaptive_pricing_enabled: z.boolean().nullish(),
			allow_multiple_quantity: z.boolean().nullish(),
			attributes: z
				.union([z.record(z.string(), z.string()), z.null()])
				.nullish(),
			billing_period: z.union([z.number(), z.null()]).nullish(),
			billing_type: z.string().nullish(),
			cancel_discount_intervals: z.union([z.number(), z.null()]).nullish(),
			cancel_discount_percentage: z.union([z.number(), z.null()]).nullish(),
			checkout_styling: z.union([z.looseObject({}), z.null()]).nullish(),
			collect_tax: z.boolean().nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			custom_fields: z
				.array(
					z.looseObject({
						field_type: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						order: z.number().nullish(),
						placeholder: z.unknown().nullish(),
						required: z.boolean().nullish(),
					}),
				)
				.nullish(),
			deletable: z.union([z.boolean(), z.null()]).nullish(),
			description: z.union([z.string(), z.null()]).nullish(),
			effective_payment_method_configuration: z
				.union([
					z.looseObject({
						disabled: z.array(z.string()).nullish(),
						enabled: z.array(z.string()).nullish(),
						include_platform_defaults: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			expiration_days: z.union([z.number(), z.null()]).nullish(),
			formatted_price: z.string().nullish(),
			id: z.string().nullish(),
			image: z.union([z.looseObject({}), z.null()]).nullish(),
			initial_price: z.number().nullish(),
			initial_price_due: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			internal_notes: z.union([z.string(), z.null()]).nullish(),
			invoice: z.union([z.looseObject({}), z.null()]).nullish(),
			member_count: z.union([z.number(), z.null()]).nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			offer_cancel_discount: z.union([z.boolean(), z.null()]).nullish(),
			payment_method_configuration: z
				.union([z.looseObject({}), z.null()])
				.nullish(),
			product: z.union([z.looseObject({}), z.null()]).nullish(),
			purchase_url: z.string().nullish(),
			redirect_url: z.union([z.string(), z.null()]).nullish(),
			release_method: z.string().nullish(),
			renewal_price: z.number().nullish(),
			sku: z.union([z.string(), z.null()]).nullish(),
			split_pay_required_payments: z.union([z.number(), z.null()]).nullish(),
			stock: z.union([z.number(), z.null()]).nullish(),
			strike_through_initial_price: z.union([z.number(), z.null()]).nullish(),
			strike_through_renewal_price: z.union([z.number(), z.null()]).nullish(),
			tax_type: z.string().nullish(),
			three_ds_level: z.union([z.string(), z.null()]).nullish(),
			title: z.union([z.string(), z.null()]).nullish(),
			trial_period_days: z.union([z.number(), z.null()]).nullish(),
			unlimited_stock: z.boolean().nullish(),
			unpaid_invoice_count: z.union([z.number(), z.null()]).nullish(),
			updated_at: z.string().nullish(),
			visibility: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'plans.calculatePlanTax': define(
		'POST',
		'/api/v1/plans/{id}/calculate_tax',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				address: z
					.union([
						z.strictObject({
							city: z.union([z.string(), z.null()]).optional(),
							country: z.string(),
							line1: z.union([z.string(), z.null()]).optional(),
							line2: z.union([z.string(), z.null()]).optional(),
							postal_code: z.union([z.string(), z.null()]).optional(),
							state: z.union([z.string(), z.null()]).optional(),
						}),
						z.null(),
					])
					.optional(),
				ip_address: z.string().optional(),
				tax_ids: z
					.union([
						z
							.array(
								z.strictObject({
									type: z
										.enum([
											'ad_nrt',
											'ao_tin',
											'ar_cuit',
											'al_tin',
											'am_tin',
											'aw_tin',
											'au_abn',
											'au_arn',
											'eu_vat',
											'az_tin',
											'bs_tin',
											'bh_vat',
											'bd_bin',
											'bb_tin',
											'by_tin',
											'bj_ifu',
											'bo_tin',
											'ba_tin',
											'br_cnpj',
											'br_cpf',
											'bg_uic',
											'bf_ifu',
											'kh_tin',
											'cm_niu',
											'ca_bn',
											'ca_gst_hst',
											'ca_pst_bc',
											'ca_pst_mb',
											'ca_pst_sk',
											'ca_qst',
											'cv_nif',
											'cl_tin',
											'cn_tin',
											'co_nit',
											'cd_nif',
											'cr_tin',
											'hr_oib',
											'do_rcn',
											'ec_ruc',
											'eg_tin',
											'sv_nit',
											'et_tin',
											'eu_oss_vat',
											'ge_vat',
											'gh_tin',
											'de_stn',
											'gb_vat',
											'gn_nif',
											'hk_br',
											'hu_tin',
											'is_vat',
											'in_gst',
											'id_npwp',
											'il_vat',
											'jp_cn',
											'jp_rn',
											'jp_trn',
											'kz_bin',
											'ke_pin',
											'kg_tin',
											'la_tin',
											'li_uid',
											'li_vat',
											'my_frp',
											'my_itn',
											'my_sst',
											'mr_nif',
											'mx_rfc',
											'md_vat',
											'me_pib',
											'ma_vat',
											'np_pan',
											'nz_gst',
											'ng_tin',
											'mk_vat',
											'no_vat',
											'no_voec',
											'om_vat',
											'pe_ruc',
											'ph_tin',
											'ro_tin',
											'ru_inn',
											'ru_kpp',
											'sa_vat',
											'sn_ninea',
											'rs_pib',
											'sg_gst',
											'sg_uen',
											'si_tin',
											'za_vat',
											'kr_brn',
											'es_cif',
											'ch_uid',
											'ch_vat',
											'tw_vat',
											'tj_tin',
											'tz_vat',
											'th_vat',
											'tr_tin',
											'ug_tin',
											'ua_vat',
											'ae_trn',
											'us_ein',
											'uy_ruc',
											'uz_tin',
											'uz_vat',
											've_rif',
											'vn_tin',
											'zm_tin',
											'zw_tin',
											'sr_fin',
										])
										.optional(),
									value: z.string().optional(),
								}),
							)
							.max(1),
						z.null(),
					])
					.optional(),
			}),
		},
		z.looseObject({
			currency: z.string().nullish(),
			status: z.string().nullish(),
			subtotal: z.number().nullish(),
			tax_amount: z.number().nullish(),
			tax_behavior: z.string().nullish(),
			total: z.number().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'products.list': define(
		'GET',
		'/api/v1/products',
		{
			account_id: z.string().optional(),
			query: z.string().optional(),
			marketplace_category_route: z.string().optional(),
			billing_types: z.array(z.enum(['renewal', 'one_time'])).optional(),
			price_minimum: z.number().optional(),
			price_maximum: z.number().optional(),
			visibilities: z.array(z.string()).optional(),
			access_pass_types: z.array(z.string()).optional(),
			labels: z.array(z.string()).optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			order: z
				.enum([
					'created_at',
					'active_memberships_count',
					'usd_gmv',
					'usd_gmv_30_days',
					'position',
					'discoverable_at',
				])
				.optional(),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
			include_total_count: z.boolean().optional(),
			created_after: z.string().optional(),
			created_before: z.string().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						account: z.unknown().nullish(),
						average_review_rating: z.number().nullish(),
						collect_shipping_address: z.boolean().nullish(),
						created_at: z.string().nullish(),
						default_variant: z
							.union([
								z.looseObject({
									billing_period: z.unknown().nullish(),
									billing_type: z.unknown().nullish(),
									expiration_days: z.unknown().nullish(),
									id: z.unknown().nullish(),
									initial_price: z.unknown().nullish(),
									renewal_price: z.unknown().nullish(),
									title: z.unknown().nullish(),
									trial_period_days: z.unknown().nullish(),
									unlimited_stock: z.unknown().nullish(),
									visibility: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						description: z.unknown().nullish(),
						dimensions: z
							.union([
								z.looseObject({
									height: z.unknown().nullish(),
									length: z.unknown().nullish(),
									unit: z.unknown().nullish(),
									width: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						experiences: z
							.array(
								z.looseObject({
									app: z.unknown().nullish(),
									id: z.unknown().nullish(),
									logo_url: z.unknown().nullish(),
									name: z.unknown().nullish(),
								}),
							)
							.nullish(),
						external_identifier: z.unknown().nullish(),
						gallery_images: z
							.array(
								z.looseObject({
									content_type: z.unknown().nullish(),
									id: z.unknown().nullish(),
									url: z.unknown().nullish(),
								}),
							)
							.nullish(),
						headline: z.unknown().nullish(),
						id: z.string().nullish(),
						labels: z.array(z.string()).nullish(),
						logo_url: z.unknown().nullish(),
						member_count: z.number().nullish(),
						metadata: z.unknown().nullish(),
						published_reviews_count: z.number().nullish(),
						route: z.string().nullish(),
						title: z.string().nullish(),
						updated_at: z.string().nullish(),
						variant_attributes: z.unknown().nullish(),
						verified: z.boolean().nullish(),
						visibility: z.unknown().nullish(),
						weight: z
							.union([
								z.looseObject({
									unit: z.unknown().nullish(),
									value: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
					total_count: z.union([z.number(), z.null()]).nullish(),
					total_count_capped: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'account_id',
				'query',
				'marketplace_category_route',
				'billing_types',
				'price_minimum',
				'price_maximum',
				'visibilities',
				'access_pass_types',
				'labels',
				'direction',
				'order',
				'first',
				'after',
				'last',
				'before',
				'include_total_count',
				'created_after',
				'created_before',
			],
		},
	),
	'products.create': define(
		'POST',
		'/api/v1/products',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				account_id: z.string().optional(),
				collect_shipping_address: z.union([z.boolean(), z.null()]).optional(),
				custom_cta: z
					.union([
						z.union([
							z.literal('get_access'),
							z.literal('join'),
							z.literal('order_now'),
							z.literal('shop_now'),
							z.literal('call_now'),
							z.literal('donate_now'),
							z.literal('contact_us'),
							z.literal('sign_up'),
							z.literal('subscribe'),
							z.literal('purchase'),
							z.literal('get_offer'),
							z.literal('apply_now'),
							z.literal('complete_order'),
							z.literal(null),
						]),
						z.null(),
					])
					.optional(),
				custom_cta_url: z.union([z.string(), z.null()]).optional(),
				custom_statement_descriptor: z.union([z.string(), z.null()]).optional(),
				description: z.union([z.string().max(1500), z.null()]).optional(),
				dimensions: z
					.union([
						z.strictObject({
							height: z.number().min(1e-6).max(999999999.999999),
							length: z.number().min(1e-6).max(999999999.999999),
							unit: z.enum(['mm', 'cm', 'm', 'in', 'ft']),
							width: z.number().min(1e-6).max(999999999.999999),
						}),
						z.null(),
					])
					.optional(),
				gallery_images: z
					.union([
						z
							.array(
								z.strictObject({
									direct_upload_id: z.string().optional(),
									id: z.string().optional(),
								}),
							)
							.max(8),
						z.null(),
					])
					.optional(),
				global_affiliate_percentage: z.union([z.number(), z.null()]).optional(),
				global_affiliate_status: z.enum(['enabled', 'disabled']).optional(),
				headline: z.union([z.string().max(80), z.null()]).optional(),
				labels: z.union([z.array(z.string()), z.null()]).optional(),
				member_affiliate_percentage: z.union([z.number(), z.null()]).optional(),
				member_affiliate_status: z.enum(['enabled', 'disabled']).optional(),
				metadata: z.record(z.string(), z.string()).nullish(),
				product_tax_code_id: z.union([z.string(), z.null()]).optional(),
				redirect_purchase_url: z.union([z.string(), z.null()]).optional(),
				route: z.union([z.string(), z.null()]).optional(),
				send_welcome_message: z.union([z.boolean(), z.null()]).optional(),
				tax_category: z
					.enum([
						'community',
						'prerecorded',
						'downloads',
						'newsletter',
						'bundle',
						'livestream_business',
						'livestream_personal',
						'learning_membership_with_library',
						'learning_membership_live_only',
						'coaching_business',
						'coaching_personal',
						'software_business',
						'software_personal',
						'done_for_you',
						'in_person_business',
						'in_person_social',
						'physical',
						'physical_bundle',
					])
					.optional(),
				title: z.string().max(80),
				visibility: z.string().optional(),
				weight: z
					.union([
						z.strictObject({
							unit: z.enum(['g', 'kg', 'oz', 'lb']),
							value: z.number().min(1e-6).max(999999999.999999),
						}),
						z.null(),
					])
					.optional(),
			}),
		},
		z.looseObject({
			account: z.union([z.looseObject({}), z.null()]).nullish(),
			average_review_rating: z.number().nullish(),
			collect_shipping_address: z.boolean().nullish(),
			created_at: z.string().nullish(),
			custom_cta: z.union([z.string(), z.null()]).nullish(),
			custom_cta_url: z.union([z.string(), z.null()]).nullish(),
			custom_statement_descriptor: z.union([z.string(), z.null()]).nullish(),
			default_variant: z
				.union([
					z.looseObject({
						billing_period: z.unknown().nullish(),
						billing_type: z.string().nullish(),
						expiration_days: z.unknown().nullish(),
						id: z.string().nullish(),
						initial_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						title: z.unknown().nullish(),
						trial_period_days: z.unknown().nullish(),
						unlimited_stock: z.boolean().nullish(),
						visibility: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			description: z.union([z.string(), z.null()]).nullish(),
			dimensions: z
				.union([
					z.looseObject({
						height: z.number().nullish(),
						length: z.number().nullish(),
						unit: z.string().nullish(),
						width: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			experiences: z
				.array(
					z.looseObject({
						app: z
							.looseObject({
								icon: z.looseObject({ url: z.unknown().nullish() }).nullish(),
								id: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						id: z.string().nullish(),
						logo_url: z.unknown().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			external_identifier: z.union([z.string(), z.null()]).nullish(),
			gallery_images: z
				.array(
					z.looseObject({
						content_type: z.unknown().nullish(),
						id: z.string().nullish(),
						url: z.unknown().nullish(),
					}),
				)
				.nullish(),
			global_affiliate_percentage: z.union([z.number(), z.null()]).nullish(),
			global_affiliate_status: z.union([z.string(), z.null()]).nullish(),
			headline: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			labels: z.array(z.string()).nullish(),
			logo_url: z.union([z.string(), z.null()]).nullish(),
			marketplace_status: z.string().nullish(),
			member_affiliate_percentage: z.union([z.number(), z.null()]).nullish(),
			member_affiliate_status: z.union([z.string(), z.null()]).nullish(),
			member_count: z.number().nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			owner_user: z.union([z.looseObject({}), z.null()]).nullish(),
			product_tax_code: z.union([z.looseObject({}), z.null()]).nullish(),
			published_reviews_count: z.number().nullish(),
			route: z.string().nullish(),
			tax_category: z.union([z.string(), z.null()]).nullish(),
			tax_category_set_by: z.union([z.string(), z.null()]).nullish(),
			title: z.string().nullish(),
			updated_at: z.string().nullish(),
			variant_attributes: z.union([z.looseObject({}), z.null()]).nullish(),
			variants: z
				.union([
					z.array(
						z.looseObject({
							account: z.unknown().nullish(),
							adaptive_pricing_enabled: z.unknown().nullish(),
							allow_multiple_quantity: z.unknown().nullish(),
							attributes: z.unknown().nullish(),
							billing_period: z.unknown().nullish(),
							billing_type: z.unknown().nullish(),
							cancel_discount_intervals: z.unknown().nullish(),
							cancel_discount_percentage: z.unknown().nullish(),
							checkout_styling: z.unknown().nullish(),
							created_at: z.unknown().nullish(),
							currency: z.unknown().nullish(),
							custom_fields: z.unknown().nullish(),
							description: z.unknown().nullish(),
							expiration_days: z.unknown().nullish(),
							formatted_price: z.unknown().nullish(),
							id: z.unknown().nullish(),
							image: z.unknown().nullish(),
							initial_price: z.unknown().nullish(),
							initial_price_due: z.unknown().nullish(),
							internal_notes: z.unknown().nullish(),
							invoice: z.unknown().nullish(),
							member_count: z.unknown().nullish(),
							metadata: z.unknown().nullish(),
							offer_cancel_discount: z.unknown().nullish(),
							payment_method_configuration: z.unknown().nullish(),
							product: z.unknown().nullish(),
							purchase_url: z.unknown().nullish(),
							redirect_url: z.unknown().nullish(),
							release_method: z.unknown().nullish(),
							renewal_price: z.unknown().nullish(),
							sku: z.unknown().nullish(),
							split_pay_required_payments: z.unknown().nullish(),
							stock: z.unknown().nullish(),
							strike_through_initial_price: z.unknown().nullish(),
							strike_through_renewal_price: z.unknown().nullish(),
							three_ds_level: z.unknown().nullish(),
							title: z.unknown().nullish(),
							trial_period_days: z.unknown().nullish(),
							unlimited_stock: z.unknown().nullish(),
							updated_at: z.unknown().nullish(),
							visibility: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			verified: z.boolean().nullish(),
			visibility: z.union([z.string(), z.null()]).nullish(),
			weight: z
				.union([
					z.looseObject({
						unit: z.string().nullish(),
						value: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'products.delete': define(
		'DELETE',
		'/api/v1/products/{id}',
		{ id: z.string().min(1) },
		z.looseObject({ deleted: z.boolean().nullish(), id: z.string().nullish() }),
		{},
	),
	'products.get': define(
		'GET',
		'/api/v1/products/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			account: z.union([z.looseObject({}), z.null()]).nullish(),
			average_review_rating: z.number().nullish(),
			collect_shipping_address: z.boolean().nullish(),
			created_at: z.string().nullish(),
			custom_cta: z.union([z.string(), z.null()]).nullish(),
			custom_cta_url: z.union([z.string(), z.null()]).nullish(),
			custom_statement_descriptor: z.union([z.string(), z.null()]).nullish(),
			default_variant: z
				.union([
					z.looseObject({
						billing_period: z.unknown().nullish(),
						billing_type: z.string().nullish(),
						expiration_days: z.unknown().nullish(),
						id: z.string().nullish(),
						initial_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						title: z.unknown().nullish(),
						trial_period_days: z.unknown().nullish(),
						unlimited_stock: z.boolean().nullish(),
						visibility: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			description: z.union([z.string(), z.null()]).nullish(),
			dimensions: z
				.union([
					z.looseObject({
						height: z.number().nullish(),
						length: z.number().nullish(),
						unit: z.string().nullish(),
						width: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			experiences: z
				.array(
					z.looseObject({
						app: z
							.looseObject({
								icon: z.looseObject({ url: z.unknown().nullish() }).nullish(),
								id: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						id: z.string().nullish(),
						logo_url: z.unknown().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			external_identifier: z.union([z.string(), z.null()]).nullish(),
			gallery_images: z
				.array(
					z.looseObject({
						content_type: z.unknown().nullish(),
						id: z.string().nullish(),
						url: z.unknown().nullish(),
					}),
				)
				.nullish(),
			global_affiliate_percentage: z.union([z.number(), z.null()]).nullish(),
			global_affiliate_status: z.union([z.string(), z.null()]).nullish(),
			headline: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			labels: z.array(z.string()).nullish(),
			logo_url: z.union([z.string(), z.null()]).nullish(),
			marketplace_status: z.string().nullish(),
			member_affiliate_percentage: z.union([z.number(), z.null()]).nullish(),
			member_affiliate_status: z.union([z.string(), z.null()]).nullish(),
			member_count: z.number().nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			owner_user: z.union([z.looseObject({}), z.null()]).nullish(),
			product_tax_code: z.union([z.looseObject({}), z.null()]).nullish(),
			published_reviews_count: z.number().nullish(),
			route: z.string().nullish(),
			tax_category: z.union([z.string(), z.null()]).nullish(),
			tax_category_set_by: z.union([z.string(), z.null()]).nullish(),
			title: z.string().nullish(),
			updated_at: z.string().nullish(),
			variant_attributes: z.union([z.looseObject({}), z.null()]).nullish(),
			variants: z
				.union([
					z.array(
						z.looseObject({
							account: z.unknown().nullish(),
							adaptive_pricing_enabled: z.unknown().nullish(),
							allow_multiple_quantity: z.unknown().nullish(),
							attributes: z.unknown().nullish(),
							billing_period: z.unknown().nullish(),
							billing_type: z.unknown().nullish(),
							cancel_discount_intervals: z.unknown().nullish(),
							cancel_discount_percentage: z.unknown().nullish(),
							checkout_styling: z.unknown().nullish(),
							created_at: z.unknown().nullish(),
							currency: z.unknown().nullish(),
							custom_fields: z.unknown().nullish(),
							description: z.unknown().nullish(),
							expiration_days: z.unknown().nullish(),
							formatted_price: z.unknown().nullish(),
							id: z.unknown().nullish(),
							image: z.unknown().nullish(),
							initial_price: z.unknown().nullish(),
							initial_price_due: z.unknown().nullish(),
							internal_notes: z.unknown().nullish(),
							invoice: z.unknown().nullish(),
							member_count: z.unknown().nullish(),
							metadata: z.unknown().nullish(),
							offer_cancel_discount: z.unknown().nullish(),
							payment_method_configuration: z.unknown().nullish(),
							product: z.unknown().nullish(),
							purchase_url: z.unknown().nullish(),
							redirect_url: z.unknown().nullish(),
							release_method: z.unknown().nullish(),
							renewal_price: z.unknown().nullish(),
							sku: z.unknown().nullish(),
							split_pay_required_payments: z.unknown().nullish(),
							stock: z.unknown().nullish(),
							strike_through_initial_price: z.unknown().nullish(),
							strike_through_renewal_price: z.unknown().nullish(),
							three_ds_level: z.unknown().nullish(),
							title: z.unknown().nullish(),
							trial_period_days: z.unknown().nullish(),
							unlimited_stock: z.unknown().nullish(),
							updated_at: z.unknown().nullish(),
							visibility: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			verified: z.boolean().nullish(),
			visibility: z.union([z.string(), z.null()]).nullish(),
			weight: z
				.union([
					z.looseObject({
						unit: z.string().nullish(),
						value: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{},
	),
	'products.update': define(
		'PATCH',
		'/api/v1/products/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				banner_image: z
					.union([
						z.strictObject({
							direct_upload_id: z.string().optional(),
							id: z.string().optional(),
						}),
						z.null(),
					])
					.optional(),
				description: z.union([z.string().max(1500), z.null()]).optional(),
				dimensions: z
					.union([
						z.strictObject({
							height: z.number().min(1e-6).max(999999999.999999),
							length: z.number().min(1e-6).max(999999999.999999),
							unit: z.enum(['mm', 'cm', 'm', 'in', 'ft']),
							width: z.number().min(1e-6).max(999999999.999999),
						}),
						z.null(),
					])
					.optional(),
				gallery_images: z
					.union([
						z
							.array(
								z.strictObject({
									direct_upload_id: z.string().optional(),
									id: z.string().optional(),
								}),
							)
							.max(8),
						z.null(),
					])
					.optional(),
				headline: z.union([z.string().max(80), z.null()]).optional(),
				labels: z.union([z.array(z.string()), z.null()]).optional(),
				metadata: z.record(z.string(), z.string()).nullish(),
				product_tax_code_id: z.union([z.string(), z.null()]).optional(),
				send_welcome_message: z.union([z.boolean(), z.null()]).optional(),
				tax_category: z
					.enum([
						'community',
						'prerecorded',
						'downloads',
						'newsletter',
						'bundle',
						'livestream_business',
						'livestream_personal',
						'learning_membership_with_library',
						'learning_membership_live_only',
						'coaching_business',
						'coaching_personal',
						'software_business',
						'software_personal',
						'done_for_you',
						'in_person_business',
						'in_person_social',
						'physical',
						'physical_bundle',
					])
					.optional(),
				title: z.string().max(80).optional(),
				visibility: z.string().optional(),
				weight: z
					.union([
						z.strictObject({
							unit: z.enum(['g', 'kg', 'oz', 'lb']),
							value: z.number().min(1e-6).max(999999999.999999),
						}),
						z.null(),
					])
					.optional(),
			}),
		},
		z.looseObject({
			account: z.union([z.looseObject({}), z.null()]).nullish(),
			average_review_rating: z.number().nullish(),
			collect_shipping_address: z.boolean().nullish(),
			created_at: z.string().nullish(),
			custom_cta: z.union([z.string(), z.null()]).nullish(),
			custom_cta_url: z.union([z.string(), z.null()]).nullish(),
			custom_statement_descriptor: z.union([z.string(), z.null()]).nullish(),
			default_variant: z
				.union([
					z.looseObject({
						billing_period: z.unknown().nullish(),
						billing_type: z.string().nullish(),
						expiration_days: z.unknown().nullish(),
						id: z.string().nullish(),
						initial_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						title: z.unknown().nullish(),
						trial_period_days: z.unknown().nullish(),
						unlimited_stock: z.boolean().nullish(),
						visibility: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			description: z.union([z.string(), z.null()]).nullish(),
			dimensions: z
				.union([
					z.looseObject({
						height: z.number().nullish(),
						length: z.number().nullish(),
						unit: z.string().nullish(),
						width: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			experiences: z
				.array(
					z.looseObject({
						app: z
							.looseObject({
								icon: z.looseObject({ url: z.unknown().nullish() }).nullish(),
								id: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						id: z.string().nullish(),
						logo_url: z.unknown().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			external_identifier: z.union([z.string(), z.null()]).nullish(),
			gallery_images: z
				.array(
					z.looseObject({
						content_type: z.unknown().nullish(),
						id: z.string().nullish(),
						url: z.unknown().nullish(),
					}),
				)
				.nullish(),
			global_affiliate_percentage: z.union([z.number(), z.null()]).nullish(),
			global_affiliate_status: z.union([z.string(), z.null()]).nullish(),
			headline: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			labels: z.array(z.string()).nullish(),
			logo_url: z.union([z.string(), z.null()]).nullish(),
			marketplace_status: z.string().nullish(),
			member_affiliate_percentage: z.union([z.number(), z.null()]).nullish(),
			member_affiliate_status: z.union([z.string(), z.null()]).nullish(),
			member_count: z.number().nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			owner_user: z.union([z.looseObject({}), z.null()]).nullish(),
			product_tax_code: z.union([z.looseObject({}), z.null()]).nullish(),
			published_reviews_count: z.number().nullish(),
			route: z.string().nullish(),
			tax_category: z.union([z.string(), z.null()]).nullish(),
			tax_category_set_by: z.union([z.string(), z.null()]).nullish(),
			title: z.string().nullish(),
			updated_at: z.string().nullish(),
			variant_attributes: z.union([z.looseObject({}), z.null()]).nullish(),
			variants: z
				.union([
					z.array(
						z.looseObject({
							account: z.unknown().nullish(),
							adaptive_pricing_enabled: z.unknown().nullish(),
							allow_multiple_quantity: z.unknown().nullish(),
							attributes: z.unknown().nullish(),
							billing_period: z.unknown().nullish(),
							billing_type: z.unknown().nullish(),
							cancel_discount_intervals: z.unknown().nullish(),
							cancel_discount_percentage: z.unknown().nullish(),
							checkout_styling: z.unknown().nullish(),
							created_at: z.unknown().nullish(),
							currency: z.unknown().nullish(),
							custom_fields: z.unknown().nullish(),
							description: z.unknown().nullish(),
							expiration_days: z.unknown().nullish(),
							formatted_price: z.unknown().nullish(),
							id: z.unknown().nullish(),
							image: z.unknown().nullish(),
							initial_price: z.unknown().nullish(),
							initial_price_due: z.unknown().nullish(),
							internal_notes: z.unknown().nullish(),
							invoice: z.unknown().nullish(),
							member_count: z.unknown().nullish(),
							metadata: z.unknown().nullish(),
							offer_cancel_discount: z.unknown().nullish(),
							payment_method_configuration: z.unknown().nullish(),
							product: z.unknown().nullish(),
							purchase_url: z.unknown().nullish(),
							redirect_url: z.unknown().nullish(),
							release_method: z.unknown().nullish(),
							renewal_price: z.unknown().nullish(),
							sku: z.unknown().nullish(),
							split_pay_required_payments: z.unknown().nullish(),
							stock: z.unknown().nullish(),
							strike_through_initial_price: z.unknown().nullish(),
							strike_through_renewal_price: z.unknown().nullish(),
							three_ds_level: z.unknown().nullish(),
							title: z.unknown().nullish(),
							trial_period_days: z.unknown().nullish(),
							unlimited_stock: z.unknown().nullish(),
							updated_at: z.unknown().nullish(),
							visibility: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			verified: z.boolean().nullish(),
			visibility: z.union([z.string(), z.null()]).nullish(),
			weight: z
				.union([
					z.looseObject({
						unit: z.string().nullish(),
						value: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{ body: 'body' },
	),
	'products.publish': define(
		'POST',
		'/api/v1/products/{id}/publish',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.looseObject({
			account: z.union([z.looseObject({}), z.null()]).nullish(),
			average_review_rating: z.number().nullish(),
			collect_shipping_address: z.boolean().nullish(),
			created_at: z.string().nullish(),
			custom_cta: z.union([z.string(), z.null()]).nullish(),
			custom_cta_url: z.union([z.string(), z.null()]).nullish(),
			custom_statement_descriptor: z.union([z.string(), z.null()]).nullish(),
			default_variant: z
				.union([
					z.looseObject({
						billing_period: z.unknown().nullish(),
						billing_type: z.string().nullish(),
						expiration_days: z.unknown().nullish(),
						id: z.string().nullish(),
						initial_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						title: z.unknown().nullish(),
						trial_period_days: z.unknown().nullish(),
						unlimited_stock: z.boolean().nullish(),
						visibility: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			description: z.union([z.string(), z.null()]).nullish(),
			dimensions: z
				.union([
					z.looseObject({
						height: z.number().nullish(),
						length: z.number().nullish(),
						unit: z.string().nullish(),
						width: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			experiences: z
				.array(
					z.looseObject({
						app: z
							.looseObject({
								icon: z.looseObject({ url: z.unknown().nullish() }).nullish(),
								id: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						id: z.string().nullish(),
						logo_url: z.unknown().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			external_identifier: z.union([z.string(), z.null()]).nullish(),
			gallery_images: z
				.array(
					z.looseObject({
						content_type: z.unknown().nullish(),
						id: z.string().nullish(),
						url: z.unknown().nullish(),
					}),
				)
				.nullish(),
			global_affiliate_percentage: z.union([z.number(), z.null()]).nullish(),
			global_affiliate_status: z.union([z.string(), z.null()]).nullish(),
			headline: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			labels: z.array(z.string()).nullish(),
			logo_url: z.union([z.string(), z.null()]).nullish(),
			marketplace_status: z.string().nullish(),
			member_affiliate_percentage: z.union([z.number(), z.null()]).nullish(),
			member_affiliate_status: z.union([z.string(), z.null()]).nullish(),
			member_count: z.number().nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			owner_user: z.union([z.looseObject({}), z.null()]).nullish(),
			product_tax_code: z.union([z.looseObject({}), z.null()]).nullish(),
			published_reviews_count: z.number().nullish(),
			route: z.string().nullish(),
			tax_category: z.union([z.string(), z.null()]).nullish(),
			tax_category_set_by: z.union([z.string(), z.null()]).nullish(),
			title: z.string().nullish(),
			updated_at: z.string().nullish(),
			variant_attributes: z.union([z.looseObject({}), z.null()]).nullish(),
			variants: z
				.union([
					z.array(
						z.looseObject({
							account: z.unknown().nullish(),
							adaptive_pricing_enabled: z.unknown().nullish(),
							allow_multiple_quantity: z.unknown().nullish(),
							attributes: z.unknown().nullish(),
							billing_period: z.unknown().nullish(),
							billing_type: z.unknown().nullish(),
							cancel_discount_intervals: z.unknown().nullish(),
							cancel_discount_percentage: z.unknown().nullish(),
							checkout_styling: z.unknown().nullish(),
							created_at: z.unknown().nullish(),
							currency: z.unknown().nullish(),
							custom_fields: z.unknown().nullish(),
							description: z.unknown().nullish(),
							expiration_days: z.unknown().nullish(),
							formatted_price: z.unknown().nullish(),
							id: z.unknown().nullish(),
							image: z.unknown().nullish(),
							initial_price: z.unknown().nullish(),
							initial_price_due: z.unknown().nullish(),
							internal_notes: z.unknown().nullish(),
							invoice: z.unknown().nullish(),
							member_count: z.unknown().nullish(),
							metadata: z.unknown().nullish(),
							offer_cancel_discount: z.unknown().nullish(),
							payment_method_configuration: z.unknown().nullish(),
							product: z.unknown().nullish(),
							purchase_url: z.unknown().nullish(),
							redirect_url: z.unknown().nullish(),
							release_method: z.unknown().nullish(),
							renewal_price: z.unknown().nullish(),
							sku: z.unknown().nullish(),
							split_pay_required_payments: z.unknown().nullish(),
							stock: z.unknown().nullish(),
							strike_through_initial_price: z.unknown().nullish(),
							strike_through_renewal_price: z.unknown().nullish(),
							three_ds_level: z.unknown().nullish(),
							title: z.unknown().nullish(),
							trial_period_days: z.unknown().nullish(),
							unlimited_stock: z.unknown().nullish(),
							updated_at: z.unknown().nullish(),
							visibility: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			verified: z.boolean().nullish(),
			visibility: z.union([z.string(), z.null()]).nullish(),
			weight: z
				.union([
					z.looseObject({
						unit: z.string().nullish(),
						value: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{ headers: ['Idempotency-Key'] },
	),
	'products.unpublish': define(
		'POST',
		'/api/v1/products/{id}/unpublish',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.looseObject({
			account: z.union([z.looseObject({}), z.null()]).nullish(),
			average_review_rating: z.number().nullish(),
			collect_shipping_address: z.boolean().nullish(),
			created_at: z.string().nullish(),
			custom_cta: z.union([z.string(), z.null()]).nullish(),
			custom_cta_url: z.union([z.string(), z.null()]).nullish(),
			custom_statement_descriptor: z.union([z.string(), z.null()]).nullish(),
			default_variant: z
				.union([
					z.looseObject({
						billing_period: z.unknown().nullish(),
						billing_type: z.string().nullish(),
						expiration_days: z.unknown().nullish(),
						id: z.string().nullish(),
						initial_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						renewal_price: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						title: z.unknown().nullish(),
						trial_period_days: z.unknown().nullish(),
						unlimited_stock: z.boolean().nullish(),
						visibility: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			description: z.union([z.string(), z.null()]).nullish(),
			dimensions: z
				.union([
					z.looseObject({
						height: z.number().nullish(),
						length: z.number().nullish(),
						unit: z.string().nullish(),
						width: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			experiences: z
				.array(
					z.looseObject({
						app: z
							.looseObject({
								icon: z.looseObject({ url: z.unknown().nullish() }).nullish(),
								id: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						id: z.string().nullish(),
						logo_url: z.unknown().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			external_identifier: z.union([z.string(), z.null()]).nullish(),
			gallery_images: z
				.array(
					z.looseObject({
						content_type: z.unknown().nullish(),
						id: z.string().nullish(),
						url: z.unknown().nullish(),
					}),
				)
				.nullish(),
			global_affiliate_percentage: z.union([z.number(), z.null()]).nullish(),
			global_affiliate_status: z.union([z.string(), z.null()]).nullish(),
			headline: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			labels: z.array(z.string()).nullish(),
			logo_url: z.union([z.string(), z.null()]).nullish(),
			marketplace_status: z.string().nullish(),
			member_affiliate_percentage: z.union([z.number(), z.null()]).nullish(),
			member_affiliate_status: z.union([z.string(), z.null()]).nullish(),
			member_count: z.number().nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			owner_user: z.union([z.looseObject({}), z.null()]).nullish(),
			product_tax_code: z.union([z.looseObject({}), z.null()]).nullish(),
			published_reviews_count: z.number().nullish(),
			route: z.string().nullish(),
			tax_category: z.union([z.string(), z.null()]).nullish(),
			tax_category_set_by: z.union([z.string(), z.null()]).nullish(),
			title: z.string().nullish(),
			updated_at: z.string().nullish(),
			variant_attributes: z.union([z.looseObject({}), z.null()]).nullish(),
			variants: z
				.union([
					z.array(
						z.looseObject({
							account: z.unknown().nullish(),
							adaptive_pricing_enabled: z.unknown().nullish(),
							allow_multiple_quantity: z.unknown().nullish(),
							attributes: z.unknown().nullish(),
							billing_period: z.unknown().nullish(),
							billing_type: z.unknown().nullish(),
							cancel_discount_intervals: z.unknown().nullish(),
							cancel_discount_percentage: z.unknown().nullish(),
							checkout_styling: z.unknown().nullish(),
							created_at: z.unknown().nullish(),
							currency: z.unknown().nullish(),
							custom_fields: z.unknown().nullish(),
							description: z.unknown().nullish(),
							expiration_days: z.unknown().nullish(),
							formatted_price: z.unknown().nullish(),
							id: z.unknown().nullish(),
							image: z.unknown().nullish(),
							initial_price: z.unknown().nullish(),
							initial_price_due: z.unknown().nullish(),
							internal_notes: z.unknown().nullish(),
							invoice: z.unknown().nullish(),
							member_count: z.unknown().nullish(),
							metadata: z.unknown().nullish(),
							offer_cancel_discount: z.unknown().nullish(),
							payment_method_configuration: z.unknown().nullish(),
							product: z.unknown().nullish(),
							purchase_url: z.unknown().nullish(),
							redirect_url: z.unknown().nullish(),
							release_method: z.unknown().nullish(),
							renewal_price: z.unknown().nullish(),
							sku: z.unknown().nullish(),
							split_pay_required_payments: z.unknown().nullish(),
							stock: z.unknown().nullish(),
							strike_through_initial_price: z.unknown().nullish(),
							strike_through_renewal_price: z.unknown().nullish(),
							three_ds_level: z.unknown().nullish(),
							title: z.unknown().nullish(),
							trial_period_days: z.unknown().nullish(),
							unlimited_stock: z.unknown().nullish(),
							updated_at: z.unknown().nullish(),
							visibility: z.unknown().nullish(),
						}),
					),
					z.null(),
				])
				.nullish(),
			verified: z.boolean().nullish(),
			visibility: z.union([z.string(), z.null()]).nullish(),
			weight: z
				.union([
					z.looseObject({
						unit: z.string().nullish(),
						value: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{ headers: ['Idempotency-Key'] },
	),
	'promoCodes.list': define(
		'GET',
		'/api/v1/promo_codes',
		{
			account_id: z.string(),
			status: z.enum(['active', 'inactive', 'archived', 'expired']).optional(),
			product_ids: z.array(z.string()).optional(),
			variant_ids: z.array(z.string()).optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			order: z.enum(['created_at']).optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
			include_total_count: z.boolean().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						affiliate: z
							.union([
								z.looseObject({
									id: z.unknown().nullish(),
									user: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						amount_off: z.number().nullish(),
						churned_users_only: z.boolean().nullish(),
						code: z.unknown().nullish(),
						created_at: z.string().nullish(),
						currency: z.string().nullish(),
						duration: z.string().nullish(),
						existing_memberships_only: z.boolean().nullish(),
						expires_at: z.unknown().nullish(),
						id: z.string().nullish(),
						metadata: z.looseObject({}).nullish(),
						new_users_only: z.boolean().nullish(),
						one_per_customer: z.boolean().nullish(),
						product: z
							.union([
								z.looseObject({
									id: z.unknown().nullish(),
									title: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						promo_duration_months: z.unknown().nullish(),
						promo_type: z.string().nullish(),
						status: z.string().nullish(),
						stock: z.number().nullish(),
						unlimited_stock: z.boolean().nullish(),
						updated_at: z.string().nullish(),
						uses: z.number().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
					total_count: z.union([z.number(), z.null()]).nullish(),
					total_count_capped: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'account_id',
				'status',
				'product_ids',
				'variant_ids',
				'created_before',
				'created_after',
				'order',
				'direction',
				'first',
				'after',
				'last',
				'before',
				'include_total_count',
			],
		},
	),
	'promoCodes.create': define(
		'POST',
		'/api/v1/promo_codes',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z
				.strictObject({
					account_id: z.string(),
					amount_off: z.number(),
					base_currency: z
						.enum([
							'usd',
							'sgd',
							'inr',
							'aud',
							'brl',
							'cad',
							'dkk',
							'eur',
							'nok',
							'gbp',
							'sek',
							'chf',
							'hkd',
							'huf',
							'jpy',
							'mxn',
							'myr',
							'pln',
							'czk',
							'nzd',
							'aed',
							'eth',
							'ape',
							'cop',
							'ron',
							'thb',
							'bgn',
							'idr',
							'dop',
							'php',
							'try',
							'krw',
							'twd',
							'vnd',
							'pkr',
							'clp',
							'uyu',
							'ars',
							'zar',
							'dzd',
							'tnd',
							'mad',
							'kes',
							'kwd',
							'jod',
							'all',
							'xcd',
							'amd',
							'bsd',
							'bhd',
							'bob',
							'bam',
							'khr',
							'crc',
							'xof',
							'egp',
							'etb',
							'gmd',
							'ghs',
							'gtq',
							'gyd',
							'ils',
							'jmd',
							'mop',
							'mga',
							'mur',
							'mdl',
							'mnt',
							'nad',
							'ngn',
							'mkd',
							'omr',
							'pyg',
							'pen',
							'qar',
							'rwf',
							'sar',
							'rsd',
							'lkr',
							'tzs',
							'ttd',
							'uzs',
							'rub',
							'btc',
							'cny',
							'usdt',
							'kzt',
							'awg',
							'whop_usd',
							'xau',
							'hnl',
						])
						.optional(),
					churned_users_only: z.boolean().optional(),
					code: z.string(),
					existing_memberships_only: z.boolean().optional(),
					expires_at: z.union([z.string(), z.null()]).optional(),
					new_users_only: z.boolean().optional(),
					one_per_customer: z.boolean().optional(),
					product_id: z.union([z.string(), z.null()]).optional(),
					promo_duration_months: z.int().optional(),
					promo_type: z.enum(['percentage', 'flat_amount']),
					stock: z.union([z.int(), z.null()]).optional(),
					unlimited_stock: z.boolean().optional(),
					variant_ids: z.array(z.string()).optional(),
				})
				.optional(),
		},
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						user: z
							.looseObject({
								id: z.string().nullish(),
								name: z.unknown().nullish(),
								profile_pic: z.string().nullish(),
								username: z.unknown().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			amount_off: z.number().nullish(),
			churned_users_only: z.boolean().nullish(),
			code: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			duration: z.string().nullish(),
			existing_memberships_only: z.boolean().nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			metadata: z.looseObject({}).nullish(),
			new_users_only: z.boolean().nullish(),
			one_per_customer: z.boolean().nullish(),
			product: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			promo_duration_months: z.union([z.number(), z.null()]).nullish(),
			promo_type: z.string().nullish(),
			status: z.string().nullish(),
			stock: z.number().nullish(),
			unlimited_stock: z.boolean().nullish(),
			updated_at: z.string().nullish(),
			uses: z.number().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'promoCodes.delete': define(
		'DELETE',
		'/api/v1/promo_codes/{id}',
		{ id: z.string().min(1) },
		z.looseObject({ deleted: z.boolean().nullish(), id: z.string().nullish() }),
		{},
	),
	'promoCodes.get': define(
		'GET',
		'/api/v1/promo_codes/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						user: z
							.looseObject({
								id: z.string().nullish(),
								name: z.unknown().nullish(),
								profile_pic: z.string().nullish(),
								username: z.unknown().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			amount_off: z.number().nullish(),
			churned_users_only: z.boolean().nullish(),
			code: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			duration: z.string().nullish(),
			existing_memberships_only: z.boolean().nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			metadata: z.looseObject({}).nullish(),
			new_users_only: z.boolean().nullish(),
			one_per_customer: z.boolean().nullish(),
			product: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			promo_duration_months: z.union([z.number(), z.null()]).nullish(),
			promo_type: z.string().nullish(),
			status: z.string().nullish(),
			stock: z.number().nullish(),
			unlimited_stock: z.boolean().nullish(),
			updated_at: z.string().nullish(),
			uses: z.number().nullish(),
		}),
		{},
	),
	'promoCodes.activate': define(
		'POST',
		'/api/v1/promo_codes/{id}/activate',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						user: z
							.looseObject({
								id: z.string().nullish(),
								name: z.unknown().nullish(),
								profile_pic: z.string().nullish(),
								username: z.unknown().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			amount_off: z.number().nullish(),
			churned_users_only: z.boolean().nullish(),
			code: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			duration: z.string().nullish(),
			existing_memberships_only: z.boolean().nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			metadata: z.looseObject({}).nullish(),
			new_users_only: z.boolean().nullish(),
			one_per_customer: z.boolean().nullish(),
			product: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			promo_duration_months: z.union([z.number(), z.null()]).nullish(),
			promo_type: z.string().nullish(),
			status: z.string().nullish(),
			stock: z.number().nullish(),
			unlimited_stock: z.boolean().nullish(),
			updated_at: z.string().nullish(),
			uses: z.number().nullish(),
		}),
		{ headers: ['Idempotency-Key'] },
	),
	'promoCodes.deactivate': define(
		'POST',
		'/api/v1/promo_codes/{id}/deactivate',
		{
			id: z.string().min(1),
			'Idempotency-Key': z.string().max(255).optional(),
		},
		z.looseObject({
			account: z
				.looseObject({ id: z.string().nullish(), title: z.string().nullish() })
				.nullish(),
			affiliate: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						user: z
							.looseObject({
								id: z.string().nullish(),
								name: z.unknown().nullish(),
								profile_pic: z.string().nullish(),
								username: z.unknown().nullish(),
							})
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
			amount_off: z.number().nullish(),
			churned_users_only: z.boolean().nullish(),
			code: z.union([z.string(), z.null()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			duration: z.string().nullish(),
			existing_memberships_only: z.boolean().nullish(),
			expires_at: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			metadata: z.looseObject({}).nullish(),
			new_users_only: z.boolean().nullish(),
			one_per_customer: z.boolean().nullish(),
			product: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			promo_duration_months: z.union([z.number(), z.null()]).nullish(),
			promo_type: z.string().nullish(),
			status: z.string().nullish(),
			stock: z.number().nullish(),
			unlimited_stock: z.boolean().nullish(),
			updated_at: z.string().nullish(),
			uses: z.number().nullish(),
		}),
		{ headers: ['Idempotency-Key'] },
	),
	'refunds.list': define(
		'GET',
		'/api/v1/refunds',
		{
			account_id: z.string().optional(),
			payment_id: z.string().optional(),
			user_id: z.string().optional(),
			created_before: z.iso.datetime({ offset: true }).optional(),
			created_after: z.iso.datetime({ offset: true }).optional(),
			order: z.enum(['created_at']).optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						account_id: z.unknown().nullish(),
						amount: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									decimals: z.unknown().nullish(),
									display_decimals: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						created_at: z.string().nullish(),
						failure_message: z.unknown().nullish(),
						failure_reason: z.unknown().nullish(),
						id: z.string().nullish(),
						metadata: z.unknown().nullish(),
						original_amount: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z.string().nullish(),
								decimals: z.number().nullish(),
								display_decimals: z.number().nullish(),
							})
							.nullish(),
						payment_id: z.string().nullish(),
						provider: z.string().nullish(),
						provider_created_at: z.unknown().nullish(),
						reason: z.unknown().nullish(),
						reference_status: z.unknown().nullish(),
						reference_type: z.unknown().nullish(),
						reference_value: z.unknown().nullish(),
						status: z.string().nullish(),
						updated_at: z.string().nullish(),
						visa_rdr: z.boolean().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'account_id',
				'payment_id',
				'user_id',
				'created_before',
				'created_after',
				'order',
				'direction',
				'first',
				'after',
				'last',
				'before',
			],
		},
	),
	'refunds.get': define(
		'GET',
		'/api/v1/refunds/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			account_id: z.union([z.string(), z.null()]).nullish(),
			amount: z
				.union([
					z.looseObject({
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						decimals: z.number().nullish(),
						display_decimals: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			created_at: z.string().nullish(),
			failure_message: z.union([z.string(), z.null()]).nullish(),
			failure_reason: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			metadata: z.union([z.looseObject({}), z.null()]).nullish(),
			original_amount: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
					decimals: z.number().nullish(),
					display_decimals: z.number().nullish(),
				})
				.nullish(),
			payment_id: z.string().nullish(),
			provider: z.string().nullish(),
			provider_created_at: z.union([z.string(), z.null()]).nullish(),
			reason: z.union([z.string(), z.null()]).nullish(),
			reference_status: z.union([z.string(), z.null()]).nullish(),
			reference_type: z.union([z.string(), z.null()]).nullish(),
			reference_value: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
			visa_rdr: z.boolean().nullish(),
		}),
		{},
	),
	'shipments.list': define(
		'GET',
		'/api/v1/shipments',
		{
			account_id: z.string().optional(),
			status: z
				.enum([
					'unknown',
					'pre_transit',
					'in_transit',
					'out_for_delivery',
					'delivered',
					'available_for_pickup',
					'return_to_sender',
					'failure',
					'cancelled',
					'error',
				])
				.optional(),
			payment_id: z.array(z.string()).optional(),
			membership_id: z.string().optional(),
			user_id: z.string().optional(),
			created_before: z.string().optional(),
			created_after: z.string().optional(),
			order: z.enum(['created_at']).optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						account_id: z.string().nullish(),
						carrier: z.unknown().nullish(),
						checkpoints: z
							.array(
								z.looseObject({
									location: z.unknown().nullish(),
									message: z.unknown().nullish(),
									status: z.unknown().nullish(),
									timestamp: z.unknown().nullish(),
								}),
							)
							.nullish(),
						created_at: z.string().nullish(),
						id: z.string().nullish(),
						line_items: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									label: z.unknown().nullish(),
									product_id: z.unknown().nullish(),
									product_title: z.unknown().nullish(),
									quantity: z.unknown().nullish(),
									variant_id: z.unknown().nullish(),
									variant_title: z.unknown().nullish(),
								}),
							)
							.nullish(),
						membership_id: z.unknown().nullish(),
						payment_ids: z.array(z.string()).nullish(),
						product: z
							.union([
								z.looseObject({
									id: z.unknown().nullish(),
									image_url: z.unknown().nullish(),
									title: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						status: z.string().nullish(),
						tracking_number: z.string().nullish(),
						tracking_url: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'account_id',
				'status',
				'payment_id',
				'membership_id',
				'user_id',
				'created_before',
				'created_after',
				'order',
				'direction',
				'first',
				'after',
				'last',
				'before',
			],
		},
	),
	'shipments.create': define(
		'POST',
		'/api/v1/shipments',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				account_id: z.string().optional(),
				line_items: z
					.array(
						z.strictObject({
							line_item_id: z.string(),
							quantity: z.union([z.number(), z.null()]).optional(),
						}),
					)
					.min(1)
					.max(100),
				tracking_number: z.string(),
			}),
		},
		z.looseObject({
			account_id: z.string().nullish(),
			carrier: z.union([z.string(), z.null()]).nullish(),
			checkpoints: z
				.array(
					z.looseObject({
						location: z.unknown().nullish(),
						message: z.unknown().nullish(),
						status: z.string().nullish(),
						timestamp: z.unknown().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			id: z.string().nullish(),
			line_items: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						product_title: z.unknown().nullish(),
						quantity: z.number().nullish(),
						variant_id: z.unknown().nullish(),
						variant_title: z.unknown().nullish(),
					}),
				)
				.nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			payment_ids: z.array(z.string()).nullish(),
			product: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						image_url: z.unknown().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			status: z.string().nullish(),
			tracking_number: z.string().nullish(),
			tracking_url: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'shipments.lookup': define(
		'POST',
		'/api/v1/shipments/lookup',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				account_id: z.string().max(255),
				email: z.email().max(254),
				order_number: z.string().max(255).optional(),
				tracking_number: z.string().max(255).optional(),
			}),
		},
		z.looseObject({
			payment_id: z.string().nullish(),
			shipment: z
				.union([
					z.looseObject({
						account_id: z.string().nullish(),
						carrier: z.unknown().nullish(),
						checkpoints: z
							.array(
								z.looseObject({
									location: z.unknown().nullish(),
									message: z.unknown().nullish(),
									status: z.unknown().nullish(),
									timestamp: z.unknown().nullish(),
								}),
							)
							.nullish(),
						created_at: z.string().nullish(),
						id: z.string().nullish(),
						line_items: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									label: z.unknown().nullish(),
									product_id: z.unknown().nullish(),
									product_title: z.unknown().nullish(),
									quantity: z.unknown().nullish(),
									variant_id: z.unknown().nullish(),
									variant_title: z.unknown().nullish(),
								}),
							)
							.nullish(),
						membership_id: z.unknown().nullish(),
						payment_ids: z.array(z.string()).nullish(),
						product: z
							.union([
								z.looseObject({
									id: z.unknown().nullish(),
									image_url: z.unknown().nullish(),
									title: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						status: z.string().nullish(),
						tracking_number: z.string().nullish(),
						tracking_url: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'shipments.get': define(
		'GET',
		'/api/v1/shipments/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			account_id: z.string().nullish(),
			carrier: z.union([z.string(), z.null()]).nullish(),
			checkpoints: z
				.array(
					z.looseObject({
						location: z.unknown().nullish(),
						message: z.unknown().nullish(),
						status: z.string().nullish(),
						timestamp: z.unknown().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			id: z.string().nullish(),
			line_items: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						product_title: z.unknown().nullish(),
						quantity: z.number().nullish(),
						variant_id: z.unknown().nullish(),
						variant_title: z.unknown().nullish(),
					}),
				)
				.nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			payment_ids: z.array(z.string()).nullish(),
			product: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						image_url: z.unknown().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			status: z.string().nullish(),
			tracking_number: z.string().nullish(),
			tracking_url: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{},
	),
	'shipments.update': define(
		'PATCH',
		'/api/v1/shipments/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				line_items: z
					.array(
						z.strictObject({
							line_item_id: z.string(),
							quantity: z.union([z.number(), z.null()]).optional(),
						}),
					)
					.min(1)
					.max(100)
					.optional(),
				tracking_number: z.string().optional(),
			}),
		},
		z.looseObject({
			account_id: z.string().nullish(),
			carrier: z.union([z.string(), z.null()]).nullish(),
			checkpoints: z
				.array(
					z.looseObject({
						location: z.unknown().nullish(),
						message: z.unknown().nullish(),
						status: z.string().nullish(),
						timestamp: z.unknown().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			id: z.string().nullish(),
			line_items: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						label: z.unknown().nullish(),
						product_id: z.unknown().nullish(),
						product_title: z.unknown().nullish(),
						quantity: z.number().nullish(),
						variant_id: z.unknown().nullish(),
						variant_title: z.unknown().nullish(),
					}),
				)
				.nullish(),
			membership_id: z.union([z.string(), z.null()]).nullish(),
			payment_ids: z.array(z.string()).nullish(),
			product: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						image_url: z.unknown().nullish(),
						title: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			status: z.string().nullish(),
			tracking_number: z.string().nullish(),
			tracking_url: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'subscriptions.list': define(
		'GET',
		'/api/v1/webhooks',
		{
			account_id: z.string().optional(),
			app_id: z.string().optional(),
			include_app_webhooks: z.boolean().optional(),
			has_failures: z.boolean().optional(),
			first: z.int().max(100).optional(),
			after: z.string().optional(),
			last: z.int().max(100).optional(),
			before: z.string().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						api_version: z.string().nullish(),
						api_version_date: z.unknown().nullish(),
						child_resource_events: z.boolean().nullish(),
						consecutive_failures: z.number().nullish(),
						created_at: z.string().nullish(),
						disabled_at: z.unknown().nullish(),
						disabled_reason: z.unknown().nullish(),
						enabled: z.boolean().nullish(),
						events: z.array(z.string()).nullish(),
						failing_since: z.unknown().nullish(),
						id: z.string().nullish(),
						last_failure_at: z.unknown().nullish(),
						resource_id: z.string().nullish(),
						title: z.unknown().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					end_cursor: z.union([z.string(), z.null()]).nullish(),
					has_next_page: z.boolean().nullish(),
					has_previous_page: z.boolean().nullish(),
					start_cursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'account_id',
				'app_id',
				'include_app_webhooks',
				'has_failures',
				'first',
				'after',
				'last',
				'before',
			],
		},
	),
	'subscriptions.create': define(
		'POST',
		'/api/v1/webhooks',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				api_version_date: z.union([z.string(), z.null()]).optional(),
				child_resource_events: z.boolean().optional(),
				enabled: z.boolean().optional(),
				events: z
					.array(
						z.enum([
							'account.updated',
							'account.deleted',
							'account.financing_approved',
							'account.financing_denied',
							'account.financing_disabled',
							'invoice.created',
							'invoice.marked_uncollectible',
							'invoice.paid',
							'invoice.past_due',
							'invoice.voided',
							'membership.activated',
							'membership.deactivated',
							'membership.trial_ending_soon',
							'membership.updated',
							'entry.created',
							'entry.approved',
							'entry.denied',
							'entry.deleted',
							'export.completed',
							'export.failed',
							'setup_intent.requires_action',
							'setup_intent.succeeded',
							'setup_intent.canceled',
							'ledger_account.funds_available',
							'swap.completed',
							'deposit.succeeded',
							'financial_activity.funds_available',
							'transfer.created',
							'transfer.completed',
							'transfer.failed',
							'payout.created',
							'payout.updated',
							'payout.reversed',
							'card_transaction.created',
							'card_transaction.updated',
							'card_transaction.completed',
							'card_transaction.declined',
							'card_transaction.reversed',
							'card.created',
							'card.updated',
							'card.frozen',
							'card.canceled',
							'card_application.created',
							'card_application.updated',
							'card_application.approved',
							'card_application.denied',
							'course_lesson_interaction.completed',
							'domain.created',
							'domain.updated',
							'domain.deleted',
							'capital.created',
							'capital.updated',
							'payout_method.created',
							'verification.succeeded',
							'identity_profile.approved',
							'identity_profile.rejected',
							'identity_profile.needs_action',
							'identity_profile.updated',
							'payout_account.status_updated',
							'payment.authorized',
							'payment.canceled',
							'resolution_center_case.created',
							'resolution_center_case.updated',
							'resolution_center_case.decided',
							'product.created',
							'product.updated',
							'product.deleted',
							'product.published',
							'product.unpublished',
							'plan.created',
							'plan.updated',
							'plan.deleted',
							'shipment.created',
							'shipment.updated',
							'member.created',
							'member.updated',
							'ad_campaign.created',
							'ad_campaign.payment_failed',
							'ad_campaign.updated',
							'ad_campaign.events',
							'ad_campaign.deleted',
							'ad_campaign.claim_ended',
							'ad_campaign.claim_ending',
							'ad_campaign.changes_suggested',
							'ad_group.created',
							'ad_group.updated',
							'ad_group.deleted',
							'ad.created',
							'ad.updated',
							'ad.deleted',
							'app_installation.created',
							'app_installation.deleted',
							'events.created',
							'chat.message.created',
							'chat.reaction.created',
							'payment.created',
							'payment.succeeded',
							'payment.failed',
							'payment.pending',
							'payment.requires_action',
							'dispute.created',
							'dispute.updated',
							'refund.created',
							'refund.updated',
							'dispute_alert.created',
							'membership.cancel_at_period_end_changed',
							'shipping_address.changed',
						]),
					)
					.optional(),
				resource_id: z.union([z.string(), z.null()]).optional(),
				title: z.union([z.string().max(255), z.null()]).optional(),
				url: z.string(),
			}),
		},
		z.looseObject({
			api_version: z.string().nullish(),
			api_version_date: z.union([z.string(), z.null()]).nullish(),
			child_resource_events: z.boolean().nullish(),
			consecutive_failures: z.number().nullish(),
			created_at: z.string().nullish(),
			disabled_at: z.union([z.string(), z.null()]).nullish(),
			disabled_reason: z.union([z.string(), z.null()]).nullish(),
			enabled: z.boolean().nullish(),
			events: z.array(z.string()).nullish(),
			failing_since: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			last_failure_at: z.union([z.string(), z.null()]).nullish(),
			resource_id: z.string().nullish(),
			testable_events: z.array(z.string()).nullish(),
			title: z.union([z.string(), z.null()]).nullish(),
			url: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'subscriptions.delete': define(
		'DELETE',
		'/api/v1/webhooks/{id}',
		{ id: z.string().min(1) },
		z.looseObject({ deleted: z.boolean().nullish(), id: z.string().nullish() }),
		{},
	),
	'subscriptions.get': define(
		'GET',
		'/api/v1/webhooks/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			api_version: z.string().nullish(),
			api_version_date: z.union([z.string(), z.null()]).nullish(),
			child_resource_events: z.boolean().nullish(),
			consecutive_failures: z.number().nullish(),
			created_at: z.string().nullish(),
			disabled_at: z.union([z.string(), z.null()]).nullish(),
			disabled_reason: z.union([z.string(), z.null()]).nullish(),
			enabled: z.boolean().nullish(),
			events: z.array(z.string()).nullish(),
			failing_since: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			last_failure_at: z.union([z.string(), z.null()]).nullish(),
			resource_id: z.string().nullish(),
			testable_events: z.array(z.string()).nullish(),
			title: z.union([z.string(), z.null()]).nullish(),
			url: z.string().nullish(),
		}),
		{},
	),
	'subscriptions.update': define(
		'PATCH',
		'/api/v1/webhooks/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				api_version_date: z.union([z.string(), z.null()]).optional(),
				child_resource_events: z.boolean().optional(),
				enabled: z.boolean().optional(),
				events: z
					.array(
						z.enum([
							'account.updated',
							'account.deleted',
							'account.financing_approved',
							'account.financing_denied',
							'account.financing_disabled',
							'invoice.created',
							'invoice.marked_uncollectible',
							'invoice.paid',
							'invoice.past_due',
							'invoice.voided',
							'membership.activated',
							'membership.deactivated',
							'membership.trial_ending_soon',
							'membership.updated',
							'entry.created',
							'entry.approved',
							'entry.denied',
							'entry.deleted',
							'export.completed',
							'export.failed',
							'setup_intent.requires_action',
							'setup_intent.succeeded',
							'setup_intent.canceled',
							'ledger_account.funds_available',
							'swap.completed',
							'deposit.succeeded',
							'financial_activity.funds_available',
							'transfer.created',
							'transfer.completed',
							'transfer.failed',
							'payout.created',
							'payout.updated',
							'payout.reversed',
							'card_transaction.created',
							'card_transaction.updated',
							'card_transaction.completed',
							'card_transaction.declined',
							'card_transaction.reversed',
							'card.created',
							'card.updated',
							'card.frozen',
							'card.canceled',
							'card_application.created',
							'card_application.updated',
							'card_application.approved',
							'card_application.denied',
							'course_lesson_interaction.completed',
							'domain.created',
							'domain.updated',
							'domain.deleted',
							'capital.created',
							'capital.updated',
							'payout_method.created',
							'verification.succeeded',
							'identity_profile.approved',
							'identity_profile.rejected',
							'identity_profile.needs_action',
							'identity_profile.updated',
							'payout_account.status_updated',
							'payment.authorized',
							'payment.canceled',
							'resolution_center_case.created',
							'resolution_center_case.updated',
							'resolution_center_case.decided',
							'product.created',
							'product.updated',
							'product.deleted',
							'product.published',
							'product.unpublished',
							'plan.created',
							'plan.updated',
							'plan.deleted',
							'shipment.created',
							'shipment.updated',
							'member.created',
							'member.updated',
							'ad_campaign.created',
							'ad_campaign.payment_failed',
							'ad_campaign.updated',
							'ad_campaign.events',
							'ad_campaign.deleted',
							'ad_campaign.claim_ended',
							'ad_campaign.claim_ending',
							'ad_campaign.changes_suggested',
							'ad_group.created',
							'ad_group.updated',
							'ad_group.deleted',
							'ad.created',
							'ad.updated',
							'ad.deleted',
							'app_installation.created',
							'app_installation.deleted',
							'events.created',
							'chat.message.created',
							'chat.reaction.created',
							'payment.created',
							'payment.succeeded',
							'payment.failed',
							'payment.pending',
							'payment.requires_action',
							'dispute.created',
							'dispute.updated',
							'refund.created',
							'refund.updated',
							'dispute_alert.created',
							'membership.cancel_at_period_end_changed',
							'shipping_address.changed',
						]),
					)
					.optional(),
				title: z.union([z.string().max(255), z.null()]).optional(),
				url: z.string().optional(),
			}),
		},
		z.looseObject({
			api_version: z.string().nullish(),
			api_version_date: z.union([z.string(), z.null()]).nullish(),
			child_resource_events: z.boolean().nullish(),
			consecutive_failures: z.number().nullish(),
			created_at: z.string().nullish(),
			disabled_at: z.union([z.string(), z.null()]).nullish(),
			disabled_reason: z.union([z.string(), z.null()]).nullish(),
			enabled: z.boolean().nullish(),
			events: z.array(z.string()).nullish(),
			failing_since: z.union([z.string(), z.null()]).nullish(),
			id: z.string().nullish(),
			last_failure_at: z.union([z.string(), z.null()]).nullish(),
			resource_id: z.string().nullish(),
			testable_events: z.array(z.string()).nullish(),
			title: z.union([z.string(), z.null()]).nullish(),
			url: z.string().nullish(),
		}),
		{ body: 'body' },
	),
} as const;
export const endpoints = {
	checkoutConfigurations: {
		list: operations['checkoutConfigurations.list'].endpoint,
		create: operations['checkoutConfigurations.create'].endpoint,
		delete: operations['checkoutConfigurations.delete'].endpoint,
		get: operations['checkoutConfigurations.get'].endpoint,
	},
	invoices: {
		list: operations['invoices.list'].endpoint,
		create: operations['invoices.create'].endpoint,
		delete: operations['invoices.delete'].endpoint,
		get: operations['invoices.get'].endpoint,
		update: operations['invoices.update'].endpoint,
		charge: operations['invoices.charge'].endpoint,
		issue: operations['invoices.issue'].endpoint,
		markInvoiceUncollectible:
			operations['invoices.markInvoiceUncollectible'].endpoint,
		send: operations['invoices.send'].endpoint,
		listInvoiceSends: operations['invoices.listInvoiceSends'].endpoint,
		unschedule: operations['invoices.unschedule'].endpoint,
		void: operations['invoices.void'].endpoint,
	},
	members: {
		list: operations['members.list'].endpoint,
		create: operations['members.create'].endpoint,
		get: operations['members.get'].endpoint,
		update: operations['members.update'].endpoint,
		listMemberLogs: operations['members.listMemberLogs'].endpoint,
		unsubscribe: operations['members.unsubscribe'].endpoint,
		listMemberNotes: operations['members.listMemberNotes'].endpoint,
		createMemberNote: operations['members.createMemberNote'].endpoint,
		deleteMemberNote: operations['members.deleteMemberNote'].endpoint,
	},
	memberships: {
		list: operations['memberships.list'].endpoint,
		invite: operations['memberships.invite'].endpoint,
		get: operations['memberships.get'].endpoint,
		update: operations['memberships.update'].endpoint,
		applyPromoCode: operations['memberships.applyPromoCode'].endpoint,
		assignAffiliate: operations['memberships.assignAffiliate'].endpoint,
		cancel: operations['memberships.cancel'].endpoint,
		changeVariant: operations['memberships.changeVariant'].endpoint,
		extend: operations['memberships.extend'].endpoint,
		pause: operations['memberships.pause'].endpoint,
		reactivate: operations['memberships.reactivate'].endpoint,
		resume: operations['memberships.resume'].endpoint,
		resyncAccess: operations['memberships.resyncAccess'].endpoint,
	},
	payments: {
		list: operations['payments.list'].endpoint,
		create: operations['payments.create'].endpoint,
		retrievePaymentSummary:
			operations['payments.retrievePaymentSummary'].endpoint,
		get: operations['payments.get'].endpoint,
		update: operations['payments.update'].endpoint,
		attachBuyer: operations['payments.attachBuyer'].endpoint,
		capture: operations['payments.capture'].endpoint,
		listPaymentFees: operations['payments.listPaymentFees'].endpoint,
		refund: operations['payments.refund'].endpoint,
		retry: operations['payments.retry'].endpoint,
		void: operations['payments.void'].endpoint,
	},
	plans: {
		list: operations['plans.list'].endpoint,
		create: operations['plans.create'].endpoint,
		delete: operations['plans.delete'].endpoint,
		get: operations['plans.get'].endpoint,
		update: operations['plans.update'].endpoint,
		calculatePlanTax: operations['plans.calculatePlanTax'].endpoint,
	},
	products: {
		list: operations['products.list'].endpoint,
		create: operations['products.create'].endpoint,
		delete: operations['products.delete'].endpoint,
		get: operations['products.get'].endpoint,
		update: operations['products.update'].endpoint,
		publish: operations['products.publish'].endpoint,
		unpublish: operations['products.unpublish'].endpoint,
	},
	promoCodes: {
		list: operations['promoCodes.list'].endpoint,
		create: operations['promoCodes.create'].endpoint,
		delete: operations['promoCodes.delete'].endpoint,
		get: operations['promoCodes.get'].endpoint,
		activate: operations['promoCodes.activate'].endpoint,
		deactivate: operations['promoCodes.deactivate'].endpoint,
	},
	refunds: {
		list: operations['refunds.list'].endpoint,
		get: operations['refunds.get'].endpoint,
	},
	shipments: {
		list: operations['shipments.list'].endpoint,
		create: operations['shipments.create'].endpoint,
		lookup: operations['shipments.lookup'].endpoint,
		get: operations['shipments.get'].endpoint,
		update: operations['shipments.update'].endpoint,
	},
	subscriptions: {
		list: operations['subscriptions.list'].endpoint,
		create: operations['subscriptions.create'].endpoint,
		delete: operations['subscriptions.delete'].endpoint,
		get: operations['subscriptions.get'].endpoint,
		update: operations['subscriptions.update'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'checkoutConfigurations.list': {
		input: operations['checkoutConfigurations.list'].input,
		output: operations['checkoutConfigurations.list'].output,
	},
	'checkoutConfigurations.create': {
		input: operations['checkoutConfigurations.create'].input,
		output: operations['checkoutConfigurations.create'].output,
	},
	'checkoutConfigurations.delete': {
		input: operations['checkoutConfigurations.delete'].input,
		output: operations['checkoutConfigurations.delete'].output,
	},
	'checkoutConfigurations.get': {
		input: operations['checkoutConfigurations.get'].input,
		output: operations['checkoutConfigurations.get'].output,
	},
	'invoices.list': {
		input: operations['invoices.list'].input,
		output: operations['invoices.list'].output,
	},
	'invoices.create': {
		input: operations['invoices.create'].input,
		output: operations['invoices.create'].output,
	},
	'invoices.delete': {
		input: operations['invoices.delete'].input,
		output: operations['invoices.delete'].output,
	},
	'invoices.get': {
		input: operations['invoices.get'].input,
		output: operations['invoices.get'].output,
	},
	'invoices.update': {
		input: operations['invoices.update'].input,
		output: operations['invoices.update'].output,
	},
	'invoices.charge': {
		input: operations['invoices.charge'].input,
		output: operations['invoices.charge'].output,
	},
	'invoices.issue': {
		input: operations['invoices.issue'].input,
		output: operations['invoices.issue'].output,
	},
	'invoices.markInvoiceUncollectible': {
		input: operations['invoices.markInvoiceUncollectible'].input,
		output: operations['invoices.markInvoiceUncollectible'].output,
	},
	'invoices.send': {
		input: operations['invoices.send'].input,
		output: operations['invoices.send'].output,
	},
	'invoices.listInvoiceSends': {
		input: operations['invoices.listInvoiceSends'].input,
		output: operations['invoices.listInvoiceSends'].output,
	},
	'invoices.unschedule': {
		input: operations['invoices.unschedule'].input,
		output: operations['invoices.unschedule'].output,
	},
	'invoices.void': {
		input: operations['invoices.void'].input,
		output: operations['invoices.void'].output,
	},
	'members.list': {
		input: operations['members.list'].input,
		output: operations['members.list'].output,
	},
	'members.create': {
		input: operations['members.create'].input,
		output: operations['members.create'].output,
	},
	'members.get': {
		input: operations['members.get'].input,
		output: operations['members.get'].output,
	},
	'members.update': {
		input: operations['members.update'].input,
		output: operations['members.update'].output,
	},
	'members.listMemberLogs': {
		input: operations['members.listMemberLogs'].input,
		output: operations['members.listMemberLogs'].output,
	},
	'members.unsubscribe': {
		input: operations['members.unsubscribe'].input,
		output: operations['members.unsubscribe'].output,
	},
	'members.listMemberNotes': {
		input: operations['members.listMemberNotes'].input,
		output: operations['members.listMemberNotes'].output,
	},
	'members.createMemberNote': {
		input: operations['members.createMemberNote'].input,
		output: operations['members.createMemberNote'].output,
	},
	'members.deleteMemberNote': {
		input: operations['members.deleteMemberNote'].input,
		output: operations['members.deleteMemberNote'].output,
	},
	'memberships.list': {
		input: operations['memberships.list'].input,
		output: operations['memberships.list'].output,
	},
	'memberships.invite': {
		input: operations['memberships.invite'].input,
		output: operations['memberships.invite'].output,
	},
	'memberships.get': {
		input: operations['memberships.get'].input,
		output: operations['memberships.get'].output,
	},
	'memberships.update': {
		input: operations['memberships.update'].input,
		output: operations['memberships.update'].output,
	},
	'memberships.applyPromoCode': {
		input: operations['memberships.applyPromoCode'].input,
		output: operations['memberships.applyPromoCode'].output,
	},
	'memberships.assignAffiliate': {
		input: operations['memberships.assignAffiliate'].input,
		output: operations['memberships.assignAffiliate'].output,
	},
	'memberships.cancel': {
		input: operations['memberships.cancel'].input,
		output: operations['memberships.cancel'].output,
	},
	'memberships.changeVariant': {
		input: operations['memberships.changeVariant'].input,
		output: operations['memberships.changeVariant'].output,
	},
	'memberships.extend': {
		input: operations['memberships.extend'].input,
		output: operations['memberships.extend'].output,
	},
	'memberships.pause': {
		input: operations['memberships.pause'].input,
		output: operations['memberships.pause'].output,
	},
	'memberships.reactivate': {
		input: operations['memberships.reactivate'].input,
		output: operations['memberships.reactivate'].output,
	},
	'memberships.resume': {
		input: operations['memberships.resume'].input,
		output: operations['memberships.resume'].output,
	},
	'memberships.resyncAccess': {
		input: operations['memberships.resyncAccess'].input,
		output: operations['memberships.resyncAccess'].output,
	},
	'payments.list': {
		input: operations['payments.list'].input,
		output: operations['payments.list'].output,
	},
	'payments.create': {
		input: operations['payments.create'].input,
		output: operations['payments.create'].output,
	},
	'payments.retrievePaymentSummary': {
		input: operations['payments.retrievePaymentSummary'].input,
		output: operations['payments.retrievePaymentSummary'].output,
	},
	'payments.get': {
		input: operations['payments.get'].input,
		output: operations['payments.get'].output,
	},
	'payments.update': {
		input: operations['payments.update'].input,
		output: operations['payments.update'].output,
	},
	'payments.attachBuyer': {
		input: operations['payments.attachBuyer'].input,
		output: operations['payments.attachBuyer'].output,
	},
	'payments.capture': {
		input: operations['payments.capture'].input,
		output: operations['payments.capture'].output,
	},
	'payments.listPaymentFees': {
		input: operations['payments.listPaymentFees'].input,
		output: operations['payments.listPaymentFees'].output,
	},
	'payments.refund': {
		input: operations['payments.refund'].input,
		output: operations['payments.refund'].output,
	},
	'payments.retry': {
		input: operations['payments.retry'].input,
		output: operations['payments.retry'].output,
	},
	'payments.void': {
		input: operations['payments.void'].input,
		output: operations['payments.void'].output,
	},
	'plans.list': {
		input: operations['plans.list'].input,
		output: operations['plans.list'].output,
	},
	'plans.create': {
		input: operations['plans.create'].input,
		output: operations['plans.create'].output,
	},
	'plans.delete': {
		input: operations['plans.delete'].input,
		output: operations['plans.delete'].output,
	},
	'plans.get': {
		input: operations['plans.get'].input,
		output: operations['plans.get'].output,
	},
	'plans.update': {
		input: operations['plans.update'].input,
		output: operations['plans.update'].output,
	},
	'plans.calculatePlanTax': {
		input: operations['plans.calculatePlanTax'].input,
		output: operations['plans.calculatePlanTax'].output,
	},
	'products.list': {
		input: operations['products.list'].input,
		output: operations['products.list'].output,
	},
	'products.create': {
		input: operations['products.create'].input,
		output: operations['products.create'].output,
	},
	'products.delete': {
		input: operations['products.delete'].input,
		output: operations['products.delete'].output,
	},
	'products.get': {
		input: operations['products.get'].input,
		output: operations['products.get'].output,
	},
	'products.update': {
		input: operations['products.update'].input,
		output: operations['products.update'].output,
	},
	'products.publish': {
		input: operations['products.publish'].input,
		output: operations['products.publish'].output,
	},
	'products.unpublish': {
		input: operations['products.unpublish'].input,
		output: operations['products.unpublish'].output,
	},
	'promoCodes.list': {
		input: operations['promoCodes.list'].input,
		output: operations['promoCodes.list'].output,
	},
	'promoCodes.create': {
		input: operations['promoCodes.create'].input,
		output: operations['promoCodes.create'].output,
	},
	'promoCodes.delete': {
		input: operations['promoCodes.delete'].input,
		output: operations['promoCodes.delete'].output,
	},
	'promoCodes.get': {
		input: operations['promoCodes.get'].input,
		output: operations['promoCodes.get'].output,
	},
	'promoCodes.activate': {
		input: operations['promoCodes.activate'].input,
		output: operations['promoCodes.activate'].output,
	},
	'promoCodes.deactivate': {
		input: operations['promoCodes.deactivate'].input,
		output: operations['promoCodes.deactivate'].output,
	},
	'refunds.list': {
		input: operations['refunds.list'].input,
		output: operations['refunds.list'].output,
	},
	'refunds.get': {
		input: operations['refunds.get'].input,
		output: operations['refunds.get'].output,
	},
	'shipments.list': {
		input: operations['shipments.list'].input,
		output: operations['shipments.list'].output,
	},
	'shipments.create': {
		input: operations['shipments.create'].input,
		output: operations['shipments.create'].output,
	},
	'shipments.lookup': {
		input: operations['shipments.lookup'].input,
		output: operations['shipments.lookup'].output,
	},
	'shipments.get': {
		input: operations['shipments.get'].input,
		output: operations['shipments.get'].output,
	},
	'shipments.update': {
		input: operations['shipments.update'].input,
		output: operations['shipments.update'].output,
	},
	'subscriptions.list': {
		input: operations['subscriptions.list'].input,
		output: operations['subscriptions.list'].output,
	},
	'subscriptions.create': {
		input: operations['subscriptions.create'].input,
		output: operations['subscriptions.create'].output,
	},
	'subscriptions.delete': {
		input: operations['subscriptions.delete'].input,
		output: operations['subscriptions.delete'].output,
	},
	'subscriptions.get': {
		input: operations['subscriptions.get'].input,
		output: operations['subscriptions.get'].output,
	},
	'subscriptions.update': {
		input: operations['subscriptions.update'].input,
		output: operations['subscriptions.update'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'checkoutConfigurations.list': {
		riskLevel: 'read',
		description:
			'List checkout configurations. API key scope checkout_configuration:basic:read.',
	},
	'checkoutConfigurations.create': {
		riskLevel: 'destructive',
		description:
			'Create a checkout configuration. API key scope checkout_configuration:create.',
	},
	'checkoutConfigurations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a checkout configuration. API key scope checkout_configuration:delete.',
	},
	'checkoutConfigurations.get': {
		riskLevel: 'read',
		description: 'Retrieve a checkout configuration.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description: 'List Invoices. API key scope payment:basic:read.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description:
			'Create Invoice. API key scope invoice:create or payment:charge.',
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Invoice. API key scope invoice:update or payment:charge or invoice:create.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description: 'Retrieve Invoice. API key scope payment:basic:read.',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description:
			'Update Invoice. API key scope invoice:update or invoice:create or payment:charge.',
	},
	'invoices.charge': {
		riskLevel: 'destructive',
		description: 'Charge Invoice. API key scope payment:charge.',
	},
	'invoices.issue': {
		riskLevel: 'destructive',
		description: 'Issue Invoice. API key scope payment:charge.',
	},
	'invoices.markInvoiceUncollectible': {
		riskLevel: 'destructive',
		description: 'Mark Invoice Uncollectible. API key scope payment:charge.',
	},
	'invoices.send': {
		riskLevel: 'destructive',
		description:
			'Send Invoice. API key scope invoice:update or invoice:create or payment:charge.',
	},
	'invoices.listInvoiceSends': {
		riskLevel: 'read',
		description: 'List Invoice Sends. API key scope payment:basic:read.',
	},
	'invoices.unschedule': {
		riskLevel: 'destructive',
		description:
			'Cancel Scheduled Send. API key scope invoice:update or invoice:create or payment:charge.',
	},
	'invoices.void': {
		riskLevel: 'destructive',
		description: 'Void Invoice. API key scope payment:charge.',
	},
	'members.list': {
		riskLevel: 'read',
		description: 'List Members. API key scope member:basic:read.',
	},
	'members.create': {
		riskLevel: 'write',
		description: 'Create Member. API key scope member:manage.',
	},
	'members.get': {
		riskLevel: 'read',
		description: 'Retrieve Member. API key scope member:basic:read.',
	},
	'members.update': {
		riskLevel: 'write',
		description:
			'Update Member. API key scope member:manage or user:notifications:update.',
	},
	'members.listMemberLogs': {
		riskLevel: 'read',
		description: 'List Member Logs. API key scope member:basic:read.',
	},
	'members.unsubscribe': {
		riskLevel: 'destructive',
		description: 'Unsubscribe Member.',
	},
	'members.listMemberNotes': {
		riskLevel: 'read',
		description: 'List Member Notes. API key scope member:basic:read.',
	},
	'members.createMemberNote': {
		riskLevel: 'write',
		description: 'Create Member Note. API key scope member:manage.',
	},
	'members.deleteMemberNote': {
		riskLevel: 'destructive',
		description: 'Delete Member Note. API key scope member:manage.',
	},
	'memberships.list': {
		riskLevel: 'read',
		description: 'List Memberships. API key scope member:basic:read.',
	},
	'memberships.invite': {
		riskLevel: 'destructive',
		description: 'Invite to a Membership. API key scope membership:create.',
	},
	'memberships.get': {
		riskLevel: 'read',
		description: 'Retrieve Membership. API key scope member:basic:read.',
	},
	'memberships.update': {
		riskLevel: 'destructive',
		description:
			'Update Membership. API key scope member:manage or membership:cancel or member:payment_methods:manage.',
	},
	'memberships.applyPromoCode': {
		riskLevel: 'destructive',
		description:
			'Apply Promo Code to Membership. API key scope member:manage or membership:cancel.',
	},
	'memberships.assignAffiliate': {
		riskLevel: 'destructive',
		description:
			'Assign Affiliate to Membership. API key scope member:manage + affiliate:update.',
	},
	'memberships.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel Membership. API key scope membership:cancel or member:manage.',
	},
	'memberships.changeVariant': {
		riskLevel: 'destructive',
		description: 'Change Membership Variant. API key scope member:manage.',
	},
	'memberships.extend': {
		riskLevel: 'destructive',
		description: 'Extend Membership. API key scope member:manage.',
	},
	'memberships.pause': {
		riskLevel: 'destructive',
		description: 'Pause Membership. API key scope member:manage.',
	},
	'memberships.reactivate': {
		riskLevel: 'destructive',
		description: 'Reactivate Membership. API key scope member:manage.',
	},
	'memberships.resume': {
		riskLevel: 'destructive',
		description: 'Resume Membership. API key scope member:manage.',
	},
	'memberships.resyncAccess': {
		riskLevel: 'destructive',
		description:
			'Resync Membership Access. API key scope membership:resync_access.',
	},
	'payments.list': {
		riskLevel: 'read',
		description: 'List Payments. API key scope payment:basic:read.',
	},
	'payments.create': {
		riskLevel: 'destructive',
		description: 'Create Payment. API key scope payment:charge.',
	},
	'payments.retrievePaymentSummary': {
		riskLevel: 'read',
		description: 'Retrieve Payment Summary. API key scope payment:basic:read.',
	},
	'payments.get': {
		riskLevel: 'read',
		description: 'Retrieve Payment. API key scope payment:basic:read.',
	},
	'payments.update': {
		riskLevel: 'destructive',
		description: 'Update Payment. API key scope payment:manage.',
	},
	'payments.attachBuyer': {
		riskLevel: 'destructive',
		description: 'Attach a buyer to an in-person payment.',
	},
	'payments.capture': {
		riskLevel: 'destructive',
		description: 'Capture payment.',
	},
	'payments.listPaymentFees': {
		riskLevel: 'read',
		description: 'List Payment Fees. API key scope payment:basic:read.',
	},
	'payments.refund': {
		riskLevel: 'destructive',
		description: 'Refund Payment. API key scope payment:manage.',
	},
	'payments.retry': {
		riskLevel: 'destructive',
		description: 'Retry Payment. API key scope payment:manage.',
	},
	'payments.void': {
		riskLevel: 'destructive',
		description: 'Void Payment. API key scope payment:manage.',
	},
	'plans.list': { riskLevel: 'read', description: 'List Plans.' },
	'plans.create': {
		riskLevel: 'destructive',
		description: 'Create Plan. API key scope plan:create.',
	},
	'plans.delete': {
		riskLevel: 'destructive',
		description: 'Delete Plan. API key scope plan:delete.',
	},
	'plans.get': { riskLevel: 'read', description: 'Retrieve Plan.' },
	'plans.update': {
		riskLevel: 'destructive',
		description: 'Update Plan. API key scope plan:update.',
	},
	'plans.calculatePlanTax': {
		riskLevel: 'read',
		description: 'Calculate Tax. API key scope plan:basic:read.',
	},
	'products.list': { riskLevel: 'read', description: 'List Products.' },
	'products.create': {
		riskLevel: 'write',
		description: 'Create Product. API key scope access_pass:create.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		description: 'Delete Product. API key scope access_pass:delete.',
	},
	'products.get': { riskLevel: 'read', description: 'Retrieve Product.' },
	'products.update': {
		riskLevel: 'write',
		description: 'Update Product. API key scope access_pass:update.',
	},
	'products.publish': {
		riskLevel: 'write',
		description: 'Publish Product. API key scope access_pass:update.',
	},
	'products.unpublish': {
		riskLevel: 'destructive',
		description: 'Unpublish Product. API key scope access_pass:update.',
	},
	'promoCodes.list': {
		riskLevel: 'read',
		description: 'List Promo Codes. API key scope promo_code:basic:read.',
	},
	'promoCodes.create': {
		riskLevel: 'destructive',
		description: 'Create Promo Code. API key scope promo_code:create.',
	},
	'promoCodes.delete': {
		riskLevel: 'destructive',
		description: 'Delete Promo Code. API key scope promo_code:delete.',
	},
	'promoCodes.get': {
		riskLevel: 'read',
		description: 'Retrieve Promo Code. API key scope promo_code:basic:read.',
	},
	'promoCodes.activate': {
		riskLevel: 'destructive',
		description: 'Activate Promo Code. API key scope promo_code:update.',
	},
	'promoCodes.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate Promo Code. API key scope promo_code:update.',
	},
	'refunds.list': {
		riskLevel: 'read',
		description: 'List Refunds. API key scope payment:basic:read.',
	},
	'refunds.get': {
		riskLevel: 'read',
		description: 'Retrieve Refund. API key scope payment:basic:read.',
	},
	'shipments.list': {
		riskLevel: 'read',
		description: 'List Shipments. API key scope shipment:basic:read.',
	},
	'shipments.create': {
		riskLevel: 'destructive',
		description: 'Create Shipment. API key scope shipment:create.',
	},
	'shipments.lookup': {
		riskLevel: 'read',
		description: 'Look Up Shipment.',
	},
	'shipments.get': {
		riskLevel: 'read',
		description: 'Retrieve Shipment. API key scope shipment:basic:read.',
	},
	'shipments.update': {
		riskLevel: 'destructive',
		description: 'Update Shipment. API key scope shipment:create.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'List Webhooks. API key scope developer:manage_webhook.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description: 'Create Webhook. API key scope developer:manage_webhook.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Delete Webhook. API key scope developer:manage_webhook.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description: 'Retrieve Webhook. API key scope developer:manage_webhook.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description: 'Update Webhook. API key scope developer:manage_webhook.',
	},
} as const;
