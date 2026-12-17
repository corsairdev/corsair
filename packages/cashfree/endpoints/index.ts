import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Route } from '../client';
import { send } from '../client';
import type { CashfreeContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	route: Route,
) {
	const endpoint: CorsairEndpoint<
		CashfreeContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Cashfree ' + id + ' input');
		const result = output.safeParse(
			await send(ctx.key, id, route, parsed.data as Record<string, unknown>),
		);
		if (!result.success)
			throw new Error(
				'Invalid or empty Cashfree ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

// Generated from https://www.cashfree.com/docs/openapi/payments/v2026-01-01.yaml
const inputPgcreateCustomerBody1 = z.strictObject({
	customer_phone: z.string().min(10).max(10),
	customer_email: z.string().optional(),
	customer_name: z.string().optional(),
});
const responsePgcreateCustomerResult2 = z
	.object({
		customer_uid: z.string().nullish(),
		customer_name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args0 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgcreateCustomerBody1,
});
const responseCardTokenDetails3 = z
	.object({
		par: z.string().nullish(),
		expiry_month: z.string().nullish(),
		expiry_year: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseInstrumentMeta4 = z
	.object({
		card_network: z.string().nullish(),
		card_bank_name: z.string().nullish(),
		card_country: z.string().nullish(),
		card_type: z.string().nullish(),
		card_sub_type: z.string().nullish(),
		card_token_details: responseCardTokenDetails3.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgcustomerFetchInstrumentResult5 = z
	.object({
		customer_id: z.string().nullish(),
		afa_reference: z.string().nullish(),
		instrument_id: z.string().nullish(),
		instrument_type: z.string().nullish(),
		instrument_uid: z.string().nullish(),
		instrument_display: z.string().nullish(),
		instrument_status: z.string().nullish(),
		created_at: z.string().nullish(),
		instrument_meta: responseInstrumentMeta4.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args1 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	customer_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	instrument_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responsePgcustomerDeleteInstrumentResult6 = z
	.object({
		customer_id: z.string().nullish(),
		afa_reference: z.string().nullish(),
		instrument_id: z.string().nullish(),
		instrument_type: z.literal(['card']).nullish(),
		instrument_uid: z.string().nullish(),
		instrument_display: z.string().nullish(),
		instrument_status: z.literal(['INACTIVE']).nullish(),
		created_at: z.string().nullish(),
		instrument_meta: responseInstrumentMeta4.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const inputQueries7 = z.strictObject({
	order_id: z.string().min(3).max(50).optional(),
	amount: z.number().min(1).optional(),
	customer_details: z.strictObject({ customer_phone: z.string() }).optional(),
});
const responseEmiPlansItem8 = z
	.object({
		tenure: z.int().nullish(),
		interest_rate: z.number().nullish(),
		currency: z.string().nullish(),
		emi: z.int().nullish(),
		total_interest: z.int().nullish(),
		total_amount: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseEntityDetails9 = z
	.object({ emi_plans: z.array(responseEmiPlansItem8).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgeligibilityFetchCardlessEmiResultItem10 = z
	.object({
		eligibility: z.boolean().nullish(),
		entity_type: z.string().nullish(),
		entity_value: z.string().nullish(),
		entity_details: responseEntityDetails9.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args3 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ queries: inputQueries7 }),
});
const result3 = z.array(responsePgeligibilityFetchCardlessEmiResultItem10);
const inputQueries11 = z.strictObject({
	order_id: z.string().min(3).max(50).optional(),
	amount: z.number().min(1).optional(),
});
const inputOfferTypeItem12 = z.literal([
	'DISCOUNT',
	'CASHBACK',
	'DISCOUNT_AND_CASHBACK',
	'NO_COST_EMI',
]);
const inputFilters13 = z.strictObject({
	offer_type: z.array(inputOfferTypeItem12).optional(),
});
const inputPgeligibilityFetchOffersBody14 = z.strictObject({
	queries: inputQueries11,
	filters: inputFilters13.optional(),
});
const responseOfferMeta15 = z
	.object({
		offer_code: z.string().nullish(),
		offer_description: z.string().nullish(),
		offer_end_time: z.string().nullish(),
		offer_start_time: z.string().nullish(),
		offer_title: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOfferTnc16 = z
	.object({
		offer_tnc_type: z.literal(['text', 'link']).nullish(),
		offer_tnc_value: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCashbackDetails17 = z.object({
	cashback_type: z.literal(['flat', 'percentage']),
	cashback_value: z.number(),
	max_cashback_amount: z.number(),
});
const responseDiscountDetails18 = z.object({
	discount_type: z.literal(['flat', 'percentage']),
	discount_value: z.number(),
	max_discount_amount: z.number(),
});
const responseOfferDetails19 = z
	.object({
		cashback_details: responseCashbackDetails17.nullish(),
		discount_details: responseDiscountDetails18.nullish(),
		offer_type: inputOfferTypeItem12.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOfferValidations20 = z
	.object({
		max_allowed: z.number().nullish(),
		min_amount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseEntityDetails21 = z
	.object({
		offer_id: z.string().nullish(),
		offer_status: z.string().nullish(),
		order_amount: z.number().nullish(),
		payable_amount: z.number().nullish(),
		offer_meta: responseOfferMeta15.nullish(),
		offer_tnc: responseOfferTnc16.nullish(),
		offer_details: responseOfferDetails19.nullish(),
		offer_validations: responseOfferValidations20.nullish(),
		redemption_amount: z.number().nullish(),
		platform: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgeligibilityFetchOffersResultItem22 = z
	.object({
		eligibility: z.boolean().nullish(),
		entity_type: z.string().nullish(),
		entity_value: z.string().nullish(),
		entity_details: responseEntityDetails21.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args4 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgeligibilityFetchOffersBody14,
});
const result4 = z.array(responsePgeligibilityFetchOffersResultItem22);
const responsePgeligibilityFetchPaylaterResultItem23 = z
	.object({
		eligibility: z.boolean().nullish(),
		entity_type: z.string().nullish(),
		entity_value: z.string().nullish(),
		entity_details: z.object({}).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const result5 = z.array(responsePgeligibilityFetchPaylaterResultItem23);
const inputQueries24 = z.strictObject({
	amount: z.number().min(1).optional(),
	order_id: z.string().min(3).max(50).optional(),
});
const inputFilters25 = z.strictObject({
	payment_methods: z.array(z.string()).optional(),
});
const inputPgeligibilityFetchPaymentMethodsBody26 = z.strictObject({
	queries: inputQueries24,
	filters: inputFilters25.optional(),
});
const responsePaymentMethodDetailsItem27 = z
	.object({
		nick: z.string().nullish(),
		display: z.string().nullish(),
		eligibility: z.boolean().nullish(),
		code: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseEntityDetails28 = z
	.object({
		payment_method_details: z
			.array(responsePaymentMethodDetailsItem27)
			.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgeligibilityFetchPaymentMethodsResultItem29 = z
	.object({
		eligibility: z.boolean().nullish(),
		entity_type: z.string().nullish(),
		entity_value: z.string().nullish(),
		entity_details: responseEntityDetails28.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args6 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-device': z
		.literal(['mobile', 'desktop', 'tablet'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-os': z
		.literal(['ios'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-rendering-type': z
		.literal(['mweb', 'webview', 'native'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-browser': z
		.literal(['safari', 'chrome', 'firefox', 'edge'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgeligibilityFetchPaymentMethodsBody26,
});
const result6 = z.array(responsePgeligibilityFetchPaymentMethodsResultItem29);
const inputCustomerBankCode30 = z.literal([
	3003, 3005, 3006, 3010, 3012, 3016, 3019, 3020, 3021, 3022, 3023, 3024, 3026,
	3027, 3028, 3029, 3030, 3031, 3032, 3033, 3038, 3039, 3040, 3042, 3044, 3054,
	3055, 3058, 3086, 3087, 3088, 3089, 3090, 3091, 3092, 3098, 3115, 3117, 7001,
]);
const inputCustomerDetails31 = z.strictObject({
	customer_phone: z.string(),
	customer_email: z.string().optional(),
	customer_name: z.string().optional(),
	customer_bank_account_number: z.string().optional(),
	customer_bank_ifsc: z.string().optional(),
	customer_bank_code: inputCustomerBankCode30.optional(),
	customer_bank_acoount_holder_name: z.string().optional(),
});
const inputLinkNotify32 = z.strictObject({
	send_sms: z.boolean().optional(),
	send_email: z.boolean().optional(),
});
const inputLinkMeta33 = z.strictObject({
	notify_url: z.string().optional(),
	upi_intent: z.string().optional(),
	return_url: z.string().optional(),
	payment_methods: z.string().optional(),
});
const inputOrderSplitsItem34 = z.strictObject({
	vendor_id: z.string().optional(),
	amount: z.number().optional(),
	percentage: z.number().optional(),
	tags: z.record(z.string(), z.record(z.string(), z.json())).optional(),
});
const inputPlanDetails35 = z.strictObject({
	plan_id: z.string().min(1).max(40),
	plan_name: z.string().min(1).max(40),
	plan_type: z.string(),
	plan_currency: z.string().optional(),
	plan_amount: z.number().optional(),
	plan_max_amount: z.number(),
	plan_max_cycles: z.int().optional(),
	plan_intervals: z.int().optional(),
	plan_interval_type: z.string().optional(),
	plan_note: z.string().optional(),
});
const inputSubscription36 = z.strictObject({
	authorization_amount: z.number().optional(),
	plan_details: inputPlanDetails35.optional(),
	authorization_amount_refund: z.boolean().optional(),
	subscription_expiry_time: z.string().optional(),
	subscription_first_charge_time: z.string().optional(),
});
const inputPgcreateLinkBody37 = z.strictObject({
	link_id: z.string().max(50).optional(),
	link_amount: z.number(),
	link_currency: z.string(),
	link_purpose: z.string().max(500).optional(),
	customer_details: inputCustomerDetails31,
	link_partial_payments: z.boolean().optional(),
	link_minimum_partial_amount: z.number().optional(),
	link_expiry_time: z.string().optional(),
	link_notify: inputLinkNotify32.optional(),
	link_auto_reminders: z.boolean().optional(),
	link_notes: z.record(z.string(), z.string()).optional(),
	link_meta: inputLinkMeta33.optional(),
	order_splits: z.array(inputOrderSplitsItem34).optional(),
	enable_invoice: z.boolean().optional(),
	subscription: inputSubscription36.optional(),
});
const responseLinkMeta38 = z
	.object({
		notify_url: z.string().nullish(),
		upi_intent: z.string().nullish(),
		return_url: z.string().nullish(),
		payment_methods: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseLinkNotify39 = z
	.object({
		send_sms: z.boolean().nullish(),
		send_email: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOrderSplitsItem40 = z
	.object({
		vendor_id: z.string().nullish(),
		amount: z.number().nullish(),
		percentage: z.number().nullish(),
		tags: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePlanDetails41 = z
	.object({
		plan_id: z.string().nullish(),
		plan_name: z.string().nullish(),
		plan_type: z.string().nullish(),
		plan_currency: z.string().nullish(),
		plan_amount: z.number().nullish(),
		plan_max_amount: z.number().nullish(),
		plan_max_cycles: z.int().nullish(),
		plan_intervals: z.int().nullish(),
		plan_interval_type: z.string().nullish(),
		plan_note: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSubscription42 = z
	.object({
		plan_details: responsePlanDetails41.nullish(),
		authorization_amount_refund: z.boolean().nullish(),
		subscription_expiry_time: z.string().nullish(),
		subscription_first_charge_time: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgcreateLinkResult43 = z
	.object({
		cf_link_id: z.string().nullish(),
		link_id: z.string().nullish(),
		link_status: z.string().nullish(),
		link_currency: z.string().nullish(),
		link_amount: z.number().nullish(),
		link_amount_paid: z.number().nullish(),
		link_partial_payments: z.boolean().nullish(),
		link_minimum_partial_amount: z.number().nullish(),
		link_purpose: z.string().nullish(),
		link_created_at: z.string().nullish(),
		link_meta: responseLinkMeta38.nullish(),
		link_expiry_time: z.string().nullish(),
		link_notes: z.record(z.string(), z.string()).nullish(),
		link_auto_reminders: z.boolean().nullish(),
		link_notify: responseLinkNotify39.nullish(),
		order_splits: z.array(responseOrderSplitsItem40).nullish(),
		subscription: responseSubscription42.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args7 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgcreateLinkBody37,
});
const args8 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	link_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const args9 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	link_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseMethods44 = z
	.object({
		action: z.string().nullish(),
		values: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFilters45 = z
	.object({
		card_emi_tenure: z.int().nullish(),
		card_emi_bins: z.array(z.int()).nullish(),
		card_emi_schemes: z.array(z.string()).nullish(),
		card_emi_suffix: z.array(z.int()).nullish(),
		card_emi_issuing_bank: z.array(z.string()).nullish(),
		card_bins: z.array(z.int()).nullish(),
		card_schemes: z.array(z.string()).nullish(),
		card_suffix: z.array(z.int()).nullish(),
		card_issuing_bank: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentMethodsFilters46 = z
	.object({
		methods: responseMethods44.nullish(),
		filters: responseFilters45.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOfferFilters47 = z
	.object({
		action: z.literal(['ALLOW', 'DENY']).nullish(),
		values: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOrderMeta48 = z
	.object({
		return_url: z.string().nullish(),
		notify_url: z.string().nullish(),
		payment_methods: z.json().nullish(),
		payment_methods_filters: responsePaymentMethodsFilters46.nullish(),
		offer_filters: responseOfferFilters47.nullish(),
		upi_app_priority: z.json().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePglinkFetchOrdersResultItem49 = z
	.object({
		cf_order_id: z.string().nullish(),
		link_id: z.string().nullish(),
		order_id: z.string().nullish(),
		entity: z.string().nullish(),
		order_currency: z.string().nullish(),
		order_amount: z.number().nullish(),
		order_status: z.string().nullish(),
		order_expiry_time: z.string().nullish(),
		order_note: z.string().nullish(),
		created_at: z.string().nullish(),
		order_splits: z.array(responseOrderSplitsItem40).nullish(),
		order_meta: responseOrderMeta48.nullish(),
		order_tags: z.record(z.string(), z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args10 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	link_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	status: z.string().optional(),
});
const result10 = z.array(responsePglinkFetchOrdersResultItem49);
const inputOfferMeta50 = z.strictObject({
	offer_title: z.string().min(3).max(50),
	offer_description: z.string().min(3).max(100),
	offer_code: z.string().min(1).max(45),
	offer_start_time: z.string().min(3).max(20),
	offer_end_time: z.string(),
});
const inputOfferTnc51 = z.strictObject({
	offer_tnc_type: z.literal(['text', 'link']),
	offer_tnc_value: z.string().min(3).max(100),
});
const inputDiscountDetails52 = z.strictObject({
	discount_type: z.literal(['flat', 'percentage']),
	discount_value: z.number(),
	max_discount_amount: z.number(),
});
const inputCashbackDetails53 = z.strictObject({
	cashback_type: z.literal(['flat', 'percentage']),
	cashback_value: z.number(),
	max_cashback_amount: z.number(),
});
const inputOfferDetails54 = z.strictObject({
	offer_type: inputOfferTypeItem12,
	discount_details: inputDiscountDetails52.optional(),
	cashback_details: inputCashbackDetails53.optional(),
});
const inputCard55 = z.strictObject({
	type: z.array(z.string()),
	bank_name: z.string().min(3).max(100),
	scheme_name: z.array(z.string()),
});
const inputPaymentMethod56 = z.strictObject({
	netbanking: z.strictObject({ bank_name: z.string().optional() }),
});
const inputPaymentMethod57 = z.strictObject({
	app: z.strictObject({ provider: z.string().optional() }),
});
const inputPaymentMethod58 = z.strictObject({
	paylater: z.strictObject({ provider: z.string().optional() }),
});
const inputEmi59 = z.strictObject({
	type: z.string().min(3).max(100),
	issuer: z.string().min(3).max(100),
	tenures: z.array(z.int()),
});
const inputPaymentMethod60 = z.union([
	z.strictObject({ all: z.record(z.string(), z.json()) }),
	z.strictObject({ card: inputCard55 }),
	inputPaymentMethod56,
	inputPaymentMethod57,
	z.strictObject({ upi: z.record(z.string(), z.json()) }),
	inputPaymentMethod58,
	z.strictObject({ emi: inputEmi59.optional() }),
]);
const inputOfferValidations61 = z.strictObject({
	min_amount: z.number().min(1).optional(),
	max_allowed: z.number().min(1),
	payment_method: inputPaymentMethod60,
});
const inputPgcreateOfferBody62 = z.strictObject({
	offer_meta: inputOfferMeta50,
	offer_tnc: inputOfferTnc51,
	offer_details: inputOfferDetails54,
	offer_validations: inputOfferValidations61,
});
const args11 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgcreateOfferBody62,
});
const args12 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	offer_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputCustomerShippingAddress63 = z.strictObject({
	full_name: z.string().optional(),
	country: z.string().optional(),
	city: z.string().optional(),
	state: z.string().optional(),
	pincode: z.string().optional(),
	address_1: z.string().optional(),
	address_2: z.string().optional(),
});
const inputCartItemsItem64 = z.strictObject({
	item_id: z.string().optional(),
	item_name: z.string().optional(),
	item_description: z.string().optional(),
	item_tags: z.array(z.string()).optional(),
	item_details_url: z.string().optional(),
	item_image_url: z.string().optional(),
	item_original_unit_price: z.number().optional(),
	item_discounted_unit_price: z.number().optional(),
	item_currency: z.string().optional(),
	item_quantity: z.number().optional(),
	item_variant_id: z.string().optional(),
});
const inputCartDetails65 = z.strictObject({
	customer_note: z.string().optional(),
	shipping_charge: z.number().optional(),
	cart_name: z.string().optional(),
	customer_shipping_address: inputCustomerShippingAddress63.optional(),
	customer_billing_address: inputCustomerShippingAddress63.optional(),
	cart_items: z.array(inputCartItemsItem64).optional(),
});
const inputCustomerDetails66 = z.strictObject({
	customer_id: z.string().min(3).max(50),
	customer_email: z.string().min(3).max(100).optional(),
	customer_phone: z.string().min(10).max(10),
	customer_name: z.string().min(3).max(100).optional(),
	customer_bank_account_number: z.string().min(3).max(20).optional(),
	customer_bank_ifsc: z.string().optional(),
	customer_bank_code: z.number().optional(),
	customer_uid: z.string().optional(),
});
const inputTerminal67 = z.strictObject({
	added_on: z.string().optional(),
	cf_terminal_id: z.int().optional(),
	last_updated_on: z.string().optional(),
	terminal_address: z.string().optional(),
	terminal_id: z.string().min(3).max(100).optional(),
	terminal_name: z.string().optional(),
	terminal_note: z.string().optional(),
	terminal_phone_no: z.string().optional(),
	terminal_status: z.string().optional(),
	terminal_type: z.string().min(4).max(10),
});
const inputMethods68 = z.strictObject({
	action: z.string().optional(),
	values: z.array(z.string()).optional(),
});
const inputFilters69 = z.strictObject({
	card_emi_tenure: z.int().min(3).max(36).optional(),
	card_emi_bins: z.array(z.int().min(100000).max(999999)).optional(),
	card_emi_schemes: z.array(z.string()).optional(),
	card_emi_suffix: z.array(z.int()).optional(),
	card_emi_issuing_bank: z.array(z.string()).optional(),
	card_bins: z.array(z.int().min(100000).max(999999)).optional(),
	card_schemes: z.array(z.string()).optional(),
	card_suffix: z.array(z.int()).optional(),
	card_issuing_bank: z.array(z.string()).optional(),
});
const inputPaymentMethodsFilters70 = z.strictObject({
	methods: inputMethods68.optional(),
	filters: inputFilters69.optional(),
});
const inputOfferFilters71 = z.strictObject({
	action: z.literal(['ALLOW', 'DENY']).optional(),
	values: z.array(z.string().max(50)).max(25).optional(),
});
const inputOrderMeta72 = z.strictObject({
	return_url: z.string().optional(),
	notify_url: z.string().optional(),
	payment_methods: z.json().optional(),
	payment_methods_filters: inputPaymentMethodsFilters70.optional(),
	offer_filters: inputOfferFilters71.optional(),
	upi_app_priority: z.json().optional(),
});
const inputConditionsItem73 = z.strictObject({
	action: z.string().optional(),
	key: z.string().max(50).optional(),
	values: z.array(z.string()).max(10).optional(),
});
const inputOneClickCheckout74 = z.strictObject({
	enabled: z.boolean().optional(),
	conditions: z.array(inputConditionsItem73).optional(),
});
const inputProducts75 = z.strictObject({
	one_click_checkout: inputOneClickCheckout74.optional(),
	verify_pay: inputOneClickCheckout74.optional(),
});
const inputVendorSplits76 = z.array(
	z.strictObject({ vendor_id: z.string(), amount: z.number() }),
);
const inputBillsItem77 = z.strictObject({
	bill_fetch_ref_id: z.string().optional(),
	biller_id: z.string(),
	agent_id: z.string(),
	amount_to_be_paid: z.number(),
	shortfall_amount: z.number().optional(),
	vendor_splits: inputVendorSplits76.optional(),
});
const inputBbps78 = z.strictObject({
	bill_fetch_ref_id: z.string().optional(),
	biller_id: z.string().optional(),
	agent_id: z.string().optional(),
	bills: z.array(inputBillsItem77).optional(),
});
const inputItemsItem79 = z.strictObject({
	recharge_ref: z.string().max(50),
	recharge_number: z.string().max(20),
	operator: z.string().max(50),
	circle: z.string().max(50).optional(),
	service_type: z.literal(['MOBILE', 'DTH']),
	recharge_amount: z.number(),
	shortfall_amount: z.number().optional(),
	vendor_splits: inputVendorSplits76.optional(),
});
const inputRecharge80 = z.strictObject({
	items: z.array(inputItemsItem79).min(1).max(50),
});
const inputPgcreateOrderBody81 = z.strictObject({
	order_id: z.string().min(3).max(45).optional(),
	order_amount: z.number().min(1),
	order_currency: z.string(),
	cart_details: inputCartDetails65.optional(),
	customer_details: inputCustomerDetails66.optional(),
	terminal: inputTerminal67.optional(),
	order_meta: inputOrderMeta72.optional(),
	order_expiry_time: z.string().optional(),
	order_note: z.string().min(3).max(250).optional(),
	order_tags: z.record(z.string(), z.string().min(1).max(255)).optional(),
	order_splits: z.array(inputOrderSplitsItem34).optional(),
	products: inputProducts75.optional(),
	bbps: inputBbps78.optional(),
	recharge: inputRecharge80.optional(),
});
const responseCartDetails82 = z
	.object({ cart_id: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseTerminalData83 = z
	.object({
		agent_mobile_number: z.string().nullish(),
		cf_terminal_id: z.int().nullish(),
		merchant_terminal_id: z.string().nullish(),
		terminal_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseConditionsItem84 = z
	.object({
		action: z.string().nullish(),
		key: z.string().nullish(),
		values: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOneClickCheckout85 = z
	.object({
		enabled: z.boolean().nullish(),
		conditions: z.array(responseConditionsItem84).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseProducts86 = z
	.object({
		one_click_checkout: responseOneClickCheckout85.nullish(),
		verify_pay: responseOneClickCheckout85.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgcreateOrderResult87 = z
	.object({
		cf_order_id: z.string().nullish(),
		order_id: z.string().nullish(),
		entity: z.string().nullish(),
		order_currency: z.string().nullish(),
		order_amount: z.number().nullish(),
		order_status: z.string().nullish(),
		order_expiry_time: z.string().nullish(),
		order_note: z.string().nullish(),
		created_at: z.string().nullish(),
		order_splits: z.array(responseOrderSplitsItem40).nullish(),
		order_meta: responseOrderMeta48.nullish(),
		order_tags: z.record(z.string(), z.string()).nullish(),
		cart_details: responseCartDetails82.nullish(),
		terminal_data: responseTerminalData83.nullish(),
		products: responseProducts86.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args13 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgcreateOrderBody81,
});
const inputPgorderAuthenticatePaymentBody88 = z.strictObject({
	otp: z.string().optional(),
	action: z.literal(['SUBMIT_OTP', 'RESEND_OTP']),
});
const responsePgorderAuthenticatePaymentResult89 = z
	.object({
		cf_payment_id: z.string().nullish(),
		action: z.literal(['SUBMIT_OTP', 'RESEND_OTP']).nullish(),
		authenticate_status: z.literal(['FAILED', 'SUCCESS']).nullish(),
		payment_message: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args14 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	cf_payment_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgorderAuthenticatePaymentBody88,
});
const inputCard90 = z.strictObject({
	channel: z.literal(['link', 'post']),
	card_number: z.string().optional(),
	card_holder_name: z.string().optional(),
	card_expiry_mm: z.string().optional(),
	card_expiry_yy: z.string().optional(),
	card_cvv: z.string().optional(),
	instrument_id: z.string().optional(),
	cryptogram: z.string().optional(),
	token_requestor_id: z.string().optional(),
	token_reference_id: z.string().optional(),
	token_type: z.literal(['NETWORK_GC_TOKEN']).optional(),
	card_display: z.string().optional(),
	card_bank_name: z
		.literal(['Kotak', 'ICICI', 'RBL', 'BOB', 'Standard Chartered'])
		.optional(),
	address_line_one: z.string().optional(),
	address_line_two: z.string().optional(),
	city: z.string().optional(),
	zip_code: z.string().optional(),
	country: z.string().optional(),
	country_code: z.string().optional(),
	state: z.string().optional(),
	state_code: z.string().optional(),
	emi_tenure: z.int().optional(),
	par: z.string().optional(),
});
const inputAuthorization91 = z.strictObject({
	approve_by: z.string().optional(),
	start_time: z.string().optional(),
	end_time: z.string().optional(),
});
const inputUpi92 = z.strictObject({
	channel: z.literal(['link', 'collect', 'qrcode', 'podQrCode']),
	upi_id: z.string().optional(),
	upi_redirect_url: z.boolean().optional(),
	upi_expiry_minutes: z.number().optional(),
	authorize_only: z.boolean().optional(),
	authorization: inputAuthorization91.optional(),
});
const inputNetbanking93 = z.strictObject({
	channel: z.string(),
	netbanking_bank_code: z.int().optional(),
	netbanking_bank_name: z.string().optional(),
});
const inputProvider94 = z.literal([
	'gpay',
	'phonepe',
	'ola',
	'paytm',
	'amazon',
	'airtel',
	'freecharge',
	'mobikwik',
	'jio',
]);
const inputApp95 = z.strictObject({
	channel: z.string(),
	provider: inputProvider94,
	phone: z.string(),
});
const inputCardBankName96 = z.literal([
	'hdfc',
	'kotak',
	'icici',
	'rbl',
	'bob',
	'standard chartered',
	'axis',
	'au',
	'yes',
	'sbi',
	'fed',
	'hsbc',
	'citi',
	'amex',
]);
const inputEmi97 = z.strictObject({
	channel: z.string(),
	card_number: z.string(),
	card_holder_name: z.string().optional(),
	card_expiry_mm: z.string(),
	card_expiry_yy: z.string(),
	card_cvv: z.string(),
	card_alias: z.string().optional(),
	card_bank_name: inputCardBankName96,
	emi_tenure: z.int(),
});
const inputProvider98 = z.literal([
	'flexmoney',
	'zestmoney',
	'hdfc',
	'icici',
	'cashe',
	'idfc',
	'kotak',
	'snapmint',
	'bharatx',
]);
const inputCardlessEmi99 = z.strictObject({
	channel: z.string().optional(),
	provider: inputProvider98.optional(),
	phone: z.string().optional(),
	emi_tenure: z.int().optional(),
});
const inputProvider100 = z.literal([
	'kotak',
	'flexipay',
	'zestmoney',
	'lazypay',
	'olapostpaid',
	'simpl',
	'freechargepaylater',
]);
const inputPaylater101 = z.strictObject({
	channel: z.string().optional(),
	provider: inputProvider100.optional(),
	phone: z.string().optional(),
});
const inputPaymentMethod102 = z.strictObject({
	banktransfer: z.strictObject({ channel: z.string().optional() }),
});
const inputPaymentMethod103 = z.union([
	z.strictObject({ card: inputCard90.optional() }),
	z.strictObject({ upi: inputUpi92 }),
	z.strictObject({ netbanking: inputNetbanking93 }),
	z.strictObject({ app: inputApp95 }),
	z.strictObject({ emi: inputEmi97 }),
	z.strictObject({ cardless_emi: inputCardlessEmi99 }),
	z.strictObject({ paylater: inputPaylater101 }),
	inputPaymentMethod102,
]);
const inputPgpayOrderBody104 = z.strictObject({
	payment_session_id: z.string(),
	payment_method: inputPaymentMethod103,
	save_instrument: z.boolean().optional(),
	offer_id: z.string().optional(),
	transaction_expiry_time: z.string().optional(),
});
const responseData105 = z
	.object({
		payload: z.record(z.string(), z.json()).nullish(),
		content_type: z.string().nullish(),
		method: z.string().nullish(),
		redirect_to_bank: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgpayOrderResult106 = z
	.object({
		payment_amount: z.number().nullish(),
		cf_payment_id: z.string().nullish(),
		channel: z
			.literal(['link', 'post', 'collect', 'qrcode', 'podQrCode'])
			.nullish(),
		action: z.literal(['link', 'post', 'custom', 'form']).nullish(),
		data: responseData105.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args15 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-device': z
		.literal(['mobile', 'desktop', 'tablet'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-os': z
		.literal(['ios'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-rendering-type': z
		.literal(['mweb', 'webview', 'native'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-browser': z
		.literal(['safari', 'chrome', 'firefox', 'edge'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgpayOrderBody104,
});
const args16 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	order_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const args17 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	order_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ order_status: z.string().optional() }),
});
const responseCharges107 = z
	.object({
		shipping_charges: z.number().nullish(),
		cod_handling_charges: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseShippingAddress108 = z
	.object({
		name: z.string().nullish(),
		address_line_one: z.string().nullish(),
		address_line_two: z.string().nullish(),
		country: z.string().nullish(),
		country_code: z.string().nullish(),
		state: z.string().nullish(),
		state_code: z.string().nullish(),
		city: z.string().nullish(),
		pin_code: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseItemsItem109 = z
	.object({
		item_id: z.string().nullish(),
		item_name: z.string().nullish(),
		item_description: z.string().nullish(),
		item_tags: z.array(z.string()).nullish(),
		item_details_url: z.string().nullish(),
		item_image_url: z.string().nullish(),
		item_original_unit_price: z.number().nullish(),
		item_discounted_unit_price: z.number().nullish(),
		item_currency: z.string().nullish(),
		item_quantity: z.number().nullish(),
		item_variant_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseCart110 = z
	.object({
		name: z.string().nullish(),
		items: z.array(responseItemsItem109).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOfferMeta111 = z.object({
	offer_title: z.string(),
	offer_description: z.string(),
	offer_code: z.string(),
	offer_start_time: z.string(),
	offer_end_time: z.string(),
});
const responseOfferTnc112 = z.object({
	offer_tnc_type: z.literal(['text', 'link']),
	offer_tnc_value: z.string(),
});
const responseOfferDetails113 = z.object({
	offer_type: inputOfferTypeItem12,
	discount_details: responseDiscountDetails18.nullish(),
	cashback_details: responseCashbackDetails17.nullish(),
});
const responseOfferValidations114 = z.object({
	min_amount: z.number().nullish(),
	max_allowed: z.number(),
});
const responseOffersItem115 = z
	.object({
		offer_id: z.string().nullish(),
		offer_status: z.string().nullish(),
		offer_meta: responseOfferMeta111.nullish(),
		offer_tnc: responseOfferTnc112.nullish(),
		offer_details: responseOfferDetails113.nullish(),
		offer_validations: responseOfferValidations114.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgfetchOrderExtendedDataResult116 = z
	.object({
		cf_order_id: z.string().nullish(),
		order_id: z.string().nullish(),
		order_amount: z.number().nullish(),
		order_currency: z.string().nullish(),
		created_at: z.string().nullish(),
		charges: responseCharges107.nullish(),
		shipping_address: responseShippingAddress108.nullish(),
		billing_address: responseShippingAddress108.nullish(),
		cart: responseCart110.nullish(),
		offers: z.array(responseOffersItem115).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const inputShipmentDetailsItem117 = z.strictObject({
	tracking_company: z.string(),
	tracking_urls: z.array(z.string()),
	tracking_numbers: z.array(z.string()).optional(),
});
const inputStatus118 = z.literal([
	'AWAITING_PICKUP',
	'CANCELLED',
	'SELF_FULFILLED',
	'PICKED_UP',
	'SHIPPED',
	'IN_TRANSIT',
	'DELAY_COURIER_COMPANY_ISSUES',
	'DELAY_INCORRECT_ADDRESS',
	'DELAY_SELLER_ISSUES',
	'REACHED_DESTINATION_HUB',
	'OUT_FOR_DELIVERY',
	'DELIVERED',
	'POTENTIAL_RTO_DELIVERY_ATTEMPTED',
	'RTO',
	'LOST',
	'DAMAGED',
	'UNTRACKABLE_404',
	'MANUAL_INTERVENTION_BROKEN_URL',
	'ASSOCIATED_WITH_RETURN_PICKUP',
	'UNSERVICEABLE',
]);
const inputOrderDeliveryStatus119 = z.strictObject({
	status: inputStatus118.optional(),
	reason: z.string().optional(),
});
const inputPgupdateOrderExtendedDataBody120 = z.strictObject({
	shipment_details: z.array(inputShipmentDetailsItem117).optional(),
	order_delivery_status: inputOrderDeliveryStatus119.optional(),
});
const responseShipmentDetailsItem121 = z.object({
	tracking_company: z.string(),
	tracking_urls: z.array(z.string()),
	tracking_numbers: z.array(z.string()).nullish(),
});
const responseOrderDeliveryStatus122 = z
	.object({ status: inputStatus118.nullish(), reason: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgupdateOrderExtendedDataResult123 = z
	.object({
		cf_order_id: z.string().nullish(),
		order_id: z.string().nullish(),
		shipment_details: z.array(responseShipmentDetailsItem121).nullish(),
		order_delivery_status: responseOrderDeliveryStatus122.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args19 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	order_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgupdateOrderExtendedDataBody120,
});
const inputPgauthorizeOrderBody124 = z.strictObject({
	action: z.string(),
	amount: z.number().optional(),
});
const responseErrorDetails125 = z
	.object({
		error_code: z.string().nullish(),
		error_description: z.string().nullish(),
		error_reason: z.string().nullish(),
		error_source: z.string().nullish(),
		error_code_raw: z.string().nullish(),
		error_description_raw: z.string().nullish(),
		error_subcode_raw: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentStatus126 = z.literal([
	'SUCCESS',
	'NOT_ATTEMPTED',
	'FAILED',
	'USER_DROPPED',
	'VOID',
	'CANCELLED',
	'PENDING',
]);
const responseInternationalPayment127 = z
	.object({ international: z.boolean().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentGatewayDetails128 = z
	.object({
		gateway_name: z.string().nullish(),
		gateway_order_id: z.string().nullish(),
		gateway_payment_id: z.string().nullish(),
		gateway_order_reference_id: z.string().nullish(),
		gateway_status_code: z.string().nullish(),
		gateway_settlement: z.string().nullish(),
		gateway_reference_name: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentSurcharge129 = z
	.object({
		payment_surcharge_service_charge: z.number().nullish(),
		payment_surcharge_service_tax: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgauthorizeOrderResult130 = z
	.object({
		cf_payment_id: z.string().nullish(),
		order_id: z.string().nullish(),
		entity: z.string().nullish(),
		error_details: responseErrorDetails125.nullish(),
		is_captured: z.boolean().nullish(),
		order_amount: z.number().nullish(),
		payment_group: z.string().nullish(),
		payment_currency: z.string().nullish(),
		payment_amount: z.number().nullish(),
		payment_time: z.string().nullish(),
		payment_completion_time: z.string().nullish(),
		payment_status: responsePaymentStatus126.nullish(),
		payment_message: z.string().nullish(),
		auth_id: z.string().nullish(),
		order_currency: z.string().nullish(),
		international_payment: responseInternationalPayment127.nullish(),
		payment_gateway_details: responsePaymentGatewayDetails128.nullish(),
		payment_surcharge: responsePaymentSurcharge129.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args20 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	order_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPgauthorizeOrderBody124,
});
const result21 = z.array(responsePgauthorizeOrderResult130);
const args22 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	order_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	cf_payment_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputRefundSplitsItem131 = z.strictObject({
	vendor_id: z.string(),
	amount: z.number().optional(),
	tags: z.record(z.string(), z.record(z.string(), z.json())).optional(),
});
const inputPgorderCreateRefundBody132 = z.strictObject({
	refund_amount: z.number(),
	refund_id: z.string().min(3).max(40).optional(),
	refund_note: z.string().min(3).max(100).optional(),
	refund_speed: z.literal(['STANDARD', 'INSTANT']).optional(),
	refund_splits: z.array(inputRefundSplitsItem131).optional(),
});
const responseRefundStatus133 = z.literal([
	'SUCCESS',
	'PENDING',
	'PENDING_APPROVAL',
	'CANCELLED',
	'ONHOLD',
	'REJECTED',
]);
const responseRefundType134 = z.literal([
	'PAYMENT_AUTO_REFUND',
	'MERCHANT_INITIATED',
	'UNRECONCILED_AUTO_REFUND',
]);
const responseRefundSpeed135 = z
	.object({
		requested: z.string().nullish(),
		accepted: z.string().nullish(),
		processed: z.string().nullish(),
		message: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgorderCreateRefundResult136 = z
	.object({
		cf_payment_id: z.string().nullish(),
		cf_refund_id: z.string().nullish(),
		order_id: z.string().nullish(),
		refund_id: z.string().nullish(),
		entity: z.literal(['refund']).nullish(),
		refund_amount: z.number().nullish(),
		refund_currency: z.string().nullish(),
		refund_note: z.string().nullish(),
		refund_status: responseRefundStatus133.nullish(),
		refund_arn: z.string().nullish(),
		refund_charge: z.number().nullish(),
		status_description: z.string().nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		refund_splits: z.array(responseOrderSplitsItem40).nullish(),
		refund_type: responseRefundType134.nullish(),
		refund_mode: z.string().nullish(),
		created_at: z.string().nullish(),
		processed_at: z.string().nullish(),
		refund_speed: responseRefundSpeed135.nullish(),
		forex_conversion_handling_charge: z.number().nullish(),
		forex_conversion_handling_tax: z.number().nullish(),
		forex_conversion_rate: z.number().nullish(),
		charges_currency: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args23 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	order_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPgorderCreateRefundBody132,
});
const result24 = z.array(responsePgorderCreateRefundResult136);
const args25 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	order_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	refund_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputPgorderUpdateRefundBody137 = z.strictObject({
	refund_status: z.literal(['CANCELLED']),
	remarks: z.string().max(250).optional(),
});
const args26 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	order_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	refund_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputPgorderUpdateRefundBody137,
});
const responseOrderDetails138 = z
	.object({
		order_id: z.string().nullish(),
		order_amount: z.number().nullish(),
		order_currency: z.string().nullish(),
		order_tags: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseChargeType139 = z.literal([
	'PREPAID',
	'POSTPAID',
	'SURCHARGE',
	'PREPAID_SURCHARGE',
	'POSTPAID_SURCHARGE',
]);
const responseChargedTo140 = z.literal([
	'MERCHANT',
	'CUSTOMER',
	'MERCHANT_AND_CUSTOMER',
	'VENDOR',
]);
const responsePaymentDetails141 = z
	.object({
		cf_payment_id: z.string().nullish(),
		payment_time: z.string().nullish(),
		payment_currency: z.string().nullish(),
		payment_amount: z.number().nullish(),
		pg_service_charge: z.number().nullish(),
		pg_service_tax: z.number().nullish(),
		split_service_charge: z.number().nullish(),
		split_service_tax: z.number().nullish(),
		surcharge: z.number().nullish(),
		tax_on_surcharge: z.number().nullish(),
		charges_currency: z.string().nullish(),
		forex_conversion_handling_charge: z.number().nullish(),
		forex_conversion_handling_tax: z.number().nullish(),
		forex_conversion_rate: z.number().nullish(),
		vendor_commission: z.number().nullish(),
		settlement_amount: z.number().nullish(),
		charge_type: responseChargeType139.nullish(),
		charged_to: responseChargedTo140.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseStatus142 = z.literal([
	'SUCCESS',
	'PENDING',
	'PENDING_WITH_CASHFREE',
	'PENDING_WITH_BANK',
	'FAILED',
]);
const responseSettlementDetails143 = z
	.object({
		cf_settlement_id: z.string().nullish(),
		status: responseStatus142.nullish(),
		status_description: z.string().nullish(),
		settlement_utr: z.string().nullish(),
		settlement_initiated_on: z.string().nullish(),
		settlement_processed_on: z.string().nullish(),
		settlement_currency: z.string().nullish(),
		settlement_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgorderFetchSettlementResult144 = z
	.object({
		order_details: responseOrderDetails138.nullish(),
		payment_details: responsePaymentDetails141.nullish(),
		settlement_details: responseSettlementDetails143.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const inputMetaData145 = z.strictObject({
	cbriks_id: z.string().optional(),
	settlement_date: z.iso.date().optional(),
});
const inputMarkForSettlementBody146 = z.strictObject({
	order_id: z.string(),
	meta_data: inputMetaData145,
});
const responseMetaData147 = z
	.object({
		cbriks_id: z.string().nullish(),
		settlement_date: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseMarkForSettlementResult148 = z
	.object({
		order_id: z.string().nullish(),
		meta_data: responseMetaData147.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args28 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputMarkForSettlementBody146.optional(),
});
const responseBank149 = z
	.object({ account_holder: z.string().nullish(), ifsc: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseScheduleOption150 = z
	.object({
		settlement_schedule_message: z.string().nullish(),
		schedule_id: z.number().nullish(),
		merchant_default: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRelatedDocsItem151 = z
	.object({
		vendor_id: z.string().nullish(),
		doc_type: z.string().nullish(),
		doc_value: z.string().nullish(),
		status: z.string().nullish(),
		remarks: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgesfetchVendorsResult152 = z
	.object({
		status: z.string().nullish(),
		name: z.string().nullish(),
		vendor_id: z.string().nullish(),
		added_on: z.string().nullish(),
		updated_on: z.string().nullish(),
		bank: responseBank149.nullish(),
		upi: z.string().nullish(),
		schedule_option: responseScheduleOption150.nullish(),
		vendor_type: z.string().nullish(),
		account_type: z.string().nullish(),
		business_type: z.string().nullish(),
		remarks: z.string().nullish(),
		related_docs: z.array(responseRelatedDocsItem151).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args29 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	vendor_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputBankItem153 = z.strictObject({
	account_number: z.string().optional(),
	account_holder: z.string().optional(),
	ifsc: z.string().optional(),
});
const inputUpiItem154 = z.strictObject({
	vpa: z.string().optional(),
	account_holder: z.string().optional(),
});
const inputKycDetailsItem155 = z.strictObject({
	account_type: z.string().optional(),
	business_type: z.string().optional(),
	uidai: z.number().optional(),
	gst: z.string().optional(),
	cin: z.string().optional(),
	pan: z.string().optional(),
	passport_number: z.string().optional(),
	driving_license: z.string().optional(),
	voter_id: z.string().optional(),
});
const inputPgesupdateVendorsBody156 = z.strictObject({
	status: z.string().optional(),
	name: z.string().optional(),
	email: z.string().optional(),
	phone: z.string().optional(),
	verify_account: z.boolean().optional(),
	dashboard_access: z.boolean().optional(),
	schedule_option: z.number().optional(),
	bank: z.array(inputBankItem153).optional(),
	upi: z.array(inputUpiItem154).optional(),
	kyc_details: z.array(inputKycDetailsItem155).optional(),
});
const responseKycDetails157 = z
	.object({
		account_type: z.string().nullish(),
		business_type: z.string().nullish(),
		uidai: z.number().nullish(),
		gst: z.string().nullish(),
		cin: z.string().nullish(),
		passport_number: z.string().nullish(),
		driving_license: z.string().nullish(),
		voter_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgesupdateVendorsResult158 = z
	.object({
		status: z.string().nullish(),
		bank: responseBank149.nullish(),
		upi: z.string().nullish(),
		added_on: z.string().nullish(),
		updated_on: z.string().nullish(),
		vendor_type: z.string().nullish(),
		account_type: z.string().nullish(),
		business_type: z.string().nullish(),
		name: z.string().nullish(),
		vendor_id: z.string().nullish(),
		schedule_option: responseScheduleOption150.nullish(),
		kyc_details: responseKycDetails157.nullish(),
		dashboard_access: z.boolean().nullish(),
		related_docs: z.array(responseRelatedDocsItem151).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args30 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	vendor_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgesupdateVendorsBody156.optional(),
});
const inputPgescreateVendorsBody159 = z.strictObject({
	vendor_id: z.string(),
	status: z.string(),
	name: z.string(),
	email: z.string(),
	phone: z.string(),
	verify_account: z.boolean().optional(),
	dashboard_access: z.boolean().optional(),
	schedule_option: z.number().optional(),
	bank: inputBankItem153.optional(),
	upi: inputUpiItem154.optional(),
	kyc_details: inputKycDetailsItem155,
});
const responsePgescreateVendorsResult160 = z
	.object({
		status: z.string().nullish(),
		bank: responseBank149.nullish(),
		upi: z.string().nullish(),
		name: z.string().nullish(),
		vendor_id: z.string().nullish(),
		schedule_option: responseScheduleOption150.nullish(),
		kyc_details: responseKycDetails157.nullish(),
		dashboard_access: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args31 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgescreateVendorsBody159.optional(),
});
const responsePgesgetVendorsDocsResult161 = z
	.object({ documents: z.array(responseRelatedDocsItem151).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgesgetVendorBalanceResult162 = z
	.object({
		merchant_id: z.number().nullish(),
		vendor_id: z.string().nullish(),
		merchant_unsettled: z.number().nullish(),
		vendor_unsettled: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgesgetVendorBalanceTransferChargesResult163 = z
	.object({
		service_charges: z.number().nullish(),
		service_tax: z.number().nullish(),
		amount: z.number().nullish(),
		billed_to: z.string().nullish(),
		is_postpaid: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args34 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	amount: z
		.number()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	rate_type: z.string(),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputPgescreateOnDemandTransferBody164 = z.strictObject({
	transfer_from: z.string(),
	transfer_type: z.string(),
	transfer_amount: z.number(),
	remark: z.string().optional(),
	tags: z.record(z.string(), z.json()).optional(),
});
const responseTagsItem165 = z
	.object({ product: z.string().nullish(), size: z.number().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseTransferDetails166 = z
	.object({
		vendor_id: z.string().nullish(),
		transfer_from: z.string().nullish(),
		transfer_type: z.string().nullish(),
		transfer_amount: z.number().nullish(),
		remark: z.string().nullish(),
		tags: z.array(responseTagsItem165).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgescreateOnDemandTransferResult167 = z
	.object({
		settlement_id: z.number().nullish(),
		transfer_details: responseTransferDetails166.nullish(),
		balances: responsePgesgetVendorBalanceResult162.nullish(),
		charges: responsePgesgetVendorBalanceTransferChargesResult163.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args35 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	vendor_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgescreateOnDemandTransferBody164.optional(),
});
const inputSplitItem168 = z.strictObject({
	vendor_id: z.string().optional(),
	amount: z.number().optional(),
	percentage: z.number().optional(),
	tags: z.record(z.string(), z.string().min(1).max(255)).optional(),
});
const inputPgorderSplitAfterPaymentBody169 = z.strictObject({
	split: z.array(inputSplitItem168).optional(),
	disable_split: z.boolean().optional(),
});
const responsePgorderSplitAfterPaymentResult170 = z
	.object({ status: z.string().nullish(), message: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const args36 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	order_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgorderSplitAfterPaymentBody169.optional(),
});
const inputSchemeItem171 = z.strictObject({
	merchantVendorId: z.string().optional(),
	percentage: z.string().optional(),
});
const inputPgorderStaticSplitBody172 = z.strictObject({
	active: z.boolean(),
	terminal_id: z.string().optional(),
	terminal_reference_id: z.number().optional(),
	product_type: z.string(),
	scheme: z.array(inputSchemeItem171),
});
const responseSchemeItem173 = z
	.object({
		merchantVendorId: z.string().nullish(),
		percentage: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgorderStaticSplitResult174 = z
	.object({
		active: z.boolean().nullish(),
		terminal_id: z.string().nullish(),
		terminal_reference_id: z.number().nullish(),
		product_type: z.string().nullish(),
		scheme: z.array(responseSchemeItem173).nullish(),
		added_on: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args37 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgorderStaticSplitBody172.optional(),
});
const inputPgescreateAdjustmentBody175 = z.strictObject({
	vendor_id: z.string(),
	adjustment_id: z.int(),
	amount: z.number(),
	type: z.string(),
	remarks: z.string().optional(),
});
const responsePgescreateAdjustmentResult176 = z
	.object({ message: z.string().nullish(), status: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const args38 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	vendor_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgescreateAdjustmentBody175.optional(),
});
const responseSettlement177 = z
	.object({
		entity: z.string().nullish(),
		cf_settlement_id: z.int().nullish(),
		cf_payment_id: z.int().nullish(),
		order_id: z.string().nullish(),
		order_currency: z.string().nullish(),
		transfer_id: z.string().nullable().nullish(),
		order_amount: z.number().nullish(),
		service_charge: z.number().nullish(),
		service_tax: z.number().nullish(),
		settlement_amount: z.number().nullish(),
		settlement_currency: z.string().nullish(),
		transfer_utr: z.string().nullable().nullish(),
		transfer_time: z.string().nullable().nullish(),
		payment_time: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseVendorsItem178 = z
	.object({
		vendor_id: z.string().nullish(),
		settlement_id: z.int().nullish(),
		settlement_amount: z.number().nullish(),
		settlement_eligibility_date: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgsplitOrderReconResult179 = z
	.object({
		settlement: responseSettlement177.nullish(),
		refunds: z.array(z.record(z.string(), z.json())).nullish(),
		vendors: z.array(responseVendorsItem178).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args39 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	order_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputFilters180 = z.strictObject({
	start_date: z.string().optional(),
	end_date: z.string().optional(),
	order_ids: z.array(z.string()).optional(),
});
const inputPagination181 = z.strictObject({
	cursor: z.string().optional(),
	limit: z.int().optional(),
});
const inputPgesorderReconBody182 = z.strictObject({
	filters: inputFilters180,
	pagination: inputPagination181,
});
const responseSplitItem183 = z
	.object({
		merchant_vendor_id: z.string().nullish(),
		percentage: z.number().nullish(),
		tags: z.record(z.string(), z.json()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOrderSplitsItem184 = z
	.object({
		split: z.array(responseSplitItem183).nullish(),
		created_at: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDataItem185 = z
	.object({
		amount: z.number().nullish(),
		settlement_eligibility_time: z.string().nullish(),
		status: z.string().nullish(),
		merchant_order_id: z.string().nullish(),
		tx_time: z.string().nullish(),
		settled: z.string().nullish(),
		entity_id: z.string().nullish(),
		merchant_settlement_utr: z.string().nullish(),
		currency: z.string().nullish(),
		sale_type: z.string().nullish(),
		customer_name: z.string().nullish(),
		merchant_vendor_commission: z.string().nullish(),
		split_service_charge: z.string().nullish(),
		split_service_tax: z.string().nullish(),
		pg_service_tax: z.string().nullish(),
		pg_service_charge: z.string().nullish(),
		pg_charge_postpaid: z.string().nullish(),
		merchant_settlement_id: z.string().nullish(),
		added_on: z.string().nullish(),
		tags: z.string().nullish(),
		entity_type: z.string().nullish(),
		settlement_initiated_on: z.string().nullish(),
		settlement_time: z.string().nullish(),
		order_splits: z.array(responseOrderSplitsItem184).nullish(),
		eligible_split_balance: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgesorderReconResult186 = z
	.object({
		cursor: z.string().nullish(),
		data: z.array(responseDataItem185).nullish(),
		limit: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args40 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgesorderReconBody182.optional(),
});
const inputPgfetchReconBody187 = z.strictObject({
	pagination: z.strictObject({ limit: z.int(), cursor: z.string().optional() }),
	filters: z
		.strictObject({ start_date: z.string(), end_date: z.string() })
		.optional(),
});
const responseEventDetails188 = z
	.object({
		event_id: z.string().nullish(),
		event_type: z.string().nullish(),
		event_settlement_amount: z.number().nullish(),
		event_amount: z.number().nullish(),
		sale_type: z.string().nullish(),
		event_status: z.string().nullish(),
		entity: z.string().nullish(),
		event_time: z.string().nullish(),
		event_currency: z.string().nullish(),
		event_service_charge: z.number().nullish(),
		event_service_tax: z.number().nullish(),
		event_remarks: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentDetails189 = z
	.object({
		payment_amount: z.number().nullish(),
		payment_currency: z.string().nullish(),
		payment_time: z.string().nullish(),
		payment_group: z.string().nullish(),
		payment_service_charge: z.number().nullish(),
		payment_service_tax: z.number().nullish(),
		cf_payment_id: z.string().nullish(),
		status: z.string().nullish(),
		forex_conversion_handling_charge: z.string().nullish(),
		forex_conversion_handling_tax: z.string().nullish(),
		charges_currency: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSettlementDetails190 = z
	.object({
		cf_settlement_id: z.string().nullish(),
		settlement_date: z.string().nullish(),
		utr: z.string().nullish(),
		split_service_charge: z.number().nullish(),
		split_service_tax: z.number().nullish(),
		vendor_commission: z.number().nullish(),
		payment_from: z.string().nullish(),
		payment_till: z.string().nullish(),
		reason: z.string().nullish(),
		remarks: z.string().nullish(),
		service_charge: z.number().nullish(),
		service_tax: z.number().nullish(),
		settlement_charge: z.number().nullish(),
		settlement_initiated_on: z.string().nullish(),
		settlement_tax: z.number().nullish(),
		settlement_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDisputeDetails191 = z
	.object({
		closed_in_favor_of: z.string().nullish(),
		dispute_resolved_on: z.string().nullish(),
		dispute_category: z.string().nullish(),
		dispute_note: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseRefundDetails192 = z
	.object({
		refund_processed_at: z.string().nullish(),
		refund_arn: z.string().nullish(),
		refund_note: z.string().nullish(),
		refund_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDataItem193 = z
	.object({
		event_details: responseEventDetails188.nullish(),
		order_details: responseOrderDetails138.nullish(),
		payment_details: responsePaymentDetails189.nullish(),
		settlement_details: responseSettlementDetails190.nullish(),
		dispute_details: responseDisputeDetails191.nullish(),
		refund_details: responseRefundDetails192.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgfetchReconResult194 = z
	.object({
		cursor: z.string().nullish(),
		limit: z.int().nullish(),
		data: z.array(responseDataItem193).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args41 = z.strictObject({
	'Content-Type': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	Accept: z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgfetchReconBody187,
});
const responseDisputeType195 = z.literal([
	'DISPUTE',
	'CHARGEBACK',
	'RETRIEVAL',
	'PRE_ARBITRATION',
	'ARBITRATION',
]);
const responseDisputeStatus196 = z.literal([
	'DISPUTE_CREATED',
	'DISPUTE_DOCS_RECEIVED',
	'DISPUTE_UNDER_REVIEW',
	'DISPUTE_MERCHANT_WON',
	'DISPUTE_MERCHANT_LOST',
	'DISPUTE_MERCHANT_ACCEPTED',
	'DISPUTE_INSUFFICIENT_EVIDENCE',
	'CHARGEBACK_CREATED',
	'CHARGEBACK_DOCS_RECEIVED',
	'CHARGEBACK_UNDER_REVIEW',
	'CHARGEBACK_MERCHANT_WON',
	'CHARGEBACK_MERCHANT_LOST',
	'CHARGEBACK_MERCHANT_ACCEPTED',
	'CHARGEBACK_INSUFFICIENT_EVIDENCE',
	'RETRIEVAL_CREATED',
	'RETRIEVAL_DOCS_RECEIVED',
	'RETRIEVAL_UNDER_REVIEW',
	'RETRIEVAL_MERCHANT_WON',
	'RETRIEVAL_MERCHANT_LOST',
	'RETRIEVAL_MERCHANT_ACCEPTED',
	'RETRIEVAL_INSUFFICIENT_EVIDENCE',
	'PRE_ARBITRATION_CREATED',
	'PRE_ARBITRATION_DOCS_RECEIVED',
	'PRE_ARBITRATION_UNDER_REVIEW',
	'PRE_ARBITRATION_MERCHANT_WON',
	'PRE_ARBITRATION_MERCHANT_LOST',
	'PRE_ARBITRATION_MERCHANT_ACCEPTED',
	'PRE_ARBITRATION_INSUFFICIENT_EVIDENCE',
	'ARBITRATION_CREATED',
	'ARBITRATION_DOCS_RECEIVED',
	'ARBITRATION_CONTEST_REQUESTED',
	'ARBITRATION_UNDER_REVIEW',
	'ARBITRATION_MERCHANT_WON',
	'ARBITRATION_MERCHANT_LOST',
	'ARBITRATION_MERCHANT_ACCEPTED',
	'ARBITRATION_INSUFFICIENT_EVIDENCE',
]);
const responsePreferredEvidenceItem197 = z
	.object({
		document_type: z.string().nullish(),
		document_description: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDisputeEvidenceItem198 = z
	.object({
		document_id: z.int().nullish(),
		document_name: z.string().nullish(),
		document_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseOrderDetails199 = z
	.object({
		order_id: z.string().nullish(),
		order_currency: z.string().nullish(),
		order_amount: z.number().nullish(),
		cf_payment_id: z.string().nullish(),
		payment_currency: z.string().nullish(),
		payment_amount: z.number().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgfetchOrderDisputesResultItem200 = z
	.object({
		dispute_id: z.int().nullish(),
		dispute_type: responseDisputeType195.nullish(),
		reason_code: z.string().nullish(),
		reason_description: z.string().nullish(),
		dispute_amount: z.number().nullish(),
		dispute_amount_currency: z.string().nullish(),
		created_at: z.string().nullish(),
		respond_by: z.string().nullish(),
		updated_at: z.string().nullish(),
		resolved_at: z.string().nullish(),
		dispute_status: responseDisputeStatus196.nullish(),
		cf_dispute_remarks: z.string().nullish(),
		preferred_evidence: z.array(responsePreferredEvidenceItem197).nullish(),
		dispute_evidence: z.array(responseDisputeEvidenceItem198).nullish(),
		order_details: responseOrderDetails199.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args42 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	order_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const result42 = z.array(responsePgfetchOrderDisputesResultItem200);
const args43 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	cf_payment_id: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args44 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	dispute_id: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responsePgacceptDisputeByIdResult201 = z
	.object({
		dispute_id: z.int().nullish(),
		dispute_type: responseDisputeType195.nullish(),
		reason_code: z.string().nullish(),
		reason_description: z.string().nullish(),
		dispute_amount: z.number().nullish(),
		created_at: z.string().nullish(),
		respond_by: z.string().nullish(),
		updated_at: z.string().nullish(),
		resolved_at: z.string().nullish(),
		dispute_status: responseDisputeStatus196.nullish(),
		cf_dispute_remarks: z.string().nullish(),
		preferred_evidence: z.array(responsePreferredEvidenceItem197).nullish(),
		dispute_evidence: z.array(responseDisputeEvidenceItem198).nullish(),
		order_details: responseOrderDetails199.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args46 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	dispute_id: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ note: z.string().optional() }).optional(),
});
const inputFilters202 = z.strictObject({
	cf_settlement_ids: z.array(z.int()).optional(),
	settlement_utrs: z.array(z.string()).optional(),
	start_date_initiated_on: z.string().optional(),
	end_date_initiated_on: z.string().optional(),
	start_date_processed_on: z.string().optional(),
	end_date_processed_on: z.string().optional(),
	start_date: z.string().optional(),
	end_date: z.string().optional(),
});
const inputPgsettlementFetchReconBody203 = z.strictObject({
	pagination: z.strictObject({ limit: z.int(), cursor: z.string().optional() }),
	filters: inputFilters202,
});
const responseEventDetails204 = z
	.object({
		event_id: z.string().nullish(),
		event_type: z.string().nullish(),
		event_settlement_amount: z.number().nullish(),
		event_amount: z.number().nullish(),
		sale_type: z.string().nullish(),
		event_status: z.string().nullish(),
		entity: z.string().nullish(),
		event_time: z.string().nullish(),
		event_currency: z.string().nullish(),
		event_service_charge: z.number().nullish(),
		event_service_tax: z.number().nullish(),
		event_remarks: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePaymentDetails205 = z
	.object({
		payment_amount: z.number().nullish(),
		payment_currency: z.string().nullish(),
		payment_time: z.string().nullish(),
		payment_group: z.string().nullish(),
		payment_service_charge: z.number().nullish(),
		payment_service_tax: z.number().nullish(),
		cf_payment_id: z.string().nullish(),
		status: z.string().nullish(),
		forex_conversion_handling_charge: z.number().nullish(),
		forex_conversion_handling_tax: z.number().nullish(),
		charges_currency: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSettlementDetails206 = z
	.object({
		cf_settlement_id: z.string().nullish(),
		settlement_date: z.string().nullish(),
		settlement_utr: z.string().nullish(),
		split_service_charge: z.number().nullish(),
		split_service_tax: z.number().nullish(),
		vendor_commission: z.number().nullish(),
		payment_from: z.string().nullish(),
		payment_till: z.string().nullish(),
		reason: z.string().nullish(),
		remarks: z.string().nullish(),
		service_charge: z.number().nullish(),
		service_tax: z.number().nullish(),
		settlement_charge: z.number().nullish(),
		settlement_initiated_on: z.string().nullish(),
		settlement_tax: z.number().nullish(),
		settlement_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDisputeDetailsItem207 = z
	.object({
		closed_in_favor_of: z.string().nullish(),
		dispute_resolved_on: z.string().nullish(),
		dispute_category: z.string().nullish(),
		dispute_note: z.string().nullish(),
		resolved_on: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseDataItem208 = z
	.object({
		event_details: responseEventDetails204.nullish(),
		order_details: responseOrderDetails138.nullish(),
		payment_details: responsePaymentDetails205.nullish(),
		settlement_details: responseSettlementDetails206.nullish(),
		dispute_details: z.array(responseDisputeDetailsItem207).nullish(),
		refund_details: z.array(responseRefundDetails192).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgsettlementFetchReconResult209 = z
	.object({
		cursor: z.string().nullish(),
		limit: z.int().nullish(),
		data: z.array(responseDataItem208).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args47 = z.strictObject({
	'Content-Type': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	Accept: z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgsettlementFetchReconBody203,
});
const inputFilters210 = z.strictObject({
	cf_settlement_ids: z.array(z.string()).optional(),
	settlement_utrs: z.array(z.string()).optional(),
	settlement_status: z.array(responseStatus142).optional(),
	start_date: z.string().optional(),
	end_date: z.string().optional(),
});
const inputPgfetchSettlementsBody211 = z.strictObject({
	pagination: z.strictObject({ limit: z.int(), cursor: z.string().optional() }),
	filters: inputFilters210,
});
const responseDataItem212 = z
	.object({
		cf_settlement_id: z.string().nullish(),
		status: responseStatus142.nullish(),
		status_description: z.string().nullish(),
		settlement_utr: z.string().nullish(),
		payment_from: z.string().nullish(),
		payment_till: z.string().nullish(),
		settlement_initiated_on: z.string().nullish(),
		settlement_processed_on: z.string().nullish(),
		payment_amount: z.number().nullish(),
		pg_service_charge: z.number().nullish(),
		pg_service_tax: z.number().nullish(),
		adjustment: z.number().nullish(),
		settlement_charge: z.number().nullish(),
		settlement_tax: z.number().nullish(),
		split_service_charge: z.number().nullish(),
		split_service_tax: z.number().nullish(),
		vendor_commission: z.number().nullish(),
		amount_settled: z.number().nullish(),
		charge_type: responseChargeType139.nullish(),
		settlement_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgfetchSettlementsResult213 = z
	.object({
		cursor: z.string().nullable().nullish(),
		data: z.array(responseDataItem212).nullish(),
		limit: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args48 = z.strictObject({
	'Content-Type': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	Accept: z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgfetchSettlementsBody211,
});
const inputFilters214 = z.strictObject({
	settlement_id: z.int().optional(),
	merchant_vendor_id: z.string().optional(),
	start_date: z.string().optional(),
	end_date: z.string().optional(),
});
const inputPgesreconVendorBody215 = z.strictObject({
	pagination: z.strictObject({ limit: z.int(), cursor: z.string().optional() }),
	filters: inputFilters214,
});
const responseDataItem216 = z
	.object({
		amount: z.number().nullish(),
		settlement_eligibility_time: z.string().nullish(),
		merchant_order_id: z.string().nullish(),
		tx_time: z.string().nullish(),
		settlement_id: z.int().nullish(),
		settled: z.boolean().nullish(),
		fee: z.string().nullish(),
		tax: z.string().nullish(),
		entity_id: z.string().nullish(),
		type: z.string().nullish(),
		merchant_vendor_id: z.string().nullish(),
		added_on_time: z.string().nullish(),
		settlement_time: z.string().nullish(),
		settlement_utr: z.string().nullish(),
		currency: z.string().nullish(),
		debit: z.string().nullish(),
		credit: z.string().nullish(),
		refund_arn: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePgesreconVendorResult217 = z
	.object({
		cursor: z.string().nullish(),
		data: z.array(responseDataItem216).nullish(),
		limit: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args49 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'Content-Type': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgesreconVendorBody215,
});
const inputSposCreateTerminalBody218 = z.strictObject({
	terminal_id: z.string().min(3).max(100),
	terminal_phone_no: z.string().min(10).max(10),
	terminal_name: z.string().min(3).max(100),
	terminal_address: z.string().min(1).max(100).optional(),
	terminal_email: z.string().min(1).max(100),
	terminal_note: z.string().min(1).max(100).optional(),
	terminal_type: z.string().min(1).max(100),
	terminal_meta: z
		.strictObject({ terminal_operator: z.string().optional() })
		.optional(),
	terminal_vpa_prefix: z.string().min(1).max(45).optional(),
});
const responseTerminalMeta219 = z
	.object({ terminal_operator: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseSposCreateTerminalResult220 = z
	.object({
		added_on: z.string().nullish(),
		cf_terminal_id: z.int().nullish(),
		last_updated_on: z.string().nullish(),
		terminal_address: z.string().nullish(),
		terminal_email: z.string().nullish(),
		terminal_type: z.string().nullish(),
		teminal_id: z.string().nullish(),
		terminal_name: z.string().nullish(),
		terminal_note: z.string().nullish(),
		terminal_phone_no: z.string().nullish(),
		terminal_status: z.string().nullish(),
		terminal_meta: responseTerminalMeta219.nullish(),
		terminal_vpas: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args50 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSposCreateTerminalBody218,
});
const inputFilter221 = z.strictObject({
	start_date: z.string().optional(),
	end_date: z.string().optional(),
	cf_terminal_id: z.int().optional(),
	terminal_vpa: z.string().optional(),
	terminal_phone_no: z.string().optional(),
	payment_status: z.string().optional(),
	payment_group: z.string().optional(),
	sort_by: z.string().optional(),
	sort_order: z.string().optional(),
});
const inputPagination222 = z.strictObject({
	page_number: z.int().optional(),
	page_size: z.int().optional(),
});
const inputSposFetchTerminalTransactionsBody223 = z.strictObject({
	filter: inputFilter221.optional(),
	pagination: inputPagination222.optional(),
});
const responseSposFetchTerminalTransactionsResultItem224 = z
	.object({
		cf_terminal_id: z.int().nullish(),
		terminal_id: z.string().nullish(),
		terminal_vpa: z.string().nullish(),
		cf_payment_id: z.int().nullish(),
		payment_amount: z.number().nullish(),
		payment_mode: z.string().nullish(),
		payment_status: z.string().nullish(),
		payment_time: z.string().nullish(),
		error_details: responseErrorDetails125.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args51 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSposFetchTerminalTransactionsBody223.optional(),
});
const result51 = z.array(responseSposFetchTerminalTransactionsResultItem224);
const responseSposFetchTerminalQrcodesResultItem225 = z
	.object({
		bank_name: z.string().nullish(),
		qrcode: z.string().nullish(),
		qrcode_content: z.string().nullish(),
		qrcode_status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args52 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	terminal_phone_no: z.string().optional(),
	cf_terminal_id: z.int().optional(),
});
const result52 = z.array(responseSposFetchTerminalQrcodesResultItem225);
const inputSposCreateTerminalTransactionBody226 = z.strictObject({
	cf_order_id: z.string(),
	cf_terminal_id: z.int().optional(),
	payment_method: z.string().min(3).max(100).optional(),
	terminal_phone_no: z.string().min(10).max(10).optional(),
	add_invoice: z.boolean().optional(),
});
const responseSposCreateTerminalTransactionResult227 = z
	.object({
		cf_payment_id: z.int().nullish(),
		payment_amount: z.int().nullish(),
		payment_url: z.string().nullish(),
		qrcode: z.string().nullish(),
		timeout: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args53 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSposCreateTerminalTransactionBody226,
});
const inputSposOnboardSoundboxVpaBody228 = z.strictObject({
	vpa: z.string(),
	cf_terminal_id: z.int(),
	device_serial_no: z.string().optional(),
	merchant_name: z.string().optional(),
	language: z.string().optional(),
});
const responseSposOnboardSoundboxVpaResult229 = z
	.object({
		cf_terminal_id: z.int().nullish(),
		device_serial_no: z.string().nullish(),
		merchant_name: z.string().nullish(),
		language: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args54 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSposOnboardSoundboxVpaBody228,
});
const inputSposUpdateSoundboxVpaBody230 = z.strictObject({
	vpa: z.string(),
	cf_terminal_id: z.int(),
	merchant_name: z.string().optional(),
	language: z.string().optional(),
});
const args55 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	cf_terminal_id: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSposUpdateSoundboxVpaBody230,
});
const inputSposDemapSoundboxVpaBody231 = z.strictObject({
	cf_terminal_id: z.int(),
	device_serial_no: z.string().optional(),
});
const args56 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSposDemapSoundboxVpaBody231,
});
const result56 = z.array(responseSposOnboardSoundboxVpaResult229);
const args57 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	device_serial_no: z.string(),
	cf_terminal_id: z.int(),
});
const responseSposFetchTerminalTransactionResult232 = z
	.object({
		cf_payment_id: z.int().nullish(),
		order_id: z.string().nullish(),
		entity: z.string().nullish(),
		error_details: responseErrorDetails125.nullish(),
		is_captured: z.boolean().nullish(),
		order_amount: z.number().nullish(),
		payment_group: z.string().nullish(),
		payment_currency: z.string().nullish(),
		payment_amount: z.number().nullish(),
		payment_time: z.string().nullish(),
		payment_completion_time: z.string().nullish(),
		payment_status: responsePaymentStatus126.nullish(),
		payment_message: z.string().nullish(),
		auth_id: z.string().nullish(),
		payment_gateway_details: responsePaymentGatewayDetails128.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args58 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	utr: z.string(),
	cf_terminal_id: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputSposUpdateTerminalBody233 = z.strictObject({
	terminal_email: z.string().optional(),
	terminal_phone_no: z.string().min(10).max(10).optional(),
	terminal_meta: z
		.strictObject({ terminal_operator: z.string().optional() })
		.optional(),
	terminal_type: z.string(),
});
const responseSposUpdateTerminalResultItem234 = z
	.object({
		added_on: z.string().nullish(),
		cf_terminal_id: z.int().nullish(),
		last_updated_on: z.string().nullish(),
		terminal_address: z.string().nullish(),
		terminal_email: z.string().nullish(),
		terminal_type: z.string().nullish(),
		teminal_id: z.string().nullish(),
		terminal_name: z.string().nullish(),
		terminal_note: z.string().nullish(),
		terminal_phone_no: z.string().nullish(),
		terminal_status: z.string().nullish(),
		terminal_meta: responseTerminalMeta219.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args59 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	cf_terminal_id: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSposUpdateTerminalBody233,
});
const result59 = z.array(responseSposUpdateTerminalResultItem234);
const args60 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	cf_terminal_id: z
		.int()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ terminal_status: z.string() }),
});
const args61 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	terminal_phone_no: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputEntitySimulation235 = z.strictObject({
	payment_status: z.literal(['SUCCESS', 'FAILED', 'PENDING', 'USER_DROPPED']),
	payment_error_code: z.string().optional(),
});
const inputVbaSimulation236 = z.strictObject({
	vba_ifsc: z.string(),
	utr: z.string(),
	amount: z.number(),
	remitter_account: z.string(),
	remitter_ifsc: z.string(),
	remitter_name: z.string(),
	phone: z.string(),
});
const inputPgsimulatePaymentBody237 = z.strictObject({
	entity: z.literal(['PAYMENTS', 'SUBS_PAYMENTS', 'VBA_TRANSFER']),
	entity_id: z.string().optional(),
	entity_simulation: inputEntitySimulation235.optional(),
	vba_simulation: inputVbaSimulation236.optional(),
});
const responseEntitySimulation238 = z.object({
	payment_status: z.string(),
	payment_error_code: z.string().nullish(),
});
const responsePgsimulatePaymentResult239 = z
	.object({
		simulation_id: z.string().nullish(),
		entity: z.string().nullish(),
		entity_id: z.string().nullish(),
		entity_simulation: responseEntitySimulation238.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args62 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgsimulatePaymentBody237,
});
const args63 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	simulation_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputErrorReason240 = z.literal([
	'"Due to some technical issues, your amount will be settled in the next settlement cycle."',
	'"Bank account details you have provided is not active, write to care@cashfree.com with the updated account details."',
	'"Due to some technical issues at the bank, your amount will be settled in the next settlement cycle."',
	'"Beneficiary name you have provided is incorrect, write to care@cashfree.com with the updated details."',
	'"Unable to settle amount to this beneficiary account, write to care@cashfree.com with the updated account details."',
	'"Bank account details you have provided are invalid, write to care@cashfree.com with the updated account details."',
	'"The IFSC you have provided for the bank account is invalid, write to care@cashfree.com with the valid IFSC."',
]);
const inputPgsimulateSettlementBody241 = z.strictObject({
	merchantOrderIds: z.array(z.string()).optional(),
	txnTime: z.string().optional(),
	status: z.literal(['SUCCESS', 'FAILED', 'PENDING']).optional(),
	errorReason: inputErrorReason240.optional(),
});
const responsePgsimulateSettlementResult242 = z
	.object({
		simulation_id: z.string().nullish(),
		entity: z.string().nullish(),
		settlement_ids: z.array(z.number()).nullish(),
		simulation_status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args64 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgsimulateSettlementBody241,
});
const inputPgsimulateVendorSettlementBody243 = z.strictObject({
	merchant_vendor_id: z.string(),
	merchant_order_ids: z.array(z.string()).optional(),
	txn_time: z.string().optional(),
	status: z.literal(['INITIATED', 'SUCCESS', 'FAILED']),
	error_reason: z.string().optional(),
});
const responsePgsimulateVendorSettlementResult244 = z
	.object({
		simulation_id: z.string().nullish(),
		entity: z.string().nullish(),
		payout_ids: z.array(z.number()).nullish(),
		simulation_status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args66 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgsimulateVendorSettlementBody243,
});
const responseStatus245 = z.literal([
	'ACTIVE',
	'HOLD',
	'NOT_ACTIVE',
	'RISK_APPROVAL_PENDING',
	'RISK_REJECTED',
]);
const responsePgfetchEasySplitSandboxStatusResult246 = z
	.object({
		status: responseStatus245.nullish(),
		on_demand_enabled: z.boolean().nullish(),
		static_split_enabled: z.boolean().nullish(),
		vpa_enabled: z.boolean().nullish(),
		vendor_dashboard_enabled: z.boolean().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args67 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const responseAuthorizationDetails247 = z
	.object({
		authorization_amount: z.number().nullish(),
		authorization_amount_refund: z.boolean().nullish(),
		authorization_reference: z.string().nullish(),
		authorization_time: z.string().nullish(),
		authorization_status: z.string().nullish(),
		payment_id: z.string().nullish(),
		payment_group: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePlanDetails248 = z
	.object({
		plan_currency: z.string().nullish(),
		plan_id: z.string().nullish(),
		plan_interval_type: z.string().nullish(),
		plan_intervals: z.int().nullish(),
		plan_max_amount: z.number().nullish(),
		plan_max_cycles: z.int().nullish(),
		plan_name: z.string().nullish(),
		plan_note: z.string().nullish(),
		plan_recurring_amount: z.number().nullish(),
		plan_status: z.string().nullish(),
		plan_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSubscriptionMeta249 = z
	.object({ return_url: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseSubscriptionPaymentSplitsItem250 = z
	.object({ vendor_id: z.string().nullish(), percentage: z.number().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseSubsFetchSubscriptionResult251 = z
	.object({
		authorization_details: responseAuthorizationDetails247.nullish(),
		cf_subscription_id: z.string().nullish(),
		plan_details: responsePlanDetails248.nullish(),
		subscription_expiry_time: z.string().nullish(),
		subscription_first_charge_time: z.string().nullish(),
		subscription_id: z.string().nullish(),
		subscription_meta: responseSubscriptionMeta249.nullish(),
		subscription_note: z.string().nullish(),
		subscription_payment_splits: z
			.array(responseSubscriptionPaymentSplitsItem250)
			.nullish(),
		subscription_status: z.string().nullish(),
		subscription_tags: z.record(z.string(), z.json()).nullish(),
		next_schedule_date: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args68 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputCustomerDetails252 = z.strictObject({
	customer_name: z.string().optional(),
	customer_email: z.string(),
	customer_phone: z.string(),
	customer_bank_account_holder_name: z.string().optional(),
	customer_bank_account_number: z.string().optional(),
	customer_bank_ifsc: z.string().optional(),
	customer_bank_code: z.string().optional(),
	customer_bank_account_type: z.literal(['SAVINGS', 'CURRENT']).optional(),
});
const inputPlanDetails253 = z.strictObject({
	plan_id: z.string().optional(),
	plan_name: z.string().max(40).optional(),
	plan_type: z.string().optional(),
	plan_currency: z.string().optional(),
	plan_amount: z.number().optional(),
	plan_max_amount: z.number().optional(),
	plan_max_cycles: z.int().optional(),
	plan_intervals: z.int().optional(),
	plan_interval_type: z.string().optional(),
	plan_note: z.string().optional(),
});
const inputAuthorizationDetails254 = z.strictObject({
	authorization_amount: z.number().optional(),
	authorization_amount_refund: z.boolean().optional(),
	payment_methods: z.array(z.string()).optional(),
});
const inputSubscriptionMeta255 = z.strictObject({
	return_url: z.string().optional(),
	notification_channel: z.array(z.string()).optional(),
	session_id_expiry: z.string().optional(),
});
const inputSubscriptionPaymentSplitsItem256 = z.strictObject({
	vendor_id: z.string().optional(),
	percentage: z.number().optional(),
});
const inputSubsCreateSubscriptionBody257 = z.strictObject({
	subscription_id: z.string().min(1).max(250),
	customer_details: inputCustomerDetails252,
	plan_details: inputPlanDetails253,
	authorization_details: inputAuthorizationDetails254.optional(),
	subscription_meta: inputSubscriptionMeta255.optional(),
	subscription_expiry_time: z.string().optional(),
	subscription_first_charge_time: z.string().optional(),
	subscription_tags: z.record(z.string(), z.json()).optional(),
	subscription_payment_splits: z
		.array(inputSubscriptionPaymentSplitsItem256)
		.optional(),
});
const args69 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSubsCreateSubscriptionBody257,
});
const inputActionDetails258 = z.strictObject({
	next_scheduled_time: z.string().optional(),
	plan_id: z.string().optional(),
});
const inputSubsManageSubscriptionBody259 = z.strictObject({
	subscription_id: z.string(),
	action: z.string(),
	action_details: inputActionDetails258.optional(),
});
const args70 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSubsManageSubscriptionBody259,
});
const args71 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	plan_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputSubsCreatePlanBody260 = z.strictObject({
	plan_id: z.string().min(1).max(40),
	plan_name: z.string().min(1).max(40),
	plan_type: z.string(),
	plan_currency: z.string().optional(),
	plan_recurring_amount: z.number().optional(),
	plan_max_amount: z.number(),
	plan_max_cycles: z.int().optional(),
	plan_intervals: z.int().optional(),
	plan_interval_type: z.string().optional(),
	plan_note: z.string().optional(),
});
const args72 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSubsCreatePlanBody260,
});
const responseFailureDetails261 = z
	.object({ failure_reason: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseSubsFetchSubscriptionPaymentsResultItem262 = z
	.object({
		authorization_details: responseAuthorizationDetails247.nullish(),
		cf_payment_id: z.string().nullish(),
		cf_subscription_id: z.string().nullish(),
		cf_txn_id: z.string().nullish(),
		cf_order_id: z.string().nullish(),
		failure_details: responseFailureDetails261.nullish(),
		payment_amount: z.number().nullish(),
		payment_id: z.string().nullish(),
		payment_initiated_date: z.string().nullish(),
		payment_remarks: z.string().nullish(),
		payment_schedule_date: z.string().nullish(),
		payment_status: z.string().nullish(),
		payment_type: z.string().nullish(),
		retry_attempts: z.int().nullish(),
		subscription_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const result73 = z.array(responseSubsFetchSubscriptionPaymentsResultItem262);
const args74 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	payment_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputSubsManageSubscriptionPaymentBody263 = z.strictObject({
	subscription_id: z.string(),
	payment_id: z.string(),
	action: z.string(),
	action_details: z
		.strictObject({ next_scheduled_time: z.string().optional() })
		.optional(),
});
const args75 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	payment_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSubsManageSubscriptionPaymentBody263,
});
const responseSubsFetchSubscriptionRefundResult264 = z
	.object({
		payment_id: z.string().nullish(),
		cf_payment_id: z.string().nullish(),
		refund_id: z.string().nullish(),
		cf_refund_id: z.string().nullish(),
		refund_amount: z.number().nullish(),
		refund_note: z.string().nullish(),
		refund_speed: z.string().nullish(),
		refund_status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args76 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	refund_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const inputSubsCreateRefundBody265 = z.strictObject({
	cf_payment_id: z.number().optional(),
	subscription_id: z.string(),
	payment_id: z.string(),
	refund_id: z.string(),
	refund_amount: z.number(),
	refund_note: z.string().optional(),
	refund_speed: z.string().optional(),
});
const args77 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	subscription_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputSubsCreateRefundBody265,
});
const inputUpi266 = z.strictObject({
	channel: z.string().optional(),
	upi_id: z.string().optional(),
});
const inputEnach267 = z.strictObject({
	account_bank_code: z.string().optional(),
	account_holder_name: z.string().optional(),
	account_ifsc: z.string().optional(),
	account_number: z.string().optional(),
	account_type: z.literal(['SAVINGS', 'CURRENT']).optional(),
	auth_mode: z.string().optional(),
	channel: z.string().optional(),
});
const inputPnach268 = z.strictObject({
	account_bank_code: z.string().optional(),
	account_holder_name: z.string().optional(),
	account_ifsc: z.string().optional(),
	account_number: z.string().optional(),
	account_type: z.string().optional(),
	channel: z.string().optional(),
	mandate_creation_date: z.string().optional(),
	mandate_start_date: z.string().optional(),
});
const inputCard269 = z.strictObject({
	card_cvv: z.string().optional(),
	card_expiry_mm: z.string().optional(),
	card_expiry_yy: z.string().optional(),
	card_holder_name: z.string().optional(),
	card_network: z.string().optional(),
	card_number: z.string().optional(),
	card_type: z.string().optional(),
	channel: z.string().optional(),
});
const inputPaymentMethod270 = z.union([
	z.strictObject({ upi: inputUpi266.optional() }),
	z.strictObject({ enach: inputEnach267.optional() }),
	z.strictObject({ pnach: inputPnach268.optional() }),
	z.strictObject({ card: inputCard269.optional() }),
]);
const inputSubsCreatePaymentBody271 = z.strictObject({
	subscription_id: z.string(),
	subscription_session_id: z.string().optional(),
	payment_id: z.string(),
	payment_amount: z.number().optional(),
	payment_schedule_date: z.string().optional(),
	payment_remarks: z.string().optional(),
	payment_type: z.string(),
	payment_method: inputPaymentMethod270.optional(),
	payment_tags: z.record(z.string(), z.string()).optional(),
});
const responseSubsCreatePaymentResult272 = z
	.object({
		cf_payment_id: z.string().nullish(),
		failure_details: responseFailureDetails261.nullish(),
		payment_amount: z.number().nullish(),
		payment_id: z.string().nullish(),
		payment_initiated_date: z.string().nullish(),
		payment_status: z.string().nullish(),
		payment_type: z.string().nullish(),
		subscription_id: z.string().nullish(),
		data: z.record(z.string(), z.json()).nullish(),
		payment_tags: z.record(z.string(), z.string()).nullable().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args78 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-device': z
		.literal(['mobile', 'desktop', 'tablet'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-os': z
		.literal(['ios'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-rendering-type': z
		.literal(['mweb', 'webview', 'native'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-client-browser': z
		.literal(['safari', 'chrome', 'firefox', 'edge'])
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSubsCreatePaymentBody271,
});
const inputSubsCreateControlledNotificationBody273 = z.strictObject({
	notification_id: z.string(),
	payment_amount: z.number(),
	payment_id: z.string(),
	payment_remarks: z.string().optional(),
	payment_schedule_date: z.string().optional(),
	subscription_id: z.string(),
});
const responseSubsCreateControlledNotificationResult274 = z
	.object({
		cf_notification_id: z.string().nullish(),
		cf_payment_id: z.string().nullish(),
		notification_id: z.string().nullish(),
		notification_initiated_time: z.string().nullish(),
		notification_status: z.string().nullish(),
		payment_amount: z.number().nullish(),
		payment_id: z.string().nullish(),
		payment_status: z.string().nullish(),
		subscription_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args79 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSubsCreateControlledNotificationBody273,
});
const responseNotificationFailureDetails275 = z
	.object({
		failure_reason: z.string().nullish(),
		failure_error_code: z.string().nullish(),
		failure_sub_error_code: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSubsFetchControlledNotificationResult276 = z
	.object({
		cf_notification_id: z.string().nullish(),
		cf_order_id: z.string().nullish(),
		cf_payment_id: z.string().nullish(),
		cf_subscription_id: z.string().nullish(),
		cf_txn_id: z.string().nullish(),
		notification_attempted_time: z.string().nullish(),
		notification_completed_time: z.string().nullish(),
		notification_failure_details:
			responseNotificationFailureDetails275.nullish(),
		notification_id: z.string().nullish(),
		notification_initiated_time: z.string().nullish(),
		notification_status: z.string().nullish(),
		payment_amount: z.number().nullish(),
		payment_id: z.string().nullish(),
		payment_remarks: z.string().nullish(),
		payment_status: z.string().nullish(),
		subscription_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args80 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	payment_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	notification_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args81 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	payment_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const result81 = z.array(responseSubsFetchControlledNotificationResult276);
const inputSubsCreateControlledExecutionBody277 = z.strictObject({
	execution_id: z.string(),
	payment_id: z.string(),
});
const responseSubsCreateControlledExecutionResult278 = z
	.object({
		cf_execution_id: z.string().nullish(),
		cf_payment_id: z.string().nullish(),
		execution_id: z.string().nullish(),
		execution_initiated_time: z.string().nullish(),
		execution_status: z.string().nullish(),
		payment_amount: z.number().nullish(),
		payment_id: z.string().nullish(),
		payment_status: z.string().nullish(),
		subscription_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args82 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSubsCreateControlledExecutionBody277,
});
const responseSubsFetchControlledExecutionResult279 = z
	.object({
		cf_execution_id: z.string().nullish(),
		cf_order_id: z.string().nullish(),
		cf_payment_id: z.string().nullish(),
		cf_subscription_id: z.string().nullish(),
		cf_txn_id: z.string().nullish(),
		execution_attempted_time: z.string().nullish(),
		execution_completed_time: z.string().nullish(),
		execution_id: z.string().nullish(),
		execution_initiated_time: z.string().nullish(),
		execution_status: z.string().nullish(),
		failure_details: responseNotificationFailureDetails275.nullish(),
		payment_amount: z.number().nullish(),
		payment_id: z.string().nullish(),
		payment_remarks: z.string().nullish(),
		payment_status: z.string().nullish(),
		subscription_id: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args83 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	payment_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	execution_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const result84 = z.array(responseSubsFetchControlledExecutionResult279);
const inputSubscriptionEligibilityBody280 = z.strictObject({
	queries: z.strictObject({ subscription_id: z.string() }),
	filters: inputFilters25.optional(),
});
const responseFrequentBankDetailsItem281 = z
	.object({
		bank_id: z.string().nullish(),
		bank_name: z.string().nullish(),
		account_auth_modes: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseAvailableHandlesItem282 = z
	.object({ handle: z.string().nullish(), application: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseEntityDetails283 = z
	.object({
		account_types: z.array(z.string()).nullish(),
		frequent_bank_details: z
			.array(responseFrequentBankDetailsItem281)
			.nullish(),
		all_bank_details: z.array(responseFrequentBankDetailsItem281).nullish(),
		available_handles: z.array(responseAvailableHandlesItem282).nullish(),
		allowed_card_types: z.array(z.string()).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseTypeItem284 = z
	.object({
		eligibility: z.boolean().nullish(),
		entity_type: z.string().nullish(),
		entity_value: z.string().nullish(),
		entity_details: responseEntityDetails283.nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseSubscriptionEligibilityResult285 = z
	.object({ type: z.array(responseTypeItem284).nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const args85 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputSubscriptionEligibilityBody280,
});
const responseData286 = z
	.object({
		paymentId: z.int().nullish(),
		status: z.string().nullish(),
		link: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseGenerateTransactionReturnSummaryResult287 = z
	.object({
		data: responseData286.nullish(),
		message: z.string().nullish(),
		status: z.int().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePggetCardBinResult288 = z
	.object({
		bank_name: z.string().nullish(),
		country_code: z.string().nullish(),
		scheme: z.string().nullish(),
		sub_type: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args87 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: z.strictObject({ card_number: z.string() }),
});
const inputPgcreateParBody289 = z.strictObject({
	card_number: z.string(),
	card_cvv: z.string(),
	card_expiry_mm: z.string(),
	card_expiry_yy: z.string(),
	card_type: z.literal(['PLAIN_CARD']).optional(),
});
const responsePgcreateParResult290 = z
	.object({ par: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const args88 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgcreateParBody289,
});
const responseIncidentsItem291 = z
	.object({
		incident_id: z.string().nullish(),
		incident_impact: z.literal(['HIGH', 'MEDIUM', 'LOW']).nullish(),
		incident_message: z.string().nullish(),
		incident_start_time: z.string().nullish(),
		incident_end_time: z.string().nullable().nullish(),
		incident_status: z.literal(['ACTIVE', 'UPCOMING', 'RESOLVED']).nullish(),
		incident_type: z.literal(['SCHEDULED', 'UNSCHEDULED']).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responseFetchActiveEcosystemDowntimesResult292 = z
	.object({
		count: z.int().nullish(),
		incidents: z.array(responseIncidentsItem291).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args89 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	incident_id: z.string().optional(),
	incident_status: z
		.array(z.literal(['ACTIVE', 'UPCOMING', 'RESOLVED']))
		.optional(),
	incident_impact: z.array(z.literal(['HIGH', 'MEDIUM', 'LOW'])).optional(),
	incident_type: z.array(z.literal(['SCHEDULED', 'UNSCHEDULED'])).optional(),
	incident_start_time: z.iso.datetime({ offset: true }).optional(),
	incident_end_time: z.iso.datetime({ offset: true }).optional(),
	payment_method: z
		.array(z.literal(['UPI', 'CARD', 'NET_BANKING', 'WALLET']))
		.optional(),
});
const responseFetchDowntimeByIdResult293 = z
	.object({
		incident_id: z.string().nullish(),
		incident_impact: z.literal(['HIGH', 'MEDIUM', 'LOW']).nullish(),
		incident_message: z.string().nullish(),
		incident_start_time: z.string().nullish(),
		incident_end_time: z.string().nullable().nullish(),
		incident_status: z.literal(['ACTIVE', 'UPCOMING', 'RESOLVED']).nullish(),
		incident_type: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args90 = z.strictObject({
	id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
});
const inputAuthorizationData294 = z.strictObject({
	authentication_token: z.string().optional(),
	directory_server_transaction_id: z.string().optional(),
	three_ds_server_transaction_id: z.string().optional(),
	eci: z.string().optional(),
	token_number: z.string().optional(),
	token_expiry_year: z.string().optional(),
	token_expiry_month: z.string().optional(),
	token_cryptogram: z.string().optional(),
	transaction_type: z.literal(['ALT_ID', 'TOKEN', 'APPLE_PAY']).optional(),
});
const inputPgpayOrderAuthorizeOnlyBody295 = z.strictObject({
	payment_session_id: z.string(),
	authorization_data: inputAuthorizationData294,
});
const args91 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPgpayOrderAuthorizeOnlyBody295,
});
const inputTransferMode296 = z.literal([
	'banktransfer',
	'imps',
	'neft',
	'rtgs',
	'upi',
	'paytm',
	'amazonpay',
	'card',
	'cardupi',
]);
const inputBeneficiaryInstrumentDetails297 = z.strictObject({
	bank_account_number: z.string().optional(),
	bank_ifsc: z.string().optional(),
	vpa: z.string().optional(),
});
const inputBeneficiaryContactDetails298 = z.strictObject({
	beneficiary_email: z.string().optional(),
	beneficiary_phone: z.string().optional(),
	beneficiary_country_code: z.string().optional(),
	beneficiary_address: z.string().optional(),
	beneficiary_city: z.string().optional(),
	beneficiary_state: z.string().optional(),
	beneficiary_postal_code: z.string().optional(),
});
const inputBeneficiaryDetails299 = z.strictObject({
	beneficiary_id: z.string().optional(),
	beneficiary_name: z.string().optional(),
	beneficiary_instrument_details:
		inputBeneficiaryInstrumentDetails297.optional(),
	beneficiary_contact_details: inputBeneficiaryContactDetails298.optional(),
});
const inputTransfersItem300 = z.strictObject({
	transfer_id: z.string().max(40),
	transfer_amount: z.number(),
	transfer_currency: z.string().optional(),
	transfer_mode: inputTransferMode296.optional(),
	beneficiary_details: inputBeneficiaryDetails299.optional(),
	transfer_remarks: z.string().max(70).optional(),
	fundsource_id: z.string().optional(),
});
const inputPayoutInitiateBatchTransferBody301 = z.strictObject({
	batch_transfer_id: z.string().max(60),
	transfers: z.array(inputTransfersItem300).optional(),
});
const responsePayoutInitiateBatchTransferResult302 = z
	.object({
		batch_transfer_id: z.string().nullish(),
		cf_batch_transfer_id: z.string().nullish(),
		status: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args92 = z.strictObject({
	'x-api-version': z
		.literal(['2024-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-cf-signature': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPayoutInitiateBatchTransferBody301.optional(),
});
const responseBeneficiaryDetails303 = z
	.object({ beneficiary_id: z.string().nullish() })
	.refine((value: object) => Object.keys(value).length > 0);
const responseTransfersItem304 = z
	.object({
		transfer_id: z.string().nullish(),
		cf_transfer_id: z.string().nullish(),
		status: z.string().nullish(),
		beneficiary_details: responseBeneficiaryDetails303.nullish(),
		transfer_amount: z.number().nullish(),
		transfer_service_charge: z.number().nullish(),
		transfer_service_tax: z.number().nullish(),
		transfer_mode: z.string().nullish(),
		transfer_utr: z.string().nullish(),
		fundsource_id: z.string().nullish(),
		added_on: z.string().nullish(),
		updated_on: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const responsePayoutFetchBatchTransferResult305 = z
	.object({
		batch_transfer_id: z.string().nullish(),
		cf_batch_transfer_id: z.string().nullish(),
		status: z.string().nullish(),
		transfers: z.array(responseTransfersItem304).nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args93 = z.strictObject({
	'x-api-version': z
		.literal(['2024-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-cf-signature': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	cf_batch_transfer_id: z.string().optional(),
	batch_transfer_id: z.string().optional(),
	transfer_id: z.string().optional(),
});
const inputBeneficiaryInstrumentDetails306 = z.strictObject({
	bank_account_number: z.string().min(4).max(25).optional(),
	bank_ifsc: z.string().optional(),
	vpa: z.string().optional(),
});
const inputBeneficiaryContactDetails307 = z.strictObject({
	beneficiary_email: z.string().max(200).optional(),
	beneficiary_phone: z.string().optional(),
	beneficiary_country_code: z.string().optional(),
	beneficiary_address: z.string().optional(),
	beneficiary_city: z.string().optional(),
	beneficiary_state: z.string().optional(),
	beneficiary_postal_code: z.string().optional(),
});
const inputPayoutCreateBeneficiaryBody308 = z.strictObject({
	beneficiary_id: z.string().max(50),
	beneficiary_name: z.string().max(100),
	beneficiary_instrument_details:
		inputBeneficiaryInstrumentDetails306.optional(),
	beneficiary_contact_details: inputBeneficiaryContactDetails307.optional(),
});
const responseBeneficiaryStatus309 = z.literal([
	'VERIFIED',
	'INVALID',
	'INITIATED',
	'CANCELLED',
	'FAILED',
	'DELETED',
]);
const responsePayoutCreateBeneficiaryResult310 = z
	.object({
		beneficiary_id: z.string().nullish(),
		beneficiary_name: z.string().nullish(),
		beneficiary_status: responseBeneficiaryStatus309.nullish(),
		added_on: z.string().nullish(),
	})
	.refine((value: object) => Object.keys(value).length > 0);
const args94 = z.strictObject({
	'x-api-version': z
		.literal(['2024-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-cf-signature': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPayoutCreateBeneficiaryBody308.optional(),
});
const args95 = z.strictObject({
	'x-api-version': z
		.literal(['2024-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-cf-signature': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	beneficiary_id: z.string().max(50).optional(),
	bank_account_number: z.string().min(4).max(25).optional(),
	bank_ifsc: z.string().min(11).max(11).optional(),
});
const args96 = z.strictObject({
	'x-api-version': z
		.literal(['2024-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-cf-signature': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	beneficiary_id: z.string().max(50).optional(),
});
const args97 = z.strictObject({
	'x-api-version': z
		.literal(['2024-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-cf-signature': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	cf_transfer_id: z.string().optional(),
	transfer_id: z.string().optional(),
});
const inputCardDetails311 = z.strictObject({
	card_token: z.string().optional(),
	card_network_type: z.literal(['VISA', 'MASTERCARD']).optional(),
	card_cryptogram: z.string().optional(),
	card_token_expiry: z.string().optional(),
	card_type: z.string().optional(),
	card_token_PAN_sequence_number: z.string().optional(),
});
const inputBeneficiaryInstrumentDetails312 = z.strictObject({
	bank_account_number: z.string().optional(),
	bank_ifsc: z.string().optional(),
	vpa: z.string().optional(),
	card_details: inputCardDetails311.optional(),
});
const inputBeneficiaryDetails313 = z.strictObject({
	beneficiary_id: z.string().optional(),
	beneficiary_name: z.string().optional(),
	beneficiary_instrument_details:
		inputBeneficiaryInstrumentDetails312.optional(),
	beneficiary_contact_details: inputBeneficiaryContactDetails298.optional(),
});
const inputPayoutInitiateTransferBody314 = z.strictObject({
	transfer_id: z.string().max(40),
	transfer_amount: z.number(),
	transfer_currency: z.string().optional(),
	transfer_mode: inputTransferMode296.optional(),
	beneficiary_details: inputBeneficiaryDetails313,
	transfer_remarks: z.string().max(70).optional(),
	fundsource_id: z.string().optional(),
});
const args98 = z.strictObject({
	'x-api-version': z
		.literal(['2024-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	'x-cf-signature': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	body: inputPayoutInitiateTransferBody314.optional(),
});
const args99 = z.strictObject({
	'x-api-version': z
		.literal(['2026-01-01'])
		.refine((value) => /^[ -~]+$/.test(String(value))),
	'x-request-id': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	customer_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	'x-idempotency-key': z
		.string()
		.refine((value) => /^[ -~]+$/.test(String(value)))
		.optional(),
	instrument_type: z.literal(['card']),
});
const result99 = z.array(responsePgcustomerFetchInstrumentResult5);
const operations: {
	'customers.pgcreateCustomer': ReturnType<
		typeof operation<typeof args0, typeof responsePgcreateCustomerResult2>
	>;
	'tokenVault.pgcustomerFetchInstrument': ReturnType<
		typeof operation<
			typeof args1,
			typeof responsePgcustomerFetchInstrumentResult5
		>
	>;
	'tokenVault.pgcustomerDeleteInstrument': ReturnType<
		typeof operation<
			typeof args1,
			typeof responsePgcustomerDeleteInstrumentResult6
		>
	>;
	'eligibility.pgeligibilityFetchCardlessEmi': ReturnType<
		typeof operation<typeof args3, typeof result3>
	>;
	'eligibility.pgeligibilityFetchOffers': ReturnType<
		typeof operation<typeof args4, typeof result4>
	>;
	'eligibility.pgeligibilityFetchPaylater': ReturnType<
		typeof operation<typeof args3, typeof result5>
	>;
	'eligibility.pgeligibilityFetchPaymentMethods': ReturnType<
		typeof operation<typeof args6, typeof result6>
	>;
	'paymentLinks.pgcreateLink': ReturnType<
		typeof operation<typeof args7, typeof responsePgcreateLinkResult43>
	>;
	'paymentLinks.pgfetchLink': ReturnType<
		typeof operation<typeof args8, typeof responsePgcreateLinkResult43>
	>;
	'paymentLinks.pgcancelLink': ReturnType<
		typeof operation<typeof args9, typeof responsePgcreateLinkResult43>
	>;
	'paymentLinks.pglinkFetchOrders': ReturnType<
		typeof operation<typeof args10, typeof result10>
	>;
	'offers.pgcreateOffer': ReturnType<
		typeof operation<typeof args11, typeof responseEntityDetails21>
	>;
	'offers.pgfetchOffer': ReturnType<
		typeof operation<typeof args12, typeof responseEntityDetails21>
	>;
	'orders.pgcreateOrder': ReturnType<
		typeof operation<typeof args13, typeof responsePgcreateOrderResult87>
	>;
	'payments.pgorderAuthenticatePayment': ReturnType<
		typeof operation<
			typeof args14,
			typeof responsePgorderAuthenticatePaymentResult89
		>
	>;
	'payments.pgpayOrder': ReturnType<
		typeof operation<typeof args15, typeof responsePgpayOrderResult106>
	>;
	'orders.pgfetchOrder': ReturnType<
		typeof operation<typeof args16, typeof responsePgcreateOrderResult87>
	>;
	'orders.pgterminateOrder': ReturnType<
		typeof operation<typeof args17, typeof responsePgcreateOrderResult87>
	>;
	'orders.pgfetchOrderExtendedData': ReturnType<
		typeof operation<
			typeof args16,
			typeof responsePgfetchOrderExtendedDataResult116
		>
	>;
	'orders.pgupdateOrderExtendedData': ReturnType<
		typeof operation<
			typeof args19,
			typeof responsePgupdateOrderExtendedDataResult123
		>
	>;
	'payments.pgauthorizeOrder': ReturnType<
		typeof operation<typeof args20, typeof responsePgauthorizeOrderResult130>
	>;
	'payments.pgorderFetchPayments': ReturnType<
		typeof operation<typeof args16, typeof result21>
	>;
	'payments.pgorderFetchPayment': ReturnType<
		typeof operation<typeof args22, typeof responsePgauthorizeOrderResult130>
	>;
	'refunds.pgorderCreateRefund': ReturnType<
		typeof operation<typeof args23, typeof responsePgorderCreateRefundResult136>
	>;
	'refunds.pgorderFetchRefunds': ReturnType<
		typeof operation<typeof args16, typeof result24>
	>;
	'refunds.pgorderFetchRefund': ReturnType<
		typeof operation<typeof args25, typeof responsePgorderCreateRefundResult136>
	>;
	'refunds.pgorderUpdateRefund': ReturnType<
		typeof operation<typeof args26, typeof responsePgorderCreateRefundResult136>
	>;
	'settlements.pgorderFetchSettlement': ReturnType<
		typeof operation<
			typeof args16,
			typeof responsePgorderFetchSettlementResult144
		>
	>;
	'settlements.markForSettlement': ReturnType<
		typeof operation<typeof args28, typeof responseMarkForSettlementResult148>
	>;
	'easySplit.pgesfetchVendors': ReturnType<
		typeof operation<typeof args29, typeof responsePgesfetchVendorsResult152>
	>;
	'easySplit.pgesupdateVendors': ReturnType<
		typeof operation<typeof args30, typeof responsePgesupdateVendorsResult158>
	>;
	'easySplit.pgescreateVendors': ReturnType<
		typeof operation<typeof args31, typeof responsePgescreateVendorsResult160>
	>;
	'easySplit.pgesgetVendorsDocs': ReturnType<
		typeof operation<typeof args29, typeof responsePgesgetVendorsDocsResult161>
	>;
	'easySplit.pgesgetVendorBalance': ReturnType<
		typeof operation<
			typeof args29,
			typeof responsePgesgetVendorBalanceResult162
		>
	>;
	'easySplit.pgesgetVendorBalanceTransferCharges': ReturnType<
		typeof operation<
			typeof args34,
			typeof responsePgesgetVendorBalanceTransferChargesResult163
		>
	>;
	'easySplit.pgescreateOnDemandTransfer': ReturnType<
		typeof operation<
			typeof args35,
			typeof responsePgescreateOnDemandTransferResult167
		>
	>;
	'easySplit.pgorderSplitAfterPayment': ReturnType<
		typeof operation<
			typeof args36,
			typeof responsePgorderSplitAfterPaymentResult170
		>
	>;
	'easySplit.pgorderStaticSplit': ReturnType<
		typeof operation<typeof args37, typeof responsePgorderStaticSplitResult174>
	>;
	'easySplit.pgescreateAdjustment': ReturnType<
		typeof operation<
			typeof args38,
			typeof responsePgescreateAdjustmentResult176
		>
	>;
	'easySplit.pgsplitOrderRecon': ReturnType<
		typeof operation<typeof args39, typeof responsePgsplitOrderReconResult179>
	>;
	'easySplit.pgesorderRecon': ReturnType<
		typeof operation<typeof args40, typeof responsePgesorderReconResult186>
	>;
	'pgReconciliation.pgfetchRecon': ReturnType<
		typeof operation<typeof args41, typeof responsePgfetchReconResult194>
	>;
	'disputes.pgfetchOrderDisputes': ReturnType<
		typeof operation<typeof args42, typeof result42>
	>;
	'disputes.pgfetchPaymentDisputes': ReturnType<
		typeof operation<typeof args43, typeof result42>
	>;
	'disputes.pgfetchDisputeById': ReturnType<
		typeof operation<
			typeof args44,
			typeof responsePgfetchOrderDisputesResultItem200
		>
	>;
	'disputes.pgacceptDisputeById': ReturnType<
		typeof operation<typeof args44, typeof responsePgacceptDisputeByIdResult201>
	>;
	'disputes.pgcontestArbitrationById': ReturnType<
		typeof operation<
			typeof args46,
			typeof responsePgfetchOrderDisputesResultItem200
		>
	>;
	'settlementReconciliation.pgsettlementFetchRecon': ReturnType<
		typeof operation<
			typeof args47,
			typeof responsePgsettlementFetchReconResult209
		>
	>;
	'settlementReconciliation.pgfetchSettlements': ReturnType<
		typeof operation<typeof args48, typeof responsePgfetchSettlementsResult213>
	>;
	'reconciliation.pgesreconVendor': ReturnType<
		typeof operation<typeof args49, typeof responsePgesreconVendorResult217>
	>;
	'softPos.sposCreateTerminal': ReturnType<
		typeof operation<typeof args50, typeof responseSposCreateTerminalResult220>
	>;
	'softPos.sposFetchTerminalTransactions': ReturnType<
		typeof operation<typeof args51, typeof result51>
	>;
	'softPos.sposFetchTerminalQrcodes': ReturnType<
		typeof operation<typeof args52, typeof result52>
	>;
	'softPos.sposCreateTerminalTransaction': ReturnType<
		typeof operation<
			typeof args53,
			typeof responseSposCreateTerminalTransactionResult227
		>
	>;
	'softPos.sposOnboardSoundboxVpa': ReturnType<
		typeof operation<
			typeof args54,
			typeof responseSposOnboardSoundboxVpaResult229
		>
	>;
	'softPos.sposUpdateSoundboxVpa': ReturnType<
		typeof operation<
			typeof args55,
			typeof responseSposOnboardSoundboxVpaResult229
		>
	>;
	'softPos.sposDemapSoundboxVpa': ReturnType<
		typeof operation<typeof args56, typeof result56>
	>;
	'softPos.sposFetchTerminalSoundboxVpa': ReturnType<
		typeof operation<typeof args57, typeof result56>
	>;
	'softPos.sposFetchTerminalTransaction': ReturnType<
		typeof operation<
			typeof args58,
			typeof responseSposFetchTerminalTransactionResult232
		>
	>;
	'softPos.sposUpdateTerminal': ReturnType<
		typeof operation<typeof args59, typeof result59>
	>;
	'softPos.sposUpdateTerminalStatus': ReturnType<
		typeof operation<typeof args60, typeof result59>
	>;
	'softPos.sposFetchTerminal': ReturnType<
		typeof operation<typeof args61, typeof responseSposCreateTerminalResult220>
	>;
	'simulation.pgsimulatePayment': ReturnType<
		typeof operation<typeof args62, typeof responsePgsimulatePaymentResult239>
	>;
	'simulation.pgfetchSimulation': ReturnType<
		typeof operation<typeof args63, typeof responsePgsimulatePaymentResult239>
	>;
	'simulation.pgsimulateSettlement': ReturnType<
		typeof operation<
			typeof args64,
			typeof responsePgsimulateSettlementResult242
		>
	>;
	'simulation.pgfetchSettlementSimulation': ReturnType<
		typeof operation<
			typeof args63,
			typeof responsePgsimulateSettlementResult242
		>
	>;
	'simulation.pgsimulateVendorSettlement': ReturnType<
		typeof operation<
			typeof args66,
			typeof responsePgsimulateVendorSettlementResult244
		>
	>;
	'simulation.pgfetchEasySplitSandboxStatus': ReturnType<
		typeof operation<
			typeof args67,
			typeof responsePgfetchEasySplitSandboxStatusResult246
		>
	>;
	'subscription.subsFetchSubscription': ReturnType<
		typeof operation<
			typeof args68,
			typeof responseSubsFetchSubscriptionResult251
		>
	>;
	'subscription.subsCreateSubscription': ReturnType<
		typeof operation<
			typeof args69,
			typeof responseSubsFetchSubscriptionResult251
		>
	>;
	'subscription.subsManageSubscription': ReturnType<
		typeof operation<
			typeof args70,
			typeof responseSubsFetchSubscriptionResult251
		>
	>;
	'subscription.subsFetchPlan': ReturnType<
		typeof operation<typeof args71, typeof responsePlanDetails248>
	>;
	'subscription.subsCreatePlan': ReturnType<
		typeof operation<typeof args72, typeof responsePlanDetails248>
	>;
	'subscription.subsFetchSubscriptionPayments': ReturnType<
		typeof operation<typeof args68, typeof result73>
	>;
	'subscription.subsFetchSubscriptionPayment': ReturnType<
		typeof operation<
			typeof args74,
			typeof responseSubsFetchSubscriptionPaymentsResultItem262
		>
	>;
	'subscription.subsManageSubscriptionPayment': ReturnType<
		typeof operation<
			typeof args75,
			typeof responseSubsFetchSubscriptionPaymentsResultItem262
		>
	>;
	'subscription.subsFetchSubscriptionRefund': ReturnType<
		typeof operation<
			typeof args76,
			typeof responseSubsFetchSubscriptionRefundResult264
		>
	>;
	'subscription.subsCreateRefund': ReturnType<
		typeof operation<
			typeof args77,
			typeof responseSubsFetchSubscriptionRefundResult264
		>
	>;
	'subscription.subsCreatePayment': ReturnType<
		typeof operation<typeof args78, typeof responseSubsCreatePaymentResult272>
	>;
	'subscription.subsCreateControlledNotification': ReturnType<
		typeof operation<
			typeof args79,
			typeof responseSubsCreateControlledNotificationResult274
		>
	>;
	'subscription.subsFetchControlledNotification': ReturnType<
		typeof operation<
			typeof args80,
			typeof responseSubsFetchControlledNotificationResult276
		>
	>;
	'subscription.subsFetchControlledNotifications': ReturnType<
		typeof operation<typeof args81, typeof result81>
	>;
	'subscription.subsCreateControlledExecution': ReturnType<
		typeof operation<
			typeof args82,
			typeof responseSubsCreateControlledExecutionResult278
		>
	>;
	'subscription.subsFetchControlledExecution': ReturnType<
		typeof operation<
			typeof args83,
			typeof responseSubsFetchControlledExecutionResult279
		>
	>;
	'subscription.subsFetchControlledExecutions': ReturnType<
		typeof operation<typeof args81, typeof result84>
	>;
	'subscription.subscriptionEligibility': ReturnType<
		typeof operation<
			typeof args85,
			typeof responseSubscriptionEligibilityResult285
		>
	>;
	'subscription.generateTransactionReturnSummary': ReturnType<
		typeof operation<
			typeof args81,
			typeof responseGenerateTransactionReturnSummaryResult287
		>
	>;
	'utilities.pggetCardBin': ReturnType<
		typeof operation<typeof args87, typeof responsePggetCardBinResult288>
	>;
	'utilities.pgcreatePar': ReturnType<
		typeof operation<typeof args88, typeof responsePgcreateParResult290>
	>;
	'downtime.fetchActiveEcosystemDowntimes': ReturnType<
		typeof operation<
			typeof args89,
			typeof responseFetchActiveEcosystemDowntimesResult292
		>
	>;
	'intellisense.fetchDowntimeById': ReturnType<
		typeof operation<typeof args90, typeof responseFetchDowntimeByIdResult293>
	>;
	'payments.pgpayOrderAuthorizeOnly': ReturnType<
		typeof operation<typeof args91, typeof responsePgauthorizeOrderResult130>
	>;
	'transfersV2.payoutInitiateBatchTransfer': ReturnType<
		typeof operation<
			typeof args92,
			typeof responsePayoutInitiateBatchTransferResult302
		>
	>;
	'transfersV2.payoutFetchBatchTransfer': ReturnType<
		typeof operation<
			typeof args93,
			typeof responsePayoutFetchBatchTransferResult305
		>
	>;
	'beneficiaryV2.payoutCreateBeneficiary': ReturnType<
		typeof operation<
			typeof args94,
			typeof responsePayoutCreateBeneficiaryResult310
		>
	>;
	'beneficiaryV2.payoutFetchBeneficiary': ReturnType<
		typeof operation<
			typeof args95,
			typeof responsePayoutCreateBeneficiaryResult310
		>
	>;
	'beneficiaryV2.payoutDeleteBeneficiary': ReturnType<
		typeof operation<
			typeof args96,
			typeof responsePayoutCreateBeneficiaryResult310
		>
	>;
	'transfersV2.payoutFetchTransfer': ReturnType<
		typeof operation<typeof args97, typeof responseTransfersItem304>
	>;
	'transfersV2.payoutInitiateTransfer': ReturnType<
		typeof operation<typeof args98, typeof responseTransfersItem304>
	>;
	'tokenVault.pgcustomerFetchInstruments': ReturnType<
		typeof operation<typeof args99, typeof result99>
	>;
} = {
	'customers.pgcreateCustomer': operation(
		'customers.pgcreateCustomer',
		'write',
		'Create Customer at Cashfree',
		args0,
		responsePgcreateCustomerResult2,
		{
			path: '/pg/customers',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'tokenVault.pgcustomerFetchInstrument': operation(
		'tokenVault.pgcustomerFetchInstrument',
		'read',
		'Fetch Specific Saved Card Instrument',
		args1,
		responsePgcustomerFetchInstrumentResult5,
		{
			path: '/pg/customers/{customer_id}/instruments/{instrument_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				customer_id: ['path', 'customer_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				instrument_id: ['path', 'instrument_id'],
			},
		},
	),
	'tokenVault.pgcustomerDeleteInstrument': operation(
		'tokenVault.pgcustomerDeleteInstrument',
		'destructive',
		'Delete Saved Card Instrument',
		args1,
		responsePgcustomerDeleteInstrumentResult6,
		{
			path: '/pg/customers/{customer_id}/instruments/{instrument_id}',
			method: 'DELETE',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				customer_id: ['path', 'customer_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				instrument_id: ['path', 'instrument_id'],
			},
		},
	),
	'eligibility.pgeligibilityFetchCardlessEmi': operation(
		'eligibility.pgeligibilityFetchCardlessEmi',
		'read',
		'Get Eligible Cardless EMI Payment Methods for a customer on an order',
		args3,
		result3,
		{
			path: '/pg/eligibility/cardlessemi',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'eligibility.pgeligibilityFetchOffers': operation(
		'eligibility.pgeligibilityFetchOffers',
		'read',
		'Get Eligible Offers for an Order',
		args4,
		result4,
		{
			path: '/pg/eligibility/offers',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'eligibility.pgeligibilityFetchPaylater': operation(
		'eligibility.pgeligibilityFetchPaylater',
		'read',
		'Get Eligible Paylater for a customer on an order',
		args3,
		result5,
		{
			path: '/pg/eligibility/paylater',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'eligibility.pgeligibilityFetchPaymentMethods': operation(
		'eligibility.pgeligibilityFetchPaymentMethods',
		'read',
		'Get eligible Payment Methods',
		args6,
		result6,
		{
			path: '/pg/eligibility/payment_methods',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				'x-client-device': ['header', 'x-client-device'],
				'x-client-os': ['header', 'x-client-os'],
				'x-client-rendering-type': ['header', 'x-client-rendering-type'],
				'x-client-browser': ['header', 'x-client-browser'],
			},
		},
	),
	'paymentLinks.pgcreateLink': operation(
		'paymentLinks.pgcreateLink',
		'destructive',
		'Create Payment Link',
		args7,
		responsePgcreateLinkResult43,
		{
			path: '/pg/links',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'paymentLinks.pgfetchLink': operation(
		'paymentLinks.pgfetchLink',
		'read',
		'Fetch Payment Link Details',
		args8,
		responsePgcreateLinkResult43,
		{
			path: '/pg/links/{link_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				link_id: ['path', 'link_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'paymentLinks.pgcancelLink': operation(
		'paymentLinks.pgcancelLink',
		'destructive',
		'Cancel Payment Link',
		args9,
		responsePgcreateLinkResult43,
		{
			path: '/pg/links/{link_id}/cancel',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				link_id: ['path', 'link_id'],
			},
		},
	),
	'paymentLinks.pglinkFetchOrders': operation(
		'paymentLinks.pglinkFetchOrders',
		'read',
		'Get Orders for a Payment Link',
		args10,
		result10,
		{
			path: '/pg/links/{link_id}/orders',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				link_id: ['path', 'link_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				status: ['query', 'status'],
			},
		},
	),
	'offers.pgcreateOffer': operation(
		'offers.pgcreateOffer',
		'write',
		'Create Offer',
		args11,
		responseEntityDetails21,
		{
			path: '/pg/offers',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'offers.pgfetchOffer': operation(
		'offers.pgfetchOffer',
		'read',
		'Get Offer by ID',
		args12,
		responseEntityDetails21,
		{
			path: '/pg/offers/{offer_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				offer_id: ['path', 'offer_id'],
			},
		},
	),
	'orders.pgcreateOrder': operation(
		'orders.pgcreateOrder',
		'destructive',
		'Create Order',
		args13,
		responsePgcreateOrderResult87,
		{
			path: '/pg/orders',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'payments.pgorderAuthenticatePayment': operation(
		'payments.pgorderAuthenticatePayment',
		'destructive',
		'Submit or Resend OTP',
		args14,
		responsePgorderAuthenticatePaymentResult89,
		{
			path: '/pg/orders/pay/authenticate/{cf_payment_id}',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				cf_payment_id: ['path', 'cf_payment_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'payments.pgpayOrder': operation(
		'payments.pgpayOrder',
		'destructive',
		'Order Pay',
		args15,
		responsePgpayOrderResult106,
		{
			path: '/pg/orders/sessions',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				'x-client-device': ['header', 'x-client-device'],
				'x-client-os': ['header', 'x-client-os'],
				'x-client-rendering-type': ['header', 'x-client-rendering-type'],
				'x-client-browser': ['header', 'x-client-browser'],
			},
		},
	),
	'orders.pgfetchOrder': operation(
		'orders.pgfetchOrder',
		'read',
		'Get Order',
		args16,
		responsePgcreateOrderResult87,
		{
			path: '/pg/orders/{order_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				order_id: ['path', 'order_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'orders.pgterminateOrder': operation(
		'orders.pgterminateOrder',
		'destructive',
		'Terminate Order',
		args17,
		responsePgcreateOrderResult87,
		{
			path: '/pg/orders/{order_id}',
			method: 'PATCH',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				order_id: ['path', 'order_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'orders.pgfetchOrderExtendedData': operation(
		'orders.pgfetchOrderExtendedData',
		'read',
		'Get Order Extended',
		args16,
		responsePgfetchOrderExtendedDataResult116,
		{
			path: '/pg/orders/{order_id}/extended',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				order_id: ['path', 'order_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'orders.pgupdateOrderExtendedData': operation(
		'orders.pgupdateOrderExtendedData',
		'write',
		'Update Order Extended',
		args19,
		responsePgupdateOrderExtendedDataResult123,
		{
			path: '/pg/orders/{order_id}/extended',
			method: 'PUT',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				order_id: ['path', 'order_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'payments.pgauthorizeOrder': operation(
		'payments.pgauthorizeOrder',
		'destructive',
		'Preauthorisation',
		args20,
		responsePgauthorizeOrderResult130,
		{
			path: '/pg/orders/{order_id}/authorization',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				order_id: ['path', 'order_id'],
			},
		},
	),
	'payments.pgorderFetchPayments': operation(
		'payments.pgorderFetchPayments',
		'read',
		'Get Payments for an Order',
		args16,
		result21,
		{
			path: '/pg/orders/{order_id}/payments',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				order_id: ['path', 'order_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'payments.pgorderFetchPayment': operation(
		'payments.pgorderFetchPayment',
		'read',
		'Get Payment by ID',
		args22,
		responsePgauthorizeOrderResult130,
		{
			path: '/pg/orders/{order_id}/payments/{cf_payment_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				order_id: ['path', 'order_id'],
				cf_payment_id: ['path', 'cf_payment_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'refunds.pgorderCreateRefund': operation(
		'refunds.pgorderCreateRefund',
		'destructive',
		'Create Refund',
		args23,
		responsePgorderCreateRefundResult136,
		{
			path: '/pg/orders/{order_id}/refunds',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				order_id: ['path', 'order_id'],
			},
		},
	),
	'refunds.pgorderFetchRefunds': operation(
		'refunds.pgorderFetchRefunds',
		'read',
		'Get All Refunds for an Order',
		args16,
		result24,
		{
			path: '/pg/orders/{order_id}/refunds',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				order_id: ['path', 'order_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'refunds.pgorderFetchRefund': operation(
		'refunds.pgorderFetchRefund',
		'read',
		'Get Refund',
		args25,
		responsePgorderCreateRefundResult136,
		{
			path: '/pg/orders/{order_id}/refunds/{refund_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				order_id: ['path', 'order_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				refund_id: ['path', 'refund_id'],
			},
		},
	),
	'refunds.pgorderUpdateRefund': operation(
		'refunds.pgorderUpdateRefund',
		'destructive',
		'Update Refund',
		args26,
		responsePgorderCreateRefundResult136,
		{
			path: '/pg/orders/{order_id}/refunds/{refund_id}',
			method: 'PUT',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				order_id: ['path', 'order_id'],
				refund_id: ['path', 'refund_id'],
			},
		},
	),
	'settlements.pgorderFetchSettlement': operation(
		'settlements.pgorderFetchSettlement',
		'read',
		'Get Settlements by Order ID',
		args16,
		responsePgorderFetchSettlementResult144,
		{
			path: '/pg/orders/{order_id}/settlements',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				order_id: ['path', 'order_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'settlements.markForSettlement': operation(
		'settlements.markForSettlement',
		'destructive',
		'Mark Order For Settlement',
		args28,
		responseMarkForSettlementResult148,
		{
			path: '/pg/orders/settlements',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgesfetchVendors': operation(
		'easySplit.pgesfetchVendors',
		'read',
		'Get Vendor All Details',
		args29,
		responsePgesfetchVendorsResult152,
		{
			path: '/pg/easy-split/vendors/{vendor_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				vendor_id: ['path', 'vendor_id'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgesupdateVendors': operation(
		'easySplit.pgesupdateVendors',
		'destructive',
		'Update vendor Details',
		args30,
		responsePgesupdateVendorsResult158,
		{
			path: '/pg/easy-split/vendors/{vendor_id}',
			method: 'PATCH',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				vendor_id: ['path', 'vendor_id'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgescreateVendors': operation(
		'easySplit.pgescreateVendors',
		'destructive',
		'Create vendor',
		args31,
		responsePgescreateVendorsResult160,
		{
			path: '/pg/easy-split/vendors',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgesgetVendorsDocs': operation(
		'easySplit.pgesgetVendorsDocs',
		'read',
		'Get Vendor All Documents Status',
		args29,
		responsePgesgetVendorsDocsResult161,
		{
			path: '/pg/easy-split/vendor-docs/{vendor_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				vendor_id: ['path', 'vendor_id'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgesgetVendorBalance': operation(
		'easySplit.pgesgetVendorBalance',
		'read',
		'Get On Demand Balance',
		args29,
		responsePgesgetVendorBalanceResult162,
		{
			path: '/pg/easy-split/vendors/{vendor_id}/balances',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				vendor_id: ['path', 'vendor_id'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgesgetVendorBalanceTransferCharges': operation(
		'easySplit.pgesgetVendorBalanceTransferCharges',
		'read',
		'Get Vendor Balance Transfer Charges',
		args34,
		responsePgesgetVendorBalanceTransferChargesResult163,
		{
			path: '/pg/easy-split/amount/{amount}/charges',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				amount: ['path', 'amount'],
				rate_type: ['query', 'rate_type'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgescreateOnDemandTransfer': operation(
		'easySplit.pgescreateOnDemandTransfer',
		'destructive',
		'Create On Demand Transfer',
		args35,
		responsePgescreateOnDemandTransferResult167,
		{
			path: '/pg/easy-split/vendors/{vendor_id}/transfer',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				vendor_id: ['path', 'vendor_id'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgorderSplitAfterPayment': operation(
		'easySplit.pgorderSplitAfterPayment',
		'destructive',
		'Split After Payment',
		args36,
		responsePgorderSplitAfterPaymentResult170,
		{
			path: '/pg/easy-split/orders/{order_id}/split',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				order_id: ['path', 'order_id'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgorderStaticSplit': operation(
		'easySplit.pgorderStaticSplit',
		'destructive',
		'Create Static Split Configuration',
		args37,
		responsePgorderStaticSplitResult174,
		{
			path: '/pg/easy-split/static-split',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgescreateAdjustment': operation(
		'easySplit.pgescreateAdjustment',
		'destructive',
		'Create Adjustment',
		args38,
		responsePgescreateAdjustmentResult176,
		{
			path: '/pg/easy-split/vendors/{vendor_id}/adjustment',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				vendor_id: ['path', 'vendor_id'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgsplitOrderRecon': operation(
		'easySplit.pgsplitOrderRecon',
		'read',
		'Get Split and Settlement Details by OrderID',
		args39,
		responsePgsplitOrderReconResult179,
		{
			path: '/pg/easy-split/orders/{order_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				order_id: ['path', 'order_id'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'easySplit.pgesorderRecon': operation(
		'easySplit.pgesorderRecon',
		'read',
		'Get Split and Settlement Details by OrderID v2.0',
		args40,
		responsePgesorderReconResult186,
		{
			path: '/pg/split/order/vendor/recon',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'pgReconciliation.pgfetchRecon': operation(
		'pgReconciliation.pgfetchRecon',
		'read',
		'PG Reconciliation',
		args41,
		responsePgfetchReconResult194,
		{
			path: '/pg/recon',
			method: 'POST',
			fields: {
				'Content-Type': ['header', 'Content-Type'],
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				Accept: ['header', 'Accept'],
			},
		},
	),
	'disputes.pgfetchOrderDisputes': operation(
		'disputes.pgfetchOrderDisputes',
		'read',
		'Get Disputes by Order ID',
		args42,
		result42,
		{
			path: '/pg/orders/{order_id}/disputes',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				order_id: ['path', 'order_id'],
			},
		},
	),
	'disputes.pgfetchPaymentDisputes': operation(
		'disputes.pgfetchPaymentDisputes',
		'read',
		'Get Disputes by Payment ID',
		args43,
		result42,
		{
			path: '/pg/payments/{cf_payment_id}/disputes',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				cf_payment_id: ['path', 'cf_payment_id'],
			},
		},
	),
	'disputes.pgfetchDisputeById': operation(
		'disputes.pgfetchDisputeById',
		'read',
		'Get Disputes by Dispute ID',
		args44,
		responsePgfetchOrderDisputesResultItem200,
		{
			path: '/pg/disputes/{dispute_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				dispute_id: ['path', 'dispute_id'],
			},
		},
	),
	'disputes.pgacceptDisputeById': operation(
		'disputes.pgacceptDisputeById',
		'destructive',
		'Accept Dispute by Dispute ID',
		args44,
		responsePgacceptDisputeByIdResult201,
		{
			path: '/pg/disputes/{dispute_id}/accept',
			method: 'PUT',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				dispute_id: ['path', 'dispute_id'],
			},
		},
	),
	'disputes.pgcontestArbitrationById': operation(
		'disputes.pgcontestArbitrationById',
		'destructive',
		'Contest Arbitration by Dispute ID',
		args46,
		responsePgfetchOrderDisputesResultItem200,
		{
			path: '/pg/disputes/{dispute_id}/contest-arbitration',
			method: 'PUT',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				dispute_id: ['path', 'dispute_id'],
			},
		},
	),
	'settlementReconciliation.pgsettlementFetchRecon': operation(
		'settlementReconciliation.pgsettlementFetchRecon',
		'read',
		'Settlement Reconciliation',
		args47,
		responsePgsettlementFetchReconResult209,
		{
			path: '/pg/settlement/recon',
			method: 'POST',
			fields: {
				'Content-Type': ['header', 'Content-Type'],
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				Accept: ['header', 'Accept'],
			},
		},
	),
	'settlementReconciliation.pgfetchSettlements': operation(
		'settlementReconciliation.pgfetchSettlements',
		'read',
		'Get All Settlements',
		args48,
		responsePgfetchSettlementsResult213,
		{
			path: '/pg/settlements',
			method: 'POST',
			fields: {
				'Content-Type': ['header', 'Content-Type'],
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				Accept: ['header', 'Accept'],
			},
		},
	),
	'reconciliation.pgesreconVendor': operation(
		'reconciliation.pgesreconVendor',
		'read',
		'Vendor Reconciliation API',
		args49,
		responsePgesreconVendorResult217,
		{
			path: '/pg/recon/vendor',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				'Content-Type': ['header', 'Content-Type'],
			},
		},
	),
	'softPos.sposCreateTerminal': operation(
		'softPos.sposCreateTerminal',
		'destructive',
		'Create Terminal',
		args50,
		responseSposCreateTerminalResult220,
		{
			path: '/pg/terminal',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'softPos.sposFetchTerminalTransactions': operation(
		'softPos.sposFetchTerminalTransactions',
		'read',
		'Get list of terminal transactions',
		args51,
		result51,
		{
			path: '/pg/terminal/payments',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'softPos.sposFetchTerminalQrcodes': operation(
		'softPos.sposFetchTerminalQrcodes',
		'read',
		'Fetch Terminal QR Codes',
		args52,
		result52,
		{
			path: '/pg/terminal/qrcodes',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				terminal_phone_no: ['query', 'terminal_phone_no'],
				cf_terminal_id: ['query', 'cf_terminal_id'],
			},
		},
	),
	'softPos.sposCreateTerminalTransaction': operation(
		'softPos.sposCreateTerminalTransaction',
		'destructive',
		'Create Terminal Transaction',
		args53,
		responseSposCreateTerminalTransactionResult227,
		{
			path: '/pg/terminal/transactions',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'softPos.sposOnboardSoundboxVpa': operation(
		'softPos.sposOnboardSoundboxVpa',
		'destructive',
		'Onboard Soundbox Vpa',
		args54,
		responseSposOnboardSoundboxVpaResult229,
		{
			path: '/pg/terminal/soundbox',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'softPos.sposUpdateSoundboxVpa': operation(
		'softPos.sposUpdateSoundboxVpa',
		'destructive',
		'Update Soundbox Vpa',
		args55,
		responseSposOnboardSoundboxVpaResult229,
		{
			path: '/pg/terminal/{cf_terminal_id}/soundbox',
			method: 'PATCH',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				cf_terminal_id: ['path', 'cf_terminal_id'],
			},
		},
	),
	'softPos.sposDemapSoundboxVpa': operation(
		'softPos.sposDemapSoundboxVpa',
		'destructive',
		'Demap Soundbox Vpa',
		args56,
		result56,
		{
			path: '/pg/terminal/demap/soundbox',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'softPos.sposFetchTerminalSoundboxVpa': operation(
		'softPos.sposFetchTerminalSoundboxVpa',
		'read',
		'Fetch Terminal Soundbox vpa',
		args57,
		result56,
		{
			path: '/pg/terminal/soundbox/qrcodes',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				device_serial_no: ['query', 'device_serial_no'],
				cf_terminal_id: ['query', 'cf_terminal_id'],
			},
		},
	),
	'softPos.sposFetchTerminalTransaction': operation(
		'softPos.sposFetchTerminalTransaction',
		'read',
		'Get Terminal Transaction',
		args58,
		responseSposFetchTerminalTransactionResult232,
		{
			path: '/pg/terminal/{cf_terminal_id}/payments',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				utr: ['query', 'utr'],
				cf_terminal_id: ['path', 'cf_terminal_id'],
			},
		},
	),
	'softPos.sposUpdateTerminal': operation(
		'softPos.sposUpdateTerminal',
		'destructive',
		'Update Terminal',
		args59,
		result59,
		{
			path: '/pg/terminal/{cf_terminal_id}',
			method: 'PATCH',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				cf_terminal_id: ['path', 'cf_terminal_id'],
			},
		},
	),
	'softPos.sposUpdateTerminalStatus': operation(
		'softPos.sposUpdateTerminalStatus',
		'destructive',
		'Update Terminal Status',
		args60,
		result59,
		{
			path: '/pg/terminal/{cf_terminal_id}/status',
			method: 'PATCH',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				cf_terminal_id: ['path', 'cf_terminal_id'],
			},
		},
	),
	'softPos.sposFetchTerminal': operation(
		'softPos.sposFetchTerminal',
		'read',
		'Get Terminal Status using Phone Number',
		args61,
		responseSposCreateTerminalResult220,
		{
			path: '/pg/terminal/{terminal_phone_no}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				terminal_phone_no: ['path', 'terminal_phone_no'],
			},
		},
	),
	'simulation.pgsimulatePayment': operation(
		'simulation.pgsimulatePayment',
		'destructive',
		'Simulate Payment',
		args62,
		responsePgsimulatePaymentResult239,
		{
			path: '/pg/simulate',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'simulation.pgfetchSimulation': operation(
		'simulation.pgfetchSimulation',
		'read',
		'Fetch Simulation',
		args63,
		responsePgsimulatePaymentResult239,
		{
			path: '/pg/simulate/{simulation_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				simulation_id: ['path', 'simulation_id'],
			},
		},
	),
	'simulation.pgsimulateSettlement': operation(
		'simulation.pgsimulateSettlement',
		'destructive',
		'Simulate Settlement Payment',
		args64,
		responsePgsimulateSettlementResult242,
		{
			path: '/pg/simulate/settlement',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'simulation.pgfetchSettlementSimulation': operation(
		'simulation.pgfetchSettlementSimulation',
		'read',
		'Fetch Settlement Simulation',
		args63,
		responsePgsimulateSettlementResult242,
		{
			path: '/pg/simulate/settlement/{simulation_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				simulation_id: ['path', 'simulation_id'],
			},
		},
	),
	'simulation.pgsimulateVendorSettlement': operation(
		'simulation.pgsimulateVendorSettlement',
		'destructive',
		'Simulate Vendor Settlement',
		args66,
		responsePgsimulateVendorSettlementResult244,
		{
			path: '/pg/simulate/settlement/vendor',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
			},
		},
	),
	'simulation.pgfetchEasySplitSandboxStatus': operation(
		'simulation.pgfetchEasySplitSandboxStatus',
		'read',
		'Fetch Easy Split Status',
		args67,
		responsePgfetchEasySplitSandboxStatusResult246,
		{
			path: '/pg/simulate/easy-split/status',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
			},
		},
	),
	'subscription.subsFetchSubscription': operation(
		'subscription.subsFetchSubscription',
		'read',
		'Fetch Subscription',
		args68,
		responseSubsFetchSubscriptionResult251,
		{
			path: '/pg/subscriptions/{subscription_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				subscription_id: ['path', 'subscription_id'],
			},
		},
	),
	'subscription.subsCreateSubscription': operation(
		'subscription.subsCreateSubscription',
		'destructive',
		'Create Subscription',
		args69,
		responseSubsFetchSubscriptionResult251,
		{
			path: '/pg/subscriptions',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'subscription.subsManageSubscription': operation(
		'subscription.subsManageSubscription',
		'destructive',
		'Manage Subscription',
		args70,
		responseSubsFetchSubscriptionResult251,
		{
			path: '/pg/subscriptions/{subscription_id}/manage',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				subscription_id: ['path', 'subscription_id'],
			},
		},
	),
	'subscription.subsFetchPlan': operation(
		'subscription.subsFetchPlan',
		'read',
		'Fetch Plan',
		args71,
		responsePlanDetails248,
		{
			path: '/pg/plans/{plan_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				plan_id: ['path', 'plan_id'],
			},
		},
	),
	'subscription.subsCreatePlan': operation(
		'subscription.subsCreatePlan',
		'write',
		'Create a Plan',
		args72,
		responsePlanDetails248,
		{
			path: '/pg/plans',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'subscription.subsFetchSubscriptionPayments': operation(
		'subscription.subsFetchSubscriptionPayments',
		'read',
		'Fetch Details of All Payments of a Subscription',
		args68,
		result73,
		{
			path: '/pg/subscriptions/{subscription_id}/payments',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				subscription_id: ['path', 'subscription_id'],
			},
		},
	),
	'subscription.subsFetchSubscriptionPayment': operation(
		'subscription.subsFetchSubscriptionPayment',
		'read',
		'Fetch Details of a Single Payment',
		args74,
		responseSubsFetchSubscriptionPaymentsResultItem262,
		{
			path: '/pg/subscriptions/{subscription_id}/payments/{payment_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				subscription_id: ['path', 'subscription_id'],
				payment_id: ['path', 'payment_id'],
			},
		},
	),
	'subscription.subsManageSubscriptionPayment': operation(
		'subscription.subsManageSubscriptionPayment',
		'destructive',
		'Manage a Single Payment',
		args75,
		responseSubsFetchSubscriptionPaymentsResultItem262,
		{
			path: '/pg/subscriptions/{subscription_id}/payments/{payment_id}/manage',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				subscription_id: ['path', 'subscription_id'],
				payment_id: ['path', 'payment_id'],
			},
		},
	),
	'subscription.subsFetchSubscriptionRefund': operation(
		'subscription.subsFetchSubscriptionRefund',
		'read',
		'Fetch Details of a Refund',
		args76,
		responseSubsFetchSubscriptionRefundResult264,
		{
			path: '/pg/subscriptions/{subscription_id}/refunds/{refund_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				subscription_id: ['path', 'subscription_id'],
				refund_id: ['path', 'refund_id'],
			},
		},
	),
	'subscription.subsCreateRefund': operation(
		'subscription.subsCreateRefund',
		'destructive',
		'Create a Refund',
		args77,
		responseSubsFetchSubscriptionRefundResult264,
		{
			path: '/pg/subscriptions/{subscription_id}/refunds',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				subscription_id: ['path', 'subscription_id'],
			},
		},
	),
	'subscription.subsCreatePayment': operation(
		'subscription.subsCreatePayment',
		'destructive',
		'Raise a Charge or Create an Auth',
		args78,
		responseSubsCreatePaymentResult272,
		{
			path: '/pg/subscriptions/pay',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				'x-client-device': ['header', 'x-client-device'],
				'x-client-os': ['header', 'x-client-os'],
				'x-client-rendering-type': ['header', 'x-client-rendering-type'],
				'x-client-browser': ['header', 'x-client-browser'],
			},
		},
	),
	'subscription.subsCreateControlledNotification': operation(
		'subscription.subsCreateControlledNotification',
		'destructive',
		'Create Controlled Notification',
		args79,
		responseSubsCreateControlledNotificationResult274,
		{
			path: '/pg/subscriptions/pay/controlled/notify-mandate',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'subscription.subsFetchControlledNotification': operation(
		'subscription.subsFetchControlledNotification',
		'read',
		'Fetch Controlled Notification',
		args80,
		responseSubsFetchControlledNotificationResult276,
		{
			path: '/pg/subscriptions/payments/{payment_id}/controlled/notifications/{notification_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				payment_id: ['path', 'payment_id'],
				notification_id: ['path', 'notification_id'],
			},
		},
	),
	'subscription.subsFetchControlledNotifications': operation(
		'subscription.subsFetchControlledNotifications',
		'read',
		'Fetch All Controlled Notifications',
		args81,
		result81,
		{
			path: '/pg/subscriptions/payments/{payment_id}/controlled/notifications',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				payment_id: ['path', 'payment_id'],
			},
		},
	),
	'subscription.subsCreateControlledExecution': operation(
		'subscription.subsCreateControlledExecution',
		'destructive',
		'Create Controlled Execution',
		args82,
		responseSubsCreateControlledExecutionResult278,
		{
			path: '/pg/subscriptions/pay/controlled/execute-mandate',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'subscription.subsFetchControlledExecution': operation(
		'subscription.subsFetchControlledExecution',
		'read',
		'Fetch Controlled Execution',
		args83,
		responseSubsFetchControlledExecutionResult279,
		{
			path: '/pg/subscriptions/payments/{payment_id}/controlled/executions/{execution_id}',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				payment_id: ['path', 'payment_id'],
				execution_id: ['path', 'execution_id'],
			},
		},
	),
	'subscription.subsFetchControlledExecutions': operation(
		'subscription.subsFetchControlledExecutions',
		'read',
		'Fetch All Controlled Executions',
		args81,
		result84,
		{
			path: '/pg/subscriptions/payments/{payment_id}/controlled/executions',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				payment_id: ['path', 'payment_id'],
			},
		},
	),
	'subscription.subscriptionEligibility': operation(
		'subscription.subscriptionEligibility',
		'read',
		'Get All the Payment Method Details Available for Subscription Payments',
		args85,
		responseSubscriptionEligibilityResult285,
		{
			path: '/pg/subscriptions/eligibility/payment_methods',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'subscription.generateTransactionReturnSummary': operation(
		'subscription.generateTransactionReturnSummary',
		'destructive',
		'Generate Transaction Return Summary',
		args81,
		responseGenerateTransactionReturnSummaryResult287,
		{
			path: '/pg/subscriptions/charge/{payment_id}/transaction-return-summary/generate',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				payment_id: ['path', 'payment_id'],
			},
		},
	),
	'utilities.pggetCardBin': operation(
		'utilities.pggetCardBin',
		'read',
		'Get Card BIN Details',
		args87,
		responsePggetCardBinResult288,
		{
			path: '/pg/utilities/cardbin',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'utilities.pgcreatePar': operation(
		'utilities.pgcreatePar',
		'destructive',
		'Get PAR',
		args88,
		responsePgcreateParResult290,
		{
			path: '/pg/utilities/pars',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'downtime.fetchActiveEcosystemDowntimes': operation(
		'downtime.fetchActiveEcosystemDowntimes',
		'read',
		'Fetch All Downtimes',
		args89,
		responseFetchActiveEcosystemDowntimesResult292,
		{
			path: '/pg/incident',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				incident_id: ['query', 'incident_id'],
				incident_status: ['query', 'incident_status'],
				incident_impact: ['query', 'incident_impact'],
				incident_type: ['query', 'incident_type'],
				incident_start_time: ['query', 'incident_start_time'],
				incident_end_time: ['query', 'incident_end_time'],
				payment_method: ['query', 'payment_method'],
			},
		},
	),
	'intellisense.fetchDowntimeById': operation(
		'intellisense.fetchDowntimeById',
		'read',
		'Fetch Downtime by ID',
		args90,
		responseFetchDowntimeByIdResult293,
		{
			path: '/pg/incident/{id}',
			method: 'GET',
			fields: {
				id: ['path', 'id'],
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'payments.pgpayOrderAuthorizeOnly': operation(
		'payments.pgpayOrderAuthorizeOnly',
		'destructive',
		'Order Pay Authorise Only',
		args91,
		responsePgauthorizeOrderResult130,
		{
			path: '/pg/orders/sessions/authorize',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
			},
		},
	),
	'transfersV2.payoutInitiateBatchTransfer': operation(
		'transfersV2.payoutInitiateBatchTransfer',
		'destructive',
		'Batch Transfer V2',
		args92,
		responsePayoutInitiateBatchTransferResult302,
		{
			path: '/payout/transfers/batch',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-cf-signature': ['header', 'x-cf-signature'],
			},
		},
	),
	'transfersV2.payoutFetchBatchTransfer': operation(
		'transfersV2.payoutFetchBatchTransfer',
		'read',
		'Get Batch Transfer Status V2',
		args93,
		responsePayoutFetchBatchTransferResult305,
		{
			path: '/payout/transfers/batch',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-cf-signature': ['header', 'x-cf-signature'],
				cf_batch_transfer_id: ['query', 'cf_batch_transfer_id'],
				batch_transfer_id: ['query', 'batch_transfer_id'],
				transfer_id: ['query', 'transfer_id'],
			},
		},
	),
	'beneficiaryV2.payoutCreateBeneficiary': operation(
		'beneficiaryV2.payoutCreateBeneficiary',
		'write',
		'Create Beneficiary V2',
		args94,
		responsePayoutCreateBeneficiaryResult310,
		{
			path: '/payout/beneficiary',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-cf-signature': ['header', 'x-cf-signature'],
			},
		},
	),
	'beneficiaryV2.payoutFetchBeneficiary': operation(
		'beneficiaryV2.payoutFetchBeneficiary',
		'read',
		'Get Beneficiary V2',
		args95,
		responsePayoutCreateBeneficiaryResult310,
		{
			path: '/payout/beneficiary',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-cf-signature': ['header', 'x-cf-signature'],
				beneficiary_id: ['query', 'beneficiary_id'],
				bank_account_number: ['query', 'bank_account_number'],
				bank_ifsc: ['query', 'bank_ifsc'],
			},
		},
	),
	'beneficiaryV2.payoutDeleteBeneficiary': operation(
		'beneficiaryV2.payoutDeleteBeneficiary',
		'destructive',
		'Remove Beneficiary V2',
		args96,
		responsePayoutCreateBeneficiaryResult310,
		{
			path: '/payout/beneficiary',
			method: 'DELETE',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-cf-signature': ['header', 'x-cf-signature'],
				beneficiary_id: ['query', 'beneficiary_id'],
			},
		},
	),
	'transfersV2.payoutFetchTransfer': operation(
		'transfersV2.payoutFetchTransfer',
		'read',
		'Get Transfer Status V2',
		args97,
		responseTransfersItem304,
		{
			path: '/payout/transfers',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-cf-signature': ['header', 'x-cf-signature'],
				cf_transfer_id: ['query', 'cf_transfer_id'],
				transfer_id: ['query', 'transfer_id'],
			},
		},
	),
	'transfersV2.payoutInitiateTransfer': operation(
		'transfersV2.payoutInitiateTransfer',
		'destructive',
		'Standard Transfer V2',
		args98,
		responseTransfersItem304,
		{
			path: '/payout/transfers',
			method: 'POST',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				'x-cf-signature': ['header', 'x-cf-signature'],
			},
		},
	),
	'tokenVault.pgcustomerFetchInstruments': operation(
		'tokenVault.pgcustomerFetchInstruments',
		'read',
		'Fetch All Saved Card Instrument',
		args99,
		result99,
		{
			path: '/pg/customers/{customer_id}/instruments',
			method: 'GET',
			fields: {
				'x-api-version': ['header', 'x-api-version'],
				'x-request-id': ['header', 'x-request-id'],
				customer_id: ['path', 'customer_id'],
				'x-idempotency-key': ['header', 'x-idempotency-key'],
				instrument_type: ['query', 'instrument_type'],
			},
		},
	),
} as const;
export const cashfreeEndpoints: {
	customers: {
		pgcreateCustomer: Operations['customers.pgcreateCustomer']['endpoint'];
	};
	tokenVault: {
		pgcustomerFetchInstrument: Operations['tokenVault.pgcustomerFetchInstrument']['endpoint'];
		pgcustomerDeleteInstrument: Operations['tokenVault.pgcustomerDeleteInstrument']['endpoint'];
		pgcustomerFetchInstruments: Operations['tokenVault.pgcustomerFetchInstruments']['endpoint'];
	};
	eligibility: {
		pgeligibilityFetchCardlessEmi: Operations['eligibility.pgeligibilityFetchCardlessEmi']['endpoint'];
		pgeligibilityFetchOffers: Operations['eligibility.pgeligibilityFetchOffers']['endpoint'];
		pgeligibilityFetchPaylater: Operations['eligibility.pgeligibilityFetchPaylater']['endpoint'];
		pgeligibilityFetchPaymentMethods: Operations['eligibility.pgeligibilityFetchPaymentMethods']['endpoint'];
	};
	paymentLinks: {
		pgcreateLink: Operations['paymentLinks.pgcreateLink']['endpoint'];
		pgfetchLink: Operations['paymentLinks.pgfetchLink']['endpoint'];
		pgcancelLink: Operations['paymentLinks.pgcancelLink']['endpoint'];
		pglinkFetchOrders: Operations['paymentLinks.pglinkFetchOrders']['endpoint'];
	};
	offers: {
		pgcreateOffer: Operations['offers.pgcreateOffer']['endpoint'];
		pgfetchOffer: Operations['offers.pgfetchOffer']['endpoint'];
	};
	orders: {
		pgcreateOrder: Operations['orders.pgcreateOrder']['endpoint'];
		pgfetchOrder: Operations['orders.pgfetchOrder']['endpoint'];
		pgterminateOrder: Operations['orders.pgterminateOrder']['endpoint'];
		pgfetchOrderExtendedData: Operations['orders.pgfetchOrderExtendedData']['endpoint'];
		pgupdateOrderExtendedData: Operations['orders.pgupdateOrderExtendedData']['endpoint'];
	};
	payments: {
		pgorderAuthenticatePayment: Operations['payments.pgorderAuthenticatePayment']['endpoint'];
		pgpayOrder: Operations['payments.pgpayOrder']['endpoint'];
		pgauthorizeOrder: Operations['payments.pgauthorizeOrder']['endpoint'];
		pgorderFetchPayments: Operations['payments.pgorderFetchPayments']['endpoint'];
		pgorderFetchPayment: Operations['payments.pgorderFetchPayment']['endpoint'];
		pgpayOrderAuthorizeOnly: Operations['payments.pgpayOrderAuthorizeOnly']['endpoint'];
	};
	refunds: {
		pgorderCreateRefund: Operations['refunds.pgorderCreateRefund']['endpoint'];
		pgorderFetchRefunds: Operations['refunds.pgorderFetchRefunds']['endpoint'];
		pgorderFetchRefund: Operations['refunds.pgorderFetchRefund']['endpoint'];
		pgorderUpdateRefund: Operations['refunds.pgorderUpdateRefund']['endpoint'];
	};
	settlements: {
		pgorderFetchSettlement: Operations['settlements.pgorderFetchSettlement']['endpoint'];
		markForSettlement: Operations['settlements.markForSettlement']['endpoint'];
	};
	easySplit: {
		pgesfetchVendors: Operations['easySplit.pgesfetchVendors']['endpoint'];
		pgesupdateVendors: Operations['easySplit.pgesupdateVendors']['endpoint'];
		pgescreateVendors: Operations['easySplit.pgescreateVendors']['endpoint'];
		pgesgetVendorsDocs: Operations['easySplit.pgesgetVendorsDocs']['endpoint'];
		pgesgetVendorBalance: Operations['easySplit.pgesgetVendorBalance']['endpoint'];
		pgesgetVendorBalanceTransferCharges: Operations['easySplit.pgesgetVendorBalanceTransferCharges']['endpoint'];
		pgescreateOnDemandTransfer: Operations['easySplit.pgescreateOnDemandTransfer']['endpoint'];
		pgorderSplitAfterPayment: Operations['easySplit.pgorderSplitAfterPayment']['endpoint'];
		pgorderStaticSplit: Operations['easySplit.pgorderStaticSplit']['endpoint'];
		pgescreateAdjustment: Operations['easySplit.pgescreateAdjustment']['endpoint'];
		pgsplitOrderRecon: Operations['easySplit.pgsplitOrderRecon']['endpoint'];
		pgesorderRecon: Operations['easySplit.pgesorderRecon']['endpoint'];
	};
	pgReconciliation: {
		pgfetchRecon: Operations['pgReconciliation.pgfetchRecon']['endpoint'];
	};
	disputes: {
		pgfetchOrderDisputes: Operations['disputes.pgfetchOrderDisputes']['endpoint'];
		pgfetchPaymentDisputes: Operations['disputes.pgfetchPaymentDisputes']['endpoint'];
		pgfetchDisputeById: Operations['disputes.pgfetchDisputeById']['endpoint'];
		pgacceptDisputeById: Operations['disputes.pgacceptDisputeById']['endpoint'];
		pgcontestArbitrationById: Operations['disputes.pgcontestArbitrationById']['endpoint'];
	};
	settlementReconciliation: {
		pgsettlementFetchRecon: Operations['settlementReconciliation.pgsettlementFetchRecon']['endpoint'];
		pgfetchSettlements: Operations['settlementReconciliation.pgfetchSettlements']['endpoint'];
	};
	reconciliation: {
		pgesreconVendor: Operations['reconciliation.pgesreconVendor']['endpoint'];
	};
	softPos: {
		sposCreateTerminal: Operations['softPos.sposCreateTerminal']['endpoint'];
		sposFetchTerminalTransactions: Operations['softPos.sposFetchTerminalTransactions']['endpoint'];
		sposFetchTerminalQrcodes: Operations['softPos.sposFetchTerminalQrcodes']['endpoint'];
		sposCreateTerminalTransaction: Operations['softPos.sposCreateTerminalTransaction']['endpoint'];
		sposOnboardSoundboxVpa: Operations['softPos.sposOnboardSoundboxVpa']['endpoint'];
		sposUpdateSoundboxVpa: Operations['softPos.sposUpdateSoundboxVpa']['endpoint'];
		sposDemapSoundboxVpa: Operations['softPos.sposDemapSoundboxVpa']['endpoint'];
		sposFetchTerminalSoundboxVpa: Operations['softPos.sposFetchTerminalSoundboxVpa']['endpoint'];
		sposFetchTerminalTransaction: Operations['softPos.sposFetchTerminalTransaction']['endpoint'];
		sposUpdateTerminal: Operations['softPos.sposUpdateTerminal']['endpoint'];
		sposUpdateTerminalStatus: Operations['softPos.sposUpdateTerminalStatus']['endpoint'];
		sposFetchTerminal: Operations['softPos.sposFetchTerminal']['endpoint'];
	};
	simulation: {
		pgsimulatePayment: Operations['simulation.pgsimulatePayment']['endpoint'];
		pgfetchSimulation: Operations['simulation.pgfetchSimulation']['endpoint'];
		pgsimulateSettlement: Operations['simulation.pgsimulateSettlement']['endpoint'];
		pgfetchSettlementSimulation: Operations['simulation.pgfetchSettlementSimulation']['endpoint'];
		pgsimulateVendorSettlement: Operations['simulation.pgsimulateVendorSettlement']['endpoint'];
		pgfetchEasySplitSandboxStatus: Operations['simulation.pgfetchEasySplitSandboxStatus']['endpoint'];
	};
	subscription: {
		subsFetchSubscription: Operations['subscription.subsFetchSubscription']['endpoint'];
		subsCreateSubscription: Operations['subscription.subsCreateSubscription']['endpoint'];
		subsManageSubscription: Operations['subscription.subsManageSubscription']['endpoint'];
		subsFetchPlan: Operations['subscription.subsFetchPlan']['endpoint'];
		subsCreatePlan: Operations['subscription.subsCreatePlan']['endpoint'];
		subsFetchSubscriptionPayments: Operations['subscription.subsFetchSubscriptionPayments']['endpoint'];
		subsFetchSubscriptionPayment: Operations['subscription.subsFetchSubscriptionPayment']['endpoint'];
		subsManageSubscriptionPayment: Operations['subscription.subsManageSubscriptionPayment']['endpoint'];
		subsFetchSubscriptionRefund: Operations['subscription.subsFetchSubscriptionRefund']['endpoint'];
		subsCreateRefund: Operations['subscription.subsCreateRefund']['endpoint'];
		subsCreatePayment: Operations['subscription.subsCreatePayment']['endpoint'];
		subsCreateControlledNotification: Operations['subscription.subsCreateControlledNotification']['endpoint'];
		subsFetchControlledNotification: Operations['subscription.subsFetchControlledNotification']['endpoint'];
		subsFetchControlledNotifications: Operations['subscription.subsFetchControlledNotifications']['endpoint'];
		subsCreateControlledExecution: Operations['subscription.subsCreateControlledExecution']['endpoint'];
		subsFetchControlledExecution: Operations['subscription.subsFetchControlledExecution']['endpoint'];
		subsFetchControlledExecutions: Operations['subscription.subsFetchControlledExecutions']['endpoint'];
		subscriptionEligibility: Operations['subscription.subscriptionEligibility']['endpoint'];
		generateTransactionReturnSummary: Operations['subscription.generateTransactionReturnSummary']['endpoint'];
	};
	utilities: {
		pggetCardBin: Operations['utilities.pggetCardBin']['endpoint'];
		pgcreatePar: Operations['utilities.pgcreatePar']['endpoint'];
	};
	downtime: {
		fetchActiveEcosystemDowntimes: Operations['downtime.fetchActiveEcosystemDowntimes']['endpoint'];
	};
	intellisense: {
		fetchDowntimeById: Operations['intellisense.fetchDowntimeById']['endpoint'];
	};
	transfersV2: {
		payoutInitiateBatchTransfer: Operations['transfersV2.payoutInitiateBatchTransfer']['endpoint'];
		payoutFetchBatchTransfer: Operations['transfersV2.payoutFetchBatchTransfer']['endpoint'];
		payoutFetchTransfer: Operations['transfersV2.payoutFetchTransfer']['endpoint'];
		payoutInitiateTransfer: Operations['transfersV2.payoutInitiateTransfer']['endpoint'];
	};
	beneficiaryV2: {
		payoutCreateBeneficiary: Operations['beneficiaryV2.payoutCreateBeneficiary']['endpoint'];
		payoutFetchBeneficiary: Operations['beneficiaryV2.payoutFetchBeneficiary']['endpoint'];
		payoutDeleteBeneficiary: Operations['beneficiaryV2.payoutDeleteBeneficiary']['endpoint'];
	};
} = {
	customers: {
		pgcreateCustomer: operations['customers.pgcreateCustomer'].endpoint,
	},
	tokenVault: {
		pgcustomerFetchInstrument:
			operations['tokenVault.pgcustomerFetchInstrument'].endpoint,
		pgcustomerDeleteInstrument:
			operations['tokenVault.pgcustomerDeleteInstrument'].endpoint,
		pgcustomerFetchInstruments:
			operations['tokenVault.pgcustomerFetchInstruments'].endpoint,
	},
	eligibility: {
		pgeligibilityFetchCardlessEmi:
			operations['eligibility.pgeligibilityFetchCardlessEmi'].endpoint,
		pgeligibilityFetchOffers:
			operations['eligibility.pgeligibilityFetchOffers'].endpoint,
		pgeligibilityFetchPaylater:
			operations['eligibility.pgeligibilityFetchPaylater'].endpoint,
		pgeligibilityFetchPaymentMethods:
			operations['eligibility.pgeligibilityFetchPaymentMethods'].endpoint,
	},
	paymentLinks: {
		pgcreateLink: operations['paymentLinks.pgcreateLink'].endpoint,
		pgfetchLink: operations['paymentLinks.pgfetchLink'].endpoint,
		pgcancelLink: operations['paymentLinks.pgcancelLink'].endpoint,
		pglinkFetchOrders: operations['paymentLinks.pglinkFetchOrders'].endpoint,
	},
	offers: {
		pgcreateOffer: operations['offers.pgcreateOffer'].endpoint,
		pgfetchOffer: operations['offers.pgfetchOffer'].endpoint,
	},
	orders: {
		pgcreateOrder: operations['orders.pgcreateOrder'].endpoint,
		pgfetchOrder: operations['orders.pgfetchOrder'].endpoint,
		pgterminateOrder: operations['orders.pgterminateOrder'].endpoint,
		pgfetchOrderExtendedData:
			operations['orders.pgfetchOrderExtendedData'].endpoint,
		pgupdateOrderExtendedData:
			operations['orders.pgupdateOrderExtendedData'].endpoint,
	},
	payments: {
		pgorderAuthenticatePayment:
			operations['payments.pgorderAuthenticatePayment'].endpoint,
		pgpayOrder: operations['payments.pgpayOrder'].endpoint,
		pgauthorizeOrder: operations['payments.pgauthorizeOrder'].endpoint,
		pgorderFetchPayments: operations['payments.pgorderFetchPayments'].endpoint,
		pgorderFetchPayment: operations['payments.pgorderFetchPayment'].endpoint,
		pgpayOrderAuthorizeOnly:
			operations['payments.pgpayOrderAuthorizeOnly'].endpoint,
	},
	refunds: {
		pgorderCreateRefund: operations['refunds.pgorderCreateRefund'].endpoint,
		pgorderFetchRefunds: operations['refunds.pgorderFetchRefunds'].endpoint,
		pgorderFetchRefund: operations['refunds.pgorderFetchRefund'].endpoint,
		pgorderUpdateRefund: operations['refunds.pgorderUpdateRefund'].endpoint,
	},
	settlements: {
		pgorderFetchSettlement:
			operations['settlements.pgorderFetchSettlement'].endpoint,
		markForSettlement: operations['settlements.markForSettlement'].endpoint,
	},
	easySplit: {
		pgesfetchVendors: operations['easySplit.pgesfetchVendors'].endpoint,
		pgesupdateVendors: operations['easySplit.pgesupdateVendors'].endpoint,
		pgescreateVendors: operations['easySplit.pgescreateVendors'].endpoint,
		pgesgetVendorsDocs: operations['easySplit.pgesgetVendorsDocs'].endpoint,
		pgesgetVendorBalance: operations['easySplit.pgesgetVendorBalance'].endpoint,
		pgesgetVendorBalanceTransferCharges:
			operations['easySplit.pgesgetVendorBalanceTransferCharges'].endpoint,
		pgescreateOnDemandTransfer:
			operations['easySplit.pgescreateOnDemandTransfer'].endpoint,
		pgorderSplitAfterPayment:
			operations['easySplit.pgorderSplitAfterPayment'].endpoint,
		pgorderStaticSplit: operations['easySplit.pgorderStaticSplit'].endpoint,
		pgescreateAdjustment: operations['easySplit.pgescreateAdjustment'].endpoint,
		pgsplitOrderRecon: operations['easySplit.pgsplitOrderRecon'].endpoint,
		pgesorderRecon: operations['easySplit.pgesorderRecon'].endpoint,
	},
	pgReconciliation: {
		pgfetchRecon: operations['pgReconciliation.pgfetchRecon'].endpoint,
	},
	disputes: {
		pgfetchOrderDisputes: operations['disputes.pgfetchOrderDisputes'].endpoint,
		pgfetchPaymentDisputes:
			operations['disputes.pgfetchPaymentDisputes'].endpoint,
		pgfetchDisputeById: operations['disputes.pgfetchDisputeById'].endpoint,
		pgacceptDisputeById: operations['disputes.pgacceptDisputeById'].endpoint,
		pgcontestArbitrationById:
			operations['disputes.pgcontestArbitrationById'].endpoint,
	},
	settlementReconciliation: {
		pgsettlementFetchRecon:
			operations['settlementReconciliation.pgsettlementFetchRecon'].endpoint,
		pgfetchSettlements:
			operations['settlementReconciliation.pgfetchSettlements'].endpoint,
	},
	reconciliation: {
		pgesreconVendor: operations['reconciliation.pgesreconVendor'].endpoint,
	},
	softPos: {
		sposCreateTerminal: operations['softPos.sposCreateTerminal'].endpoint,
		sposFetchTerminalTransactions:
			operations['softPos.sposFetchTerminalTransactions'].endpoint,
		sposFetchTerminalQrcodes:
			operations['softPos.sposFetchTerminalQrcodes'].endpoint,
		sposCreateTerminalTransaction:
			operations['softPos.sposCreateTerminalTransaction'].endpoint,
		sposOnboardSoundboxVpa:
			operations['softPos.sposOnboardSoundboxVpa'].endpoint,
		sposUpdateSoundboxVpa: operations['softPos.sposUpdateSoundboxVpa'].endpoint,
		sposDemapSoundboxVpa: operations['softPos.sposDemapSoundboxVpa'].endpoint,
		sposFetchTerminalSoundboxVpa:
			operations['softPos.sposFetchTerminalSoundboxVpa'].endpoint,
		sposFetchTerminalTransaction:
			operations['softPos.sposFetchTerminalTransaction'].endpoint,
		sposUpdateTerminal: operations['softPos.sposUpdateTerminal'].endpoint,
		sposUpdateTerminalStatus:
			operations['softPos.sposUpdateTerminalStatus'].endpoint,
		sposFetchTerminal: operations['softPos.sposFetchTerminal'].endpoint,
	},
	simulation: {
		pgsimulatePayment: operations['simulation.pgsimulatePayment'].endpoint,
		pgfetchSimulation: operations['simulation.pgfetchSimulation'].endpoint,
		pgsimulateSettlement:
			operations['simulation.pgsimulateSettlement'].endpoint,
		pgfetchSettlementSimulation:
			operations['simulation.pgfetchSettlementSimulation'].endpoint,
		pgsimulateVendorSettlement:
			operations['simulation.pgsimulateVendorSettlement'].endpoint,
		pgfetchEasySplitSandboxStatus:
			operations['simulation.pgfetchEasySplitSandboxStatus'].endpoint,
	},
	subscription: {
		subsFetchSubscription:
			operations['subscription.subsFetchSubscription'].endpoint,
		subsCreateSubscription:
			operations['subscription.subsCreateSubscription'].endpoint,
		subsManageSubscription:
			operations['subscription.subsManageSubscription'].endpoint,
		subsFetchPlan: operations['subscription.subsFetchPlan'].endpoint,
		subsCreatePlan: operations['subscription.subsCreatePlan'].endpoint,
		subsFetchSubscriptionPayments:
			operations['subscription.subsFetchSubscriptionPayments'].endpoint,
		subsFetchSubscriptionPayment:
			operations['subscription.subsFetchSubscriptionPayment'].endpoint,
		subsManageSubscriptionPayment:
			operations['subscription.subsManageSubscriptionPayment'].endpoint,
		subsFetchSubscriptionRefund:
			operations['subscription.subsFetchSubscriptionRefund'].endpoint,
		subsCreateRefund: operations['subscription.subsCreateRefund'].endpoint,
		subsCreatePayment: operations['subscription.subsCreatePayment'].endpoint,
		subsCreateControlledNotification:
			operations['subscription.subsCreateControlledNotification'].endpoint,
		subsFetchControlledNotification:
			operations['subscription.subsFetchControlledNotification'].endpoint,
		subsFetchControlledNotifications:
			operations['subscription.subsFetchControlledNotifications'].endpoint,
		subsCreateControlledExecution:
			operations['subscription.subsCreateControlledExecution'].endpoint,
		subsFetchControlledExecution:
			operations['subscription.subsFetchControlledExecution'].endpoint,
		subsFetchControlledExecutions:
			operations['subscription.subsFetchControlledExecutions'].endpoint,
		subscriptionEligibility:
			operations['subscription.subscriptionEligibility'].endpoint,
		generateTransactionReturnSummary:
			operations['subscription.generateTransactionReturnSummary'].endpoint,
	},
	utilities: {
		pggetCardBin: operations['utilities.pggetCardBin'].endpoint,
		pgcreatePar: operations['utilities.pgcreatePar'].endpoint,
	},
	downtime: {
		fetchActiveEcosystemDowntimes:
			operations['downtime.fetchActiveEcosystemDowntimes'].endpoint,
	},
	intellisense: {
		fetchDowntimeById: operations['intellisense.fetchDowntimeById'].endpoint,
	},
	transfersV2: {
		payoutInitiateBatchTransfer:
			operations['transfersV2.payoutInitiateBatchTransfer'].endpoint,
		payoutFetchBatchTransfer:
			operations['transfersV2.payoutFetchBatchTransfer'].endpoint,
		payoutFetchTransfer: operations['transfersV2.payoutFetchTransfer'].endpoint,
		payoutInitiateTransfer:
			operations['transfersV2.payoutInitiateTransfer'].endpoint,
	},
	beneficiaryV2: {
		payoutCreateBeneficiary:
			operations['beneficiaryV2.payoutCreateBeneficiary'].endpoint,
		payoutFetchBeneficiary:
			operations['beneficiaryV2.payoutFetchBeneficiary'].endpoint,
		payoutDeleteBeneficiary:
			operations['beneficiaryV2.payoutDeleteBeneficiary'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(
			operations as Record<
				string,
				{
					input: z.ZodType;
					output: z.ZodType;
					description: string;
					riskLevel: string;
					endpoint: unknown;
				}
			>,
		).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const cashfreeEndpointSchemas = Object.fromEntries(
	Object.entries(
		operations as Record<
			string,
			{
				input: z.ZodType;
				output: z.ZodType;
				description: string;
				riskLevel: string;
				endpoint: unknown;
			}
		>,
	).map(([name, { input, output }]) => [name, { input, output }]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const cashfreeEndpointMeta = Object.fromEntries(
	Object.entries(
		operations as Record<
			string,
			{
				input: z.ZodType;
				output: z.ZodType;
				description: string;
				riskLevel: string;
				endpoint: unknown;
			}
		>,
	).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const cashfreeEndpointInputSchemas: {
	[Id in OperationId]: Operations[Id]['input'];
} = project('input');
export const cashfreeEndpointOutputSchemas: {
	[Id in OperationId]: Operations[Id]['output'];
} = project('output');
