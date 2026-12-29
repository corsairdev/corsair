import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Route } from '../client';
import { send } from '../client';
import type { PaddleContext } from '../index';
import { responseObject } from './response';

function operation<I extends z.ZodType, O extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	route: Route,
) {
	const endpoint: CorsairEndpoint<
		PaddleContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Paddle ' + id + ' input');
		const result = output.safeParse(
			await send(ctx.key, id, route, parsed.data as Record<string, unknown>),
		);
		if (!result.success)
			throw new Error(
				'Invalid or empty Paddle ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

// Generated from https://github.com/PaddleHQ/paddle-openapi/blob/main/v1/openapi.yaml
const responseData1 = responseObject({
	id: z.string().min(1),
	legacy_id: z.string().nullable(),
	legal_name: z.string().nullable(),
	display_name: z.string().nullable(),
	website: z.string().nullable(),
});
const responseGetResult2 = responseObject({
	data: responseData1,
	meta: responseObject({ request_id: z.string() }),
});
const args0 = z.strictObject({});
const args1 = z.strictObject({
	body: z.strictObject({ email: z.email().min(1).max(190).optional() }),
});
const responseCountryCode3 = z.literal([
	'AD',
	'AE',
	'AG',
	'AI',
	'AL',
	'AM',
	'AO',
	'AR',
	'AS',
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
	'BZ',
	'CA',
	'CC',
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
	'CX',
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
	'FM',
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
	'HM',
	'HN',
	'HR',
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
	'MA',
	'MC',
	'MD',
	'ME',
	'MF',
	'MG',
	'MH',
	'MK',
	'MN',
	'MO',
	'MP',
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
	'NF',
	'NG',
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
	'PW',
	'PY',
	'QA',
	'RE',
	'RO',
	'RS',
	'RW',
	'SA',
	'SB',
	'SC',
	'SE',
	'SG',
	'SH',
	'SI',
	'SJ',
	'SK',
	'SL',
	'SM',
	'SN',
	'SR',
	'ST',
	'SV',
	'SX',
	'SZ',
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
	'UM',
	'US',
	'UY',
	'UZ',
	'VA',
	'VC',
	'VG',
	'VI',
	'VN',
	'VU',
	'WF',
	'WS',
	'XK',
	'YT',
	'ZA',
	'ZM',
]);
const responseCountryCode4 = z.literal([
	'AF',
	'AQ',
	'AN',
	'BY',
	'CD',
	'CF',
	'CU',
	'CS',
	'HT',
	'IR',
	'KP',
	'LY',
	'ML',
	'MM',
	'NI',
	'RU',
	'SO',
	'SS',
	'SD',
	'SY',
	'VE',
	'YE',
	'ZW',
]);
const responseImportMeta5 = responseObject({
	external_id: z.string().nullable().optional(),
	imported_from: z.string(),
});
const responseDataItem6 = responseObject({
	id: z.string().min(1),
	customer_id: z.string(),
	description: z.string().nullable(),
	region: z.string().nullable(),
	country_code: z.union([responseCountryCode3, responseCountryCode4]),
	status: z.literal(['active', 'archived']),
	created_at: z.string(),
	updated_at: z.string(),
	import_meta: responseImportMeta5.nullable(),
});
const responsePagination7 = responseObject({
	per_page: z.int(),
	next: z.string(),
	has_more: z.boolean(),
	estimated_total: z.int().optional(),
});
const responseMeta8 = responseObject({
	request_id: z.string(),
	pagination: responsePagination7,
});
const responseListResult9 = responseObject({
	data: z.array(responseDataItem6),
	meta: responseMeta8,
});
const args2 = z.strictObject({
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	order_by: z.string().optional(),
	status: z.array(z.literal(['active', 'archived'])).optional(),
	search: z.string().max(100).optional(),
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputImportMeta10 = z.strictObject({
	external_id: z.string().min(1).max(200).nullable().optional(),
	imported_from: z.string().min(1).max(200),
});
const inputCreateBody11 = z.strictObject({
	description: z.string().nullable().optional(),
	first_line: z.string().nullable().optional(),
	second_line: z.string().nullable().optional(),
	city: z.string().nullable().optional(),
	postal_code: z.string().nullable().optional(),
	region: z.string().nullable().optional(),
	country_code: z.union([responseCountryCode3, responseCountryCode4]),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	import_meta: inputImportMeta10.nullable().optional(),
});
const responseCreateResult12 = responseObject({
	data: responseDataItem6,
	meta: responseObject({ request_id: z.string() }),
});
const args3 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreateBody11,
});
const args4 = z.strictObject({
	address_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateBody13 = z.strictObject({
	description: z.string().nullable().optional(),
	first_line: z.string().nullable().optional(),
	second_line: z.string().nullable().optional(),
	city: z.string().nullable().optional(),
	postal_code: z.string().nullable().optional(),
	region: z.string().nullable().optional(),
	country_code: z
		.union([responseCountryCode3, responseCountryCode4])
		.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	status: z.literal(['active', 'archived']).optional(),
});
const args5 = z.strictObject({
	address_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBody13,
});
const inputActionItem14 = z.literal([
	'credit',
	'refund',
	'chargeback',
	'chargeback_reverse',
	'chargeback_warning',
	'chargeback_warning_reverse',
	'credit_reverse',
]);
const inputStatus15 = z.array(
	z.literal(['pending_approval', 'approved', 'rejected', 'reversed']),
);
const responseCurrencyCode16 = z.literal([
	'USD',
	'EUR',
	'GBP',
	'JPY',
	'AUD',
	'CAD',
	'CHF',
	'HKD',
	'SGD',
	'SEK',
	'ARS',
	'BRL',
	'CLP',
	'CNY',
	'COP',
	'CZK',
	'DKK',
	'HUF',
	'ILS',
	'INR',
	'KRW',
	'MXN',
	'NOK',
	'NZD',
	'PEN',
	'PLN',
	'RUB',
	'THB',
	'TRY',
	'TWD',
	'UAH',
	'VND',
	'ZAR',
]);
const responseProration17 = responseObject({
	rate: z.string(),
	billing_period: responseObject({
		starts_at: z.string(),
		ends_at: z.string(),
	}),
});
const responseTotals18 = responseObject({
	subtotal: z.string(),
	tax: z.string(),
	total: z.string(),
});
const responseItemsItem19 = responseObject({
	id: z.string().min(1),
	item_id: z.string(),
	type: z.literal(['full', 'partial', 'tax', 'proration']),
	amount: z.string().nullable(),
	proration: responseProration17.nullable(),
	totals: responseTotals18,
});
const responseTotals20 = responseObject({
	subtotal: z.string(),
	tax: z.string(),
	total: z.string(),
	fee: z.string(),
	retained_fee: z.string().optional(),
	earnings: z.string(),
	currency_code: responseCurrencyCode16,
});
const responseOriginal21 = responseObject({
	amount: z.string(),
	currency_code: z.literal(['AUD', 'CAD', 'EUR', 'GBP', 'USD']),
});
const responseChargebackFee22 = responseObject({
	amount: z.string(),
	original: responseOriginal21.nullable(),
});
const responseCurrencyCode23 = z.literal([
	'AUD',
	'CAD',
	'CHF',
	'CNY',
	'CZK',
	'DKK',
	'EUR',
	'GBP',
	'HUF',
	'PLN',
	'SEK',
	'USD',
	'ZAR',
]);
const responsePayoutTotals24 = responseObject({
	subtotal: z.string(),
	tax: z.string(),
	total: z.string(),
	fee: z.string(),
	retained_fee: z.string(),
	chargeback_fee: responseChargebackFee22.optional(),
	earnings: z.string(),
	currency_code: responseCurrencyCode23,
});
const responseTaxRatesUsed25 = z.array(
	responseObject({ tax_rate: z.string(), totals: responseTotals18 }),
);
const responseDataItem26 = responseObject({
	id: z.string().min(1),
	action: inputActionItem14,
	type: z.literal(['full', 'partial']),
	transaction_id: z.string(),
	subscription_id: z.string().nullable(),
	customer_id: z.string(),
	reason: z.string(),
	credit_applied_to_balance: z.boolean().nullable().optional(),
	currency_code: responseCurrencyCode16,
	status: z.literal(['pending_approval', 'approved', 'rejected', 'reversed']),
	items: z.array(responseItemsItem19),
	totals: responseTotals20,
	payout_totals: responsePayoutTotals24.nullable(),
	tax_rates_used: responseTaxRatesUsed25,
	created_at: z.string(),
	updated_at: z.string(),
});
const responseListResult27 = responseObject({
	data: z.array(responseDataItem26),
	meta: responseMeta8,
});
const args6 = z.strictObject({
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	action: z.array(inputActionItem14).optional(),
	customer_id: z.array(z.string()).optional(),
	order_by: z.string().optional(),
	per_page: z.int().max(50).optional(),
	status: inputStatus15.optional(),
	subscription_id: z.array(z.string()).optional(),
	transaction_id: z.array(z.string()).optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputItemsItem28 = z.strictObject({
	item_id: z.string().regex(new RegExp('^txnitm_[a-z\\d]{26}$')),
	type: z.literal(['full', 'partial', 'tax', 'proration']),
	amount: z.string().nullable().optional(),
});
const inputCreateBody29 = z.strictObject({
	action: inputActionItem14,
	type: z.literal(['full', 'partial']).optional(),
	tax_mode: z.literal(['external', 'internal']).optional(),
	transaction_id: z.string().regex(new RegExp('^txn_[a-z\\d]{26}$')),
	reason: z.string(),
	items: z.array(inputItemsItem28).nullable().optional(),
});
const responseCreateResult30 = responseObject({
	data: responseDataItem26,
	meta: responseObject({ request_id: z.string() }),
});
const args7 = z.strictObject({ body: inputCreateBody29 });
const responseData31 = responseObject({
	primary: z.literal(['AUD', 'CAD', 'EUR', 'GBP', 'USD']),
	preferred: z.literal(['AUD', 'CAD', 'EUR', 'GBP', 'USD']),
	enabled: z.array(z.literal(['AUD', 'CAD', 'EUR', 'GBP', 'USD'])),
});
const responseGetBalanceCurrencyResult32 = responseObject({
	data: responseData31,
	meta: responseObject({ request_id: z.string() }),
});
const inputUpdateBalanceCurrencyBody33 = z.strictObject({
	preferred: z.literal(['AUD', 'CAD', 'EUR', 'GBP', 'USD']).optional(),
});
const args9 = z.strictObject({ body: inputUpdateBalanceCurrencyBody33 });
const responseDataItem34 = responseObject({
	id: z.string().min(1),
	customer_id: z.string(),
	name: z.string(),
	company_number: z.string().nullable(),
	status: z.literal(['active', 'archived']),
	created_at: z.string(),
	updated_at: z.string(),
	import_meta: responseImportMeta5.nullable(),
});
const responseListResult35 = responseObject({
	data: z.array(responseDataItem34),
	meta: responseMeta8,
});
const inputContactsItem36 = z.strictObject({
	name: z.string().max(1024).optional(),
	email: z.email().min(1).max(320),
});
const inputCreateBusinessBody37 = z.strictObject({
	name: z.string().min(1).max(1024),
	company_number: z.string().nullable().optional(),
	tax_identifier: z.string().nullable().optional(),
	contacts: z.array(inputContactsItem36).nullable().optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	import_meta: inputImportMeta10.nullable().optional(),
});
const responseCreateBusinessResult38 = responseObject({
	data: responseDataItem34,
	meta: responseObject({ request_id: z.string() }),
});
const args11 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreateBusinessBody37,
});
const args12 = z.strictObject({
	business_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateBusinessBody39 = z.strictObject({
	name: z.string().min(1).max(1024).optional(),
	company_number: z.string().nullable().optional(),
	tax_identifier: z.string().nullable().optional(),
	status: z.literal(['active', 'archived']).optional(),
	contacts: z.array(inputContactsItem36).nullable().optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
});
const args13 = z.strictObject({
	business_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBusinessBody39,
});
const inputStatusItem40 = z.literal([
	'pending_review',
	'approved',
	'rejected',
	'in_review',
	'action_required',
]);
const responsePaymentMethodVerification41 = responseObject({
	apple_pay: responseObject({ status: z.literal(['verified', 'unverified']) }),
});
const responseDataItem42 = responseObject({
	id: z.string().min(1),
	domain: z.string(),
	status: inputStatusItem40,
	payment_method_verification: responsePaymentMethodVerification41,
	created_at: z.string(),
	updated_at: z.string(),
});
const responseListResult43 = responseObject({
	data: z.array(responseDataItem42),
	meta: responseMeta8,
});
const args14 = z.strictObject({
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	domain: z.string().optional(),
	order_by: z.string().optional(),
	status: z.array(inputStatusItem40).optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseGetResult44 = responseObject({
	data: responseDataItem42,
	meta: responseObject({ request_id: z.string() }),
});
const args15 = z.strictObject({
	domain_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const result16 = responseObject({ status: z.literal(204) });
const args17 = z.strictObject({
	domain_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ payment_method: z.literal(['apple_pay']) }),
});
const responseData45 = responseObject({
	discounts_enabled: z.boolean(),
	audience_opt_in: z.literal(['never', 'choice']),
	saved_payment_methods_enabled: z.boolean(),
});
const responseGetCheckoutFeaturesResult46 = responseObject({
	data: responseData45,
	meta: responseObject({ request_id: z.string() }),
});
const inputUpdateCheckoutFeaturesBody47 = z.strictObject({
	discounts_enabled: z.boolean().optional(),
	audience_opt_in: z.literal(['never', 'choice']).optional(),
	saved_payment_methods_enabled: z.boolean().optional(),
});
const args19 = z.strictObject({ body: inputUpdateCheckoutFeaturesBody47 });
const responsePaymentMethods48 = responseObject({
	card: z.object({ enabled: z.boolean(), available: z.boolean() }).optional(),
	alipay: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	apple_pay: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	bancontact: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	blik: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	google_pay: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	ideal: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	kakao_pay: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	mb_way: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	naver_pay: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	payco: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	paypal: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	pix: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	samsung_pay: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	south_korea_local_card: responseObject({
		enabled: z.boolean(),
		available: z.boolean(),
	}),
	upi: responseObject({ enabled: z.boolean(), available: z.boolean() }),
	wechat_pay: responseObject({ enabled: z.boolean(), available: z.boolean() }),
});
const responseGetCheckoutPaymentMethodResult49 = responseObject({
	data: responseObject({ payment_methods: responsePaymentMethods48 }),
	meta: responseObject({ request_id: z.string() }),
});
const inputPaymentMethods50 = z.strictObject({
	alipay: z.strictObject({ enabled: z.boolean() }).optional(),
	apple_pay: z.strictObject({ enabled: z.boolean() }).optional(),
	bancontact: z.strictObject({ enabled: z.boolean() }).optional(),
	blik: z.strictObject({ enabled: z.boolean() }).optional(),
	card: z.strictObject({ enabled: z.boolean() }).optional(),
	google_pay: z.strictObject({ enabled: z.boolean() }).optional(),
	ideal: z.strictObject({ enabled: z.boolean() }).optional(),
	kakao_pay: z.strictObject({ enabled: z.boolean() }).optional(),
	mb_way: z.strictObject({ enabled: z.boolean() }).optional(),
	naver_pay: z.strictObject({ enabled: z.boolean() }).optional(),
	payco: z.strictObject({ enabled: z.boolean() }).optional(),
	paypal: z.strictObject({ enabled: z.boolean() }).optional(),
	pix: z.strictObject({ enabled: z.boolean() }).optional(),
	samsung_pay: z.strictObject({ enabled: z.boolean() }).optional(),
	south_korea_local_card: z.strictObject({ enabled: z.boolean() }).optional(),
	upi: z.strictObject({ enabled: z.boolean() }).optional(),
	wechat_pay: z.strictObject({ enabled: z.boolean() }).optional(),
});
const args21 = z.strictObject({
	body: z.strictObject({ payment_methods: inputPaymentMethods50 }),
});
const responseDiscount51 = responseObject({
	type: z.literal(['percentage']),
	amount: z.string(),
}).nullable();
const responseGetCheckoutRecoveryResult52 = responseObject({
	data: responseObject({ enabled: z.boolean(), discount: responseDiscount51 }),
	meta: responseObject({ request_id: z.string() }),
});
const inputDiscount53 = z.strictObject({
	type: z.literal(['percentage']),
	amount: z.string(),
});
const inputUpdateCheckoutRecoveryBody54 = z.strictObject({
	enabled: z.boolean().optional(),
	discount: inputDiscount53.nullable().optional(),
});
const args23 = z.strictObject({ body: inputUpdateCheckoutRecoveryBody54 });
const responseGetCheckoutStylesOverlayResult55 = responseObject({
	data: responseObject({ primary_checkout_color: z.string().nullable() }),
	meta: responseObject({ request_id: z.string() }),
});
const inputUpdateCheckoutStylesOverlayBody56 = z.strictObject({
	primary_checkout_color: z.string().nullable().optional(),
});
const args25 = z.strictObject({ body: inputUpdateCheckoutStylesOverlayBody56 });
const responseGetCheckoutUrlResult57 = responseObject({
	data: responseObject({ default_url: z.string().nullable() }),
	meta: responseObject({ request_id: z.string() }),
});
const args27 = z.strictObject({
	body: z.strictObject({ default_url: z.string().nullable().optional() }),
});
const responseIso358 = z.literal([
	'ABW',
	'AGO',
	'AIA',
	'ALA',
	'ALB',
	'AND',
	'ARE',
	'ARG',
	'ARM',
	'ASM',
	'ATF',
	'ATG',
	'AUS',
	'AUT',
	'AZE',
	'BDI',
	'BEL',
	'BEN',
	'BES',
	'BFA',
	'BGD',
	'BGR',
	'BHR',
	'BHS',
	'BIH',
	'BLM',
	'BLZ',
	'BMU',
	'BOL',
	'BRA',
	'BRB',
	'BRN',
	'BTN',
	'BVT',
	'BWA',
	'CAN',
	'CCK',
	'CHE',
	'CHL',
	'CHN',
	'CIV',
	'CMR',
	'COG',
	'COK',
	'COL',
	'COM',
	'CPV',
	'CRI',
	'CUW',
	'CXR',
	'CYM',
	'CYP',
	'CZE',
	'DEU',
	'DJI',
	'DMA',
	'DNK',
	'DOM',
	'DZA',
	'ECU',
	'EGY',
	'ERI',
	'ESH',
	'ESP',
	'EST',
	'ETH',
	'FIN',
	'FJI',
	'FLK',
	'FRA',
	'FRO',
	'FSM',
	'GAB',
	'GBR',
	'GEO',
	'GGY',
	'GHA',
	'GIB',
	'GIN',
	'GLP',
	'GMB',
	'GNB',
	'GNQ',
	'GRC',
	'GRD',
	'GRL',
	'GTM',
	'GUF',
	'GUM',
	'GUY',
	'HKG',
	'HMD',
	'HND',
	'HRV',
	'HUN',
	'IDN',
	'IMN',
	'IND',
	'IOT',
	'IRL',
	'IRQ',
	'ISL',
	'ISR',
	'ITA',
	'JAM',
	'JEY',
	'JOR',
	'JPN',
	'KAZ',
	'KEN',
	'KGZ',
	'KHM',
	'KIR',
	'KNA',
	'KOR',
	'KWT',
	'LAO',
	'LBN',
	'LBR',
	'LCA',
	'LIE',
	'LKA',
	'LSO',
	'LTU',
	'LUX',
	'LVA',
	'MAC',
	'MAF',
	'MAR',
	'MCO',
	'MDA',
	'MDG',
	'MDV',
	'MEX',
	'MHL',
	'MKD',
	'MLT',
	'MNE',
	'MNG',
	'MNP',
	'MOZ',
	'MRT',
	'MSR',
	'MTQ',
	'MUS',
	'MWI',
	'MYS',
	'MYT',
	'NAM',
	'NCL',
	'NER',
	'NFK',
	'NGA',
	'NIU',
	'NLD',
	'NOR',
	'NPL',
	'NRU',
	'NZL',
	'OMN',
	'PAK',
	'PAN',
	'PCN',
	'PER',
	'PHL',
	'PLW',
	'PNG',
	'POL',
	'PRI',
	'PRT',
	'PRY',
	'PSE',
	'PYF',
	'QAT',
	'REU',
	'ROM',
	'RWA',
	'SAU',
	'SEN',
	'SGP',
	'SGS',
	'SHN',
	'SJM',
	'SLB',
	'SLE',
	'SLV',
	'SMR',
	'SPM',
	'SRB',
	'STP',
	'SUR',
	'SVK',
	'SVN',
	'SWE',
	'SWZ',
	'SXM',
	'SYC',
	'TCA',
	'TCD',
	'TGO',
	'THA',
	'TJK',
	'TKL',
	'TKM',
	'TLS',
	'TON',
	'TTO',
	'TUN',
	'TUR',
	'TUV',
	'TWN',
	'TZA',
	'UGA',
	'UKR',
	'UMI',
	'URY',
	'USA',
	'UZB',
	'VAT',
	'VCT',
	'VGB',
	'VIR',
	'VNM',
	'VUT',
	'WLF',
	'WSM',
	'XXK',
	'ZAF',
	'ZMB',
]);
const responseIso359 = z.literal([
	'AFG',
	'ANT',
	'ATA',
	'BLR',
	'CAF',
	'COD',
	'CUB',
	'HTI',
	'IRN',
	'LBY',
	'MLI',
	'MMR',
	'NIC',
	'PRK',
	'RUS',
	'SCG',
	'SDN',
	'SOM',
	'SSD',
	'SYR',
	'VEN',
	'YEM',
	'ZWE',
]);
const responseDataItem60 = responseObject({
	iso: z.union([responseCountryCode3, responseCountryCode4]),
	iso3: z.union([responseIso358, responseIso359]),
	name: z.string(),
	printable_name: z.string(),
	uses_postal_code: z.boolean(),
	transaction_currency: responseCurrencyCode16,
	payout_currency: responseCurrencyCode23,
	allow_sales: z.boolean(),
	has_regions: z.boolean(),
	tax_mode: z.literal(['internal', 'external']),
});
const responseListResult61 = responseObject({
	data: z.array(responseDataItem60),
	meta: responseObject({ request_id: z.string() }),
});
const responseDataItem62 = responseObject({
	code: responseCurrencyCode16,
	name: z.string(),
	decimal_places: z.int(),
	can_be_balance: z.boolean(),
	applicable_countries: z.array(responseCountryCode3),
	minimum_payment_amount: z.string(),
});
const responseListResult63 = responseObject({
	data: z.array(responseDataItem62),
	meta: responseObject({ request_id: z.string() }),
});
const responseGetCurrencyConversionsResult64 = responseObject({
	data: z.record(z.string(), responseObject({ enabled: z.boolean() })),
	meta: responseObject({ request_id: z.string() }),
});
const args31 = z.strictObject({
	body: z.record(z.string(), z.strictObject({ enabled: z.boolean() })),
});
const responseDataItem65 = responseObject({
	id: z.string().min(1),
	name: z.string().nullable(),
	marketing_consent: z.boolean(),
	status: z.literal(['active', 'archived']),
	locale: z.string(),
	created_at: z.string(),
	updated_at: z.string(),
	import_meta: responseImportMeta5.nullable(),
});
const responseListResult66 = responseObject({
	data: z.array(responseDataItem65),
	meta: responseMeta8,
});
const args32 = z.strictObject({
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	email: z.array(z.string()).max(100).optional(),
	order_by: z.string().optional(),
	status: z.array(z.literal(['active', 'archived'])).optional(),
	search: z.string().max(100).optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputCreateBody67 = z.strictObject({
	name: z.string().max(1024).nullable().optional(),
	email: z.email().min(1).max(320),
	marketing_consent: z.boolean().optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	locale: z.string().optional(),
	import_meta: inputImportMeta10.nullable().optional(),
});
const responseCreateResult68 = responseObject({
	data: responseDataItem65,
	meta: responseObject({ request_id: z.string() }),
});
const args33 = z.strictObject({ body: inputCreateBody67 });
const args34 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateBody69 = z.strictObject({
	name: z.string().max(1024).nullable().optional(),
	email: z.email().min(1).max(320).optional(),
	marketing_consent: z.boolean().optional(),
	status: z.literal(['active', 'archived']).optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	locale: z.string().optional(),
	import_meta: inputImportMeta10.nullable().optional(),
});
const args35 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBody69,
});
const responseBalance70 = responseObject({
	available: z.string(),
	reserved: z.string(),
	used: z.string(),
});
const responseDataItem71 = responseObject({
	customer_id: z.string(),
	currency_code: responseCurrencyCode16,
	balance: responseBalance70,
});
const responseListCreditBalancesResult72 = responseObject({
	data: z.array(responseDataItem71),
	meta: responseObject({ request_id: z.string() }),
});
const args36 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	currency_code: z.array(z.string()).optional(),
});
const responseDataItem73 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	status: z.literal(['active', 'archived']),
	created_at: z.string(),
	updated_at: z.string(),
	import_meta: responseImportMeta5.nullable(),
});
const responseListResult74 = responseObject({
	data: z.array(responseDataItem73),
	meta: responseMeta8,
});
const args37 = z.strictObject({
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	order_by: z.string().optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseCreateResult75 = responseObject({
	data: responseDataItem73,
	meta: responseObject({ request_id: z.string() }),
});
const args38 = z.strictObject({
	body: z.strictObject({ name: z.string().min(1).max(500) }),
});
const args39 = z.strictObject({
	discount_group_id: z
		.string()
		.regex(new RegExp('^dsg_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateBody76 = z.strictObject({
	status: z.literal(['active', 'archived']).optional(),
	name: z.string().min(1).max(500).optional(),
});
const args40 = z.strictObject({
	discount_group_id: z
		.string()
		.regex(new RegExp('^dsg_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBody76,
});
const responseDataItem77 = responseObject({
	id: z.string().min(1),
	status: z.literal(['active', 'archived']),
	description: z.string(),
	enabled_for_checkout: z.boolean(),
	code: z.string().nullable(),
	type: z.literal(['flat', 'flat_per_seat', 'percentage']),
	mode: z.literal(['standard', 'custom']),
	amount: z.string(),
	currency_code: responseCurrencyCode16.nullable(),
	recur: z.boolean(),
	maximum_recurring_intervals: z.int().nullable(),
	usage_limit: z.int().nullable(),
	restrict_to: z.array(z.string()).nullable(),
	expires_at: z.string().nullable(),
	times_used: z.int(),
	discount_group_id: z.string().nullable(),
	created_at: z.string(),
	updated_at: z.string(),
	import_meta: responseImportMeta5.nullable(),
	discount_group: responseDataItem73.optional(),
});
const responseListResult78 = responseObject({
	data: z.array(responseDataItem77),
	meta: responseMeta8,
});
const args41 = z.strictObject({
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	include: z.array(z.literal(['discount_group'])).optional(),
	code: z.array(z.string()).optional(),
	order_by: z.string().optional(),
	status: z.array(z.literal(['active', 'archived'])).optional(),
	mode: z.literal(['standard', 'custom']).optional(),
	discount_group_id: z.array(z.string()).optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputCreateBody79 = z.strictObject({
	description: z.string().min(1).max(500),
	enabled_for_checkout: z.boolean().optional(),
	code: z.string().min(1).max(32).nullable().optional(),
	type: z.literal(['flat', 'flat_per_seat', 'percentage']),
	mode: z.literal(['standard', 'custom']).optional(),
	amount: z.string(),
	currency_code: responseCurrencyCode16.nullable().optional(),
	recur: z.boolean().optional(),
	maximum_recurring_intervals: z.int().nullable().optional(),
	usage_limit: z.int().nullable().optional(),
	restrict_to: z.array(z.string()).nullable().optional(),
	expires_at: z.iso.datetime({ offset: true }).nullable().optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	discount_group_id: z
		.string()
		.regex(new RegExp('^dsg_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	import_meta: inputImportMeta10.nullable().optional(),
});
const responseData80 = responseObject({
	id: z.string().min(1),
	status: z.literal(['active', 'archived']),
	description: z.string(),
	enabled_for_checkout: z.boolean(),
	code: z.string().nullable(),
	type: z.literal(['flat', 'flat_per_seat', 'percentage']),
	mode: z.literal(['standard', 'custom']),
	amount: z.string(),
	currency_code: responseCurrencyCode16.nullable(),
	recur: z.boolean(),
	maximum_recurring_intervals: z.int().nullable(),
	usage_limit: z.int().nullable(),
	restrict_to: z.array(z.string()).nullable(),
	expires_at: z.string().nullable(),
	times_used: z.int(),
	discount_group_id: z.string().nullable(),
	created_at: z.string(),
	updated_at: z.string(),
	import_meta: responseImportMeta5.nullable(),
});
const responseCreateResult81 = responseObject({
	data: responseData80,
	meta: responseObject({ request_id: z.string() }),
});
const args42 = z.strictObject({ body: inputCreateBody79 });
const responseGetResult82 = responseObject({
	data: responseDataItem77,
	meta: responseObject({ request_id: z.string() }),
});
const args43 = z.strictObject({
	include: z.array(z.literal(['discount_group'])).optional(),
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateBody83 = z.strictObject({
	status: z.literal(['active', 'archived']).optional(),
	description: z.string().min(1).max(500).optional(),
	enabled_for_checkout: z.boolean().optional(),
	code: z.string().min(1).max(32).nullable().optional(),
	type: z.literal(['flat', 'flat_per_seat', 'percentage']).optional(),
	mode: z.literal(['standard', 'custom']).optional(),
	amount: z.string().optional(),
	currency_code: responseCurrencyCode16.nullable().optional(),
	recur: z.boolean().optional(),
	maximum_recurring_intervals: z.int().nullable().optional(),
	usage_limit: z.int().nullable().optional(),
	restrict_to: z.array(z.string()).nullable().optional(),
	expires_at: z.iso.datetime({ offset: true }).nullable().optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	discount_group_id: z
		.string()
		.regex(new RegExp('^dsg_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	import_meta: inputImportMeta10.nullable().optional(),
});
const args44 = z.strictObject({
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBody83,
});
const responseName84 = z.literal([
	'address.created',
	'address.imported',
	'address.updated',
	'adjustment.created',
	'adjustment.updated',
	'api_key.created',
	'api_key.expired',
	'api_key.expiring',
	'api_key.revoked',
	'api_key.updated',
	'api_key_exposure.created',
	'business.created',
	'business.imported',
	'business.updated',
	'client_token.created',
	'client_token.revoked',
	'client_token.updated',
	'customer.created',
	'customer.imported',
	'customer.updated',
	'discount.created',
	'discount.imported',
	'discount.updated',
	'discount_group.created',
	'discount_group.updated',
	'payment_method.saved',
	'payment_method.deleted',
	'payout.created',
	'payout.paid',
	'price.created',
	'price.imported',
	'price.updated',
	'product.created',
	'product.imported',
	'product.updated',
	'report.created',
	'report.updated',
	'subscription.activated',
	'subscription.canceled',
	'subscription.created',
	'subscription.imported',
	'subscription.past_due',
	'subscription.paused',
	'subscription.resumed',
	'subscription.trialing',
	'subscription.updated',
	'transaction.billed',
	'transaction.canceled',
	'transaction.completed',
	'transaction.created',
	'transaction.paid',
	'transaction.past_due',
	'transaction.payment_failed',
	'transaction.ready',
	'transaction.revised',
	'transaction.updated',
]);
const responseDataItem85 = responseObject({
	name: responseName84,
	description: z.string(),
	group: z.string(),
	available_versions: z.array(z.int()),
});
const responseListResult86 = responseObject({
	data: z.array(responseDataItem85),
	meta: responseObject({ request_id: z.string() }),
});
const responseDataItem87 = responseObject({
	event_id: z.string(),
	event_type: responseName84,
	occurred_at: z.string(),
	data: responseObject({}),
});
const responseListResult88 = responseObject({
	data: z.array(responseDataItem87),
	meta: responseMeta8,
});
const args46 = z.strictObject({
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	order_by: z.string().optional(),
	event_type: z.array(responseName84).optional(),
	filter: z.string().optional(),
	to: z.string().optional(),
	from: z.string().optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseGetResult89 = responseObject({
	data: responseObject({ ipv4_cidrs: z.array(z.string()) }),
	meta: responseObject({ request_id: z.string() }),
});
const inputEntity90 = z.literal([
	'transactions.completed',
	'adjustments.refunds',
	'adjustments.chargebacks',
	'checkouts',
	'subscriptions',
]);
const responseTimeDimension91 = responseObject({
	intervals: z.array(z.literal(['day', 'week', 'month'])),
	max_lookback_days: z.int(),
});
const responseDimensionsItem92 = responseObject({
	name: z.string(),
	type: z.literal(['string', 'integer', 'decimal', 'currency']),
	filter_ops: z.array(z.literal(['in'])),
	multi_valued: z.boolean().optional(),
});
const responseMeasuresItem93 = responseObject({
	name: z.string(),
	type: z.literal(['string', 'integer', 'decimal', 'currency']),
	aggs: z.array(z.literal(['count', 'count_distinct', 'sum'])).nullable(),
});
const responseDataItem94 = responseObject({
	entity: inputEntity90,
	time_dimension: responseTimeDimension91,
	dimensions: z.array(responseDimensionsItem92),
	measures: z.array(responseMeasuresItem93),
});
const responseListExploreMetricEntitiesResult95 = responseObject({
	data: z.array(responseDataItem94),
	meta: responseObject({ request_id: z.string() }),
});
const args48 = z.strictObject({ entity: inputEntity90.optional() });
const inputMeasuresItem96 = z.strictObject({
	field: z.string(),
	agg: z.literal(['count', 'count_distinct', 'sum']).nullable().optional(),
});
const inputFiltersItem97 = z.strictObject({
	field: z.string(),
	op: z.literal(['in']),
	value: z.array(z.string()),
});
const inputOrderByItem98 = z.strictObject({
	field: z.string(),
	dir: z.literal(['asc', 'desc']),
});
const inputRunExploreMetricsQueryBody99 = z.strictObject({
	entity: inputEntity90,
	from: z.string(),
	to: z.string(),
	measures: z.array(inputMeasuresItem96).min(1),
	interval: z.literal(['day', 'week', 'month']).optional(),
	dimensions: z.array(z.string()).optional(),
	filters: z.array(inputFiltersItem97).optional(),
	order_by: z.array(inputOrderByItem98).optional(),
	per_page: z.int().min(1).max(50).optional(),
});
const responseDimensionsItem100 = responseObject({
	name: z.string(),
	type: z.literal(['string', 'integer', 'decimal', 'currency']),
});
const responseMeasuresItem101 = responseObject({
	name: z.string(),
	type: z.literal(['string', 'integer', 'decimal', 'currency']),
	field: z.string().optional(),
	agg: z.literal(['count', 'count_distinct', 'sum']).optional(),
});
const responseFields102 = responseObject({
	dimensions: z.array(responseDimensionsItem100),
	measures: z.array(responseMeasuresItem101),
});
const responseTimeseriesItem103 = responseObject({
	timestamp: z.string(),
	measures: z.record(z.string(), z.json()),
});
const responseSeriesItem104 = responseObject({
	dimensions: z.record(z.string(), z.json()),
	timeseries: z.array(responseTimeseriesItem103),
});
const responseData105 = responseObject({
	entity: inputEntity90,
	interval: z.literal(['day', 'week', 'month']),
	currency_code: responseCurrencyCode16.optional(),
	starts_at: z.string(),
	ends_at: z.string(),
	updated_at: z.string(),
	fields: responseFields102,
	series: z.array(responseSeriesItem104),
});
const responsePagination106 = responseObject({
	per_page: z.int(),
	next: z.string(),
	has_more: z.boolean(),
	estimated_total: z.int(),
});
const responseMeta107 = responseObject({
	request_id: z.string(),
	pagination: responsePagination106,
});
const args49 = z.strictObject({
	after: z.string().optional(),
	body: inputRunExploreMetricsQueryBody99,
});
const result49 = responseObject({
	data: responseData105,
	meta: responseMeta107,
});
const responseData108 = responseObject({
	currency_code: responseCurrencyCode16,
	timeseries: z.array(
		responseObject({ timestamp: z.string(), amount: z.string() }),
	),
	starts_at: z.string(),
	ends_at: z.string(),
	interval: z.literal(['day']),
	updated_at: z.string(),
});
const responseGetMetricsMonthlyRecurringRevenueResult109 = responseObject({
	data: responseData108,
	meta: responseObject({ request_id: z.string() }),
});
const args50 = z.strictObject({ from: z.iso.date(), to: z.iso.date() });
const responseData110 = responseObject({
	timeseries: z.array(
		responseObject({ timestamp: z.string(), count: z.int() }),
	),
	starts_at: z.string(),
	ends_at: z.string(),
	interval: z.literal(['day']),
	updated_at: z.string(),
});
const responseGetMetricsActiveSubscribersResult111 = responseObject({
	data: responseData110,
	meta: responseObject({ request_id: z.string() }),
});
const responseTimeseriesItem112 = responseObject({
	timestamp: z.string(),
	amount: z.string(),
	count: z.int(),
});
const responseData113 = responseObject({
	currency_code: responseCurrencyCode16,
	timeseries: z.array(responseTimeseriesItem112),
	starts_at: z.string(),
	ends_at: z.string(),
	interval: z.literal(['day']),
	updated_at: z.string(),
});
const responseGetMetricsRevenueResult114 = responseObject({
	data: responseData113,
	meta: responseObject({ request_id: z.string() }),
});
const responseTimeseriesItem115 = responseObject({
	timestamp: z.string(),
	count: z.int(),
	completed_count: z.int(),
	rate: z.string(),
});
const responseData116 = responseObject({
	timeseries: z.array(responseTimeseriesItem115),
	starts_at: z.string(),
	ends_at: z.string(),
	interval: z.literal(['day']),
	updated_at: z.string(),
});
const responseGetMetricsCheckoutConversionResult117 = responseObject({
	data: responseData116,
	meta: responseObject({ request_id: z.string() }),
});
const responseDataItem118 = responseObject({
	id: z.string().min(1),
	description: z.string(),
	type: z.literal(['email', 'url']),
	active: z.boolean(),
	api_version: z.int(),
	include_sensitive_fields: z.boolean(),
	subscribed_events: z.array(responseDataItem85),
	traffic_source: z.literal(['platform', 'simulation', 'all']),
});
const responseListResult119 = responseObject({
	data: z.array(responseDataItem118),
	meta: responseMeta8,
});
const args57 = z.strictObject({
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	order_by: z.string().optional(),
	active: z.boolean().optional(),
	traffic_source: z.literal(['platform', 'simulation', 'all']).optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputCreateBody120 = z.strictObject({
	description: z.string().min(1).max(256),
	type: z.literal(['email', 'url']),
	destination: z.string().min(1).max(2048),
	api_version: z.int().min(1).optional(),
	include_sensitive_fields: z.boolean().optional(),
	subscribed_events: z.array(responseName84),
	traffic_source: z.literal(['platform', 'simulation', 'all']).optional(),
});
const responseCreateResult121 = responseObject({
	data: responseDataItem118,
	meta: responseObject({ request_id: z.string() }),
});
const createdNotificationSetting = responseObject({
	...responseCreateResult121.shape,
	data: responseObject({
		...responseDataItem118.shape,
		endpoint_secret_key: z.string().min(1).nullish(),
	}),
});
const args58 = z.strictObject({ body: inputCreateBody120 });
const args59 = z.strictObject({
	notification_setting_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateBody122 = z.strictObject({
	description: z.string().min(1).max(256).optional(),
	destination: z.string().min(1).max(2048).optional(),
	active: z.boolean().optional(),
	api_version: z.int().min(1).optional(),
	include_sensitive_fields: z.boolean().optional(),
	subscribed_events: z.array(responseName84).optional(),
	traffic_source: z.literal(['platform', 'simulation', 'all']).optional(),
});
const args60 = z.strictObject({
	notification_setting_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBody122,
});
const inputStatus123 = z.array(
	z.literal(['delivered', 'failed', 'needs_retry', 'not_attempted']),
);
const responseDataItem124 = responseObject({
	id: z.string().min(1),
	type: responseName84,
	status: z.literal(['not_attempted', 'needs_retry', 'delivered', 'failed']),
	occurred_at: z.string(),
	delivered_at: z.string().nullable(),
	replayed_at: z.string().nullable(),
	origin: z.literal(['event', 'replay']),
	last_attempt_at: z.string().nullable(),
	retry_at: z.string().nullable(),
	times_attempted: z.int(),
	notification_setting_id: z.string(),
});
const responseListResult125 = responseObject({
	data: z.array(responseDataItem124),
	meta: responseMeta8,
});
const args62 = z.strictObject({
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	notification_setting_id: z.array(z.string()).optional(),
	order_by: z.string().optional(),
	search: z.string().max(100).optional(),
	status: inputStatus123.optional(),
	filter: z.string().optional(),
	to: z.string().optional(),
	from: z.string().optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseGetResult126 = responseObject({
	data: responseDataItem124,
	meta: responseObject({ request_id: z.string() }),
});
const args63 = z.strictObject({
	notification_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseDataItem127 = responseObject({
	id: z.string().min(1),
	response_content_type: z.string().nullable(),
	attempted_at: z.string(),
});
const responseListResult128 = responseObject({
	data: z.array(responseDataItem127),
	meta: responseMeta8,
});
const args64 = z.strictObject({
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	notification_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseReplayResult129 = responseObject({
	data: responseObject({ notification_id: z.string() }),
	meta: responseObject({ request_id: z.string() }),
});
const responseType130 = z.literal([
	'alipay',
	'apple_pay',
	'blik',
	'card',
	'google_pay',
	'kakao_pay',
	'korea_local',
	'south_korea_local_card',
	'mb_way',
	'naver_pay',
	'payco',
	'paypal',
	'pix',
	'samsung_pay',
	'upi',
	'wechat_pay',
]);
const responseType131 = z.literal([
	'bc',
	'citi',
	'hana',
	'hyundai',
	'jeju',
	'jeonbuk',
	'kakaobank',
	'kakaopay',
	'kbank',
	'kdbbank',
	'kookmin',
	'kwangju',
	'lotte',
	'mg',
	'naverpaycard',
	'naverpaypoint',
	'nh',
	'payco',
	'post',
	'samsung',
	'samsungpay',
	'savingsbank',
	'shinhan',
	'shinhyup',
	'suhyup',
	'tossbank',
	'unknown',
	'woori',
]);
const responseUnderlyingDetails132 = responseObject({
	korea_local: responseObject({ type: responseType131 }).nullable(),
});
const responseType133 = z.literal([
	'bc',
	'citi',
	'hana',
	'hyundai',
	'jeju',
	'jeonbuk',
	'kakaobank',
	'kbank',
	'kdbbank',
	'kookmin',
	'kwangju',
	'lotte',
	'mg',
	'nh',
	'post',
	'samsung',
	'savingsbank',
	'shinhan',
	'shinhyup',
	'suhyup',
	'tossbank',
	'unknown',
	'woori',
]);
const responseSouthKoreaLocalCard134 = responseObject({
	type: responseType133.optional(),
});
const responseOrigin135 = z.literal([
	'saved_during_purchase',
	'subscription',
	'subscription_saved_during_purchase',
]);
const responseDataItem136 = responseObject({
	id: z.string().min(1),
	customer_id: z.string(),
	address_id: z.string(),
	type: responseType130,
	paypal: responseObject({ reference: z.string() }).nullable(),
	underlying_details: responseUnderlyingDetails132.nullable().optional(),
	south_korea_local_card: responseSouthKoreaLocalCard134.nullable(),
	origin: responseOrigin135,
	saved_at: z.string(),
	updated_at: z.string(),
});
const responseListCustomerResult137 = responseObject({
	data: z.array(responseDataItem136),
	meta: responseMeta8,
});
const args66 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	address_id: z.array(z.string()).optional(),
	order_by: z.string().optional(),
	supports_checkout: z.boolean().optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseGetCustomerResult138 = responseObject({
	data: responseDataItem136,
	meta: responseObject({ request_id: z.string() }),
});
const args67 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	payment_method_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseBillingCycle139 = responseObject({
	interval: z.literal(['day', 'week', 'month', 'year']),
	frequency: z.int(),
});
const responseUnitPrice140 = responseObject({
	amount: z.string(),
	currency_code: responseCurrencyCode16.optional(),
});
const responseUnitPriceOverridesItem141 = responseObject({
	country_codes: z.array(z.union([responseCountryCode3, responseCountryCode4])),
	unit_price: responseUnitPrice140,
});
const responseTrialPeriod142 = responseObject({
	interval: z.literal(['day', 'week', 'month', 'year']),
	frequency: z.int(),
	requires_payment_method: z.boolean(),
	unit_price: responseUnitPrice140.nullable().optional(),
	unit_price_overrides: z.array(responseUnitPriceOverridesItem141).optional(),
});
const responseUnitPrice143 = responseObject({
	amount: z.string(),
	currency_code: responseCurrencyCode16,
});
const responseUnitPriceOverridesItem144 = responseObject({
	country_codes: z.array(z.union([responseCountryCode3, responseCountryCode4])),
	unit_price: responseUnitPrice143,
});
const responseTaxCategory145 = z.literal([
	'digital-goods',
	'ebooks',
	'implementation-services',
	'professional-services',
	'saas',
	'software-programming-services',
	'standard',
	'training-services',
	'website-hosting',
]);
const responseProduct146 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	description: z.string().nullable(),
	type: z.literal(['custom', 'standard']),
	tax_category: responseTaxCategory145,
	image_url: z.string().nullable(),
	status: z.literal(['active', 'archived']),
	import_meta: responseImportMeta5.nullable(),
	created_at: z.string(),
	updated_at: z.string(),
});
const responseDataItem147 = responseObject({
	id: z.string().min(1),
	product_id: z.string(),
	description: z.string(),
	type: z.literal(['custom', 'standard']),
	name: z.string().nullable(),
	billing_cycle: responseBillingCycle139.nullable(),
	trial_period: responseTrialPeriod142.nullable(),
	tax_mode: z.literal(['account_setting', 'external', 'internal', 'location']),
	unit_price: responseUnitPrice143,
	unit_price_overrides: z.array(responseUnitPriceOverridesItem144),
	quantity: responseObject({ minimum: z.int(), maximum: z.int() }),
	status: z.literal(['active', 'archived']),
	import_meta: responseImportMeta5.nullable(),
	created_at: z.string(),
	updated_at: z.string(),
	product: responseProduct146.optional(),
});
const responseListResult148 = responseObject({
	data: z.array(responseDataItem147),
	meta: responseMeta8,
});
const args69 = z.strictObject({
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	include: z.array(z.literal(['product'])).optional(),
	order_by: z.string().optional(),
	product_id: z.array(z.string()).optional(),
	status: z.array(z.literal(['active', 'archived'])).optional(),
	recurring: z.boolean().optional(),
	'billing_cycle.interval': z
		.literal(['day', 'week', 'month', 'year'])
		.optional(),
	'billing_cycle.frequency': z.int().min(1).optional(),
	type: z.literal(['custom', 'standard']).optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputBillingCycle149 = z.strictObject({
	interval: z.literal(['day', 'week', 'month', 'year']),
	frequency: z.int().min(1),
});
const inputUnitPrice150 = z.strictObject({
	amount: z.string(),
	currency_code: responseCurrencyCode16.optional(),
});
const inputCountryCodes151 = z
	.array(z.union([responseCountryCode3, responseCountryCode4]))
	.min(1);
const inputUnitPriceOverridesItem152 = z.strictObject({
	country_codes: inputCountryCodes151,
	unit_price: inputUnitPrice150,
});
const inputTrialPeriod153 = z.strictObject({
	interval: z.literal(['day', 'week', 'month', 'year']),
	frequency: z.int().min(1),
	requires_payment_method: z.boolean().optional(),
	unit_price: inputUnitPrice150.nullable().optional(),
	unit_price_overrides: z
		.array(inputUnitPriceOverridesItem152)
		.max(250)
		.optional(),
});
const inputUnitPrice154 = z.strictObject({
	amount: z.string(),
	currency_code: responseCurrencyCode16,
});
const inputUnitPriceOverridesItem155 = z.strictObject({
	country_codes: inputCountryCodes151,
	unit_price: inputUnitPrice154,
});
const inputQuantity156 = z.strictObject({
	minimum: z.int().min(1).max(999999999),
	maximum: z.int().min(1).max(999999999),
});
const inputCreateBody157 = z.strictObject({
	id: z.string().regex(new RegExp('^pri_[a-z\\d]{26}$')).optional(),
	description: z.string().min(2).max(500),
	type: z.literal(['custom', 'standard']).optional(),
	name: z.string().min(1).max(150).nullable().optional(),
	product_id: z.string().regex(new RegExp('^pro_[a-z\\d]{26}$')),
	billing_cycle: inputBillingCycle149.nullable().optional(),
	trial_period: inputTrialPeriod153.nullable().optional(),
	tax_mode: z
		.literal(['account_setting', 'external', 'internal', 'location'])
		.optional(),
	unit_price: inputUnitPrice154,
	unit_price_overrides: z
		.array(inputUnitPriceOverridesItem155)
		.max(250)
		.optional(),
	quantity: inputQuantity156.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	import_meta: inputImportMeta10.nullable().optional(),
});
const responseData158 = responseObject({
	id: z.string().min(1),
	product_id: z.string(),
	description: z.string(),
	type: z.literal(['custom', 'standard']),
	name: z.string().nullable(),
	billing_cycle: responseBillingCycle139.nullable(),
	trial_period: responseTrialPeriod142.nullable(),
	tax_mode: z.literal(['account_setting', 'external', 'internal', 'location']),
	unit_price: responseUnitPrice143,
	unit_price_overrides: z.array(responseUnitPriceOverridesItem144),
	quantity: responseObject({ minimum: z.int(), maximum: z.int() }),
	status: z.literal(['active', 'archived']),
	import_meta: responseImportMeta5.nullable(),
	created_at: z.string(),
	updated_at: z.string(),
});
const responseCreateResult159 = responseObject({
	data: responseData158,
	meta: responseObject({ request_id: z.string() }),
});
const args70 = z.strictObject({ body: inputCreateBody157 });
const responseGetResult160 = responseObject({
	data: responseDataItem147,
	meta: responseObject({ request_id: z.string() }),
});
const args71 = z.strictObject({
	include: z.array(z.literal(['product'])).optional(),
	price_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputTrialPeriod161 = z.strictObject({
	interval: z.literal(['day', 'week', 'month', 'year']).optional(),
	frequency: z.int().min(1).optional(),
	requires_payment_method: z.boolean().optional(),
	unit_price: inputUnitPrice150.nullable().optional(),
	unit_price_overrides: z
		.array(inputUnitPriceOverridesItem152)
		.max(250)
		.optional(),
});
const inputUpdateBody162 = z.strictObject({
	description: z.string().min(2).max(500).optional(),
	type: z.literal(['custom', 'standard']).optional(),
	name: z.string().min(1).max(150).nullable().optional(),
	billing_cycle: inputBillingCycle149.nullable().optional(),
	trial_period: inputTrialPeriod161.nullable().optional(),
	tax_mode: z
		.literal(['account_setting', 'external', 'internal', 'location'])
		.optional(),
	unit_price: inputUnitPrice154.optional(),
	unit_price_overrides: z
		.array(inputUnitPriceOverridesItem155)
		.max(250)
		.optional(),
	quantity: inputQuantity156.optional(),
	status: z.literal(['active', 'archived']).optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
});
const args72 = z.strictObject({
	price_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBody162,
});
const inputAddress163 = z.strictObject({
	postal_code: z.string().nullable().optional(),
	country_code: z.union([responseCountryCode3, responseCountryCode4]),
});
const inputItemsItem164 = z.strictObject({
	price_id: z.string().regex(new RegExp('^pri_[a-z\\d]{26}$')).optional(),
	quantity: z.int().min(1),
});
const inputPreviewPricesBody165 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	address_id: z
		.string()
		.regex(new RegExp('^add_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	business_id: z
		.string()
		.regex(new RegExp('^biz_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	currency_code: responseCurrencyCode16.nullable().optional(),
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	address: inputAddress163.nullable().optional(),
	customer_ip_address: z.string().nullable().optional(),
	items: z.array(inputItemsItem164).min(1).max(100),
});
const responseAddress166 = responseObject({
	country_code: z.union([responseCountryCode3, responseCountryCode4]),
});
const responseUnitTotals167 = responseObject({
	subtotal: z.string(),
	discount: z.string(),
	tax: z.string(),
	total: z.string(),
});
const responseDiscountsItem168 = responseObject({
	discount: responseData80,
	total: z.string(),
	formatted_total: z.string(),
});
const responseLineItemsItem169 = responseObject({
	price: responseData158,
	quantity: z.int(),
	tax_rate: z.string(),
	unit_totals: responseUnitTotals167,
	formatted_unit_totals: responseUnitTotals167,
	totals: responseUnitTotals167,
	formatted_totals: responseUnitTotals167,
	product: responseProduct146,
	discounts: z.array(responseDiscountsItem168),
});
const responseAvailablePaymentMethodsItem170 = z.literal([
	'alipay',
	'apple_pay',
	'bancontact',
	'blik',
	'card',
	'google_pay',
	'ideal',
	'kakao_pay',
	'korea_local',
	'naver_pay',
	'payco',
	'samsung_pay',
	'south_korea_local_card',
	'mb_way',
	'paypal',
	'pix',
	'upi',
	'wechat_pay',
]);
const responseData171 = responseObject({
	customer_id: z.string().nullable(),
	address_id: z.string().nullable(),
	business_id: z.string().nullable(),
	currency_code: responseCurrencyCode16.nullable(),
	discount_id: z.string().nullable(),
	address: responseAddress166.nullable(),
	customer_ip_address: z.string().nullable(),
	details: responseObject({ line_items: z.array(responseLineItemsItem169) }),
	available_payment_methods: z.array(responseAvailablePaymentMethodsItem170),
});
const responsePreviewPricesResult172 = responseObject({
	data: responseData171,
	meta: responseObject({ request_id: z.string() }),
});
const args73 = z.strictObject({ body: inputPreviewPricesBody165 });
const responseDataItem173 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	description: z.string().nullable(),
	type: z.literal(['custom', 'standard']),
	tax_category: responseTaxCategory145,
	image_url: z.string().nullable(),
	status: z.literal(['active', 'archived']),
	import_meta: responseImportMeta5.nullable(),
	created_at: z.string(),
	updated_at: z.string(),
	prices: z.array(responseData158).optional(),
});
const responseListResult174 = responseObject({
	data: z.array(responseDataItem173),
	meta: responseMeta8,
});
const args74 = z.strictObject({
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	include: z.array(z.literal(['prices'])).optional(),
	order_by: z.string().optional(),
	status: z.array(z.literal(['active', 'archived'])).optional(),
	tax_category: z.array(responseTaxCategory145).optional(),
	type: z.literal(['custom', 'standard']).optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputCreateBody175 = z.strictObject({
	id: z.string().regex(new RegExp('^pro_[a-z\\d]{26}$')).optional(),
	name: z.string().min(1).max(200),
	description: z.string().nullable().optional(),
	type: z.literal(['custom', 'standard']).optional(),
	tax_category: responseTaxCategory145,
	image_url: z
		.union([z.url().min(1), z.string()])
		.nullable()
		.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	import_meta: inputImportMeta10.nullable().optional(),
});
const responseCreateResult176 = responseObject({
	data: responseProduct146,
	meta: responseObject({ request_id: z.string() }),
});
const args75 = z.strictObject({ body: inputCreateBody175 });
const responseGetResult177 = responseObject({
	data: responseDataItem173,
	meta: responseObject({ request_id: z.string() }),
});
const args76 = z.strictObject({
	include: z.array(z.literal(['prices'])).optional(),
	product_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateBody178 = z.strictObject({
	name: z.string().min(1).max(200).optional(),
	description: z.string().nullable().optional(),
	type: z.literal(['custom', 'standard']).optional(),
	tax_category: responseTaxCategory145.optional(),
	image_url: z
		.union([z.url().min(1), z.string()])
		.nullable()
		.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	status: z.literal(['active', 'archived']).optional(),
});
const args77 = z.strictObject({
	product_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBody178,
});
const responseValue179 = z.union([
	inputStatus15,
	z.array(inputActionItem14),
	z.string(),
	z.array(z.string()),
]);
const responseFiltersItem180 = responseObject({
	name: z.literal(['action', 'currency_code', 'status', 'updated_at']),
	operator: z.literal(['lt', 'gte']).nullable(),
	value: responseValue179,
});
const responseDataItem181 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'ready', 'failed', 'expired']),
	rows: z.int().nullable(),
	expires_at: z.string().nullable(),
	updated_at: z.string(),
	created_at: z.string(),
	type: z.literal(['adjustments', 'adjustment_line_items']),
	filters: z.array(responseFiltersItem180),
});
const responseName182 = z.literal([
	'collection_mode',
	'currency_code',
	'origin',
	'status',
	'updated_at',
]);
const responseFiltersItem183 = responseObject({
	name: responseName182,
	operator: z.literal(['lt', 'gte']).nullable(),
	value: z.union([z.array(z.string()), z.string()]),
});
const responseDataItem184 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'ready', 'failed', 'expired']),
	rows: z.int().nullable(),
	expires_at: z.string().nullable(),
	updated_at: z.string(),
	created_at: z.string(),
	type: z.literal(['transactions', 'transaction_line_items']),
	filters: z.array(responseFiltersItem183),
});
const responseName185 = z.literal([
	'product_status',
	'price_status',
	'product_type',
	'price_type',
	'product_updated_at',
	'price_updated_at',
]);
const responseFiltersItem186 = responseObject({
	name: responseName185,
	operator: z.literal(['lt', 'gte']).nullable(),
	value: z.union([z.array(z.string()), z.string()]),
});
const responseDataItem187 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'ready', 'failed', 'expired']),
	rows: z.int().nullable(),
	expires_at: z.string().nullable(),
	updated_at: z.string(),
	created_at: z.string(),
	type: z.literal(['products_prices']),
	filters: z.array(responseFiltersItem186),
});
const responseFiltersItem188 = responseObject({
	name: z.literal(['type', 'status', 'updated_at']),
	operator: z.literal(['lt', 'gte']).nullable(),
	value: z.union([z.array(z.string()), z.string()]),
});
const responseDataItem189 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'ready', 'failed', 'expired']),
	rows: z.int().nullable(),
	expires_at: z.string().nullable(),
	updated_at: z.string(),
	created_at: z.string(),
	type: z.literal(['discounts']),
	filters: z.array(responseFiltersItem188),
});
const responseFiltersItem190 = responseObject({
	name: z.literal(['updated_at']),
	operator: z.literal(['lt', 'gte']).nullable(),
	value: z.union([z.array(z.string()), z.string()]),
});
const responseDataItem191 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'ready', 'failed', 'expired']),
	rows: z.int().nullable(),
	expires_at: z.string().nullable(),
	updated_at: z.string(),
	created_at: z.string(),
	type: z.literal(['balance']),
	filters: z.array(responseFiltersItem190),
});
const responseName192 = z.literal([
	'remittance_reference',
	'transaction_updated_at',
	'balance_movement_date',
	'balance_movement_type',
]);
const responseValueItem193 = z.literal([
	'rebate',
	'swift_fee',
	'sale',
	'refund',
	'chargeback_warning',
	'chargeback_warning_reverse',
	'chargeback',
	'chargeback_reverse',
	'credit',
]);
const responseValue194 = z.union([
	z.array(z.string()),
	z.string(),
	z.array(responseValueItem193),
]);
const responseFiltersItem195 = responseObject({
	name: responseName192,
	operator: z.literal(['lt', 'gte']).nullable(),
	value: responseValue194,
});
const responseDataItem196 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'ready', 'failed', 'expired']),
	rows: z.int().nullable(),
	expires_at: z.string().nullable(),
	updated_at: z.string(),
	created_at: z.string(),
	type: z.literal(['payout_reconciliation']),
	filters: z.array(responseFiltersItem195),
});
const responseFiltersItem197 = responseObject({
	name: z.literal(['checkout_created_at', 'customer_country_code']),
	operator: z.literal(['lt', 'gte']).nullable(),
	value: z.union([z.array(z.string()), z.string()]),
});
const responseDataItem198 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'ready', 'failed', 'expired']),
	rows: z.int().nullable(),
	expires_at: z.string().nullable(),
	updated_at: z.string(),
	created_at: z.string(),
	type: z.literal(['checkouts']),
	filters: z.array(responseFiltersItem197),
});
const responseName199 = z.literal([
	'subscription_status',
	'subscription_created_at',
	'customer_country_code',
	'subscription_scheduled_change_action',
]);
const responseValue200 = z.array(
	z.literal(['active', 'canceled', 'past_due', 'paused', 'trialing']),
);
const responseValue201 = z.union([
	z.array(z.string()),
	z.string(),
	responseValue200,
	z.array(z.literal(['cancel', 'pause', 'resume', 'none'])),
]);
const responseFiltersItem202 = responseObject({
	name: responseName199,
	operator: z.literal(['lt', 'gte']).nullable(),
	value: responseValue201,
});
const responseDataItem203 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'ready', 'failed', 'expired']),
	rows: z.int().nullable(),
	expires_at: z.string().nullable(),
	updated_at: z.string(),
	created_at: z.string(),
	type: z.literal(['subscriptions']),
	filters: z.array(responseFiltersItem202),
});
const responseDataItem204 = z.union([
	responseDataItem181,
	responseDataItem184,
	responseDataItem187,
	responseDataItem189,
	responseDataItem191,
	responseDataItem196,
	responseDataItem198,
	responseDataItem203,
]);
const responseListResult205 = responseObject({
	data: z.array(responseDataItem204),
	meta: responseMeta8,
});
const args78 = z.strictObject({
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	order_by: z.string().optional(),
	status: z
		.array(z.literal(['pending', 'ready', 'failed', 'expired']))
		.optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputValue206 = z.union([
	inputStatus15,
	z.array(inputActionItem14),
	z.iso.datetime({ offset: true }),
	z.iso.date(),
	z.array(z.string()),
	z.string(),
]);
const inputFiltersItem207 = z.strictObject({
	name: z
		.literal(['action', 'currency_code', 'status', 'updated_at'])
		.optional(),
	operator: z.literal(['lt', 'gte']).nullable().optional(),
	value: inputValue206.optional(),
});
const inputCreateBody208 = z.strictObject({
	type: z.literal(['adjustments', 'adjustment_line_items']),
	filters: z.array(inputFiltersItem207).max(10).optional(),
});
const inputFiltersItem209 = z.strictObject({
	name: responseName182.optional(),
	operator: z.literal(['lt', 'gte']).nullable().optional(),
	value: z.union([z.array(z.string()), z.string()]).optional(),
});
const inputCreateBody210 = z.strictObject({
	type: z.literal(['transactions', 'transaction_line_items']),
	filters: z.array(inputFiltersItem209).max(10).optional(),
});
const inputFiltersItem211 = z.strictObject({
	name: responseName185.optional(),
	operator: z.literal(['lt', 'gte']).nullable().optional(),
	value: z.union([z.array(z.string()), z.string()]).optional(),
});
const inputCreateBody212 = z.strictObject({
	type: z.literal(['products_prices']),
	filters: z.array(inputFiltersItem211).max(10).optional(),
});
const inputFiltersItem213 = z.strictObject({
	name: z.literal(['type', 'status', 'updated_at']).optional(),
	operator: z.literal(['lt', 'gte']).nullable().optional(),
	value: z.union([z.array(z.string()), z.string()]).optional(),
});
const inputCreateBody214 = z.strictObject({
	type: z.literal(['discounts']),
	filters: z.array(inputFiltersItem213).max(10).optional(),
});
const inputFiltersItem215 = z.strictObject({
	name: z.literal(['updated_at']).optional(),
	operator: z.literal(['lt', 'gte']).nullable().optional(),
	value: z.union([z.array(z.string()), z.string()]).optional(),
});
const inputCreateBody216 = z.strictObject({
	type: z.literal(['balance']),
	filters: z.array(inputFiltersItem215).max(10).optional(),
});
const inputFiltersItem217 = z.strictObject({
	name: responseName192.optional(),
	operator: z.literal(['lt', 'gte']).nullable().optional(),
	value: responseValue194.optional(),
});
const inputCreateBody218 = z.strictObject({
	type: z.literal(['payout_reconciliation']),
	filters: z.array(inputFiltersItem217).max(10).optional(),
});
const inputFiltersItem219 = z.strictObject({
	name: z.literal(['checkout_created_at', 'customer_country_code']).optional(),
	operator: z.literal(['lt', 'gte']).nullable().optional(),
	value: z.union([z.array(z.string()), z.string()]).optional(),
});
const inputCreateBody220 = z.strictObject({
	type: z.literal(['checkouts']),
	filters: z.array(inputFiltersItem219).max(10).optional(),
});
const inputFiltersItem221 = z.strictObject({
	name: responseName199.optional(),
	operator: z.literal(['lt', 'gte']).nullable().optional(),
	value: responseValue201.optional(),
});
const inputCreateBody222 = z.strictObject({
	type: z.literal(['subscriptions']),
	filters: z.array(inputFiltersItem221).max(10).optional(),
});
const inputCreateBody223 = z.union([
	inputCreateBody208,
	inputCreateBody210,
	inputCreateBody212,
	inputCreateBody214,
	inputCreateBody216,
	inputCreateBody218,
	inputCreateBody220,
	inputCreateBody222,
]);
const responseCreateResult224 = responseObject({
	data: responseDataItem204,
	meta: responseObject({ request_id: z.string() }),
});
const args79 = z.strictObject({ body: inputCreateBody223 });
const args80 = z.strictObject({
	report_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseApi225 = responseObject({
	name: z.string(),
	version: z.string(),
	environment: z.literal(['production', 'sandbox']),
	documentation_url: z.string(),
});
const responseAuthType226 = z
	.literal(['api_key', 'oauth', 'client_token', 'session'])
	.nullable();
const responseCaller227 = responseObject({
	auth_type: responseAuthType226,
	account: responseObject({
		id: z.string().min(1),
		name: z.string(),
	}).nullable(),
	permissions: z.array(z.string()),
});
const responseGetResult228 = responseObject({
	data: responseObject({ api: responseApi225, caller: responseCaller227 }),
	meta: responseObject({ request_id: z.string() }),
});
const responseData229 = responseObject({
	name: z.string(),
	preview: responseObject({ default: z.string(), paypal: z.string() }),
});
const responseGetStatementDescriptorResult230 = responseObject({
	data: responseData229,
	meta: responseObject({ request_id: z.string() }),
});
const args83 = z.strictObject({
	body: z.strictObject({ name: z.string().min(2).max(10).optional() }),
});
const responseDataItem231 = responseObject({
	name: z.string(),
	label: z.string(),
	description: z.string(),
	group: z.string(),
	type: z.literal(['single_event', 'scenario']),
	events: z.array(responseName84),
});
const responseListResult232 = responseObject({
	data: z.array(responseDataItem231),
	meta: responseObject({ request_id: z.string() }),
});
const responseDataItem233 = responseObject({
	id: z.string().min(1),
	status: z.literal(['active', 'archived']),
	notification_setting_id: z.string(),
	name: z.string(),
	type: responseName84,
	config: z.null(),
	last_run_at: z.string().nullable(),
	created_at: z.string(),
	updated_at: z.string(),
});
const responseType234 = z.literal([
	'subscription_creation',
	'subscription_renewal',
	'subscription_pause',
	'subscription_resume',
	'subscription_cancellation',
]);
const responseOptions235 = responseObject({
	effective_from: z.literal(['next_billing_period', 'immediately']),
	has_past_due_transaction: z.boolean(),
});
const responseSubscriptionCancellation236 = responseObject({
	entities: responseObject({ subscription_id: z.string().nullable() }),
	options: responseOptions235,
});
const responseItems237 = z
	.array(responseObject({ quantity: z.int(), price_id: z.string() }))
	.nullable();
const responseEntities238 = responseObject({
	customer_id: z.string().nullable(),
	address_id: z.string().nullable(),
	business_id: z.string().nullable(),
	payment_method_id: z.string().nullable(),
	discount_id: z.string().nullable(),
	transaction_id: z.string().nullable(),
	items: responseItems237,
});
const responseCustomerSimulatedAs239 = z.literal([
	'new',
	'existing_email_matched',
	'existing_details_prefilled',
]);
const responseOptions240 = responseObject({
	customer_simulated_as: responseCustomerSimulatedAs239,
	business_simulated_as: z.literal([
		'not_provided',
		'new',
		'existing_details_prefilled',
	]),
	discount_simulated_as: z.literal([
		'not_provided',
		'prefilled',
		'entered_by_customer',
	]),
});
const responseSubscriptionCreation241 = responseObject({
	entities: responseEntities238,
	options: responseOptions240,
});
const responsePaymentOutcome242 = z.literal([
	'success',
	'recovered_existing_payment_method',
	'recovered_updated_payment_method',
	'failed',
]);
const responseDunningExhaustedAction243 = z
	.literal(['subscription_paused', 'subscription_canceled'])
	.nullable();
const responseOptions244 = responseObject({
	payment_outcome: responsePaymentOutcome242,
	dunning_exhausted_action: responseDunningExhaustedAction243,
});
const responseSubscriptionRenewal245 = responseObject({
	entities: responseObject({ subscription_id: z.string().nullable() }),
	options: responseOptions244,
});
const responseConfig246 = responseObject({
	subscription_cancellation: responseSubscriptionCancellation236.nullable(),
	subscription_creation: responseSubscriptionCreation241.nullable(),
	subscription_pause: responseSubscriptionCancellation236.nullable(),
	subscription_renewal: responseSubscriptionRenewal245.nullable(),
	subscription_resume: responseSubscriptionRenewal245.nullable(),
});
const responseDataItem247 = responseObject({
	id: z.string().min(1),
	status: z.literal(['active', 'archived']),
	notification_setting_id: z.string(),
	name: z.string(),
	type: responseType234,
	config: responseConfig246.nullable(),
	last_run_at: z.string().nullable(),
	created_at: z.string(),
	updated_at: z.string(),
});
const responseListResult248 = responseObject({
	data: z.array(z.union([responseDataItem233, responseDataItem247])),
	meta: responseMeta8,
});
const args85 = z.strictObject({
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	notification_setting_id: z.array(z.string()).optional(),
	order_by: z.string().optional(),
	status: z.array(z.literal(['active', 'archived'])).optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputCreateBody249 = z.strictObject({
	notification_setting_id: z
		.string()
		.regex(new RegExp('^ntfset_[a-z\\d]{26}$')),
	name: z.string(),
	type: responseName84,
	payload: z.record(z.string(), z.json()).nullable().optional(),
});
const inputEntities250 = z.strictObject({
	subscription_id: z
		.string()
		.regex(new RegExp('^sub_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
});
const inputOptions251 = z.strictObject({
	effective_from: z.literal(['next_billing_period', 'immediately']).optional(),
	has_past_due_transaction: z.boolean().optional(),
});
const inputSubscriptionCancellation252 = z.strictObject({
	entities: inputEntities250.optional(),
	options: inputOptions251.optional(),
});
const inputConfig253 = z.strictObject({
	subscription_cancellation: inputSubscriptionCancellation252.optional(),
});
const inputEntities254 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	address_id: z
		.string()
		.regex(new RegExp('^add_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	business_id: z
		.string()
		.regex(new RegExp('^biz_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	payment_method_id: z
		.string()
		.regex(new RegExp('^paymtd_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	items: z.null().optional(),
	transaction_id: z.null().optional(),
});
const inputItemsItem255 = z.strictObject({
	quantity: z.int().min(1),
	price_id: z.string().regex(new RegExp('^pri_[a-z\\d]{26}$')),
});
const inputEntities256 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	address_id: z
		.string()
		.regex(new RegExp('^add_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	business_id: z
		.string()
		.regex(new RegExp('^biz_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	payment_method_id: z
		.string()
		.regex(new RegExp('^paymtd_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	items: z.array(inputItemsItem255).min(1).max(100).optional(),
	transaction_id: z.null().optional(),
});
const inputEntities257 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	address_id: z
		.string()
		.regex(new RegExp('^add_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	business_id: z
		.string()
		.regex(new RegExp('^biz_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	payment_method_id: z
		.string()
		.regex(new RegExp('^paymtd_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	transaction_id: z.string().regex(new RegExp('^txn_[a-z\\d]{26}$')).optional(),
	items: z.null().optional(),
});
const inputOptions258 = z.strictObject({
	customer_simulated_as: responseCustomerSimulatedAs239.optional(),
	business_simulated_as: z
		.literal(['not_provided', 'new', 'existing_details_prefilled'])
		.optional(),
	discount_simulated_as: z
		.literal(['not_provided', 'prefilled', 'entered_by_customer'])
		.optional(),
});
const inputSubscriptionCreation259 = z.strictObject({
	entities: z
		.union([inputEntities254, inputEntities256, inputEntities257])
		.optional(),
	options: inputOptions258.optional(),
});
const inputConfig260 = z.strictObject({
	subscription_creation: inputSubscriptionCreation259.optional(),
});
const inputConfig261 = z.strictObject({
	subscription_pause: inputSubscriptionCancellation252.optional(),
});
const inputOptions262 = z.strictObject({
	payment_outcome: z.literal(['success']).optional(),
	dunning_exhausted_action: z.null().optional(),
});
const inputOptions263 = z.strictObject({
	payment_outcome: z.literal(['failed']).optional(),
	dunning_exhausted_action: z
		.literal(['subscription_paused', 'subscription_canceled'])
		.optional(),
});
const inputOptions264 = z.strictObject({
	payment_outcome: z.literal(['recovered_existing_payment_method']).optional(),
	dunning_exhausted_action: z.null().optional(),
});
const inputOptions265 = z.strictObject({
	payment_outcome: z.literal(['recovered_updated_payment_method']).optional(),
	dunning_exhausted_action: z.null().optional(),
});
const inputOptions266 = z.union([
	inputOptions262,
	inputOptions263,
	inputOptions264,
	inputOptions265,
]);
const inputSubscriptionRenewal267 = z.strictObject({
	entities: inputEntities250.optional(),
	options: inputOptions266.optional(),
});
const inputConfig268 = z.strictObject({
	subscription_renewal: inputSubscriptionRenewal267.optional(),
});
const inputConfig269 = z.strictObject({
	subscription_resume: inputSubscriptionRenewal267.optional(),
});
const inputConfig270 = z.union([
	inputConfig253,
	inputConfig260,
	inputConfig261,
	inputConfig268,
	inputConfig269,
]);
const inputCreateBody271 = z.strictObject({
	notification_setting_id: z
		.string()
		.regex(new RegExp('^ntfset_[a-z\\d]{26}$')),
	name: z.string(),
	type: responseType234,
	config: inputConfig270.optional(),
});
const responseCreateResult272 = responseObject({
	data: z.union([responseDataItem233, responseDataItem247]),
	meta: responseObject({ request_id: z.string() }),
});
const args86 = z.strictObject({
	body: z.union([inputCreateBody249, inputCreateBody271]),
});
const args87 = z.strictObject({
	simulation_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateBody273 = z.strictObject({
	notification_setting_id: z
		.string()
		.regex(new RegExp('^ntfset_[a-z\\d]{26}$'))
		.optional(),
	name: z.string().optional(),
	status: z.literal(['active', 'archived']).optional(),
	type: responseName84.optional(),
	payload: z.record(z.string(), z.json()).nullable().optional(),
});
const inputUpdateBody274 = z.strictObject({
	notification_setting_id: z
		.string()
		.regex(new RegExp('^ntfset_[a-z\\d]{26}$'))
		.optional(),
	name: z.string().optional(),
	status: z.literal(['active', 'archived']).optional(),
	type: responseType234.optional(),
	config: inputConfig270.optional(),
});
const args88 = z.strictObject({
	simulation_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.union([inputUpdateBody273, inputUpdateBody274]),
});
const responseEventsItem275 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'success', 'failed', 'aborted']),
	event_type: responseName84,
	created_at: z.string(),
	updated_at: z.string(),
});
const responseDataItem276 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'completed', 'canceled']),
	created_at: z.string(),
	updated_at: z.string(),
	type: responseName84,
	events: z.array(responseEventsItem275).optional(),
});
const responseDataItem277 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'completed', 'canceled']),
	created_at: z.string(),
	updated_at: z.string(),
	type: responseType234,
	events: z.array(responseEventsItem275).optional(),
});
const responseListResult278 = responseObject({
	data: z.array(z.union([responseDataItem276, responseDataItem277])),
	meta: responseMeta8,
});
const args89 = z.strictObject({
	simulation_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	include: z.array(z.literal(['events'])).optional(),
	order_by: z.string().optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseData279 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'completed', 'canceled']),
	created_at: z.string(),
	updated_at: z.string(),
	type: responseName84,
});
const responseData280 = responseObject({
	id: z.string().min(1),
	status: z.literal(['pending', 'completed', 'canceled']),
	created_at: z.string(),
	updated_at: z.string(),
	type: responseType234,
});
const responseCreateResult281 = responseObject({
	data: z.union([responseData279, responseData280]),
	meta: responseObject({ request_id: z.string() }),
});
const responseGetResult282 = responseObject({
	data: z.union([responseDataItem276, responseDataItem277]),
	meta: responseObject({ request_id: z.string() }),
});
const args91 = z.strictObject({
	simulation_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	simulation_run_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	include: z.array(z.literal(['events'])).optional(),
});
const responseListSimulationsEventsResult283 = responseObject({
	data: z.array(responseEventsItem275),
	meta: responseMeta8,
});
const args92 = z.strictObject({
	simulation_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	simulation_run_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	order_by: z.string().optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseGetSimulationEventResult284 = responseObject({
	data: responseEventsItem275,
	meta: responseObject({ request_id: z.string() }),
});
const args93 = z.strictObject({
	simulation_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	simulation_run_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	simulation_event_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputActionItem285 = z.literal([
	'subscription_activated',
	'subscription_address_updated',
	'subscription_billing_cycle_updated',
	'subscription_billing_date_updated',
	'subscription_billing_details_updated',
	'subscription_business_added',
	'subscription_business_removed',
	'subscription_business_updated',
	'subscription_canceled',
	'subscription_collection_mode_updated',
	'subscription_consent_requirement_granted',
	'subscription_created',
	'subscription_currency_updated',
	'subscription_custom_data_updated',
	'subscription_customer_updated',
	'subscription_discount_added',
	'subscription_discount_expired',
	'subscription_discount_removed',
	'subscription_item_added',
	'subscription_item_quantity_updated',
	'subscription_item_removed',
	'subscription_one_off_charge_applied',
	'subscription_past_due',
	'subscription_paused',
	'subscription_payment_attempted',
	'subscription_payment_method_added',
	'subscription_payment_method_removed',
	'subscription_payment_method_updated',
	'subscription_renewed',
	'subscription_resumed',
	'subscription_scheduled_change_added',
	'subscription_scheduled_change_removed',
	'subscription_scheduled_change_updated',
]);
const inputSourceItem286 = z.literal([
	'system',
	'api',
	'dashboard',
	'customer_portal',
	'support_bot',
	'retain',
	'checkout',
	'external_provider',
	'paddle_classic',
	'unknown',
]);
const inputActorTypeItem287 = z.literal([
	'customer',
	'user',
	'api_key',
	'paddle_staff',
	'publisher',
	'system',
]);
const inputReasonItem288 = z.literal([
	'cardless_trial_ended',
	'import_issue',
	'missing_consent',
	'seller_request',
	'customer_request',
	'chargeback',
	'eu_withdrawal',
]);
const responseActor289 = responseObject({
	type: inputActorTypeItem287,
	id: z.string().min(1).nullable(),
});
const responseDetail290 = responseObject({
	action: z.literal(['subscription_activated']),
	status: z.literal(['active', 'canceled', 'past_due', 'paused', 'trialing']),
	first_billed_at: z.string().nullable(),
	next_billed_at: z.string().nullable(),
	current_billing_period: responseObject({
		starts_at: z.string(),
		ends_at: z.string(),
	}),
	transaction_id: z.string(),
});
const responseDetail291 = responseObject({
	action: z.literal(['subscription_address_updated']),
	address: responseDataItem6,
});
const responseDetail292 = responseObject({
	action: z.literal(['subscription_billing_cycle_updated']),
	billing_cycle: responseBillingCycle139,
	current_billing_period: responseObject({
		starts_at: z.string(),
		ends_at: z.string(),
	}),
	next_billed_at: z.string().nullable(),
});
const responseProrationBillingMode293 = z.literal([
	'prorated_immediately',
	'prorated_next_billing_period',
	'full_immediately',
	'full_next_billing_period',
	'do_not_bill',
]);
const responseDetail294 = responseObject({
	action: z.literal(['subscription_billing_date_updated']),
	next_billed_at: z.string().nullable(),
	current_billing_period: responseObject({
		starts_at: z.string(),
		ends_at: z.string(),
	}),
	transaction_id: z.string().nullable(),
	proration_billing_mode: responseProrationBillingMode293,
});
const responseBillingDetails295 = responseObject({
	enable_checkout: z.boolean(),
	purchase_order_number: z.string(),
	additional_information: z.string().nullable(),
	payment_terms: responseBillingCycle139,
});
const responseDetail296 = responseObject({
	action: z.literal(['subscription_billing_details_updated']),
	billing_details: responseBillingDetails295,
});
const responseDetail297 = responseObject({
	action: z.literal(['subscription_business_added']),
	business: responseDataItem34,
});
const responseDetail298 = responseObject({
	action: z.literal(['subscription_business_removed']),
	business: responseDataItem34,
});
const responseDetail299 = responseObject({
	action: z.literal(['subscription_business_updated']),
	business: responseDataItem34,
});
const responseDetail300 = responseObject({
	action: z.literal(['subscription_canceled']),
	effective_from: z.literal(['immediately', 'next_billing_period']).nullable(),
});
const responseDetail301 = responseObject({
	action: z.literal(['subscription_collection_mode_updated']),
	collection_mode: z.literal(['automatic', 'manual']),
});
const responseConsentPeriod302 = responseObject({
	starts_at: z.string(),
	ends_at: z.string(),
}).nullable();
const responseConsentRequirement303 = responseObject({
	id: z.string().min(1),
	requirement: z.literal(['trial_ending', 'introductory_discount_ending']),
	status: z.literal(['pending', 'granted', 'voided']),
	created_at: z.string(),
	consent_period: responseConsentPeriod302,
	granted_at: z.string().nullable(),
	voided_at: z.string().nullable(),
});
const responseDetail304 = responseObject({
	action: z.literal(['subscription_consent_requirement_granted']),
	consent_requirement: responseConsentRequirement303,
});
const responseStatus305 = z
	.literal(['active', 'canceled', 'past_due', 'paused', 'trialing'])
	.nullable();
const responseItems306 = z
	.array(responseObject({ price: responseData158, quantity: z.int() }))
	.nullable();
const responseDiscount307 = responseObject({
	discount: responseData80,
	type: z.literal(['recurring', 'one-off']),
	starts_at: z.string(),
	ends_at: z.string().nullable(),
});
const responseDetail308 = responseObject({
	action: z.literal(['subscription_created']),
	status: responseStatus305,
	collection_mode: z.literal(['automatic', 'manual']).nullable(),
	billing_details: responseBillingDetails295.nullable(),
	customer: responseDataItem65.nullable(),
	address: responseDataItem6.nullable(),
	business: responseDataItem34.nullable(),
	currency_code: responseCurrencyCode16.nullable(),
	current_billing_period: responseConsentPeriod302,
	billing_cycle: responseBillingCycle139.nullable(),
	items: responseItems306,
	discount: responseDiscount307.nullable(),
	has_payment_method: z.boolean().nullable(),
});
const responseDetail309 = responseObject({
	action: z.literal(['subscription_currency_updated']),
	currency_code: responseCurrencyCode16,
});
const responseDetail310 = responseObject({
	action: z.literal(['subscription_custom_data_updated']),
});
const responseDetail311 = responseObject({
	action: z.literal(['subscription_customer_updated']),
	customer: responseDataItem65,
});
const responseDetail312 = responseObject({
	action: z.literal(['subscription_discount_added']),
	discount: responseDiscount307,
});
const responseDetail313 = responseObject({
	action: z.literal(['subscription_discount_expired']),
	discount: responseDiscount307,
});
const responseDetail314 = responseObject({
	action: z.literal(['subscription_discount_removed']),
	discount: responseDiscount307,
});
const responseDetail315 = responseObject({
	action: z.literal(['subscription_item_added']),
	price: responseData158,
	quantity: z.int(),
	update_summary: responseObject({ quantity_delta: z.int() }),
	proration_billing_mode: responseProrationBillingMode293,
	on_payment_failure: z.literal(['prevent_change', 'apply_change']),
	transaction_id: z.string().nullable(),
});
const responseDetail316 = responseObject({
	action: z.literal(['subscription_item_quantity_updated']),
	price: responseData158,
	quantity: z.int(),
	update_summary: responseObject({ quantity_delta: z.int() }),
	proration_billing_mode: responseProrationBillingMode293,
	on_payment_failure: z.literal(['prevent_change', 'apply_change']),
	transaction_id: z.string().nullable(),
});
const responseDetail317 = responseObject({
	action: z.literal(['subscription_item_removed']),
	price: responseData158,
	quantity: z.int(),
	update_summary: responseObject({ quantity_delta: z.int() }),
	proration_billing_mode: responseProrationBillingMode293,
	on_payment_failure: z.literal(['prevent_change', 'apply_change']),
	transaction_id: z.string().nullable(),
});
const responseDetail318 = responseObject({
	action: z.literal(['subscription_one_off_charge_applied']),
	effective_from: z.literal(['immediately', 'next_billing_period']),
	items: z.array(responseObject({ price: responseData158, quantity: z.int() })),
	on_payment_failure: z.literal(['prevent_change', 'apply_change']),
	transaction_id: z.string().nullable(),
});
const responseDetail319 = responseObject({
	action: z.literal(['subscription_past_due']),
	status: z.literal(['active', 'canceled', 'past_due', 'paused', 'trialing']),
	transaction_id: z.string(),
});
const responseDetail320 = responseObject({
	action: z.literal(['subscription_paused']),
	effective_from: z.literal(['immediately', 'next_billing_period']),
	status: z.literal(['active', 'canceled', 'past_due', 'paused', 'trialing']),
});
const responseOperation321 = z.literal([
	'subscription_update',
	'subscription_one_off_charge',
	'subscription_activate',
]);
const responseDetail322 = responseObject({
	action: z.literal(['subscription_payment_attempted']),
	operation: responseOperation321,
	transaction_id: z.string(),
});
const responseDetail323 = responseObject({
	action: z.literal(['subscription_payment_method_added']),
});
const responseDetail324 = responseObject({
	action: z.literal(['subscription_payment_method_removed']),
});
const responseDetail325 = responseObject({
	action: z.literal(['subscription_payment_method_updated']),
});
const responseDetail326 = responseObject({
	action: z.literal(['subscription_renewed']),
	next_billed_at: z.string(),
	current_billing_period: responseObject({
		starts_at: z.string(),
		ends_at: z.string(),
	}),
	transaction_id: z.string(),
});
const responseOnResume327 = z.literal([
	'continue_existing_billing_period',
	'start_new_billing_period',
]);
const responseDetail328 = responseObject({
	action: z.literal(['subscription_resumed']),
	status: z.literal(['active', 'canceled', 'past_due', 'paused', 'trialing']),
	on_resume: responseOnResume327,
});
const responseScheduledChange329 = responseObject({
	action: z.literal(['cancel', 'pause', 'resume']),
	effective_at: z.string(),
	resume_at: z.string().nullable(),
});
const responseDetail330 = responseObject({
	action: z.literal(['subscription_scheduled_change_added']),
	scheduled_change: responseScheduledChange329,
});
const responseDetail331 = responseObject({
	action: z.literal(['subscription_scheduled_change_removed']),
	scheduled_change: responseScheduledChange329,
});
const responseDetail332 = responseObject({
	action: z.literal(['subscription_scheduled_change_updated']),
	scheduled_change: responseScheduledChange329,
});
const responseDetail333 = z.union([
	responseDetail290,
	responseDetail291,
	responseDetail292,
	responseDetail294,
	responseDetail296,
	responseDetail297,
	responseDetail298,
	responseDetail299,
	responseDetail300,
	responseDetail301,
	responseDetail304,
	responseDetail308,
	responseDetail309,
	responseDetail310,
	responseDetail311,
	responseDetail312,
	responseDetail313,
	responseDetail314,
	responseDetail315,
	responseDetail316,
	responseDetail317,
	responseDetail318,
	responseDetail319,
	responseDetail320,
	responseDetail322,
	responseDetail323,
	responseDetail324,
	responseDetail325,
	responseDetail326,
	responseDetail328,
	responseDetail330,
	responseDetail331,
	responseDetail332,
]);
const responseDataItem334 = responseObject({
	id: z.string().min(1),
	group_id: z.string(),
	subscription_id: z.string(),
	occurred_at: z.string(),
	source: inputSourceItem286,
	actor: responseActor289,
	reason: inputReasonItem288.nullable(),
	detail: responseDetail333,
});
const responseListResult335 = responseObject({
	data: z.array(responseDataItem334),
	meta: responseMeta8,
});
const args95 = z.strictObject({
	subscription_id: z
		.string()
		.regex(new RegExp('^sub_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	action: z.array(inputActionItem285).optional(),
	source: z.array(inputSourceItem286).optional(),
	actor_type: z.array(inputActorTypeItem287).optional(),
	actor_id: z.array(z.string()).optional(),
	reason: z.array(inputReasonItem288).optional(),
	occurred_at: z.string().optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	order_by: z.string().optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseDiscount336 = responseObject({
	id: z.string().min(1),
	starts_at: z.string().nullable(),
	ends_at: z.string().nullable(),
	type: z.literal(['recurring', 'one-off']),
});
const responseItemsItem337 = responseObject({
	status: z.literal(['active', 'inactive', 'trialing']),
	quantity: z.number(),
	recurring: z.boolean(),
	created_at: z.string(),
	updated_at: z.string(),
	previously_billed_at: z.string().nullable(),
	next_billed_at: z.string().nullable(),
	trial_dates: responseConsentPeriod302,
	price: responseData158,
	product: responseProduct146,
});
const responseDataItem338 = responseObject({
	id: z.string().min(1),
	status: z.literal(['active', 'canceled', 'past_due', 'paused', 'trialing']),
	customer_id: z.string(),
	address_id: z.string(),
	business_id: z.string().nullable(),
	currency_code: responseCurrencyCode16,
	created_at: z.string(),
	updated_at: z.string(),
	started_at: z.string().nullable(),
	first_billed_at: z.string().nullable(),
	next_billed_at: z.string().nullable(),
	paused_at: z.string().nullable(),
	canceled_at: z.string().nullable(),
	discount: responseDiscount336.nullable(),
	collection_mode: z.literal(['automatic', 'manual']),
	billing_details: responseBillingDetails295.nullable(),
	current_billing_period: responseConsentPeriod302,
	billing_cycle: responseBillingCycle139,
	scheduled_change: responseScheduledChange329.nullable(),
	items: z.array(responseItemsItem337),
	import_meta: responseImportMeta5.nullable(),
	consent_requirements: z.array(responseConsentRequirement303),
});
const responseListResult339 = responseObject({
	data: z.array(responseDataItem338),
	meta: responseMeta8,
});
const args96 = z.strictObject({
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	address_id: z.array(z.string()).optional(),
	collection_mode: z.literal(['automatic', 'manual']).optional(),
	customer_id: z.array(z.string()).optional(),
	order_by: z.string().optional(),
	price_id: z.array(z.string()).optional(),
	scheduled_change_action: z
		.array(z.literal(['cancel', 'pause', 'resume', 'none']))
		.optional(),
	next_billed_at: z.array(z.string()).nullable().optional(),
	status: responseValue200.optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputInclude340 = z.array(
	z.literal(['next_transaction', 'recurring_transaction_details']),
);
const responseTaxRatesUsed341 = z.array(
	responseObject({ tax_rate: z.string(), totals: responseUnitTotals167 }),
);
const responseTotals342 = responseObject({
	subtotal: z.string(),
	discount: z.string(),
	tax: z.string(),
	total: z.string(),
	credit: z.string(),
	credit_to_balance: z.string(),
	balance: z.string(),
	grand_total: z.string(),
	grand_total_tax: z.string(),
	fee: z.string().nullable(),
	earnings: z.string().nullable(),
	currency_code: responseCurrencyCode16,
});
const responseProduct343 = responseObject({
	id: z.string().min(1).nullable(),
	name: z.string(),
	description: z.string().nullable(),
	type: z.literal(['custom', 'standard']),
	tax_category: responseTaxCategory145,
	image_url: z.string().nullable(),
	status: z.literal(['active', 'archived']),
	import_meta: responseImportMeta5.nullable(),
	created_at: z.string(),
	updated_at: z.string(),
});
const responseLineItemsItem344 = responseObject({
	price_id: z.string().nullable(),
	quantity: z.int(),
	tax_rate: z.string(),
	unit_totals: responseUnitTotals167,
	totals: responseUnitTotals167,
	product: responseProduct343,
	proration: responseProration17.nullable(),
});
const responseDetails345 = responseObject({
	tax_rates_used: responseTaxRatesUsed341,
	totals: responseTotals342,
	line_items: z.array(responseLineItemsItem344),
});
const responseItemsItem346 = responseObject({
	item_id: z.string(),
	type: z.literal(['full', 'partial', 'tax', 'proration']),
	amount: z.string().nullable(),
	proration: responseProration17.nullable(),
	totals: responseTotals18,
});
const responseAdjustmentsItem347 = responseObject({
	transaction_id: z.string(),
	items: z.array(responseItemsItem346),
	totals: responseTotals20,
});
const responseNextTransaction348 = responseObject({
	billing_period: responseObject({
		starts_at: z.string(),
		ends_at: z.string(),
	}),
	details: responseDetails345,
	adjustments: z.array(responseAdjustmentsItem347),
});
const responseData349 = responseObject({
	id: z.string().min(1),
	status: z.literal(['active', 'canceled', 'past_due', 'paused', 'trialing']),
	customer_id: z.string(),
	address_id: z.string(),
	business_id: z.string().nullable(),
	currency_code: responseCurrencyCode16,
	created_at: z.string(),
	updated_at: z.string(),
	started_at: z.string().nullable(),
	first_billed_at: z.string().nullable(),
	next_billed_at: z.string().nullable(),
	paused_at: z.string().nullable(),
	canceled_at: z.string().nullable(),
	discount: responseDiscount336.nullable(),
	collection_mode: z.literal(['automatic', 'manual']),
	billing_details: responseBillingDetails295.nullable(),
	current_billing_period: responseConsentPeriod302,
	billing_cycle: responseBillingCycle139,
	scheduled_change: responseScheduledChange329.nullable(),
	items: z.array(responseItemsItem337),
	import_meta: responseImportMeta5.nullable(),
	consent_requirements: z.array(responseConsentRequirement303),
	next_transaction: responseNextTransaction348.nullable().optional(),
	recurring_transaction_details: responseDetails345.optional(),
});
const responseGetResult350 = responseObject({
	data: responseData349,
	meta: responseObject({ request_id: z.string() }),
});
const args97 = z.strictObject({
	include: inputInclude340.optional(),
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputDiscount351 = z.strictObject({
	id: z.string().regex(new RegExp('^dsc_[a-z\\d]{26}$')),
	effective_from: z.literal(['next_billing_period', 'immediately']),
});
const inputBillingDetails352 = z.strictObject({
	enable_checkout: z.boolean().optional(),
	purchase_order_number: z.string().max(100).optional(),
	additional_information: z.string().nullable().optional(),
	payment_terms: inputBillingCycle149.optional(),
});
const inputItemsItem353 = z.strictObject({
	price_id: z.string().regex(new RegExp('^pri_[a-z\\d]{26}$')),
	quantity: z.number().min(1).optional(),
});
const inputPrice354 = z.strictObject({
	description: z.string().min(2).max(500),
	name: z.string().nullable().optional(),
	billing_cycle: inputBillingCycle149.nullable().optional(),
	trial_period: inputTrialPeriod153.nullable().optional(),
	tax_mode: z
		.literal(['account_setting', 'external', 'internal', 'location'])
		.optional(),
	unit_price: inputUnitPrice154,
	unit_price_overrides: z
		.array(inputUnitPriceOverridesItem155)
		.max(250)
		.optional(),
	quantity: inputQuantity156.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	product_id: z.string().regex(new RegExp('^pro_[a-z\\d]{26}$')),
});
const inputItemsItem355 = z.strictObject({
	quantity: z.int().min(1),
	price: inputPrice354,
});
const inputProduct356 = z.strictObject({
	name: z.string().min(1).max(200),
	description: z.string().nullable().optional(),
	tax_category: responseTaxCategory145,
	image_url: z
		.union([z.url().min(1), z.string()])
		.nullable()
		.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
});
const inputPrice357 = z.strictObject({
	description: z.string().min(2).max(500),
	name: z.string().nullable().optional(),
	billing_cycle: inputBillingCycle149.nullable().optional(),
	trial_period: inputTrialPeriod153.nullable().optional(),
	tax_mode: z
		.literal(['account_setting', 'external', 'internal', 'location'])
		.optional(),
	unit_price: inputUnitPrice154,
	unit_price_overrides: z
		.array(inputUnitPriceOverridesItem155)
		.max(250)
		.optional(),
	quantity: inputQuantity156.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	product: inputProduct356,
});
const inputItemsItem358 = z.strictObject({
	quantity: z.int().min(1),
	price: inputPrice357,
});
const inputItems359 = z
	.array(z.union([inputItemsItem353, inputItemsItem355, inputItemsItem358]))
	.min(1)
	.max(100);
const inputUpdateBody360 = z.strictObject({
	customer_id: z.string().regex(new RegExp('^ctm_[a-z\\d]{26}$')).optional(),
	address_id: z.string().regex(new RegExp('^add_[a-z\\d]{26}$')).optional(),
	business_id: z
		.string()
		.regex(new RegExp('^biz_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	currency_code: responseCurrencyCode16.optional(),
	next_billed_at: z.iso.datetime({ offset: true }).optional(),
	discount: inputDiscount351.nullable().optional(),
	collection_mode: z.literal(['automatic', 'manual']).optional(),
	billing_details: inputBillingDetails352.nullable().optional(),
	scheduled_change: z.null().optional(),
	items: inputItems359.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	proration_billing_mode: responseProrationBillingMode293.optional(),
	on_payment_failure: z.literal(['prevent_change', 'apply_change']).optional(),
});
const responseUpdateResult361 = responseObject({
	data: responseDataItem338,
	meta: responseObject({ request_id: z.string() }),
});
const args98 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBody360,
});
const inputCancelBody362 = z.strictObject({
	effective_from: z
		.literal(['next_billing_period', 'immediately'])
		.nullable()
		.optional(),
});
const args99 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCancelBody362,
});
const inputPauseBody363 = z.strictObject({
	effective_from: z
		.literal(['next_billing_period', 'immediately'])
		.nullable()
		.optional(),
	resume_at: z.iso.datetime({ offset: true }).nullable().optional(),
	on_resume: responseOnResume327.optional(),
});
const args100 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPauseBody363,
});
const inputResumeBody364 = z.strictObject({
	effective_from: z.iso.datetime({ offset: true }),
	on_resume: responseOnResume327.optional(),
});
const inputResumeBody365 = z.strictObject({
	effective_from: z.literal(['immediately']).nullable(),
	on_resume: responseOnResume327.optional(),
});
const inputResumeBody366 = z
	.union([
		inputResumeBody364,
		inputResumeBody365,
		z.record(z.string(), z.json()),
	])
	.nullable();
const args101 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputResumeBody366,
});
const args102 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseStatus367 = z.literal([
	'draft',
	'ready',
	'billed',
	'paid',
	'completed',
	'canceled',
	'past_due',
]);
const responseOrigin368 = z.literal([
	'api',
	'subscription_charge',
	'subscription_import',
	'subscription_payment_method_change',
	'subscription_recurring',
	'subscription_update',
	'web',
]);
const responseItemsItem369 = responseObject({
	price: responseData158,
	quantity: z.int(),
	proration: responseProration17.nullable(),
});
const responseAdjustedTotals370 = responseObject({
	subtotal: z.string(),
	tax: z.string(),
	total: z.string(),
	grand_total: z.string(),
	grand_total_tax: z.string(),
	fee: z.string().nullable(),
	retained_fee: z.string(),
	earnings: z.string().nullable(),
	currency_code: responseCurrencyCode16,
});
const responsePayoutTotals371 = responseObject({
	subtotal: z.string(),
	discount: z.string(),
	tax: z.string(),
	total: z.string(),
	credit: z.string(),
	credit_to_balance: z.string(),
	balance: z.string(),
	grand_total: z.string(),
	grand_total_tax: z.string(),
	fee: z.string(),
	earnings: z.string(),
	currency_code: responseCurrencyCode23,
	exchange_rate: z.string(),
	fee_rate: z.string(),
});
const responseAdjustedPayoutTotals372 = responseObject({
	subtotal: z.string(),
	tax: z.string(),
	total: z.string(),
	fee: z.string(),
	retained_fee: z.string(),
	chargeback_fee: responseChargebackFee22,
	earnings: z.string(),
	currency_code: responseCurrencyCode23,
	exchange_rate: z.string(),
});
const responseLineItemsItem373 = responseObject({
	price_id: z.string(),
	quantity: z.int(),
	proration: responseProration17.nullable(),
	tax_rate: z.string(),
	unit_totals: responseUnitTotals167,
	totals: responseUnitTotals167,
	product: responseProduct146,
	id: z.string().min(1),
});
const responseDetails374 = responseObject({
	tax_rates_used: responseTaxRatesUsed341,
	totals: responseTotals342,
	adjusted_totals: responseAdjustedTotals370,
	payout_totals: responsePayoutTotals371.nullable(),
	adjusted_payout_totals: responseAdjustedPayoutTotals372.nullable(),
	line_items: z.array(responseLineItemsItem373),
});
const responseStatus375 = z.literal([
	'authorized',
	'authorized_flagged',
	'canceled',
	'captured',
	'error',
	'action_required',
	'pending_no_action_required',
	'created',
	'unknown',
	'dropped',
]);
const responseErrorCode376 = z.literal([
	'already_canceled',
	'already_refunded',
	'authentication_failed',
	'blocked_by_policy',
	'blocked_card',
	'canceled',
	'declined',
	'declined_not_retryable',
	'expired_card',
	'fraud',
	'invalid_amount',
	'invalid_payment_details',
	'issuer_unavailable',
	'not_enough_balance',
	'preferred_network_not_supported',
	'prepaid_card_not_supported',
	'psp_error',
	'redacted_payment_method',
	'system_error',
	'transaction_not_permitted',
	'unknown',
]);
const responseType377 = z.literal([
	'alipay',
	'apple_pay',
	'bancontact',
	'blik',
	'card',
	'google_pay',
	'ideal',
	'kakao_pay',
	'korea_local',
	'south_korea_local_card',
	'mb_way',
	'naver_pay',
	'offline',
	'payco',
	'paypal',
	'pix',
	'samsung_pay',
	'unknown',
	'upi',
	'wechat_pay',
	'wire_transfer',
]);
const responseMethodDetails378 = responseObject({
	type: responseType377,
	underlying_details: responseUnderlyingDetails132.nullable(),
	south_korea_local_card: responseSouthKoreaLocalCard134.nullable(),
	paypal: responseObject({ reference: z.string().nullable() }).nullable(),
});
const responsePaymentsItem379 = responseObject({
	payment_attempt_id: z.string(),
	stored_payment_method_id: z.string(),
	payment_method_id: z.string().nullable(),
	amount: z.string(),
	status: responseStatus375,
	error_code: responseErrorCode376.nullable(),
	method_details: responseMethodDetails378,
	created_at: z.string(),
	captured_at: z.string().nullable(),
});
const responseBreakdown380 = responseObject({
	credit: z.string(),
	refund: z.string(),
	chargeback: z.string(),
});
const responseAdjustmentsTotals381 = responseObject({
	subtotal: z.string(),
	tax: z.string(),
	total: z.string(),
	fee: z.string(),
	retained_fee: z.string(),
	earnings: z.string(),
	breakdown: responseBreakdown380,
	currency_code: responseCurrencyCode16,
});
const responseData382 = responseObject({
	id: z.string().min(1),
	status: responseStatus367,
	customer_id: z.string().nullable(),
	address_id: z.string().nullable(),
	business_id: z.string().nullable(),
	currency_code: responseCurrencyCode16,
	origin: responseOrigin368,
	subscription_id: z.string().nullable(),
	invoice_id: z.string().nullable(),
	invoice_number: z.string().nullable(),
	collection_mode: z.literal(['automatic', 'manual']),
	discount_id: z.string().nullable(),
	billing_details: responseBillingDetails295.nullable(),
	billing_period: responseConsentPeriod302,
	items: z.array(responseItemsItem369),
	details: responseDetails374,
	payments: z.array(responsePaymentsItem379),
	checkout: responseObject({ url: z.string().nullable() }).nullable(),
	created_at: z.string(),
	updated_at: z.string(),
	billed_at: z.string().nullable(),
	revised_at: z.string().nullable(),
	customer: responseDataItem65.optional(),
	address: responseDataItem6.optional(),
	business: responseDataItem34.optional(),
	discount: responseData80.optional(),
	adjustments: z.array(responseDataItem26).optional(),
	adjustments_totals: responseAdjustmentsTotals381.optional(),
	available_payment_methods: z.array(responseAvailablePaymentMethodsItem170),
});
const responseGetSubscriptionUpdatePaymentMethodTransactionResult383 =
	responseObject({
		data: responseData382,
		meta: responseObject({ request_id: z.string() }),
	});
const responseResult384 = responseObject({
	action: z.literal(['credit', 'charge']),
	amount: z.string(),
	currency_code: responseCurrencyCode16,
});
const responseUpdateSummary385 = responseObject({
	credit: responseUnitPrice143,
	charge: responseUnitPrice143,
	result: responseResult384,
});
const responseData386 = responseObject({
	status: z.literal(['active', 'canceled', 'past_due', 'paused', 'trialing']),
	customer_id: z.string(),
	address_id: z.string(),
	business_id: z.string().nullable(),
	currency_code: responseCurrencyCode16,
	created_at: z.string(),
	updated_at: z.string(),
	started_at: z.string().nullable(),
	first_billed_at: z.string().nullable(),
	next_billed_at: z.string().nullable(),
	paused_at: z.string().nullable(),
	canceled_at: z.string().nullable(),
	discount: responseDiscount336.nullable(),
	collection_mode: z.literal(['automatic', 'manual']),
	billing_details: responseBillingDetails295.nullable(),
	current_billing_period: responseConsentPeriod302,
	billing_cycle: responseBillingCycle139,
	scheduled_change: responseScheduledChange329.nullable(),
	items: z.array(responseItemsItem337),
	immediate_transaction: responseNextTransaction348.nullable(),
	next_transaction: responseNextTransaction348.nullable(),
	recurring_transaction_details: responseDetails345,
	update_summary: responseUpdateSummary385.nullable(),
	import_meta: responseImportMeta5.nullable(),
	consent_requirements: z.array(responseConsentRequirement303),
});
const responsePreviewSubscriptionUpdateResult387 = responseObject({
	data: responseData386,
	meta: responseObject({ request_id: z.string() }),
});
const inputPrice388 = z.strictObject({
	product_id: z.string().regex(new RegExp('^pro_[a-z\\d]{26}$')),
	description: z.string().min(2).max(200),
	name: z.string().nullable().optional(),
	tax_mode: z
		.literal(['account_setting', 'external', 'internal', 'location'])
		.optional(),
	unit_price: inputUnitPrice154,
	unit_price_overrides: z.array(inputUnitPriceOverridesItem155).optional(),
	quantity: inputQuantity156.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
});
const inputItemsItem389 = z.strictObject({
	quantity: z.int().min(1),
	price: inputPrice388,
});
const inputPrice390 = z.strictObject({
	description: z.string().min(2).max(200),
	name: z.string().nullable().optional(),
	tax_mode: z
		.literal(['account_setting', 'external', 'internal', 'location'])
		.optional(),
	unit_price: inputUnitPrice154,
	unit_price_overrides: z.array(inputUnitPriceOverridesItem155).optional(),
	quantity: inputQuantity156.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	product: inputProduct356,
});
const inputItemsItem391 = z.strictObject({
	quantity: z.int().min(1),
	price: inputPrice390,
});
const inputItems392 = z
	.array(z.union([inputItemsItem255, inputItemsItem389, inputItemsItem391]))
	.min(1)
	.max(100);
const inputCreateSubscriptionChargeBody393 = z.strictObject({
	effective_from: z.literal(['next_billing_period', 'immediately']),
	items: inputItems392,
	on_payment_failure: z.literal(['prevent_change', 'apply_change']).optional(),
});
const args105 = z.strictObject({
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputCreateSubscriptionChargeBody393,
});
const responseData394 = responseObject({
	default_tax_mode: z.literal(['exclusive', 'inclusive', 'location']),
});
const responseGetTaxResult395 = responseObject({
	data: responseData394,
	meta: responseObject({ request_id: z.string() }),
});
const inputUpdateTaxBody396 = z.strictObject({
	default_tax_mode: z
		.literal(['exclusive', 'inclusive', 'location'])
		.optional(),
});
const args108 = z.strictObject({ body: inputUpdateTaxBody396 });
const inputIncludeItem397 = z.literal([
	'address',
	'adjustments',
	'adjustments_totals',
	'available_payment_methods',
	'business',
	'customer',
	'discount',
]);
const inputOriginItem398 = z.literal([
	'api',
	'subscription_charge',
	'subscription_payment_method_change',
	'subscription_recurring',
	'subscription_update',
	'subscription_import',
	'web',
]);
const responseDataItem399 = responseObject({
	id: z.string().min(1),
	status: responseStatus367,
	customer_id: z.string().nullable(),
	address_id: z.string().nullable(),
	business_id: z.string().nullable(),
	currency_code: responseCurrencyCode16,
	origin: responseOrigin368,
	subscription_id: z.string().nullable(),
	invoice_id: z.string().nullable(),
	invoice_number: z.string().nullable(),
	collection_mode: z.literal(['automatic', 'manual']),
	discount_id: z.string().nullable(),
	billing_details: responseBillingDetails295.nullable(),
	billing_period: responseConsentPeriod302,
	items: z.array(responseItemsItem369),
	details: responseDetails374,
	payments: z.array(responsePaymentsItem379),
	checkout: responseObject({ url: z.string().nullable() }).nullable(),
	created_at: z.string(),
	updated_at: z.string(),
	billed_at: z.string().nullable(),
	revised_at: z.string().nullable(),
	address: responseDataItem6.optional(),
	adjustments: z.array(responseDataItem26).optional(),
	adjustments_totals: responseAdjustmentsTotals381.optional(),
	business: responseDataItem34.optional(),
	customer: responseDataItem65.optional(),
	discount: responseData80.optional(),
	available_payment_methods: z
		.array(responseAvailablePaymentMethodsItem170)
		.optional(),
});
const responseListResult400 = responseObject({
	data: z.array(responseDataItem399),
	meta: responseMeta8,
});
const args109 = z.strictObject({
	include: z.array(inputIncludeItem397).optional(),
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	billed_at: z.string().optional(),
	collection_mode: z.literal(['automatic', 'manual']).optional(),
	created_at: z.string().optional(),
	customer_id: z.array(z.string()).optional(),
	invoice_number: z.array(z.string()).optional(),
	origin: z.array(inputOriginItem398).optional(),
	order_by: z.string().optional(),
	status: z.array(responseStatus367).optional(),
	subscription_id: z.array(z.string()).nullable().optional(),
	per_page: z.int().max(30).optional(),
	updated_at: z.string().optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputDiscount401 = z.strictObject({
	description: z.string().min(1).max(500),
	type: z.literal(['flat', 'flat_per_seat', 'percentage']),
	amount: z.string(),
	recur: z.boolean().optional(),
	maximum_recurring_intervals: z.int().nullable().optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	restrict_to: z.array(z.string()).nullable().optional(),
});
const inputBillingDetails402 = z.strictObject({
	enable_checkout: z.boolean().optional(),
	purchase_order_number: z.string().max(100).optional(),
	additional_information: z.string().nullable().optional(),
	payment_terms: inputBillingCycle149,
});
const inputBillingPeriod403 = z.strictObject({
	starts_at: z.iso.datetime({ offset: true }),
	ends_at: z.iso.datetime({ offset: true }),
});
const inputItems404 = z
	.array(z.union([inputItemsItem255, inputItemsItem355, inputItemsItem358]))
	.min(1)
	.max(100);
const inputCheckout405 = z
	.strictObject({ url: z.string().nullable().optional() })
	.nullable();
const inputCreateBody406 = z.strictObject({
	status: responseStatus367.optional(),
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	address_id: z
		.string()
		.regex(new RegExp('^add_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	business_id: z
		.string()
		.regex(new RegExp('^biz_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	currency_code: responseCurrencyCode16.nullable().optional(),
	origin: responseOrigin368.optional(),
	subscription_id: z
		.string()
		.regex(new RegExp('^sub_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	collection_mode: z.literal(['automatic', 'manual']).optional(),
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	discount: inputDiscount401.nullable().optional(),
	billing_details: inputBillingDetails402.nullable().optional(),
	billing_period: inputBillingPeriod403.nullable().optional(),
	items: inputItems404,
	checkout: inputCheckout405.optional(),
});
const responseCreateResult407 = responseObject({
	data: responseDataItem399,
	meta: responseObject({ request_id: z.string() }),
});
const args110 = z.strictObject({
	include: z.array(inputIncludeItem397).optional(),
	body: inputCreateBody406,
});
const args111 = z.strictObject({
	include: z.array(inputIncludeItem397).optional(),
	transaction_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputUpdateBody408 = z.strictObject({
	status: responseStatus367.optional(),
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	address_id: z
		.string()
		.regex(new RegExp('^add_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	business_id: z
		.string()
		.regex(new RegExp('^biz_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	custom_data: z.record(z.string(), z.json()).nullable().optional(),
	currency_code: responseCurrencyCode16.nullable().optional(),
	origin: responseOrigin368.optional(),
	subscription_id: z
		.string()
		.regex(new RegExp('^sub_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	collection_mode: z.literal(['automatic', 'manual']).optional(),
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	discount: inputDiscount401.nullable().optional(),
	billing_details: inputBillingDetails352.nullable().optional(),
	billing_period: inputBillingPeriod403.nullable().optional(),
	items: inputItems404.optional(),
	checkout: inputCheckout405.optional(),
});
const args112 = z.strictObject({
	include: z.array(inputIncludeItem397).optional(),
	transaction_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputUpdateBody408,
});
const inputItemsItem409 = z.strictObject({
	quantity: z.int(),
	include_in_totals: z.boolean().optional(),
	price_id: z.string().regex(new RegExp('^pri_[a-z\\d]{26}$')),
});
const inputItemsItem410 = z.strictObject({
	quantity: z.int(),
	include_in_totals: z.boolean().optional(),
	price: inputPrice354,
});
const inputItemsItem411 = z.strictObject({
	quantity: z.int(),
	include_in_totals: z.boolean().optional(),
	price: inputPrice357,
});
const inputItems412 = z.array(
	z.union([inputItemsItem409, inputItemsItem410, inputItemsItem411]),
);
const inputPreviewTransactionCreateBody413 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	currency_code: responseCurrencyCode16.nullable().optional(),
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	discount: inputDiscount401.nullable().optional(),
	ignore_trials: z.boolean().optional(),
	items: inputItems412,
});
const inputPreviewTransactionCreateBody414 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	currency_code: responseCurrencyCode16.nullable().optional(),
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	discount: inputDiscount401.nullable().optional(),
	ignore_trials: z.boolean().optional(),
	items: inputItems412,
	address: inputAddress163,
});
const inputPreviewTransactionCreateBody415 = z.strictObject({
	customer_id: z
		.string()
		.regex(new RegExp('^ctm_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	currency_code: responseCurrencyCode16.nullable().optional(),
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	discount: inputDiscount401.nullable().optional(),
	ignore_trials: z.boolean().optional(),
	items: inputItems412,
	customer_ip_address: z.string(),
});
const inputPreviewTransactionCreateBody416 = z.strictObject({
	currency_code: responseCurrencyCode16.nullable().optional(),
	discount_id: z
		.string()
		.regex(new RegExp('^dsc_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
	discount: inputDiscount401.nullable().optional(),
	ignore_trials: z.boolean().optional(),
	items: inputItems412,
	customer_id: z.string().regex(new RegExp('^ctm_[a-z\\d]{26}$')),
	address_id: z.string().regex(new RegExp('^add_[a-z\\d]{26}$')),
	business_id: z
		.string()
		.regex(new RegExp('^biz_[a-z\\d]{26}$'))
		.nullable()
		.optional(),
});
const inputPreviewTransactionCreateBody417 = z.union([
	inputPreviewTransactionCreateBody413,
	inputPreviewTransactionCreateBody414,
	inputPreviewTransactionCreateBody415,
	inputPreviewTransactionCreateBody416,
]);
const responsePrice418 = responseObject({
	id: z.string().min(1).nullable(),
	product_id: z.string().nullable(),
	description: z.string(),
	type: z.literal(['custom', 'standard']),
	name: z.string().nullable(),
	billing_cycle: responseBillingCycle139.nullable(),
	trial_period: responseTrialPeriod142.nullable(),
	tax_mode: z.literal(['account_setting', 'external', 'internal', 'location']),
	unit_price: responseUnitPrice143,
	unit_price_overrides: z.array(responseUnitPriceOverridesItem144),
	quantity: responseObject({ minimum: z.int(), maximum: z.int() }),
	status: z.literal(['active', 'archived']),
	import_meta: responseImportMeta5.nullable(),
	created_at: z.string(),
	updated_at: z.string(),
});
const responseItemsItem419 = responseObject({
	quantity: z.int(),
	include_in_totals: z.boolean(),
	proration: responseProration17.nullable(),
	price: responsePrice418,
});
const responseData420 = responseObject({
	customer_id: z.string().nullable(),
	address_id: z.string().nullable(),
	business_id: z.string().nullable(),
	currency_code: responseCurrencyCode16,
	discount_id: z.string().nullable(),
	customer_ip_address: z.string().nullable(),
	address: responseAddress166.nullable(),
	ignore_trials: z.boolean(),
	items: z.array(responseItemsItem419),
	details: responseDetails345,
	available_payment_methods: z.array(responseAvailablePaymentMethodsItem170),
});
const responsePreviewTransactionCreateResult421 = responseObject({
	data: responseData420,
	meta: responseObject({ request_id: z.string() }),
});
const args113 = z.strictObject({ body: inputPreviewTransactionCreateBody417 });
const inputBusiness422 = z.strictObject({
	name: z.string().max(1024).optional(),
	tax_identifier: z.string().max(1024).optional(),
});
const inputAddress423 = z.strictObject({
	first_line: z.string().max(1024).optional(),
	second_line: z.string().nullable().optional(),
	city: z.string().max(200).optional(),
	region: z.string().max(200).optional(),
});
const inputReviseBody424 = z.strictObject({
	customer: z
		.strictObject({ name: z.string().max(1024).optional() })
		.optional(),
	business: inputBusiness422.optional(),
	address: inputAddress423.optional(),
});
const responseData425 = responseObject({
	id: z.string().min(1),
	status: responseStatus367,
	customer_id: z.string().nullable(),
	address_id: z.string().nullable(),
	business_id: z.string().nullable(),
	currency_code: responseCurrencyCode16,
	origin: responseOrigin368,
	subscription_id: z.string().nullable(),
	invoice_id: z.string().nullable(),
	invoice_number: z.string().nullable(),
	collection_mode: z.literal(['automatic', 'manual']),
	discount_id: z.string().nullable(),
	billing_details: responseBillingDetails295.nullable(),
	billing_period: responseConsentPeriod302,
	items: z.array(responseItemsItem369),
	details: responseDetails374,
	payments: z.array(responsePaymentsItem379),
	checkout: responseObject({ url: z.string().nullable() }).nullable(),
	created_at: z.string(),
	updated_at: z.string(),
	billed_at: z.string().nullable(),
	revised_at: z.string().nullable(),
});
const responseReviseResult426 = responseObject({
	data: responseData425,
	meta: responseObject({ request_id: z.string() }),
});
const args114 = z.strictObject({
	transaction_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputReviseBody424,
});
const responseStatus427 = z.literal([
	'pending',
	'in_progress',
	'in_review',
	'action_required',
	'completed',
	'failed',
	'canceled',
]);
const responseKey428 = z.literal([
	'account_setup',
	'domain_review',
	'business_identification',
	'identity_verification',
	'final_review',
	'automated_review',
]);
const responseStatus429 = z.literal([
	'pending',
	'in_progress',
	'in_review',
	'action_required',
	'failed',
	'completed',
	'canceled',
]);
const responseStepsItem430 = responseObject({
	id: z.string().min(1),
	key: responseKey428,
	status: responseStatus429,
	expires_at: z.string().nullable(),
	created_at: z.string(),
	updated_at: z.string(),
});
const responseDataItem431 = responseObject({
	id: z.string().min(1),
	status: responseStatus427,
	verification_type: z.literal(['onboarding', 'domain']),
	created_at: z.string(),
	updated_at: z.string(),
	steps: z.array(responseStepsItem430),
});
const responseListResult432 = responseObject({
	data: z.array(responseDataItem431),
	meta: responseMeta8,
});
const args115 = z.strictObject({
	id: z.array(z.string()).optional(),
	after: z.string().optional(),
	per_page: z.int().max(200).optional(),
	verification_type: z.literal(['onboarding', 'domain']).optional(),
	order_by: z.string().optional(),
	'Skip-Count': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseGetResult433 = responseObject({
	data: responseDataItem431,
	meta: responseObject({ request_id: z.string() }),
});
const args116 = z.strictObject({
	verification_id: z
		.string()
		.regex(new RegExp('^slrvrf_[a-z\\d]{26}$'))
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const operations: {
	'account.get': ReturnType<
		typeof operation<typeof args0, typeof responseGetResult2>
	>;
	'account.patch': ReturnType<
		typeof operation<typeof args1, typeof responseGetResult2>
	>;
	'addresses.list': ReturnType<
		typeof operation<typeof args2, typeof responseListResult9>
	>;
	'addresses.create': ReturnType<
		typeof operation<typeof args3, typeof responseCreateResult12>
	>;
	'addresses.get': ReturnType<
		typeof operation<typeof args4, typeof responseCreateResult12>
	>;
	'addresses.update': ReturnType<
		typeof operation<typeof args5, typeof responseCreateResult12>
	>;
	'adjustments.list': ReturnType<
		typeof operation<typeof args6, typeof responseListResult27>
	>;
	'adjustments.create': ReturnType<
		typeof operation<typeof args7, typeof responseCreateResult30>
	>;
	'settings.getBalanceCurrency': ReturnType<
		typeof operation<typeof args0, typeof responseGetBalanceCurrencyResult32>
	>;
	'settings.updateBalanceCurrency': ReturnType<
		typeof operation<typeof args9, typeof responseGetBalanceCurrencyResult32>
	>;
	'businesses.list': ReturnType<
		typeof operation<typeof args2, typeof responseListResult35>
	>;
	'businesses.createBusiness': ReturnType<
		typeof operation<typeof args11, typeof responseCreateBusinessResult38>
	>;
	'businesses.getBusiness': ReturnType<
		typeof operation<typeof args12, typeof responseCreateBusinessResult38>
	>;
	'businesses.updateBusiness': ReturnType<
		typeof operation<typeof args13, typeof responseCreateBusinessResult38>
	>;
	'checkoutDomains.list': ReturnType<
		typeof operation<typeof args14, typeof responseListResult43>
	>;
	'checkoutDomains.get': ReturnType<
		typeof operation<typeof args15, typeof responseGetResult44>
	>;
	'checkoutDomains.delete': ReturnType<
		typeof operation<typeof args15, typeof result16>
	>;
	'checkoutDomains.verifyCheckoutDomainPaymentMethod': ReturnType<
		typeof operation<typeof args17, typeof responseGetResult44>
	>;
	'settings.getCheckoutFeatures': ReturnType<
		typeof operation<typeof args0, typeof responseGetCheckoutFeaturesResult46>
	>;
	'settings.updateCheckoutFeatures': ReturnType<
		typeof operation<typeof args19, typeof responseGetCheckoutFeaturesResult46>
	>;
	'settings.getCheckoutPaymentMethod': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseGetCheckoutPaymentMethodResult49
		>
	>;
	'settings.updateCheckoutPaymentMethod': ReturnType<
		typeof operation<
			typeof args21,
			typeof responseGetCheckoutPaymentMethodResult49
		>
	>;
	'settings.getCheckoutRecovery': ReturnType<
		typeof operation<typeof args0, typeof responseGetCheckoutRecoveryResult52>
	>;
	'settings.updateCheckoutRecovery': ReturnType<
		typeof operation<typeof args23, typeof responseGetCheckoutRecoveryResult52>
	>;
	'settings.getCheckoutStylesOverlay': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseGetCheckoutStylesOverlayResult55
		>
	>;
	'settings.updateCheckoutStylesOverlay': ReturnType<
		typeof operation<
			typeof args25,
			typeof responseGetCheckoutStylesOverlayResult55
		>
	>;
	'settings.getCheckoutUrl': ReturnType<
		typeof operation<typeof args0, typeof responseGetCheckoutUrlResult57>
	>;
	'settings.updateCheckoutUrl': ReturnType<
		typeof operation<typeof args27, typeof responseGetCheckoutUrlResult57>
	>;
	'countries.list': ReturnType<
		typeof operation<typeof args0, typeof responseListResult61>
	>;
	'currencies.list': ReturnType<
		typeof operation<typeof args0, typeof responseListResult63>
	>;
	'settings.getCurrencyConversions': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseGetCurrencyConversionsResult64
		>
	>;
	'settings.updateCurrencyConversions': ReturnType<
		typeof operation<
			typeof args31,
			typeof responseGetCurrencyConversionsResult64
		>
	>;
	'customers.list': ReturnType<
		typeof operation<typeof args32, typeof responseListResult66>
	>;
	'customers.create': ReturnType<
		typeof operation<typeof args33, typeof responseCreateResult68>
	>;
	'customers.get': ReturnType<
		typeof operation<typeof args34, typeof responseCreateResult68>
	>;
	'customers.update': ReturnType<
		typeof operation<typeof args35, typeof responseCreateResult68>
	>;
	'customers.listCreditBalances': ReturnType<
		typeof operation<typeof args36, typeof responseListCreditBalancesResult72>
	>;
	'discountGroups.list': ReturnType<
		typeof operation<typeof args37, typeof responseListResult74>
	>;
	'discountGroups.create': ReturnType<
		typeof operation<typeof args38, typeof responseCreateResult75>
	>;
	'discountGroups.get': ReturnType<
		typeof operation<typeof args39, typeof responseCreateResult75>
	>;
	'discountGroups.update': ReturnType<
		typeof operation<typeof args40, typeof responseCreateResult75>
	>;
	'discounts.list': ReturnType<
		typeof operation<typeof args41, typeof responseListResult78>
	>;
	'discounts.create': ReturnType<
		typeof operation<typeof args42, typeof responseCreateResult81>
	>;
	'discounts.get': ReturnType<
		typeof operation<typeof args43, typeof responseGetResult82>
	>;
	'discounts.update': ReturnType<
		typeof operation<typeof args44, typeof responseCreateResult81>
	>;
	'eventTypes.list': ReturnType<
		typeof operation<typeof args0, typeof responseListResult86>
	>;
	'events.list': ReturnType<
		typeof operation<typeof args46, typeof responseListResult88>
	>;
	'ipAddresses.get': ReturnType<
		typeof operation<typeof args0, typeof responseGetResult89>
	>;
	'metrics.listExploreMetricEntities': ReturnType<
		typeof operation<
			typeof args48,
			typeof responseListExploreMetricEntitiesResult95
		>
	>;
	'metrics.runExploreMetricsQuery': ReturnType<
		typeof operation<typeof args49, typeof result49>
	>;
	'metrics.getMetricsMonthlyRecurringRevenue': ReturnType<
		typeof operation<
			typeof args50,
			typeof responseGetMetricsMonthlyRecurringRevenueResult109
		>
	>;
	'metrics.getMetricsActiveSubscribers': ReturnType<
		typeof operation<
			typeof args50,
			typeof responseGetMetricsActiveSubscribersResult111
		>
	>;
	'metrics.getMetricsMonthlyRecurringRevenueChange': ReturnType<
		typeof operation<
			typeof args50,
			typeof responseGetMetricsMonthlyRecurringRevenueResult109
		>
	>;
	'metrics.getMetricsRevenue': ReturnType<
		typeof operation<typeof args50, typeof responseGetMetricsRevenueResult114>
	>;
	'metrics.getMetricsRefunds': ReturnType<
		typeof operation<
			typeof args50,
			typeof responseGetMetricsMonthlyRecurringRevenueResult109
		>
	>;
	'metrics.getMetricsChargebacks': ReturnType<
		typeof operation<
			typeof args50,
			typeof responseGetMetricsActiveSubscribersResult111
		>
	>;
	'metrics.getMetricsCheckoutConversion': ReturnType<
		typeof operation<
			typeof args50,
			typeof responseGetMetricsCheckoutConversionResult117
		>
	>;
	'notificationSettings.list': ReturnType<
		typeof operation<typeof args57, typeof responseListResult119>
	>;
	'notificationSettings.create': ReturnType<
		typeof operation<typeof args58, typeof createdNotificationSetting>
	>;
	'notificationSettings.get': ReturnType<
		typeof operation<typeof args59, typeof responseCreateResult121>
	>;
	'notificationSettings.update': ReturnType<
		typeof operation<typeof args60, typeof responseCreateResult121>
	>;
	'notificationSettings.delete': ReturnType<
		typeof operation<typeof args59, typeof result16>
	>;
	'notifications.list': ReturnType<
		typeof operation<typeof args62, typeof responseListResult125>
	>;
	'notifications.get': ReturnType<
		typeof operation<typeof args63, typeof responseGetResult126>
	>;
	'notificationLogs.list': ReturnType<
		typeof operation<typeof args64, typeof responseListResult128>
	>;
	'notifications.replay': ReturnType<
		typeof operation<typeof args63, typeof responseReplayResult129>
	>;
	'paymentMethods.listCustomer': ReturnType<
		typeof operation<typeof args66, typeof responseListCustomerResult137>
	>;
	'paymentMethods.getCustomer': ReturnType<
		typeof operation<typeof args67, typeof responseGetCustomerResult138>
	>;
	'paymentMethods.deleteCustomer': ReturnType<
		typeof operation<typeof args67, typeof result16>
	>;
	'prices.list': ReturnType<
		typeof operation<typeof args69, typeof responseListResult148>
	>;
	'prices.create': ReturnType<
		typeof operation<typeof args70, typeof responseCreateResult159>
	>;
	'prices.get': ReturnType<
		typeof operation<typeof args71, typeof responseGetResult160>
	>;
	'prices.update': ReturnType<
		typeof operation<typeof args72, typeof responseCreateResult159>
	>;
	'pricingPreview.previewPrices': ReturnType<
		typeof operation<typeof args73, typeof responsePreviewPricesResult172>
	>;
	'products.list': ReturnType<
		typeof operation<typeof args74, typeof responseListResult174>
	>;
	'products.create': ReturnType<
		typeof operation<typeof args75, typeof responseCreateResult176>
	>;
	'products.get': ReturnType<
		typeof operation<typeof args76, typeof responseGetResult177>
	>;
	'products.update': ReturnType<
		typeof operation<typeof args77, typeof responseCreateResult176>
	>;
	'reports.list': ReturnType<
		typeof operation<typeof args78, typeof responseListResult205>
	>;
	'reports.create': ReturnType<
		typeof operation<typeof args79, typeof responseCreateResult224>
	>;
	'reports.get': ReturnType<
		typeof operation<typeof args80, typeof responseCreateResult224>
	>;
	'apiRoot.get': ReturnType<
		typeof operation<typeof args0, typeof responseGetResult228>
	>;
	'settings.getStatementDescriptor': ReturnType<
		typeof operation<
			typeof args0,
			typeof responseGetStatementDescriptorResult230
		>
	>;
	'settings.updateStatementDescriptor': ReturnType<
		typeof operation<
			typeof args83,
			typeof responseGetStatementDescriptorResult230
		>
	>;
	'simulationTypes.list': ReturnType<
		typeof operation<typeof args0, typeof responseListResult232>
	>;
	'simulations.list': ReturnType<
		typeof operation<typeof args85, typeof responseListResult248>
	>;
	'simulations.create': ReturnType<
		typeof operation<typeof args86, typeof responseCreateResult272>
	>;
	'simulations.get': ReturnType<
		typeof operation<typeof args87, typeof responseCreateResult272>
	>;
	'simulations.update': ReturnType<
		typeof operation<typeof args88, typeof responseCreateResult272>
	>;
	'simulationRuns.list': ReturnType<
		typeof operation<typeof args89, typeof responseListResult278>
	>;
	'simulationRuns.create': ReturnType<
		typeof operation<typeof args87, typeof responseCreateResult281>
	>;
	'simulationRuns.get': ReturnType<
		typeof operation<typeof args91, typeof responseGetResult282>
	>;
	'simulationRunEvents.listSimulationsEvents': ReturnType<
		typeof operation<
			typeof args92,
			typeof responseListSimulationsEventsResult283
		>
	>;
	'simulationRunEvents.getSimulationEvent': ReturnType<
		typeof operation<typeof args93, typeof responseGetSimulationEventResult284>
	>;
	'simulationRunEvents.replay': ReturnType<
		typeof operation<typeof args93, typeof responseGetSimulationEventResult284>
	>;
	'subscriptionHistory.list': ReturnType<
		typeof operation<typeof args95, typeof responseListResult335>
	>;
	'subscriptions.list': ReturnType<
		typeof operation<typeof args96, typeof responseListResult339>
	>;
	'subscriptions.get': ReturnType<
		typeof operation<typeof args97, typeof responseGetResult350>
	>;
	'subscriptions.update': ReturnType<
		typeof operation<typeof args98, typeof responseUpdateResult361>
	>;
	'subscriptions.cancel': ReturnType<
		typeof operation<typeof args99, typeof responseUpdateResult361>
	>;
	'subscriptions.pause': ReturnType<
		typeof operation<typeof args100, typeof responseUpdateResult361>
	>;
	'subscriptions.resume': ReturnType<
		typeof operation<typeof args101, typeof responseUpdateResult361>
	>;
	'subscriptions.activate': ReturnType<
		typeof operation<typeof args102, typeof responseUpdateResult361>
	>;
	'subscriptions.getSubscriptionUpdatePaymentMethodTransaction': ReturnType<
		typeof operation<
			typeof args102,
			typeof responseGetSubscriptionUpdatePaymentMethodTransactionResult383
		>
	>;
	'subscriptions.previewSubscriptionUpdate': ReturnType<
		typeof operation<
			typeof args98,
			typeof responsePreviewSubscriptionUpdateResult387
		>
	>;
	'subscriptions.createSubscriptionCharge': ReturnType<
		typeof operation<typeof args105, typeof responseUpdateResult361>
	>;
	'subscriptions.previewSubscriptionCharge': ReturnType<
		typeof operation<
			typeof args105,
			typeof responsePreviewSubscriptionUpdateResult387
		>
	>;
	'settings.getTax': ReturnType<
		typeof operation<typeof args0, typeof responseGetTaxResult395>
	>;
	'settings.updateTax': ReturnType<
		typeof operation<typeof args108, typeof responseGetTaxResult395>
	>;
	'transactions.list': ReturnType<
		typeof operation<typeof args109, typeof responseListResult400>
	>;
	'transactions.create': ReturnType<
		typeof operation<typeof args110, typeof responseCreateResult407>
	>;
	'transactions.get': ReturnType<
		typeof operation<typeof args111, typeof responseCreateResult407>
	>;
	'transactions.update': ReturnType<
		typeof operation<typeof args112, typeof responseCreateResult407>
	>;
	'transactions.previewTransactionCreate': ReturnType<
		typeof operation<
			typeof args113,
			typeof responsePreviewTransactionCreateResult421
		>
	>;
	'transactions.revise': ReturnType<
		typeof operation<typeof args114, typeof responseReviseResult426>
	>;
	'verifications.list': ReturnType<
		typeof operation<typeof args115, typeof responseListResult432>
	>;
	'verifications.get': ReturnType<
		typeof operation<typeof args116, typeof responseGetResult433>
	>;
} = {
	'account.get': operation(
		'account.get',
		'read',
		'Get account',
		args0,
		responseGetResult2,
		{ path: '/account', method: 'GET', fields: {} },
	),
	'account.patch': operation(
		'account.patch',
		'destructive',
		'Update account',
		args1,
		responseGetResult2,
		{ path: '/account', method: 'PATCH', fields: {} },
	),
	'addresses.list': operation(
		'addresses.list',
		'read',
		'List addresses for a customer',
		args2,
		responseListResult9,
		{
			path: '/customers/{customer_id}/addresses',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				order_by: ['query', 'order_by'],
				status: ['query', 'status'],
				search: ['query', 'search'],
				customer_id: ['path', 'customer_id'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'addresses.create': operation(
		'addresses.create',
		'write',
		'Create an address for a customer',
		args3,
		responseCreateResult12,
		{
			path: '/customers/{customer_id}/addresses',
			method: 'POST',
			fields: { customer_id: ['path', 'customer_id'] },
		},
	),
	'addresses.get': operation(
		'addresses.get',
		'read',
		'Get an address for a customer',
		args4,
		responseCreateResult12,
		{
			path: '/customers/{customer_id}/addresses/{address_id}',
			method: 'GET',
			fields: {
				address_id: ['path', 'address_id'],
				customer_id: ['path', 'customer_id'],
			},
		},
	),
	'addresses.update': operation(
		'addresses.update',
		'write',
		'Update an address for a customer',
		args5,
		responseCreateResult12,
		{
			path: '/customers/{customer_id}/addresses/{address_id}',
			method: 'PATCH',
			fields: {
				address_id: ['path', 'address_id'],
				customer_id: ['path', 'customer_id'],
			},
		},
	),
	'adjustments.list': operation(
		'adjustments.list',
		'read',
		'List adjustments',
		args6,
		responseListResult27,
		{
			path: '/adjustments',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				action: ['query', 'action'],
				customer_id: ['query', 'customer_id'],
				order_by: ['query', 'order_by'],
				per_page: ['query', 'per_page'],
				status: ['query', 'status'],
				subscription_id: ['query', 'subscription_id'],
				transaction_id: ['query', 'transaction_id'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'adjustments.create': operation(
		'adjustments.create',
		'destructive',
		'Create an adjustment',
		args7,
		responseCreateResult30,
		{ path: '/adjustments', method: 'POST', fields: {} },
	),
	'settings.getBalanceCurrency': operation(
		'settings.getBalanceCurrency',
		'read',
		'Get balance currency settings',
		args0,
		responseGetBalanceCurrencyResult32,
		{ path: '/settings/balance-currency', method: 'GET', fields: {} },
	),
	'settings.updateBalanceCurrency': operation(
		'settings.updateBalanceCurrency',
		'destructive',
		'Update balance currency settings',
		args9,
		responseGetBalanceCurrencyResult32,
		{ path: '/settings/balance-currency', method: 'PATCH', fields: {} },
	),
	'businesses.list': operation(
		'businesses.list',
		'read',
		'List businesses for a customer',
		args2,
		responseListResult35,
		{
			path: '/customers/{customer_id}/businesses',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				order_by: ['query', 'order_by'],
				status: ['query', 'status'],
				search: ['query', 'search'],
				customer_id: ['path', 'customer_id'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'businesses.createBusiness': operation(
		'businesses.createBusiness',
		'write',
		'Create a business for a customer',
		args11,
		responseCreateBusinessResult38,
		{
			path: '/customers/{customer_id}/businesses',
			method: 'POST',
			fields: { customer_id: ['path', 'customer_id'] },
		},
	),
	'businesses.getBusiness': operation(
		'businesses.getBusiness',
		'read',
		'Get a business for a customer',
		args12,
		responseCreateBusinessResult38,
		{
			path: '/customers/{customer_id}/businesses/{business_id}',
			method: 'GET',
			fields: {
				business_id: ['path', 'business_id'],
				customer_id: ['path', 'customer_id'],
			},
		},
	),
	'businesses.updateBusiness': operation(
		'businesses.updateBusiness',
		'write',
		'Update a business for a customer',
		args13,
		responseCreateBusinessResult38,
		{
			path: '/customers/{customer_id}/businesses/{business_id}',
			method: 'PATCH',
			fields: {
				business_id: ['path', 'business_id'],
				customer_id: ['path', 'customer_id'],
			},
		},
	),
	'checkoutDomains.list': operation(
		'checkoutDomains.list',
		'read',
		'List checkout domains',
		args14,
		responseListResult43,
		{
			path: '/checkout-domains',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				domain: ['query', 'domain'],
				order_by: ['query', 'order_by'],
				status: ['query', 'status'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'checkoutDomains.get': operation(
		'checkoutDomains.get',
		'read',
		'Get a checkout domain',
		args15,
		responseGetResult44,
		{
			path: '/checkout-domains/{domain_id}',
			method: 'GET',
			fields: { domain_id: ['path', 'domain_id'] },
		},
	),
	'checkoutDomains.delete': operation(
		'checkoutDomains.delete',
		'destructive',
		'Delete a checkout domain',
		args15,
		result16,
		{
			path: '/checkout-domains/{domain_id}',
			method: 'DELETE',
			fields: { domain_id: ['path', 'domain_id'] },
			empty: 204,
		},
	),
	'checkoutDomains.verifyCheckoutDomainPaymentMethod': operation(
		'checkoutDomains.verifyCheckoutDomainPaymentMethod',
		'destructive',
		'Verify a payment method for a checkout domain',
		args17,
		responseGetResult44,
		{
			path: '/checkout-domains/{domain_id}/verify-payment-method',
			method: 'POST',
			fields: { domain_id: ['path', 'domain_id'] },
		},
	),
	'settings.getCheckoutFeatures': operation(
		'settings.getCheckoutFeatures',
		'read',
		'Get checkout feature settings',
		args0,
		responseGetCheckoutFeaturesResult46,
		{ path: '/settings/checkout-features', method: 'GET', fields: {} },
	),
	'settings.updateCheckoutFeatures': operation(
		'settings.updateCheckoutFeatures',
		'destructive',
		'Update checkout feature settings',
		args19,
		responseGetCheckoutFeaturesResult46,
		{ path: '/settings/checkout-features', method: 'PATCH', fields: {} },
	),
	'settings.getCheckoutPaymentMethod': operation(
		'settings.getCheckoutPaymentMethod',
		'read',
		'Get checkout payment method settings',
		args0,
		responseGetCheckoutPaymentMethodResult49,
		{ path: '/settings/checkout-payment-methods', method: 'GET', fields: {} },
	),
	'settings.updateCheckoutPaymentMethod': operation(
		'settings.updateCheckoutPaymentMethod',
		'destructive',
		'Update checkout payment method settings',
		args21,
		responseGetCheckoutPaymentMethodResult49,
		{ path: '/settings/checkout-payment-methods', method: 'PATCH', fields: {} },
	),
	'settings.getCheckoutRecovery': operation(
		'settings.getCheckoutRecovery',
		'read',
		'Get checkout recovery settings',
		args0,
		responseGetCheckoutRecoveryResult52,
		{ path: '/settings/checkout-recovery', method: 'GET', fields: {} },
	),
	'settings.updateCheckoutRecovery': operation(
		'settings.updateCheckoutRecovery',
		'destructive',
		'Update checkout recovery settings',
		args23,
		responseGetCheckoutRecoveryResult52,
		{ path: '/settings/checkout-recovery', method: 'PATCH', fields: {} },
	),
	'settings.getCheckoutStylesOverlay': operation(
		'settings.getCheckoutStylesOverlay',
		'read',
		'Get overlay checkout style settings',
		args0,
		responseGetCheckoutStylesOverlayResult55,
		{ path: '/settings/checkout-styles-overlay', method: 'GET', fields: {} },
	),
	'settings.updateCheckoutStylesOverlay': operation(
		'settings.updateCheckoutStylesOverlay',
		'destructive',
		'Update overlay checkout style settings',
		args25,
		responseGetCheckoutStylesOverlayResult55,
		{ path: '/settings/checkout-styles-overlay', method: 'PATCH', fields: {} },
	),
	'settings.getCheckoutUrl': operation(
		'settings.getCheckoutUrl',
		'read',
		'Get checkout URL settings',
		args0,
		responseGetCheckoutUrlResult57,
		{ path: '/settings/checkout-url', method: 'GET', fields: {} },
	),
	'settings.updateCheckoutUrl': operation(
		'settings.updateCheckoutUrl',
		'destructive',
		'Update checkout URL settings',
		args27,
		responseGetCheckoutUrlResult57,
		{ path: '/settings/checkout-url', method: 'PATCH', fields: {} },
	),
	'countries.list': operation(
		'countries.list',
		'read',
		'List Paddle countries',
		args0,
		responseListResult61,
		{ path: '/countries', method: 'GET', fields: {} },
	),
	'currencies.list': operation(
		'currencies.list',
		'read',
		'List Paddle currencies',
		args0,
		responseListResult63,
		{ path: '/currencies', method: 'GET', fields: {} },
	),
	'settings.getCurrencyConversions': operation(
		'settings.getCurrencyConversions',
		'read',
		'Get currency conversion settings',
		args0,
		responseGetCurrencyConversionsResult64,
		{ path: '/settings/currency-conversions', method: 'GET', fields: {} },
	),
	'settings.updateCurrencyConversions': operation(
		'settings.updateCurrencyConversions',
		'destructive',
		'Update currency conversion settings',
		args31,
		responseGetCurrencyConversionsResult64,
		{ path: '/settings/currency-conversions', method: 'PATCH', fields: {} },
	),
	'customers.list': operation(
		'customers.list',
		'read',
		'List customers',
		args32,
		responseListResult66,
		{
			path: '/customers',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				email: ['query', 'email'],
				order_by: ['query', 'order_by'],
				status: ['query', 'status'],
				search: ['query', 'search'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'customers.create': operation(
		'customers.create',
		'write',
		'Create a customer',
		args33,
		responseCreateResult68,
		{ path: '/customers', method: 'POST', fields: {} },
	),
	'customers.get': operation(
		'customers.get',
		'read',
		'Get a customer',
		args34,
		responseCreateResult68,
		{
			path: '/customers/{customer_id}',
			method: 'GET',
			fields: { customer_id: ['path', 'customer_id'] },
		},
	),
	'customers.update': operation(
		'customers.update',
		'write',
		'Update a customer',
		args35,
		responseCreateResult68,
		{
			path: '/customers/{customer_id}',
			method: 'PATCH',
			fields: { customer_id: ['path', 'customer_id'] },
		},
	),
	'customers.listCreditBalances': operation(
		'customers.listCreditBalances',
		'read',
		'List credit balances for a customer',
		args36,
		responseListCreditBalancesResult72,
		{
			path: '/customers/{customer_id}/credit-balances',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				currency_code: ['query', 'currency_code'],
			},
		},
	),
	'discountGroups.list': operation(
		'discountGroups.list',
		'read',
		'List discount groups',
		args37,
		responseListResult74,
		{
			path: '/discount-groups',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				order_by: ['query', 'order_by'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'discountGroups.create': operation(
		'discountGroups.create',
		'write',
		'Create a discount group',
		args38,
		responseCreateResult75,
		{ path: '/discount-groups', method: 'POST', fields: {} },
	),
	'discountGroups.get': operation(
		'discountGroups.get',
		'read',
		'Get a discount group',
		args39,
		responseCreateResult75,
		{
			path: '/discount-groups/{discount_group_id}',
			method: 'GET',
			fields: { discount_group_id: ['path', 'discount_group_id'] },
		},
	),
	'discountGroups.update': operation(
		'discountGroups.update',
		'destructive',
		'Update a discount group',
		args40,
		responseCreateResult75,
		{
			path: '/discount-groups/{discount_group_id}',
			method: 'PATCH',
			fields: { discount_group_id: ['path', 'discount_group_id'] },
		},
	),
	'discounts.list': operation(
		'discounts.list',
		'read',
		'List discounts',
		args41,
		responseListResult78,
		{
			path: '/discounts',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				include: ['query', 'include'],
				code: ['query', 'code'],
				order_by: ['query', 'order_by'],
				status: ['query', 'status'],
				mode: ['query', 'mode'],
				discount_group_id: ['query', 'discount_group_id'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'discounts.create': operation(
		'discounts.create',
		'write',
		'Create a discount',
		args42,
		responseCreateResult81,
		{ path: '/discounts', method: 'POST', fields: {} },
	),
	'discounts.get': operation(
		'discounts.get',
		'read',
		'Get a discount',
		args43,
		responseGetResult82,
		{
			path: '/discounts/{discount_id}',
			method: 'GET',
			fields: {
				include: ['query', 'include'],
				discount_id: ['path', 'discount_id'],
			},
		},
	),
	'discounts.update': operation(
		'discounts.update',
		'destructive',
		'Update a discount',
		args44,
		responseCreateResult81,
		{
			path: '/discounts/{discount_id}',
			method: 'PATCH',
			fields: { discount_id: ['path', 'discount_id'] },
		},
	),
	'eventTypes.list': operation(
		'eventTypes.list',
		'read',
		'List events types',
		args0,
		responseListResult86,
		{ path: '/event-types', method: 'GET', fields: {} },
	),
	'events.list': operation(
		'events.list',
		'read',
		'List events',
		args46,
		responseListResult88,
		{
			path: '/events',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				order_by: ['query', 'order_by'],
				event_type: ['query', 'event_type'],
				filter: ['query', 'filter'],
				to: ['query', 'to'],
				from: ['query', 'from'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'ipAddresses.get': operation(
		'ipAddresses.get',
		'read',
		'Get Paddle IP addresses',
		args0,
		responseGetResult89,
		{ path: '/ips', method: 'GET', fields: {} },
	),
	'metrics.listExploreMetricEntities': operation(
		'metrics.listExploreMetricEntities',
		'read',
		'List Explore metric entities',
		args48,
		responseListExploreMetricEntitiesResult95,
		{
			path: '/metrics/explore/entities',
			method: 'GET',
			fields: { entity: ['query', 'entity'] },
		},
	),
	'metrics.runExploreMetricsQuery': operation(
		'metrics.runExploreMetricsQuery',
		'read',
		'Run an Explore metrics query',
		args49,
		result49,
		{
			path: '/metrics/explore',
			method: 'POST',
			fields: { after: ['query', 'after'] },
		},
	),
	'metrics.getMetricsMonthlyRecurringRevenue': operation(
		'metrics.getMetricsMonthlyRecurringRevenue',
		'read',
		'Get MRR (monthly recurring revenue) metrics',
		args50,
		responseGetMetricsMonthlyRecurringRevenueResult109,
		{
			path: '/metrics/monthly-recurring-revenue',
			method: 'GET',
			fields: { from: ['query', 'from'], to: ['query', 'to'] },
		},
	),
	'metrics.getMetricsActiveSubscribers': operation(
		'metrics.getMetricsActiveSubscribers',
		'read',
		'Get active subscribers metrics',
		args50,
		responseGetMetricsActiveSubscribersResult111,
		{
			path: '/metrics/active-subscribers',
			method: 'GET',
			fields: { from: ['query', 'from'], to: ['query', 'to'] },
		},
	),
	'metrics.getMetricsMonthlyRecurringRevenueChange': operation(
		'metrics.getMetricsMonthlyRecurringRevenueChange',
		'read',
		'Get MRR change (monthly recurring revenue change) metrics',
		args50,
		responseGetMetricsMonthlyRecurringRevenueResult109,
		{
			path: '/metrics/monthly-recurring-revenue-change',
			method: 'GET',
			fields: { from: ['query', 'from'], to: ['query', 'to'] },
		},
	),
	'metrics.getMetricsRevenue': operation(
		'metrics.getMetricsRevenue',
		'read',
		'Get net revenue metrics',
		args50,
		responseGetMetricsRevenueResult114,
		{
			path: '/metrics/revenue',
			method: 'GET',
			fields: { from: ['query', 'from'], to: ['query', 'to'] },
		},
	),
	'metrics.getMetricsRefunds': operation(
		'metrics.getMetricsRefunds',
		'read',
		'Get refund metrics',
		args50,
		responseGetMetricsMonthlyRecurringRevenueResult109,
		{
			path: '/metrics/refunds',
			method: 'GET',
			fields: { from: ['query', 'from'], to: ['query', 'to'] },
		},
	),
	'metrics.getMetricsChargebacks': operation(
		'metrics.getMetricsChargebacks',
		'read',
		'Get chargeback metrics',
		args50,
		responseGetMetricsActiveSubscribersResult111,
		{
			path: '/metrics/chargebacks',
			method: 'GET',
			fields: { from: ['query', 'from'], to: ['query', 'to'] },
		},
	),
	'metrics.getMetricsCheckoutConversion': operation(
		'metrics.getMetricsCheckoutConversion',
		'read',
		'Get checkout conversion metrics',
		args50,
		responseGetMetricsCheckoutConversionResult117,
		{
			path: '/metrics/checkout-conversion',
			method: 'GET',
			fields: { from: ['query', 'from'], to: ['query', 'to'] },
		},
	),
	'notificationSettings.list': operation(
		'notificationSettings.list',
		'read',
		'List notification settings',
		args57,
		responseListResult119,
		{
			path: '/notification-settings',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				order_by: ['query', 'order_by'],
				active: ['query', 'active'],
				traffic_source: ['query', 'traffic_source'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'notificationSettings.create': operation(
		'notificationSettings.create',
		'destructive',
		'Create a notification setting',
		args58,
		createdNotificationSetting,
		{ path: '/notification-settings', method: 'POST', fields: {} },
	),
	'notificationSettings.get': operation(
		'notificationSettings.get',
		'read',
		'Get a notification setting',
		args59,
		responseCreateResult121,
		{
			path: '/notification-settings/{notification_setting_id}',
			method: 'GET',
			fields: { notification_setting_id: ['path', 'notification_setting_id'] },
		},
	),
	'notificationSettings.update': operation(
		'notificationSettings.update',
		'destructive',
		'Update a notification setting',
		args60,
		responseCreateResult121,
		{
			path: '/notification-settings/{notification_setting_id}',
			method: 'PATCH',
			fields: { notification_setting_id: ['path', 'notification_setting_id'] },
		},
	),
	'notificationSettings.delete': operation(
		'notificationSettings.delete',
		'destructive',
		'Delete a notification setting',
		args59,
		result16,
		{
			path: '/notification-settings/{notification_setting_id}',
			method: 'DELETE',
			fields: { notification_setting_id: ['path', 'notification_setting_id'] },
			empty: 204,
		},
	),
	'notifications.list': operation(
		'notifications.list',
		'read',
		'List notifications',
		args62,
		responseListResult125,
		{
			path: '/notifications',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				notification_setting_id: ['query', 'notification_setting_id'],
				order_by: ['query', 'order_by'],
				search: ['query', 'search'],
				status: ['query', 'status'],
				filter: ['query', 'filter'],
				to: ['query', 'to'],
				from: ['query', 'from'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'notifications.get': operation(
		'notifications.get',
		'read',
		'Get a notification',
		args63,
		responseGetResult126,
		{
			path: '/notifications/{notification_id}',
			method: 'GET',
			fields: { notification_id: ['path', 'notification_id'] },
		},
	),
	'notificationLogs.list': operation(
		'notificationLogs.list',
		'read',
		'List logs for a notification',
		args64,
		responseListResult128,
		{
			path: '/notifications/{notification_id}/logs',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				notification_id: ['path', 'notification_id'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'notifications.replay': operation(
		'notifications.replay',
		'destructive',
		'Replay a notification',
		args63,
		responseReplayResult129,
		{
			path: '/notifications/{notification_id}/replay',
			method: 'POST',
			fields: { notification_id: ['path', 'notification_id'] },
		},
	),
	'paymentMethods.listCustomer': operation(
		'paymentMethods.listCustomer',
		'read',
		'List payment methods for a customer',
		args66,
		responseListCustomerResult137,
		{
			path: '/customers/{customer_id}/payment-methods',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				address_id: ['query', 'address_id'],
				order_by: ['query', 'order_by'],
				supports_checkout: ['query', 'supports_checkout'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'paymentMethods.getCustomer': operation(
		'paymentMethods.getCustomer',
		'read',
		'Get a payment method for a customer',
		args67,
		responseGetCustomerResult138,
		{
			path: '/customers/{customer_id}/payment-methods/{payment_method_id}',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				payment_method_id: ['path', 'payment_method_id'],
			},
		},
	),
	'paymentMethods.deleteCustomer': operation(
		'paymentMethods.deleteCustomer',
		'destructive',
		'Delete a payment method for a customer',
		args67,
		result16,
		{
			path: '/customers/{customer_id}/payment-methods/{payment_method_id}',
			method: 'DELETE',
			fields: {
				customer_id: ['path', 'customer_id'],
				payment_method_id: ['path', 'payment_method_id'],
			},
			empty: 204,
		},
	),
	'prices.list': operation(
		'prices.list',
		'read',
		'List prices',
		args69,
		responseListResult148,
		{
			path: '/prices',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				include: ['query', 'include'],
				order_by: ['query', 'order_by'],
				product_id: ['query', 'product_id'],
				status: ['query', 'status'],
				recurring: ['query', 'recurring'],
				'billing_cycle.interval': ['query', 'billing_cycle.interval'],
				'billing_cycle.frequency': ['query', 'billing_cycle.frequency'],
				type: ['query', 'type'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'prices.create': operation(
		'prices.create',
		'write',
		'Create a price',
		args70,
		responseCreateResult159,
		{ path: '/prices', method: 'POST', fields: {} },
	),
	'prices.get': operation(
		'prices.get',
		'read',
		'Get a price',
		args71,
		responseGetResult160,
		{
			path: '/prices/{price_id}',
			method: 'GET',
			fields: { include: ['query', 'include'], price_id: ['path', 'price_id'] },
		},
	),
	'prices.update': operation(
		'prices.update',
		'destructive',
		'Update a price',
		args72,
		responseCreateResult159,
		{
			path: '/prices/{price_id}',
			method: 'PATCH',
			fields: { price_id: ['path', 'price_id'] },
		},
	),
	'pricingPreview.previewPrices': operation(
		'pricingPreview.previewPrices',
		'read',
		'Preview prices',
		args73,
		responsePreviewPricesResult172,
		{ path: '/pricing-preview', method: 'POST', fields: {} },
	),
	'products.list': operation(
		'products.list',
		'read',
		'List products',
		args74,
		responseListResult174,
		{
			path: '/products',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				include: ['query', 'include'],
				order_by: ['query', 'order_by'],
				status: ['query', 'status'],
				tax_category: ['query', 'tax_category'],
				type: ['query', 'type'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'products.create': operation(
		'products.create',
		'write',
		'Create a product',
		args75,
		responseCreateResult176,
		{ path: '/products', method: 'POST', fields: {} },
	),
	'products.get': operation(
		'products.get',
		'read',
		'Get a product',
		args76,
		responseGetResult177,
		{
			path: '/products/{product_id}',
			method: 'GET',
			fields: {
				include: ['query', 'include'],
				product_id: ['path', 'product_id'],
			},
		},
	),
	'products.update': operation(
		'products.update',
		'destructive',
		'Update a product',
		args77,
		responseCreateResult176,
		{
			path: '/products/{product_id}',
			method: 'PATCH',
			fields: { product_id: ['path', 'product_id'] },
		},
	),
	'reports.list': operation(
		'reports.list',
		'read',
		'List reports',
		args78,
		responseListResult205,
		{
			path: '/reports',
			method: 'GET',
			fields: {
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				order_by: ['query', 'order_by'],
				status: ['query', 'status'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'reports.create': operation(
		'reports.create',
		'destructive',
		'Create a report',
		args79,
		responseCreateResult224,
		{ path: '/reports', method: 'POST', fields: {} },
	),
	'reports.get': operation(
		'reports.get',
		'read',
		'Get a report',
		args80,
		responseCreateResult224,
		{
			path: '/reports/{report_id}',
			method: 'GET',
			fields: { report_id: ['path', 'report_id'] },
		},
	),
	'apiRoot.get': operation(
		'apiRoot.get',
		'read',
		'Get API root',
		args0,
		responseGetResult228,
		{ path: '/', method: 'GET', fields: {} },
	),
	'settings.getStatementDescriptor': operation(
		'settings.getStatementDescriptor',
		'read',
		'Get statement descriptor settings',
		args0,
		responseGetStatementDescriptorResult230,
		{ path: '/settings/statement-descriptor', method: 'GET', fields: {} },
	),
	'settings.updateStatementDescriptor': operation(
		'settings.updateStatementDescriptor',
		'destructive',
		'Update statement descriptor settings',
		args83,
		responseGetStatementDescriptorResult230,
		{ path: '/settings/statement-descriptor', method: 'PATCH', fields: {} },
	),
	'simulationTypes.list': operation(
		'simulationTypes.list',
		'read',
		'List simulation types',
		args0,
		responseListResult232,
		{ path: '/simulation-types', method: 'GET', fields: {} },
	),
	'simulations.list': operation(
		'simulations.list',
		'read',
		'List simulations',
		args85,
		responseListResult248,
		{
			path: '/simulations',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				notification_setting_id: ['query', 'notification_setting_id'],
				order_by: ['query', 'order_by'],
				status: ['query', 'status'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'simulations.create': operation(
		'simulations.create',
		'write',
		'Create a simulation',
		args86,
		responseCreateResult272,
		{ path: '/simulations', method: 'POST', fields: {} },
	),
	'simulations.get': operation(
		'simulations.get',
		'read',
		'Get a simulation',
		args87,
		responseCreateResult272,
		{
			path: '/simulations/{simulation_id}',
			method: 'GET',
			fields: { simulation_id: ['path', 'simulation_id'] },
		},
	),
	'simulations.update': operation(
		'simulations.update',
		'write',
		'Update a simulation',
		args88,
		responseCreateResult272,
		{
			path: '/simulations/{simulation_id}',
			method: 'PATCH',
			fields: { simulation_id: ['path', 'simulation_id'] },
		},
	),
	'simulationRuns.list': operation(
		'simulationRuns.list',
		'read',
		'List runs for a simulation',
		args89,
		responseListResult278,
		{
			path: '/simulations/{simulation_id}/runs',
			method: 'GET',
			fields: {
				simulation_id: ['path', 'simulation_id'],
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				include: ['query', 'include'],
				order_by: ['query', 'order_by'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'simulationRuns.create': operation(
		'simulationRuns.create',
		'destructive',
		'Create a run for a simulation',
		args87,
		responseCreateResult281,
		{
			path: '/simulations/{simulation_id}/runs',
			method: 'POST',
			fields: { simulation_id: ['path', 'simulation_id'] },
		},
	),
	'simulationRuns.get': operation(
		'simulationRuns.get',
		'read',
		'Get a run for a simulation',
		args91,
		responseGetResult282,
		{
			path: '/simulations/{simulation_id}/runs/{simulation_run_id}',
			method: 'GET',
			fields: {
				simulation_id: ['path', 'simulation_id'],
				simulation_run_id: ['path', 'simulation_run_id'],
				include: ['query', 'include'],
			},
		},
	),
	'simulationRunEvents.listSimulationsEvents': operation(
		'simulationRunEvents.listSimulationsEvents',
		'read',
		'List events for a simulation run',
		args92,
		responseListSimulationsEventsResult283,
		{
			path: '/simulations/{simulation_id}/runs/{simulation_run_id}/events',
			method: 'GET',
			fields: {
				simulation_id: ['path', 'simulation_id'],
				simulation_run_id: ['path', 'simulation_run_id'],
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				order_by: ['query', 'order_by'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'simulationRunEvents.getSimulationEvent': operation(
		'simulationRunEvents.getSimulationEvent',
		'read',
		'Get an event for a simulation run',
		args93,
		responseGetSimulationEventResult284,
		{
			path: '/simulations/{simulation_id}/runs/{simulation_run_id}/events/{simulation_event_id}',
			method: 'GET',
			fields: {
				simulation_id: ['path', 'simulation_id'],
				simulation_run_id: ['path', 'simulation_run_id'],
				simulation_event_id: ['path', 'simulation_event_id'],
			},
		},
	),
	'simulationRunEvents.replay': operation(
		'simulationRunEvents.replay',
		'destructive',
		'Replay an event for a simulation run',
		args93,
		responseGetSimulationEventResult284,
		{
			path: '/simulations/{simulation_id}/runs/{simulation_run_id}/events/{simulation_event_id}/replay',
			method: 'POST',
			fields: {
				simulation_id: ['path', 'simulation_id'],
				simulation_run_id: ['path', 'simulation_run_id'],
				simulation_event_id: ['path', 'simulation_event_id'],
			},
		},
	),
	'subscriptionHistory.list': operation(
		'subscriptionHistory.list',
		'read',
		'List history for a subscription',
		args95,
		responseListResult335,
		{
			path: '/subscriptions/{subscription_id}/history',
			method: 'GET',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				action: ['query', 'action'],
				source: ['query', 'source'],
				actor_type: ['query', 'actor_type'],
				actor_id: ['query', 'actor_id'],
				reason: ['query', 'reason'],
				occurred_at: ['query', 'occurred_at'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				order_by: ['query', 'order_by'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'subscriptions.list': operation(
		'subscriptions.list',
		'read',
		'List subscriptions',
		args96,
		responseListResult339,
		{
			path: '/subscriptions',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				address_id: ['query', 'address_id'],
				collection_mode: ['query', 'collection_mode'],
				customer_id: ['query', 'customer_id'],
				order_by: ['query', 'order_by'],
				price_id: ['query', 'price_id'],
				scheduled_change_action: ['query', 'scheduled_change_action'],
				next_billed_at: ['query', 'next_billed_at'],
				status: ['query', 'status'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'subscriptions.get': operation(
		'subscriptions.get',
		'read',
		'Get a subscription',
		args97,
		responseGetResult350,
		{
			path: '/subscriptions/{subscription_id}',
			method: 'GET',
			fields: {
				include: ['query', 'include'],
				subscription_id: ['path', 'subscription_id'],
			},
		},
	),
	'subscriptions.update': operation(
		'subscriptions.update',
		'destructive',
		'Update a subscription',
		args98,
		responseUpdateResult361,
		{
			path: '/subscriptions/{subscription_id}',
			method: 'PATCH',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscriptions.cancel': operation(
		'subscriptions.cancel',
		'destructive',
		'Cancel a subscription',
		args99,
		responseUpdateResult361,
		{
			path: '/subscriptions/{subscription_id}/cancel',
			method: 'POST',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscriptions.pause': operation(
		'subscriptions.pause',
		'destructive',
		'Pause a subscription',
		args100,
		responseUpdateResult361,
		{
			path: '/subscriptions/{subscription_id}/pause',
			method: 'POST',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscriptions.resume': operation(
		'subscriptions.resume',
		'destructive',
		'Resume a paused subscription',
		args101,
		responseUpdateResult361,
		{
			path: '/subscriptions/{subscription_id}/resume',
			method: 'POST',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscriptions.activate': operation(
		'subscriptions.activate',
		'destructive',
		'Activate a trialing subscription',
		args102,
		responseUpdateResult361,
		{
			path: '/subscriptions/{subscription_id}/activate',
			method: 'POST',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscriptions.getSubscriptionUpdatePaymentMethodTransaction': operation(
		'subscriptions.getSubscriptionUpdatePaymentMethodTransaction',
		'destructive',
		'Get a transaction to update payment method',
		args102,
		responseGetSubscriptionUpdatePaymentMethodTransactionResult383,
		{
			path: '/subscriptions/{subscription_id}/update-payment-method-transaction',
			method: 'GET',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscriptions.previewSubscriptionUpdate': operation(
		'subscriptions.previewSubscriptionUpdate',
		'read',
		'Preview an update to a subscription',
		args98,
		responsePreviewSubscriptionUpdateResult387,
		{
			path: '/subscriptions/{subscription_id}/preview',
			method: 'PATCH',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscriptions.createSubscriptionCharge': operation(
		'subscriptions.createSubscriptionCharge',
		'destructive',
		'Create a one-time charge for a subscription',
		args105,
		responseUpdateResult361,
		{
			path: '/subscriptions/{subscription_id}/charge',
			method: 'POST',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscriptions.previewSubscriptionCharge': operation(
		'subscriptions.previewSubscriptionCharge',
		'read',
		'Preview a one-time charge for a subscription',
		args105,
		responsePreviewSubscriptionUpdateResult387,
		{
			path: '/subscriptions/{subscription_id}/charge/preview',
			method: 'POST',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'settings.getTax': operation(
		'settings.getTax',
		'read',
		'Get tax settings',
		args0,
		responseGetTaxResult395,
		{ path: '/settings/tax', method: 'GET', fields: {} },
	),
	'settings.updateTax': operation(
		'settings.updateTax',
		'destructive',
		'Update tax settings',
		args108,
		responseGetTaxResult395,
		{ path: '/settings/tax', method: 'PATCH', fields: {} },
	),
	'transactions.list': operation(
		'transactions.list',
		'read',
		'List transactions',
		args109,
		responseListResult400,
		{
			path: '/transactions',
			method: 'GET',
			fields: {
				include: ['query', 'include'],
				id: ['query', 'id'],
				after: ['query', 'after'],
				billed_at: ['query', 'billed_at'],
				collection_mode: ['query', 'collection_mode'],
				created_at: ['query', 'created_at'],
				customer_id: ['query', 'customer_id'],
				invoice_number: ['query', 'invoice_number'],
				origin: ['query', 'origin'],
				order_by: ['query', 'order_by'],
				status: ['query', 'status'],
				subscription_id: ['query', 'subscription_id'],
				per_page: ['query', 'per_page'],
				updated_at: ['query', 'updated_at'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'transactions.create': operation(
		'transactions.create',
		'destructive',
		'Create a transaction',
		args110,
		responseCreateResult407,
		{
			path: '/transactions',
			method: 'POST',
			fields: { include: ['query', 'include'] },
		},
	),
	'transactions.get': operation(
		'transactions.get',
		'read',
		'Get a transaction',
		args111,
		responseCreateResult407,
		{
			path: '/transactions/{transaction_id}',
			method: 'GET',
			fields: {
				include: ['query', 'include'],
				transaction_id: ['path', 'transaction_id'],
			},
		},
	),
	'transactions.update': operation(
		'transactions.update',
		'destructive',
		'Update a transaction',
		args112,
		responseCreateResult407,
		{
			path: '/transactions/{transaction_id}',
			method: 'PATCH',
			fields: {
				include: ['query', 'include'],
				transaction_id: ['path', 'transaction_id'],
			},
		},
	),
	'transactions.previewTransactionCreate': operation(
		'transactions.previewTransactionCreate',
		'read',
		'Preview a transaction',
		args113,
		responsePreviewTransactionCreateResult421,
		{ path: '/transactions/preview', method: 'POST', fields: {} },
	),
	'transactions.revise': operation(
		'transactions.revise',
		'destructive',
		'Revise customer information on a billed or completed transaction',
		args114,
		responseReviseResult426,
		{
			path: '/transactions/{transaction_id}/revise',
			method: 'POST',
			fields: { transaction_id: ['path', 'transaction_id'] },
		},
	),
	'verifications.list': operation(
		'verifications.list',
		'read',
		'List verifications',
		args115,
		responseListResult432,
		{
			path: '/verifications',
			method: 'GET',
			fields: {
				id: ['query', 'id'],
				after: ['query', 'after'],
				per_page: ['query', 'per_page'],
				verification_type: ['query', 'verification_type'],
				order_by: ['query', 'order_by'],
				'Skip-Count': ['header', 'Skip-Count'],
			},
		},
	),
	'verifications.get': operation(
		'verifications.get',
		'read',
		'Get a verification',
		args116,
		responseGetResult433,
		{
			path: '/verifications/{verification_id}',
			method: 'GET',
			fields: { verification_id: ['path', 'verification_id'] },
		},
	),
} as const;
export const paddleEndpoints = {
	account: {
		get: operations['account.get'].endpoint,
		patch: operations['account.patch'].endpoint,
	},
	addresses: {
		list: operations['addresses.list'].endpoint,
		create: operations['addresses.create'].endpoint,
		get: operations['addresses.get'].endpoint,
		update: operations['addresses.update'].endpoint,
	},
	adjustments: {
		list: operations['adjustments.list'].endpoint,
		create: operations['adjustments.create'].endpoint,
	},
	settings: {
		getBalanceCurrency: operations['settings.getBalanceCurrency'].endpoint,
		updateBalanceCurrency:
			operations['settings.updateBalanceCurrency'].endpoint,
		getCheckoutFeatures: operations['settings.getCheckoutFeatures'].endpoint,
		updateCheckoutFeatures:
			operations['settings.updateCheckoutFeatures'].endpoint,
		getCheckoutPaymentMethod:
			operations['settings.getCheckoutPaymentMethod'].endpoint,
		updateCheckoutPaymentMethod:
			operations['settings.updateCheckoutPaymentMethod'].endpoint,
		getCheckoutRecovery: operations['settings.getCheckoutRecovery'].endpoint,
		updateCheckoutRecovery:
			operations['settings.updateCheckoutRecovery'].endpoint,
		getCheckoutStylesOverlay:
			operations['settings.getCheckoutStylesOverlay'].endpoint,
		updateCheckoutStylesOverlay:
			operations['settings.updateCheckoutStylesOverlay'].endpoint,
		getCheckoutUrl: operations['settings.getCheckoutUrl'].endpoint,
		updateCheckoutUrl: operations['settings.updateCheckoutUrl'].endpoint,
		getCurrencyConversions:
			operations['settings.getCurrencyConversions'].endpoint,
		updateCurrencyConversions:
			operations['settings.updateCurrencyConversions'].endpoint,
		getStatementDescriptor:
			operations['settings.getStatementDescriptor'].endpoint,
		updateStatementDescriptor:
			operations['settings.updateStatementDescriptor'].endpoint,
		getTax: operations['settings.getTax'].endpoint,
		updateTax: operations['settings.updateTax'].endpoint,
	},
	businesses: {
		list: operations['businesses.list'].endpoint,
		createBusiness: operations['businesses.createBusiness'].endpoint,
		getBusiness: operations['businesses.getBusiness'].endpoint,
		updateBusiness: operations['businesses.updateBusiness'].endpoint,
	},
	checkoutDomains: {
		list: operations['checkoutDomains.list'].endpoint,
		get: operations['checkoutDomains.get'].endpoint,
		delete: operations['checkoutDomains.delete'].endpoint,
		verifyCheckoutDomainPaymentMethod:
			operations['checkoutDomains.verifyCheckoutDomainPaymentMethod'].endpoint,
	},
	countries: { list: operations['countries.list'].endpoint },
	currencies: { list: operations['currencies.list'].endpoint },
	customers: {
		list: operations['customers.list'].endpoint,
		create: operations['customers.create'].endpoint,
		get: operations['customers.get'].endpoint,
		update: operations['customers.update'].endpoint,
		listCreditBalances: operations['customers.listCreditBalances'].endpoint,
	},
	discountGroups: {
		list: operations['discountGroups.list'].endpoint,
		create: operations['discountGroups.create'].endpoint,
		get: operations['discountGroups.get'].endpoint,
		update: operations['discountGroups.update'].endpoint,
	},
	discounts: {
		list: operations['discounts.list'].endpoint,
		create: operations['discounts.create'].endpoint,
		get: operations['discounts.get'].endpoint,
		update: operations['discounts.update'].endpoint,
	},
	eventTypes: { list: operations['eventTypes.list'].endpoint },
	events: { list: operations['events.list'].endpoint },
	ipAddresses: { get: operations['ipAddresses.get'].endpoint },
	metrics: {
		listExploreMetricEntities:
			operations['metrics.listExploreMetricEntities'].endpoint,
		runExploreMetricsQuery:
			operations['metrics.runExploreMetricsQuery'].endpoint,
		getMetricsMonthlyRecurringRevenue:
			operations['metrics.getMetricsMonthlyRecurringRevenue'].endpoint,
		getMetricsActiveSubscribers:
			operations['metrics.getMetricsActiveSubscribers'].endpoint,
		getMetricsMonthlyRecurringRevenueChange:
			operations['metrics.getMetricsMonthlyRecurringRevenueChange'].endpoint,
		getMetricsRevenue: operations['metrics.getMetricsRevenue'].endpoint,
		getMetricsRefunds: operations['metrics.getMetricsRefunds'].endpoint,
		getMetricsChargebacks: operations['metrics.getMetricsChargebacks'].endpoint,
		getMetricsCheckoutConversion:
			operations['metrics.getMetricsCheckoutConversion'].endpoint,
	},
	notificationSettings: {
		list: operations['notificationSettings.list'].endpoint,
		create: operations['notificationSettings.create'].endpoint,
		get: operations['notificationSettings.get'].endpoint,
		update: operations['notificationSettings.update'].endpoint,
		delete: operations['notificationSettings.delete'].endpoint,
	},
	notifications: {
		list: operations['notifications.list'].endpoint,
		get: operations['notifications.get'].endpoint,
		replay: operations['notifications.replay'].endpoint,
	},
	notificationLogs: { list: operations['notificationLogs.list'].endpoint },
	paymentMethods: {
		listCustomer: operations['paymentMethods.listCustomer'].endpoint,
		getCustomer: operations['paymentMethods.getCustomer'].endpoint,
		deleteCustomer: operations['paymentMethods.deleteCustomer'].endpoint,
	},
	prices: {
		list: operations['prices.list'].endpoint,
		create: operations['prices.create'].endpoint,
		get: operations['prices.get'].endpoint,
		update: operations['prices.update'].endpoint,
	},
	pricingPreview: {
		previewPrices: operations['pricingPreview.previewPrices'].endpoint,
	},
	products: {
		list: operations['products.list'].endpoint,
		create: operations['products.create'].endpoint,
		get: operations['products.get'].endpoint,
		update: operations['products.update'].endpoint,
	},
	reports: {
		list: operations['reports.list'].endpoint,
		create: operations['reports.create'].endpoint,
		get: operations['reports.get'].endpoint,
	},
	apiRoot: { get: operations['apiRoot.get'].endpoint },
	simulationTypes: { list: operations['simulationTypes.list'].endpoint },
	simulations: {
		list: operations['simulations.list'].endpoint,
		create: operations['simulations.create'].endpoint,
		get: operations['simulations.get'].endpoint,
		update: operations['simulations.update'].endpoint,
	},
	simulationRuns: {
		list: operations['simulationRuns.list'].endpoint,
		create: operations['simulationRuns.create'].endpoint,
		get: operations['simulationRuns.get'].endpoint,
	},
	simulationRunEvents: {
		listSimulationsEvents:
			operations['simulationRunEvents.listSimulationsEvents'].endpoint,
		getSimulationEvent:
			operations['simulationRunEvents.getSimulationEvent'].endpoint,
		replay: operations['simulationRunEvents.replay'].endpoint,
	},
	subscriptionHistory: {
		list: operations['subscriptionHistory.list'].endpoint,
	},
	subscriptions: {
		list: operations['subscriptions.list'].endpoint,
		get: operations['subscriptions.get'].endpoint,
		update: operations['subscriptions.update'].endpoint,
		cancel: operations['subscriptions.cancel'].endpoint,
		pause: operations['subscriptions.pause'].endpoint,
		resume: operations['subscriptions.resume'].endpoint,
		activate: operations['subscriptions.activate'].endpoint,
		getSubscriptionUpdatePaymentMethodTransaction:
			operations['subscriptions.getSubscriptionUpdatePaymentMethodTransaction']
				.endpoint,
		previewSubscriptionUpdate:
			operations['subscriptions.previewSubscriptionUpdate'].endpoint,
		createSubscriptionCharge:
			operations['subscriptions.createSubscriptionCharge'].endpoint,
		previewSubscriptionCharge:
			operations['subscriptions.previewSubscriptionCharge'].endpoint,
	},
	transactions: {
		list: operations['transactions.list'].endpoint,
		create: operations['transactions.create'].endpoint,
		get: operations['transactions.get'].endpoint,
		update: operations['transactions.update'].endpoint,
		previewTransactionCreate:
			operations['transactions.previewTransactionCreate'].endpoint,
		revise: operations['transactions.revise'].endpoint,
	},
	verifications: {
		list: operations['verifications.list'].endpoint,
		get: operations['verifications.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const paddleEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const paddleEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const paddleEndpointInputSchemas = project('input');
export const paddleEndpointOutputSchemas = project('output');
